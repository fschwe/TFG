<?php

namespace App\Http\Controllers\APIv1;

use App\Models\Sites;
use App\Models\Brands;
use App\Models\Prices;
use App\Models\Surveys;
use App\Models\Articles;
use App\Models\Competitors;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use App\Http\Resources\PricesResource;
use App\Http\Resources\SurveysResource;
use App\Models\User;
use Illuminate\Support\Facades\Validator;

class SurveysController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        if (Auth::user()->hasRole('survey-admin') || Auth::user()->hasRole('admin')) {
            $surveys = Surveys::all();
        } else {
            $surveys = Surveys::where('user_id', Auth::user()->id)->get();
        }
        foreach ($surveys as $survey) {

            $survey->competitor = Competitors::where('id', $survey->competitors_id)->get()[0];

            $survey->site = Sites::where('id', $survey->competitor->sites_id)->get()[0];
            $survey->brand = Brands::where('id', $survey->competitor->brands_id)->get()[0];
        }
        return response([
            'data' => $surveys,
            'message' => 'Retrieved successfully'
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->all();
        $validated = Validator::make($data, [
            'competitors_id' => 'required',
            'user_id' => 'required',
        ]);
        if ($validated->fails()) {
            return response(['error' => $validated->errors(), 'message' => 'Invalid data'], 400);
        }
        $survey = Surveys::create($data);
        return response(['data' => new SurveysResource($survey), 'message' => 'Created successfully'], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $surveys = Surveys::find($id);

        return response([
            'data' => new SurveysResource($surveys),
            'message' => 'Retrieved successfully'
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $surveys = Surveys::find($id);
        $surveys->update($request->all());
        return response([
            'data' => new SurveysResource($surveys),
            'message' => 'Updated successfully'
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        #TODO #8 add permission check
        $surveys = Surveys::find($id);
        $surveys->delete();
        return response(['message' => 'Deleted'], 204);
    }

    /**
     * Get prices for a survey
     */
    public function getPrices($id)
    {
        $prices = Prices::where('surveys_id', $id)->get();
        foreach ($prices as $price) {
            $price->article = Articles::where('id', $price->articles_id)->get()[0];
        }
        return response([
            'data' => PricesResource::collection($prices),
            'message' => 'Retrieved successfully'
        ], 200);
    }

    public function postSurvey(Request $request)
    {
        $prices = new Prices();
        $validPrices =  $prices->validatePrices($request->prices);
        $data = $request->all();
        $validated = Validator::make($data, [
            'user_id' => 'required|exists:users,id',
            'competitors_id' => 'required|exists:competitors,id',
        ]);
        if ($validated->fails() || !$validPrices) {
            return response(['error' => $validated->errors(), 'message' => 'Invalid data'], 400);
        }
        $surveyData = [
            'user_id' => $data['user_id'],
            'competitors_id' => $data['competitors_id'],
        ];
        $survey = Surveys::create($surveyData);
        foreach ($request->prices as $price) {
            $priceData = [
                'articles_id' => $price['articles_id'],
                'price' => intval($price['price']),
                'surveys_id' => $survey->id,
            ];
            Prices::create($priceData);
        }
        return response(['data' => new SurveysResource($survey), 'message' => 'Created successfully'], 201);
    }
    public function summary(Request $request)
    {
        $summary = [];
        $data = $request->all();
        $validated = Validator::make($data, [
            'start_date' => 'required',
            'end_date' => 'required',
        ]);
        if ($validated->fails()) {
            return response([
                'error' => $validated->errors(),
                'message' =>
                'Invalid data',
                'status' => 400
            ], 400);
        }

        $total_surveys = Surveys::whereBetween('created_at', [$data['start_date'] . " 00:00:00", $data['end_date'] . " 23:59:59"])->get()->count();
        $total_surveys_by_brand = Surveys::whereBetween('surveys.created_at', [$data['start_date'], $data['end_date']])
            ->join('competitors', 'surveys.competitors_id', '=', 'competitors.id')
            ->join('brands', 'competitors.brands_id', '=', 'brands.id')
            ->select('brands.name as brand', DB::raw('count(surveys.id) as value'))
            ->groupBy('brands.name')->get();
        $remaining_surveys =  Competitors::count();
        $surveys_by_site = Surveys::whereBetween('surveys.created_at', [$data['start_date'], $data['end_date']])
            ->join('competitors', 'surveys.competitors_id', '=', 'competitors.id')
            ->join('sites', 'competitors.sites_id', '=', 'sites.id')
            ->select('sites.number as site', DB::raw('count(surveys.id) as value'))
            ->groupBy('sites.number')->get();
        $surveys_by_type =
            Surveys::whereBetween('surveys.created_at', [$data['start_date'], $data['end_date']])
            ->join('competitors', 'surveys.competitors_id', '=', 'competitors.id')
            ->join('brands', 'competitors.brands_id', '=', 'brands.id')
            ->select('brands.type as type', DB::raw('count(surveys.id) as value'))
            ->groupBy('brands.type')->get();
        $survey_by_date = Surveys::whereBetween('created_at', [$data['start_date'] . " 00:00:00", $data['end_date'] . " 23:59:59"])
            ->select(DB::raw('cast(created_at as date) date, count(surveys.id) as value'))
            ->groupBy(DB::raw('cast(created_at as date)'))->get();
        $response_data = [
            'total_surveys' => $total_surveys,
            'remaining_surveys' => $remaining_surveys - $total_surveys,
            'surveys_by_site' => $surveys_by_site,
            'surveys_by_type' => $surveys_by_type,
            'surveys_by_date' => $survey_by_date,
            'surveys_by_brand' => $total_surveys_by_brand,
        ];
        return response(['data' => $response_data, 'message' => 'Retrieved successfully', 'status' => 200], 200);
    }
    public function getAllSurveys(Request $request)
    {
        $surveys = Surveys::all();
        foreach ($surveys as $survey) {
            $survey->competitor = Competitors::where('id', $survey->competitors_id)->get()[0];
            $survey->site = Sites::where('id', $survey->competitor->sites_id)->get()[0];
            $survey->brand = Brands::where('id', $survey->competitor->brands_id)->get()[0];
            $survey->users = User::where('id', $survey->user_id)->get()[0];
            $survey->prices = Prices::where('surveys_id', $survey->id)->get();
            foreach ($survey->prices as $price) {
                $price->article = Articles::where('id', $price->articles_id)->get()[0];
            }
        }
        return response(['data' => $surveys, 'message' => 'Retrieved successfully', 'status' => 200], 200);
    }
}
