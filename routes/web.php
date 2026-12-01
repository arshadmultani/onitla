<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect('/detailing/sensorix-d3'));

Route::get('/detailing/sensorix-d3', fn () => view('detailing.sensorix-d3'))->name('detailing.sensorix-d3');

Route::get('/detailing/close', fn () => redirect('/detailing/sensorix-d3'))->name('detailing.close');
