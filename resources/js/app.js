import { createApp } from 'vue';
import SensorixApp from './sensorix/App.vue';

const mountEl = document.getElementById('sensorix-app');

if (mountEl) {
    createApp(SensorixApp).mount(mountEl);
}
