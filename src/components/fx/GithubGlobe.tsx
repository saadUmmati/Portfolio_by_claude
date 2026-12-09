"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import ThreeGlobe from "three-globe";
import { feature } from "topojson-client";
import countriesTopo from "world-atlas/countries-110m.json";
import { useIsDark } from "@/lib/useIsDark";

// home: Wah Cantt. The arcs are decorative (remote work reaches anywhere), they are not client locations.
const HOME = { lat: 33.77, lng: 72.75 };
const HUBS = [
  { lat: 25.2, lng: 55.27 }, { lat: 51.5, lng: -0.12 }, { lat: 40.7, lng: -74 }, { lat: 1.35, lng: 103.8 },
  { lat: 43.65, lng: -79.38 }, { lat: -33.87, lng: 151.2 }, { lat: 24.7, lng: 46.7 }, { lat: 52.52, lng: 13.4 },
  { lat: 48.85, lng: 2.35 }, { lat: 41.0, lng: 28.97 }, { lat: 35.68, lng: 139.69 }, { lat: 37.56, lng: 126.97 },
  { lat: -23.55, lng: -46.63 }, { lat: -26.2, lng: 28.04 }, { lat: -1.29, lng: 36.82 }, { lat: 30.04, lng: 31.24 },
  { lat: 19.07, lng: 72.88 }, { lat: 3.14, lng: 101.69 }, { lat: 37.77, lng: -122.42 }, { lat: 19.43, lng: -99.13 },
  { lat: 52.37, lng: 4.9 },
];
const arcs = HUBS.map((h) => ({ startLat: HOME.lat, startLng: HOME.lng, endLat: h.lat, endLng: h.lng }));
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const topo = countriesTopo as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const countries = (feature(topo, topo.objects.countries) as any).features as { properties: { name: string } }[];

function GlobeMesh({ dark, small }: { dark: boolean; small: boolean }) {
  const group = useRef<THREE.Group>(null);
  const globe = useMemo(() => {
    const g = new ThreeGlobe({ animateIn: false, waitForGlobeReady: true });
    g.showAtmosphere(false)
      .showGraticules(false)
      .globeMaterial(new THREE.MeshBasicMaterial({ color: dark ? "#000000" : "#e2e8f0" }))
      .hexPolygonsData(countries)
      .hexPolygonResolution(small ? 2 : 3)
      .hexPolygonMargin(0.62)
      .hexPolygonColor((d: object) =>
        (d as { properties: { name: string } }).properties.name === "Pakistan"
          ? "#8b5cf6"
          : dark ? "rgba(226,232,240,0.6)" : "rgba(0,0,0,0.55)"
      )
      .arcsData(arcs)
      .arcColor(() => "#8b5cf6")
      .arcAltitude(0.22)
      .arcStroke(0.45)
      .arcDashLength(0.45)
      .arcDashGap(2)
      .arcDashAnimateTime(2800)
      .arcDashInitialGap(() => Math.random())
      .pointsData([HOME])
      .pointColor(() => "#8b5cf6")
      .pointAltitude(0.015)
      .pointRadius(1.1);
    return g;
  }, [dark, small]);

  useEffect(() => () => { globe.clear?.(); }, [globe]);
  useFrame((_, d) => {
    if (group.current) group.current.rotation.y += d * 0.12;
  });
  return (
    <group ref={group} rotation={[0.35, -1.25, 0]}>
      <primitive object={globe} />
    </group>
  );
}

export default function GithubGlobe() {
  const dark = useIsDark();
  const small = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas camera={{ position: [0, 0, 290], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={2.2} />
      <GlobeMesh dark={dark} small={small} />
    </Canvas>
  );
}
