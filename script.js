import * as THREE from "https://unpkg.com/three@0.150.1/build/three.module.js";

import { EffectComposer } from "https://unpkg.com/three@0.150.1/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "https://unpkg.com/three@0.150.1/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "https://unpkg.com/three@0.150.1/examples/jsm/postprocessing/UnrealBloomPass.js";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Bloom (THIS MAKES IT LOOK EXACT 🔥)
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  3,   // glow strength
  0.8, // spread
  0.1  // threshold
);
composer.addPass(bloom);

// Light
const light = new THREE.PointLight(0x00ffff, 4);
light.position.set(3,3,3);
scene.add(light);

// Main Shape (exact style)
const geometry = new THREE.IcosahedronGeometry(2, 1);

const material = new THREE.MeshStandardMaterial({
  color: 0x00ffff,
  emissive: 0x003333,
  metalness: 1,
  roughness: 0.1,
  wireframe: true
});

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Particles
const particlesGeometry = new THREE.BufferGeometry();
const count = 2000;

const pos = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
  pos[i] = (Math.random() - 0.5) * 50;
}

particlesGeometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));

const particlesMaterial = new THREE.PointsMaterial({
  size: 0.03,
  color: 0x00ffff
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

// Animation
function animate() {
  requestAnimationFrame(animate);

  mesh.rotation.x += 0.003;
  mesh.rotation.y += 0.005;

  particles.rotation.y += 0.0008;

  composer.render();
}

animate();

// Mouse interaction
document.addEventListener("mousemove", (e) => {
  mesh.rotation.x = e.clientY * 0.001;
  mesh.rotation.y = e.clientX * 0.001;
});

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});