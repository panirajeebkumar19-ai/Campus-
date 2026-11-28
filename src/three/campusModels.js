import * as THREE from 'three'
import { BUILDING_BY_ID } from '../data'
import { MATTE_COLORS, makeMat } from './campusTheme'

function tagGroup(group, buildingId) {
  group.userData.buildingId = buildingId
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.buildingId = buildingId
      obj.castShadow = !obj.userData.disableShadow
      obj.receiveShadow = true
    }
  })
}

function addBox(parent, w, h, d, x, y, z, color, isPrimary = true, castShadow = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), makeMat(color))
  mesh.position.set(x, y, z)
  mesh.userData.baseColor = color
  mesh.userData.isPrimary = isPrimary
  mesh.userData.disableShadow = !castShadow
  parent.add(mesh)
  return mesh
}

export function createCampusModels() {
  const buildingRecords = {}

  // 1. Library
  {
    const group = new THREE.Group()
    group.position.set(...BUILDING_BY_ID.library.position)
    addBox(group, 3.2, 0.95, 2.4, 0, 0.475, 0, MATTE_COLORS.wallLight, true)
    addBox(group, 2.5, 0.7, 1.75, 0, 1.3, 0, MATTE_COLORS.wallMuted, true)
    addBox(group, 2.7, 0.14, 1.95, 0, 1.72, 0, MATTE_COLORS.roofMuted, false)
    addBox(group, 1.4, 0.24, 0.9, 0, 1.91, 0, MATTE_COLORS.wallLight, true)
    addBox(group, 1.3, 0.14, 0.45, 0, 0.07, 1.38, MATTE_COLORS.roofMuted, false)
    tagGroup(group, 'library')
    buildingRecords.library = { group, labelHeight: 2.38, ringRadius: 2.25 }
  }

  // 2. Main Academic Block
  {
    const group = new THREE.Group()
    group.position.set(...BUILDING_BY_ID['main-academic-block'].position)
    addBox(group, 4.4, 1.45, 1.55, 0, 0.725, -0.35, MATTE_COLORS.wallLight, true)
    addBox(group, 1.6, 1.15, 2.55, -1.38, 0.575, 0.6, MATTE_COLORS.wallMuted, true)
    addBox(group, 1.15, 2.05, 1.15, 1.25, 1.025, -0.35, MATTE_COLORS.wallLight, true)
    addBox(group, 4.55, 0.12, 1.7, 0, 1.51, -0.35, MATTE_COLORS.roofMuted, false)
    addBox(group, 1.3, 0.12, 1.3, 1.25, 2.11, -0.35, MATTE_COLORS.roofMuted, false)
    tagGroup(group, 'main-academic-block')
    buildingRecords['main-academic-block'] = { group, labelHeight: 2.55, ringRadius: 2.65 }
  }

  // 3. Futsal Court — muted sage-green turf (#86A789) + crisp white court lines
  {
    const group = new THREE.Group()
    group.position.set(...BUILDING_BY_ID['futsal-court'].position)
    addBox(group, 3.8, 0.1, 4.8, 0, 0.05, 0, MATTE_COLORS.wallMuted, false)
    addBox(group, 3.3, 0.05, 4.3, 0, 0.125, 0, MATTE_COLORS.futsalTurf, true)

    const lineY = 0.158
    addBox(group, 2.9, 0.015, 0.055, 0, lineY, 1.95, '#FFFFFF', false, false)
    addBox(group, 2.9, 0.015, 0.055, 0, lineY, -1.95, '#FFFFFF', false, false)
    addBox(group, 2.9, 0.015, 0.055, 0, lineY, 0, '#FFFFFF', false, false)
    addBox(group, 0.055, 0.015, 3.95, -1.45, lineY, 0, '#FFFFFF', false, false)
    addBox(group, 0.055, 0.015, 3.95, 1.45, lineY, 0, '#FFFFFF', false, false)

    addBox(group, 1.35, 0.015, 0.05, 0, lineY, 1.35, '#FFFFFF', false, false)
    addBox(group, 0.05, 0.015, 0.62, -0.66, lineY, 1.65, '#FFFFFF', false, false)
    addBox(group, 0.05, 0.015, 0.62, 0.66, lineY, 1.65, '#FFFFFF', false, false)

    addBox(group, 1.35, 0.015, 0.05, 0, lineY, -1.35, '#FFFFFF', false, false)
    addBox(group, 0.05, 0.015, 0.62, -0.66, lineY, -1.65, '#FFFFFF', false, false)
    addBox(group, 0.05, 0.015, 0.62, 0.66, lineY, -1.65, '#FFFFFF', false, false)

    const centerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.455, 32),
      makeMat('#FFFFFF', 0.9),
    )
    centerRing.rotation.x = -Math.PI / 2
    centerRing.position.set(0, lineY + 0.004, 0)
    centerRing.userData.baseColor = '#FFFFFF'
    centerRing.userData.isPrimary = false
    centerRing.userData.disableShadow = true
    group.add(centerRing)

    for (const gz of [-1.96, 1.96]) {
      addBox(group, 0.8, 0.05, 0.05, 0, 0.44, gz, '#FFFFFF', false)
      addBox(group, 0.05, 0.28, 0.05, -0.375, 0.3, gz, '#FFFFFF', false)
      addBox(group, 0.05, 0.28, 0.05, 0.375, 0.3, gz, '#FFFFFF', false)
    }

    tagGroup(group, 'futsal-court')
    buildingRecords['futsal-court'] = { group, labelHeight: 1.05, ringRadius: 2.7 }
  }

  // 4. Campus Canteen
  {
    const group = new THREE.Group()
    group.position.set(...BUILDING_BY_ID['campus-canteen'].position)
    addBox(group, 3.5, 0.12, 2.5, 0, 0.06, 0, MATTE_COLORS.wallMuted, false)
    addBox(group, 2.55, 0.9, 1.65, -0.25, 0.57, -0.15, MATTE_COLORS.wallLight, true)
    addBox(group, 3.0, 0.12, 2.05, -0.12, 1.08, -0.05, MATTE_COLORS.roofMuted, false)

    const tableGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.2, 16)
    for (const [tx, tz] of [
      [1.18, 0.55],
      [1.18, -0.25],
      [0.45, 0.82],
    ]) {
      const table = new THREE.Mesh(tableGeo, makeMat('#FFFFFF', 0.88))
      table.position.set(tx, 0.22, tz)
      table.userData.baseColor = '#FFFFFF'
      table.userData.isPrimary = false
      group.add(table)
    }

    tagGroup(group, 'campus-canteen')
    buildingRecords['campus-canteen'] = { group, labelHeight: 1.55, ringRadius: 2.15 }
  }

  // 5–9. Boys Hostels: BH 1 through BH 5
  const hostelIds = ['bh-1', 'bh-2', 'bh-3', 'bh-4', 'bh-5']
  hostelIds.forEach((id, idx) => {
    const group = new THREE.Group()
    group.position.set(...BUILDING_BY_ID[id].position)

    const bodyHeight = idx % 2 === 0 ? 1.5 : 1.38
    addBox(group, 2.1, 0.1, 1.9, 0, 0.05, 0, MATTE_COLORS.wallMuted, false)
    addBox(group, 1.85, bodyHeight, 1.5, 0, 0.1 + bodyHeight / 2, 0, MATTE_COLORS.wallLight, true)
    addBox(group, 0.9, 0.36, 0.32, 0, 0.28, -0.82, MATTE_COLORS.wallMuted, true)
    addBox(group, 1.98, 0.11, 1.62, 0, 0.1 + bodyHeight + 0.055, 0, MATTE_COLORS.roofMuted, false)
    addBox(group, 0.65, 0.2, 0.5, 0.35, 0.1 + bodyHeight + 0.2, 0.2, MATTE_COLORS.wallMuted, true)

    tagGroup(group, id)
    buildingRecords[id] = { group, labelHeight: bodyHeight + 0.68, ringRadius: 1.55 }
  })

  return buildingRecords
}

