// Scene script for Module 3 — "Playgrounds, Not Factories" (Anti-Child Labour).
// Kept entirely symbolic for an 8-12 audience: a low-poly figure walks away
// from a grey factory toward a bright school/playground. No depiction of
// actual labour or distress — just a simple, hopeful visual story.
//
// A scene script only exports { duration, captions, init, animate } —
// ModuleAnimation.jsx handles the camera, renderer and render loop.

// const DURATION = 50; // seconds, under 1 minute

// const captions = [
//   { start: 0, end: 5, text: "This is Maya. Today she should be going to school." },
//   { start: 5, end: 13, text: "Every child has the right to learn, play and grow — not work." },
//   { start: 13, end: 29, text: "Let's help Maya find her way to school!" },
//   { start: 29, end: 42, text: "Yay! Maya made it. Now she can play, learn, and make friends." },
//   { start: 42, end: 50, text: "Playgrounds, not factories — that's every child's right." },
// ];

// function createFigure(THREE, color) {
//   const group = new THREE.Group();
//   const bodyMat = new THREE.MeshStandardMaterial({ color });
//   const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd9a8 });

//   const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.6, 4, 8), bodyMat);
//   body.position.y = 0.75;

//   const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), skinMat);
//   head.position.y = 1.5;

//   group.add(body, head);
//   return group;
// }

// function init(THREE, { scene }) {
//   scene.background = new THREE.Color(0xdfeee7);
//   scene.fog = new THREE.Fog(0xdfeee7, 10, 24);

//   // Ground
//   const ground = new THREE.Mesh(
//     new THREE.PlaneGeometry(40, 20),
//     new THREE.MeshStandardMaterial({ color: 0x9a9a9a })
//   );
//   ground.rotation.x = -Math.PI / 2;
//   scene.add(ground);

//   // Factory (left) — plain grey shapes only, nothing depicting people inside
//   const factory = new THREE.Group();
//   const factoryBody = new THREE.Mesh(
//     new THREE.BoxGeometry(3, 2.2, 2.5),
//     new THREE.MeshStandardMaterial({ color: 0x5b6670 })
//   );
//   factoryBody.position.y = 1.1;
//   const chimney = new THREE.Mesh(
//     new THREE.CylinderGeometry(0.25, 0.3, 2, 8),
//     new THREE.MeshStandardMaterial({ color: 0x45505a })
//   );
//   chimney.position.set(1, 3, 0);
//   factory.add(factoryBody, chimney);
//   factory.position.set(-7, 0, -1);
//   scene.add(factory);

//   // Drifting smoke puffs
//   const smokePuffs = [];
//   for (let i = 0; i < 4; i += 1) {
//     const puff = new THREE.Mesh(
//       new THREE.SphereGeometry(0.3, 8, 8),
//       new THREE.MeshStandardMaterial({ color: 0xaaaaaa, transparent: true, opacity: 0.5 })
//     );
//     puff.position.set(-6, 4 + i * 0.5, -1);
//     scene.add(puff);
//     smokePuffs.push(puff);
//   }

//   // School / playground (right), starts invisible and pops in once reached
//   const school = new THREE.Group();
//   const schoolBody = new THREE.Mesh(
//     new THREE.BoxGeometry(3, 2, 2.5),
//     new THREE.MeshStandardMaterial({ color: 0xffb703 })
//   );
//   schoolBody.position.y = 1;
//   const roof = new THREE.Mesh(
//     new THREE.ConeGeometry(2.3, 1.2, 4),
//     new THREE.MeshStandardMaterial({ color: 0xe85d04 })
//   );
//   roof.rotation.y = Math.PI / 4;
//   roof.position.y = 2.6;
//   school.add(schoolBody, roof);
//   school.position.set(7, 0, -1);
//   school.scale.setScalar(0.001);
//   scene.add(school);

//   const slide = new THREE.Mesh(
//     new THREE.BoxGeometry(0.3, 1.6, 1.2),
//     new THREE.MeshStandardMaterial({ color: 0x219ebc })
//   );
//   slide.position.set(9.3, 0.1, 0.5);
//   slide.rotation.z = Math.PI / 5;
//   slide.scale.setScalar(0.001);
//   scene.add(slide);

