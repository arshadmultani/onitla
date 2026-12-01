<?php

namespace App\NativeComponents;

use Illuminate\View\View;
use Native\Mobile\Edge\Layouts\Builders\NavBarOptions;
use Native\Mobile\Edge\NativeComponent;

class SensorixDetailing extends NativeComponent
{
    public string $jumpOrigin = '';

    /**
     * Detect whether the screen is running inside NativePHP Jump and capture the proxy origin.
     */
    public function mount(): void
    {
        $bridgePort = $_SERVER['JUMP_BRIDGE_PORT'] ?? getenv('JUMP_BRIDGE_PORT');

        if ($bridgePort !== false && $bridgePort !== '') {
            $host = (string) (request()->header('X-Forwarded-Host') ?: request()->getHttpHost());

            if ($host !== '') {
                $scheme = (string) (request()->header('X-Forwarded-Proto') ?: request()->getScheme() ?: 'http');
                $this->jumpOrigin = "{$scheme}://{$host}";
            }
        }
    }

    /**
     * Hide the native top bar so the 3D presentation uses the full tablet viewport.
     */
    public function navigationOptions(): ?NavBarOptions
    {
        return NavBarOptions::make()->hidden();
    }

    /**
     * Pop back to the native product launcher when the embedded WebView closes.
     */
    public function handleNavigated(string $url): void
    {
        $path = parse_url($url, PHP_URL_PATH) ?? '';

        if ($path === '/detailing/close') {
            $this->back();
        }
    }

    /**
     * Render the fullscreen embedded WebView hosting the Three.js deck.
     */
    public function render(): View
    {
        return view('native.sensorix-detailing');
    }
}
