import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function traceRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

/**
 * Draw crisp procedural front/back artwork for the placeholder Sensorix-D3 box.
 * Drop-in replacement: swap `createProceduralBox` / `createProceduralStrip` with
 * `GLTFLoader` when `sensorix-box.glb` and `sensorix-strip.glb` are ready.
 */
function makeBoxFaceTexture(side) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle clinical off-white gradient
    const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGrad.addColorStop(0, '#FFFFFF');
    bgGrad.addColorStop(1, '#F1F3F5');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top metallic gold band
    const goldGrad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    goldGrad.addColorStop(0, '#9A6F04');
    goldGrad.addColorStop(0.5, '#D4AF37');
    goldGrad.addColorStop(1, '#B8860B');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(0, 0, canvas.width, 28);

    // Border hairline
    ctx.strokeStyle = '#DCE1E7';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 44, canvas.width - 36, canvas.height - 62);

    if (side === 'front') {
        ctx.fillStyle = '#6C757D';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('EXPONIT LABS', 56, 102);

        ctx.fillStyle = '#8A6300';
        ctx.font = '700 20px sans-serif';
        ctx.fillText('NEURO-MUSCULAR RECOVERY OD', 56, 146);

        // Brand Lockup: SENSORIX (Charcoal) + -D3 (Gold)
        ctx.fillStyle = '#1A1D20';
        ctx.font = '800 94px sans-serif';
        ctx.fillText('SENSORIX', 52, 268);
        const w = ctx.measureText('SENSORIX').width;
        ctx.fillStyle = '#B8860B';
        ctx.fillText('-D3', 56 + w, 268);

        ctx.fillStyle = '#495057';
        ctx.font = '500 26px sans-serif';
        ctx.fillText('Methylcobalamin 1500 mcg + Alpha Lipoic Acid 100 mg', 56, 342);
        ctx.fillText('Pyridoxine HCl 3 mg + Folic Acid 1.5 mg + Vitamin D3 1000 IU', 56, 382);

        // Bottom pill badges
        ctx.fillStyle = '#1A1D20';
        traceRoundedRect(ctx, 56, 472, 270, 68, 14);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 24px sans-serif';
        ctx.fillText('10 Alu-Alu Tablets', 78, 515);

        ctx.fillStyle = '#FDF6E3';
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 3;
        traceRoundedRect(ctx, 350, 472, 220, 68, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#8A6300';
        ctx.font = '700 24px sans-serif';
        ctx.fillText('MRP ₹150 · OD', 382, 515);
    } else {
        ctx.fillStyle = '#1A1D20';
        ctx.font = '700 32px sans-serif';
        ctx.fillText('SENSORIX-D3 Composition (Per Film-Coated Tablet)', 56, 112);

        const rows = [
            ['Methylcobalamin IP', '1500 mcg'],
            ['Alpha Lipoic Acid USP', '100 mg'],
            ['Pyridoxine Hydrochloride IP', '3 mg'],
            ['Folic Acid IP', '1.5 mg'],
            ['Vitamin D3 IP', '1000 IU'],
        ];

        ctx.font = '500 25px sans-serif';
        rows.forEach(([name, dose], idx) => {
            const y = 186 + idx * 54;
            ctx.fillStyle = '#343A40';
            ctx.fillText(name, 56, y);
            ctx.fillStyle = '#8A6300';
            ctx.font = '700 25px sans-serif';
            ctx.fillText(dose, 780, y);
            ctx.font = '500 25px sans-serif';
            ctx.strokeStyle = '#E9ECEF';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(56, y + 16);
            ctx.lineTo(canvas.width - 56, y + 16);
            ctx.stroke();
        });

        ctx.fillStyle = '#495057';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('Dosage: 1 Tablet Once Daily   |   Alu-Alu Moisture Barrier', 56, 524);
        ctx.fillStyle = '#8A6300';
        ctx.fillText('MRP ₹150.00 / 10 Tablets   |   WHO-GMP Certified', 56, 562);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
}

function makeBoxSideTexture(label) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#F8F9FA';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#B8860B';
    ctx.fillRect(0, 0, canvas.width, 18);

    ctx.fillStyle = '#1A1D20';
    ctx.font = '800 44px sans-serif';
    ctx.fillText(label, 34, 146);

    ctx.fillStyle = '#8A6300';
    ctx.font = '700 24px sans-serif';
    ctx.fillText('EXPONIT LABS  ·  ₹15 / DAY', 36, 194);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

function makeGoldFoilTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#B98A1B');
    grad.addColorStop(0.35, '#DFBD5C');
    grad.addColorStop(0.65, '#B8860B');
    grad.addColorStop(1, '#D7B450');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle brushed foil horizontal lines
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    for (let y = 0; y < canvas.height; y += 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    ctx.fillStyle = 'rgba(26, 29, 32, 0.72)';
    ctx.font = '800 28px sans-serif';
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 3; col++) {
            const x = 44 + col * 340 + (row % 2) * 40;
            const y = 78 + row * 120;
            ctx.fillText('SENSORIX-D3', x, y);
            ctx.font = '600 17px sans-serif';
            ctx.fillText('1500 mcg · ALA · D3 1000 IU', x, y + 26);
            ctx.font = '800 28px sans-serif';
        }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
}

