<?php

use App\Http\Controllers\Admin\AccountController;
use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MessageController;
use App\Http\Controllers\Admin\ResourceController;
use App\Http\Controllers\Admin\SettingsController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/admin');

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('login', [AuthController::class, 'login'])->middleware('throttle:10,1')->name('login.attempt');

    Route::middleware('auth')->group(function () {
        Route::post('logout', [AuthController::class, 'logout'])->name('logout');
        Route::get('/', DashboardController::class)->name('dashboard');

        Route::get('settings', [SettingsController::class, 'edit'])->name('settings');
        Route::post('settings', [SettingsController::class, 'update'])->name('settings.update');

        Route::get('account', [AccountController::class, 'edit'])->name('account');
        Route::post('account', [AccountController::class, 'update'])->name('account.update');

        Route::get('messages', [MessageController::class, 'index'])->name('messages.index');
        Route::get('messages/{message}', [MessageController::class, 'show'])->name('messages.show');
        Route::delete('messages/{message}', [MessageController::class, 'destroy'])->name('messages.destroy');

        Route::prefix('content/{resource}')->name('resource.')->group(function () {
            Route::get('/', [ResourceController::class, 'index'])->name('index');
            Route::get('create', [ResourceController::class, 'create'])->name('create');
            Route::post('/', [ResourceController::class, 'store'])->name('store');
            Route::get('{id}/edit', [ResourceController::class, 'edit'])->whereNumber('id')->name('edit');
            Route::put('{id}', [ResourceController::class, 'update'])->whereNumber('id')->name('update');
            Route::delete('{id}', [ResourceController::class, 'destroy'])->whereNumber('id')->name('destroy');
            Route::post('{id}/attachments', [ResourceController::class, 'addAttachments'])->whereNumber('id')->name('attachments.store');
            Route::delete('{id}/attachments/{attachment}', [ResourceController::class, 'deleteAttachment'])
                ->whereNumber(['id', 'attachment'])->name('attachments.destroy');
        });
    });
});
