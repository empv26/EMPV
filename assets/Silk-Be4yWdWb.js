import{A as e,N as o,O as n}from"./index-DXwUHucp.js";import{i,l,r,t}from"./react-three-fiber.esm-BlxFSJbg.js";var s=o(e(),1),c=n(),a=e=>{let o=e.replace(`#`,``);return[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]},u=`
varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vPosition = position;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,d=`
varying vec2 vUv;
varying vec3 vPosition;

uniform float uTime;
uniform vec3  uColor;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uAspect;
uniform float uNoiseIntensity;
uniform float uLightMode;

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  float G = e;
  vec2  r = (G * sin(G * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2  rot = mat2(c, -s, s, c);
  return rot * uv;
}

void main() {
  float rnd        = noise(gl_FragCoord.xy);
  const float REF_ASPECT = 12.0 / 7.0;
  float xScale = max(uAspect, 0.001) / REF_ASPECT;
  vec2 patternUv = vUv;
  patternUv.x = (patternUv.x - 0.5) * xScale + 0.5;
  vec2  uv         = rotateUvs(patternUv * uScale, uRotation);
  vec2  tex        = uv * uScale;
  float tOffset    = uSpeed * uTime;

  tex.y += 0.03 * sin(8.0 * tex.x - tOffset);

  float pattern = 0.6 +
                  0.4 * sin(5.0 * (tex.x + tex.y +
                                   cos(3.0 * tex.x + 5.0 * tex.y) +
                                   0.02 * tOffset) +
                           sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));

  float grain = rnd / 15.0 * uNoiseIntensity;
  vec3 result = uColor * pattern - vec3(grain);
if (uLightMode > 0.5) {
  float fold = smoothstep(0.28, 0.9, pattern);
  float specular = smoothstep(0.72, 0.98, pattern);
  vec3 shadowColor = uColor * 0.72;
  vec3 bodyColor = min(uColor * 1.18, vec3(1.0));
  vec3 lightBase = mix(shadowColor, bodyColor, fold);
  lightBase = mix(lightBase, vec3(1.0), specular * 0.92);
  float fineNoise = noise(gl_FragCoord.xy * 0.63 + vec2(17.0, 41.0));
  float grainSignal = (rnd + fineNoise - 1.0);
  float grainStrength = clamp(uNoiseIntensity * 0.038, 0.0, 0.16);
  result = lightBase + grainSignal * grainStrength;
}
  gl_FragColor = vec4(clamp(result, 0.0, 1.0), 1.0);
}
`,f=s.forwardRef(function({uniforms:e},o){let{viewport:n}=i();return s.useLayoutEffect(()=>{let i=o;i.current&&i.current.scale.set(n.width,n.height,1),e.uAspect.value=n.width/Math.max(n.height,1e-4)},[o,n,e]),r((e,n)=>{let i=o;if(i.current){let e=i.current.material;e.uniforms.uTime.value+=.1*n}}),c.jsxs(`mesh`,{ref:o,children:[c.jsx(`planeGeometry`,{args:[1,1,1,1]}),c.jsx(`shaderMaterial`,{uniforms:e,vertexShader:u,fragmentShader:d})]})});f.displayName=`SilkPlane`;var p=({speed:e=5,scale:o=1,color:n=`#7B7481`,noiseIntensity:i=1.5,rotation:r=0,lightMode:u=!1})=>{let d=s.useRef(null),p=s.useMemo(()=>({uSpeed:{value:e},uScale:{value:o},uNoiseIntensity:{value:i},uColor:{value:new l(...a(n))},uRotation:{value:r},uAspect:{value:12/7},uLightMode:{value:+!!u},uTime:{value:0}}),[]);return s.useEffect(()=>{p.uSpeed.value=e,p.uScale.value=o,p.uNoiseIntensity.value=i,p.uColor.value.setRGB(...a(n)),p.uRotation.value=r,p.uLightMode.value=+!!u},[e,o,i,n,r,u,p]),c.jsx(t,{dpr:[1,2],frameloop:`always`,children:c.jsx(f,{ref:d,uniforms:p})})};export{p as default};