export function addCampusContext(scene) {
  const baseplate = new THREE.Mesh(
    new THREE.BoxGeometry(21.6, 0.42, 14.4),
    makeMat(MATTE_COLORS.baseplate, 0.95),
  )
  baseplate.position.set(0, -0.21, 0.55)
  baseplate.receiveShadow = true
  scene.add(baseplate)

  const plinthRim = new THREE.Mesh(
    new THREE.BoxGeometry(21.95, 0.24, 14.75),
    makeMat(MATTE_COLORS.baseplateEdge, 0.95),
  )
  plinthRim.position.set(0, -0.32, 0.55)
  plinthRim.receiveShadow = true
  scene.add(plinthRim)

  const paths = [
    [15.4, 0.03, 0.78, 0.0, 0.015, -0.85],
    [15.8, 0.03, 0.75, 0.0, 0.015, 2.75],
    [0.78, 0.03, 6.2, 0.0, 0.015, 0.4],
    [0.75, 0.03, 4.1, -6.4, 0.015, -0.2],
    [0.75, 0.03, 3.8, 6.4, 0.015, 0.85],
  ]
  const pathMat = makeMat(MATTE_COLORS.path, 0.92)
  for (const [w, h, d, x, y, z] of paths) {
    const walk = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), pathMat)
    walk.position.set(x, y, z)
    walk.receiveShadow = true
    scene.add(walk)
  }

  const treeCoords = [
    [-9.2, -4.6],
    [-9.2, -0.4],
    [-3.4, -4.6],
    [3.4, -4.6],
    [9.2, -4.4],
    [9.2, 0.8],
    [1.6, 0.9],
    [3.8, 0.9],
    [-9.4, 4.4],
    [9.4, 4.4],
  ]
  const crownGeo = new THREE.DodecahedronGeometry(0.3, 0)
  const trunkGeo = new THREE.CylinderGeometry(0.05, 0.06, 0.28, 8)
  const crownMat = makeMat(MATTE_COLORS.tree, 0.92)
  const trunkMat = makeMat(MATTE_COLORS.trunk, 0.92)

  for (const [x, z] of treeCoords) {
    const trunk = new THREE.Mesh(trunkGeo, trunkMat)
    trunk.position.set(x, 0.14, z)
    trunk.castShadow = true
    scene.add(trunk)

    const crown = new THREE.Mesh(crownGeo, crownMat)
    crown.position.set(x, 0.45, z)
    crown.castShadow = true
    crown.receiveShadow = true
    scene.add(crown)
  }
}
