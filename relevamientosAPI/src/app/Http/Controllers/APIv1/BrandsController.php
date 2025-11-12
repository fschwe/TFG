<?php

namespace App\Http\Controllers\APIv1;

use App\Models\Brands;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\BrandsResource;
use Illuminate\Support\Facades\Validator;

class BrandsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $brands = Brands::all();
        return response([
            'data' => BrandsResource::collection($brands),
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
            'type' => 'required',

        ]);
        if ($validated->fails()) {
            return response([
                'error' => $validated->errors(), 'message' =>
                'Invalid data',
                'status' => 400
            ], 400);
        }
        $brand = Brands::create($data);
        return response([
            'data' => new BrandsResource($brand), 'message' =>
            'Created successfully',
            'status' => 201
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $brand = Brands::find($id);

        return response([
            'data' => new BrandsResource($brand),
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
        $brands = Brands::find($id);
        #TODO #2 - Add validation
        $brands->update($request->all());
        return response([
            'data' => new BrandsResource($brands),
            'message' =>
            'Updated successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $brands = Brands::find($id);
        $brands->delete();
        return response([
            'message' =>
            'Deleted',
            'status' => 204
        ], 204);
    }
}
