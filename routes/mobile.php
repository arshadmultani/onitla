<?php

use App\NativeComponents\ProductLauncher;
use App\NativeComponents\SensorixDetailing;
use Illuminate\Support\Facades\Route;

Route::native('/', ProductLauncher::class);
Route::native('/sensorix-d3', SensorixDetailing::class);
