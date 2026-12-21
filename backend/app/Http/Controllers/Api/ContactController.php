<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        // Hidden field "website" is a bot trap: people never fill it.
        if (filled($request->input('website'))) {
            return response()->json(['ok' => true]);
        }

        $data = $request->validate([
            'name' => 'required|string|max:120',
            'company' => 'nullable|string|max:160',
            'contact' => 'required|string|max:160',
            'message' => 'required|string|max:5000',
            'locale' => 'nullable|in:'.implode(',', config('site.locales')),
        ]);

        $isEmail = filter_var($data['contact'], FILTER_VALIDATE_EMAIL) !== false;

        ContactMessage::create([
            'name' => $data['name'],
            'company' => $data['company'] ?? null,
            'email' => $isEmail ? $data['contact'] : null,
            'phone' => $isEmail ? null : $data['contact'],
            'message' => $data['message'],
            'locale' => $data['locale'] ?? null,
            'ip' => $request->ip(),
        ]);

        return response()->json(['ok' => true], 201);
    }
}
