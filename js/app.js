
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==========================================
// 1. ДАНІ ПРО СОНЯЧНУ СИСТЕМУ
// ==========================================

const PLANETS = [
  {
    id: 'mercury',
    name: 'Меркурій',
    type: 'КАМ’ЯНИСТА ПЛАНЕТА',
    texture: 'mercury.jpg',
    radius: 0.22,
    distance: 2.15,
    period: 8,
    rotation: 18,
    diameter: '4 879 км',
    fromSun: '57,9 млн км',
    day: '58,6 земних діб',
    year: '88 земних діб',
    temperature: '167 °C (середня)',
    moons: '0',
    atmosphere: 'Дуже розріджена екзосфера',
    description: 'Меркурій — найменша планета Сонячної системи та найближча до Сонця. Його поверхня нагадує Місяць: вона вкрита численними кратерами, утвореними внаслідок давніх зіткнень із космічними тілами. Через майже повну відсутність атмосфери планета не може добре утримувати тепло. Удень поверхня нагрівається приблизно до 430 °C, а вночі охолоджується до -180 °C.',
    facts: 'Попри близькість до Сонця, у затінених полярних кратерах Меркурія може зберігатися водяний лід. Один рік на планеті триває лише 88 земних діб.'
  },
  {
    id: 'venus',
    name: 'Венера',
    type: 'КАМ’ЯНИСТА ПЛАНЕТА',
    texture: 'venus.jpg',
    radius: 0.34,
    distance: 3.25,
    period: 12,
    rotation: 28,
    diameter: '12 104 км',
    fromSun: '108,2 млн км',
    day: '243 земні доби',
    year: '225 земних діб',
    temperature: 'Близько 465 °C',
    moons: '0',
    atmosphere: 'Переважно вуглекислий газ',
    description: 'Венера — друга планета від Сонця. За розміром вона близька до Землі, тому її іноді називають сестрою нашої планети. Проте умови на ній зовсім інші. Надзвичайно щільна атмосфера, що складається переважно з вуглекислого газу, створює потужний парниковий ефект. Поверхня Венери розпечена приблизно до 465 °C. Планету вкривають густі хмари, що містять краплі сірчаної кислоти.',
    facts: 'Венера обертається навколо власної осі у зворотному напрямку порівняно з більшістю планет. Її доба довша за її рік!'
  },
  {
    id: 'earth',
    name: 'Земля',
    type: 'КАМ’ЯНИСТА ПЛАНЕТА',
    texture: 'earth.jpg',
    radius: 0.37,
    distance: 4.55,
    period: 16,
    rotation: 12,
    diameter: '12 742 км',
    fromSun: '149,6 млн км',
    day: '23 год 56 хв',
    year: '365,25 доби',
    temperature: 'Близько 15 °C (середня)',
    moons: '1 — Місяць',
    atmosphere: 'Азот, кисень та інші гази',
    description: 'Земля — наша домівка та єдина відома планета, на якій існує життя. Приблизно 71% поверхні вкрито водою. Атмосфера складається переважно з азоту та кисню й захищає живі організми від шкідливого випромінювання. Магнітне поле допомагає відхиляти заряджені частинки сонячного вітру. На Землі існують океани, гори, пустелі, ліси та різноманітні екосистеми.',
    facts: 'Земля має один природний супутник — Місяць. Саме тут розташований найвідоміший нам світ із рідкою водою на поверхні.'
  },
  {
    id: 'mars',
    name: 'Марс',
    type: 'КАМ’ЯНИСТА ПЛАНЕТА',
    texture: 'mars.jpg',
    radius: 0.29,
    distance: 5.85,
    period: 22,
    rotation: 14,
    diameter: '6 779 км',
    fromSun: '227,9 млн км',
    day: '24 год 37 хв',
    year: '687 земних діб',
    temperature: 'Близько -65 °C (середня)',
    moons: '2 — Фобос і Деймос',
    atmosphere: 'Переважно вуглекислий газ',
    description: 'Марс — четверта планета від Сонця, яку називають Червоною планетою через оксиди заліза в її ґрунті. Це холодний пустельний світ із тонкою атмосферою. На поверхні є глибокі каньйони, кратери, стародавні русла річок і полярні крижані шапки. Найвідоміша особливість Марса — гора Олімп, найбільший відомий вулкан Сонячної системи.',
    facts: 'Марс має два невеликі супутники — Фобос і Деймос. Учені досліджують його, щоб з’ясувати, чи могло там існувати давнє мікробне життя.'
  },
  {
    id: 'jupiter',
    name: 'Юпітер',
    type: 'ГАЗОВИЙ ГІГАНТ',
    texture: 'jupiter.jpg',
    radius: 0.88,
    distance: 8.1,
    period: 34,
    rotation: 8,
    diameter: '139 820 км',
    fromSun: '778,6 млн км',
    day: '9 год 56 хв',
    year: '11,86 земного року',
    temperature: 'Близько -110 °C (на рівні хмар)',
    moons: 'Понад 90 відомих',
    atmosphere: 'Водень і гелій',
    description: 'Юпітер — найбільша планета Сонячної системи. Це газовий гігант, який складається переважно з водню та гелію. Його поверхню неможливо побачити як тверду оболонку: зовнішні шари утворені величезними хмарами. На планеті відбуваються потужні атмосферні бурі. Найвідоміша з них — Велика червона пляма, гігантський вихор, який спостерігають уже кілька століть.',
    facts: 'Юпітер має дуже сильне магнітне поле. Серед його найцікавіших супутників — Європа, під крижаною поверхнею якої може існувати океан.'
  },
  {
    id: 'saturn',
    name: 'Сатурн',
    type: 'ГАЗОВИЙ ГІГАНТ',
    texture: 'saturn.jpg',
    radius: 0.74,
    distance: 10.8,
    period: 46,
    rotation: 9,
    diameter: '116 460 км',
    fromSun: '1,43 млрд км',
    day: '10 год 33 хв',
    year: '29,4 земного року',
    temperature: 'Близько -140 °C',
    moons: 'Понад 140 відомих',
    atmosphere: 'Водень і гелій',
    description: 'Сатурн — шоста планета від Сонця та один із найкрасивіших об’єктів Сонячної системи. Він відомий своєю величезною системою кілець, які складаються з частинок льоду, каміння та космічного пилу. Сатурн є газовим гігантом і не має твердої поверхні. Його атмосфера має характерні смуги хмар і потужні вітри.',
    facts: 'Один із найцікавіших супутників Сатурна — Титан. Він має щільну атмосферу та озера з рідких вуглеводнів. На Енцеладі виявлено крижані викиди, пов’язані з підповерхневим океаном.'
  },
  {
    id: 'uranus',
    name: 'Уран',
    type: 'КРИЖАНИЙ ГІГАНТ',
    texture: 'uranus.jpg',
    radius: 0.57,
    distance: 13.45,
    period: 60,
    rotation: 11,
    diameter: '50 724 км',
    fromSun: '2,87 млрд км',
    day: '17 год 14 хв',
    year: '84 земні роки',
    temperature: 'Близько -195 °C',
    moons: '28 відомих',
    atmosphere: 'Водень, гелій та метан',
    description: 'Уран — сьома планета від Сонця. Це крижаний гігант із блакитно-зеленим відтінком, який створює метан в атмосфері. Його головна особливість — надзвичайний нахил осі обертання, приблизно 98 градусів. Через це планета ніби котиться на боці навколо Сонця. В атмосфері Урана дуже холодно, а також існують тонкі темні кільця.',
    facts: 'Один сезон на Урані може тривати понад 20 земних років. Планета здійснює повний оберт навколо Сонця за 84 роки.'
  },
  {
    id: 'neptune',
    name: 'Нептун',
    type: 'КРИЖАНИЙ ГІГАНТ',
    texture: 'neptune.jpg',
    radius: 0.55,
    distance: 16.1,
    period: 72,
    rotation: 12,
    diameter: '49 244 км',
    fromSun: '4,5 млрд км',
    day: '16 год 6 хв',
    year: '164,8 земного року',
    temperature: 'Близько -200 °C',
    moons: '16 відомих',
    atmosphere: 'Водень, гелій та метан',
    description: 'Нептун — восьма й найвіддаленіша планета Сонячної системи. Це крижаний гігант насиченого синього кольору. Його атмосфера складається переважно з водню, гелію та метану. Незважаючи на величезну відстань від Сонця, на Нептуні відбуваються дуже потужні атмосферні явища: швидкість вітрів може перевищувати 2 000 км/год.',
    facts: 'Найбільший супутник Нептуна — Тритон — рухається навколо планети у зворотному напрямку. Один рік на Нептуні триває майже 165 земних років.'
  }
];

