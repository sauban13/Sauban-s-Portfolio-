import * as THREE from 'three';

export type AvatarOutfit = 'sail' | 'swim' | 'walk';

function createNavyPlaidTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#273c57';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(233, 216, 156, 0.8)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createJerseyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  // Blue-and-black vertical stripes nodding to reference avatar jersey
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1e5ba8' : '#181a1f';
    ctx.fillRect(i * 32, 0, 32, 256);
  }
  // Back print: SAUBAN / 13
  ctx.textAlign = 'center';
  ctx.fillStyle = '#edb32a';
  ctx.font = '900 32px Arial Black, sans-serif';
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 5;
  ctx.strokeText('SAUBAN', 128, 86);
  ctx.fillText('SAUBAN', 128, 86);

  ctx.font = '900 96px Arial Black, sans-serif';
  ctx.lineWidth = 8;
  ctx.strokeText('13', 128, 178);
  ctx.fillText('13', 128, 178);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface AvatarRig {
  root: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  headGroup: THREE.Group;
}

/**
 * Builds a stylized low-poly 3D avatar modeled directly after Sauban Adil Khan's
 * GitHub profile picture: medium-length wavy dark side-parted hair with nape volume,
 * black-framed double-bridge rectangular eyeglasses, trimmed dark jawline beard,
 * and navy windowpane-check collared shirt (or striped SAUBAN 13 jersey ashore).
 */
