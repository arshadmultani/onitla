<?php

use App\NativeComponents\ProductLauncher;
use App\NativeComponents\SensorixDetailing;
use Native\Mobile\Testing\Native;

it('renders the Sensorix-D3 hero launcher screen and navigates to detailing', function () {
    Native::test(ProductLauncher::class)
        ->assertSee('SENSORIX-D3')
        ->assertSee('Launch 3D Detailing')
        ->assertSee('MRP ₹150 / 10 Tabs')
        ->tap('Launch 3D Detailing')
        ->assertNavigatedTo('/sensorix-d3');
});

it('shows Phase 2 notice when tapping upcoming portfolio items', function () {
    Native::test(ProductLauncher::class)
        ->tap('Acevonit-SP')
        ->assertSet('statusNotice', 'Phase 2 portfolio decks are queued after Sensorix-D3 field validation.')
        ->assertSee('Phase 2 portfolio decks are queued after Sensorix-D3 field validation.');

    Native::test(ProductLauncher::class)
        ->tap('Doctor DCR & Sync')
        ->assertSet('statusNotice', 'Doctor DCR & sync with Exponit Labs API arrive in Phase 2.')
        ->assertSee('Doctor DCR & sync with Exponit Labs API arrive in Phase 2.');
});

it('mounts the fullscreen php webview for Sensorix-D3 detailing', function () {
    Native::test(SensorixDetailing::class)
        ->assertElement('webview', function (array $node): bool {
            return ($node['props']['php'] ?? false) === true
                && ($node['props']['fullscreen'] ?? false) === true
                && ($node['props']['src'] ?? '') === '/detailing/sensorix-d3';
        });
});

it('uses the Jump proxy origin when running under native:jump', function () {
    $_SERVER['JUMP_BRIDGE_PORT'] = '3002';
    request()->headers->set('X-Forwarded-Host', '192.168.1.50:3000');
    request()->headers->set('X-Forwarded-Proto', 'http');

    try {
        Native::test(SensorixDetailing::class)
            ->assertElement('webview', function (array $node): bool {
                return ($node['props']['php'] ?? false) === false
                    && ($node['props']['javascript'] ?? false) === true
                    && ($node['props']['dom_storage'] ?? false) === true
                    && ($node['props']['fullscreen'] ?? false) === true
                    && ($node['props']['src'] ?? '') === 'http://192.168.1.50:3000/detailing/sensorix-d3';
            });
    } finally {
        unset($_SERVER['JUMP_BRIDGE_PORT']);
        request()->headers->remove('X-Forwarded-Host');
        request()->headers->remove('X-Forwarded-Proto');
    }
});

it('serves the Sensorix-D3 3D presentation web route', function () {
    $this->get('/detailing/sensorix-d3')
        ->assertOk()
        ->assertSee('id="sensorix-app"', false);
});
