import{a as R}from"./chunk-PABLL7LC.js";import{a as s,b as f,c as y,d as u}from"./chunk-RE47R4CC.js";var T=`precision highp float;
uniform vec2 uRes, uPtr; uniform float uTime, uMode, uIn;
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
float height(vec2 p){
  float t = uTime * .11;
  p = rot(-.42) * p * .92;
  for (float i = 1.; i < 5.; i++) {
    p.x += .62 / i * sin(i * 1.25 * p.y + t * 1.4 + i * 1.9);
    p.y += .48 / i * cos(i * 1.05 * p.x + t * .9 + i * 2.7);
  }
  return .62 * sin(p.x * 1.7 + p.y * .9) + .30 * sin(p.y * 2.9 - t * 1.3) + .10 * sin(p.x * 5.2 + p.y * 3.1);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / min(uRes.x, uRes.y) * 1.9;
  float e = .006;
  float h = height(p), hx = height(p + vec2(e,0.)), hy = height(p + vec2(0.,e));
  vec3 n = normalize(vec3((h-hx)/e * .42, (h-hy)/e * .42, 1.));
  vec2 lp = (uPtr - .5) * vec2(uRes.x / min(uRes.x,uRes.y), uRes.y / min(uRes.x,uRes.y)) * 1.9;
  vec3 L = normalize(vec3(lp - p, .95));
  vec3 V = vec3(0.,0.,1.), H = normalize(L + V);
  float diff = max(dot(n, L), 0.);
  float spec = pow(max(dot(n, H), 0.), 46.);
  float sheen = pow(1. - max(n.z, 0.), 1.7);
  float fall = exp(-dot(p-lp, p-lp) * .34);

  // light theme: porcelain and blush
  vec3 lA = vec3(.915,.815,.880), lB = vec3(.988,.958,.974), lC = vec3(1.);
  vec3 light = mix(lA, lB, smoothstep(.15, .95, diff));
  light = mix(light, vec3(.79,.68,.84), sheen * .55);
  light = mix(light, lC, spec * .9 + fall * diff * .38);

  // dark theme: midnight violet with rose edges
  vec3 dA = vec3(.030,.024,.066), dB = vec3(.165,.125,.330), dC = vec3(.600,.265,.460);
  vec3 dark = mix(dA, dB, smoothstep(.25, 1., diff) * (.35 + .9 * fall));
  dark = mix(dark, dC, sheen * (.18 + .80 * fall));
  vec2 cc = (uv - vec2(.5,.52)) * vec2(1.35, 2.3); float calm = smoothstep(.12, 1.05, length(cc));
  dark += vec3(.940,.640,.800) * spec * (.14 + .80 * fall) * mix(.22, 1., calm); dark *= mix(.70, 1., calm);

  vec3 c = mix(light, dark, uMode);
  vec3 bg = mix(vec3(1.), vec3(.043,.035,.090), uMode);
  c = mix(bg, c, uIn);
  c += (hash(gl_FragCoord.xy + fract(uTime)) - .5) * .014;
  gl_FragColor = vec4(c, 1.);
}`;function M(i){let e=i.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!e)return{ready:Promise.resolve(),play(){}};e.clearColor(...f()?[.043,.035,.09]:[1,1,1],1),e.clear(e.COLOR_BUFFER_BIT);let d=(t,a)=>{let c=e.createShader(t);return e.shaderSource(c,a),e.compileShader(c),c},o=e.createProgram();e.attachShader(o,d(e.VERTEX_SHADER,"attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }")),e.attachShader(o,d(e.FRAGMENT_SHADER,T)),e.bindAttribLocation(o,0,"a"),e.linkProgram(o);let p=e.getExtension("KHR_parallel_shader_compile"),A=async()=>{for(;p&&!e.getProgramParameter(o,p.COMPLETION_STATUS_KHR);)await new Promise(t=>setTimeout(t,8));if(!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o))};e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=null,g=1,r={mode:f()?1:0,in:u?1:0,x:.68,y:.72,tx:.68,ty:.72,t:18};y((t,a)=>{a?s.to(r,{mode:t?1:0,duration:.8,onUpdate:l}):(r.mode=t?1:0,l())});function h(){let t=i.clientWidth,a=i.clientHeight;if(!t)return;let c=Math.min(Math.min(devicePixelRatio,1.5)*.8,Math.sqrt(19e5/(t*a)))*g;i.width=Math.round(t*c),i.height=Math.round(a*c),e.viewport(0,0,i.width,i.height),l()}function l(){n&&(e.uniform2f(n.uRes,i.width,i.height),e.uniform2f(n.uPtr,r.x,r.y),e.uniform1f(n.uTime,r.t),e.uniform1f(n.uMode,r.mode),e.uniform1f(n.uIn,r.in),e.drawArrays(e.TRIANGLES,0,3))}let m=A().then(()=>{e.useProgram(o),n=Object.fromEntries(["uRes","uPtr","uTime","uMode","uIn"].map(t=>[t,e.getUniformLocation(o,t)])),h(),new ResizeObserver(h).observe(i)});if(m.catch(t=>console.warn("silk is off:",t.message)),u)return{ready:m,play(){}};let v=!0;addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(v=!1,r.tx=t.clientX/innerWidth,r.ty=1-t.clientY/innerHeight)},{passive:!0});let w=R(t=>{g=t,h()}),x=!0;return new IntersectionObserver(([t])=>{x=t.isIntersecting}).observe(i),s.ticker.add((t,a)=>{!x||!n||document.hidden||(r.t+=Math.min(a,50)/1e3,v&&(r.tx=.5+.34*Math.sin(r.t*.32),r.ty=.6+.22*Math.cos(r.t*.25)),r.x+=(r.tx-r.x)*.045,r.y+=(r.ty-r.y)*.045,l(),w(a))}),{ready:m,play(){s.to(r,{in:1,duration:1.8,ease:"power2.out"})}}}export{M as a};
