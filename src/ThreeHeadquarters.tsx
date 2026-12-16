import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Activity, BookOpen, Building2, CarFront, ChevronDown, DoorOpen, Gamepad2, Layers3, MapPin, Monitor, Plus, Settings2, Terminal, Users } from "lucide-react";

type Props = {
  company: string;
  ownerName: string;
  projectCount: number;
  onCreateProject: () => void;
  onNavigate: (page: string) => void;
};

function material(color: string, roughness = 0.82) {
  return new THREE.MeshStandardMaterial({ color, roughness });
}

function box(parent: THREE.Group, size: [number, number, number], position: [number, number, number], color: string, options: { roughness?: number; emissive?: string; emissiveIntensity?: number } = {}) {
  const mat = material(color, options.roughness);
  if (options.emissive) {
    mat.emissive = new THREE.Color(options.emissive);
    mat.emissiveIntensity = options.emissiveIntensity ?? 0.35;
  }
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addTree(scene: THREE.Scene, x: number, z: number) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 1.25, 7), material("#76513a"));
  trunk.position.y = 0.62;
  tree.add(trunk);
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), material("#26765b"));
  crown.position.y = 1.65;
  crown.scale.set(1, 1.2, 0.95);
  crown.castShadow = true;
  tree.add(crown);
  tree.position.set(x, 0, z);
  scene.add(tree);
}

function makeCar(color: string, z: number, speed: number, cars: THREE.Group[]) {
  const car = new THREE.Group();
  box(car, [1.7, 0.48, 3.1], [0, 0.55, 0], color, { roughness: 0.38 });
  box(car, [1.28, 0.48, 1.45], [0, 1.0, -0.12], "#b8d5d8", { roughness: 0.25 });
  for (const x of [-0.66, 0.66]) for (const zz of [-1.0, 1.0]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.18, 12), material("#18232b"));
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, 0.32, zz);
    car.add(wheel);
  }
  car.position.set(-25, 0, z);
  car.userData.speed = speed;
  cars.push(car);
  return car;
}

function addPerson(parent: THREE.Group, x: number, z: number, shirt: string, owner = false) {
  const person = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.65, 4, 8), material(shirt));
  body.position.y = 1.0;
  person.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), material("#d6a17c"));
  head.position.y = 1.68;
  person.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.255, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), material("#28313a"));
  hair.position.y = 1.77;
  person.add(hair);
  if (owner) {
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.04), material("#20cdb4", 0.4));
    badge.position.set(0.25, 1.15, 0.2);
    person.add(badge);
  }
  person.position.set(x, 0, z);
  person.traverse(child => { if (child instanceof THREE.Mesh) child.castShadow = true; });
  parent.add(person);
}

