// // Scene script for Module 4 — "The Digital Shield" (Online Safety, Privacy
// // & Cyber-Awareness). A friendly avatar is protected by a glowing shield
// // that blocks incoming "warning" icons, then a lock seals a glowing data
// // orb to represent keeping personal information private.

// const DURATION = 46; // seconds, under 1 minute

// const captions = [
//   { start: 0, end: 6, text: "Meet Zee! Zee loves playing games and chatting online." },
//   { start: 6, end: 16, text: "But sometimes strangers send mean or tricky messages." },
//   { start: 16, end: 28, text: "Zee's digital shield blocks them. Don't reply — just block and tell a trusted adult!" },
//   { start: 28, end: 38, text: "Keep your personal information locked safe, like your address or password." },
//   { start: 38, end: 46, text: "Stay safe, stay smart, and enjoy the internet the right way!" },
// ];

// function createAvatar(THREE) {
//   const group = new THREE.Group();
//   const bodyMat = new THREE.MeshStandardMaterial({ color: 0x4cc9f0 });
//   const faceMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
//   const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1b1b1b });

//   const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.5, 0.7, 4, 12), bodyMat);
//   body.position.y = 0.9;

//   const face = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), faceMat);
//   face.position.set(0, 1.65, 0.1);

//   const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeMat);
//   eyeL.position.set(-0.14, 1.68, 0.45);
//   const eyeR = eyeL.clone();
//   eyeR.position.x = 0.14;

//   group.add(body, face, eyeL, eyeR);
//   return group;
// }

// function createWarningIcon(THREE) {
//   const mat = new THREE.MeshStandardMaterial({
//     color: 0xe5484d,
//     emissive: 0x7a1317,
//     emissiveIntensity: 0.4,
//     transparent: true,
//     opacity: 1,
//   });
//   return new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), mat);
// }

// // Each icon spawns far out, travels inward to the shield ("hit"), then gets
// // deflected back outward and fades away ("away"). Angles are spread around
// // the avatar so icons arrive from different directions.
// const ICONS_CONFIG = [
//   { angleDeg: 20, spawn: 6, hit: 10.5, away: 13.5 },
//   { angleDeg: 80, spawn: 7.5, hit: 12, away: 15 },
//   { angleDeg: 140, spawn: 9, hit: 13.5, away: 16.5 },
//   { angleDeg: 200, spawn: 11, hit: 15.5, away: 18.5 },
//   { angleDeg: 260, spawn: 13, hit: 17.5, away: 20.5 },
//   { angleDeg: 320, spawn: 15, hit: 19.5, away: 22.5 },
// ];

// function init(THREE, { scene }) {
//   scene.background = new THREE.Color(0x0b1d3a);
//   scene.fog = new THREE.Fog(0x0b1d3a, 10, 22);

//   const ground = new THREE.Mesh(
//     new THREE.CircleGeometry(9, 32),
//     new THREE.MeshStandardMaterial({ color: 0x13284d })
//   );
//   ground.rotation.x = -Math.PI / 2;
//   scene.add(ground);

//   const avatar = createAvatar(THREE);
//   scene.add(avatar);

//   // Glowing shield shell around the avatar
//   const shield = new THREE.Mesh(
//     new THREE.IcosahedronGeometry(1.5, 1),
//     new THREE.MeshStandardMaterial({
//       color: 0x4cc9f0,
//       emissive: 0x2563eb,
//       emissiveIntensity: 0.3,
//       transparent: true,
//       opacity: 0.2,
//     })
//   );
//   shield.position.y = 1.1;
//   scene.add(shield);

//   const icons = ICONS_CONFIG.map((cfg) => {
//     const mesh = createWarningIcon(THREE);
//     mesh.visible = false;
//     scene.add(mesh);
//     return { ...cfg, mesh };
//   });

