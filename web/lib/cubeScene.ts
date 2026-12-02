/* Ligula Cube の場面づくり。素材と光の設定はここ1か所だけに置く。
 * 検証ページ（/studio）とトップのヒーローが同じものを使う。
 *
 * 2026-12-03 の検証で分かったこと（制作メモにも記録済み）:
 *  - roughnessMap は roughness に掛け算される。暗いノイズを入れると逆に艶が出る
 *  - RoomEnvironment は明るすぎて #606F8C が白に飛ぶ。色は露出で作る
 *  - 継ぎ目に光を受けない真っ黒の芯を入れないと、CG にも貼り絵にも見える
 *  - 方向光一灯では精密な工業製品に見えない。面光源で稜線に光の筋を作る
 */

import * as THREE from "three";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildPieces, SPACING, CHAMFER, type Finish } from "./cube";

export interface CubeScene {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  cube: THREE.Group;
  /** ピースごとの定位置。動きの層はここを見て押し出す */
  pieces: { id: string; mesh: THREE.Mesh; home: THREE.Vector3; dir: THREE.Vector3 }[];
  /** 0 で組み上がった状態、1 でばらばら。継ぎ目の芯も一緒に縮める */
  setSpread: (t: number) => void;
  /** 指し示されたピースだけ明るくする。null で解除 */
  setHighlight: (id: string | null) => void;
  /** 画素の数を合わせ直して1枚描く。リサイズのたびに呼ぶ */
  resize: () => void;
  render: () => void;
  dispose: () => void;
}

/** 面のゆらぎ。完全に均一な面はプラスチックに見える。
 *  roughnessMap は掛け算なので、ほぼ白のままわずかに散らすだけにする。 */
