<?php

// app/Services/SeatGeneratorService.php
namespace App\Services;

class SeatGeneratorService {
    public function generate(string $aircraftType): array {
        // Tambahkan trim untuk menghindari error spasi di input user
        $config = $this->getAircraftConfig(trim($aircraftType));
        $allPossibleSeats = [];

        for ($row = 1; $row <= $config['rows']; $row++) {
            foreach ($config['letters'] as $letter) {
                $allPossibleSeats[] = $row . $letter;
            }
        }

        return collect($allPossibleSeats)->random(3)->values()->all();
    }

    private function getAircraftConfig($type) {
        return match ($type) {
            'ATR' => ['rows' => 18, 'letters' => ['A', 'C', 'D', 'F']], // Sesuai baris 1-18
            'Airbus 320', 'Boeing 737 Max' => ['rows' => 32, 'letters' => ['A', 'B', 'C', 'D', 'E', 'F']], // Sesuai baris 1-32
            default => throw new \Exception("Invalid aircraft type selected: " . $type),
        };
    }
}
