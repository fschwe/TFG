<?php

use Illuminate\Http\Request;
use App\Models\BrandHasArticle;
use App\Http\Resources\SitesResource;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\APIv1\AuthController;
use App\Http\Controllers\APIv1\SitesController;
use App\Http\Controllers\APIv1\BrandsController;
use App\Http\Controllers\APIv1\PricesController;
use App\Http\Controllers\APIv1\SurveysController;
use App\Http\Controllers\APIv1\ArticlesController;
use App\Http\Controllers\APIv1\CompetitorsController;
use App\Http\Controllers\APIv1\BranHasArticleController;
use App\Http\Controllers\APIv1\PermissionController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::post('/login', [AuthController::class, 'login']);


Route::middleware('auth:api')->group(
    function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/userpermissions', [AuthController::class, 'userPermissions']);
        Route::post('/register', [AuthController::class, 'register']);
        Route::apiResource('/articles', ArticlesController::class);
        Route::apiResource('/brands', BrandsController::class);
        Route::apiResource('/competitors', CompetitorsController::class);
        Route::apiResource('/prices', PricesController::class);
        Route::apiResource('/permissions', PermissionController::class);
        Route::get('/roles', [PermissionController::class, 'getRoles']);
        //Route::apiResource('/brandarticles', BrandsHasArticles::class);
        Route::get('/surveys/getprices/{id}', [SurveysController::class, 'getPrices'])->where('id', '[0-9]+');
        Route::post('/surveys/postsurvey', [SurveysController::class, 'postSurvey']);
        Route::post('/surveys/summary', [SurveysController::class, 'summary']);
        Route::get('/surveys/all', [SurveysController::class, 'getAllSurveys']);
        Route::apiResource('/surveys', SurveysController::class);
        Route::apiResource('/sites', SitesController::class);
        Route::apiResource('/brandhasarticle', BranHasArticleController::class);
    }
);
