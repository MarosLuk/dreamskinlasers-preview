import{a as l,b as p,c as g,d as h}from"./chunk-RE47R4CC.js";var v=`precision highp float;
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
}`;function y(r){let e=r.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!e)return;let s=(i,a)=>{let u=e.createShader(i);return e.shaderSource(u,a),e.compileShader(u),u},o=e.createProgram();if(e.attachShader(o,s(e.VERTEX_SHADER,"attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }")),e.attachShader(o,s(e.FRAGMENT_SHADER,v)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){console.error(e.getProgramInfoLog(o));return}e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.bindAttribLocation(o,0,"a"),e.vertexAttribPointer(e.getAttribLocation(o,"a"),2,e.FLOAT,!1,0,0);let n=Object.fromEntries(["uRes","uPtr","uTime","uMode","uIn"].map(i=>[i,e.getUniformLocation(o,i)])),t={mode:p()?1:0,in:h?1:0,x:.68,y:.72,tx:.68,ty:.72,t:18};g((i,a)=>{l.to(t,{mode:i?1:0,duration:a?.8:0,onUpdate:c,onComplete:c})});function f(){let i=Math.min(devicePixelRatio,1.5)*.8;r.width=Math.round(r.clientWidth*i),r.height=Math.round(r.clientHeight*i),e.viewport(0,0,r.width,r.height),c()}function c(){e.uniform2f(n.uRes,r.width,r.height),e.uniform2f(n.uPtr,t.x,t.y),e.uniform1f(n.uTime,t.t),e.uniform1f(n.uMode,t.mode),e.uniform1f(n.uIn,t.in),e.drawArrays(e.TRIANGLES,0,3)}if(new ResizeObserver(f).observe(r),f(),h)return;let m=!0;addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(m=!1,t.tx=i.clientX/innerWidth,t.ty=1-i.clientY/innerHeight)},{passive:!0}),l.to(t,{in:1,duration:1.8,ease:"power2.out"});let d=!0;new IntersectionObserver(([i])=>{d=i.isIntersecting}).observe(r),l.ticker.add((i,a)=>{!d||document.hidden||(t.t+=a/1e3,m&&(t.tx=.5+.34*Math.sin(t.t*.32),t.ty=.6+.22*Math.cos(t.t*.25)),t.x+=(t.tx-t.x)*.045,t.y+=(t.ty-t.y)*.045,c())})}export{y as a};
