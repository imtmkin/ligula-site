"use client";

/* 素材スタディ。文字もレイアウトも無い。
   キューブというモノが、光の中で美しいかどうかだけを見る。 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildPieces, SPACING, CHAMFER, type Finish } from "@/lib/cube";

export default function CubeStudy() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    } catch {
      return;                       /* WebGL が無ければ何も描かない */
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.52;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x171d29);

    /* 環境光。これが無いと金属が金属に見えない。
       HDRI の画像は持っていないので、Three の室内環境から作る。 */
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    const env = pmrem.fromScene(envScene, 0.04).texture;
    scene.environment = env;
    /* 室内環境は明るすぎる。そのまま使うと白く飛んでコーポレートカラーが消える。
       映り込みだけ残して、光量は落とす。 */
    scene.environmentIntensity = 0.60;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

    /* 面のゆらぎ。完全に均一な面はプラスチックに見える。
       roughnessMap は roughness に「掛かる」ので、暗い値を入れると逆に艶が出る。
       ほぼ白のまま、わずかに散らすだけにする。 */
    function grain(px: number) {
      const cv = document.createElement("canvas");
      cv.width = cv.height = px;
      const g = cv.getContext("2d")!;
      const img = g.createImageData(px, px);
      for (let i = 0; i < px * px; i++) {
        const v = 228 + Math.random() * 27;
        img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
        img.data[i * 4 + 3] = 255;
      }
      g.putImageData(img, 0, 0);
      const t = new THREE.CanvasTexture(cv);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(2, 2);
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return t;
    }
    const rough = grain(512);

    /* ── 素材（要件 §11.7） ───────────────── */
    const materials: Record<Finish, THREE.Material> = {
      /* スレート・セラミック。艶を出さない。これが全体の色を決める */
      ceramic: new THREE.MeshPhysicalMaterial({
        color: 0x606f8c, roughness: 0.72, metalness: 0.04, roughnessMap: rough,
      }),
      /* ヘアライン加工の金属。つなぎ目を象徴する */
      metal: new THREE.MeshPhysicalMaterial({
        color: 0xa7b2c5, roughness: 0.38, metalness: 0.95, roughnessMap: rough,
      }),
      /* 明るいライトスチール。暗い地のなかで数点だけ光り、差し色になる */
      light: new THREE.MeshPhysicalMaterial({
        color: 0x9aa7bd, roughness: 0.64, metalness: 0.08, roughnessMap: rough,
      }),
    };

    /* ── ピース ──────────────────────────
       形は1つだけ作って共有する。27個ぶん別々に作らない。 */
    const geo = new RoundedBoxGeometry(1, 1, 1, 4, CHAMFER);
    const cube = new THREE.Group();
    for (const p of buildPieces()) {
      const m = new THREE.Mesh(geo, materials[p.finish]);
      const dir = new THREE.Vector3(p.grid[0], p.grid[1], p.grid[2]).normalize();
      m.position.set(
        p.grid[0] * SPACING + dir.x * p.out,
        p.grid[1] * SPACING + dir.y * p.out,
        p.grid[2] * SPACING + dir.z * p.out
      );
      m.castShadow = true;
      m.receiveShadow = true;
      cube.add(m);
    }
    /* 彫刻として見せる角度。正面から撮らない */
    cube.rotation.set(-0.26, 0.68, 0.04);
    scene.add(cube);

    /* ── 光 ─────────────────────────────
       環境光が地のトーンを作り、方向性のある一灯が稜線を立てる。 */
    const key = new THREE.DirectionalLight(0xffffff, 0.75);
    key.position.set(-6.4, 5.0, 1.8);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 24;
    const s = 4.5;
    key.shadow.camera.left = -s; key.shadow.camera.right = s;
    key.shadow.camera.top = s;   key.shadow.camera.bottom = -s;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.02;
    key.shadow.radius = 3;
    scene.add(key);

    /* 面光源。撮影のソフトボックスにあたる。方向光と違い、面の中に
       グラデーションが出て、面取りした稜線に長い光の筋が走る。
       精密な工業製品に見えるかどうかは、ほぼこれで決まる。 */
    RectAreaLightUniformsLib.init();
    const box = new THREE.RectAreaLight(0xffffff, 5.2, 7.0, 4.4);
    box.position.set(-4.6, 3.6, 4.2);
    box.lookAt(0, 0, 0);
    scene.add(box);

    /* 細い帯の光源。右の稜線だけを拾う */
    const strip = new THREE.RectAreaLight(0xa7b2c5, 6.0, 0.6, 7.0);
    strip.position.set(5.6, 0.4, 1.2);
    strip.lookAt(0, 0, 0);
    scene.add(strip);

    /* 輪郭を拾う逆光。暗い地でもピースの形が分かるように */
    const rim = new THREE.DirectionalLight(0x8ea3c8, 0.70);
    rim.position.set(5.2, -0.4, -2.6);
    scene.add(rim);

    /* 隙間の奥に黒い芯を入れる。これが無いと隙間から背景が透けて、
       貼り絵のように見える。本物のキューブも内部は黒い。 */
    const coreSize = 3 * SPACING - 0.30;
    const core = new THREE.Mesh(
      new THREE.BoxGeometry(coreSize, coreSize, coreSize),
      new THREE.MeshBasicMaterial({ color: 0x05070b })
    );
    core.castShadow = true;
    core.receiveShadow = true;
    cube.add(core);

    /* 床は置かない。キューブは浮いている（要件 SCENE 01）。
       影はピース同士の落ち影だけ。これが 27個の構造を立体として見せる。 */

    camera.position.set(2.30, 1.25, 9.40);
    camera.lookAt(-0.18, -0.10, 0);

    function resize() {
      const w = canvas!.clientWidth, h = canvas!.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
    resize();
    addEventListener("resize", resize, { passive: true });

    return () => {
      removeEventListener("resize", resize);
      geo.dispose();
      core.geometry.dispose();
      (core.material as THREE.Material).dispose();
      rough.dispose();
      Object.values(materials).forEach((m) => m.dispose());
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} style={{ width: "100vw", height: "100dvh", display: "block" }} />;
}
