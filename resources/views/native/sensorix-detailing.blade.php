@if ($jumpOrigin !== '')
    <native:webview
        :src="$jumpOrigin . '/detailing/sensorix-d3'"
        javascript
        dom-storage
        fullscreen
        @navigated="handleNavigated"
    />
@else
    <native:webview
        php
        src="/detailing/sensorix-d3"
        fullscreen
        @navigated="handleNavigated"
    />
@endif
