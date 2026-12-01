<template>
    <div
        class="nativephp-safe-area flex w-full flex-col justify-between bg-[#F8F9FA] text-[#1A1D20] select-none"
        style="min-height: max(580px, 100vh);"
    >
        <!-- Top Bar -->
        <header class="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 pb-3">
            <div class="flex items-center gap-3">
                <a
                    href="/detailing/close"
                    class="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-xs font-semibold tracking-wide text-slate-700 shadow-xs active:scale-95"
                >
                    <span aria-hidden="true">←</span>
                    <span>Products</span>
                </a>
                <div class="flex items-center gap-2">
                    <span class="h-2.5 w-2.5 rounded-full bg-[#B8860B]"></span>
                    <span class="text-xs font-bold tracking-[0.2em] text-slate-600 uppercase">EXPONIT LABS</span>
                </div>
            </div>

            <!-- Dual-Mode Toggle -->
            <div class="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 shadow-inner">
                <button
                    type="button"
                    @click="switchMode('quick')"
                    :class="[
                        'min-h-[38px] rounded-full px-4 text-xs font-bold tracking-wide transition',
                        mode === 'quick'
                            ? 'bg-[#1A1D20] text-white shadow-xs'
                            : 'text-slate-600 hover:text-[#1A1D20]',
                    ]"
                >
                    Quick View
                </button>
                <button
                    type="button"
                    @click="switchMode('story')"
                    :class="[
                        'min-h-[38px] rounded-full px-4 text-xs font-bold tracking-wide transition',
                        mode === 'story'
                            ? 'bg-[#8A6300] text-white shadow-xs'
                            : 'text-slate-600 hover:text-[#1A1D20]',
                    ]"
                >
                    Story Mode
                </button>
            </div>
        </header>

        <!-- MODE A: 5-Second Quick Mode -->
        <main v-if="mode === 'quick'" class="grid min-h-0 flex-1 grid-cols-1 gap-4 py-3 lg:grid-cols-12 lg:items-center lg:gap-6">
            <!-- Left Column: Positioning & Split Card -->
            <section class="flex flex-col justify-center gap-3.5 lg:col-span-6">
                <div>
                    <p class="text-[11px] font-bold tracking-[0.18em] text-[#8A6300] uppercase">
                        Neuro-Muscular Recovery OD
                    </p>
                    <h1 class="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        <span class="text-[#1A1D20]">SENSORIX</span><span class="text-[#B8860B]">-D3</span>
                    </h1>
                    <p class="mt-1.5 text-sm font-medium text-slate-600 sm:text-base">
                        Complete Nerve + Daily D3 Support in One Tablet.
                    </p>
                </div>

                <!-- 2-Column Split Card -->
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-extrabold tracking-wider text-[#1A1D20] uppercase">SENSORIX</span>
                            <span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                                Nerve Support
                            </span>
                        </div>
                        <ul class="mt-3 space-y-1.5 text-xs font-medium text-slate-700 sm:text-sm">
                            <li class="flex justify-between gap-2">
                                <span>Methylcobalamin</span>
                                <span class="font-bold text-[#1A1D20]">1500 mcg</span>
                            </li>
                            <li class="flex justify-between gap-2">
                                <span>Alpha Lipoic Acid</span>
                                <span class="font-bold text-[#1A1D20]">100 mg</span>
                            </li>
                            <li class="flex justify-between gap-2">
                                <span>Pyridoxine HCl (B6)</span>
                                <span class="font-bold text-[#1A1D20]">3 mg</span>
                            </li>
                            <li class="flex justify-between gap-2">
                                <span>Folic Acid</span>
                                <span class="font-bold text-[#1A1D20]">1.5 mg</span>
                            </li>
                        </ul>
                    </div>

                    <div class="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/45 bg-[#FFFDF7] p-4 shadow-xs">
                        <div>
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-extrabold tracking-wider text-[#8A6300] uppercase">D3</span>
                                <span class="rounded-full bg-[#FDF3D7] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A6300]">
                                    Musculoskeletal
                                </span>
                            </div>
                            <p class="mt-3 text-lg font-extrabold text-[#1A1D20]">Vitamin D3 1000 IU</p>
                            <p class="mt-1 text-xs font-medium text-slate-600">
                                Daily maintenance built into the same tablet—no forgotten weekly sachets.
                            </p>
                        </div>
                        <div class="mt-3 rounded-xl border border-[#D4AF37]/30 bg-white/80 px-3 py-2 text-[11px] font-semibold text-[#8A6300]">
                            For overlapping tingling, aches &amp; fatigue
                        </div>
                    </div>
                </div>
            </section>

            <!-- Right Column: Interactive 3D Viewport -->
            <section class="relative flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-3xl border border-slate-200/80 bg-radial from-white via-[#F6F7F9] to-[#ECEFF3] lg:col-span-6 lg:min-h-[380px]">
                <canvas ref="canvasRef" class="h-full w-full min-h-[280px] touch-none"></canvas>
                <div
                    v-if="stageError"
                    class="absolute inset-4 flex items-center justify-center rounded-2xl border border-amber-300 bg-amber-50 p-4 text-center text-xs font-semibold text-amber-900"
                >
                    3D Preview unavailable on this WebView: {{ stageError }}
                </div>
                <div class="pointer-events-none absolute right-3 bottom-3 rounded-full border border-slate-200/90 bg-white/85 px-3 py-1 text-[11px] font-semibold text-slate-600 backdrop-blur-xs">
                    Drag to rotate 360° · Placeholder 3D
                </div>
            </section>
        </main>

        <!-- MODE B: 90-Second Tap-to-Scene Story Mode -->
        <main v-else class="relative flex min-h-0 flex-1 flex-col justify-between py-3">
            <!-- Story Headline & Step Pills -->
            <div class="z-10 flex flex-wrap items-start justify-between gap-3">
                <div class="max-w-2xl">
                    <p class="text-[11px] font-bold tracking-[0.18em] text-[#8A6300] uppercase">
                        {{ currentScene.eyebrow }}
                    </p>
                    <h2 class="mt-1 text-2xl font-extrabold tracking-tight text-[#1A1D20] sm:text-3xl">
                        {{ currentScene.headline }}
                    </h2>
                </div>

                <!-- Step Indicator -->
                <div class="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white p-1 shadow-xs">
                    <button
                        v-for="step in [1, 2, 3]"
                        :key="step"
                        type="button"
                        @click="goToScene(step)"
                        :class="[
                            'min-h-[34px] min-w-[34px] rounded-full px-3 text-xs font-bold transition',
                            sceneIndex === step
                                ? 'bg-[#1A1D20] text-white'
                                : 'text-slate-500 hover:text-[#1A1D20]',
                        ]"
                    >
                        {{ step }}
                    </button>
                </div>
            </div>

            <!-- Interactive 3D Stage + Scene-Specific Overlays -->
            <div class="relative my-2 flex min-h-[250px] flex-1 items-center justify-center overflow-hidden rounded-3xl border border-slate-200/80 bg-radial from-white via-[#F6F7F9] to-[#ECEFF3]">
                <canvas
                    ref="canvasRef"
                    class="h-full w-full min-h-[250px] touch-none"
                    @click="handleStageTap"
                ></canvas>

                <!-- Scene 1 Overlay: Clinical Overlap -->
                <template v-if="sceneIndex === 1">
                    <div class="pointer-events-none absolute inset-x-4 bottom-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
                        <div class="rounded-2xl border border-slate-200 bg-white/92 px-4 py-2.5 shadow-xs backdrop-blur-xs">
                            <p class="text-xs font-extrabold text-slate-700 uppercase">Nerve Fatigue</p>
                            <p class="text-xs font-medium text-slate-600">Tingling, numbness</p>
                        </div>

                        <button
                            type="button"
                            @click.stop="toggleMerge"
                            class="pointer-events-auto min-h-[44px] rounded-full bg-[#1A1D20] px-5 text-xs font-bold tracking-wide text-white shadow-md active:scale-95"
                        >
                            {{ merged ? 'Merged: Your Everyday OPD Patient ✓' : 'Tap to Merge Both Gaps →' }}
                        </button>

                        <div class="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDF7]/95 px-4 py-2.5 shadow-xs backdrop-blur-xs">
                            <p class="text-xs font-extrabold text-[#8A6300] uppercase">D3 Fatigue</p>
                            <p class="text-xs font-medium text-slate-600">Aches, weakness</p>
                        </div>
                    </div>
                </template>

                <!-- Scene 2 Overlay: Name Split Hotspots -->
                <template v-else-if="sceneIndex === 2">
                    <div class="pointer-events-none absolute inset-x-4 bottom-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div class="pointer-events-auto flex gap-2">
                            <button
                                type="button"
                                @click.stop="selectHotspot('sensorix')"
                                :class="[
                                    'min-h-[44px] rounded-full border px-5 text-xs font-extrabold tracking-wider uppercase transition',
                                    hotspot === 'sensorix'
                                        ? 'border-[#1A1D20] bg-[#1A1D20] text-white shadow-md'
                                        : 'border-slate-300 bg-white/95 text-[#1A1D20]',
                                ]"
                            >
                                SENSORIX
                            </button>
                            <button
                                type="button"
                                @click.stop="selectHotspot('d3')"
                                :class="[
                                    'min-h-[44px] rounded-full border px-5 text-xs font-extrabold tracking-wider uppercase transition',
                                    hotspot === 'd3'
                                        ? 'border-[#8A6300] bg-[#8A6300] text-white shadow-md'
                                        : 'border-[#D4AF37]/60 bg-[#FFFDF7]/95 text-[#8A6300]',
                                ]"
                            >
                                D3
                            </button>
                        </div>

                        <div class="max-w-md rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-xs">
                            <template v-if="hotspot === 'd3'">
                                <p class="text-xs font-extrabold tracking-wider text-[#8A6300] uppercase">D3 — Daily Maintenance</p>
                                <p class="mt-1 text-sm font-bold text-[#1A1D20]">Vitamin D3 1000 IU</p>
                                <p class="mt-0.5 text-xs text-slate-600">Closes the musculoskeletal gap inside the same OD dose.</p>
                            </template>
                            <template v-else>
                                <p class="text-xs font-extrabold tracking-wider text-[#1A1D20] uppercase">SENSORIX — Nerve Support</p>
                                <p class="mt-1 text-xs font-semibold text-slate-700">
                                    Methylcobalamin 1500 mcg + ALA 100 mg + B6 3 mg + Folic Acid 1.5 mg
                                </p>
                            </template>
                        </div>
                    </div>
                </template>

                <!-- Scene 3 Overlay: Compliance Close -->
                <template v-else>
                    <div class="pointer-events-none absolute top-3 right-3 rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-600">
                        Spin Gold Alu-Alu Strip 360°
                    </div>
                </template>
            </div>

            <!-- Story Footer Controls -->
            <div class="z-10 flex items-center justify-between gap-3 pt-1">
                <p class="hidden text-xs font-medium text-slate-500 md:block">
                    {{ currentScene.cue }}
                </p>
                <div class="ml-auto flex items-center gap-2">
                    <button
                        v-if="sceneIndex > 1"
                        type="button"
                        @click="goToScene(sceneIndex - 1)"
                        class="min-h-[42px] rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-slate-700 active:scale-95"
                    >
                        ← Prev
                    </button>
                    <button
                        v-if="sceneIndex < 3"
                        type="button"
                        @click="advanceStory"
                        class="min-h-[42px] rounded-full bg-[#1A1D20] px-5 text-xs font-bold text-white shadow-sm active:scale-95"
                    >
                        Next →
                    </button>
                    <button
                        v-else
                        type="button"
                        @click="switchMode('quick')"
                        class="min-h-[42px] rounded-full bg-[#8A6300] px-5 text-xs font-bold text-white shadow-sm active:scale-95"
                    >
                        Summary View ✓
                    </button>
                </div>
            </div>
        </main>

        <!-- Bottom Compliance Strip (Shown in Quick View & Scene 3) -->
        <footer
            v-if="mode === 'quick' || sceneIndex === 3"
            class="grid shrink-0 grid-cols-3 gap-2.5 border-t border-slate-200/80 pt-3"
        >
            <div class="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs">
                <p class="text-xs font-extrabold text-[#1A1D20] sm:text-sm">1 Tablet OD</p>
                <p class="text-[11px] font-medium text-slate-500">No forgotten weekly sachets</p>
            </div>
            <div class="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs">
                <p class="text-xs font-extrabold text-[#1A1D20] sm:text-sm">Alu-Alu Pack</p>
                <p class="text-[11px] font-medium text-slate-500">Shields hygroscopic ALA &amp; B12</p>
            </div>
            <div class="rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF7] px-3.5 py-2.5 shadow-xs">
                <p class="text-xs font-extrabold text-[#8A6300] sm:text-sm">₹15 / Day</p>
                <p class="text-[11px] font-medium text-slate-600">MRP ₹150 / 10 Tablets</p>
            </div>
        </footer>
    </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { createSensorixStage } from './stage.js';