//   // Sun
//   const sun = new THREE.Mesh(
//     new THREE.SphereGeometry(0.8, 16, 16),
//     new THREE.MeshStandardMaterial({
//       color: 0xffd166,
//       emissive: 0xffbf00,
//       emissiveIntensity: 0.6,
//     })
//   );
//   sun.position.set(5, 8, -6);
//   scene.add(sun);

//   // Book icon that appears above Maya to represent the right to learn
//   const book = new THREE.Mesh(
//     new THREE.BoxGeometry(0.6, 0.1, 0.45),
//     new THREE.MeshStandardMaterial({
//       color: 0xffd60a,
//       emissive: 0xffaa00,
//       emissiveIntensity: 0.3,
//     })
//   );
//   book.position.set(-7, 2.4, 0);
//   book.visible = false;
//   scene.add(book);

//   // Maya
//   const figure = createFigure(THREE, 0xef476f);
//   figure.position.set(-6, 0, 1);
//   scene.add(figure);

//   return { ground, school, slide, book, figure, smokePuffs };
// }

// function animate(THREE, { elapsed, refs }) {
//   const { ground, school, slide, book, figure, smokePuffs } = refs;

//   // Smoke drifts and loops before the walk begins, then fades away
//   smokePuffs.forEach((puff, i) => {
//     if (elapsed < 13) {
//       puff.position.y = 4 + i * 0.5 + (elapsed % 3) * 0.3;
//       puff.material.opacity = 0.5 * (1 - (elapsed % 3) / 3);
//     } else {
//       puff.material.opacity = Math.max(0, puff.material.opacity - 0.01);
//     }
//   });

//   // Book floats above Maya between 5s and 14s
//   if (elapsed >= 5 && elapsed <= 14) {
//     book.visible = true;
//     book.position.y = 2.4 + Math.sin(elapsed * 2) * 0.1;
//     book.rotation.y += 0.02;
//   } else {
//     book.visible = false;
//   }

//   // Maya walks from the factory toward the school between 13s and 29s
//   if (elapsed >= 13 && elapsed <= 29) {
//     const t = (elapsed - 13) / (29 - 13);
//     figure.position.x = THREE.MathUtils.lerp(-6, 6, t);
//     figure.position.y = Math.abs(Math.sin(elapsed * 6)) * 0.08;
//     figure.rotation.y = Math.PI / 2;

//     // Ground brightens from grey to green along the way
//     const from = new THREE.Color(0x9a9a9a);
//     const to = new THREE.Color(0x8fd694);
//     ground.material.color.copy(from).lerp(to, t);
//   }

//   // School and slide pop in once Maya arrives
//   if (elapsed >= 28) {
//     const t = Math.min(1, (elapsed - 28) / 1.5);
//     const scale = THREE.MathUtils.lerp(0.001, 1, t);
//     school.scale.setScalar(scale);
//     slide.scale.setScalar(scale);
//   }

//   // Gentle idle bounce once Maya has arrived and is playing
//   if (elapsed > 29) {
//     figure.position.y = Math.abs(Math.sin(elapsed * 4)) * 0.15;
//   }
// }

// const ChildLabourScene = { duration: DURATION, captions, init, animate };
// export default ChildLabourScene;



const DURATION = 50;

const captions = [
  { start: 0, end: 5, text: "Meet Maya. Every child deserves a happy childhood." },
  { start: 5, end: 13, text: "Children have the right to go to school, learn and play." },
  { start: 13, end: 21, text: "But children should never have to work in factories." },
  { start: 21, end: 29, text: "Let's help Maya reach a place where she belongs!" },
  { start: 29, end: 37, text: "Welcome to school, Maya! It's time to learn." },
  { start: 37, end: 44, text: "She can make friends, play games and follow her dreams." },
  { start: 44, end: 50, text: "Playgrounds, not factories. Every child deserves a childhood!" },
];

function material(THREE, color, roughness = 0.85) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
  });
}

