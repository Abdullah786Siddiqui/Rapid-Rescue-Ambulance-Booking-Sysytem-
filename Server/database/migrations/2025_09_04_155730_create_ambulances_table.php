<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('ambulances', function (Blueprint $table) {
            $table->id(); // primary key

            // Basic info
            $table->string('name'); // Ambulance identifier (e.g., "Ambulance #1")
            $table->string('type')->nullable();
            $table->string('image_url')->nullable(); // BLS / ALS / ICU / Neonatal
             // BLS / ALS / ICU / Neonatal
            $table->string('number_plate')->unique();
            $table->string('model')->nullable();
            $table->enum('status', ['AVAILABLE', 'BUSY', 'MAINTENANCE'])->default('AVAILABLE');
            $table->decimal('current_lat', 10, 7)->nullable();
            $table->decimal('current_lng', 10, 7)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ambulances');
    }
};
