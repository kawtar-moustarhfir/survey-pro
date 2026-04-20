<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Survey;
use App\Models\Response;
use App\Models\Answer;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function stats()
    {
        $totalSurveys = Survey::count();
        $totalResponses = Response::count();

        $averageRating = Answer::whereNotNull('answer_value')->avg('answer_value');
        $yesAnswers = Answer::where('answer_value', 1)->count();
        $totalYesNo = Answer::whereNotNull('answer_value')->count();

        $recentSurveys = Survey::orderBy('created_at', 'desc')
            ->take(4)
            ->get(['id', 'title', 'status'])
            ->map(function ($survey) {
                return [
                    'title' => $survey->title,
                    'status' => $survey->status,
                    'responses' => $survey->responses()->count(),
                ];
            });

        return response()->json([
            'total_surveys' => $totalSurveys,
            'total_responses' => $totalResponses,
            'average_rating' => round($averageRating ?: 0, 2),
            'yes_rate' => $totalYesNo ? round(($yesAnswers / $totalYesNo) * 100, 1) : 0,
            'recent_surveys' => $recentSurveys,
        ]);
    }
}