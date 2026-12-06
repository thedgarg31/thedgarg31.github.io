"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Wireframe robot arm that reaches for a moving target, with the target's
 * coordinate frame drawn at the end effector. It is a schematic of the EIU
 * grasping pipeline (perceive a 3D point, solve for the arm pose), not a
 * model of the real Kassow arm.
 *
 * - Loaded lazily by <ArmHero />; never rendered on the server.
 * - Pauses when off screen or the tab is hidden.
 * - With reduced motion it draws a single still frame.
 */
export default function ArmScene({ reducedMotion }: { reducedMotion: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(4.2, 3.2, 5.2);
    camera.lookAt(0, 1.3, 0);

    const css = () => getComputedStyle(document.documentElement);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    const dimMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 });
    const accentMat = new THREE.LineBasicMaterial({ color: 0x5b9dff });
    const pointMat = new THREE.PointsMaterial({ color: 0x5b9dff, size: 0.035, transparent: true, opacity: 0.7 });
    const applyTheme = () => {
      const s = css();
      lineMat.color.set(s.getPropertyValue("--fg").trim() || "#e8eaed");
      dimMat.color.set(s.getPropertyValue("--fg-muted").trim() || "#9aa3ad");
      const accent = s.getPropertyValue("--accent").trim() || "#5b9dff";
      accentMat.color.set(accent);
      pointMat.color.set(accent);
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const wire = (geo: THREE.BufferGeometry, mat: THREE.LineBasicMaterial) =>
      new THREE.LineSegments(new THREE.EdgesGeometry(geo), mat);

    // Floor grid
    const grid = new THREE.GridHelper(8, 16, 0xffffff, 0xffffff);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.12;
    scene.add(grid);

    // Arm: base yaw -> shoulder pitch -> elbow pitch -> wrist
    const L1 = 1.7;
    const L2 = 1.5;
    const L3 = 0.55;
    const base = new THREE.Group();
    scene.add(base);
    base.add(wire(new THREE.CylinderGeometry(0.55, 0.65, 0.3, 14), lineMat));

    const yaw = new THREE.Group();
    yaw.position.y = 0.3;
    base.add(yaw);
    const column = wire(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 10), lineMat);
    column.position.y = 0.25;
    yaw.add(column);

    const shoulder = new THREE.Group();
    shoulder.position.y = 0.5;
    yaw.add(shoulder);
    shoulder.add(wire(new THREE.SphereGeometry(0.2, 8, 6), accentMat));
    const upper = wire(new THREE.BoxGeometry(L1, 0.2, 0.2), lineMat);
    upper.position.x = L1 / 2;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.x = L1;
    shoulder.add(elbow);
    elbow.add(wire(new THREE.SphereGeometry(0.17, 8, 6), accentMat));
    const fore = wire(new THREE.BoxGeometry(L2, 0.16, 0.16), lineMat);
    fore.position.x = L2 / 2;
    elbow.add(fore);

    const wrist = new THREE.Group();
    wrist.position.x = L2;
    elbow.add(wrist);
    wrist.add(wire(new THREE.SphereGeometry(0.13, 8, 6), accentMat));
    const hand = wire(new THREE.BoxGeometry(L3, 0.12, 0.12), lineMat);
    hand.position.x = L3 / 2;
    wrist.add(hand);
    // Two gripper fingers
    for (const z of [-0.1, 0.1]) {
      const f = wire(new THREE.BoxGeometry(0.22, 0.04, 0.04), lineMat);
      f.position.set(L3 + 0.11, 0, z);
      wrist.add(f);
    }
    const tip = new THREE.Object3D();
    tip.position.x = L3 + 0.2;
    wrist.add(tip);

    // Target: a small cube, its axes, and a sparse "depth" point cloud around it
    const target = new THREE.Group();
    scene.add(target);
    target.add(wire(new THREE.BoxGeometry(0.28, 0.28, 0.28), accentMat));
    const axes: [number, number, number, number][] = [
      [0.5, 0, 0, 0xff6b6b],
      [0, 0.5, 0, 0x4ade80],
      [0, 0, 0.5, 0x5b9dff],
    ];
    for (const [x, y, z, c] of axes) {
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z)]);
      target.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: c })));
    }
    const N = 160;
    const pts = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 0.35 + Math.random() * 0.45;
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      pts[i * 3] = r * Math.sin(b) * Math.cos(a);
      pts[i * 3 + 1] = r * Math.cos(b);
      pts[i * 3 + 2] = r * Math.sin(b) * Math.sin(a);
    }
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    target.add(new THREE.Points(cloudGeo, pointMat));

    // Ground shadow ring under the target
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.25, 0.27, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x5b9dff, transparent: true, opacity: 0.5, side: THREE.DoubleSide }),
    );
    scene.add(ring);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    if (!reducedMotion) window.addEventListener("pointermove", onMove, { passive: true });

    const pose = (t: number) => {
      // Target wanders in a reachable region in front of the arm.
      const tx = 2.1 + Math.cos(t * 0.5) * 0.7;
      const tz = Math.sin(t * 0.7) * 1.4;
      const ty = 0.55 + (Math.sin(t * 0.9) + 1) * 0.45;
      target.position.set(tx, ty, tz);
      target.rotation.y = t * 0.4;
      ring.position.set(tx, 0.01, tz);

      // Base yaw toward the target, then planar 2-link solution to the wrist point.
      const yawAngle = Math.atan2(-tz, tx);
      yaw.rotation.y = yawAngle;
      const reach = Math.hypot(tx, tz) - L3 * 0.6;
      const h = ty - 0.8;
      const d = Math.min(Math.hypot(reach, h), L1 + L2 - 0.01);
      const cosElbow = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      const elbowAngle = -Math.acos(Math.max(-1, Math.min(1, cosElbow)));
      const shoulderAngle = Math.atan2(h, reach) - Math.atan2(L2 * Math.sin(elbowAngle), L1 + L2 * Math.cos(elbowAngle));
      shoulder.rotation.z = shoulderAngle;
      elbow.rotation.z = elbowAngle;
      wrist.rotation.z = -(shoulderAngle + elbowAngle) - 0.35;
    };

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0;
    let visible = true;
    const clock = new THREE.Clock();
    const frame = () => {
      raf = 0;
      const t = clock.getElapsedTime();
      pose(t + 1.2);
      scene.rotation.y += (pointer.x * 0.35 - scene.rotation.y) * 0.04;
      camera.position.y += (3.2 - pointer.y * 0.8 - camera.position.y) * 0.04;
      camera.lookAt(0, 1.3, 0);
      renderer.render(scene, camera);
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf && !reducedMotion) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(mount);
    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVis);

    if (reducedMotion) {
      pose(1.2);
      renderer.render(scene, camera);
    } else {
      start();
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
      });
      lineMat.dispose();
      dimMat.dispose();
      accentMat.dispose();
      pointMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion]);

  return <div ref={mountRef} className="absolute inset-0 [&>canvas]:size-full" />;
}
