"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function EmailScene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(240, 200);
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1.2, 0.1, 20);
    camera.position.set(0, 0, 5.5);
    scene.add(new THREE.AmbientLight(0xffffff, 2));
    const light = new THREE.DirectionalLight(0xffc65b, 3);
    light.position.set(-3, 4, 5); scene.add(light);
    const group = new THREE.Group(); scene.add(group);
    const navy = new THREE.MeshStandardMaterial({ color: 0x003049, metalness: 0.45, roughness: 0.3 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xf77f00, metalness: 0.55, roughness: 0.28 });
    // Build the mark itself as geometry, including its inset envelope fold.
    const point = (x: number, y: number): [number, number] => [(x - 50) * 0.028, (50 - y) * 0.028];
    const outline = new THREE.Shape();
    outline.moveTo(...point(11, 36));
    outline.lineTo(...point(35, 12));
    outline.quadraticCurveTo(...point(39, 8), ...point(46, 8));
    outline.lineTo(...point(79, 8));
    outline.quadraticCurveTo(...point(92, 8), ...point(92, 21));
    outline.lineTo(...point(92, 65));
    outline.quadraticCurveTo(...point(92, 71), ...point(87, 76));
    outline.lineTo(...point(72, 91));
    outline.lineTo(...point(20, 91));
    outline.quadraticCurveTo(...point(8, 91), ...point(8, 79));
    outline.lineTo(...point(8, 43));
    outline.quadraticCurveTo(...point(8, 39), ...point(11, 36));
    const fold = new THREE.Path();
    fold.moveTo(...point(17, 37));
    fold.lineTo(...point(78, 37));
    fold.lineTo(...point(55, 59));
    fold.quadraticCurveTo(...point(51, 63), ...point(47, 59));
    fold.closePath();
    outline.holes.push(fold);
    const body = new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth: 0.22, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3 }), navy);
    group.add(body);
    const lower = new THREE.Shape();
    lower.moveTo(...point(9, 80));
    lower.lineTo(...point(92, 20));
    lower.lineTo(...point(92, 65));
    lower.quadraticCurveTo(...point(92, 71), ...point(87, 76));
    lower.lineTo(...point(72, 91));
    lower.lineTo(...point(20, 91));
    lower.quadraticCurveTo(...point(12, 91), ...point(9, 85));
    lower.closePath();
    lower.holes.push(fold.clone());
    const accent = new THREE.Mesh(new THREE.ExtrudeGeometry(lower, { depth: 0.015, bevelEnabled: false }), gold);
    accent.position.z = 0.225;
    group.add(accent);
    group.rotation.set(-0.12, -0.25, 0.04);
    renderer.render(scene, camera);
    return () => { group.traverse((object) => { if (object instanceof THREE.Mesh) object.geometry.dispose(); }); navy.dispose(); gold.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div ref={host} className="developer-email-canvas" />;
}
