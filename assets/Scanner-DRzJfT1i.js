import{A as e,N as t,O}from"./index-DXwUHucp.js";import{i,n,r,t as o}from"./Triangle-BhJ_QqEP.js";var s=t(e(),1),c=O(),l=e=>{let t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return t?[parseInt(t[1],16)/255,parseInt(t[2],16)/255,parseInt(t[3],16)/255]:[1,1,1]},u=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,d=`#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform float uSpeed;
uniform float uSweepSpeed;
uniform float uSweepWidth;
uniform float uSweepFalloff;
uniform float uScale;
uniform float uFrequency;
uniform float uRipple;
uniform float uBandDensity;
uniform float uLineSharpness;
uniform float uGlow;
uniform float uColorSpread;
uniform float uBrightness;
uniform float uContrast;
uniform float uSoftness;
uniform float uVignette;
uniform float uOpacity;
uniform float uScanline;
uniform float uGrain;
uniform float uGrainIntensity;
uniform float uDirection;
uniform vec2 uMouse;
uniform vec2 uMouseVelocity;
uniform float uMouseEnabled;
uniform float uMouseRadius;
uniform float uMouseStrength;
uniform float uMouseActive;
uniform float uClickPulse;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
out vec4 fragColor;

const float TAU = 6.2831853;

float signalField(vec2 p, float t) {
  float w = sin(p.x * 1.3 + t * 0.7);
  w += sin(p.y * 1.7 - t * 0.52) * 0.8;
  w += sin((p.x + p.y) * 0.9 + t * 0.91) * 0.6;
  w += sin((p.x - p.y) * 1.53 - t * 0.63) * 0.42;
  return w * 0.35;
}

vec3 palette(float f) {
  f = clamp(f, 0.0, 1.0);
  f = pow(f, uContrast);
  vec3 c = mix(uColor1, uColor2, smoothstep(0.08, 0.6, f));
  return mix(c, uColor3, smoothstep(0.68, 1.0, f));
}

float scanBand(float x, float aa, float sharp) {
  float v = mix(0.5, 0.5 + 0.5 * cos(x * TAU), aa);
  return pow(v, sharp);
}

void main() {
  float aspect = iResolution.x / iResolution.y;
  vec2 uv0 = (gl_FragCoord.xy * 2.0 - iResolution.xy) / iResolution.y;
  vec2 p = uv0 / max(uScale, 0.001);

  float t = iTime * uSpeed;

  float mouseBoost = 0.0;
  if (uMouseEnabled > 0.5) {
    vec2 mUv = vec2((uMouse.x * 2.0 - 1.0) * aspect, uMouse.y * 2.0 - 1.0);
    vec2 md = uv0 - mUv;
    float dist = max(length(md), 0.0001);
    float r = max(uMouseRadius, 0.001);
    float local = exp(-dot(md, md) / (r * r));
    vec2 dir = md / dist;
    vec2 velocity = vec2(uMouseVelocity.x * aspect, uMouseVelocity.y);
    float velocityAmount = clamp(length(velocity) * 26.0, 0.0, 1.0);

    // The pointer bends the signal field instead of drawing a cursor halo.
    vec2 dragWarp = velocity * (0.9 + velocityAmount * 1.8);
    vec2 radialWarp = -dir * (0.035 + velocityAmount * 0.085);
    float clickWave = sin(dist * 32.0 - iTime * 16.0) * uClickPulse * 0.055;
    vec2 clickWarp = dir * clickWave;

    p += (dragWarp + radialWarp + clickWarp) * local * uMouseStrength * uMouseActive;
    mouseBoost = local * uMouseStrength * uMouseActive * (0.35 + velocityAmount * 0.65);
  }

  float axis;
  if (uDirection < 0.5) axis = p.y;
  else if (uDirection < 1.5) axis = p.x;
  else axis = (p.x + p.y) * 0.70710678;

  float sig = signalField(p * uFrequency, t);
  float coord = axis + sig * uRipple;

  float phase = coord / max(uSweepWidth, 0.05) - t * uSweepSpeed;
  float sweep = pow(0.5 + 0.5 * cos(phase * TAU), max(uSweepFalloff, 0.1));

  float lc = coord * uBandDensity;
  float aa = 1.0 / (1.0 + uSoftness * fwidth(lc) * 3.0);
  aa = clamp(aa * (1.0 + mouseBoost * 0.6), 0.0, 1.0);

  float bodyBase = clamp(0.5 + 0.5 * sig, 0.0, 1.0);
  float body = bodyBase * bodyBase * uGlow * sweep;

  float sharp = max(uLineSharpness, 0.1);
  float split = uColorSpread * 0.16;
  float fr = clamp(scanBand(lc + split, aa, sharp) * sweep + body, 0.0, 1.0);
  float fg = clamp(scanBand(lc, aa, sharp) * sweep + body, 0.0, 1.0);
  float fb = clamp(scanBand(lc - split, aa, sharp) * sweep + body, 0.0, 1.0);

  vec3 col = vec3(palette(fr).r, palette(fg).g, palette(fb).b);

  float inten = (fr + fg + fb) * 0.3333333 * uBrightness;
  inten *= 1.0 + mouseBoost * 0.9;

  if (uScanline > 0.5) {
    inten *= 1.0 - 0.18 * (0.5 + 0.5 * cos(gl_FragCoord.y * 1.7));
  }

  if (uGrain > 0.5) {
    float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + iTime) * 43758.5453);
    inten += (g - 0.5) * uGrainIntensity;
  }

  inten *= clamp(1.0 - uVignette * smoothstep(0.55, 1.65, length(uv0)), 0.0, 1.0);
  inten = clamp(inten, 0.0, 1.0);

  float a = clamp(inten * uOpacity, 0.0, 1.0);
  fragColor = vec4(clamp(col, 0.0, 1.0) * a, a);
}
`,f=new WeakMap,p=({color1:e=`#5227FF`,color2:t=`#FF9FFC`,color3:O=`#FFFFFF`,speed:p=.5,sweepSpeed:m=.25,sweepWidth:h=1.6,sweepFalloff:g=6,scale:_=1.5,frequency:v=2,ripple:y=.22,bandDensity:b=11,lineSharpness:x=5.5,glow:S=.22,scanDirection:C=`vertical`,colorSpread:w=.7,brightness:T=1,contrast:E=1.15,softness:D=1.4,vignette:a=.45,scanline:k=!0,grain:A=!0,grainIntensity:j=.05,opacity:M=1,mouseInteraction:N=!0,mouseRadius:P=.5,mouseStrength:F=.5,className:I=``})=>{let L=s.useRef(null),R=s.useRef(N);return s.useEffect(()=>{let e=L.current;if(!e)return;let t=window.matchMedia(`(max-width: 767px)`).matches,O=t?1e3/24:0,s=window.devicePixelRatio||1,c=new r({webgl:2,alpha:!0,premultipliedAlpha:!0,antialias:!1,dpr:t?Math.min(s,1):Math.min(s,2)}),l=c.gl;l.clearColor(0,0,0,0);let p=l.canvas;p.style.width=`100%`,p.style.height=`100%`,p.style.display=`block`,e.appendChild(p);let m=new o(l),h=new i(l,{vertex:u,fragment:d,uniforms:{iTime:{value:0},iResolution:{value:new Float32Array([1,1])},uSpeed:{value:.5},uSweepSpeed:{value:.25},uSweepWidth:{value:1.6},uSweepFalloff:{value:6},uScale:{value:1.5},uFrequency:{value:2},uRipple:{value:.22},uBandDensity:{value:11},uLineSharpness:{value:5.5},uGlow:{value:.22},uColorSpread:{value:.7},uBrightness:{value:1},uContrast:{value:1.15},uSoftness:{value:1.4},uVignette:{value:.45},uOpacity:{value:1},uScanline:{value:1},uGrain:{value:1},uGrainIntensity:{value:.05},uDirection:{value:0},uMouse:{value:new Float32Array([.5,.5])},uMouseVelocity:{value:new Float32Array([0,0])},uMouseEnabled:{value:1},uMouseRadius:{value:.5},uMouseStrength:{value:.5},uMouseActive:{value:0},uClickPulse:{value:0},uColor1:{value:new Float32Array([1,1,1])},uColor2:{value:new Float32Array([1,1,1])},uColor3:{value:new Float32Array([1,1,1])}}}),g=new n(l,{geometry:m,program:h});f.set(e,{renderer:c,program:h,mesh:g});let _=()=>{let t=e.getBoundingClientRect(),O=Math.max(1,Math.floor(t.width)),i=Math.max(1,Math.floor(t.height));c.setSize(O,i);let n=h.uniforms.iResolution.value;n[0]=l.drawingBufferWidth,n[1]=l.drawingBufferHeight,c.render({scene:g})},v=new ResizeObserver(_);v.observe(e),_();let y=[.5,.5],b=[.5,.5],x=[.5,.5],S=[0,0],C=[0,0],w=0,T=0,E=0,D=e=>{let t=p.getBoundingClientRect();if(!(e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom)){T=0;return}let O=[(e.clientX-t.left)/t.width,1-(e.clientY-t.top)/t.height];C=[O[0]-x[0],O[1]-x[1]],x=O,b=O,T=1},a=e=>{let t=p.getBoundingClientRect();e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom&&(E=1)},k=()=>{T=0,C=[0,0]};window.addEventListener(`pointermove`,D,{passive:!0}),window.addEventListener(`pointerdown`,a,{passive:!0}),document.documentElement.addEventListener(`mouseleave`,k);let A=0,j=!0,M=!document.hidden,N=performance.now(),P=-1/0,F=e=>{if(A=requestAnimationFrame(F),O&&e-P<O)return;P=e,h.uniforms.iTime.value=(e-N)*.001,R.current||(T=0),y[0]+=.11*(b[0]-y[0]),y[1]+=.11*(b[1]-y[1]),S[0]+=.16*(C[0]-S[0]),S[1]+=.16*(C[1]-S[1]),C[0]*=.76,C[1]*=.76;let t=h.uniforms.uMouse.value;t[0]=y[0],t[1]=y[1];let i=h.uniforms.uMouseVelocity.value;i[0]=S[0],i[1]=S[1],w+=.09*(T-w),E*=.91,h.uniforms.uMouseActive.value=w,h.uniforms.uClickPulse.value=E,c.render({scene:g})},I=()=>{j&&M&&A===0&&(P=-1/0,A=requestAnimationFrame(F))},z=()=>{A!==0&&(cancelAnimationFrame(A),A=0)},B=new IntersectionObserver(([e])=>{(j=e.isIntersecting)?I():z()},{threshold:0});B.observe(e);let V=()=>{(M=!document.hidden)?I():z()};return document.addEventListener(`visibilitychange`,V),I(),()=>{z(),v.disconnect(),B.disconnect(),document.removeEventListener(`visibilitychange`,V),window.removeEventListener(`pointermove`,D),window.removeEventListener(`pointerdown`,a),document.documentElement.removeEventListener(`mouseleave`,k),f.delete(e);try{e.removeChild(p)}catch{}l.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),s.useEffect(()=>{let i=L.current;if(!i)return;let n=f.get(i);if(!n)return;let{program:r}=n,o=r.uniforms;o.uSpeed.value=p,o.uSweepSpeed.value=m,o.uSweepWidth.value=h,o.uSweepFalloff.value=g,o.uScale.value=_,o.uFrequency.value=v,o.uRipple.value=y,o.uBandDensity.value=b,o.uLineSharpness.value=x,o.uGlow.value=S,o.uColorSpread.value=w,o.uBrightness.value=T,o.uContrast.value=E,o.uSoftness.value=D,o.uVignette.value=a,o.uOpacity.value=M,o.uScanline.value=+!!k,o.uGrain.value=+!!A,o.uGrainIntensity.value=j,o.uDirection.value=(e=>e===`horizontal`?1:e===`diagonal`?2:0)(C),o.uMouseEnabled.value=+!!N,o.uMouseRadius.value=P,o.uMouseStrength.value=F;let s=l(e),c=l(t),u=l(O);o.uColor1.value[0]=s[0],o.uColor1.value[1]=s[1],o.uColor1.value[2]=s[2],o.uColor2.value[0]=c[0],o.uColor2.value[1]=c[1],o.uColor2.value[2]=c[2],o.uColor3.value[0]=u[0],o.uColor3.value[1]=u[1],o.uColor3.value[2]=u[2],R.current=N},[p,m,h,g,_,v,y,b,x,S,w,T,E,D,a,M,k,A,j,C,N,P,F,e,t,O]),c.jsx(`div`,{ref:L,className:`scanner-container ${I}`.trim()})};export{p as default};