<?php

namespace App\NativeComponents;

use Illuminate\View\View;
use Native\Mobile\Edge\NativeComponent;
use Native\Mobile\Facades\Dialog;

class ProductLauncher extends NativeComponent
{
    public string $statusNotice = '';

    /**
     * Navigate to the fullscreen Sensorix-D3 3D detailing WebView screen.
     */
    public function openSensorix(): void
    {
        $this->navigate('/sensorix-d3');
    }

    /**
     * Inform the MR that secondary portfolio decks arrive in Phase 2.
     */
    public function notifyPortfolio(): void
    {
        $message = 'Phase 2 portfolio decks are queued after Sensorix-D3 field validation.';
        $this->statusNotice = $message;
        Dialog::toast($message);
    }

    /**
     * Inform the MR that DCR & offline sync arrive in Phase 2.
     */
    public function notifyDcr(): void
    {
        $message = 'Doctor DCR & sync with Exponit Labs API arrive in Phase 2.';
        $this->statusNotice = $message;
        Dialog::toast($message);
    }

    /**
     * Render the native EDGE product launcher screen.
     */
    public function render(): View
    {
        return view('native.product-launcher', [
            'upcomingProducts' => [
                ['name' => 'Acevonit-SP', 'detail' => 'Aceclofenac + Paracetamol + Serratiopeptidase'],
                ['name' => 'Gastronit-DSR', 'detail' => 'Pantoprazole + Domperidone SR'],
                ['name' => 'Laur-M', 'detail' => 'Montelukast + Levocetirizine'],
            ],
        ]);
    }
}