function makeMesh(THREE, geometry, mat, parent, position) {
  const mesh = new THREE.Mesh(geometry, mat);
  if (position) mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

// Creates a stylized human character with articulated body parts.
function createFigure(THREE, colors = {}) {
  const group = new THREE.Group();

  const skin = material(THREE, colors.skin || 0xd99b72);
  const clothes = material(THREE, colors.clothes || 0xef476f);
  const pants = material(THREE, colors.pants || 0x315b85);
  const shoes = material(THREE, colors.shoes || 0x30343b);
  const hair = material(THREE, colors.hair || 0x39251d);
  const white = material(THREE, 0xffffff);
  const black = material(THREE, 0x252525);

  // Torso and neck
  const torso = makeMesh(
    THREE,
    new THREE.CapsuleGeometry(0.28, 0.48, 5, 12),
    clothes,
    group,
    [0, 0.98, 0]
  );

  makeMesh(
    THREE,
    new THREE.CylinderGeometry(0.09, 0.1, 0.16, 12),
    skin,
    group,
    [0, 1.35, 0]
  );

  // Head
  const head = new THREE.Group();
  head.position.set(0, 1.63, 0);
  group.add(head);

  makeMesh(
    THREE,
    new THREE.SphereGeometry(0.27, 24, 20),
    skin,
    head,
    [0, 0, 0]
  );

  // Hair and hairstyle
  makeMesh(
    THREE,
    new THREE.SphereGeometry(0.275, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hair,
    head,
    [0, 0.09, 0]
  );

  // Eyes, looking forward
  for (const x of [-0.095, 0.095]) {
    makeMesh(
      THREE,
      new THREE.SphereGeometry(0.037, 12, 12),
      white,
      head,
      [x, 0.025, 0.235]
    );

    makeMesh(
      THREE,
      new THREE.SphereGeometry(0.018, 10, 10),
      black,
      head,
      [x, 0.025, 0.267]
    );
  }

  // Nose
  makeMesh(
    THREE,
    new THREE.SphereGeometry(0.035, 10, 10),
    skin,
    head,
    [0, -0.035, 0.27]
  );

  // Hair at the back
  makeMesh(
    THREE,
    new THREE.SphereGeometry(0.25, 16, 12),
    hair,
    head,
    [0, -0.07, -0.12]
  );

  // Smile
  const smile = makeMesh(
    THREE,
    new THREE.TorusGeometry(0.065, 0.009, 6, 16, Math.PI),
    material(THREE, 0x773b32),
    head,
    [0, -0.105, 0.252]
  );
  smile.rotation.z = Math.PI;

  // Articulated arms
  function createArm(x) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.23, 0);
    group.add(pivot);

    makeMesh(
      THREE,
      new THREE.CapsuleGeometry(0.085, 0.28, 4, 10),
      clothes,
      pivot,
      [0, -0.2, 0]
    );

    makeMesh(
      THREE,
      new THREE.CapsuleGeometry(0.065, 0.23, 4, 10),
      skin,
      pivot,
      [0, -0.48, 0]
    );

    makeMesh(
      THREE,
      new THREE.SphereGeometry(0.075, 12, 12),
      skin,
      pivot,
      [0, -0.64, 0]
    );

    return pivot;
  }

  // Articulated legs
  function createLeg(x) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.68, 0);
    group.add(pivot);

    makeMesh(
      THREE,
      new THREE.CapsuleGeometry(0.105, 0.28, 4, 10),
      pants,
      pivot,
      [0, -0.2, 0]
    );

    makeMesh(
      THREE,
      new THREE.CapsuleGeometry(0.085, 0.25, 4, 10),
      pants,
      pivot,
      [0, -0.48, 0]
    );

    const shoe = makeMesh(
      THREE,
      new THREE.SphereGeometry(0.12, 12, 10),
      shoes,
      pivot,
      [0, -0.66, 0.055]
    );
    shoe.scale.set(1, 0.65, 1.4);

    return pivot;
  }

  const leftArm = createArm(-0.34);
  const rightArm = createArm(0.34);
  const leftLeg = createLeg(-0.13);
  const rightLeg = createLeg(0.13);

  return {
    group,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
  };
}

