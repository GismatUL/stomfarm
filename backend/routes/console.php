<?php

use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Hash;

// php artisan admin:create "Ad Soyad" email@domain.az
Artisan::command('admin:create {name} {email}', function (string $name, string $email) {
    $password = $this->secret('Şifrə (ən azı 10 simvol)');
    if (! is_string($password) || strlen($password) < 10) {
        $this->error('Şifrə ən azı 10 simvol olmalıdır.');

        return 1;
    }
    User::updateOrCreate(['email' => $email], ['name' => $name, 'password' => Hash::make($password)]);
    $this->info("Admin hazırdır: $email");

    return 0;
})->purpose('Create or reset an admin user');
