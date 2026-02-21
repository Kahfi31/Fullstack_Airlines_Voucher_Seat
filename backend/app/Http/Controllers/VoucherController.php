<?php

// app/Http/Controllers/VoucherController.php
namespace App\Http\Controllers;

use App\Models\Voucher; // Pastikan Model Voucher sudah dibuat
use App\Services\SeatGeneratorService;
use App\Http\Requests\StoreVoucherRequest;
use Illuminate\Http\Request;

class VoucherController extends Controller
{
    protected $seatService;

    public function __construct(SeatGeneratorService $seatService)
    {
        $this->seatService = $seatService;
    }

    // POST /api/check
    public function check(Request $request)
    {
        $exists = Voucher::where('flight_number', $request->flightNumber)
            ->where('flight_date', $request->date)
            ->exists();

        return response()->json(['exists' => $exists]);
    }

    // POST /api/generate
    public function generate(StoreVoucherRequest $request)
    {
        // 1. Ambil 3 kursi acak dari Service
        $seats = $this->seatService->generate($request->aircraft);

        // 2. Simpan ke Database (SQLite)
        $voucher = Voucher::create([
            'crew_name' => $request->name,
            'crew_id' => $request->id,
            'flight_number' => $request->flightNumber,
            'flight_date' => $request->date,
            'aircraft_type' => $request->aircraft,
            'seat1' => $seats[0],
            'seat2' => $seats[1],
            'seat3' => $seats[2],
        ]);

        // 3. Kembalikan Response sesuai requirement
        return response()->json([
            'success' => true,
            'seats' => $seats
        ], 201);
    }
}
