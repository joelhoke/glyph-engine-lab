// Capture-only geometry morphs textured with live frames from the studio renderer.
// The interactive engine and its gradient/surface shaders remain unchanged.
export function installThumbnailMorphs() {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 720;
  const gl = canvas.getContext('webgl', { antialias: true, preserveDrawingBuffer: true });
  if (!gl) throw Error('WebGL is required for the shape transitions.');
  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    return shader;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, `
    attribute vec4 position;
    attribute vec3 sourceProjection;
    attribute vec3 targetProjection;
    varying vec3 sourceUV;
    varying vec3 targetUV;
    void main() {
      gl_Position = position;
      sourceUV = sourceProjection;
      targetUV = targetProjection;
    }
  `));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform sampler2D sourceFrame, targetFrame;
    uniform float textureMix;
    uniform float flatTarget;
    varying vec3 sourceUV;
    varying vec3 targetUV;
    void main() {
      vec2 destination = mix(targetUV.xy / targetUV.z,
        vec2(gl_FragCoord.x / 960., (gl_FragCoord.y + 120.) / 960.), flatTarget);
      gl_FragColor = mix(texture2D(sourceFrame, sourceUV.xy / sourceUV.z),
        texture2D(targetFrame, destination), textureMix);
    }
  `));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const attribute = (name, size, data) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.DYNAMIC_DRAW);
    const index = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, 0, 0);
    return buffer;
  };
  const normalize = v => { const length = Math.hypot(...v); return v.map(x => x / length); };
  const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const dot = (a, b) => a.reduce((sum, x, i) => sum + x*b[i], 0);
  const focal = 1 / Math.tan(19 * Math.PI / 180);
  const initialDistance = .775 * focal / (4/3);
  const studioEye = [2.4, 1.5, 3.7];
  const fieldEye = [0, 0, 1.4];
  const lerp = (a, b, t) => a.map((x, i) => x+(b[i]-x)*t);
  const project = (point, eye = studioEye) => {
    const back = normalize(eye);
    const right = normalize(cross([0, 1, 0], back));
    const up = cross(back, right);
    const relative = point.map((x, i) => x-eye[i]);
    const depth = -dot(relative, back);
    return [dot(relative, right)*focal/(4/3), dot(relative, up)*focal,
      (100.01/99.99)*depth-.02*100/99.99, depth];
  };
  const textureProjection = (point, field = false) => {
    const [x,y,,w] = project(point, field ? fieldEye : studioEye);
    // The 2D source is square and the card crops 120 px from its top/bottom.
    return [(x+w)/2, (y*(field ? .75 : 1)+w)/2, w];
  };
  const h = .775;
  const faces = [
    [[-h,-h,h], [h,-h,h], [h,h,h], [-h,h,h]],
    [[h,-h,h], [h,-h,-h], [h,h,-h], [h,h,h]],
    [[-h,h,h], [h,h,h], [h,h,-h], [-h,h,-h]],
  ];
  const corners = [[0,0,1], [1,0,1], [1,1,1], [0,1,1]];
  const cubeVertices = [], cubeUV = [];
  for (const face of faces) for (const index of [0,1,2,0,2,3]) {
    cubeVertices.push(face[index]);
    cubeUV.push(...corners[index]);
  }
  // A full circular profile becomes a sphere at radius zero and a torus as
  // the ring opens. Its overlapping interior stays hidden by the depth buffer.
  // This lets the hole open/close continuously instead of swapping meshes.
  const samples = [];
  const around = 96, profile = 64;
  for (let i = 0; i < around; i++) for (let j = 0; j < profile; j++) {
    for (const [di,dj] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]) {
      const u = (i+di)/around*Math.PI*2, v = (j+dj)/profile*Math.PI*2;
      const n = [Math.cos(v)*Math.cos(u), Math.cos(v)*Math.sin(u), Math.sin(v)];
      samples.push({
        sphere: n,
        torus: [(.75+.3*Math.cos(v))*Math.cos(u), (.75+.3*Math.cos(v))*Math.sin(u), .3*Math.sin(v)],
        soft: [n[0], n[1], 0],
        u, v,
      });
    }
  }
  const transitions = new Map();
  // Subdivide the cube's actual faces so its edges stay straight at the join.
  // A latitude grid projected onto a cube would cut across corners and scallop them.
  const roundedCube = [];
  const divisions = 32;
  for (const axis of [0,1,2]) for (const side of [-1,1]) {
    for (let i = 0; i < divisions; i++) for (let j = 0; j < divisions; j++) {
      for (const [di,dj] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]) {
        const cube = [0,0,0];
        cube[axis] = side*h;
        cube[(axis+1)%3] = ((i+di)/divisions*2-1)*h;
        cube[(axis+2)%3] = ((j+dj)/divisions*2-1)*h;
        roundedCube.push({ cube, sphere: normalize(cube) });
      }
    }
  }
  for (const [from, to] of [['cube','sphere'], ['sphere','torus'], ['torus','soft']]) {
    const points = from === 'cube' ? roundedCube : samples;
    transitions.set(`${from}:${to}`, {
      points,
      sourceUV: points.flatMap(p => textureProjection(p[from])),
      targetUV: points.flatMap(p => textureProjection(p[to], to === 'soft')),
    });
  }
  const positions = attribute('position', 4, []);
  const sourceProjection = attribute('sourceProjection', 3, []);
  const targetProjection = attribute('targetProjection', 3, []);
  const upload = (buffer, values) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.DYNAMIC_DRAW);
  };
  const textures = ['sourceFrame', 'targetFrame'].map((name, unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
    return texture;
  });
  gl.enable(gl.DEPTH_TEST);
  gl.viewport(0, 0, 960, 720);
  const textureMix = gl.getUniformLocation(program, 'textureMix');
  const flatTarget = gl.getUniformLocation(program, 'flatTarget');
  window.capture.morph = (time, progress, from = 'soft', to = 'cube') => {
    const { engines } = window.capture;
    const smooth = x => x*x*x*(x*(x*6-15)+10);
    const amount = smooth(progress);
    for (const [unit, name] of [from, to].entries()) {
      engines[name].renderer.render(time);
      gl.activeTexture(gl.TEXTURE0+unit);
      gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, engines[name].canvas);
    }
    let vertices;
    if (from === 'soft' && to === 'cube') {
      const eye = lerp([0,0,initialDistance], studioEye, amount);
      vertices = cubeVertices.flatMap(p => project([p[0],p[1],p[2]*amount], eye));
      upload(sourceProjection, cubeUV);
      upload(targetProjection, cubeVertices.flatMap(p => textureProjection(p)));
    } else {
      const transition = transitions.get(`${from}:${to}`);
      if (!transition) throw Error(`Unsupported morph: ${from} → ${to}`);
      const eye = to === 'soft' ? lerp(studioEye, fieldEye, amount) : studioEye;
      vertices = transition.points.flatMap(p => {
        if (to !== 'soft') return project(lerp(p[from], p[to], amount), eye);
        // Close the torus hole, swell its surface, and flatten it as the camera
        // moves in. The resulting plane extends beyond every edge of the card.
        const ring = .75*(1-amount), tube = .3+.7*amount;
        return project([(ring+tube*Math.cos(p.v))*Math.cos(p.u),
          (ring+tube*Math.cos(p.v))*Math.sin(p.u), tube*Math.sin(p.v)*(1-amount)], eye);
      });
      upload(sourceProjection, transition.sourceUV);
      upload(targetProjection, transition.targetUV);
    }
    upload(positions, vertices);
    gl.uniform1f(textureMix, smooth(Math.min(1, Math.max(0, to === 'soft' ? (progress-.05)/.5 : (progress-.15)/.7))));
    gl.uniform1f(flatTarget, to === 'soft' ? 1 : 0);
    gl.clearColor(.07, .08, .09, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, vertices.length/4);
    return canvas;
  };
}
