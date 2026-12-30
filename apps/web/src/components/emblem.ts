import {
  Group,
  Mesh,
  RingGeometry,
  MeshBasicMaterial,
  Shape,
  ExtrudeGeometry,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
  Vector3,
} from "three";

// A small studio reflection shader keeps the model independent of HDR files.
function enamel(hex: string) {
  const n = parseInt(hex, 16);
  return new ShaderMaterial({
    uniforms: {
      tint: {
        value: new Vector3(n >> 16, (n >> 8) & 255, n & 255).divideScalar(255),
      },
    },
    vertexShader: `varying vec3 vN; varying vec3 vP;
 void main(){ vN=normalMatrix*normal; vec4 p=modelViewMatrix*vec4(position,1.);
 vP=p.xyz; gl_Position=projectionMatrix*p; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vP; uniform vec3 tint;
 void main(){
 vec3 n=normalize(vN);
 float t=dot(n,vec3(.56,.84,.15)) + dot(vP.xy,vec2(.095,.11));
 float edge=1.-max(n.z,0.);
 float shine=smoothstep(.15,.0+0.16,.16-abs(t-.54)*.05);
 float strip=exp(-25.*abs(t-.37))+.8*exp(-30.*abs(t+.64));
 float light=.55+.35*n.z+.23*n.y+.16*n.x+.15*sin(11.*t)+.08*cos(23.*t);
 vec3 c=tint*light+vec3(.12,.24,.42)*max(0.,t)*.48;
 c=mix(c,vec3(.89,.96,1.),min(.95,strip*(.22+edge)+pow(edge,5.)*.68+shine*.13));
 gl_FragColor=vec4(c,1.);
 }`,
  });
}

export function mountEmblem(canvas: HTMLCanvasElement) {
  const gl = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new Scene(),
    camera = new OrthographicCamera(-4, 4, 3.2, -3.2, 0.1, 50);
  camera.position.z = 12;
  const mark = new Group(),
    base = new Group();
  scene.add(mark, base);
  const blue = enamel("1062ef"),
    ruby = enamel("dc093b"),
    silver = enamel("daeaff"),
    navy = enamel("103492"),
    ice = enamel("83caff"),
    white = enamel("f8fcff");
  function extrude(
    group: Group,
    path: Shape,
    depth: number,
    material: ShaderMaterial,
    bevel = 0.025,
  ) {
    const mesh = new Mesh(
      new ExtrudeGeometry(path, {
        depth,
        bevelSegments: 4,
        bevelSize: bevel,
        bevelThickness: bevel,
        curveSegments: 12,
      }),
      material,
    );
    group.add(mesh);
    return mesh;
  }
  function glyph(points: number[][], material: ShaderMaterial) {
    const path = new Shape();
    points.forEach(([x, y], i) => {
      if (i) path.lineTo(x!, y!);
      else path.moveTo(x!, y!);
    });
    path.closePath();
    return extrude(mark, path, 0.31, material, 0.022);
  }
  // Six folded ribbons around the CF monogram.
  for (let i = 0; i < 6; i++) {
    const arm = glyph(
      [
        [-0.58, 0.82],
        [-0.58, 1.55],
        [0, 1.89],
        [0.58, 1.55],
        [0.58, 1.27],
        [0, 1.59],
        [-0.32, 1.4],
        [-0.32, 0.97],
      ],
      i === 0 || i >= 4 ? blue : ruby,
    );
    arm.rotation.z = (i * Math.PI) / 3;
  }
  glyph(
    [
      [-0.08, 0.78],
      [-0.66, 0.44],
      [-0.66, -0.44],
      [-0.08, -0.78],
      [-0.08, -0.48],
      [-0.4, -0.29],
      [-0.4, 0.29],
      [-0.08, 0.48],
    ],
    ruby,
  );
  glyph(
    [
      [0.08, 0.78],
      [0.66, 0.44],
      [0.66, 0.14],
      [0.33, 0.33],
      [0.33, 0.07],
      [0.59, -0.08],
      [0.59, -0.37],
      [0.33, -0.22],
      [0.33, -0.62],
      [0.08, -0.78],
    ],
    blue,
  );
  mark.position.y = 1.06;
  function plate(size: number, y: number, depth: number, mat: ShaderMaterial) {
    const s = new Shape(),
      r = 0.2;
    s.moveTo(-size + r, -size);
    s.lineTo(size - r, -size);
    s.quadraticCurveTo(size, -size, size, -size + r);
    s.lineTo(size, size - r);
    s.quadraticCurveTo(size, size, size - r, size);
    s.lineTo(-size + r, size);
    s.quadraticCurveTo(-size, size, -size, size - r);
    s.lineTo(-size, -size + r);
    s.quadraticCurveTo(-size, -size, -size + r, -size);
    const p = extrude(base, s, depth, mat, 0.024);
    p.rotation.x = -Math.PI / 2;
    p.position.y = y;
  }
  plate(1.94, -2.52, 0.12, silver);
  plate(1.91, -2.35, 0.07, navy);
  plate(1.91, -2.23, 0.04, ice);
  plate(1.86, -2.06, 0.12, blue);
  plate(1.86, -1.9, 0.035, white);
  plate(1.83, -1.76, 0.09, ice);
  plate(1.81, -1.63, 0.055, silver);
  plate(1.72, -1.55, 0.03, white);
  for (let i = 0; i < 4; i++) {
    const l = new Shape();
    l.moveTo(-0.36, 0);
    l.lineTo(0.36, 0);
    l.lineTo(0.36, 0.045);
    l.lineTo(-0.36, 0.045);
    l.closePath();
    const led = extrude(base, l, 0.012, i === 1 ? ruby : white, 0.005);
    led.position.set((i - 1.5) * 0.87, -2.04, 1.89);
  }
  const rings = new MeshBasicMaterial({ color: 0x5698fc });
  for (const radius of [0.86, 1.23, 1.29]) {
    const ring = new Mesh(new RingGeometry(radius, radius + 0.018, 96), rings);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -1.48;
    base.add(ring);
  }
  base.position.y = 0.08;
  const render = (x = 0, y = 0) => {
    mark.rotation.set(0.12 + y * 0.17, -0.36 + x * 0.48, 0.035);
    base.rotation.set(0.26 + y * 0.07, 0.73 + x * 0.15, 0, "XYZ");
    gl.render(scene, camera);
  };
  const resize = () => {
    const w = Math.min(1440, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    gl.setSize(w, w * 0.8, false);
    render();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  let frame = 0,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0;
  function draw() {
    x += (tx - x) * 0.14;
    y += (ty - y) * 0.14;
    render(x, y);
    frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(draw) : 0;
  }
  function aim(a: number, b: number) {
    tx = a;
    ty = b;
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function move(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    aim((e.clientX - rect.left) / rect.width - 0.5, (e.clientY - rect.top) / rect.height - 0.5);
  }
  function reset() {
    aim(0, 0);
  }
  let lastScroll = -1;
  function scroll() {
    const amount = Math.min(1, Math.max(0, window.scrollY / Math.max(canvas.clientHeight, 1)));
    if (lastScroll === amount) return;
    lastScroll = amount;
    aim(amount * 0.6, amount * -0.38);
  }
  window.addEventListener("scroll", scroll, { passive: true });
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", scroll);
    cancelAnimationFrame(frame);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", reset);
    scene.traverse((o) => {
      if (o instanceof Mesh) o.geometry.dispose();
    });
    for (const m of [blue, ruby, silver, navy, ice, white, rings]) m.dispose();
    gl.dispose();
  };
}
