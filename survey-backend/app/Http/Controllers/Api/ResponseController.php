<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Response;
use App\Models\Answer;
use Illuminate\Http\Request;

class ResponseController extends Controller
{
    // LIST RESPONSES FOR ADMIN
    public function index()
    {
        $responses = Response::with('survey')
            ->orderByDesc('created_at')
            ->get()
            ->map(function ($response) {
                return [
                    'id' => $response->id,
                    'participant_name' => $response->participant_name,
                    'participant_email' => $response->participant_email,
                    'survey_id' => $response->survey_id,
                    'survey_title' => $response->survey->title ?? null,
                    'created_at' => $response->created_at,
                ];
            });

        return response()->json($responses);
    }

    // SUBMIT SURVEY
    public function store(Request $request)
    {
        $response = Response::create([
            'survey_id' => $request->survey_id,
            'participant_name' => $request->participant_name,
            'participant_email' => $request->participant_email,
            'submitted_at' => now()
        ]);

        foreach ($request->answers as $ans) {
            Answer::create([
                'response_id' => $response->id,
                'question_id' => $ans['question_id'],
                'answer_text' => $ans['answer_text'] ?? null,
                'answer_value' => $ans['answer_value'] ?? null
            ]);
        }

        return response()->json([
            'message' => 'Submitted successfully'
        ]);
    }
}