import{A as e,N as t,O as n}from"./index-DXwUHucp.js";import{E as r,N as u,a,b,c,d,h,i,k,l,m,p,r as f,s,t as _}from"./react-three-fiber.esm-BlxFSJbg.js";function v(){return(v=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(null,arguments)}var y=t(e()),o=t(e(),1),x=y.forwardRef(({envMap:e,resolution:t=256,frames:n=1/0,makeDefault:r,children:a,...b},c)=>{let k=i(({set:e})=>e),l=i(({camera:e})=>e),s=i(({size:e})=>e),_=y.useRef(null);y.useImperativeHandle(c,()=>_.current,[]);let o=y.useRef(null),x=function(e,t,n){let r=i(e=>e.size),a=i(e=>e.viewport),b=typeof e==`number`?e:r.width*a.dpr,c=r.height*a.dpr,k=(typeof e==`number`?n:e)||{},{samples:l=0,depth:f,...s}=k,_=f??k.depthBuffer,v=y.useMemo(()=>{let e=new u(b,c,{minFilter:h,magFilter:h,type:m,...s});return _&&(e.depthTexture=new d(b,c,p)),e.samples=l,e},[]);return y.useLayoutEffect(()=>{v.setSize(b,c),l&&(v.samples=l)},[l,v,b,c]),y.useEffect(()=>()=>v.dispose(),[]),v}(t);y.useLayoutEffect(()=>{b.manual||(_.current.aspect=s.width/s.height)},[s,b]),y.useLayoutEffect(()=>{_.current.updateProjectionMatrix()});let S=0,C=null,w=(e=>typeof e==`function`)(a);return f(t=>{w&&(n===1/0||S<n)&&(o.current.visible=!1,t.gl.setRenderTarget(x),C=t.scene.background,e&&(t.scene.background=e),t.gl.render(t.scene,_.current),t.scene.background=C,t.gl.setRenderTarget(null),o.current.visible=!0,S++)}),y.useLayoutEffect(()=>{if(r){let e=l;return k(()=>({camera:_.current})),()=>k(()=>({camera:e}))}},[_,r,k]),y.createElement(y.Fragment,null,y.createElement(`perspectiveCamera`,v({ref:_},b),!w&&a),y.createElement(`group`,{ref:o},w&&a(x.texture)))}),S=Math.PI/180,C=n(),w=({children:e})=>C.jsx(_,{dpr:[1,2],frameloop:`always`,className:`beams-container`,children:e}),T=e=>{let t=e.replace(`#`,``),n=parseInt(t.substring(0,2),16),r=parseInt(t.substring(2,4),16),u=parseInt(t.substring(4,6),16);return[n/255,r/255,u/255]},E=`
float random (in vec2 st) {
    return fract(sin(dot(st.xy,
                         vec2(12.9898,78.233)))*
        43758.5453123);
}
float noise (in vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) +
           (c - a)* u.y * (1.0 - u.x) +
           (d - b) * u.x * u.y;
}
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
float cnoise(vec3 P){
  vec3 Pi0 = floor(P);
  vec3 Pi1 = Pi0 + vec3(1.0);
  Pi0 = mod(Pi0, 289.0);
  Pi1 = mod(Pi1, 289.0);
  vec3 Pf0 = fract(P);
  vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;
  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);
  vec4 gx0 = ixy0 / 7.0;
  vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);
  vec4 gx1 = ixy1 / 7.0;
  vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);
  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);
  vec4 norm0 = taylorInvSqrt(vec4(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));
  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));
  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x,Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x,Pf1.y,Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy,Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy,Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x,Pf0.y,Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x,Pf1.yz));
  float n111 = dot(g111, Pf1);
  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000,n100,n010,n110),vec4(n001,n101,n011,n111),fade_xyz.z);
  vec2 n_yz = mix(n_z.xy,n_z.zw,fade_xyz.y);
  float n_xyz = mix(n_yz.x,n_yz.y,fade_xyz.x);
  return 2.2 * n_xyz;
}
`,D=({beamWidth:e=2,beamHeight:t=15,beamNumber:n=12,lightColor:u=`#ffffff`,beamColor:c=`#000000`,backgroundColor:d=`#000000`,speed:h=2,noiseIntensity:i=1.75,scale:m=.2,rotation:p=0,lightMode:f=!1})=>{let s=o.useRef(null),_=o.useMemo(()=>function(e,t){let n=a.physical,{vertexShader:u,fragmentShader:b,uniforms:c}=n,d=n.defines??{},h=k.clone(c),i=new e(t.material||{});i.color&&(h.diffuse.value=i.color),`roughness`in i&&(h.roughness.value=i.roughness),`metalness`in i&&(h.metalness.value=i.metalness),`envMap`in i&&(h.envMap.value=i.envMap),`envMapIntensity`in i&&(h.envMapIntensity.value=i.envMapIntensity),Object.entries(t.uniforms??{}).forEach(([e,t])=>{h[e]=typeof t==`object`&&t&&`value`in t?t:{value:t}});let l=`${t.header}
${t.vertexHeader??``}
${u}`,m=`${t.header}
${t.fragmentHeader??``}
${b}`;for(let[e,n]of Object.entries(t.vertex??{}))l=l.replace(e,`${e}
${n}`);for(let[e,n]of Object.entries(t.fragment??{}))m=m.replace(e,`${e}
${n}`);return new r({defines:{...d},uniforms:h,vertexShader:l,fragmentShader:m,lights:!0,fog:!!t.material?.fog})}(b,{header:`
  varying vec3 vEye;
  varying float vNoise;
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float time;
  uniform float uSpeed;
  uniform float uNoiseIntensity;
  uniform float uScale;
  ${E}`,vertexHeader:`
  float getPos(vec3 pos) {
    vec3 noisePos =
      vec3(pos.x * 0., pos.y - uv.y, pos.z + time * uSpeed * 3.) * uScale;
    return cnoise(noisePos);
  }
  vec3 getCurrentPos(vec3 pos) {
    vec3 newpos = pos;
    newpos.z += getPos(pos);
    return newpos;
  }
  vec3 getNormal(vec3 pos) {
    vec3 curpos = getCurrentPos(pos);
    vec3 nextposX = getCurrentPos(pos + vec3(0.01, 0.0, 0.0));
    vec3 nextposZ = getCurrentPos(pos + vec3(0.0, -0.01, 0.0));
    vec3 tangentX = normalize(nextposX - curpos);
    vec3 tangentZ = normalize(nextposZ - curpos);
    return normalize(cross(tangentZ, tangentX));
  }`,fragmentHeader:`uniform float uLightMode;`,vertex:{"#include <begin_vertex>":`transformed.z += getPos(transformed.xyz);`,"#include <beginnormal_vertex>":`objectNormal = getNormal(position.xyz);`},fragment:{"#include <dithering_fragment>":`
    float randomNoise = noise(gl_FragCoord.xy);
    gl_FragColor.rgb -= randomNoise / 15. * uNoiseIntensity;
    if (uLightMode > 0.5) {
      float energy = max(max(gl_FragColor.r, gl_FragColor.g), gl_FragColor.b);
      vec3 chroma = clamp(gl_FragColor.rgb / max(energy, 0.0001), 0.0, 1.0);
      chroma = pow(chroma, vec3(1.2));
      gl_FragColor.rgb = mix(vec3(1.0), chroma, clamp(energy * 0.98, 0.0, 0.94));
    }`},material:{fog:!0},uniforms:{diffuse:new l(...T(c)),time:{shared:!0,mixed:!0,linked:!0,value:0},roughness:.3,metalness:.3,uSpeed:{shared:!0,mixed:!0,linked:!0,value:h},envMapIntensity:10,uNoiseIntensity:i,uScale:m,uLightMode:+!!f}}),[c,h,i,m,f]);return C.jsxs(w,{children:[C.jsxs(`group`,{rotation:[0,0,p*S],children:[C.jsx(g,{ref:s,material:_,count:n,width:e,height:t}),C.jsx(A,{color:u,position:[0,3,10]})]}),C.jsx(`ambientLight`,{intensity:1}),C.jsx(`color`,{attach:`background`,args:[d]}),C.jsx(x,{makeDefault:!0,position:[0,0,20],fov:30})]})},O=o.forwardRef(({material:e,width:t,count:n,height:r},u)=>{let a=o.useRef(null);o.useImperativeHandle(u,()=>a.current);let b=o.useMemo(()=>function(e,t,n,r,u){let a=new c,b=e*101*2,d=e*u*2,h=new Float32Array(b*3),i=new Uint32Array(d*3),k=new Float32Array(b*2),l=0,m=0,p=0,f=-(e*t+(e-1)*r)/2;for(let a=0;a<e;a++){let e=f+a*(t+r),b=Math.random()*300,c=Math.random()*300;for(let r=0;r<=u;r++){let a=n*(r/u-.5),d=[e,a,0],f=[e+t,a,0];h.set([...d,...f],l*3);let s=r/u;if(k.set([b,s+c,b+1,s+c],p),r<u){let e=l,t=l+1,n=l+2,r=l+3;i.set([e,t,n,n,t,r],m),m+=6}l+=2,p+=4}}return a.setAttribute(`position`,new s(h,3)),a.setAttribute(`uv`,new s(k,2)),a.setIndex(new s(i,1)),a.computeVertexNormals(),a}(n,t,r,0,100),[n,t,r]);return f((e,t)=>{a.current.material.uniforms.time.value+=.1*t}),C.jsx(`mesh`,{ref:a,geometry:b,material:e})});O.displayName=`MergedPlanes`;var g=o.forwardRef((e,t)=>C.jsx(O,{ref:t,material:e.material,width:e.width,count:e.count,height:e.height}));g.displayName=`PlaneNoise`;var A=({position:e,color:t})=>{let n=o.useRef(null);return o.useEffect(()=>{if(!n.current)return;let e=n.current.shadow.camera;e.top=24,e.bottom=-24,e.left=-24,e.right=24,e.far=64,n.current.shadow.bias=-.004},[]),C.jsx(`directionalLight`,{ref:n,color:t,intensity:1,position:e})};export{D as default};