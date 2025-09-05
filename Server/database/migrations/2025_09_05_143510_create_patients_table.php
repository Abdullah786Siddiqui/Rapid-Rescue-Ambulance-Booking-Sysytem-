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
        Schema::create('patients', function (Blueprint $table) {
            $table->id(); // primary key for profile
            $table->foreignId('user_id') // link to users table
                ->constrained()       // automatically links to users.id
                ->onDelete('cascade'); // agar user delete ho jaye to profile bhi delete ho jaye
            $table->string('address')->nullable();
            $table->date('dob')->nullable(); // date of birth
            $table->string('blood_type')->nullable(); // e.g., A+, O-
            $table->json('allergies')->nullable();    // ["penicillin", "pollen"]
            $table->json('conditions')->nullable();   // ["asthma", "diabetes"]
            $table->json('medications')->nullable();  // ["insulin", "inhaler"]
            $table->json('emergency_contacts')->nullable();
            $table->string('gender')->nullable(); // Male, Female, Other
            $table->float('height')->nullable(); // in cm
            $table->float('weight')->nullable(); // in kg
            $table->string('marital_status')->nullable();  // [{name, phone, relation}]
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_profiles');
    }
};
