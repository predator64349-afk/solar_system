
import * as THREE from 'three';
import { OrbitControls } from
    'three/addons/controls/OrbitControls.js';

// ======================================
// 1. SCENE
// ======================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02040c);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1500
);

camera.position.set(0, 45, 85);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.body.appendChild(renderer.domElement);

// CONTROLS
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 5;
controls.maxDistance = 180;

// ======================================
// 2. LIGHTING
// ======================================

scene.add(new THREE.AmbientLight(0xffffff, 0.5));

const sunLight = new THREE.PointLight(
    0xffffff,
    100,
    500
);

sunLight.position.set(0, 0, 0);
scene.add(sunLight);

// Better color rendering
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;


// ======================================
// 3. TEXTURE LOADER
// ======================================

const textureLoader = new THREE.TextureLoader();

const textureBase = "https://threejs.org/examples/textures/planets/";

function applyTexture(material, filename) {
    textureLoader.load(
        textureBase + filename,

        texture => {
            texture.colorSpace = THREE.SRGBColorSpace;

            material.map = texture;
            material.color.set(0xffffff);
            material.needsUpdate = true;

            console.log("Texture loaded:", filename);
        },

        undefined,

        error => {
            console.error("Texture failed:", filename, error);
        }
    );
}


// ======================================
// 4. SUN
// ======================================

 // ======================================
 // 4. SUN - IMPROVED VERSION
 // ======================================

 const sunMaterial = new THREE.MeshBasicMaterial({
    color: 0xffa52b
});

applyTexture(sunMaterial, 'sun.jpg');

 const sun = new THREE.Mesh(
     new THREE.SphereGeometry(4, 96, 96),
     sunMaterial
 );

 scene.add(sun);

 // Inner corona
 const innerCoronaMaterial = new THREE.MeshBasicMaterial({
     color: 0xffa12b,
     transparent: true,
     opacity: 0.20,
     side: THREE.BackSide,
     blending: THREE.AdditiveBlending,
     depthWrite: false
 });

 const innerCorona = new THREE.Mesh(
     new THREE.SphereGeometry(4.7, 64, 64),
     innerCoronaMaterial
 );

 sun.add(innerCorona);

 // Outer corona
 const outerCoronaMaterial = new THREE.MeshBasicMaterial({
     color: 0xff5a00,
     transparent: true,
     opacity: 0.12,
     side: THREE.BackSide,
     blending: THREE.AdditiveBlending,
     depthWrite: false
 });

 const outerCorona = new THREE.Mesh(
     new THREE.SphereGeometry(5.5, 64, 64),
     outerCoronaMaterial
 );

 sun.add(outerCorona);


// ======================================
// 5. PLANET DATA
// ======================================