function buildWorld(scene: THREE.Scene, interior: boolean, cars: THREE.Group[]) {
  const world = new THREE.Group();
  scene.add(world);
  if (!interior) {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), material("#6e9b78"));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    world.add(ground);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(90, 8), material("#303c43"));
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.015, -13);
    world.add(road);
    for (let x = -42; x < 44; x += 7) box(world, [3.2, 0.025, 0.16], [x, 0.04, -13], "#e6dcae");
    box(world, [15, 0.2, 11], [0, 0.1, 2], "#b4aa8c");
    box(world, [11.8, 3.2, 8.5], [0, 1.7, 2], "#e0d4b7");
    box(world, [12.8, 0.28, 9.2], [0, 3.42, 2], "#704348");
    const roof = new THREE.Mesh(new THREE.ConeGeometry(8.7, 3.8, 4), material("#82484b"));
    roof.rotation.y = Math.PI / 4;
    roof.position.set(0, 5.0, 2);
    roof.scale.set(1, 0.75, 0.8);
    roof.castShadow = true;
    world.add(roof);
    for (const x of [-3.8, 3.8]) {
      box(world, [1.65, 1.55, 0.18], [x, 1.95, -2.28], "#75c8d0", { roughness: 0.2, emissive: "#235b69", emissiveIntensity: 0.2 });
      box(world, [1.8, 0.13, 0.24], [x, 1.95, -2.4], "#f3e5c7");
    }
    box(world, [1.55, 2.3, 0.2], [0, 1.25, -2.35], "#654739");
    for (const x of [-11, 11, -16, 16]) addTree(scene, x, x % 2 ? -3 : 8);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 10), material("#c8b995"));
    path.rotation.x = -Math.PI / 2;
    path.position.set(0, 0.025, 8.5);
    world.add(path);
    makeCar("#d35f52", -13, 0.13, cars).position.x = -28;
    makeCar("#e0bd65", -13, 0.09, cars).position.x = -12;
    makeCar("#4b82a5", -13, 0.11, cars).position.x = 8;
    addPerson(world, 5.8, 6.3, "#247f78", true);
  } else {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 15), material("#b6a88e"));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    world.add(floor);
    box(world, [18, 5.8, 0.35], [0, 2.9, -7.5], "#d9d1bd");
    box(world, [0.35, 5.8, 15], [-9, 2.9, 0], "#d9d1bd");
    box(world, [0.35, 5.8, 15], [9, 2.9, 0], "#c5c3b3");
    box(world, [18, 0.3, 0.35], [0, 5.7, -7.5], "#6d4948");
    for (const x of [-5.2, 0, 5.2]) {
      box(world, [3.1, 0.22, 1.65], [x, 1.05, -2.0], "#785d48");
      box(world, [0.13, 1.0, 0.13], [x - 1.3, 0.5, -2.6], "#4e443a");
      box(world, [0.13, 1.0, 0.13], [x + 1.3, 0.5, -2.6], "#4e443a");
      box(world, [1.65, 1.05, 0.12], [x, 1.82, -2.55], "#1c2831");
      box(world, [1.48, 0.86, 0.06], [x, 1.83, -2.46], "#193e50", { roughness: 0.25, emissive: "#147f8b", emissiveIntensity: 0.42 });
      box(world, [0.32, 0.72, 0.32], [x, 0.42, -1.3], "#263944");
    }
    box(world, [3.8, 0.18, 1.8], [0, 1.0, 3.0], "#6c5547");
    box(world, [0.2, 1.0, 0.2], [-1.55, 0.5, 3.65], "#514337");
    box(world, [0.2, 1.0, 0.2], [1.55, 0.5, 3.65], "#514337");
    addPerson(world, 0, 0.4, "#167e78", true);
    box(world, [2.8, 2.0, 0.12], [0, 3.25, -7.25], "#6bbac1", { roughness: 0.25, emissive: "#155e69", emissiveIntensity: 0.25 });
  }
  return world;
}

