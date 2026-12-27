// Takes a picture of a scene with soft light: many plain pictures, each with the sun and one spot of the sky moved a little, and their average
import * as T from '../../lib/three.js';
// what lies far from the middle fades into the mist
const fades = (m, mist) => { m.onBeforeCompile = s => { s.uniforms.mist = { value: mist.color }; s.uniforms.reach = { value: new T.Vector4(...mist.reach) };
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 at;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 q = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nq = instanceMatrix * q;\n#endif\nat = (modelMatrix * q).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 at; uniform vec3 mist; uniform vec4 reach;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb = mix(gl_FragColor.rgb, mist, smoothstep(reach.z, reach.w, length(at.xz - reach.xy)));');
  // a leaf is as bright from behind as from the front
  if (m.userData.leaf) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;'); }; return m; };
export const matte = (mist, o = {}) => { const { leaf, ...rest } = o, m = new T.MeshLambertMaterial(rest); m.userData.leaf = leaf; return fades(m, mist); };
export const glow = (mist, o = {}) => fades(new T.MeshBasicMaterial(o), mist);
// still water at height 0: it shows the place upside down, and the sky where there is nothing
export const water = () => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { mirror: { value: null }, size: { value: new T.Vector2() }, deep: { value: new T.Color(0x176a7d) } },
  vertexShader: 'varying vec3 at; void main() { vec4 q = modelMatrix * vec4(position, 1.); at = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }',
  fragmentShader: `uniform sampler2D mirror; uniform vec2 size; uniform vec3 deep; varying vec3 at;
    void main() { vec2 uv = gl_FragCoord.xy / size, w = vec2(sin(at.x * 2.1 + at.z * 3.7) + sin(at.x * 5.3 - at.z * 4.1), sin(at.z * 6.1 + at.x) + sin(at.z * 9.7 - at.x * 2.)) * .0011; vec3 up = texture2D(mirror, vec2(uv.x, 1. - uv.y) + w).rgb, e = normalize(cameraPosition - at);
      gl_FragColor = vec4(mix(deep, up, .24 + .7 * pow(1. - e.y, 2.)), 1.); }` });
const quad = f => new T.Mesh(new T.PlaneGeometry(2, 2), new T.RawShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 } }, vertexShader: 'in vec3 position; out vec2 uv; void main() { uv = position.xy * .5 + .5; gl_Position = vec4(position, 1.); }', fragmentShader: `precision highp float; in vec2 uv; out vec4 o; uniform sampler2D a, b; uniform float k; void main() { ${f} }` }));
const half = (i, b) => { let r = 0, f = 1; for (; i; i = Math.floor(i / b)) r += (f /= b) * (i % b); return r; }; // even, but in no order (Halton)

// sun: { from: [x, y, z], color, power, wide }, sky: { color, low, power }, both seen from the middle `at`. wide: how soft the edge of a shadow is
export function photo(canvas, scene, camera, { target, passes = 200, sun, sky, still = [], span = 90, at = [0, 0, 0], shadow = 4096 }) {
  const { width: w, height: h } = canvas, R = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setSize(w, h, false); R.outputColorSpace = T.LinearSRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = T.BasicShadowMap; R.shadowMap.autoUpdate = false;
  if (!R.extensions.has('EXT_color_buffer_float')) throw new Error('this browser cannot add up pictures');
  const map = (type, depthBuffer) => new T.WebGLRenderTarget(w, h, { type, depthBuffer, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), one = map(T.HalfFloatType, true), up = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType }); let sum = map(T.FloatType, false), next = map(T.FloatType, false);
  const lamp = () => { const l = new T.DirectionalLight(0xffffff, 1), c = l.shadow.camera; l.castShadow = true; l.shadow.mapSize.set(shadow, shadow); Object.assign(c, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 500 }); l.shadow.normalBias = 0.05; l.shadow.bias = -0.0004; l.target.position.set(...at); scene.add(l, l.target); return l; }, A = lamp(), B = lamp();
  const S = new T.Vector3(...sun.from).normalize(), mirror = camera.clone(), aim = new T.Vector3(...target), add = quad('o = mix(texture(a, uv), texture(b, uv), k);'), flat = new T.OrthographicCamera(), middle = new T.Vector3(...at);
  mirror.position.y *= -1; mirror.lookAt(aim.x, -aim.y, aim.z); for (const m of still) { m.material.uniforms.mirror.value = up.texture; m.material.uniforms.size.value.set(w, h); }
  A.color.set(sun.color); A.intensity = sun.power;
  for (let i = 0; i < passes; i++) {
    const [x, y, u, v] = [2, 3, 5, 7].map(b => half(i + 1, b)), turn = half(i + 1, 11) * 2 * Math.PI, r = sun.wide * Math.sqrt(half(i + 1, 13));
    A.position.copy(S).add(new T.Vector3(Math.cos(turn) * r, Math.sin(turn) * r, Math.sin(turn + 1) * r)).normalize().multiplyScalar(250).add(middle);
    const high = 0.06 + 0.94 * u, a = v * 2 * Math.PI, f = Math.sqrt(1 - high * high); B.position.set(Math.cos(a) * f, high, Math.sin(a) * f).multiplyScalar(250).add(middle); B.color.set(sky.low).lerp(new T.Color(sky.color), Math.sqrt(high)); B.intensity = sky.power;
    R.shadowMap.needsUpdate = true;
    if (still.length) { still.forEach(m => (m.visible = false)); R.clippingPlanes = [new T.Plane(new T.Vector3(0, 1, 0), -0.12)]; mirror.setViewOffset(w, h, x - 0.5, 0.5 - y, w, h); const paper = scene.background; scene.background = new T.Color(sky.color); R.setRenderTarget(up); R.render(scene, mirror); scene.background = paper; R.clippingPlanes = []; still.forEach(m => (m.visible = true)); }
    camera.setViewOffset(w, h, x - 0.5, y - 0.5, w, h); R.setRenderTarget(one); R.render(scene, camera);
    add.material.uniforms.a.value = sum.texture; add.material.uniforms.b.value = one.texture; add.material.uniforms.k.value = 1 / (i + 1); R.setRenderTarget(next); R.render(add, flat); [sum, next] = [next, sum];
  }
  // from light to paper: bright parts bend softly, edges a little darker, a trace of grain against bands
  const out = quad(`vec3 c = texture(a, uv).rgb; vec2 d = uv - .5; c *= 1. - .35 * dot(d, d); c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); float g = dot(c, vec3(.3, .59, .11)); c = clamp(mix(vec3(g), c, .93), 0., 1.); c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) / 255., 1.);`);
  out.material.uniforms.a.value = sum.texture; R.setRenderTarget(null); R.render(out, flat); return R.info.render;
}
