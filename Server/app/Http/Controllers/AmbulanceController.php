<?php

namespace App\Http\Controllers;

use App\Models\Ambulance;
use Illuminate\Http\Request;

class AmbulanceController extends Controller
{
    // 🚑 Add a new ambulance
    public function addAmbulance(Request $request)
    {
        $validated = $request->validate([
            'name'         => 'required|string|max:255',
            'type'         => 'nullable|string|max:255',
            'image_url'    => 'nullable|string|max:255',
            'number_plate' => 'required|string|unique:ambulances',
            'model'        => 'nullable|string|max:255',
            'status'       => 'in:AVAILABLE,BUSY,MAINTENANCE',
            'current_lat'  => 'nullable|numeric|between:-90,90',
            'current_lng'  => 'nullable|numeric|between:-180,180',
        ]);

        $ambulance = Ambulance::create($validated);

        return response()->json([
            'message' => 'Ambulance added successfully!',
            'data'    => $ambulance
        ], 201);
    }

    // 🚑 List all ambulances
    public function ambulanceList()
    {
        $ambulances = Ambulance::all();

        return response()->json([
            'message' => 'Ambulance list fetched successfully!',
            'data'    => $ambulances
        ]);
    }

    // 🚑 Get single ambulance by ID
    public function getAmbulance($id)
    {
        $ambulance = Ambulance::find($id);

        if (!$ambulance) {
            return response()->json(['message' => 'Ambulance not found!'], 404);
        }

        return response()->json([
            'message' => 'Ambulance details fetched successfully!',
            'data'    => $ambulance
        ]);
    }

    // 🚑 Update ambulance
    public function updateAmbulance(Request $request, $id)
    {
        $ambulance = Ambulance::find($id);

        if (!$ambulance) {
            return response()->json(['message' => 'Ambulance not found!'], 404);
        }

        $validated = $request->validate([
            'name'         => 'sometimes|string|max:255',
            'type'         => 'nullable|string|max:255',
            'image_url'    => 'nullable|string|max:255',
            'number_plate' => 'sometimes|string|unique:ambulances,number_plate,' . $ambulance->id,
            'model'        => 'nullable|string|max:255',
            'status'       => 'in:AVAILABLE,BUSY,MAINTENANCE',
            'current_lat'  => 'nullable|numeric|between:-90,90',
            'current_lng'  => 'nullable|numeric|between:-180,180',
        ]);

        $ambulance->update($validated);

        return response()->json([
            'message' => 'Ambulance updated successfully!',
            'data'    => $ambulance
        ]);
    }

    // 🚑 Delete ambulance
    public function deleteAmbulance($id)
    {
        $ambulance = Ambulance::find($id);

        if (!$ambulance) {
            return response()->json(['message' => 'Ambulance not found!'], 404);
        }

        $ambulance->delete();

        return response()->json(['message' => 'Ambulance deleted successfully!']);
    }
}
