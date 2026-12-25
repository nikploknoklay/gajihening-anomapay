import * as THREE from "three";

/** Low-poly Three.js visualization: coins enter a shielded pool sphere,
 *  travel hidden inside it, and exit to the recipient — amounts and
 *  counterparties are not visible from outside. */
export function startScene(canvas: HTMLCanvasElement): void {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.width / canvas.height, 0.1, 100);
  camera.position.set(0, 2.2, 9);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0xffffff, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 5);
  scene.add(key);

  const pool = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.5, 1),
    new THREE.MeshStandardMaterial({
      color: 0x7c5cff, transparent: true, opacity: 0.35,
      roughness: 0.25, metalness: 0.1, flatShading: true,
    }),
  );
  scene.add(pool);
  const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(pool.geometry),
    new THREE.LineBasicMaterial({ color: 0xb7a6ff, transparent: true, opacity: 0.6 }),
  );
  scene.add(wire);

  const mkBox = (x: number, color: number) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.9, 0.9),
      new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.5 }),
    );
    m.position.set(x, 0, 0);
    scene.add(m);
    return m;
  };
  const payer = mkBox(-3.6, 0xf0b90b); // BNB yellow
  const payee = mkBox(3.6, 0x2ebd85);

  const coins: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) {
    const c = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.05, 20),
      new THREE.MeshStandardMaterial({ color: 0xffd34d, metalness: 0.7, roughness: 0.3 }),
    );
    c.rotation.x = Math.PI / 2;
    scene.add(c);
    coins.push(c);
  }

  const clock = new THREE.Clock();
  function tick() {
    const t = clock.getElapsedTime();
    pool.rotation.y = t * 0.25;
    wire.rotation.y = -t * 0.18;
    payer.rotation.y = t * 0.4;
    payee.rotation.y = -t * 0.4;
    coins.forEach((c, i) => {
      const phase = (t * 0.22 + i / coins.length) % 1; // 0..1 payer -> payee
      const x = -3.6 + phase * 7.2;
      const inside = Math.abs(x) < 1.5;
      c.position.set(x, Math.sin(phase * Math.PI * 2 + i) * 0.45, Math.cos(phase * Math.PI * 2 + i) * 0.3);
      const mat = c.material as THREE.MeshStandardMaterial;
      mat.transparent = true;
      mat.opacity = inside ? 0.12 : 1; // hidden inside the shielded pool
      c.rotation.z = t * 2 + i;
    });
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();
}
