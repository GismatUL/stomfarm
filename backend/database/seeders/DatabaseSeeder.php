<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $email = config('site.admin_email');
        $password = config('site.admin_password');

        if ($email && $password && ! User::where('email', $email)->exists()) {
            User::create(['name' => 'Admin', 'email' => $email, 'password' => Hash::make($password)]);
            $this->command?->info("Admin user: $email");
        }

        $this->call(ContentSeeder::class);
    }
}
