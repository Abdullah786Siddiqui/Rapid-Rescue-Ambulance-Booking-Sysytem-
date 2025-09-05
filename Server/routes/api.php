<?php

use App\Http\Controllers\AmbulanceController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DriverController;
use App\Http\Controllers\PatientController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// Authentication Api
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

// Driver Api
Route::post('driver/add', [DriverController::class, 'addDriver']);
Route::get('drivers', [DriverController::class, 'driverList']);
Route::get('driver/{id}', [DriverController::class, 'getDriver']);
Route::put('driver/update/{id}', [DriverController::class, 'updateDriver']);
Route::delete('driver/delete/{id}', [DriverController::class, 'deleteDriver']);

// Ambulance custom routes
Route::post('ambulance/add', [AmbulanceController::class, 'addAmbulance']);
Route::get('ambulances', [AmbulanceController::class, 'ambulanceList']);
Route::get('ambulance/{id}', [AmbulanceController::class, 'getAmbulance']);
Route::put('ambulance/update/{id}', [AmbulanceController::class, 'updateAmbulance']);
Route::delete('ambulance/delete/{id}', [AmbulanceController::class, 'deleteAmbulance']);

// Patients Api
Route::get('/patients', [PatientController::class, 'index']);
Route::get('/patients/{id}', [PatientController::class, 'show']);