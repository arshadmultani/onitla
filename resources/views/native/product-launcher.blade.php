@use('App\Icons\Android')
@use('App\Icons\Ios')

<native:top-bar title="Exponit Labs" subtitle="Field Detailing · Offline" />

<native:scroll-view class="w-full h-full bg-theme-background">
    <native:column class="w-full p-5 gap-5">
        {{-- Hero Product Card --}}
        <native:column class="w-full rounded-2xl bg-theme-surface border border-theme-outline p-5 gap-4">
            <native:row class="w-full items-center justify-between gap-2">
                <native:text class="text-xs font-bold text-theme-accent tracking-wider">HERO PRODUCT · GP &amp; MBBS</native:text>
                <native:text class="text-xs font-semibold text-theme-on-surface-variant bg-theme-surface-variant px-3 py-1 rounded-full">MRP ₹150 / 10 Tabs</native:text>
            </native:row>

            <native:column class="w-full gap-1">
                <native:row class="items-center gap-2">
                    <native:icon :ios="Ios::PillsFill" :android="Android::Medication" :size="24" class="text-theme-accent" />
                    <native:text class="text-2xl font-bold text-theme-on-surface">SENSORIX-D3</native:text>
                </native:row>
                <native:text class="text-sm text-theme-on-surface-variant">
                    Neuro-Muscular Recovery OD — Complete Nerve + Daily 1000 IU Vitamin D3 in one moisture-protected tablet.
                </native:text>
            </native:column>

            <native:row class="w-full gap-2">
                <native:text class="text-xs font-semibold text-theme-on-surface bg-theme-surface-variant px-3 py-1.5 rounded-lg">1 Tablet OD</native:text>
                <native:text class="text-xs font-semibold text-theme-on-surface bg-theme-surface-variant px-3 py-1.5 rounded-lg">Alu-Alu Pack</native:text>
                <native:text class="text-xs font-semibold text-theme-accent bg-theme-accent/10 px-3 py-1.5 rounded-lg">₹15 / Day</native:text>
            </native:row>

            <native:button
                variant="primary"
                size="lg"
                :ios-icon="Ios::PlayFill"
                :android-icon="Android::PlayArrow"
                @tap="openSensorix"
            >
                Launch 3D Detailing
            </native:button>
        </native:column>

        @if ($statusNotice !== '')
            <native:row class="w-full rounded-xl bg-theme-surface-variant border border-theme-outline-variant p-3 items-center gap-2">
                <native:icon :ios="Ios::Arrow2Circlepath" :android="Android::Sync" :size="18" class="text-theme-accent" />
                <native:text class="text-xs text-theme-on-surface-variant">{{ $statusNotice }}</native:text>
            </native:row>
        @endif

        {{-- Phase 2 Portfolio & MR Tools --}}
        <native:column class="w-full gap-3">
            <native:text class="text-xs font-bold text-theme-on-surface-variant tracking-wider">PHASE 2 PORTFOLIO &amp; MR TOOLS</native:text>

            @foreach ($upcomingProducts as $product)
                <native:pressable
                    native:key="upcoming-{{ $product['name'] }}"
                    class="w-full rounded-xl bg-theme-surface border border-theme-outline-variant p-4"
                    @tap="notifyPortfolio"
                >
                    <native:row class="w-full items-center justify-between gap-3">
                        <native:column class="flex-1 gap-0.5">
                            <native:text class="text-base font-semibold text-theme-on-surface">{{ $product['name'] }}</native:text>
                            <native:text class="text-xs text-theme-on-surface-variant">{{ $product['detail'] }}</native:text>
                        </native:column>
                        <native:text class="text-xs font-medium text-theme-on-surface-variant">Phase 2</native:text>
                    </native:row>
                </native:pressable>
            @endforeach

            <native:pressable
                class="w-full rounded-xl bg-theme-surface border border-theme-outline-variant p-4"
                @tap="notifyDcr"
            >
                <native:row class="w-full items-center justify-between gap-3">
                    <native:row class="items-center gap-3 flex-1">
                        <native:icon :ios="Ios::Arrow2Circlepath" :android="Android::Sync" :size="20" class="text-theme-secondary" />
                        <native:column class="gap-0.5">
                            <native:text class="text-base font-semibold text-theme-on-surface">Doctor DCR &amp; Sync</native:text>
                            <native:text class="text-xs text-theme-on-surface-variant">Offline call logging synced to Exponit Labs API</native:text>
                        </native:column>
                    </native:row>
                    <native:icon :ios="Ios::ChevronRight" :android="Android::ChevronRight" :size="18" class="text-theme-on-surface-variant" />
                </native:row>
            </native:pressable>
        </native:column>
    </native:column>
</native:scroll-view>
