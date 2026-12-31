"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

interface PointerCoords {
  x: number;
  y: number;
}

function LightFoundryShaderPlane({
  pointerRef,
}: {
  pointerRef: React.RefObject<PointerCoords>;
}) {
  const { size, gl, invalidate } = useThree();
  const smoothPointer = useRef(new THREE.Vector2(0.62, 0.42));

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uResolution: { value: new THREE.Vector2(1, 1) },
          uPointer: { value: new THREE.Vector2(0.62, 0.42) },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform vec2 uResolution;
          uniform vec2 uPointer;
          varying vec2 vUv;

          // Smooth architectural noise for light-mode mineral frosted caustics
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }

          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
            for (int i = 0; i < 4; i++) {
              v += a * noise(p);
              p = rot * p * 2.02;
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
            vec2 p = (vUv - 0.5) * aspect;
            vec2 m = (uPointer - 0.5) * aspect;

            float t = uTime * 0.22;
            vec2 warp = vec2(
              fbm(p * 2.1 + vec2(t, -t * 0.6)),
              fbm(p * 2.1 + vec2(-t * 0.5, t * 0.8) + 3.7)
            );

            float field = fbm(p * 2.6 + warp * 0.95 - m * 0.32);
            float ridge = 1.0 - abs(field * 2.0 - 1.0);
            ridge = pow(clamp(ridge, 0.0, 1.0), 2.4);

            // Pointer-driven soft liquid-glass refraction halo
            float dist = length(p - m * 0.55);
            float halo = exp(-dist * 2.8) * (0.65 + 0.35 * sin(dist * 9.0 - uTime * 1.1));

            // Mineral light palette: paper #F7F7F5, silver mist #E8ECF4, forged cobalt tint
            vec3 paper = vec3(0.968, 0.968, 0.961);
            vec3 mist = vec3(0.905, 0.922, 0.958);
            vec3 cobaltTint = vec3(0.68, 0.77, 0.99);
            vec3 porcelainHighlight = vec3(1.0, 1.0, 1.0);

            vec3 col = mix(paper, mist, smoothstep(0.28, 0.78, field) * 0.85);
            col = mix(col, cobaltTint, ridge * 0.22 + halo * 0.20);
            col = mix(col, porcelainHighlight, pow(ridge, 2.0) * 0.35);

            // Ultra-subtle architectural blueprint hairlines emerging near pointer
            vec2 gridUv = fract((p + 0.5) * 6.0);
            float gx = smoothstep(0.015, 0.0, min(gridUv.x, 1.0 - gridUv.x));
            float gy = smoothstep(0.015, 0.0, min(gridUv.y, 1.0 - gridUv.y));
            float gridLine = max(gx, gy) * (0.04 + halo * 0.08);
            col = mix(col, vec3(0.11, 0.30, 1.0), gridLine);

            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
        depthWrite: false,
        depthTest: false,
      }),
    []
  );

  useEffect(() => {
    const dpr = gl.getPixelRatio();
    material.uniforms.uResolution.value.set(size.width * dpr, size.height * dpr);
    invalidate();
  }, [size.width, size.height, gl, material, invalidate]);

  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    material.uniforms.uTime.value += dt;
    const target = pointerRef.current;
    smoothPointer.current.x = THREE.MathUtils.damp(smoothPointer.current.x, target.x, 4.5, dt);
    smoothPointer.current.y = THREE.MathUtils.damp(smoothPointer.current.y, target.y, 4.5, dt);
    material.uniforms.uPointer.value.copy(smoothPointer.current);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export default function WebGLHeroCanvas({
  heroRef,
  pointerRef,
  inView,
  reduced,
}: {
  heroRef: React.RefObject<HTMLElement | null>;
  pointerRef: React.RefObject<PointerCoords>;
  inView: boolean;
  reduced: boolean;
}) {
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [dpr, setDpr] = useState<[number, number] | number>([1, 1.5]);

  useEffect(() => {
    if (!canvasEl) return;
    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => setContextLost(false);
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);
    return () => {
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [canvasEl]);

  if (contextLost) return null;

  return (
    <Canvas
      flat
      dpr={dpr}
      eventSource={heroRef as React.RefObject<HTMLElement>}
      frameloop={inView && !reduced ? "always" : "demand"}
      gl={{ antialias: false, alpha: true, powerPreference: "default" }}
      onCreated={({ gl }) => setCanvasEl(gl.domElement)}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr([1, 1.5])}
      />
      <LightFoundryShaderPlane pointerRef={pointerRef} />
    </Canvas>
  );
}
