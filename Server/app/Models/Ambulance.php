<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ambulance extends Model
{
    use HasFactory;

    // Table name (optional if it matches plural of model)
    protected $table = 'ambulances';

    // Mass-assignable fields
    protected $fillable = [
        'name',
        'type',
        'image_url',
        'number_plate',
        'model',
        'status',
        'current_lat',
        'current_lng',
    ];

    // Casting attributes
    protected $casts = [
        'current_lat' => 'decimal:7',
        'current_lng' => 'decimal:7',
    ];
}