const planetData = [
    {
        name: 'Mercury',
        size: 0.5,
        distance: 7,
        speed: 0.047,
        texture: 'mercury.jpg',
        color:0xaaa9a5,
        diameter: '4,879 km',
        period: '88 Earth days',
        moons: '0',
        description: 'The smallest planet and the closest planet to the Sun.'
    },
    {
        name: 'Venus',
        size: 0.9,
        distance: 10,
        speed: 0.035,
        texture: 'venus.jpg',
        color:0xe8b66b,
        diameter: '12,104 km',
        period: '225 Earth days',
        moons: '0',
        description: 'A rocky planet with a very dense atmosphere.'
    },
    {
        name: 'Earth',
        size: 1,
        distance: 14,
        speed: 0.025,
        texture: 'earth_atmos_2048.jpg',
        color:0x2879d0,
        diameter: '12,742 km',
        period: '365.25 days',
        moons: '1',
        description: 'Our home planet. It has liquid water and supports known life.'
    },
    {
        name: 'Mars',
        size: 0.7,
        distance: 18,
        speed: 0.020,
        texture: 'mars_1k_color.jpg',
         color:0xc65335,
        diameter: '6,779 km',
        period: '687 Earth days',
        moons: '2',
        description: 'The Red Planet. A major target for planetary exploration.'
    },
    {
        name: 'Jupiter',
        size: 2.5,
        distance: 25,
        speed: 0.012,
        texture: 'jupiter.jpg',
         color:0xd5a477,
        diameter: '139,820 km',
        period: '11.86 Earth years',
        moons: '95 confirmed',
        description: 'The largest planet, famous for its Great Red Spot.'
    },
    {
        name: 'Saturn',
        size: 2,
        distance: 33,
        speed: 0.009,
        texture: 'saturn.jpg',
         color:0xd9c49a,
        diameter: '116,460 km',
        period: '29.45 Earth years',
        moons: '274 confirmed',
        description: 'A gas giant famous for its beautiful rings.'
    },
    {
        name: 'Uranus',
        size: 1.5,
        distance: 40,
        speed: 0.006,
        texture: 'uranus.jpg',
         color:0x79dce5,
        diameter: '50,724 km',
        period: '84 Earth years',
        moons: '28 confirmed',
        description: 'An ice giant that rotates almost on its side.'
    },
    {
        name: 'Neptune',
        size: 1.5,
        distance: 47,
        speed: 0.004,
        texture: 'neptune.jpg',
         color:0x3155c7,
        diameter: '49,244 km',
        period: '164.8 Earth years',
        moons: '16 confirmed',
        description: 'A distant ice giant with powerful winds.'
    }
];

// ======================================
// 6. ORBIT PATH
// ======================================

function createOrbit(distance) {

    const points = [];

    for (let i = 0; i <= 128; i++) {

        const angle = i / 128 * Math.PI * 2;

        points.push(
            new THREE.Vector3(
                Math.cos(angle) * distance,
                0,
                Math.sin(angle) * distance
            )
        );
    }

    const geometry = new THREE.BufferGeometry()
        .setFromPoints(points);

    const line = new THREE.LineLoop(
        geometry,
        new THREE.LineBasicMaterial({
            color: 0x334155,
            transparent: true,
            opacity: 0.5
        })
    );

    scene.add(line);
}

// ======================================
// 7. SATURN RING TEXTURE
// ======================================

function createRingTexture() {

    const canvas = document.createElement('canvas');

    canvas.width = 512;
    canvas.height = 32;

    const ctx = canvas.getContext('2d');

    const gradient = ctx.createLinearGradient(0, 0, 512, 0);

    gradient.addColorStop(0, '#80694b');
    gradient.addColorStop(0.2, '#d5c09a');
    gradient.addColorStop(0.4, '#71634d');
    gradient.addColorStop(0.6, '#e4d5b5');
    gradient.addColorStop(0.8, '#9b8261');
    gradient.addColorStop(1, '#5f5140');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 32);

    return new THREE.CanvasTexture(canvas);
}

// ======================================
// 8. CREATE PLANETS
// ======================================

const planets = [];

planetData.forEach(data => {

    const orbit = new THREE.Group();
    scene.add(orbit);

   const material = new THREE.MeshStandardMaterial({
    color: data.color,
    roughness: 0.9,
    metalness: 0
});

applyTexture(material, data.texture);

    const planet = new THREE.Mesh(
        new THREE.SphereGeometry(data.size, 64, 64),
        material
    );

    planet.position.x = data.distance;
    orbit.add(planet);

    planet.userData.planetName = data.name;

    createOrbit(data.distance);

    // Saturn rings
    if (data.name === 'Saturn') {

        const ring = new THREE.Mesh(
            new THREE.RingGeometry(2.6, 4.4, 128),
            new THREE.MeshStandardMaterial({
                map: createRingTexture(),
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.9,
                roughness: 1
            })
        );

        ring.rotation.x = Math.PI / 2;
        planet.add(ring);
    }

    // Earth's atmosphere
    if (data.name === 'Earth') {

        const atmosphere = new THREE.Mesh(
            new THREE.SphereGeometry(1.04, 64, 64),
            new THREE.MeshBasicMaterial({
                color: 0x3388ff,
                transparent: true,
                opacity: 0.12,
                side: THREE.BackSide
            })
        );

        planet.add(atmosphere);

        // Cloud layer
        const cloudMaterial = new THREE.MeshStandardMaterial({
    transparent: true,
    opacity: 0.35,
    depthWrite: false
});

applyTexture(cloudMaterial, 'earth_clouds_1024.png');

        const clouds = new THREE.Mesh(
            new THREE.SphereGeometry(1.015, 64, 64),
            cloudMaterial
        );

        planet.add(clouds);

        planet.userData.clouds = clouds;
    }

    planets.push({
        data,
        mesh: planet,
        orbit
    });
});