function init(THREE, { scene }) {
  scene.background = new THREE.Color(0xb9e5f5);
  scene.fog = new THREE.Fog(0xb9e5f5, 22, 48);

  // Lighting
  scene.add(new THREE.HemisphereLight(0xffffff, 0x829b84, 2));

  const sunlight = new THREE.DirectionalLight(0xffffff, 2.2);
  sunlight.position.set(-5, 12, 8);
  scene.add(sunlight);

  // Main ground
  const ground = makeMesh(
    THREE,
    new THREE.PlaneGeometry(45, 24),
    material(THREE, 0x86a879),
    scene,
    [0, 0, 0]
  );
  ground.rotation.x = -Math.PI / 2;

  // Walking path
  const path = makeMesh(
    THREE,
    new THREE.BoxGeometry(30, 0.06, 2.7),
    material(THREE, 0xd7c5a5),
    scene,
    [0, 0.035, 1]
  );

  // Factory environment
  const factory = new THREE.Group();

  const factoryBody = makeMesh(
    THREE,
    new THREE.BoxGeometry(3.6, 2.5, 3),
    material(THREE, 0x59636d),
    factory,
    [0, 1.25, 0]
  );

  const factoryRoof = makeMesh(
    THREE,
    new THREE.BoxGeometry(3.9, 0.18, 3.3),
    material(THREE, 0x414b55),
    factory,
    [0, 2.55, 0]
  );

  const chimney = makeMesh(
    THREE,
    new THREE.CylinderGeometry(0.28, 0.36, 2.5, 12),
    material(THREE, 0x48515b),
    factory,
    [1.1, 3.7, -0.7]
  );

  // Factory windows
  for (const x of [-1, 1]) {
    const window = makeMesh(
      THREE,
      new THREE.BoxGeometry(0.65, 0.55, 0.08),
      material(THREE, 0x394750),
      factory,
      [x, 1.5, 1.53]
    );
  }

  factory.position.set(-8, 0, -2);
  scene.add(factory);

  // Smoke puffs
  const smokePuffs = [];

  for (let i = 0; i < 5; i++) {
    const puff = makeMesh(
      THREE,
      new THREE.SphereGeometry(0.28 + i * 0.04, 12, 10),
      new THREE.MeshStandardMaterial({
        color: 0x9ca3a9,
        transparent: true,
        opacity: 0.35,
      }),
      scene,
      [-6.8 + i * 0.45, 4.5 + i * 0.35, -2]
    );

    smokePuffs.push(puff);
  }

  // School environment
  const school = new THREE.Group();

  makeMesh(
    THREE,
    new THREE.BoxGeometry(4, 2.6, 3.2),
    material(THREE, 0xffc857),
    school,
    [0, 1.3, 0]
  );

  // Roof
  const roof = makeMesh(
    THREE,
    new THREE.ConeGeometry(3.1, 1.5, 4),
    material(THREE, 0xe76f51),
    school,
    [0, 3.25, 0]
  );
  roof.rotation.y = Math.PI / 4;

  // School entrance
  makeMesh(
    THREE,
    new THREE.BoxGeometry(0.8, 1.5, 0.12),
    material(THREE, 0x8d5524),
    school,
    [0, 0.75, 1.62]
  );

  // School windows
  for (const x of [-1.35, 1.35]) {
    makeMesh(
      THREE,
      new THREE.BoxGeometry(0.75, 0.7, 0.1),
      material(THREE, 0x70c9e8),
      school,
      [x, 1.65, 1.65]
    );
  }

  school.position.set(8, 0, -2);
  school.scale.setScalar(0.001);
  scene.add(school);

  // Playground slide
  const slide = new THREE.Group();

  makeMesh(
    THREE,
    new THREE.BoxGeometry(0.18, 1.5, 0.18),
    material(THREE, 0x277da1),
    slide,
    [0, 0.7, 0]
  );

  const slideSurface = makeMesh(
    THREE,
    new THREE.BoxGeometry(0.45, 0.12, 1.8),
    material(THREE, 0x00b4d8),
    slide,
    [0.55, 0.5, 0.6]
  );
  slideSurface.rotation.z = -0.45;

  slide.position.set(10.2, 0, 1.3);
  slide.scale.setScalar(0.001);
  scene.add(slide);

  // Trees
  const trees = [];

  for (const x of [-12, -3, 3, 13]) {
    const tree = new THREE.Group();

    makeMesh(
      THREE,
      new THREE.CylinderGeometry(0.14, 0.2, 1.4, 8),
      material(THREE, 0x815b36),
      tree,
      [0, 0.7, 0]
    );

    makeMesh(
      THREE,
      new THREE.SphereGeometry(0.9, 12, 12),
      material(THREE, 0x459b61),
      tree,
      [0, 1.8, 0]
    );

    tree.position.set(x, 0, -4);
    scene.add(tree);
    trees.push(tree);
  }

  // Clouds
  const clouds = [];

  for (let i = 0; i < 4; i++) {
    const cloud = new THREE.Group();

    for (let j = 0; j < 3; j++) {
      makeMesh(
        THREE,
        new THREE.SphereGeometry(0.65, 12, 10),
        material(THREE, 0xffffff),
        cloud,
        [(j - 1) * 0.65, j === 1 ? 0.15 : 0, 0]
      );
    }

    cloud.position.set(-10 + i * 7, 8 + (i % 2), -7);
    scene.add(cloud);
    clouds.push(cloud);
  }

  // Sun
  const sun = makeMesh(
    THREE,
    new THREE.SphereGeometry(0.9, 20, 16),
    new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0xffbd35,
      emissiveIntensity: 0.7,
    }),
    scene,
    [7, 9, -8]
  );

  // Floating book symbol
  const book = new THREE.Group();

  makeMesh(
    THREE,
    new THREE.BoxGeometry(0.55, 0.1, 0.7),
    material(THREE, 0xffd60a),
    book,
    [-0.28, 0, 0]
  );

  makeMesh(
    THREE,
    new THREE.BoxGeometry(0.55, 0.1, 0.7),
    material(THREE, 0xffffff),
    book,
    [0.28, 0, 0]
  );

  book.position.set(-6, 2.7, 1);
  book.visible = false;
  scene.add(book);

  // Maya
  const maya = createFigure(THREE, {
    skin: 0xc98261,
    clothes: 0xef476f,
    pants: 0x315b85,
    hair: 0x39251d,
    shoes: 0x333333,
  });

  maya.group.position.set(-6, 0, 1);
  maya.group.rotation.y = Math.PI / 2;
  scene.add(maya.group);

  // Two welcoming school friends
  const friend1 = createFigure(THREE, {
    skin: 0xe0a77a,
    clothes: 0x219ebc,
    pants: 0x475569,
    hair: 0x33251d,
  });

  friend1.group.position.set(8.5, 0, 1.2);
  friend1.group.rotation.y = -Math.PI / 4;
  friend1.group.scale.setScalar(0.85);
  scene.add(friend1.group);

  const friend2 = createFigure(THREE, {
    skin: 0x9b6248,
    clothes: 0x8ac926,
    pants: 0x514b8a,
    hair: 0x23170f,
  });

  friend2.group.position.set(10, 0, 1.5);
  friend2.group.rotation.y = -Math.PI / 4;
  friend2.group.scale.setScalar(0.85);
  scene.add(friend2.group);

  // Hide friends until Maya arrives
  friend1.group.scale.setScalar(0.001);
  friend2.group.scale.setScalar(0.001);

  // Small decorative flowers
  const flowers = [];

  for (let i = 0; i < 12; i++) {
    const flower = makeMesh(
      THREE,
      new THREE.SphereGeometry(0.09, 8, 8),
      material(THREE, i % 2 ? 0xff70a6 : 0xffe066),
      scene,
      [-12 + i * 2.1, 0.15, 3.5]
    );

    flowers.push(flower);
  }

  return {
    ground,
    path,
    factory,
    chimney,
    smokePuffs,
    school,
    slide,
    trees,
    clouds,
    sun,
    book,
    maya,
    friend1,
    friend2,
    flowers,
  };
}