//   // Lock + data orb, appear later in the sequence
//   const dataOrb = new THREE.Mesh(
//     new THREE.SphereGeometry(0.4, 16, 16),
//     new THREE.MeshStandardMaterial({
//       color: 0x9d4edd,
//       emissive: 0x7b2cbf,
//       emissiveIntensity: 0.6,
//       transparent: true,
//       opacity: 0.9,
//     })
//   );
//   dataOrb.position.set(3.2, 1.0, 0);
//   dataOrb.visible = false;

//   const lockBody = new THREE.Mesh(
//     new THREE.BoxGeometry(0.7, 0.55, 0.3),
//     new THREE.MeshStandardMaterial({ color: 0xffd60a })
//   );
//   lockBody.position.set(3.2, 1.0, 0);
//   lockBody.visible = false;

//   const lockShackle = new THREE.Mesh(
//     new THREE.TorusGeometry(0.32, 0.08, 8, 24, Math.PI),
//     new THREE.MeshStandardMaterial({ color: 0xe0a106 })
//   );
//   lockShackle.rotation.z = Math.PI;
//   lockShackle.position.set(3.2, 2.0, 0);
//   lockShackle.visible = false;

//   scene.add(dataOrb, lockBody, lockShackle);

//   return { avatar, shield, icons, dataOrb, lockBody, lockShackle };
// }

// function animate(THREE, { elapsed, refs }) {
//   const { avatar, shield, icons, dataOrb, lockBody, lockShackle } = refs;

//   // Avatar gentle idle motion
//   avatar.position.y = Math.sin(elapsed * 1.5) * 0.08;
//   avatar.rotation.y = Math.sin(elapsed * 0.4) * 0.3;

//   // Shield rotates slowly, pulses brighter while actively deflecting
//   shield.rotation.y += 0.004;
//   shield.rotation.x += 0.002;
//   const deflecting = elapsed >= 16 && elapsed <= 28;
//   shield.material.opacity = deflecting ? 0.35 + Math.sin(elapsed * 6) * 0.1 : 0.2;

//   // Warning icons fly in toward the shield, then get deflected back out
//   icons.forEach(({ angleDeg, spawn, hit, away, mesh }) => {
//     if (elapsed < spawn) {
//       mesh.visible = false;
//       return;
//     }
//     mesh.visible = true;
//     const angle = (angleDeg * Math.PI) / 180;

//     if (elapsed <= hit) {
//       const t = (elapsed - spawn) / (hit - spawn);
//       const radius = THREE.MathUtils.lerp(6, 1.6, t);
//       mesh.position.set(Math.cos(angle) * radius, 1.1, Math.sin(angle) * radius);
//       mesh.material.opacity = 1;
//       mesh.rotation.x += 0.05;
//       mesh.rotation.y += 0.05;
//     } else if (elapsed <= away) {
//       const t = (elapsed - hit) / (away - hit);
//       const radius = THREE.MathUtils.lerp(1.6, 7, t);
//       const deflectAngle = angle + Math.PI / 3;
//       mesh.position.set(
//         Math.cos(deflectAngle) * radius,
//         1.1 + t * 1.5,
//         Math.sin(deflectAngle) * radius
//       );
//       mesh.material.opacity = Math.max(0, 1 - t);
//     } else {
//       mesh.visible = false;
//     }
//   });

//   // Lock sequence: a padlock closes over a glowing "data" orb
//   if (elapsed >= 28) {
//     dataOrb.visible = true;
//     lockBody.visible = true;
//     lockShackle.visible = true;

//     dataOrb.rotation.y += 0.02;
//     dataOrb.material.emissiveIntensity = 0.5 + Math.sin(elapsed * 3) * 0.2;

//     const t = Math.min(1, (elapsed - 28) / 4);
//     lockShackle.position.y = THREE.MathUtils.lerp(2.0, 1.35, t);
//   } else {
//     dataOrb.visible = false;
//     lockBody.visible = false;
//     lockShackle.visible = false;
//   }
// }

