<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateVouchersTable extends Migration
{
    public function up()
    {
        Schema::create('vouchers', function (Blueprint $table) {
            $table->id();
            $table->string('crew_name');
            $table->string('crew_id');
            $table->string('flight_number');
            $table->string('flight_date');
            $table->string('aircraft_type');
            $table->string('seat1');
            $table->string('seat2');
            $table->string('seat3');
            $table->timestamps();

            // Bagian ini tadi yang bikin error karena ada
            // Sekarang sudah bersih:
            $table->unique(['flight_number', 'flight_date']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('vouchers');
    }
}
