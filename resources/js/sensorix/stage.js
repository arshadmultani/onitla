import * as THREE from 'three';
import gsap from 'gsap';
import { createSensorixAssets } from './models.js';

export function createSensorixStage(canvasEl) {
    const renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
    });

    // Cap DPR at 2 to prevent thermal throttling on high-DPI Android tablets
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0.15, 5.2);

    const assets = createSensorixAssets(renderer);
    scene.environment = assets.environment;

    // Soft studio key + rim fill (zero shadow-map overhead)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4, 5, 6);
    const fillLight = new THREE.DirectionalLight(0xfef3c7, 0.65);
    fillLight.position.set(-5, -2, 3);
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(keyLight, fillLight, ambientLight);

    // Master stage pivot that users can rotate 360° with 1 finger
    const interactivePivot = new THREE.Group();
    scene.add(interactivePivot);
    interactivePivot.add(assets.boxGroup, assets.stripGroup, assets.ringsGroup);

    // Pointer / touch orbit state
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = -0.24;
    let targetRotX = 0.08;
    let currentRotY = targetRotY;
    let currentRotX = targetRotX;
    let allowFreeSpin = true;

    const onPointerDown = (e) => {
        if (!allowFreeSpin) {
            return;
        }
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        canvasEl.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
        if (!isDragging || !allowFreeSpin) {
            return;
        }
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;

        targetRotY += dx * 0.009;
        targetRotX = Math.max(-0.55, Math.min(0.55, targetRotX + dy * 0.006));
    };

    const onPointerUp = (e) => {
        isDragging = false;
        canvasEl.releasePointerCapture?.(e.pointerId);
    };

    canvasEl.addEventListener('pointerdown', onPointerDown);
    canvasEl.addEventListener('pointermove', onPointerMove);
    canvasEl.addEventListener('pointerup', onPointerUp);
    canvasEl.addEventListener('pointercancel', onPointerUp);

    const resize = () => {
        const parent = canvasEl.parentElement;
        if (!parent) {
            return;
        }
        const width = Math.max(parent.clientWidth, 1);
        const height = Math.max(parent.clientHeight, 1);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    };

    let resizeRaf = null;
    const resizeObserver = new ResizeObserver(() => {
        if (resizeRaf !== null) {
            cancelAnimationFrame(resizeRaf);
        }
        resizeRaf = requestAnimationFrame(() => {
            resizeRaf = null;
            resize();
        });
    });
    if (canvasEl.parentElement) {
        resizeObserver.observe(canvasEl.parentElement);
    }
    resize();

    const applyState = ({ mode, sceneIndex = 1, merged = false, hotspot = null }) => {
        gsap.killTweensOf([
            camera.position,
            assets.boxGroup.position,
            assets.boxGroup.rotation,
            assets.boxGroup.scale,
            assets.stripGroup.position,
            assets.stripGroup.rotation,
            assets.stripGroup.scale,
            assets.ringsGroup.scale,
            assets.nerveRing.position,
            assets.nerveRing.rotation,
            assets.d3Ring.position,
            assets.d3Ring.rotation,
        ]);

        const ease = 'power3.out';
        const dur = 0.75;

        if (mode === 'quick') {
            allowFreeSpin = true;
            targetRotY = -0.22;
            targetRotX = 0.08;

            assets.boxGroup.visible = true;
            assets.stripGroup.visible = true;

            gsap.to(camera.position, { x: 0, y: 0.12, z: 5.1, duration: dur, ease });
            gsap.to(assets.ringsGroup.scale, {
                x: 0.001,
                y: 0.001,
                z: 0.001,
                duration: 0.35,
                ease,
                onComplete: () => {
                    assets.ringsGroup.visible = false;
                },
            });

            gsap.to(assets.boxGroup.position, { x: -0.42, y: 0.16, z: -0.15, duration: dur, ease });
            gsap.to(assets.boxGroup.rotation, { x: 0.04, y: 0.18, z: 0, duration: dur, ease });
            gsap.to(assets.boxGroup.scale, { x: 0.92, y: 0.92, z: 0.92, duration: dur, ease });

            gsap.to(assets.stripGroup.position, { x: 0.62, y: -0.34, z: 0.55, duration: dur, ease });
            gsap.to(assets.stripGroup.rotation, { x: -0.16, y: -0.34, z: 0.12, duration: dur, ease });
            gsap.to(assets.stripGroup.scale, { x: 0.9, y: 0.9, z: 0.9, duration: dur, ease });
            return;
        }

        // Story Mode — Scene 1: Clinical Overlap Rings
        if (sceneIndex === 1) {
            allowFreeSpin = false;
            targetRotY = 0;
            targetRotX = 0.05;

            assets.ringsGroup.visible = true;
            gsap.to(camera.position, { x: 0, y: 0, z: merged ? 4.4 : 4.9, duration: dur, ease });
            gsap.to(assets.ringsGroup.scale, { x: 1, y: 1, z: 1, duration: dur, ease });

            gsap.to(assets.nerveRing.position, { x: merged ? -0.38 : -1.02, y: 0, z: 0.05, duration: dur, ease });
            gsap.to(assets.nerveRing.rotation, { x: merged ? 0.25 : 0.08, y: merged ? 0.35 : 0.18, duration: dur, ease });
            gsap.to(assets.d3Ring.position, { x: merged ? 0.38 : 1.02, y: 0, z: -0.05, duration: dur, ease });
            gsap.to(assets.d3Ring.rotation, { x: merged ? -0.25 : -0.08, y: merged ? -0.35 : -0.18, duration: dur, ease });

            gsap.to(assets.boxGroup.scale, {
                x: 0.001,
                y: 0.001,
                z: 0.001,
                duration: 0.35,
                ease,
                onComplete: () => {
                    assets.boxGroup.visible = false;
                },
            });
            gsap.to(assets.stripGroup.scale, {
                x: 0.001,
                y: 0.001,
                z: 0.001,
                duration: 0.35,
                ease,
                onComplete: () => {
                    assets.stripGroup.visible = false;
                },
            });
            return;
        }

        // Story Mode — Scene 2: The Name Split (Box Hero + Hotspot Rotation)
        if (sceneIndex === 2) {
            allowFreeSpin = true;
            targetRotY = hotspot === 'sensorix' ? 0.22 : hotspot === 'd3' ? -0.28 : -0.08;
            targetRotX = 0.06;

            assets.boxGroup.visible = true;
            gsap.to(camera.position, { x: 0, y: 0.05, z: 4.15, duration: dur, ease });
            gsap.to(assets.boxGroup.position, { x: 0, y: 0.04, z: 0, duration: dur, ease });
            gsap.to(assets.boxGroup.rotation, { x: 0.02, y: 0, z: 0, duration: dur, ease });
            gsap.to(assets.boxGroup.scale, { x: 1.05, y: 1.05, z: 1.05, duration: dur, ease });

            gsap.to(assets.ringsGroup.scale, {
                x: 0.001,
                y: 0.001,
                z: 0.001,
                duration: 0.3,
                ease,
                onComplete: () => {
                    assets.ringsGroup.visible = false;
                },
            });
            gsap.to(assets.stripGroup.scale, {
                x: 0.001,
                y: 0.001,
                z: 0.001,
                duration: 0.3,
                ease,
                onComplete: () => {
                    assets.stripGroup.visible = false;
                },
            });
            return;
        }

        // Story Mode — Scene 3: Compliance Close (Box slides back, Gold Strip centers)
        allowFreeSpin = true;
        targetRotY = -0.18;
        targetRotX = 0.08;

        assets.boxGroup.visible = true;
        assets.stripGroup.visible = true;

        gsap.to(camera.position, { x: 0, y: 0.06, z: 4.1, duration: dur, ease });
        gsap.to(assets.ringsGroup.scale, {
            x: 0.001,
            y: 0.001,
            z: 0.001,
            duration: 0.3,
            ease,
            onComplete: () => {
                assets.ringsGroup.visible = false;
            },
        });

        gsap.to(assets.boxGroup.position, { x: -1.65, y: 0.35, z: -1.15, duration: dur, ease });
        gsap.to(assets.boxGroup.rotation, { x: 0.05, y: 0.45, z: 0, duration: dur, ease });
        gsap.to(assets.boxGroup.scale, { x: 0.68, y: 0.68, z: 0.68, duration: dur, ease });

        gsap.to(assets.stripGroup.position, { x: 0.12, y: 0.02, z: 0.35, duration: dur, ease });
        gsap.to(assets.stripGroup.rotation, { x: -0.06, y: 0.08, z: 0.04, duration: dur, ease });
        gsap.to(assets.stripGroup.scale, { x: 1.08, y: 1.08, z: 1.08, duration: dur, ease });
    };

    let rafId = null;
    const clock = new THREE.Clock();

    const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        currentRotY += (targetRotY - currentRotY) * 0.09;
        currentRotX += (targetRotX - currentRotX) * 0.09;

        interactivePivot.rotation.y = currentRotY + (allowFreeSpin && !isDragging ? Math.sin(t * 0.65) * 0.045 : 0);
        interactivePivot.rotation.x = currentRotX;
        interactivePivot.position.y = Math.sin(t * 1.1) * 0.035;

        renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
        if (document.hidden && rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        } else if (!document.hidden && rafId === null) {
            animate();
        }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    animate();

    const destroy = () => {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
        }
        if (resizeRaf !== null) {
            cancelAnimationFrame(resizeRaf);
        }
        document.removeEventListener('visibilitychange', onVisibilityChange);
        canvasEl.removeEventListener('pointerdown', onPointerDown);
        canvasEl.removeEventListener('pointermove', onPointerMove);
        canvasEl.removeEventListener('pointerup', onPointerUp);
        canvasEl.removeEventListener('pointercancel', onPointerUp);
        resizeObserver.disconnect();
        assets.dispose();
        renderer.dispose();
    };

    return {
        applyState,
        destroy,
    };
}
