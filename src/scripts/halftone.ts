import { Color, Mesh, Program, Renderer, Texture, Triangle } from "ogl";

type Point = readonly [number, number];

type Scene = {
  readonly colour: number;
  readonly face: Point;
  readonly farZoom: number;
  readonly morph: number;
  readonly nearFocus: Point;
  readonly nearZoom: number;
  readonly pitch: number;
};

const VERTEX = `#version 300 es
in vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform sampler2D tFar;
uniform sampler2D tNear;
uniform vec2 uFace;
uniform vec2 uFarFocus;
uniform vec2 uFarSize;
uniform vec2 uNearFocus;
uniform vec2 uNearSize;
uniform vec2 uStage;
uniform vec3 uInk;
uniform vec3 uPaper;
uniform float uColour;
uniform float uFarZoom;
uniform float uMorph;
uniform float uNearZoom;
uniform float uPitch;
uniform float uRatio;
out vec4 pixel;

const mat2 TURN = mat2(0.7071, 0.7071, -0.7071, 0.7071);

float fit(vec2 size) {
  return max(uStage.x / size.x, uStage.y / size.y);
}

vec2 place(vec2 at, vec2 size, vec2 focus, float zoom) {
  vec2 origin = uStage * focus;
  vec2 unzoomed = origin + (at - origin) / zoom;
  float scale = fit(size);
  vec2 point = ((size - uStage / scale) * focus + unzoomed / scale) / size;
  return vec2(point.x, 1.0 - point.y);
}

float tone(vec2 at) {
  float farDetail = log2(max(uPitch / (fit(uFarSize) * uFarZoom), 1.0));
  float nearDetail = log2(max(uPitch / (fit(uNearSize) * uNearZoom), 1.0));
  vec3 far = textureLod(tFar, place(at, uFarSize, uFarFocus, uFarZoom), farDetail).rgb;
  vec3 near = textureLod(tNear, place(at, uNearSize, uNearFocus, uNearZoom), nearDetail).rgb;
  float light = dot(mix(far, near, uMorph), vec3(0.3, 0.59, 0.11));
  return smoothstep(0.06, 0.82, 1.0 - light);
}

void main() {
  vec2 at = vec2(gl_FragCoord.x, uStage.y * uRatio - gl_FragCoord.y) / uRatio;
  vec2 middle = uStage * uFarFocus;
  vec2 turned = TURN * (at - middle);
  vec2 home = floor(turned / uPitch) + 0.5;
  float soft = 0.75 / uRatio;
  float ink = 0.0;

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 dot = (home + vec2(x, y)) * uPitch;
      float dark = tone(dot * TURN + middle);
      float radius = uPitch * 0.74 * sqrt(dark);
      float reach = 1.0 - smoothstep(radius - soft, radius + soft, distance(turned, dot));
      ink = max(ink, reach * step(0.01, dark));
    }
  }

  vec2 dot = home * uPitch;
  float away = distance(dot * TURN + middle, uStage * uFace) / length(uStage);
  float grown = clamp(uColour * 2.4 - away * 1.4, 0.0, 1.0) * uPitch * 0.8;
  float seen = (1.0 - smoothstep(grown - soft, grown + soft, distance(turned, dot))) * step(0.01, grown);
  vec3 colour = texture(tNear, place(at, uNearSize, uNearFocus, uNearZoom)).rgb;

  pixel = vec4(mix(mix(uPaper, uInk, ink), colour, seen), 1.0);
}`;

/** Draws two pictures as one dot screen that a scene can refine, blend and colour. */
export function createHalftone(
  canvas: HTMLCanvasElement,
  {
    far,
    farFocus,
    ink,
    near,
    paper,
  }: {
    readonly far: HTMLImageElement;
    readonly farFocus: Point;
    readonly ink: string;
    readonly near: HTMLImageElement;
    readonly paper: string;
  },
) {
  const renderer = new Renderer({
    canvas,
    // The pictures hold no more detail than this on a laptop or a phone.
    dpr: Math.min(devicePixelRatio, 1.5),
    webgl: 2,
  });
  const { gl } = renderer;
  const load = (image: HTMLImageElement) =>
    new Texture(gl, {
      image,
      minFilter: gl.LINEAR_MIPMAP_LINEAR,
    });
  const size = (image: HTMLImageElement) => [
    image.naturalWidth,
    image.naturalHeight,
  ];
  const stage = [0, 0];
  const program = new Program(gl, {
    fragment: FRAGMENT,
    uniforms: {
      tFar: { value: load(far) },
      tNear: { value: load(near) },
      uColour: { value: 0 },
      uFace: { value: [0, 0] },
      uFarFocus: { value: farFocus },
      uFarSize: { value: size(far) },
      uFarZoom: { value: 1 },
      uInk: { value: new Color(ink) },
      uMorph: { value: 0 },
      uNearFocus: { value: [0, 0] },
      uNearSize: { value: size(near) },
      uNearZoom: { value: 1 },
      uPaper: { value: new Color(paper) },
      uPitch: { value: 1 },
      uRatio: { value: renderer.dpr },
      uStage: { value: stage },
    },
    vertex: VERTEX,
  });
  const screen = new Mesh(gl, { geometry: new Triangle(gl), program });

  return function draw(scene: Scene) {
    const { clientHeight, clientWidth } = canvas.parentElement!;
    if (stage[0] !== clientWidth || stage[1] !== clientHeight) {
      renderer.setSize(clientWidth, clientHeight);
      stage[0] = clientWidth;
      stage[1] = clientHeight;
    }

    program.uniforms.uColour.value = scene.colour;
    program.uniforms.uFace.value = scene.face;
    program.uniforms.uFarZoom.value = scene.farZoom;
    program.uniforms.uMorph.value = scene.morph;
    program.uniforms.uNearFocus.value = scene.nearFocus;
    program.uniforms.uNearZoom.value = scene.nearZoom;
    program.uniforms.uPitch.value = scene.pitch;
    renderer.render({ scene: screen });
  };
}