// ==========================================
// 2. СТВОРЕННЯ 3D-СЦЕНИ
// ==========================================

const canvas = document.querySelector('#space');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance'
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030611);
scene.fog = new THREE.FogExp2(0x030611, 0.0014);

const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 240);
camera.position.set(17, 18, 24);

const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.045;

controls.enableZoom = true;
controls.enableRotate = true;
controls.enablePan = true;

controls.minDistance = 1.8;
controls.maxDistance = 55;

controls.maxPolarAngle = Math.PI * 0.49;
controls.target.set(0, 0, 0);

// ==========================================
// 3. ДАНІ ДЛЯ КАМЕРИ
// ==========================================

let selectedId = null;
let selectedScale = 1;

let cameraGoal = camera.position.clone();
let targetGoal = controls.target.clone();

let cameraTransition = false;
let focusFollow = false;

let focusOffset = new THREE.Vector3();

// Коли користувач починає сам керувати камерою,
// автоматичне переміщення повністю вимикається.
controls.addEventListener('start', () => {
  cameraTransition = false;
  focusFollow = false;
});

// ==========================================
// 4. ОСВІТЛЕННЯ
// ==========================================

scene.add(new THREE.AmbientLight(0x8394cb, 0.62));

const sunLight = new THREE.PointLight(
  0xffd49a,
  185,
  95,
  1.25
);

