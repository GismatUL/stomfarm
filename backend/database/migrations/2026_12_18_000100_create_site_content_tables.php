<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Content of the StomFarm corporate site.
 * Text that differs per language is stored as JSON: {"az": "...", "en": "...", "ru": "..."}.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->json('value')->nullable();
            $table->timestamps();
        });

        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('parent_id')->nullable()->constrained('team_members')->nullOnDelete();
            $table->json('name');
            $table->json('position')->nullable();
            $table->json('bio')->nullable();
            $table->string('photo')->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->boolean('is_leadership')->default(false);
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Foreign brands StomFarm officially represents (status=current) or represented before (status=former).
        Schema::create('brands', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('logo')->nullable();
            $table->json('country')->nullable();
            $table->string('website')->nullable();
            $table->json('description')->nullable();
            $table->string('status', 20)->default('current');
            $table->string('since_year', 10)->nullable();
            $table->string('until_year', 10)->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Distributor letters / representation agreements of a brand.
        Schema::create('brand_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('brand_id')->constrained()->cascadeOnDelete();
            $table->string('title')->nullable();
            $table->string('file');
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        // Companies StomFarm works with inside Azerbaijan.
        Schema::create('local_partners', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('logo')->nullable();
            $table->string('website')->nullable();
            $table->json('description')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Ministry of Health registrations and other certificates.
        Schema::create('certificates', function (Blueprint $table) {
            $table->id();
            $table->json('title');
            $table->json('issuer')->nullable();
            $table->string('number')->nullable();
            $table->date('issued_at')->nullable();
            $table->date('expires_at')->nullable();
            $table->string('image')->nullable();
            $table->string('file')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Conferences and exhibitions StomFarm took part in.
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('type', 20)->default('exhibition');
            $table->json('title');
            $table->json('summary')->nullable();
            $table->json('body')->nullable();
            $table->json('location')->nullable();
            $table->date('date_start')->nullable();
            $table->date('date_end')->nullable();
            $table->string('cover')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('event_photos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('event_id')->constrained()->cascadeOnDelete();
            $table->string('image');
            $table->string('title')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('timeline_items', function (Blueprint $table) {
            $table->id();
            $table->string('year', 20)->nullable();
            $table->json('title');
            $table->json('text')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Product and service areas (no product catalogue on the site).
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('icon', 30)->nullable();
            $table->json('title');
            $table->json('text')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // "Corporate strength" cards.
        Schema::create('company_values', function (Blueprint $table) {
            $table->id();
            $table->string('icon', 30)->nullable();
            $table->json('title');
            $table->json('text')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Numbers: group "main" (home page) or "logistics" (warehouse section).
        Schema::create('stats', function (Blueprint $table) {
            $table->id();
            $table->string('group', 20)->default('main');
            $table->string('icon', 30)->nullable();
            $table->string('value', 30)->nullable();
            $table->json('label');
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Cities / regions of the distribution network.
        Schema::create('regions', function (Blueprint $table) {
            $table->id();
            $table->json('name');
            $table->json('address')->nullable();
            $table->string('kind', 20)->default('region');
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->string('phone')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Company catalogue / brochure PDFs.
        Schema::create('catalogs', function (Blueprint $table) {
            $table->id();
            $table->json('title');
            $table->string('locale', 5)->nullable();
            $table->string('file');
            $table->string('cover')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('company')->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->text('message');
            $table->string('locale', 5)->nullable();
            $table->string('ip', 45)->nullable();
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach ([
            'contact_messages', 'catalogs', 'regions', 'stats', 'company_values', 'services',
            'timeline_items', 'event_photos', 'events', 'certificates', 'local_partners',
            'brand_documents', 'brands', 'team_members', 'settings',
        ] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