// const InternetSafetyScene = { duration: DURATION, captions, init, animate };
// export default InternetSafetyScene;


const DURATION = 46;

const captions = [
  { start: 0, end: 6, text: "Meet Zee! Zee loves playing games and exploring the internet." },
  { start: 6, end: 13, text: "But not everyone online is friendly. Some messages can be dangerous." },
  { start: 13, end: 21, text: "Never reply to strangers. Block and report!" },
  { start: 21, end: 29, text: "A digital shield helps keep Zee safe. Tell a trusted adult." },
  { start: 29, end: 38, text: "Never share your password, home address or private information." },
  { start: 38, end: 46, text: "Think before you click. Stay safe and protect your digital world!" },
];

function mat(THREE, color, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.7,
    ...extra,
  });
}

function addMesh(THREE, geometry, material, parent, position = [0, 0, 0]) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position);
  parent.add(object);
  return object;
}

function createAvatar(THREE) {
  const group = new THREE.Group();

  const skin = mat(THREE, 0xc98261);
  const shirt = mat(THREE, 0x4cc9f0);
  const pants = mat(THREE, 0x315b85);
  const shoes = mat(THREE, 0x30343b);
  const hair = mat(THREE, 0x35251d);
  const white = mat(THREE, 0xffffff);
  const black = mat(THREE, 0x252525);

  addMesh(THREE, new THREE.CapsuleGeometry(0.29, 0.48, 5, 12),
    shirt, group, [0, 0.95, 0]);

  addMesh(THREE, new THREE.CylinderGeometry(0.09, 0.1, 0.17, 12),
    skin, group, [0, 1.34, 0]);

  const head = new THREE.Group();
  head.position.set(0, 1.64, 0);
  group.add(head);

  addMesh(THREE, new THREE.SphereGeometry(0.29, 24, 20),
    skin, head);

  addMesh(THREE,
    new THREE.SphereGeometry(0.3, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hair, head, [0, 0.1, 0]);

  addMesh(THREE, new THREE.SphereGeometry(0.26, 16, 12),
    hair, head, [0, -0.09, -0.12]);

  for (const x of [-1, 1]) {
    addMesh(THREE, new THREE.SphereGeometry(0.07, 12, 12),
      skin, head, [x * 0.27, -0.02, 0]);

    addMesh(THREE, new THREE.SphereGeometry(0.047, 12, 12),
      white, head, [x * 0.105, 0.015, 0.255]);

    addMesh(THREE, new THREE.SphereGeometry(0.023, 10, 10),
      black, head, [x * 0.105, 0.015, 0.292]);
  }

  addMesh(THREE, new THREE.SphereGeometry(0.035, 10, 10),
    skin, head, [0, -0.045, 0.28]);

  const smile = addMesh(
    THREE,
    new THREE.TorusGeometry(0.065, 0.009, 6, 16, Math.PI),
    mat(THREE, 0x793c36),
    head,
    [0, -0.115, 0.255]
  );
  smile.rotation.z = Math.PI;

  function createArm(x) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.2, 0);
    group.add(pivot);

    addMesh(THREE, new THREE.CapsuleGeometry(0.085, 0.25, 4, 10),
      shirt, pivot, [0, -0.18, 0]);

    addMesh(THREE, new THREE.CapsuleGeometry(0.065, 0.24, 4, 10),
      skin, pivot, [0, -0.47, 0]);

    addMesh(THREE, new THREE.SphereGeometry(0.075, 12, 12),
      skin, pivot, [0, -0.64, 0]);

    return pivot;
  }

  function createLeg(x) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.68, 0);
    group.add(pivot);

    addMesh(THREE, new THREE.CapsuleGeometry(0.1, 0.3, 4, 10),
      pants, pivot, [0, -0.22, 0]);

    const shoe = addMesh(
      THREE,
      new THREE.SphereGeometry(0.12, 12, 12),
      shoes,
      pivot,
      [0, -0.5, 0.06]
    );
    shoe.scale.set(1, 0.65, 1.4);

    return pivot;
  }

  return {
    group,
    head,
    leftArm: createArm(-0.34),
    rightArm: createArm(0.34),
    leftLeg: createLeg(-0.14),
    rightLeg: createLeg(0.14),
  };
}

