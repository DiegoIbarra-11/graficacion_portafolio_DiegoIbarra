import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.querySelector('#canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 12);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true; // Necesario para mostrar sombras

// Instanciar controles de órbita
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Luces
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const luzSol = new THREE.DirectionalLight(0xffffff, 0.8);
luzSol.position.set(5, 10, 2);
luzSol.castShadow = true;
luzSol.shadow.mapSize.width = 2048;
luzSol.shadow.mapSize.height = 2048;
luzSol.shadow.bias = -0.0005;
scene.add(luzSol);

// Instanciar cargador de texturas
const textureLoader = new THREE.TextureLoader();

// Cubo
const geometriaCubo = new THREE.BoxGeometry(1, 1, 1);
const materialCubo = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textureLoader.load('https://threejs.org/examples/textures/crate.gif'),
    roughness: 0.7,
    metalness: 0.1,
});
const cubo = new THREE.Mesh(geometriaCubo, materialCubo);
cubo.castShadow = true;
scene.add(cubo);

// Pedestal
const pedestalArriba = 0.8;
const pedestalFondo = 1.0;
const pedestalAltura = 0.2;
const separacionPedestal = 0.8;
const pedestalSegmentos = 6;

const geometriaPedestal = new THREE.CylinderGeometry(
    pedestalArriba,
    pedestalFondo,
    pedestalAltura,
    pedestalSegmentos
);
const materialPedestal = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
const pedestal = new THREE.Mesh(geometriaPedestal, materialPedestal);
pedestal.position.y = 0;
pedestal.castShadow = true;
pedestal.receiveShadow = true;
scene.add(pedestal);

// Esfera
const esferaRadio = 0.3;
const esferaSegmentos = 32;
const geometriaEsfera = new THREE.SphereGeometry(esferaRadio, esferaSegmentos, esferaSegmentos);
const materialEsfera = new THREE.MeshLambertMaterial({ color: 0xff0000 });
const esfera = new THREE.Mesh(geometriaEsfera, materialEsfera);
esfera.position.y = 2.5;
esfera.castShadow = true;
esfera.receiveShadow = true;
scene.add(esfera);

cubo.position.y = 0.2 + separacionPedestal;

// Redimensionamiento
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Animación
function animar() {
    cubo.rotation.y += 0.01;
    esfera.rotation.x += 0.01;

    controls.update();
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animar);