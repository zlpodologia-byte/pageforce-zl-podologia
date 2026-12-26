import * as T from "three";

export function grow(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-100, 100, 100, -100, 1, 500);
  camera.position.z = 250;
  const key = new T.DirectionalLight(0xfff1cc, 2.2);
  key.position.set(-4, 6, 4);
  scene.add(key, new T.HemisphereLight(0xfffef4, 0xb7dbd4, 1.65));
  const branch = new T.Group();
  scene.add(branch);
  const gold = new T.MeshStandardMaterial({
    color: 0xc69b54,
    metalness: 0.36,
    roughness: 0.38,
  });
  const spine = new T.CatmullRomCurve3(
    [
      [53, 190],
      [62, 146],
      [85, 100],
      [113, 68],
      [143, 49],
    ].map(([x, y]) => new T.Vector3(x - 100, 100 - y, 0)),
  );
  branch.add(new T.Mesh(new T.TubeGeometry(spine, 42, 0.91, 8, false), gold));
  const leaves: T.Mesh[] = [];
  function leaf(
    t: number,
    x: number,
    y: number,
    width: number,
    roll: number,
    tone: string,
  ) {
    const start = spine.getPoint(t);
    const dx = x - 100 - start.x,
      dy = 100 - y - start.y;
    const length = Math.hypot(dx, dy);
    const geo = new T.BufferGeometry();
    const vertices: number[] = [],
      colors: number[] = [],
      indices: number[] = [];
    const base = new T.Color(tone);
    for (let i = 0; i <= 40; i++) {
      const v = i / 40;
      const arc = Math.sin(Math.PI * v);
      for (let j = 0; j <= 20; j++) {
        const u = (j - 10) / 10;
        const r = Math.abs(u);
        const w = width * arc ** 0.84 * (1.12 - 0.28 * v);
        vertices.push(
          w * u + arc * length * 0.065,
          v * length,
          arc * length * 0.17 -
            w * r * 0.39 +
            w * u * (v - 0.48) * 0.85 +
            v * 5,
        );
        const c = base
          .clone()
          .multiplyScalar(
            (0.48 + v * 0.78) * (1 - 0.18 * r) * (u < 0 ? 0.86 : 1),
          );
        if (j === 10) c.lerp(new T.Color(0xd2dc90), 0.54 * (1 - v));
        colors.push(c.r, c.g, c.b);
        const a = i * 21 + j;
        if (j < 20 && i < 40)
          indices.push(a, a + 1, a + 21, a + 1, a + 22, a + 21);
      }
    }
    geo.setIndex(indices);
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const blade = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        roughness: 0.51,
      }),
    );
    blade.position.copy(start);
    blade.rotation.set(0, roll, -Math.atan2(dx, dy), "ZYX");
    blade.userData.roll = roll;
    leaves.push(blade);
    branch.add(blade);
  }
  leaf(0.16, 18, 91, 15, -0.44, "#487957");
  leaf(0.23, 118, 112, 14, 0.35, "#225942");
  leaf(0.43, 64, 39, 16, 0.35, "#699364");
  leaf(0.58, 156, 78, 13, -0.46, "#367252");
  leaf(0.77, 108, 14, 11, -0.52, "#91ad70");
  leaf(0.93, 184, 23, 12, 0.18, "#538458");
  for (const t of [0.32, 0.69, 0.84]) {
    const bead = new T.Mesh(new T.SphereGeometry(2.4, 16, 12), gold);
    bead.position.copy(spine.getPoint(t));
    bead.position.z = 3;
    branch.add(bead);
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(
      640,
      Math.round(canvas.clientWidth * Math.min(2.5, devicePixelRatio)),
    );
    renderer.setSize(size, size, false);
  });
  resize.observe(canvas);
  let frame = 0,
    last = -100,
    visible = false,
    px = 0,
    py = 0;
  function move(e: PointerEvent) {
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
  }
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (now - last < 32) return;
    last = now;
    const s = now * 0.0016;
    branch.rotation.y +=
      (px * 0.52 + Math.sin(s) * 0.13 - branch.rotation.y) * 0.09;
    branch.rotation.x +=
      (py * 0.45 + Math.cos(s) * 0.095 - branch.rotation.x) * 0.09;
    branch.rotation.z +=
      (Math.sin(s * 0.7) * 0.035 -
        Math.min(0.18, scrollY * 0.00045) -
        branch.rotation.z) *
      0.12;
    leaves.forEach((l, i) => {
      l.rotation.y = l.userData.roll + 0.23 * Math.sin(s + i * 0.7);
    });
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  watcher.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pointermove", move);
  return () => {
    cancelAnimationFrame(frame);
    watcher.disconnect();
    resize.disconnect();
    window.removeEventListener("pointermove", move);
    document.removeEventListener("visibilitychange", sync);
    branch.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    renderer.dispose();
    delete canvas.dataset.ready;
  };
}