function createWarning(THREE) {
  const group = new THREE.Group();

  addMesh(
    THREE,
    new THREE.ConeGeometry(0.32, 0.65, 3),
    mat(THREE, 0xef4444, {
      emissive: 0x7f1111,
      emissiveIntensity: 0.6,
    }),
    group
  );

  addMesh(THREE, new THREE.BoxGeometry(0.045, 0.22, 0.04),
    mat(THREE, 0xffffff), group, [0, 0.035, 0.19]);

  addMesh(THREE, new THREE.SphereGeometry(0.035, 8, 8),
    mat(THREE, 0xffffff), group, [0, -0.12, 0.19]);

  return group;
}

function createMessage(THREE, color) {
  const group = new THREE.Group();

  addMesh(THREE, new THREE.BoxGeometry(0.85, 0.48, 0.12),
    mat(THREE, color), group);

  for (let i = 0; i < 2; i++) {
    addMesh(THREE, new THREE.BoxGeometry(0.42 - i * 0.1, 0.035, 0.025),
      mat(THREE, 0xffffff), group,
      [-0.04, 0.08 - i * 0.12, 0.075]);
  }

  return group;
}
function init(THREE, { scene }) {
  scene.background = new THREE.Color(0x101c3a);
  scene.fog = new THREE.Fog(0x101c3a, 18, 35);

  // Lighting
  scene.add(new THREE.HemisphereLight(0xaacbff, 0x17213d, 1.8));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2);
  keyLight.position.set(-5, 10, 8);
  scene.add(keyLight);

  const blueLight = new THREE.PointLight(0x258cff, 2, 15);
  blueLight.position.set(0, 4, 3);
  scene.add(blueLight);

  // Digital platform
  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(8, 8, 0.3, 48),
    mat(THREE, 0x172d53)
  );
  platform.position.y = -0.2;
  scene.add(platform);

  const ring = addMesh(
    THREE,
    new THREE.TorusGeometry(7.7, 0.06, 10, 64),
    mat(THREE, 0x16baff, {
      emissive: 0x0088ff,
      emissiveIntensity: 1,
    }),
    scene
  );

  // Floating digital particles
  const particles = [];

  for (let i = 0; i < 30; i++) {
    const particle = addMesh(
      THREE,
      new THREE.SphereGeometry(0.045, 8, 8),
      mat(THREE, 0x56cfe1, {
        emissive: 0x168aad,
        emissiveIntensity: 0.6,
      }),
      scene,
      [
        Math.sin(i * 2.4) * 7,
        1 + (i % 6) * 0.8,
        -3 - (i % 4),
      ]
    );

    particles.push(particle);
  }

  // Desk
  const desk = new THREE.Group();

  addMesh(
    THREE,
    new THREE.BoxGeometry(3.8, 0.18, 1.4),
    mat(THREE, 0x74533b),
    desk,
    [0, 1.35, 0]
  );

  for (const x of [-1.6, 1.6]) {
    addMesh(
      THREE,
      new THREE.BoxGeometry(0.12, 1.4, 0.12),
      mat(THREE, 0x59402e),
      desk,
      [x, 0.65, 0]
    );
  }

  desk.position.set(0, 0, 1);
  scene.add(desk);

  // Computer monitor
  const monitor = new THREE.Group();

  addMesh(
    THREE,
    new THREE.BoxGeometry(2.1, 1.45, 0.14),
    mat(THREE, 0x202c3e),
    monitor,
    [0, 2.35, 0]
  );

  const screen = addMesh(
    THREE,
    new THREE.PlaneGeometry(1.85, 1.2),
    mat(THREE, 0x1487b8, {
      emissive: 0x075985,
      emissiveIntensity: 0.65,
    }),
    monitor,
    [0, 2.35, 0.08]
  );

  const screenGlow = addMesh(
    THREE,
    new THREE.CircleGeometry(0.34, 24),
    mat(THREE, 0x66e3ff, {
      emissive: 0x009dca,
      emissiveIntensity: 1,
    }),
    monitor,
    [0, 2.35, 0.1]
  );

  addMesh(
    THREE,
    new THREE.BoxGeometry(0.16, 0.48, 0.16),
    mat(THREE, 0x303c50),
    monitor,
    [0, 1.56, 0]
  );

  monitor.position.set(0, 0, -0.1);
  scene.add(monitor);

  // Keyboard and mouse
  const keyboard = addMesh(
    THREE,
    new THREE.BoxGeometry(1.15, 0.08, 0.38),
    mat(THREE, 0x303d50),
    scene,
    [0, 1.48, 1.85]
  );

  const mouse = addMesh(
    THREE,
    new THREE.SphereGeometry(0.12, 12, 12),
    mat(THREE, 0x56677d),
    scene,
    [0.85, 1.48, 1.85]
  );

  mouse.scale.set(0.75, 0.4, 1.25);

  // Chair
  const chair = new THREE.Group();

  addMesh(
    THREE,
    new THREE.BoxGeometry(1.1, 1.25, 0.18),
    mat(THREE, 0x4267a8),
    chair,
    [0, 1.25, -0.1]
  );

  addMesh(
    THREE,
    new THREE.BoxGeometry(1.2, 0.2, 1),
    mat(THREE, 0x4267a8),
    chair,
    [0, 0.65, 0.15]
  );

  chair.position.set(0, 0, 2.7);
  scene.add(chair);

  // Zee
  const avatar = createAvatar(THREE);
  avatar.group.position.set(0, 0.55, 2.7);
  avatar.group.scale.setScalar(0.9);

  avatar.leftArm.rotation.x = -0.75;
  avatar.rightArm.rotation.x = -0.75;

  scene.add(avatar.group);

  // Transparent digital shield
  const shieldGroup = new THREE.Group();

  const shield = addMesh(
    THREE,
    new THREE.SphereGeometry(2.25, 32, 24),
    new THREE.MeshStandardMaterial({
      color: 0x3caeff,
      emissive: 0x0878db,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    shieldGroup,
    [0, 1.3, 0]
  );

  const shieldOutline = addMesh(
    THREE,
    new THREE.SphereGeometry(2.29, 24, 16),
    new THREE.MeshBasicMaterial({
      color: 0x39c6ff,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    }),
    shieldGroup,
    [0, 1.3, 0]
  );

  shieldGroup.position.set(0, 0, 1.8);
  shieldGroup.scale.setScalar(0.001);
  scene.add(shieldGroup);

  // Incoming warning messages
  const configs = [
    { x: -5, y: 2.4, z: 1, start: 7, hit: 10 },
    { x: 5, y: 3.2, z: 1, start: 9, hit: 12 },
    { x: -5, y: 1.3, z: 2, start: 11, hit: 14 },
    { x: 5, y: 1.8, z: 2, start: 13, hit: 16 },
    { x: -4, y: 3.8, z: 0, start: 15, hit: 18 },
    { x: 4, y: 4, z: 0, start: 17, hit: 20 },
  ];

  const warnings = configs.map((cfg, i) => {
    const message = createMessage(
      THREE,
      i % 2 ? 0x9b2226 : 0xd62828
    );

    const icon = createWarning(THREE);
    icon.position.z = 0.12;
    icon.scale.setScalar(0.55);

    message.add(icon);
    message.visible = false;
    scene.add(message);

    return { ...cfg, message };
  });

  // Impact sparkles
  const sparks = [];

  for (let i = 0; i < 6; i++) {
    const spark = addMesh(
      THREE,
      new THREE.OctahedronGeometry(0.12),
      mat(THREE, 0xffd166, {
        emissive: 0xffa500,
        emissiveIntensity: 1,
      }),
      scene
    );

    spark.visible = false;
    sparks.push(spark);
  }

  // Private data orb
  const dataGroup = new THREE.Group();

  const orb = addMesh(
    THREE,
    new THREE.SphereGeometry(0.75, 32, 24),
    new THREE.MeshStandardMaterial({
      color: 0x9d4edd,
      emissive: 0x7b2cbf,
      emissiveIntensity: 1,
      transparent: true,
      opacity: 0.8,
    }),
    dataGroup
  );

  const orbRing1 = addMesh(
    THREE,
    new THREE.TorusGeometry(1, 0.035, 8, 48),
    mat(THREE, 0x62e8ff, {
      emissive: 0x168aad,
      emissiveIntensity: 1,
    }),
    dataGroup
  );

  const orbRing2 = addMesh(
    THREE,
    new THREE.TorusGeometry(1.15, 0.025, 8, 48),
    mat(THREE, 0xffd166, {
      emissive: 0xffa500,
      emissiveIntensity: 0.8,
    }),
    dataGroup
  );

  orbRing2.rotation.x = Math.PI / 2;

  const symbols = [];

  for (let i = 0; i < 3; i++) {
    const symbol = addMesh(
      THREE,
      i === 0
        ? new THREE.BoxGeometry(0.18, 0.18, 0.18)
        : new THREE.SphereGeometry(0.13, 12, 12),
      mat(THREE, i === 0 ? 0xffd166 : 0xffffff),
      dataGroup,
      [
        Math.cos(i * Math.PI * 2 / 3) * 0.42,
        Math.sin(i * Math.PI * 2 / 3) * 0.42,
        0.5,
      ]
    );

    symbols.push(symbol);
  }

  dataGroup.position.set(3.5, 2.5, 0);
  dataGroup.scale.setScalar(0.001);
  scene.add(dataGroup);

  // Golden padlock
  const lockGroup = new THREE.Group();

  addMesh(
    THREE,
    new THREE.BoxGeometry(0.85, 0.75, 0.28),
    mat(THREE, 0xffc300, {
      emissive: 0xb77900,
      emissiveIntensity: 0.4,
    }),
    lockGroup
  );

  const shackle = addMesh(
    THREE,
    new THREE.TorusGeometry(0.25, 0.075, 10, 24, Math.PI),
    mat(THREE, 0xffe08a),
    lockGroup,
    [0, 0.5, 0]
  );

  shackle.rotation.z = Math.PI;

  addMesh(
    THREE,
    new THREE.SphereGeometry(0.075, 12, 12),
    mat(THREE, 0x594000),
    lockGroup,
    [0, 0.05, 0.16]
  );

  addMesh(
    THREE,
    new THREE.BoxGeometry(0.055, 0.15, 0.04),
    mat(THREE, 0x594000),
    lockGroup,
    [0, -0.07, 0.16]
  );

  lockGroup.position.set(3.5, 2.5, 0.8);
  lockGroup.scale.setScalar(0.001);
  scene.add(lockGroup);

  // Green success checkmark
  const check = new THREE.Group();

  const green = mat(THREE, 0x4ade80, {
    emissive: 0x15803d,
    emissiveIntensity: 0.7,
  });

  const checkA = addMesh(
    THREE,
    new THREE.BoxGeometry(0.13, 0.42, 0.12),
    green,
    check,
    [-0.12, -0.02, 0]
  );

  checkA.rotation.z = -0.7;

  const checkB = addMesh(
    THREE,
    new THREE.BoxGeometry(0.13, 0.72, 0.12),
    green,
    check,
    [0.15, 0.12, 0]
  );

  checkB.rotation.z = 0.7;

  check.position.set(3.5, 2.5, 1.1);
  check.scale.setScalar(0.001);
  scene.add(check);

  return {
    avatar,platform,ring,particles,screenGlow,monitor,keyboard,mouse,shieldGroup,shield,shieldOutline,warnings,sparks,dataGroup,orb,orbRing1,orbRing2,symbols,lockGroup,shackle,check,
  };
}
function animate(THREE, { elapsed, refs }) {
  const {
    avatar,
    ring,
    particles,
    screenGlow,
    keyboard,
    mouse,
    shieldGroup,
    shield,
    shieldOutline,
    warnings,
    sparks,
    dataGroup,
    orb,
    orbRing1,
    orbRing2,
    symbols,
    lockGroup,
    shackle,
    check,
  } = refs;

  const clamp = THREE.MathUtils.clamp;

  const smooth = (t) => {
    t = clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
  };

  // 1. Floating digital particles
  particles.forEach((particle, i) => {
    particle.position.y =
      1 + (i % 6) * 0.8 +
      Math.sin(elapsed * 1.5 + i) * 0.12;

    particle.scale.setScalar(
      0.8 + Math.sin(elapsed * 2 + i) * 0.15
    );
  });

  // 2. Zee's natural idle animation
  avatar.group.position.y =
    0.55 + Math.sin(elapsed * 2) * 0.025;

  avatar.head.rotation.y =
    Math.sin(elapsed * 0.8) * 0.08;

  avatar.head.rotation.z =
    Math.sin(elapsed * 1.4) * 0.025;

  avatar.leftArm.rotation.x =
    -0.75 + Math.sin(elapsed * 3) * 0.04;

  avatar.rightArm.rotation.x =
    -0.75 + Math.cos(elapsed * 3) * 0.04;

  screenGlow.scale.setScalar(
    1 + Math.sin(elapsed * 3) * 0.04
  );

  keyboard.position.y =
    1.48 + Math.sin(elapsed * 5) * 0.008;

  mouse.rotation.y = Math.sin(elapsed * 2) * 0.15;

  // 3. Digital shield appears
  const shieldIn = smooth((elapsed - 12) / 4);

  shieldGroup.scale.setScalar(
    THREE.MathUtils.lerp(0.001, 1, shieldIn)
  );

  const active = elapsed >= 16 && elapsed <= 28;

  shield.material.opacity = active
    ? 0.13 + Math.sin(elapsed * 8) * 0.045
    : 0.08;

  shield.material.emissiveIntensity = active
    ? 0.8 + Math.sin(elapsed * 7) * 0.3
    : 0.45;

  shieldGroup.rotation.y = elapsed * 0.12;
  shieldOutline.rotation.x = elapsed * 0.08;

  // 4. Incoming messages hit the shield and bounce away
  warnings.forEach(
    ({ x, y, z, start, hit, message }, i) => {
      const end = hit + 2.5;

      if (elapsed < start || elapsed > end) {
        message.visible = false;
        return;
      }

      message.visible = true;

      const direction =
        new THREE.Vector3(x, y, z).normalize();

      if (elapsed <= hit) {
        // Message approaches Zee
        const t = smooth(
          (elapsed - start) / (hit - start)
        );

        const radius = THREE.MathUtils.lerp(6, 2.35, t);

        message.position.copy(
          direction.clone().multiplyScalar(radius)
        );

        message.position.y += 0.1;
        message.rotation.z =
          Math.sin(elapsed * 4 + i) * 0.15;

        message.scale.setScalar(1);
      } else {
        // Shield deflects message away
        const t = smooth(
          (elapsed - hit) / (end - hit)
        );

        const bounceDirection = direction.clone();

        bounceDirection.x += i % 2 === 0 ? -0.4 : 0.4;
        bounceDirection.y += 0.8;
        bounceDirection.normalize();

        const radius = THREE.MathUtils.lerp(2.35, 7, t);

        message.position.copy(
          bounceDirection.multiplyScalar(radius)
        );

        message.position.y += t * 1.2;
        message.rotation.z += 0.05;

        message.scale.setScalar(1 - t * 0.4);

        message.children.forEach((child) => {
          if (child.material) {
            child.material.transparent = true;
            child.material.opacity = 1 - t;
          }
        });
      }
    }
  );

  // 5. Shield impact sparkles
  const impactTimes = [10, 12, 14, 16, 18, 20];

  sparks.forEach((spark, i) => {
    const dt = elapsed - impactTimes[i];

    spark.visible = dt >= 0 && dt <= 0.65;

    if (spark.visible) {
      const t = dt / 0.65;
      const angle = i * Math.PI / 3;

      spark.position.set(
        Math.cos(angle) * (2.1 + t * 0.6),
        1.4 + t * 0.7,
        Math.sin(angle) * (2.1 + t * 0.6) + 1.8
      );

      spark.scale.setScalar(1 - t);

      spark.rotation.x += 0.1;
      spark.rotation.y += 0.1;
    }
  });

  // 6. Personal information orb appears
  const dataIn = smooth((elapsed - 28) / 3);

  dataGroup.scale.setScalar(
    THREE.MathUtils.lerp(0.001, 1, dataIn)
  );

  dataGroup.position.y =
    2.5 + Math.sin(elapsed * 2) * 0.08;

  orb.rotation.y = elapsed * 0.6;

  orbRing1.rotation.x = elapsed * 0.5;
  orbRing2.rotation.y = elapsed * 0.4;

  symbols.forEach((symbol, i) => {
    symbol.position.y =
      Math.sin(elapsed * 2 + i * 2) * 0.04 +
      Math.sin(i * Math.PI * 2 / 3) * 0.42;
  });

  // 7. Golden padlock appears and closes
  const lockIn = smooth((elapsed - 32) / 3);

  lockGroup.scale.setScalar(
    THREE.MathUtils.lerp(0.001, 1, lockIn)
  );

  if (elapsed >= 34) {
    const close = smooth((elapsed - 34) / 3);

    shackle.position.y =
      THREE.MathUtils.lerp(0.5, 0.27, close);
  }

  // 8. Personal data becomes safely protected
  if (elapsed >= 35) {
    const secure = smooth((elapsed - 35) / 3);

    dataGroup.scale.setScalar(
      THREE.MathUtils.lerp(1, 0.68, secure)
    );

    orb.material.emissiveIntensity =
      1 + Math.sin(elapsed * 3) * 0.2;
  }

  // 9. Green success checkmark
  const success = smooth((elapsed - 38) / 2);

  check.scale.setScalar(
    THREE.MathUtils.lerp(0.001, 0.85, success)
  );

  check.rotation.z = Math.sin(elapsed * 2) * 0.05;

  // 10. Zee celebrates staying safe online
  if (elapsed >= 38) {
    const celebration = elapsed - 38;

    avatar.group.position.y =
      0.55 + Math.abs(Math.sin(celebration * 4)) * 0.06;

    avatar.leftArm.rotation.z =
      Math.sin(celebration * 4) * 0.2;

    avatar.rightArm.rotation.z =
      -Math.sin(celebration * 4) * 0.2;

    avatar.head.rotation.z =
      Math.sin(celebration * 3) * 0.05;
  }
}

// Final scene export

const InternetSafetyScene = {
  duration: DURATION,
  captions,

  audioFiles: [
    '/EducationRights_Audio/module4_caption1.mp3',
    '/EducationRights_Audio/module4_caption2.mp3',
    '/EducationRights_Audio/module4_caption3.mp3',
    '/EducationRights_Audio/module4_caption4.mp3',
    '/EducationRights_Audio/module4_caption5.mp3',
    '/EducationRights_Audio/module4_caption6.mp3',
  ],

  init,
  animate,
};

export default InternetSafetyScene;