function grain(px: number, renderer: THREE.WebGLRenderer) {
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

/** WebGL が無ければ null を返す。呼ぶ側は何も描かずに進む（本文は HTML 側にある） */
export function buildCubeScene(canvas: HTMLCanvasElement): CubeScene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.52;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  /* 環境光。これが無いと金属が金属に見えない。HDRI の画像は持っていないので
     Three の室内環境から作る。明るすぎるので光量だけ落とし、映り込みは残す。 */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.6;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

  const rough = grain(512, renderer);

  /* ── 素材。ピースごとに違う存在を象徴する（要件 §11.7） ── */
  const materials: Record<Finish, THREE.Material> = {
    /* スレート・セラミック。艶を出さない。これが全体の色を決める */
    ceramic: new THREE.MeshPhysicalMaterial({
      color: 0x606f8c, roughness: 0.72, metalness: 0.04, roughnessMap: rough,
    }),
    /* ヘアライン加工の金属。つなぎ目を象徴する */
    metal: new THREE.MeshPhysicalMaterial({
      color: 0xa7b2c5, roughness: 0.38, metalness: 0.95, roughnessMap: rough,
    }),
    /* 明るいライトスチール。暗い地のなかで数点だけ光り、濃淡をつくる */
    light: new THREE.MeshPhysicalMaterial({
      color: 0x9aa7bd, roughness: 0.64, metalness: 0.08, roughnessMap: rough,
    }),
  };

  /* ── ピース。形は1つだけ作って共有する ── */
  const geo = new RoundedBoxGeometry(1, 1, 1, 4, CHAMFER);
  const cube = new THREE.Group();
  const pieces: CubeScene["pieces"] = [];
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
    m.name = p.id;
    cube.add(m);
    pieces.push({
      id: p.id,
      mesh: m,
      home: m.position.clone(),
      /* 中央の軸上にあるピースは方向が短いので、押し出す量が足りない。
         正規化せずグリッドそのままを使い、長さの差を散らばりに変える。 */
      dir: new THREE.Vector3(p.grid[0], p.grid[1], p.grid[2]),
    });
  }

  /* 継ぎ目の奥の黒。光を受けない真っ黒を内側に置くと、隙間が黒い線になって
     形がはっきりする。ポストプロセス無しで効く唯一の方法。 */
  const coreSize = 3 * SPACING - 0.3;
  const core = new THREE.Mesh(
    new THREE.BoxGeometry(coreSize, coreSize, coreSize),
    new THREE.MeshBasicMaterial({ color: 0x05070b })
  );
  core.castShadow = true;
  cube.add(core);

  /* 彫刻として見せる角度。正面から撮らない */
  cube.rotation.set(-0.26, 0.68, 0.04);
  scene.add(cube);

  /* ── 光 ── */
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

  /* 面光源。撮影のソフトボックス。面の中にグラデーションが出て、
     面取りした稜線に長い光の筋が走る。 */
  RectAreaLightUniformsLib.init();
  const box = new THREE.RectAreaLight(0xffffff, 5.2, 7.0, 4.4);
  box.position.set(-4.6, 3.6, 4.2);
  box.lookAt(0, 0, 0);
  scene.add(box);

  /* 細い帯。右の稜線だけを拾う */
  const strip = new THREE.RectAreaLight(0xa7b2c5, 6.0, 0.6, 7.0);
  strip.position.set(5.6, 0.4, 1.2);
  strip.lookAt(0, 0, 0);
  scene.add(strip);

  const rim = new THREE.DirectionalLight(0x8ea3c8, 0.7);
  rim.position.set(5.2, -0.4, -2.6);
  scene.add(rim);

  /* 床は置かない。キューブは浮いている（要件 SCENE 01）。
     影はピース同士の落ち影だけ。 */

  camera.position.set(2.3, 1.25, 9.4);
  camera.lookAt(-0.18, -0.1, 0);

  /* ばらす。押し出す距離はピースごとに少しずつ変える。
     全部同じ量だと、ただ拡大したように見えて「組み合わせ」にならない。 */
  const jitter = pieces.map((_, i) => 0.78 + ((i * 37) % 11) / 18);
  const setSpread = (t: number) => {
    /* 端をなめらかに。1 を超える指定もあるので、そこから先は素直に伸ばす
       （smoothstep の式は t>1 で 0 に落ちるため、そのまま使うと組み上がってしまう） */
    const e = t <= 1 ? t * t * (3 - 2 * t) : t;
    pieces.forEach((p, i) => {
      const k = e * jitter[i];
      p.mesh.position.set(
        p.home.x + p.dir.x * k,
        p.home.y + p.dir.y * k,
        p.home.z + p.dir.z * k
      );
    });
    /* 芯はピースの裏に隠れているだけなので、開いたら縮める。
       開いたまま残すと真っ黒な塊が中に見える。 */
    const sc = Math.max(0.001, 1 - e * 1.25);
    core.scale.setScalar(sc);
    core.visible = sc > 0.02;
  };

  /* 指し示し。素材は共有しているので、1個だけ差し替える */
  const litMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xdce2eb, roughness: 0.5, metalness: 0.1, roughnessMap: rough,
    emissive: 0x606f8c, emissiveIntensity: 0.55,
  });
  const baseMaterial = new Map(pieces.map((p) => [p.id, p.mesh.material as THREE.Material]));
  let lit: string | null = null;
  const setHighlight = (id: string | null) => {
    if (id === lit) return;
    if (lit) {
      const prev = pieces.find((p) => p.id === lit);
      if (prev) prev.mesh.material = baseMaterial.get(lit)!;
    }
    lit = id;
    if (id) {
      const next = pieces.find((p) => p.id === id);
      if (next) next.mesh.material = litMaterial;
    }
  };

  const render = () => renderer.render(scene, camera);

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  };

  const dispose = () => {
    geo.dispose();
    core.geometry.dispose();
    (core.material as THREE.Material).dispose();
    rough.dispose();
    Object.values(materials).forEach((m) => m.dispose());
    litMaterial.dispose();
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  return {
    renderer, scene, camera, cube, pieces,
    setSpread, setHighlight, resize, render, dispose,
  };
}
