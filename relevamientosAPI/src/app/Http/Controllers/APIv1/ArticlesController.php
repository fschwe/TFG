<?php

namespace App\Http\Controllers\APIv1;

use App\Http\Controllers\Controller;
use App\Http\Resources\ArticlesResource;
use App\Models\Articles;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;

class ArticlesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $articles = Articles::all();
        return response([
            'data' => ArticlesResource::collection($articles),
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
            'sku' => 'required',
            'name' => 'required',
        ]);
        if ($validated->fails()) {
            return response([
                'error' => $validated->errors(), 'message' =>
                'Invalid data',
                'status' => 400
            ], 400);
        }
        $articles = Articles::create($data);
        return response([
            'data' => new ArticlesResource($articles), 'message' =>
            'Created successfully',
            'status' => 201
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $article = Articles::find($id);

        return response([
            'data' => new ArticlesResource($article),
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
        $articles = Articles::find($id);
        #TODO: #1 Add validation and permission check
        $articles->update($request->all());
        return response([
            'data' => new ArticlesResource($articles),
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
        $articles = Articles::find($id);
        $articles->delete();
        return response([
            'message' =>
            'Deleted',
            'status' => 204
        ], 204);
    }
}
