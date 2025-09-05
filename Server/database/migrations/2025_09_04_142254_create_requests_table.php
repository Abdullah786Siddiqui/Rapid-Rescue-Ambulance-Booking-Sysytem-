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
     Schema::create('requests', function (Blueprint $table) {
    $table->id(); // primary key

    // Link to user who submitted request
    $table->foreignId('user_id')->constrained()->onDelete('cascade');

    // Emergency type
    $table->enum('type', ['EMERGENCY', 'NON_EMERGENCY'])->default('EMERGENCY');

    // Pickup & Hospital info
    $table->string('pickup_address');
    $table->decimal('pickup_lat', 10, 7)->nullable();
    $table->decimal('pickup_lng', 10, 7)->nullable();
    $table->string('destination_address')->nullable();
    $table->string('hospital_name');
    $table->string('hospital_address')->nullable();

    // Contact info
    $table->string('customer_mobile');




    // Optional notes
    $table->text('notes')->nullable();

    // Status workflow
    $table->enum('status', [
        'PENDING',             // waiting for driver to accept
        'DISPATCHED',          // driver accepted
        'GOING_TO_PATIENT',    // driver moving to pickup
        'REACHING_PATIENT',    // arrived at pickup
        'TRANSPORTING_PATIENT',// patient onboard
        'DROPPED_PATIENT',     // patient dropped at hospital
        'CANCELLED'
    ])->default('PENDING');

    $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('requests');
    }
};
