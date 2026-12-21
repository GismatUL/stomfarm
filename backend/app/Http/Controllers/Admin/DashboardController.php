<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Support\AdminResources;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function __invoke(): View
    {
        $counts = [];
        foreach (AdminResources::all() as $slug => $res) {
            $counts[$slug] = ['title' => $res['title'], 'count' => $res['model']::count()];
        }

        return view('admin.dashboard', [
            'counts' => $counts,
            'messages' => ContactMessage::latest()->limit(5)->get(),
            'unread' => ContactMessage::whereNull('read_at')->count(),
            'frontend' => config('site.frontend_url'),
        ]);
    }
}