export function buildSaubanAvatar(outfit: AvatarOutfit): AvatarRig {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe0a678, roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x22232a, roughness: 0.88 });
  const beardMat = new THREE.MeshStandardMaterial({ color: 0x27262d, roughness: 0.9 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1d1f24, roughness: 0.82 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0xfbf9f4, roughness: 0.6 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x141519, roughness: 0.35, metalness: 0.25 });
  const bridgeMat = new THREE.MeshStandardMaterial({ color: 0xb7bec7, roughness: 0.25, metalness: 0.8 });

  const plaidTex = outfit !== 'walk' ? createNavyPlaidTexture() : null;
  const shirtMat =
    outfit === 'walk'
      ? new THREE.MeshStandardMaterial({ map: createJerseyTexture(), roughness: 0.65 })
      : new THREE.MeshStandardMaterial({ map: plaidTex!, roughness: 0.76 });

  const sleeveMat =
    outfit === 'walk'
      ? new THREE.MeshStandardMaterial({ color: 0x1e5ba8, roughness: 0.65 })
      : new THREE.MeshStandardMaterial({ map: plaidTex!, roughness: 0.76 });

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.74, 0.4), shirtMat);
  torso.position.y = outfit === 'sail' ? 0.56 : 0.96;
  torso.castShadow = true;
  root.add(torso);

  // Shirt collar detail for plaid shirt
  if (outfit !== 'walk') {
    const collarMat = new THREE.MeshStandardMaterial({ color: 0x273c57, roughness: 0.75 });
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.42), collarMat);
    collar.position.set(0, torso.position.y + 0.36, 0);
    root.add(collar);
  }

  // Head group
  const headGroup = new THREE.Group();
  headGroup.position.y = torso.position.y + 0.64;
  root.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.2, 10), skinMat);
  neck.position.y = -0.22;
  headGroup.add(neck);

  // Main head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 16), skinMat);
  head.scale.set(0.96, 1.06, 0.94);
  head.castShadow = true;
  headGroup.add(head);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.065, 8, 8);
  const earL = new THREE.Mesh(earGeo, skinMat);
  earL.position.set(-0.31, -0.02, -0.02);
  const earR = earL.clone();
  earR.position.x = 0.31;
  headGroup.add(earL, earR);

  // Eyes (facing +Z locally; avatar rotates to match forward direction)
  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xfbf9f4 });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x181a1f });
  for (const side of [-1, 1]) {
    const white = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeWhiteMat);
    white.position.set(side * 0.11, 0.03, 0.28);
    white.scale.set(1, 0.85, 0.5);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), pupilMat);
    pupil.position.set(side * 0.11, 0.03, 0.302);
    headGroup.add(white, pupil);
  }

  // Trimmed dark jawline beard & mustache (signature look)
  const beardJaw = new THREE.Mesh(new THREE.SphereGeometry(0.305, 16, 12, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.4), beardMat);
  beardJaw.scale.set(0.99, 1.04, 0.98);
  beardJaw.position.set(0, -0.02, 0.015);
  headGroup.add(beardJaw);

  const chinBeard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.14), beardMat);
  chinBeard.position.set(0, -0.23, 0.21);
  headGroup.add(chinBeard);

  const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.05), beardMat);
  mustache.position.set(0, -0.095, 0.285);
  headGroup.add(mustache);

  // Smile
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.06, 0.012, 6, 12, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0xfbf9f4 })
  );
  smile.position.set(0, -0.14, 0.275);
  smile.rotation.z = Math.PI;
  headGroup.add(smile);

  // Iconic black-framed double-bridge rectangular eyeglasses
  const glassesGroup = new THREE.Group();
  glassesGroup.position.set(0, 0.03, 0.29);
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.135, 0.025), frameMat);
    rim.position.set(side * 0.115, 0, 0);
    const lens = new THREE.Mesh(
      new THREE.BoxGeometry(0.155, 0.1, 0.03),
      new THREE.MeshStandardMaterial({ color: 0xa9d7e4, transparent: true, opacity: 0.28, roughness: 0.1 })
    );
    lens.position.set(side * 0.115, 0, 0.002);
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.025, 0.28), frameMat);
    temple.position.set(side * 0.21, 0.025, -0.13);
    glassesGroup.add(rim, lens, temple);
  }
  const topBridge = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.022, 0.025), frameMat);
  topBridge.position.set(0, 0.055, 0);
  const lowBridge = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.015, 0.022), bridgeMat);
  lowBridge.position.set(0, 0.015, 0);
  glassesGroup.add(topBridge, lowBridge);
  headGroup.add(glassesGroup);

  // Wavy medium-length dark hair parted near the middle with fuller nape volume
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
  crown.scale.set(1.04, 1.0, 1.02);
  crown.position.set(0, 0.06, -0.02);
  headGroup.add(crown);

  // Side-swept wavy curtains framing forehead (middle part)
  const leftWave = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), hairMat);
  leftWave.scale.set(1.15, 0.72, 1.0);
  leftWave.position.set(-0.17, 0.19, 0.17);
  leftWave.rotation.set(0.2, 0.35, -0.5);

  const rightWave = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), hairMat);
  rightWave.scale.set(1.15, 0.72, 1.0);
  rightWave.position.set(0.17, 0.19, 0.17);
  rightWave.rotation.set(0.2, -0.35, 0.5);

  // Fuller wavy back / nape hair
  const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), hairMat);
  backHair.scale.set(1.06, 0.92, 0.72);
  backHair.position.set(0, -0.04, -0.17);

  const leftSide = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), hairMat);
  leftSide.scale.set(0.65, 1.15, 0.95);
  leftSide.position.set(-0.27, 0.02, -0.08);
  const rightSide = leftSide.clone();
  rightSide.position.x = 0.27;
  headGroup.add(leftWave, rightWave, backHair, leftSide, rightSide);

  // Underwater diving mask + snorkel when in Skills world
  if (outfit === 'swim') {
    const maskStrap = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.025, 8, 20), new THREE.MeshStandardMaterial({ color: 0xedb32a }));
    maskStrap.position.set(0, 0.04, -0.01);
    maskStrap.rotation.x = Math.PI / 2;
    const snorkelTube = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 10), new THREE.MeshStandardMaterial({ color: 0xe2661b }));
    snorkelTube.position.set(0.33, 0.15, 0.08);
    const snorkelTip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 10), new THREE.MeshStandardMaterial({ color: 0xedb32a }));
    snorkelTip.position.set(0.33, 0.45, 0.08);
    headGroup.add(maskStrap, snorkelTube, snorkelTip);
  }

  // Arms
  const makeArm = (side: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.43, torso.position.y + 0.26, 0);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.46, 0.18), sleeveMat);
    upper.position.y = -0.2;
    upper.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), skinMat);
    hand.position.y = -0.45;
    pivot.add(upper, hand);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  root.add(leftArm, rightArm);

  // Legs
  const makeLeg = (side: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.17, torso.position.y - 0.36, 0);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.21, outfit === 'sail' ? 0.48 : 0.56, 0.22), pantsMat);
    leg.position.y = -0.24;
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.11, 0.34), shoeMat);
    shoe.position.set(0, -0.52, 0.06);
    pivot.add(leg, shoe);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  if (outfit === 'sail') {
    leftLeg.rotation.x = -Math.PI / 2.2;
    rightLeg.rotation.x = -Math.PI / 2.2;
    leftArm.rotation.x = -0.6;
    rightArm.rotation.x = -0.75;
    rightArm.rotation.z = -0.2;
  }
  root.add(leftLeg, rightLeg);

  return { root, leftArm, rightArm, leftLeg, rightLeg, headGroup };
}

