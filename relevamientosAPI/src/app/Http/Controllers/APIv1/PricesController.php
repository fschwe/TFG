<?php

namespace App\Http\Controllers\APIv1;

use App\Models\Prices;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\PricesResource;
use Illuminate\Support\Facades\Validator;

class PricesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $prices = Prices::all();
        return response([
            'data' => PricesResource::collection($prices),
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
            'price' => 'nullable|decimal',
        ]);
        if ($validated->fails()) {
            return response([
                'error' => $validated->errors(), 'message' =>
                'Invalid data',
                'status' => 400
            ], 400);
        }
        $prices = Prices::create($data);
        return response([
            'data' => new PricesResource($prices), 'message' =>
            'Created successfully',
            'status' => 201
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $prices = Prices::find($id);

        return response([
            'data' => new PricesResource($prices),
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
        $prices = Prices::find($id);
        $prices->update($request->all());
        return response([
            'data' => new PricesResource($prices),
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
        $prices = Prices::find($id);
        $prices->delete();
        return response([
            'message' =>
            'Deleted',
            'status' => 204
        ], 204);
    }

    public function validatePrices($data)
    {
        foreach ($data as $price) {
            $validated = Validator::make($price, [
                'articles_id' => 'required|integer|exists:articles,id',
                'price' => 'required|numeric',
            ]);
            if ($validated->fails()) {
                return false;
            }
        }
        return true;
    }
}
