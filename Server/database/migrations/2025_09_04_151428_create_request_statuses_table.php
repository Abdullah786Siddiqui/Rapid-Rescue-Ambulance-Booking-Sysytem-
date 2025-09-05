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
       Schema::create('request_statuses', function (Blueprint $table) {
    $table->id();

    // Link to request
    $table->foreignId('request_id')->constrained()->onDelete('cascade');

    // Who updated this status
    $table->foreignId('updated_by')->nullable()->constrained('users')->onDelete('set null');

    // Status value
    $table->enum('status', [
        'PENDING', 'DISPATCHED', 'GOING_TO_PATIENT', 'REACHING_PATIENT',
        'TRANSPORTING_PATIENT', 'DROPPED_PATIENT', 'CANCELLED'
    ]);

    // Optional notes / reason
    $table->text('reason')->nullable();

    $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('request_statuses');
    }
};