sunLight.position.set(0, 0, 0);
scene.add(sunLight);

// ==========================================
// 5. ЗАВАНТАЖЕННЯ ТЕКСТУР
// ==========================================

const loader = new THREE.TextureLoader();
const textureCache = new Map();

function tex(name, color = true) {
  if (textureCache.has(name)) {
    return textureCache.get(name);
  }

  const texture = loader.load(`textures/${name}`);

  if (color) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }

  texture.anisotropy =
    renderer.capabilities.getMaxAnisotropy();

  textureCache.set(name, texture);

  return texture;
}

// ==========================================
// 6. ЗОРЯНЕ НЕБО
// ==========================================

{
  const count = 4400;

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const palette = [
    '#d9e7ff',
    '#ffffff',
    '#b8c5ff',
    '#ffe4c5'
  ];

  for (let i = 0; i < count; i++) {
    const radius = 62 + Math.random() * 110;

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] =
      radius * Math.sin(phi) * Math.cos(theta);

    positions[i * 3 + 1] =
      radius * Math.cos(phi);

    positions[i * 3 + 2] =
      radius * Math.sin(phi) * Math.sin(theta);

    const color = new THREE.Color(
      palette[Math.floor(Math.random() * palette.length)]
    );

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    'color',
    new THREE.BufferAttribute(colors, 3)
  );

  const material = new THREE.PointsMaterial({
    size: 0.17,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
  });

  scene.add(new THREE.Points(geometry, material));
}

// ==========================================
// 7. СВІТЛІ ТУМАННОСТІ
// ==========================================

function glowMap(inner, outer) {
  const canvas = document.createElement('canvas');

  canvas.width = 256;
  canvas.height = 256;

  const context = canvas.getContext('2d');

  const gradient = context.createRadialGradient(
    128, 128, 3,
    128, 128, 126
  );

  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.3, inner);
  gradient.addColorStop(1, outer);

  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);

  return new THREE.CanvasTexture(canvas);
}

const nebulaTexture = glowMap(
  'rgba(105,92,190,.18)',
  'rgba(22,28,74,0)'
);

for (const [x, y, z, size] of [
  [-22, 9, -35, 48],
  [26, -10, -48, 55],
  [-3, -20, -57, 44]
]) {
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: nebulaTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );

  sprite.position.set(x, y, z);
  sprite.scale.set(size, size * 0.6, 1);

  scene.add(sprite);
}

