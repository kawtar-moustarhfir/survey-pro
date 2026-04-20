<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SurveyController;
use App\Http\Controllers\Api\QuestionController;
use App\Http\Controllers\Api\ResponseController;
use App\Http\Controllers\Api\DashboardController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// 🔓 PUBLIC ROUTES
Route::post('/login', [AuthController::class, 'login']);

// participant
Route::get('/surveys/active', function () {
    return \App\Models\Survey::where('status', 'active')->get();
});

Route::get('/surveys/{id}', [SurveyController::class, 'show']);
Route::post('/responses', [ResponseController::class, 'store']);


// 🔐 PROTECTED ROUTES
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::apiResource('surveys', SurveyController::class);

    Route::post('/questions', [QuestionController::class, 'store']);
    Route::get('/questions', [QuestionController::class, 'index']);
    Route::put('/questions/{id}', [QuestionController::class, 'update']);
    Route::delete('/questions/{id}', [QuestionController::class, 'destroy']);

    Route::get('/responses', [ResponseController::class, 'index']);
    Route::get('/dashboard', [DashboardController::class, 'stats']);
    Route::get('/surveys/{id}/results', [DashboardController::class, 'surveyResults']);
});