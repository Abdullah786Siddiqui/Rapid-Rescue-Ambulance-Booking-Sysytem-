<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Patient extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'address',
        'dob',
        'blood_type',
        'allergies',
        'conditions',
        'medications',
        'emergency_contacts',
        'gender',
        'height',
        'weight',
        'marital_status',
    ];

    // JSON columns cast
    protected $casts = [
        'allergies' => 'array',
        'conditions' => 'array',
        'medications' => 'array',
        'emergency_contacts' => 'array',
        'dob' => 'date',
    ];

    // Relationship with user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
