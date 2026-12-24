"use client";

import { useEffect, useRef } from "react";

/*
 * Hero light ribbon: a full-bleed WebGL fragment shader behind the Home hero content.
 * Ported unchanged from docs/reference/background-effects-preview.html (two ribbons, 34 + 18 lines,
 * one Teal edge line, dark fade behind the headline, narrow layout below aspect 0.9, dither).
 * The ribbon is laid out in first-screen units (VH = viewport height, capped at the canvas height), anchored to the
 * top of the hero, so it fills the first screen whatever the section's full height (the hero also holds the hero window).
 * BASE / LIFT keep it sweeping up the empty right side; a soft shade behind the headline keeps the copy readable.
 */

const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FS = `precision highp float;
uniform vec2 R;uniform float T;uniform vec2 M;uniform float MA;uniform float VH;
const vec3 INK=vec3(.035,.039,.075),I8=vec3(.145,.153,.431),IN=vec3(.345,.365,.882),I3=vec3(.69,.745,1.),TE=vec3(.18,.847,.765);
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 rib(vec2 p,float A,float t,float s,float base,float lift,float op,const int N){
  float x=p.x;
  float yc=base+lift*smoothstep(A*.28,A*1.02,x)+.085*sin(x*1.5+t*.32+s)+.045*sin(x*3.1-t*.26+s*2.);
  float g=exp(-pow(x-M.x,2.)/.05)*MA;
  yc+=(M.y-yc)*.28*g;
  float tw=cos(x*1.55-t*.42+s*1.7);
  float hw=(.15+.04*sin(x*1.2+t*.3+s))*(.12+.88*abs(tw));
  float px=1./VH;
  float face=abs(tw);
  vec3 c=vec3(0.);
  float v=(p.y-yc)/max(hw,.002);
  float inside=1.-smoothstep(.8,1.,abs(v));
  c+=mix(I8,IN,.25+.45*face)*inside*.42*op;
  for(int k=0;k<40;k++){
    if(k>=N)break;
    float o=float(k)/float(N-1)*2.-1.;
    float yk=yc+o*hw*sign(tw+.0001);
    float d=abs(p.y-yk);
    float ln=smoothstep(1.3*px,0.,d)+.35*exp(-d*d/(2.*pow(4.*px,2.)));
    float sh=pow(max(0.,sin(x*2.2-t*.75+o*1.4+s)),5.);
    vec3 lc=mix(IN,I3,clamp(.25+.75*sh+.15*o,0.,1.));
    if(k==N-1)lc=mix(lc,TE,.85);
    c+=lc*ln*(.25+.75*face)*op*.55;
  }
  c+=I8*.35*exp(-pow((p.y-yc)/.22,2.))*op;
  return c;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,gl_FragCoord.y-(R.y-VH))/VH;float A=R.x/VH;float t=T; /* first-screen units: p.y 0 = bottom of the first screen, 1 = top of the hero */
  bool narrow=A<.9;
  float base=narrow?.06:-.12, lift=narrow?.22:.46; /* preview: narrow .06/.22, wide -.05/.95; wide lowered so it rises up the empty right side, under the headline */
  vec3 c=INK;
  c+=rib(p,A,t*.8,2.1,base+.08,lift*.92,.45,18);
  c+=rib(p,A,t,0.,base,lift,1.,34);
  float tx=narrow?(1.-smoothstep(.25,.75,p.y)):smoothstep(A*.62,A*.12,p.x)*smoothstep(.12,.5,p.y);
  if(narrow)tx=smoothstep(.32,.62,p.y);
  c=mix(c,INK,tx*.55);
  if(!narrow)c=mix(c,INK,.6*smoothstep(.38,.5,p.y)*smoothstep(A*.97,A*.84,p.x)); /* headline shade: the crest dims where it passes behind the headline */
  c+=(h(gl_FragCoord.xy+t)-.5)/255.*2.;
  gl_FragColor=vec4(c,1.);
}`;

