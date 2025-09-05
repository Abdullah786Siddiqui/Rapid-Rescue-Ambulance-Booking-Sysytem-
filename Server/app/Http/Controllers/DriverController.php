<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\DriverProfile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class DriverController extends Controller
{
    // 🚗 Add a new driver
    public function addDriver(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name'            => 'required|string|max:255',
            'email'           => 'required|string|email|max:255|unique:users',
            'password'        => 'required|string|min:6',
            'license_number'  => 'required|string|unique:driver_profiles',
            'license_expiry'  => 'nullable|date',
            'hiredate'        => 'nullable|date',
            'phone'           => 'nullable|string|max:20',
            'ambulance_id'    => 'nullable|exists:ambulances,id',
            'address'         => 'nullable|string|max:255',
            'dob'             => 'nullable|date',
            'driverLicenseUrl' => 'nullable|string|url',
            'driverNicUrl'    => 'nullable|string|url',

        ]);


        if ($validator->fails()) {
            return response()->json(['status' => 'error', 'message' => $validator->errors()], 422);
        }

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => 'DRIVER',
        ]);

        $driverProfile = DriverProfile::create([
            'user_id'        => $user->id,
            'ambulance_id'   => $request->ambulance_id ?? null,
            'license_number' => $request->license_number,
            'license_expiry' => $request->license_expiry,
            'phone'          => $request->phone,
            'hiredate'         => $request->hiredate,
            'address'        => $request->address,
            'dob'            => $request->dob,
            'driverLicenseUrl' => $request->driverLicenseUrl,  // store URL
            'driverNicUrl'     => $request->driverNicUrl
        ]);

        return response()->json([
            'status'         => 'success',
            'user'           => $user,
            'driver_profile' => $driverProfile
        ], 201);
    }

    // 🚗 Fetch all drivers
    public function driverList()
    {
        $drivers = DriverProfile::with('user:id,name,email,role')->get();

        return response()->json([
            'status'  => 'success',
            'drivers' => $drivers
        ]);
    }

    // 🚗 Get single driver by ID
    public function getDriver($id)
    {
        $driver = DriverProfile::with('user:id,name,email,role')->find($id);

        if (!$driver) {
            return response()->json(['status' => 'error', 'message' => 'Driver not found'], 404);
        }

        return response()->json([
            'status' => 'success',
            'driver' => $driver
        ]);
    }

    // 🚗 Update driver info
    public function updateDriver(Request $request, $id)
    {
        $driver = DriverProfile::find($id);
        if (!$driver) {
            return response()->json(['status' => 'error', 'message' => 'Driver not found'], 404);
        }

        $user = $driver->user;

        $validator = Validator::make($request->all(), [
            'name'           => 'sometimes|string|max:255',
            'email'          => 'sometimes|string|email|max:255|unique:users,email,' . $user->id,
            'password'       => 'nullable|string|min:6',
            'license_number' => 'sometimes|string|unique:driver_profiles,license_number,' . $driver->id,
            'license_expiry' => 'nullable|date',
            'phone'          => 'nullable|string|max:20',
            'ambulance_id'   => 'nullable|exists:ambulances,id',
            'address'        => 'nullable|string|max:255',
            'dob'            => 'nullable|date',
            'status'         => 'nullable|in:ACTIVE,ON_DUTY,INACTIVE',
        ]);

        if ($validator->fails()) {
            return response()->json(['status' => 'error', 'message' => $validator->errors()], 422);
        }

        // Update user
        if ($request->has('name')) $user->name = $request->name;
        if ($request->has('email')) $user->email = $request->email;
        if ($request->filled('password')) $user->password = Hash::make($request->password);
        $user->save();

        // Update driver profile
        $driver->update($request->only([
            'ambulance_id',
            'license_number',
            'license_expiry',
            'phone',
            'address',
            'dob',
            'status'
        ]));

        return response()->json([
            'status' => 'success',
            'driver' => $driver->load('user:id,name,email,role')
        ]);
    }

    // 🚗 Delete driver
    public function deleteDriver($id)
    {
        $driver = DriverProfile::find($id);
        if (!$driver) {
            return response()->json(['status' => 'error', 'message' => 'Driver not found'], 404);
        }

        // Delete user + profile
        $driver->user()->delete();
        $driver->delete();

        return response()->json(['status' => 'success', 'message' => 'Driver deleted successfully']);
    }
}
