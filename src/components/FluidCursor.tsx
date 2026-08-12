"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const SIM_RESOLUTION = 128;
const DYE_RESOLUTION_DESKTOP = 720;
const DYE_RESOLUTION_MOBILE = 420;
const PRESSURE_ITERATIONS = 20;
const CURL_STRENGTH = 22;
const VELOCITY_DISSIPATION = 0.22;
const DENSITY_DISSIPATION = 0.45;
const SPLAT_RADIUS = 0.003;
const SPLAT_FORCE = 5200;
const COLOR_INTENSITY = 1.15;

const PALETTES = {
  dark: [
    [0.85, 1.0, 0.25], // hot lime
    [0.25, 1.0, 0.95], // bright cyan
    [1.0, 0.45, 0.85], // magenta pop
  ],
  light: [
    [0.85, 1.0, 0.25], // hot lime
    [0.25, 1.0, 0.95], // bright cyan
    [1.0, 0.45, 0.85], // magenta pop
  ],
};

const baseVertexShader = `#version 300 es
precision highp float;
in vec2 aPosition;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
uniform vec2 texelSize;
void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const copyShader = `#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uTexture;
out vec4 fragColor;
void main () { fragColor = texture(uTexture, vUv); }`;

const clearShader = `#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uTexture;
uniform float value;
out vec4 fragColor;
void main () { fragColor = value * texture(uTexture, vUv); }`;

const splatShader = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;
out vec4 fragColor;
void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture(uTarget, vUv).xyz;
    fragColor = vec4(base + splat, 1.0);
}`;

