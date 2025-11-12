<?php

namespace App\Http\Controllers\APIv1;

use App\Models\Sites;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use App\Http\Resources\SitesResource;
use Illuminate\Support\Facades\Validator;

class SitesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $sites = Sites::all();

        return response([
            'data' => SitesResource::collection($sites),
            'message' => 'Retrieved successfully'
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        if (Auth::user()->hasRole('survey-admin') || Auth::user()->hasRole('admin')) {
            #TODO #11 add permission check
            $data = $request->all();
            $validated = Validator::make($data, [
                'number' => 'required',
                'description' => 'required',
            ]);
            if ($validated->fails()) {
                return response([
                    'error' => $validated->errors(),
                    'message' =>
                    'Invalid data',
                    'status' => 400
                ], 400);
            }
            $sites = Sites::create($data);
            return response([
                'data' => new SitesResource($sites),
                'message' =>
                'Created successfully',
                'status' => 201
            ], 201);
        } else {
            return response([
                'message' =>
                'Unauthorized',
                'status' => 401
            ], 401);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $sites = Sites::find($id);

        return response([
            'data' => new SitesResource($sites),
            'message' =>
            'Retrieved successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        if (Auth::user()->hasRole('survey-admin') || Auth::user()->hasRole('admin')) {
            #TODO #9 add permission check
            $sites = Sites::find($id);
            $sites->update($request->all());
            return response([
                'data' => new SitesResource($sites),
                'message' =>
                'Updated successfully',
                'status' => 200
            ], 200);
        } else {
            return response([
                'message' =>
                'Unauthorized',
                'status' => 401
            ], 401);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        if (Auth::user()->hasRole('survey-admin') || Auth::user()->hasRole('admin')) {
            #TODO #10 add permission check
            $sites = Sites::find($id);
            $sites->delete();
            return response([
                'message' =>
                'Deleted',
                'status' => 204
            ], 204);
        } else {
            return response([
                'message' =>
                'Unauthorized',
                'status' => 401
            ], 401);
        }
    }
}