// ==========================================
// 8. СОНЦЕ
// ==========================================

const sunGroup = new THREE.Group();
scene.add(sunGroup);

const sun = new THREE.Mesh(
  new THREE.SphereGeometry(1.34, 96, 72),
  new THREE.MeshBasicMaterial({
    map: tex('sun.jpg'),
    color: 0xffe6bc
  })
);

sunGroup.add(sun);

const corona = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: glowMap(
      'rgba(255,154,62,.44)',
      'rgba(255,92,24,0)'
    ),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })
);

corona.scale.set(7.5, 7.5, 1);
sunGroup.add(corona);

const coronaSoft = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: glowMap(
      'rgba(255,217,139,.24)',
      'rgba(255,134,42,0)'
    ),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })
);

coronaSoft.scale.set(5, 5, 1);
sunGroup.add(coronaSoft);

// ==========================================
// 9. ОРБІТИ ТА ПЛАНЕТИ
// ==========================================

const orbitalRoot = new THREE.Group();
scene.add(orbitalRoot);

const pivots = new Map();
const groups = new Map();
const meshes = new Map();



function addOrbit(radius, index) {
  const points = [];
  const segments = 1024;

  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;

    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius
      )
    );
  }

  const geometry = new THREE.BufferGeometry()
    .setFromPoints(points);

  const material = new THREE.LineBasicMaterial({
    color: 0x7889b8,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });

  const orbit = new THREE.LineLoop(geometry, material);

  orbitalRoot.add(orbit);
}



function addAtmosphere(parent, radius, color, opacity = 0.13) {
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.07, 64, 48),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );

  parent.add(shell);
}

function addSaturnRings(parent, radius) {
  const ringTexture = tex('saturn-ring.png');

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(
      radius * 1.25,
      radius * 2.35,
      180
    ),
    new THREE.MeshStandardMaterial({
      map: ringTexture,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.98,
      roughness: 1,
      depthWrite: false
    })
  );

  // Правильна орієнтація кілець Сатурна.
  ring.rotation.x = Math.PI / 2 - 0.38;
  ring.rotation.z = 0.16;

  ring.renderOrder = 2;
  parent.add(ring);

  const outer = new THREE.Mesh(
    new THREE.RingGeometry(
      radius * 2.35,
      radius * 2.48,
      140
    ),
    new THREE.MeshBasicMaterial({
      color: 0xbba77e,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );

  outer.rotation.copy(ring.rotation);
  parent.add(outer);
}

PLANETS.forEach((planet, index) => {
  addOrbit(planet.distance, index);

  const pivot = new THREE.Group();
  orbitalRoot.add(pivot);

  const group = new THREE.Group();
  group.position.x = planet.distance;

  pivot.add(group);

  const material = new THREE.MeshStandardMaterial({
    map: tex(planet.texture),
    roughness: planet.id === 'earth' ? 0.78 : 0.92,
    metalness: 0
  });

  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(planet.radius, 80, 64),
    material
  );

  mesh.rotation.z =
    planet.id === 'uranus' ? 1.18 : 0.05;

  group.add(mesh);

  // Хмари Землі.
  if (planet.id === 'earth') {
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(
        planet.radius * 1.012,
        80,
        64
      ),
      new THREE.MeshStandardMaterial({
        map: tex('earth-clouds.png', false),
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        roughness: 1
      })
    );

    group.add(clouds);

    addAtmosphere(group, planet.radius, 0x459cff, 0.1);
  }

  if (planet.id === 'venus') {
    addAtmosphere(group, planet.radius, 0xe9a35a, 0.13);
  }

  if (
    planet.id === 'uranus' ||
    planet.id === 'neptune'
  ) {
    addAtmosphere(group, planet.radius, 0x67c6ff, 0.12);
  }

  if (planet.id === 'saturn') {
    addSaturnRings(group, planet.radius);
  }

  mesh.userData.planetId = planet.id;

  pivots.set(planet.id, pivot);
  groups.set(planet.id, group);
  meshes.set(planet.id, mesh);
});

// ==========================================
// 10. ІНТЕРФЕЙС
// ==========================================