export default function ThreeHeadquarters({ company, ownerName, projectCount, onCreateProject, onNavigate }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [zone, setZone] = useState<"outside" | "office">("outside");
  const [quality, setQuality] = useState("3D WORLD");
  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(zone === "outside" ? "#91c9e6" : "#172b38");
    scene.fog = new THREE.Fog(zone === "outside" ? "#91c9e6" : "#172b38", 32, 95);
    const camera = new THREE.PerspectiveCamera(48, host.clientWidth / host.clientHeight, 0.1, 180);
    camera.position.set(zone === "outside" ? 18 : 13, zone === "outside" ? 15 : 10, zone === "outside" ? 23 : 16);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);
    const hemi = new THREE.HemisphereLight("#e5f5ff", "#52634b", 2.1);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight("#fff1d5", 3.0);
    sun.position.set(-12, 24, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);
    const cars: THREE.Group[] = [];
    const world = buildWorld(scene, zone === "office", cars);
    const target = new THREE.Vector3(0, zone === "office" ? 1.3 : 1.5, zone === "office" ? -0.5 : 0);
    camera.lookAt(target);
    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let theta = Math.atan2(camera.position.x - target.x, camera.position.z - target.z);
    let phi = Math.acos((camera.position.y - target.y) / camera.position.distanceTo(target));
    let radius = camera.position.distanceTo(target);
    const placeCamera = () => {
      phi = THREE.MathUtils.clamp(phi, 0.22, 1.42);
      radius = THREE.MathUtils.clamp(radius, zone === "office" ? 8 : 12, zone === "office" ? 25 : 48);
      camera.position.set(
        target.x + radius * Math.sin(phi) * Math.sin(theta),
        target.y + radius * Math.cos(phi),
        target.z + radius * Math.sin(phi) * Math.cos(theta)
      );
      camera.lookAt(target);
    };
    const pointerDown = (event: PointerEvent) => {
      dragging = true; previousX = event.clientX; previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      theta -= (event.clientX - previousX) * 0.006;
      phi -= (event.clientY - previousY) * 0.004;
      previousX = event.clientX; previousY = event.clientY; placeCamera();
    };
    const pointerUp = () => { dragging = false; };
    const wheel = (event: WheelEvent) => { event.preventDefault(); radius += event.deltaY * 0.018; placeCamera(); };
    renderer.domElement.addEventListener("pointerdown", pointerDown);
    renderer.domElement.addEventListener("pointermove", pointerMove);
    renderer.domElement.addEventListener("pointerup", pointerUp);
    renderer.domElement.addEventListener("pointercancel", pointerUp);
    renderer.domElement.addEventListener("wheel", wheel, { passive: false });
    const resize = () => {
      if (!host.clientWidth || !host.clientHeight) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    let frame = 0;
    let running = true;
    const animate = () => {
      if (!running) return;
      frame = requestAnimationFrame(animate);
      if (zone === "outside") {
        for (const car of cars) {
          car.position.x += car.userData.speed as number;
          if (car.position.x > 48) car.position.x = -48;
        }
      }
      renderer.render(scene, camera);
    };
    animate();
    setQuality("WEBGL · REAL 3D");
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", pointerDown);
      renderer.domElement.removeEventListener("pointermove", pointerMove);
      renderer.domElement.removeEventListener("pointerup", pointerUp);
      renderer.domElement.removeEventListener("pointercancel", pointerUp);
      renderer.domElement.removeEventListener("wheel", wheel);
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(item => item.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement);
    };
  }, [zone]);

  return <main className="immersive-world">
    <div className="world-canvas" ref={mountRef} aria-label="Explorable 3D headquarters. Drag to rotate and scroll to zoom."/>
    <div className="world-vignette"/>
    <header className="world-hud">
      <div className="world-brand"><span className="world-brand-mark"><Building2 size={19}/></span><div><b>{company}</b><small>OS CREATOR STUDIO · HEADQUARTERS</small></div></div>
      <div className="world-stats"><span><Users size={14}/> 1 OWNER</span><span><Layers3 size={14}/> {projectCount} PROJECTS</span><span><Activity size={14}/> ONLINE</span></div>
      <div className="world-profile"><span className="owner-avatar">{ownerName.slice(0, 1).toUpperCase()}</span><div><b>{ownerName}</b><small>OWNER</small></div><ChevronDown size={14}/></div>
    </header>
    <div className="world-location"><MapPin size={15}/><div><b>{zone === "outside" ? "HOME HEADQUARTERS" : "MAIN OFFICE"}</b><small>{zone === "outside" ? "RESIDENTIAL DISTRICT · ZONE 001" : "INSIDE THE HOUSE · WORK FLOOR"}</small></div></div>
    <div className="world-tools">
      <button className={zone === "outside" ? "world-tool active" : "world-tool"} onClick={() => setZone("outside")}><MapPin size={16}/> Outside</button>
      <button className={zone === "office" ? "world-tool active" : "world-tool"} onClick={() => setZone("office")}><DoorOpen size={16}/> Enter office</button>
      <button className="world-tool" onClick={onCreateProject}><Plus size={16}/> New OS</button>
      <button className="world-tool" onClick={() => onNavigate("projects")}><Monitor size={16}/> Projects</button>
      <button className="world-tool" onClick={() => onNavigate("tutorial")}><BookOpen size={16}/> Tutorial</button>\n      <button className="world-tool" onClick={() => onNavigate("console")}><Terminal size={16}/> Console</button>\n      <button className="world-tool" onClick={() => onNavigate("settings")}><Settings2 size={16}/> Settings</button>
    </div>
    <div className="world-hint"><Gamepad2 size={15}/> DRAG TO ROTATE <span/> SCROLL TO ZOOM <span/> {quality}</div>
    {zone === "office" && <div className="world-zone-label"><Monitor size={16}/> WORKSTATIONS <small>3 DESKS · 1 OWNER ONLINE</small></div>}
    <div className="world-minimap"><div className="minimap-dot"/><span>{zone === "outside" ? "HQ / 001" : "HQ / OFFICE"}</span><CarFront size={15}/></div>
  </main>;
}
