<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\QuestionOption;
use Illuminate\Http\Request;

class QuestionController extends Controller
{
    public function index()
    {
        return Question::with(['survey', 'options'])->orderBy('question_order')->get();
    }

    // ADD QUESTION
    public function store(Request $request)
    {
        $request->validate([
            'survey_id' => 'required|exists:surveys,id',
            'question_text' => 'required|string',
            'question_type' => 'required|in:text,yes_no,rating,single_choice',
            'question_order' => 'nullable|integer|min:1',
        ]);

        $question = Question::create($request->only(['survey_id', 'question_text', 'question_type', 'question_order']));

        if ($request->question_type == 'single_choice' && !empty($request->options)) {
            foreach (array_filter($request->options, fn($opt) => trim($opt) !== '') as $opt) {
                QuestionOption::create([
                    'question_id' => $question->id,
                    'option_text' => $opt
                ]);
            }
        }

        return response()->json($question->load(['survey', 'options']));
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'survey_id' => 'required|exists:surveys,id',
            'question_text' => 'required|string',
            'question_type' => 'required|in:text,yes_no,rating,single_choice',
            'question_order' => 'nullable|integer|min:1',
        ]);

        $question = Question::findOrFail($id);
        $question->update($request->only(['survey_id', 'question_text', 'question_type', 'question_order']));

        if ($request->question_type == 'single_choice') {
            QuestionOption::where('question_id', $question->id)->delete();
            foreach (array_filter($request->options ?? [], fn($opt) => trim($opt) !== '') as $opt) {
                QuestionOption::create([
                    'question_id' => $question->id,
                    'option_text' => $opt
                ]);
            }
        } else {
            QuestionOption::where('question_id', $question->id)->delete();
        }

        return response()->json($question->load(['survey', 'options']));
    }

    // DELETE
    public function destroy($id)
    {
        Question::destroy($id);

        return response()->json(['message' => 'Question deleted']);
    }
}