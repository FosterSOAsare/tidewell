/*
 * A calm pool seen in perspective. Heights are summed from:
 *  - an impact ring that travels out when the loader's drop lands (uImpact = seconds since),
 *  - slow concentric rings from the centre, under the hero photograph,
 *  - a small ring that follows the pointer,
 *  - a faint swell so the surface is never perfectly still.
 * Normals come from the height field, then simple light: a base tone, a fresnel sheen and small glints.
 * Colours come in as uniforms, so the same pool works on dark or light sections.
 */

const HEIGHT = /* glsl */ `
  uniform float uTime;
  uniform float uImpact;
  uniform vec2 uPointer;

  float ring(vec2 p, vec2 c, float amp, float freq, float speed, float decay) {
    float d = distance(p, c);
    return amp * sin(d * freq - uTime * speed) * exp(-d * decay);
  }

  float height(vec2 p) {
    float settle = clamp(uImpact * 0.35, 0.0, 1.0);
    float h = ring(p, vec2(0.0), 0.045 * settle, 5.5, 1.3, 0.28);
    h += ring(p, uPointer, 0.022, 9.0, 2.6, 1.1);
    h += 0.012 * sin(p.x * 0.9 + uTime * 0.35) * sin(p.y * 0.7 - uTime * 0.25);
    if (uImpact > 0.0) {
      float d = length(p) - uImpact * 2.6;
      h += 0.16 * exp(-d * d * 2.2) * sin(d * 8.0) * exp(-uImpact * 0.4);
    }
    return h;
  }
`

export const WATER_VERTEX = /* glsl */ `
  ${HEIGHT}
  varying vec3 vNormal;
  varying vec3 vWorld;

  void main() {
    vec2 p = position.xy;
    float e = 0.02;
    float dx = height(p + vec2(e, 0.0)) - height(p - vec2(e, 0.0));
    float dy = height(p + vec2(0.0, e)) - height(p - vec2(0.0, e));
    vec3 localNormal = normalize(vec3(-dx / (2.0 * e), -dy / (2.0 * e), 1.0));

    vec3 displaced = vec3(p, height(p));
    vec4 world = modelMatrix * vec4(displaced, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * localNormal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

export const WATER_FRAGMENT = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uSheen;
  uniform vec3 uGlint;
  uniform vec2 uShade; // base brightness, and how much slopes change it
  varying vec3 vNormal;
  varying vec3 vWorld;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(cameraPosition - vWorld);
    vec3 light = normalize(vec3(0.0, 0.55, -1.0));

    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
    float spec = pow(max(dot(n, normalize(light + v)), 0.0), 90.0);
    float shade = dot(n, normalize(vec3(-0.35, 1.0, 0.25)));

    vec3 col = uBase * (uShade.x + uShade.y * shade);
    col += uSheen * fresnel * 0.22;
    col += uGlint * spec * 0.7;

    float fog = smoothstep(5.0, 19.0, distance(cameraPosition.xz, vWorld.xz));
    gl_FragColor = vec4(mix(col, uBase, fog), 1.0);
    #include <colorspace_fragment>
  }
`