// ======================================
// 9. MOON
// ======================================

const moonMaterial = new THREE.MeshStandardMaterial({
    color: 0xbcbcbc,
    roughness: 1
});

applyTexture(moonMaterial, 'moon_1024.jpg');

const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 48, 48),
    moonMaterial
);
const earthObject = planets.find(
    p => p.data.name === 'Earth'
);

const moonOrbit = new THREE.Group();
earthObject.mesh.add(moonOrbit);


moon.position.x = 2;
moonOrbit.add(moon);

// Moon orbit line
const moonPoints = [];

for (let i = 0; i <= 64; i++) {

    const angle = i / 64 * Math.PI * 2;

    moonPoints.push(
        new THREE.Vector3(
            Math.cos(angle) * 2,
            0,
            Math.sin(angle) * 2
        )
    );
}

const moonPath = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(moonPoints),
    new THREE.LineBasicMaterial({
        color: 0x888888
    })
);

moonOrbit.add(moonPath);

// ======================================
// 10. ASTEROID BELT
// ======================================

const asteroidCount = 1200;

const asteroidGeometry = new THREE.DodecahedronGeometry(0.12, 0);

const asteroidMaterial = new THREE.MeshStandardMaterial({
    color: 0x99918a,
    roughness: 1
});

const asteroids = new THREE.InstancedMesh(
    asteroidGeometry,
    asteroidMaterial,
    asteroidCount
);

const dummy = new THREE.Object3D();

for (let i = 0; i < asteroidCount; i++) {

    const angle = Math.random() * Math.PI * 2;
    const distance = 20.5 + Math.random() * 2.5;

    dummy.position.set(
        Math.cos(angle) * distance,
        (Math.random() - 0.5) * 0.8,
        Math.sin(angle) * distance
    );

    const scale = 0.4 + Math.random() * 1.8;

    dummy.scale.setScalar(scale);

    dummy.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
    );

    dummy.updateMatrix();

    asteroids.setMatrixAt(i, dummy.matrix);
}

scene.add(asteroids);

// ======================================
// 11. BACKGROUND STARS
// ======================================

const starPositions = [];

for (let i = 0; i < 3000; i++) {

    starPositions.push(
        (Math.random() - 0.5) * 600,
        (Math.random() - 0.5) * 600,
        (Math.random() - 0.5) * 600
    );
}

const starGeometry = new THREE.BufferGeometry();

starGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.35
    })
);

scene.add(stars);

// ======================================
// 12. PLANET INFORMATION
// ======================================

function showPlanet(data) {

    document.getElementById('planetName').textContent =
        data.name;

    document.getElementById('planetDescription').textContent =
        data.description;

    document.getElementById('planetDiameter').textContent =
        data.diameter;

    document.getElementById('planetDistance').textContent =
        data.distance + ' simulation units';

    document.getElementById('planetPeriod').textContent =
        data.period;

    document.getElementById('planetMoons').textContent =
        data.moons;

    document.getElementById('infoPanel').style.display = 'block';
}

// ======================================
// 13. CLICK PLANETS
// ======================================

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function selectPlanet(planet) {

    selectedPlanet = planet;

    showPlanet(planet.data);
}