export function createSensorixAssets(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    const environment = envTarget.texture;
    pmrem.dispose();

    // 1. Placeholder Outer Box
    const boxGroup = new THREE.Group();
    const frontTex = makeBoxFaceTexture('front');
    const backTex = makeBoxFaceTexture('back');
    const sideTex = makeBoxSideTexture('SENSORIX-D3');

    const boxMaterials = [
        new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.42, metalness: 0.06 }),
        new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.42, metalness: 0.06 }),
        new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.35, metalness: 0.12 }),
        new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.42, metalness: 0.06 }),
        new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.34, metalness: 0.05 }),
        new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.38, metalness: 0.04 }),
    ];

    const boxMesh = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.48, 0.56), boxMaterials);
    boxGroup.add(boxMesh);

    // Subtle metallic gold trim bezel around box edge
    const trimMat = new THREE.MeshStandardMaterial({
        color: 0xc99a2e,
        metalness: 0.8,
        roughness: 0.25,
    });
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.04, 0.57), trimMat);
    topTrim.position.y = 0.725;
    boxGroup.add(topTrim);

    // 2. Placeholder Gold Alu-Alu Strip (10 blister domes: 2 x 5)
    const stripGroup = new THREE.Group();
    const goldBackTex = makeGoldFoilTexture();

    const stripMaterials = [
        new THREE.MeshStandardMaterial({ color: 0xc8cdd3, metalness: 0.85, roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ color: 0xc8cdd3, metalness: 0.85, roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ color: 0xc8cdd3, metalness: 0.85, roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ color: 0xc8cdd3, metalness: 0.85, roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ color: 0xd6dbe0, metalness: 0.88, roughness: 0.22 }), // Silver Alu front
        new THREE.MeshStandardMaterial({ map: goldBackTex, metalness: 0.72, roughness: 0.28 }), // Gold Alu back
    ];

    const foilBase = new THREE.Mesh(new THREE.BoxGeometry(2.18, 1.06, 0.035), stripMaterials);
    stripGroup.add(foilBase);

    const blisterMat = new THREE.MeshStandardMaterial({
        color: 0xe2e6ea,
        metalness: 0.9,
        roughness: 0.18,
    });

    const domeGeo = new THREE.SphereGeometry(0.145, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 5; col++) {
            const dome = new THREE.Mesh(domeGeo, blisterMat);
            dome.rotation.x = Math.PI / 2;
            dome.scale.set(1.05, 0.72, 1.05);
            dome.position.set(-0.8 + col * 0.4, 0.24 - row * 0.48, 0.015);
            stripGroup.add(dome);
        }
    }

    // 3. Clinical Overlap Rings (Story Mode Scene 1)
    const ringsGroup = new THREE.Group();
    const nerveRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.14, 32, 80),
        new THREE.MeshPhysicalMaterial({
            color: 0x64748b,
            roughness: 0.22,
            metalness: 0.15,
            transmission: 0.2,
            transparent: true,
            opacity: 0.92,
        }),
    );
    const d3Ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.14, 32, 80),
        new THREE.MeshPhysicalMaterial({
            color: 0xc99a2e,
            roughness: 0.2,
            metalness: 0.55,
            transparent: true,
            opacity: 0.94,
        }),
    );

    nerveRing.position.set(-0.98, 0, 0);
    d3Ring.position.set(0.98, 0, 0);
    ringsGroup.add(nerveRing, d3Ring);

    const dispose = () => {
        envTarget.dispose();
        [frontTex, backTex, sideTex, goldBackTex].forEach((t) => t.dispose());
        [boxGroup, stripGroup, ringsGroup].forEach((group) => {
            group.traverse((obj) => {
                if (obj.geometry) {
                    obj.geometry.dispose();
                }
                if (obj.material) {
                    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                    mats.forEach((m) => m.dispose());
                }
            });
        });
    };

    return {
        environment,
        boxGroup,
        stripGroup,
        ringsGroup,
        nerveRing,
        d3Ring,
        dispose,
    };
}
