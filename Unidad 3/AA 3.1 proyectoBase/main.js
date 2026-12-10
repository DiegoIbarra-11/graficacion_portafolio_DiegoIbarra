import * as THREE from 'three';

let scene, camera, renderer;
let semaforoGroup;

function setup() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
  
  renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
  });
  
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  
  camera.position.setZ(8);

  semaforoGroup = new THREE.Group();

  const geometriaCaja = new THREE.BoxGeometry(1.5, 4, 1.5);
  const materialCaja = new THREE.MeshStandardMaterial({ color: 0x333333 });
  const cajaSemaforo = new THREE.Mesh(geometriaCaja, materialCaja);
  
  semaforoGroup.add(cajaSemaforo);

  const geometriaEsfera = new THREE.SphereGeometry(0.5, 32, 16);

  const materialRojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  const esferaRoja = new THREE.Mesh(geometriaEsfera, materialRojo);
  esferaRoja.position.y = 1.2;
  esferaRoja.position.z = 0.8;

  const materialAmarillo = new THREE.MeshStandardMaterial({ color: 0xffff00 });
  const esferaAmarilla = new THREE.Mesh(geometriaEsfera, materialAmarillo);
  esferaAmarilla.position.y = 0;
  esferaAmarilla.position.z = 0.8;

  const materialVerde = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
  const esferaVerde = new THREE.Mesh(geometriaEsfera, materialVerde);
  esferaVerde.position.y = -1.2;
  esferaVerde.position.z = 0.8;

  semaforoGroup.add(esferaRoja, esferaAmarilla, esferaVerde);
  scene.add(semaforoGroup);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(5, 5, 5);
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(directionalLight, ambientLight);

  window.addEventListener('resize', windowResized);
}

function draw() {
  requestAnimationFrame(draw);

  semaforoGroup.rotation.y += 0.01;
  semaforoGroup.position.y = Math.sin(Date.now() * 0.002) * 0.5;

  renderer.render(scene, camera);
}

function windowResized() {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}

setup();
draw();