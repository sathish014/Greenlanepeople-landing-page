"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const COL = { green: 0x16a36a, purple: 0x7654d6, teal: 0x20b7b0, white: 0xffffff };
const RAD = 2.4;

function fibSphere(n: number, r: number) {
  const a = new Float32Array(n * 3), g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2, rr = Math.sqrt(1 - y * y), th = g * i;
    a[i * 3] = Math.cos(th) * rr * r;
    a[i * 3 + 1] = y * r;
    a[i * 3 + 2] = Math.sin(th) * rr * r;
  }
  return a;
}
const ll = (lat: number, lon: number, r = RAD) => {
  const p = ((90 - lat) * Math.PI) / 180, t = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
};

// Rough continent outlines as [lon, lat] rings: enough to read as a dotted Earth, small enough to ship inline.
const LAND: number[][][] = [
  [[-168,66],[-156,71],[-140,70],[-120,70],[-95,72],[-80,73],[-65,62],[-56,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,21],[-92,18],[-87,21],[-84,15],[-78,8],[-83,8],[-92,14],[-105,20],[-110,23],[-117,32],[-123,38],[-124,46],[-130,55],[-140,60],[-152,58],[-165,60]],
  [[-55,60],[-44,60],[-20,70],[-18,80],[-35,83],[-60,82],[-70,77],[-58,70]],
  [[-80,9],[-72,12],[-60,10],[-50,0],[-35,-5],[-39,-15],[-48,-26],[-58,-38],[-65,-42],[-68,-52],[-74,-52],[-73,-40],[-71,-25],[-70,-18],[-76,-14],[-81,-5],[-79,2]],
  [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[8,57],[5,62],[14,67],[25,71],[40,68],[45,66],[60,68],[60,55],[50,45],[40,43],[28,41],[26,38],[22,37],[20,40],[14,40],[16,38],[12,44],[8,44],[3,42],[-1,37]],
  [[-6,50],[1,51],[0,53],[-2,57],[-5,58],[-6,56],[-3,54],[-5,52]],
  [[-17,21],[-16,12],[-8,4],[5,4],[9,4],[9,-1],[12,-6],[13,-12],[12,-17],[15,-27],[18,-34],[25,-34],[33,-27],[35,-20],[40,-15],[40,-10],[39,-4],[43,0],[51,11],[43,12],[37,20],[33,31],[20,32],[10,37],[-2,35],[-10,30]],
  [[26,41],[36,36],[35,32],[43,13],[52,16],[59,22],[57,26],[66,25],[72,21],[77,8],[80,13],[80,16],[87,22],[92,22],[98,16],[101,2],[104,1],[104,10],[109,12],[106,20],[110,21],[117,24],[121,31],[122,40],[126,38],[129,35],[130,42],[140,48],[142,54],[135,55],[140,60],[155,60],[163,62],[180,66],[180,70],[160,70],[140,73],[110,77],[100,78],[80,73],[68,70],[60,68],[60,55],[50,45],[40,43]],
  [[130,31],[132,34],[136,35],[140,36],[142,40],[141,45],[144,43],[140,40],[137,37],[131,33]],
  [[95,5],[105,-6],[115,-8],[120,-9],[125,-8],[118,-4],[119,1],[117,7],[110,2],[104,-2]],
  [[131,-1],[141,-3],[150,-10],[141,-9],[135,-4]],
  [[114,-22],[114,-34],[118,-35],[124,-33],[131,-31],[138,-35],[141,-38],[147,-39],[150,-37],[153,-28],[153,-25],[146,-19],[142,-11],[136,-12],[136,-15],[130,-12],[126,-14],[122,-18]],
  [[172,-34],[178,-38],[174,-41],[171,-45],[167,-46],[172,-41]],
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
];
function onLand(lon: number, lat: number) {
  if (lat < -72) return true;
  for (const poly of LAND) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
    }
    if (inside) return true;
  }
  return false;
}
// Split an even dot field into land and sea dots.
function earthDots(n: number, r: number) {
  const all = fibSphere(n, r), land: number[] = [], sea: number[] = [];
  for (let i = 0; i < n; i++) {
    const x = all[i * 3], y = all[i * 3 + 1], z = all[i * 3 + 2];
    const lat = (Math.asin(y / r) * 180) / Math.PI;
    let lon = (Math.atan2(z, -x) * 180) / Math.PI - 180;
    if (lon < -180) lon += 360;
    (onLand(lon, lat) ? land : i % 3 === 0 ? sea : null)?.push(x, y, z);
  }
  return { land: new Float32Array(land), sea: new Float32Array(sea) };
}

// lat, lon, colour, HQ?
const SITES: [number, number, number, boolean][] = [
  [50.72, 4.61, COL.green, true], [59.43, 24.75, COL.teal, true], [12.92, 79.13, COL.purple, true],
  [51.5, -0.12, COL.white, false], [25.2, 55.27, COL.white, false], [1.35, 103.8, COL.white, false],
  [-1.29, 36.82, COL.white, false], [40.71, -74, COL.white, false], [-33.87, 151.2, COL.white, false], [52.52, 13.4, COL.white, false],
];
const ROUTES = [[0, 1], [0, 2], [1, 2], [0, 3], [0, 9], [2, 4], [2, 5], [0, 6], [3, 7], [5, 8], [1, 9]];

function atmosphereTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(128, 128, 70, 128, 128, 128);
  g.addColorStop(0, "rgba(32,183,176,0)");
  g.addColorStop(0.62, "rgba(32,183,176,.35)");
  g.addColorStop(0.8, "rgba(118,84,214,.18)");
  g.addColorStop(1, "rgba(118,84,214,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function GlobeScene({ reduce }: { reduce: boolean }) {
  const G = useRef<THREE.Group>(null);
  const mx = useRef(0);

  useEffect(() => {
    const on = (e: PointerEvent) => (mx.current = e.clientX / window.innerWidth - 0.5);
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, []);

  const dots = useMemo(() => earthDots(9000, RAD), []);
  const atm = useMemo(() => atmosphereTexture(), []);
  const pins = useMemo(() => {
    let r = 0;
    return SITES.map(([la, lo, c, hq]) => ({ p: ll(la, lo), c, hq, ringIdx: hq ? r++ : -1 }));
  }, []);
  const arcs = useMemo(
    () =>
      ROUTES.map(([a, b], i) => {
        const A = ll(SITES[a][0], SITES[a][1]), B = ll(SITES[b][0], SITES[b][1]);
        const mid = A.clone().add(B).multiplyScalar(0.5);
        mid.normalize().multiplyScalar(RAD + A.distanceTo(B) * 0.45);
        const pts = new THREE.QuadraticBezierCurve3(A, mid, B).getPoints(80);
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        geo.setDrawRange(0, 0);
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: [COL.green, COL.teal, COL.purple][i % 3], transparent: true, opacity: 0.9 }));
        return { geo, pts, line, off: i * 0.37 };
      }),
    [],
  );
  const arcDots = useRef<(THREE.Mesh | null)[]>([]);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const baseY = useMemo(() => {
    const f = ll(35, 40).normalize();
    return Math.atan2(-f.x, f.z);
  }, []);

  useFrame(({ clock, camera, size }) => {
    camera.position.z = size.width < 520 ? 12 : 10.2;
    const t = reduce ? 6 : clock.elapsedTime;
    if (G.current) G.current.rotation.y = baseY + Math.sin(t * 0.18) * 0.7 + mx.current * 0.3;
    arcs.forEach((a, i) => {
      const cyc = (t * 0.32 + a.off) % 2.6, n = a.pts.length, dot = arcDots.current[i];
      if (cyc < 1.6) {
        const k = Math.floor(Math.min(cyc, 1) * n);
        a.geo.setDrawRange(0, k);
        if (dot) { dot.position.copy(a.pts[Math.min(k, n - 1)]); dot.visible = cyc < 1; }
      } else {
        const k = Math.floor((cyc - 1.6) * n);
        a.geo.setDrawRange(k, n - k);
        if (dot) dot.visible = false;
      }
    });
    rings.current.forEach((r, i) => {
      if (!r) return;
      const ph = (t * 0.8 + i * 0.3) % 1;
      r.scale.setScalar(1 + ph * 1.6);
      (r.material as THREE.MeshBasicMaterial).opacity = 1 - ph;
    });
  });

  return (
    <>
      <sprite scale={[RAD * 2.7, RAD * 2.7, 1]} position={[0, 0, -0.5]} renderOrder={-1}>
        <spriteMaterial map={atm} transparent depthWrite={false} />
      </sprite>
      <group ref={G} rotation={[0.35, 0, 0.2]}>
        <mesh>
          <sphereGeometry args={[RAD * 0.985, 64, 64]} />
          <meshBasicMaterial color={0x0e2e4f} transparent opacity={0.9} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dots.sea, 3]} />
          </bufferGeometry>
          <pointsMaterial color={0x6fa3c7} size={0.018} transparent opacity={0.35} />
        </points>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dots.land, 3]} />
          </bufferGeometry>
          <pointsMaterial color={0x7fe0bc} size={0.034} transparent opacity={0.95} />
        </points>
        {[-60, -30, 0, 30, 60].map((l) => (
          <mesh key={l} rotation={[Math.PI / 2, 0, 0]} position={[0, RAD * Math.sin((l * Math.PI) / 180), 0]}>
            <torusGeometry args={[RAD * Math.cos((l * Math.PI) / 180) * 1.002, 0.004, 6, 160]} />
            <meshBasicMaterial color={COL.teal} transparent opacity={0.25} />
          </mesh>
        ))}
        {pins.map(({ p, c, hq, ringIdx }, i) => (
          <group key={i}>
            <mesh position={p}>
              <sphereGeometry args={[hq ? 0.07 : 0.045, 16, 16]} />
              <meshBasicMaterial color={c} />
            </mesh>
            {hq && (
              <mesh
                ref={(el: THREE.Mesh | null) => {
                  rings.current[ringIdx] = el;
                  if (el) el.lookAt(0, 0, 0);
                }}
                position={p.clone().multiplyScalar(1.01)}
              >
                <ringGeometry args={[0.1, 0.13, 32]} />
                <meshBasicMaterial color={c} transparent side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        ))}
        {arcs.map((a, i) => (
          <group key={i}>
            <primitive object={a.line} />
            <mesh ref={(el: THREE.Mesh | null) => { arcDots.current[i] = el; }}>
              <sphereGeometry args={[0.035, 10, 10]} />
              <meshBasicMaterial color={0xffffff} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

export default function Globe({ active, reduce, label }: { active: boolean; reduce: boolean; label: string }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 10.2], fov: 36 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      frameloop={active && !reduce ? "always" : "demand"}
      aria-label={label}
      role="img"
    >
      <GlobeScene reduce={reduce} />
    </Canvas>
  );
}
