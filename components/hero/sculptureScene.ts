import {
  CatmullRomCurve3, Color, InstancedMesh, LatheGeometry, Matrix4,
  OrthographicCamera, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer,
} from "three";

// Equal arc-length sampling keeps the fins evenly spaced through tight bends.
const radii = [0.79, 0.92, 0.96];
function buildForm(index: number) {
  const points = Array.from({ length: 240 }, (_, i) => {
    const t = Math.PI * 2 * i / 240;
    if (index === 1) return new Vector3(2.45 * Math.cos(t), 1.7 * Math.sin(2*t), 1.28 * Math.sin(t));
    if (index === 2) return new Vector3(2.2 * Math.cos(t), 2.2 * Math.sin(t), 1.18 * Math.cos(3*t));
    return new Vector3(Math.sin(t) + 2*Math.sin(2*t), Math.cos(t) - 2*Math.cos(2*t), -Math.sin(3*t));
  });
  const curve = new CatmullRomCurve3(points, true);
  curve.arcLengthDivisions = 1000;
  const count = Math.round(curve.getLength() / 0.135);
  const frames = curve.computeFrenetFrames(count, true);
  const radius = radii[index];
  // A flat machined face, rounded lip and narrow outer edge.
  const profile = [[0,-.045],[.93,-.045],[.977,-.044],[.99,-.04],[.998,-.032],
    [1,-.022],[1,.022],[.998,.032],[.99,.04],[.977,.044],[.93,.045],[0,.045]];
  const geometry = new LatheGeometry(profile.map(([r,y]) => new Vector2(r*radius,y)), 80);
  const material = new ShaderMaterial({
    vertexShader: `
      varying vec3 n;
      varying vec3 paint;
      varying float ao;
      void main(){
        vec3 normalLocal = mat3(instanceMatrix)*normal;
        n = normalMatrix*normalLocal;
        paint = instanceColor;
        vec3 p = (instanceMatrix*vec4(position,1.)).xyz;
        float inward = dot(normalize(p),normalLocal);
        ao = mix(.27,1.,smoothstep(.55,3.1,length(p))) * (.85+.15*inward);
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `
      varying vec3 n;
      varying vec3 paint;
      varying float ao;
      float strip(float x,float width){return exp(-x*x/(width*width));}
      void main(){
        vec3 N = normalize(n);
        vec3 R = reflect(vec3(0.,0.,-1.),N);
        float key = max(0.,dot(N,normalize(vec3(-.6,.85,.42))));
        float soft = strip(R.y-.45*R.x-.68,.38);
        float edge = strip(R.x+.76,.13)*.33+strip(R.x-.88,.08)*.38;
        float rim = pow(1.-max(0.,N.z),3.);
        float studio = soft*.5 + edge + rim*.33 + strip(R.y+.87,.13)*.16;
        vec3 graphite = vec3(.068,.073,.078) + vec3(.97,.985,1.)*(.24*key+studio);
        vec3 enamel = vec3(1.,.275,.045)*(.71+.36*key)+vec3(.32,.17,.095)*studio;
        gl_FragColor = vec4(mix(graphite,enamel,paint.r)*ao,1.);
      }`,
  });
  const mesh = new InstancedMesh(geometry, material, count);
  for (let i = 0; i < count; i++) {
    const matrix = new Matrix4().makeBasis(frames.binormals[i],frames.tangents[i],frames.normals[i]);
    mesh.setMatrixAt(i, matrix.setPosition(curve.getPointAt(i/count)));
    const band = Math.round(count * [.28,.07,.28][index]);
    mesh.setColorAt(i,new Color(i >= band && i < band+6 ? 1 : 0,0,0));
  }
  const angles = ([[.28,-.36,-.42],[.24,.18,.55],[.68,.25,-.32]] as const)[index];
  mesh.rotation.set(angles[0],angles[1],angles[2]);
  return mesh;
}

export function createScene(canvas: HTMLCanvasElement, index: number) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4,4,4,-4,.1,40);
  camera.position.z = 15;
  const mesh = buildForm(index);
  scene.add(mesh);

  const start = mesh.rotation.clone();
  const matrix = new Matrix4();
  // Fit the projected circular rims instead of the much larger rotated bounding box.
  function render(dx = 0, dy = 0) {
    mesh.rotation.set(start.x+dy,start.y+dx,start.z);
    draw();
  }
  function draw() {
    mesh.updateMatrix();
    let left = Infinity, right = -Infinity, bottom = Infinity, top = -Infinity;
    const radius = radii[index];
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i,matrix);
      const m = matrix.premultiply(mesh.matrix).elements;
      const rx = radius * Math.hypot(m[0],m[8]);
      const ry = radius * Math.hypot(m[1],m[9]);
      left = Math.min(left,m[12]-rx);
      right = Math.max(right,m[12]+rx);
      top = Math.max(top,m[13]+ry);
      bottom = Math.min(bottom,m[13]-ry);
    }
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const half = Math.max(top-bottom,(right-left)/aspect)*.578;
    camera.left = (left+right)/2-half*aspect;
    camera.right = (left+right)/2+half*aspect;
    camera.top = (top+bottom)/2+half;
    camera.bottom = (top+bottom)/2-half;
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  }
  function resize() {
    const {clientWidth:w,clientHeight:h} = canvas;
    if (!w || !h) return;
    const scale = Math.min(window.devicePixelRatio,2,1440/w);
    renderer.setSize(w*scale,h*scale,false);
    draw();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  return {render, dispose(){
    observer.disconnect();
    mesh.dispose();
    mesh.geometry.dispose();
    mesh.material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }};
}
