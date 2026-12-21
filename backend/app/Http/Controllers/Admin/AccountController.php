<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\View\View;

class AccountController extends Controller
{
    public function edit(): View
    {
        return view('admin.account');
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'current_password' => 'required|current_password',
            'password' => 'required|string|min:10|confirmed',
        ], [], ['current_password' => 'Hazırkı şifrə', 'password' => 'Yeni şifrə']);

        $request->user()->forceFill(['password' => Hash::make($request->input('password'))])->save();

        return back()->with('ok', 'Şifrə dəyişdirildi.');
    }
}
