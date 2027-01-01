import * as THREE from 'three';

const GAP = 16; // distance between two stations
const BLUSH = 0xd9b8a8, BRASS = 0xf0b45f, STEEL = 0x8d8a99, MINT = 0x8fe3b0;

export function createScene(canvas: HTMLCanvasElement, reduced: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0e0d11, 12, 34);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

  const line = (g: THREE.BufferGeometry, color: number, opacity = 0.7) =>
    new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  const solid = (g: THREE.BufferGeometry, color: number, opacity = 0.12) =>
    new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
  const box = (w: number, h: number, d: number, color: number) => {
    const g = new THREE.BoxGeometry(w, h, d);
    return new THREE.Group().add(solid(g, color), line(g, color));
  };

  // Stations, one per section after the hero.
  const stations: THREE.Group[] = [];
  const spinners: ((t: number) => void)[] = [];
  const station = (i: number) => {
    const g = new THREE.Group();
    g.userData['index'] = i;
    stations.push(g);
    scene.add(g);
    return g;
  };

  // 1 About: a browser window
  const about = station(1);
  about.add(box(4.6, 3, 0.1, STEEL));
  [-2, -1.75, -1.5].forEach((x, i) => {
    const dot = solid(new THREE.CircleGeometry(0.07, 16), [BLUSH, BRASS, MINT][i], 1);
    dot.position.set(x, 1.25, 0.1); about.add(dot);
  });
  [[-0.4, 0.6, 2.8], [-0.9, 0.15, 1.8], [-0.2, -0.3, 3.2], [-0.7, -0.75, 2.2]].forEach(([x, y, w]) => {
    const bar = solid(new THREE.PlaneGeometry(w, 0.16), BLUSH, 0.45);
    bar.position.set(x, y, 0.1); about.add(bar);
  });
  spinners.push(t => (about.rotation.y = -0.35 + Math.sin(t * 0.5) * 0.12));

  // 2 Angular: a component tree
  const ng = station(2);
  const nodes = [[0, 1.6], [-1.4, 0], [1.4, 0], [-2.1, -1.6], [-0.7, -1.6], [0.7, -1.6], [2.1, -1.6]];
  const cubes = nodes.map(([x, y], i) => {
    const c = box(0.75, 0.75, 0.75, i ? BLUSH : BRASS);
    c.position.set(x, y, 0); ng.add(c); return c;
  });
  const wires: THREE.Vector3[] = [];
  [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b]) => wires.push(cubes[a].position, cubes[b].position));
  ng.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wires), new THREE.LineBasicMaterial({ color: STEEL })));
  spinners.push(t => cubes.forEach((c, i) => c.rotation.set(t * 0.3 + i, t * 0.4 + i, 0)));

  // 3 .NET: API gateways
  const api = station(3);
  const rings = [0, 1, 2, 3].map(i => {
    const r = solid(new THREE.TorusGeometry(2.1 - i * 0.4, 0.035, 8, 6), i % 2 ? BRASS : BLUSH, 0.9);
    r.position.z = -i * 0.7; api.add(r); return r;
  });
  spinners.push(t => rings.forEach((r, i) => (r.rotation.z = t * (i % 2 ? -0.35 : 0.25))));

  // 4 Data: database discs
  const db = station(4);
  const discs = [-1.1, 0, 1.1].map(y => {
    const g = new THREE.CylinderGeometry(1.6, 1.6, 0.75, 40);
    const d = new THREE.Group().add(solid(g, BRASS, 0.14), line(g, BRASS));
    d.position.y = y; db.add(d); return d;
  });
  db.rotation.x = 0.3;
  spinners.push(t => discs.forEach((d, i) => { d.rotation.y = t * 0.2 * (i + 1); d.position.y = (i - 1) * 1.1 + Math.sin(t * 1.5 + i) * 0.08; }));

  // 5 Azure: a connected cloud of services
  const cloud = station(5);
  const pts = Array.from({ length: 46 }, (_, i) => {
    const y = 1 - (i / 45) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return new THREE.Vector3(Math.cos(a) * r * 2.3, y * 1.8, Math.sin(a) * r * 1.6);
  });
  const links: THREE.Vector3[] = [];
  pts.forEach((a, i) => pts.slice(i + 1).forEach(b => a.distanceTo(b) < 1.15 && links.push(a, b)));
  cloud.add(
    new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(links), new THREE.LineBasicMaterial({ color: STEEL, transparent: true, opacity: 0.55 })),
    new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), new THREE.PointsMaterial({ color: BLUSH, size: 0.14 })),
  );
  spinners.push(t => (cloud.rotation.y = t * 0.15));

  // 6 Experience: a commit history rising in a spiral
  const log = station(6);
  const commits = Array.from({ length: 9 }, (_, i) => new THREE.Vector3(Math.sin(i * 0.9) * 1.4, -2.4 + i * 0.6, Math.cos(i * 0.9) * 1.4));
  log.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(commits).getPoints(100)), new THREE.LineBasicMaterial({ color: STEEL })));
  commits.forEach((p, i) => { const s = solid(new THREE.SphereGeometry(0.14, 16, 12), i % 3 ? BLUSH : BRASS, 1); s.position.copy(p); log.add(s); });
  spinners.push(t => (log.rotation.y = t * 0.25));

  // 7 Projects and 8 Education
  const work = station(7);
  const slabs = [0, 1, 2, 3].map(i => {
    const s = box(2, 1.3, 0.08, i % 2 ? BRASS : BLUSH);
    s.position.set((i % 2) * 2.3 - 1.15, i < 2 ? 0.85 : -0.85, -i * 0.4); work.add(s); return s;
  });
  spinners.push(t => slabs.forEach((s, i) => (s.rotation.y = Math.sin(t * 0.7 + i) * 0.4)));
  const edu = station(8);
  const gem = line(new THREE.IcosahedronGeometry(2, 0), BLUSH);
  const core = line(new THREE.OctahedronGeometry(0.9), BRASS, 1);
  edu.add(gem, core);
  spinners.push(t => { gem.rotation.set(t * 0.15, t * 0.2, 0); core.rotation.set(0, -t * 0.5, t * 0.3); });

  // Amna: the hero and the 200 OK ending. Unlit and unfogged so her colours stay true.
  const texture = new THREE.TextureLoader().load('amna.webp');
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const portrait = (i: number) => {
    const g = station(i);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, fog: false, toneMapped: false, depthWrite: false });
    const me = new THREE.Mesh(new THREE.PlaneGeometry(6 * 545 / 711, 6), material);
    me.renderOrder = 2;
    const halo = solid(new THREE.TorusGeometry(2.35, 0.012, 8, 120), BRASS, 0.8);
    const halo2 = solid(new THREE.TorusGeometry(2.75, 0.008, 8, 120), BLUSH, 0.4);
    halo.position.set(0, 0.7, -0.6); halo2.position.set(0, 0.7, -1.2);
    g.add(halo, halo2, me);
    g.userData['me'] = material;
    return g;
  };
  portrait(0);
  portrait(9);

  // Star dust along the whole route
  const count = 1400, dust = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    dust.set([(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 18, 10 - Math.random() * GAP * 11], i * 3);
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dust, 3));
  scene.add(new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: BLUSH, size: 0.035, transparent: true, opacity: 0.7 })));

  // The request: a glowing packet that travels ahead of the camera
  const packet = new THREE.Group().add(
    solid(new THREE.SphereGeometry(0.07, 16, 12), BRASS, 1),
    solid(new THREE.SphereGeometry(0.17, 16, 12), BRASS, 0.25),
  );
  scene.add(packet);

  let target = 0, current = 0, wide = true, px = 0, py = 0, raf = 0;
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    wide = innerWidth > 900;
    const halfWidth = Math.tan(THREE.MathUtils.degToRad(22.5)) * 11 * camera.aspect;
    stations.forEach(g => {
      const i = g.userData['index'] as number;
      const isMe = i === 0 || i === 9;
      g.position.set(wide ? halfWidth * 0.46 : 0, isMe ? (wide ? -0.45 : -2.3) : 0, -i * GAP);
      g.scale.setScalar(wide ? Math.min(1, camera.aspect / 1.6) : isMe ? 0.62 : 0.55);
    });
  };
  const pointer = (e: PointerEvent) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; };
  addEventListener('resize', resize);
  addEventListener('pointermove', pointer);
  resize();

  const clock = new THREE.Timer();
  const render = () => {
    clock.update();
    const t = reduced ? 0 : clock.getElapsed();
    current += (target - current) * (reduced ? 1 : 0.12);
    const z = -current * GAP;
    camera.position.set(reduced ? 0 : px * 0.7, reduced ? 0 : -py * 0.4, z + 11);
    camera.lookAt(0, 0, z);
    spinners.forEach(spin => spin(t));
    stations.forEach(g => {
      const d = Math.abs((g.userData['index'] as number) - current);
      g.visible = d < 1.6;
      // Only the portrait you are on is shown, so she never looms through other sections.
      const me = g.userData['me'] as THREE.MeshBasicMaterial | undefined;
      if (me) { g.visible = d < 0.7; me.opacity = THREE.MathUtils.clamp(1.4 - d * 2.4, 0, 1) /* fully opaque on phones too */; }
    });
    packet.position.set(Math.sin(current * Math.PI) * 1.5, -2.6 + Math.sin(t * 2) * 0.1, z + 2);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(render);
  };
  render();

  return {
    setProgress: (p: number) => (target = p),
    dispose() {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', pointer);
      scene.traverse(o => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      texture.dispose();
      renderer.dispose();
    },
  };
}