const colors = {
  mercury: '#a19b91',
  venus: '#d8a56b',
  earth: '#428bd6',
  mars: '#c95f3c',
  jupiter: '#d0a780',
  saturn: '#d7bd8c',
  uranus: '#81d0d5',
  neptune: '#416bd5'
};

const ui = {
  list: document.querySelector('#planet-list'),
  dot: document.querySelector('#info-dot'),
  type: document.querySelector('#info-type'),
  name: document.querySelector('#info-name'),
  description: document.querySelector('#info-description'),
  diameter: document.querySelector('#info-diameter'),
  distance: document.querySelector('#info-distance'),
  day: document.querySelector('#info-day'),
  year: document.querySelector('#info-year'),
  scale: document.querySelector('#planet-scale'),
  scaleValue: document.querySelector('#scale-value')
};

// ==========================================
// 11. ВІДОБРАЖЕННЯ ІНФОРМАЦІЇ ПРО ПЛАНЕТУ
// ==========================================

function updateInfo(planet) {
  ui.dot.style.background = colors[planet.id];

  ui.type.textContent = planet.type;
  ui.name.textContent = planet.name;
  ui.description.textContent = planet.description;

  ui.diameter.textContent = planet.diameter;
  ui.distance.textContent = planet.fromSun;
  ui.day.textContent = planet.day;
  ui.year.textContent = planet.year;
}

// ==========================================
// 12. КЕРУВАННЯ КАМЕРОЮ
// ==========================================

// Плавно наблизити камеру до вибраної планети.
function focusPlanet() {
  if (!selectedId) return;

  const group = groups.get(selectedId);

  group.getWorldPosition(targetGoal);

  const planet = PLANETS.find(
    p => p.id === selectedId
  );

  const direction = new THREE.Vector3(
    0.52, 0.38, 1
  ).normalize();

  const distance = Math.max(
    4.5,
    planet.radius * selectedScale * 8
  );

  cameraGoal = targetGoal.clone().add(
    direction.multiplyScalar(distance)
  );

  focusOffset.copy(cameraGoal).sub(targetGoal);

  cameraTransition = true;
  focusFollow = true;

  document.querySelector('#focus-view')
    .classList.add('active');

  document.querySelector('#system-view')
    .classList.remove('active');
}

// Повернути камеру до вигляду всієї системи.
function showWholeSystem() {
  focusFollow = false;

  cameraGoal.set(17, 18, 24);
  targetGoal.set(0, 0, 0);

  cameraTransition = true;

  document.querySelector('#system-view')
    .classList.add('active');

  document.querySelector('#focus-view')
    .classList.remove('active');
}

// ==========================================
// 13. ВИБІР ПЛАНЕТ
// ==========================================

function selectPlanet(id, shouldFocus = true) {
  const planet = PLANETS.find(p => p.id === id);

  if (!planet) return;

  selectedId = id;
  selectedScale = 1;

  ui.scale.value = '1';
  ui.scaleValue.textContent = '1.0×';

  groups.get(id).scale.setScalar(1);

  updateInfo(planet);

  document.querySelectorAll('.planet-button')
    .forEach(button => {
      button.classList.toggle(
        'selected',
        button.dataset.id === id
      );
    });

  if (shouldFocus) {
    focusPlanet();
  }
}

// Створення кнопок планет.
PLANETS.forEach(planet => {
  const button = document.createElement('button');

  button.className = 'planet-button';
  button.dataset.id = planet.id;

  button.innerHTML = `
    <span class="planet-swatch"
      style="
        background: radial-gradient(
          circle at 30% 28%,
          #fff8,
          ${colors[planet.id]} 48%,
          #10182d
        );
        color: ${colors[planet.id]};
      ">
    </span>
    <span>${planet.name}</span>
  `;

  button.addEventListener('click', () => {
    selectPlanet(planet.id, true);
  });

  ui.list.appendChild(button);
});

// ==========================================
// 14. ЗБІЛЬШЕННЯ ПЛАНЕТ
// ==========================================