/** Shown when WebGL is unavailable (brand Indigo 800 → Ink). */
const FALLBACK = "radial-gradient(80% 70% at 75% 60%,#25276E,#090A13 70%)";

export default function HeroRibbon() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    const host = wrap?.parentElement;
    if (!wrap || !host) return;
    // A fresh canvas per mount: its WebGL context is destroyed on unmount, and a lost context can't be reused.
    const cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    wrap.appendChild(cv);
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
    if (!gl) {
      wrap.style.background = FALLBACK;
      wrap.dataset.ready = "";
      return () => cv.remove();
    }

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, VS);
    const fs = shader(gl.FRAGMENT_SHADER, FS);
    const pr = gl.createProgram()!;
    gl.attachShader(pr, vs);
    gl.attachShader(pr, fs);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      wrap.style.background = FALLBACK;
      wrap.dataset.ready = "";
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return () => cv.remove();
    }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "R"), uT = gl.getUniformLocation(pr, "T"), uM = gl.getUniformLocation(pr, "M"), uMA = gl.getUniformLocation(pr, "MA"), uVH = gl.getUniformLocation(pr, "VH");

    const reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)").matches;
    let motion = !reduceMQ.matches;
    let W = 0, H = 0, VH = 1, dpr = 1, raf = 0, onScreen = false, lost = false, tAcc = 14, last = 0;
    const m = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0 };

    const draw = () => {
      if (lost) return;
      m.x += (m.tx - m.x) * 0.06;
      m.y += (m.ty - m.y) * 0.06;
      m.a += (m.ta - m.a) * 0.04;
      gl.uniform2f(uR, W, H);
      gl.uniform1f(uVH, VH);
      gl.uniform1f(uT, tAcc);
      gl.uniform2f(uM, m.x, m.y);
      gl.uniform1f(uMA, motion ? m.a : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      wrap.dataset.ready = "";
    };
    const running = () => onScreen && motion && !document.hidden && !lost;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      tAcc += dt;
      draw();
      raf = running() ? requestAnimationFrame(loop) : 0;
    };
    const refresh = () => {
      if (running() && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!running() && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (!motion) {
        m.a = m.ta = 0;
        draw();
      }
    };
    const size = () => {
      const d = (dpr = Math.min(window.devicePixelRatio || 1, 1.5));
      W = Math.max(1, Math.round(cv.clientWidth * d));
      H = Math.max(1, Math.round(cv.clientHeight * d));
      VH = Math.max(1, Math.min(H, Math.round(window.innerHeight * d)));
      cv.width = W;
      cv.height = H;
      gl.viewport(0, 0, W, H);
      draw();
    };

    const ro = new ResizeObserver(size);
    ro.observe(cv);
    window.addEventListener("resize", size, { passive: true }); // viewport height changes don't resize the canvas
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      refresh();
    });
    io.observe(cv);
    const onMotion = (e: MediaQueryListEvent) => {
      motion = !e.matches;
      refresh();
    };
    reduceMQ.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", refresh);
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      wrap.style.background = FALLBACK;
      refresh();
    };
    cv.addEventListener("webglcontextlost", onLost);

    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const vh = VH / dpr;
      m.tx = (e.clientX - r.left) / vh;
      m.ty = 1 - (e.clientY - r.top) / vh;
      m.ta = 1;
    };
    const leave = () => {
      m.ta = 0;
    };
    if (fine) {
      host.addEventListener("pointermove", move, { passive: true });
      host.addEventListener("pointerleave", leave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", size);
      io.disconnect();
      reduceMQ.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", refresh);
      cv.removeEventListener("webglcontextlost", onLost);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      gl.deleteBuffer(buf);
      gl.deleteProgram(pr);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      cv.remove();
      delete wrap.dataset.ready;
      wrap.style.background = "";
    };
  }, []);

  return <div ref={ref} className="fx-canvas" aria-hidden="true" />;
}
