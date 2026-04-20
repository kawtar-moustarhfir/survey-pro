<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Survey;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SurveyController extends Controller
{
    // GET ALL
    public function index()
    {
        return Survey::with('questions')->withCount(['responses as responses'])->get();
    }

    // CREATE
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'status' => 'required|in:draft,active,closed',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $survey = Survey::create([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'user_id' => Auth::id(),
        ]);

        return response()->json($survey, 201);
    }

    // SHOW ONE
    public function show($id)
    {
        return Survey::with('questions.options')->findOrFail($id);
    }

    // UPDATE
    public function update(Request $request, $id)
    {
        $survey = Survey::findOrFail($id);

        $request->validate([
            'title' => 'required',
            'status' => 'required|in:draft,active,closed',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $survey->update($request->only(['title', 'description', 'status', 'start_date', 'end_date']));

        return response()->json($survey);
    }

    // DELETE
    public function destroy($id)
    {
        Survey::destroy($id);

        return response()->json([
            'message' => 'Deleted successfully'
        ]);
    }
}