function setPlanetScale(value) {
  if (!selectedId) return;

  selectedScale = Math.max(
    0.7,
    Math.min(3.5, Number(value))
  );

  groups.get(selectedId).scale.setScalar(
    selectedScale
  );

  ui.scale.value = String(selectedScale);

  ui.scaleValue.textContent =
    selectedScale.toFixed(1) + '×';

  // Якщо камера автоматично фокусується,
  // оновлюємо відстань відповідно до розміру.
  if (focusFollow) {
    focusPlanet();
  }
}

ui.scale.addEventListener('input', event => {
  setPlanetScale(event.target.value);
});

document.querySelector('#scale-up')
  .addEventListener('click', () => {
    setPlanetScale(selectedScale + 0.2);
  });

document.querySelector('#scale-down')
  .addEventListener('click', () => {
    setPlanetScale(selectedScale - 0.2);
  });

document.querySelector('#scale-reset')
  .addEventListener('click', () => {
    setPlanetScale(1);
  });

// ==========================================
// 15. КНОПКИ КАМЕРИ
// ==========================================

document.querySelector('#focus-view')
  .addEventListener('click', () => {
    focusPlanet();
  });

document.querySelector('#system-view')
  .addEventListener('click', () => {
    showWholeSystem();
  });

document.querySelector('#reset-view')
  .addEventListener('click', () => {
    showWholeSystem();
  });

// ==========================================
// 16. ВИБІР ПЛАНЕТИ НАТИСКАННЯМ У 3D
// ==========================================

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let pointerDown = null;

renderer.domElement.addEventListener(
  'pointerdown',
  event => {
    pointerDown = {
      x: event.clientX,
      y: event.clientY
    };
  }
);

renderer.domElement.addEventListener(
  'pointerup',
  event => {
    if (!pointerDown) return;

    const moved = Math.hypot(
      event.clientX - pointerDown.x,
      event.clientY - pointerDown.y
    );

    pointerDown = null;

    // Не вважати рух камери натисканням на планету.
    if (moved > 5) return;

    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x =
      ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
      -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(
      [...meshes.values()],
      false
    );

    if (hits.length > 0) {
      selectPlanet(
        hits[0].object.userData.planetId,
        true
      );
    }
  }
);

// ==========================================
// 17. АДАПТАЦІЯ РОЗМІРУ СЦЕНИ
// ==========================================

function resize() {
  const rect = canvas.getBoundingClientRect();

  const width = Math.max(1, rect.width);
  const height = Math.max(1, rect.height);

  renderer.setSize(width, height, false);

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

new ResizeObserver(resize).observe(canvas);
window.addEventListener('resize', resize);

resize();

// ==========================================
// 18. АНІМАЦІЯ
// ==========================================

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);

  // Обертання Сонця.
  sunGroup.rotation.y += delta * 0.075;

  // Орбітальний рух та обертання планет.
  PLANETS.forEach(planet => {
    pivots.get(planet.id).rotation.y +=
      delta * (Math.PI * 2 / planet.period);

    meshes.get(planet.id).rotation.y +=
      delta * (Math.PI * 2 / planet.rotation);
  });

  // Стеження за вибраною планетою.
  // Вимикається відразу, коли користувач торкається камери.
  if (focusFollow && selectedId) {
    const group = groups.get(selectedId);

    group.getWorldPosition(targetGoal);

    cameraGoal.copy(targetGoal).add(focusOffset);
  }

  // Камера рухається автоматично ТІЛЬКИ під час переходу.
  // Коли користувач починає керувати нею,
  // controls.start вимикає обидва режими.
  if (cameraTransition || focusFollow) {
    camera.position.lerp(cameraGoal, 0.045);
    controls.target.lerp(targetGoal, 0.045);

    if (
      cameraTransition &&
      camera.position.distanceTo(cameraGoal) < 0.015 &&
      controls.target.distanceTo(targetGoal) < 0.015
    ) {
      camera.position.copy(cameraGoal);
      controls.target.copy(targetGoal);

      cameraTransition = false;
    }
  }

  // OrbitControls тепер має повний контроль,
  // коли користувач рухає мишкою або пальцями.
  controls.update();

  renderer.render(scene, camera);
}

animate();

// Початковий вибір.
selectPlanet('earth', false);

// Прибрати заставку завантаження.
document.querySelector('#loading-screen')
  ?.classList.add('hidden');