renderer.domElement.addEventListener('click', event => {

    if (event.button !== 0) return;

    pointer.x = (event.clientX / innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(
        planets.map(p => p.mesh)
    );

    if (hits.length) {

        const selected = planets.find(
            p => p.mesh === hits[0].object
        );

        if (selected) selectPlanet(selected);
    }
});

// ======================================
// 14. SEARCH PLANETS
// ======================================

let selectedPlanet = null;

document.getElementById('searchBtn').onclick = () => {

    const name = document.getElementById('planetSearch')
        .value.trim().toLowerCase();

    const planet = planets.find(
        p => p.data.name.toLowerCase() === name
    );

    if (planet) {

        selectPlanet(planet);

        camera.position.set(
            planet.mesh.getWorldPosition(new THREE.Vector3()).x + 8,
            5,
            planet.mesh.getWorldPosition(new THREE.Vector3()).z + 8
        );

        controls.target.copy(
            planet.mesh.getWorldPosition(new THREE.Vector3())
        );

        controls.update();

    } else {

        alert('Planet not found. Try another name.');
    }
};

document.getElementById('planetSearch')
    .addEventListener('keydown', event => {

        if (event.key === 'Enter') {
            document.getElementById('searchBtn').click();
        }
    })

// ======================================
// 15. FOLLOW CAMERA
// ======================================

let followMode = false;

document.getElementById('followBtn').onclick = event => {

    followMode = !followMode;

    event.target.textContent =
        followMode ? 'Follow: ON' : 'Follow: OFF';

    if (followMode && !selectedPlanet) {
        followMode = false;
        event.target.textContent = 'Follow: OFF';
    }
};


// ======================================
// 16. PAUSE AND SPEED
// ======================================

let paused = false;
let speed = 1;

document.getElementById('pauseBtn').onclick = event => {

    paused = !paused;

    event.target.textContent =
        paused ? 'Resume' : 'Pause';
};

document.getElementById('speedControl').oninput = event => {

    speed = Number(event.target.value);
};

// ======================================
// 17. CLOSE INFORMATION PANEL
// ======================================

document.getElementById('closeInfo').onclick = () => {

    document.getElementById('infoPanel').style.display = 'none';
};

// ======================================
// 18. RESET CAMERA
// ======================================

document.getElementById('resetBtn').onclick = () => {

    camera.position.set(0, 45, 85);

    controls.target.set(0, 0, 0);

    selectedPlanet = null;
    followMode = false;

    document.getElementById('followBtn').textContent =
        'Follow: OFF';

    controls.update();
};

// ======================================
// 19. ANIMATION LOOP
// ======================================

const clock = new THREE.Clock();

function animate() {
  

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    if (!paused) {

        const time = delta * speed;

        sun.rotation.y += time * 0.1;
        const glowTime = Date.now() * 0.001;

innerCoronaMaterial.opacity =
    0.17 + Math.sin(glowTime * 1.5) * 0.04;

outerCoronaMaterial.opacity =
    0.10 + Math.sin(glowTime * 1.1) * 0.03;

        planets.forEach(planet => {

            planet.orbit.rotation.y +=
                planet.data.speed * time * 10;

            planet.mesh.rotation.y += time * 0.3;

            if (planet.mesh.userData.clouds) {
                planet.mesh.userData.clouds.rotation.y +=
                    time * 0.02;
            }
        });

        moonOrbit.rotation.y += time * 0.8;

        asteroids.rotation.y += time * 0.015;

        stars.rotation.y += time * 0.003;
    }

    // Follow selected planet
    if (followMode && selectedPlanet) {

        const position = selectedPlanet.mesh
            .getWorldPosition(new THREE.Vector3());

        controls.target.lerp(position, 0.05);
    }

    controls.update();

    renderer.render(scene, camera);
}

animate();

// ======================================
// 20. RESPONSIVE WINDOW
// ======================================

window.addEventListener('resize', () => {

    camera.aspect = innerWidth / innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(innerWidth, innerHeight);
});
