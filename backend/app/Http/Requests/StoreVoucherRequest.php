<?php

// app/Http/Requests/StoreVoucherRequest.php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreVoucherRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string',
            'id' => 'required|string',
            'flightNumber' => 'required|string',
            'date' => 'required|date_format:Y-m-d',
            'aircraft' => 'required|in:ATR,Airbus 320,Boeing 737 Max',
        ];
    }
}
