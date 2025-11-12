<?php

namespace App\Http\Controllers\APIv1;

use App\Models\Competitors;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use App\Http\Resources\CompetitorsResource;

class CompetitorsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $competitors = Competitors::all();
        return response([
            'data' => CompetitorsResource::collection($competitors),
            'message' =>
            'Retrieved successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->all();
        $validated = Validator::make($data, [
            'name' => 'required',
            'address' => 'required',
            'brands_id' => 'required|exists:brands,id',
            'sites_id' => 'required|exists:sites,id'
        ]);
        if ($validated->fails()) {
            return response(['error' => $validated->errors(), 'message' => 'Invalid data', 'status' => 400], 400);
        }
        $competitor = Competitors::create($data);
        return response(['data' => new CompetitorsResource($competitor), 'message' => 'Created successfully', 'status' => 201], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $competitors = Competitors::find($id);

        return response([
            'data' => new CompetitorsResource($competitors),
            'message' => 'Retrieved successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $competitors = Competitors::find($id);
        $data = $request->all();
        #TODO #6 add permission heck
        $validated = Validator::make($data, [
            'name' => 'required',
            'address' => 'required',
            'brands_id' => 'required|exists:brands,id',
            'sites_id' => 'required|exists:sites,id'
        ]);
        if ($validated->fails()) {
            return response(['error' => $validated->errors(), 'message' => 'Invalid data'], 400);
        }
        $competitors->update($data);
        return response([
            'data' => new CompetitorsResource($competitors),
            'message' => 'Updated successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        #TODO #7 add permission check
        $competitors = Competitors::find($id);
        $competitors->delete();
        return response(['message' => 'Deleted', 'status' => 204], 204);
    }
}