const advectionShader = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
out vec4 fragColor;
void main () {
    vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
    vec4 result = texture(uSource, coord);
    float decay = 1.0 + dissipation * dt;
    fragColor = result / decay;
}`;

const divergenceShader = `#version 300 es
precision mediump float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
uniform sampler2D uVelocity;
out vec4 fragColor;
void main () {
    float L = texture(uVelocity, vL).x;
    float R = texture(uVelocity, vR).x;
    float T = texture(uVelocity, vT).y;
    float B = texture(uVelocity, vB).y;
    vec2 C = texture(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }
    float div = 0.5 * (R - L + T - B);
    fragColor = vec4(div, 0.0, 0.0, 1.0);
}`;

const curlShader = `#version 300 es
precision mediump float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
uniform sampler2D uVelocity;
out vec4 fragColor;
void main () {
    float L = texture(uVelocity, vL).y;
    float R = texture(uVelocity, vR).y;
    float T = texture(uVelocity, vT).x;
    float B = texture(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    fragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
}`;

const vorticityShader = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curlStrength;
uniform float dt;
out vec4 fragColor;
void main () {
    float L = texture(uCurl, vL).x;
    float R = texture(uCurl, vR).x;
    float T = texture(uCurl, vT).x;
    float B = texture(uCurl, vB).x;
    float C = texture(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curlStrength * C;
    force.y *= -1.0;
    vec2 vel = texture(uVelocity, vUv).xy;
    fragColor = vec4(vel + force * dt, 0.0, 1.0);
}`;

const pressureShader = `#version 300 es
precision mediump float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
out vec4 fragColor;
void main () {
    float L = texture(uPressure, vL).x;
    float R = texture(uPressure, vR).x;
    float T = texture(uPressure, vT).x;
    float B = texture(uPressure, vB).x;
    float divergence = texture(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    fragColor = vec4(pressure, 0.0, 0.0, 1.0);
}`;

const gradientSubtractShader = `#version 300 es
precision mediump float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
out vec4 fragColor;
void main () {
    float L = texture(uPressure, vL).x;
    float R = texture(uPressure, vR).x;
    float T = texture(uPressure, vT).x;
    float B = texture(uPressure, vB).x;
    vec2 velocity = texture(uVelocity, vUv).xy;
    velocity -= vec2(R - L, T - B);
    fragColor = vec4(velocity, 0.0, 1.0);
}`;

const displayShader = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTexture;
out vec4 fragColor;
void main () {
    vec3 c = texture(uTexture, vUv).rgb * 1.6;
    float alpha = clamp(max(c.r, max(c.g, c.b)) * 2.4, 0.0, 1.0);
    fragColor = vec4(c, alpha);
}`;

type FBO = {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  attach: (id: number) => number;
};

type DoubleFBO = {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: FBO;
  write: FBO;
  swap: () => void;
};

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext, vsSource: string, fsSource: string) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  return program;
}

function getUniforms(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
  }
  return uniforms;
}

export function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
    }) as WebGL2RenderingContext | null;
    if (!gl) return;

    const floatExt = gl.getExtension("EXT_color_buffer_float");
    const linearExt = gl.getExtension("OES_texture_float_linear");
    if (!floatExt) return;
    const filtering = linearExt ? gl.LINEAR : gl.NEAREST;

    gl.clearColor(0, 0, 0, 0);

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
      gl.STATIC_DRAW
    );
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    function blit(target: WebGLFramebuffer | null) {
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, target);
      gl!.drawElements(gl!.TRIANGLES, 6, gl!.UNSIGNED_SHORT, 0);
    }

    const copyProgram = createProgram(gl, baseVertexShader, copyShader);
    const clearProgram = createProgram(gl, baseVertexShader, clearShader);
    const splatProgram = createProgram(gl, baseVertexShader, splatShader);
    const advectionProgram = createProgram(gl, baseVertexShader, advectionShader);
    const divergenceProgram = createProgram(gl, baseVertexShader, divergenceShader);
    const curlProgram = createProgram(gl, baseVertexShader, curlShader);
    const vorticityProgram = createProgram(gl, baseVertexShader, vorticityShader);
    const pressureProgram = createProgram(gl, baseVertexShader, pressureShader);
    const gradientSubtractProgram = createProgram(gl, baseVertexShader, gradientSubtractShader);
    const displayProgram = createProgram(gl, baseVertexShader, displayShader);

    if (
      !copyProgram ||
      !clearProgram ||
      !splatProgram ||
      !advectionProgram ||
      !divergenceProgram ||
      !curlProgram ||
      !vorticityProgram ||
      !pressureProgram ||
      !gradientSubtractProgram ||
      !displayProgram
    ) {
      return;
    }

    const programs = {
      copy: { program: copyProgram, uniforms: getUniforms(gl, copyProgram) },
      clear: { program: clearProgram, uniforms: getUniforms(gl, clearProgram) },
      splat: { program: splatProgram, uniforms: getUniforms(gl, splatProgram) },
      advection: { program: advectionProgram, uniforms: getUniforms(gl, advectionProgram) },
      divergence: { program: divergenceProgram, uniforms: getUniforms(gl, divergenceProgram) },
      curl: { program: curlProgram, uniforms: getUniforms(gl, curlProgram) },
      vorticity: { program: vorticityProgram, uniforms: getUniforms(gl, vorticityProgram) },
      pressure: { program: pressureProgram, uniforms: getUniforms(gl, pressureProgram) },
      gradientSubtract: {
        program: gradientSubtractProgram,
        uniforms: getUniforms(gl, gradientSubtractProgram),
      },
      display: { program: displayProgram, uniforms: getUniforms(gl, displayProgram) },
    };

    function createFBO(w: number, h: number): FBO {
      gl!.activeTexture(gl!.TEXTURE0);
      const texture = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, filtering);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, filtering);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA16F, w, h, 0, gl!.RGBA, gl!.HALF_FLOAT, null);

      const fbo = gl!.createFramebuffer()!;
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
      gl!.viewport(0, 0, w, h);
      gl!.clear(gl!.COLOR_BUFFER_BIT);

      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        attach(id: number) {
          gl!.activeTexture(gl!.TEXTURE0 + id);
          gl!.bindTexture(gl!.TEXTURE_2D, texture);
          return id;
        },
      };
    }

    function createDoubleFBO(w: number, h: number): DoubleFBO {
      let fbo1 = createFBO(w, h);
      let fbo2 = createFBO(w, h);
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1;
        },
        get write() {
          return fbo2;
        },
        swap() {
          const temp = fbo1;
          fbo1 = fbo2;
          fbo2 = temp;
        },
      };
    }

    let velocity: DoubleFBO;
    let dye: DoubleFBO;
    let divergenceFBO: FBO;
    let curlFBO: FBO;
    let pressure: DoubleFBO;

    function getResolution(base: number) {
      const aspect = gl!.drawingBufferWidth / gl!.drawingBufferHeight || 1;
      const min = Math.round(base);
      const max = Math.round(base * Math.max(aspect, 1 / aspect));
      return aspect > 1 ? { width: max, height: min } : { width: min, height: max };
    }

    function initFramebuffers() {
      const simRes = getResolution(SIM_RESOLUTION);
      const isMobile = window.innerWidth < 640;
      const dyeRes = getResolution(isMobile ? DYE_RESOLUTION_MOBILE : DYE_RESOLUTION_DESKTOP);

      velocity = createDoubleFBO(simRes.width, simRes.height);
      dye = createDoubleFBO(dyeRes.width, dyeRes.height);
      divergenceFBO = createFBO(simRes.width, simRes.height);
      curlFBO = createFBO(simRes.width, simRes.height);
      pressure = createDoubleFBO(simRes.width, simRes.height);
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas!.width !== w || canvas!.height !== h) {
        canvas!.width = w;
        canvas!.height = h;
        return true;
      }
      return false;
    }

    resizeCanvas();
    initFramebuffers();

    let lastPointer = { x: 0.5, y: 0.5, active: false };
    const pointer = { x: 0.5, y: 0.5, dx: 0, dy: 0, moved: false, colorIndex: 0 };

    function setPointerFromEvent(clientX: number, clientY: number) {
      const rect = canvas!.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = 1 - (clientY - rect.top) / rect.height;
      if (lastPointer.active) {
        pointer.dx = (x - lastPointer.x) * SPLAT_FORCE;
        pointer.dy = (y - lastPointer.y) * SPLAT_FORCE;
        pointer.moved = Math.abs(pointer.dx) > 0.5 || Math.abs(pointer.dy) > 0.5;
      }
      pointer.x = x;
      pointer.y = y;
      lastPointer = { x, y, active: true };
    }

    function handlePointerMove(e: PointerEvent) {
      setPointerFromEvent(e.clientX, e.clientY);
    }
    function handlePointerLeave() {
      lastPointer.active = false;
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    function getPalette() {
      return themeRef.current === "light" ? PALETTES.light : PALETTES.dark;
    }

    function splat(x: number, y: number, dx: number, dy: number) {
      const palette = getPalette();
      const color = palette[pointer.colorIndex % palette.length];
      pointer.colorIndex++;

      gl!.useProgram(programs.splat.program);
      gl!.uniform1i(programs.splat.uniforms.uTarget, velocity.read.attach(0));
      gl!.uniform1f(programs.splat.uniforms.aspectRatio, canvas!.width / canvas!.height);
      gl!.uniform2f(programs.splat.uniforms.point, x, y);
      gl!.uniform3f(programs.splat.uniforms.color, dx, dy, 0);
      gl!.uniform1f(programs.splat.uniforms.radius, SPLAT_RADIUS);
      blit(velocity.write.fbo);
      velocity.swap();

      gl!.uniform1i(programs.splat.uniforms.uTarget, dye.read.attach(0));
      gl!.uniform3f(
        programs.splat.uniforms.color,
        color[0] * COLOR_INTENSITY,
        color[1] * COLOR_INTENSITY,
        color[2] * COLOR_INTENSITY
      );
      blit(dye.write.fbo);
      dye.swap();
    }

    let animationFrame = 0;
    let lastTime = performance.now();

    function step(dt: number) {
      gl!.disable(gl!.BLEND);
      gl!.viewport(0, 0, velocity.width, velocity.height);

      gl!.useProgram(programs.curl.program);
      gl!.uniform2f(programs.curl.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(programs.curl.uniforms.uVelocity, velocity.read.attach(0));
      blit(curlFBO.fbo);

      gl!.useProgram(programs.vorticity.program);
      gl!.uniform2f(programs.vorticity.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(programs.vorticity.uniforms.uVelocity, velocity.read.attach(0));
      gl!.uniform1i(programs.vorticity.uniforms.uCurl, curlFBO.attach(1));
      gl!.uniform1f(programs.vorticity.uniforms.curlStrength, CURL_STRENGTH);
      gl!.uniform1f(programs.vorticity.uniforms.dt, dt);
      blit(velocity.write.fbo);
      velocity.swap();

      gl!.useProgram(programs.divergence.program);
      gl!.uniform2f(programs.divergence.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(programs.divergence.uniforms.uVelocity, velocity.read.attach(0));
      blit(divergenceFBO.fbo);

      gl!.useProgram(programs.clear.program);
      gl!.uniform1i(programs.clear.uniforms.uTexture, pressure.read.attach(0));
      gl!.uniform1f(programs.clear.uniforms.value, 0.8);
      blit(pressure.write.fbo);
      pressure.swap();

      gl!.useProgram(programs.pressure.program);
      gl!.uniform2f(programs.pressure.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(programs.pressure.uniforms.uDivergence, divergenceFBO.attach(0));
      for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
        gl!.uniform1i(programs.pressure.uniforms.uPressure, pressure.read.attach(1));
        blit(pressure.write.fbo);
        pressure.swap();
      }

      gl!.useProgram(programs.gradientSubtract.program);
      gl!.uniform2f(
        programs.gradientSubtract.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl!.uniform1i(programs.gradientSubtract.uniforms.uPressure, pressure.read.attach(0));
      gl!.uniform1i(programs.gradientSubtract.uniforms.uVelocity, velocity.read.attach(1));
      blit(velocity.write.fbo);
      velocity.swap();

      gl!.useProgram(programs.advection.program);
      gl!.uniform2f(programs.advection.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(programs.advection.uniforms.uVelocity, velocity.read.attach(0));
      gl!.uniform1i(programs.advection.uniforms.uSource, velocity.read.attach(0));
      gl!.uniform1f(programs.advection.uniforms.dt, dt);
      gl!.uniform1f(programs.advection.uniforms.dissipation, VELOCITY_DISSIPATION);
      blit(velocity.write.fbo);
      velocity.swap();

      gl!.viewport(0, 0, dye.width, dye.height);
      gl!.uniform1i(programs.advection.uniforms.uVelocity, velocity.read.attach(0));
      gl!.uniform1i(programs.advection.uniforms.uSource, dye.read.attach(1));
      gl!.uniform1f(programs.advection.uniforms.dissipation, DENSITY_DISSIPATION);
      blit(dye.write.fbo);
      dye.swap();
    }

    function render() {
      gl!.viewport(0, 0, gl!.drawingBufferWidth, gl!.drawingBufferHeight);
      gl!.enable(gl!.BLEND);
      gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
      gl!.useProgram(programs.display.program);
      gl!.uniform1i(programs.display.uniforms.uTexture, dye.read.attach(0));
      blit(null);
    }

    let hidden = false;
    function handleVisibility() {
      hidden = document.hidden;
    }
    document.addEventListener("visibilitychange", handleVisibility);

    function loop() {
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;

      if (!hidden) {
        if (pointer.moved) {
          splat(pointer.x, pointer.y, pointer.dx, pointer.dy);
          pointer.moved = false;
        }
        step(dt);
        render();
      }
      animationFrame = requestAnimationFrame(loop);
    }

    let resizeTimeout: ReturnType<typeof setTimeout>;
    function handleResize() {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (resizeCanvas()) initFramebuffers();
      }, 200);
    }
    window.addEventListener("resize", handleResize);

    animationFrame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(resizeTimeout);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
      style={{ mixBlendMode: resolvedTheme === "light" ? "multiply" : "screen" }}
    />
  );
}
