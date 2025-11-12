<?php

namespace App\Http\Controllers\APIv1;

use Illuminate\Http\Request;
use App\Models\BrandHasArticle;
use App\Http\Controllers\Controller;
use App\Http\Resources\BrandHasArticleResource;

class BranHasArticleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $prices = BrandHasArticle::all();
        return response([
            'data' => BrandHasArticleResource::collection($prices),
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
        #No need to create, on update delete all and insert new
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $prices = BrandHasArticle::where('brands_id', $id)->get();

        return response([
            'data' => new BrandHasArticleResource($prices),
            'message' =>
            'Retrieved successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, Request $request)
    {
        $data = $request->all();
        BrandHasArticle::where('brands_id', $id)->delete();
        foreach ($data["articles"] as $key => $value) {
            $insert = [
                'brands_id' => $id,
                'articles_id' => $value
            ];
            BrandHasArticle::create($insert);
        }
        return response([
            'message' =>
            'Updated successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BrandHasArticle $brandHasArticle)
    {
        #No need as update method delete all records and recreate.
    }
}
