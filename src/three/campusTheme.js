import * as THREE from 'three'

export const MATTE_COLORS = {
  baseplate: '#F1F5F9',
  baseplateEdge: '#E2E8F0',
  path: '#FFFFFF',
  tree: '#CBD5E1',
  trunk: '#94A3B8',
  wallLight: '#FFFFFF',
  wallMuted: '#E2E8F0',
  roofMuted: '#CBD5E1',
  futsalTurf: '#86A789',
  selected: '#0D9488',
  selectedDark: '#0F766E',
  hover: '#99F6E4',
}

export function makeMat(color, roughness = 0.9) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness: 0.02,
  })
}

export function createMistSkyTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 2
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const grad = ctx.createLinearGradient(0, 0, 0, 256)
  grad.addColorStop(0, '#F8FAFC')
  grad.addColorStop(1, '#E6EEF2')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 2, 256)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}