/**
 * Builds the signature orange-and-white striped wooden/blue-hulled sailboat
 * matching alessiobiscotto.com/en/ with Sauban seated at the stern rudder!
 */
export function buildSailboat(): { boat: THREE.Group; avatar: AvatarRig; sail: THREE.Mesh } {
  const boat = new THREE.Group();

  const hullMat = new THREE.MeshStandardMaterial({ color: 0x1e5ba8, roughness: 0.55 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0xd99b5e, roughness: 0.78 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x23252a, roughness: 0.65 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4e2a, roughness: 0.8 });

  // Tapered boat hull
  const hullGeo = new THREE.BoxGeometry(1.45, 0.52, 3.2);
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.position.y = 0.16;
  hull.castShadow = true;
  boat.add(hull);

  // Pointed bow (+Z forward)
  const bowGeo = new THREE.ConeGeometry(1.02, 1.4, 4);
  bowGeo.rotateY(Math.PI / 4);
  bowGeo.rotateX(Math.PI / 2);
  bowGeo.scale(1.0, 0.5, 1.0);
  const bow = new THREE.Mesh(bowGeo, hullMat);
  bow.position.set(0, 0.16, 2.28);
  bow.castShadow = true;
  boat.add(bow);

  // Wooden deck planking
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.1, 2.95), deckMat);
  deck.position.set(0, 0.42, 0.02);
  boat.add(deck);

  // Mast
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 3.8, 10), woodMat);
  mast.position.set(0, 2.25, 0.45);
  mast.castShadow = true;
  boat.add(mast);

  // Orange-and-white striped sail texture
  const sailCanvas = document.createElement('canvas');
  sailCanvas.width = 256;
  sailCanvas.height = 256;
  const sctx = sailCanvas.getContext('2d')!;
  sctx.fillStyle = '#e2661b';
  sctx.fillRect(0, 0, 256, 256);
  sctx.fillStyle = '#fbf9f4';
  sctx.fillRect(0, 128, 256, 36);
  const sailTex = new THREE.CanvasTexture(sailCanvas);
  sailTex.colorSpace = THREE.SRGBColorSpace;

  // Triangular main sail
  const sailShape = new THREE.Shape();
  sailShape.moveTo(0, 0);
  sailShape.lineTo(0, 3.15);
  sailShape.lineTo(-1.75, 0.15);
  sailShape.closePath();
  const sailGeo = new THREE.ShapeGeometry(sailShape);
  sailGeo.rotateY(-Math.PI / 2);
  const sailMat = new THREE.MeshStandardMaterial({
    map: sailTex,
    side: THREE.DoubleSide,
    roughness: 0.65
  });
  const sail = new THREE.Mesh(sailGeo, sailMat);
  sail.position.set(0.02, 0.85, 0.4);
  sail.rotation.y = 0.22;
  sail.castShadow = true;
  boat.add(sail);

  // Blue mast flag
  const flag = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.26, 0.46),
    new THREE.MeshStandardMaterial({ color: 0x1e5ba8 })
  );
  flag.position.set(0, 4.02, 0.22);
  boat.add(flag);

  // Rudder & tiller
  const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.55, 0.46), trimMat);
  rudder.position.set(0, 0.12, -1.78);
  const tiller = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.9), hullMat);
  tiller.position.set(0.08, 0.65, -1.25);
  tiller.rotation.y = -0.18;
  boat.add(rudder, tiller);

  // Seat Sauban facing forward (+Z) at the stern
  const avatar = buildSaubanAvatar('sail');
  avatar.root.position.set(0, 0.34, -0.78);
  avatar.root.scale.setScalar(0.94);
  boat.add(avatar.root);

  return { boat, avatar, sail };
}