function animate(THREE, { elapsed, refs }) {
  const {
    ground,
    factory,
    smokePuffs,
    school,
    slide,
    clouds,
    sun,
    book,
    maya,
    friend1,
    friend2,
    flowers,
  } = refs;

  const clamp = THREE.MathUtils.clamp;

  const smooth = (t) => {
    t = clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
  };

  // 1. Clouds gently drift across the sky.
  clouds.forEach((cloud, i) => {
    cloud.position.x = -10 + i * 7 + Math.sin(elapsed * 0.15 + i) * 0.5;
  });

  // 2. Factory smoke gradually disappears.
  smokePuffs.forEach((puff, i) => {
    puff.position.y += Math.sin(elapsed * 1.5 + i) * 0.002;

    const opacity = elapsed < 13
      ? 0.35 * (1 - smooth(elapsed / 15))
      : 0;

    puff.material.opacity = opacity;
  });

  // 3. The book symbol appears while Maya thinks about school.
  book.visible = elapsed >= 5 && elapsed <= 14;

  if (book.visible) {
    book.position.y = 2.7 + Math.sin(elapsed * 3) * 0.12;
    book.rotation.y = Math.sin(elapsed * 1.5) * 0.25;
  }

  // 4. Maya begins walking at 13 seconds.
  const walking = elapsed >= 13 && elapsed < 29;

  if (walking) {
    const t = smooth((elapsed - 13) / 16);

    maya.group.position.x = THREE.MathUtils.lerp(-6, 6, t);
    maya.group.position.y = Math.abs(Math.sin(elapsed * 8)) * 0.06;

    // Face the direction of travel.
    maya.group.rotation.y = Math.PI / 2;

    // Natural alternating arm and leg movement.
    const step = Math.sin((elapsed - 13) * 7);

    maya.leftLeg.rotation.x = step * 0.55;
    maya.rightLeg.rotation.x = -step * 0.55;

    maya.leftArm.rotation.x = -step * 0.4;
    maya.rightArm.rotation.x = step * 0.4;

    maya.head.rotation.z = Math.sin(elapsed * 3) * 0.035;

    // The walking environment becomes greener.
    ground.material.color.set(0x86a879);
  }

  // 5. School appears smoothly as Maya approaches.
  if (elapsed >= 27) {
    const t = smooth((elapsed - 27) / 2.5);
    const scale = THREE.MathUtils.lerp(0.001, 1, t);

    school.scale.setScalar(scale);
    slide.scale.setScalar(scale);

    friend1.group.scale.setScalar(THREE.MathUtils.lerp(0.001, 0.85, t));
    friend2.group.scale.setScalar(THREE.MathUtils.lerp(0.001, 0.85, t));
  }

  // 6. Maya stops walking and looks toward her new friends.
  if (elapsed >= 29) {
    maya.group.position.x = 6;
    maya.group.position.y = Math.abs(Math.sin(elapsed * 3)) * 0.025;

    maya.leftLeg.rotation.x = 0;
    maya.rightLeg.rotation.x = 0;

    // Gentle breathing and happy movement.
    maya.group.scale.y = 1 + Math.sin(elapsed * 3) * 0.012;
    maya.head.rotation.z = Math.sin(elapsed * 2) * 0.035;

    maya.leftArm.rotation.x = Math.sin(elapsed * 3) * 0.12;
    maya.rightArm.rotation.x = Math.sin(elapsed * 3) * 0.12;

    // Friends wave hello.
    friend1.rightArm.rotation.z = Math.sin(elapsed * 5) * 0.7;
    friend2.leftArm.rotation.z = Math.sin(elapsed * 5 + 1) * 0.7;

    friend1.group.position.y = Math.abs(Math.sin(elapsed * 3)) * 0.04;
    friend2.group.position.y = Math.abs(Math.sin(elapsed * 3 + 1)) * 0.04;
  }

  // 7. The factory fades into the background.
  if (elapsed > 29) {
    const fade = 1 - smooth((elapsed - 29) / 8);

    factory.children.forEach((part) => {
      part.material.transparent = true;
      part.material.opacity = fade;
    });
  }

  // 8. Flowers gently bounce in the final scene.
  flowers.forEach((flower, i) => {
    flower.position.y = 0.15 + Math.sin(elapsed * 3 + i) * 0.035;
  });

  // 9. Sun glows gently throughout the story.
  sun.scale.setScalar(1 + Math.sin(elapsed * 1.5) * 0.025);

  // 10. Final happy celebration.
  if (elapsed >= 42) {
    const celebration = elapsed - 42;

    maya.group.position.y = Math.abs(Math.sin(celebration * 5)) * 0.15;

    maya.leftArm.rotation.z = Math.sin(celebration * 5) * 0.5;
    maya.rightArm.rotation.z = -Math.sin(celebration * 5) * 0.5;

    friend1.group.rotation.y = -Math.PI / 4 + Math.sin(celebration * 2) * 0.1;
    friend2.group.rotation.y = -Math.PI / 4 - Math.sin(celebration * 2) * 0.1;
  }
}


const ChildLabourScene = {
  duration: DURATION,
  captions,

  audioFiles: [
    '/EducationRights_Audio/module3_caption1.mp3',
    '/EducationRights_Audio/module3_caption2.mp3',
    '/EducationRights_Audio/module3_caption3.mp3',
    '/EducationRights_Audio/module3_caption4.mp3',
    '/EducationRights_Audio/module3_caption5.mp3',
    '/EducationRights_Audio/module3_caption6.mp3',
    '/EducationRights_Audio/module3_caption7.mp3',
  ],

  init,
  animate,
};

export default ChildLabourScene;