const mode = ref('quick');
const sceneIndex = ref(1);
const merged = ref(false);
const hotspot = ref('sensorix');
const canvasRef = ref(null);
const stageError = ref('');

let stage = null;

const scenes = {
    1: {
        eyebrow: 'Scene 1 of 3 · Clinical Trigger',
        headline: 'Tingling feet, body aches, and fatigue rarely come from one deficiency.',
        cue: 'Cue: "Treating only B12 leaves the Vitamin D3 gap open."',
    },
    2: {
        eyebrow: 'Scene 2 of 3 · Brand & Category Shift',
        headline: 'One OD tablet built for both gaps.',
        cue: 'Cue: "Sensorix covers sensory nerves; D3 covers daily 1000 IU maintenance."',
    },
    3: {
        eyebrow: 'Scene 3 of 3 · 30-Day Compliance Close',
        headline: 'Built for 30-Day Compliance.',
        cue: 'Cue: "Alu-Alu protection at ₹15/day so patients finish their 30-day course."',
    },
};

const currentScene = computed(() => scenes[sceneIndex.value]);

const syncStage = () => {
    stage?.applyState({
        mode: mode.value,
        sceneIndex: sceneIndex.value,
        merged: merged.value,
        hotspot: hotspot.value,
    });
};

const mountCanvas = async () => {
    await nextTick();
    if (!canvasRef.value) {
        return;
    }
    if (stage) {
        stage.destroy();
        stage = null;
    }
    try {
        stageError.value = '';
        stage = createSensorixStage(canvasRef.value);
        syncStage();
    } catch (err) {
        stageError.value = err?.message || 'WebGL initialization failed';
    }
};

const switchMode = async (nextMode) => {
    if (mode.value === nextMode) {
        return;
    }
    mode.value = nextMode;
    if (nextMode === 'story') {
        sceneIndex.value = 1;
        merged.value = false;
        hotspot.value = 'sensorix';
    }
    await mountCanvas();
};

const goToScene = (step) => {
    sceneIndex.value = step;
    if (step === 1) {
        merged.value = false;
    }
    syncStage();
};

const toggleMerge = () => {
    merged.value = !merged.value;
    syncStage();
};

const handleStageTap = () => {
    if (mode.value === 'story' && sceneIndex.value === 1 && !merged.value) {
        merged.value = true;
        syncStage();
    }
};

const advanceStory = () => {
    if (sceneIndex.value === 1 && !merged.value) {
        merged.value = true;
        syncStage();
        return;
    }
    if (sceneIndex.value < 3) {
        sceneIndex.value += 1;
        syncStage();
    }
};

const selectHotspot = (target) => {
    hotspot.value = target;
    syncStage();
};

watch([sceneIndex, merged, hotspot], syncStage);

onMounted(() => {
    mountCanvas();
});

onBeforeUnmount(() => {
    stage?.destroy();
    stage = null;
});
</script>
