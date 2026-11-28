import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { BUILDINGS, BUILDING_BY_ID } from '../data'
import { MATTE_COLORS, createMistSkyTexture } from './campusTheme'
import { createCampusModels, addCampusContext } from './campusModels'

export default function CampusSceneCanvas({
  selectedBuildingId,
  buildingStats,
  onSelectBuilding,
  onHoverChange,
  resetSignal,
}) {
  const mountRef = useRef(null)
  const labelRefs = useRef({})
  const selectedIdRef = useRef(selectedBuildingId)
  const hoveredIdRef = useRef(null)
  const onSelectRef = useRef(onSelectBuilding)
  const onHoverRef = useRef(onHoverChange)
  const controlsRef = useRef(null)
  const cameraRef = useRef(null)
  const applyHighlightsRef = useRef(null)
  const requestRenderRef = useRef(null)

  selectedIdRef.current = selectedBuildingId
  onSelectRef.current = onSelectBuilding
  onHoverRef.current = onHoverChange

  // Reset camera when requested by parent
  useEffect(() => {
    if (!resetSignal) return
    if (!cameraRef.current || !controlsRef.current) return
    cameraRef.current.position.set(13.5, 13.2, 15.6)
    controlsRef.current.target.set(0, 0.2, 0.6)
    controlsRef.current.update()
    requestRenderRef.current?.()
  }, [resetSignal])

  // Re-apply mesh colors & trigger 1 frame only when selection changes
  useEffect(() => {
    applyHighlightsRef.current?.()
    requestRenderRef.current?.()
  }, [selectedBuildingId])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const mistTexture = createMistSkyTexture()
    scene.background = mistTexture

    const width = container.clientWidth || 640
    const height = container.clientHeight || 480

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(13.5, 13.2, 15.6)
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(0, 0.2, 0.6)
    controls.enableDamping = true
    controls.dampingFactor = 0.09
    controls.maxPolarAngle = Math.PI / 2.25
    controls.minPolarAngle = 0.25
    controls.minDistance = 9
    controls.maxDistance = 30
    controls.update()
    controlsRef.current = controls

    // Warm sunlit directional lighting paired with cool ambient sky fill
    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#DCE6EC', 1.08)
    scene.add(hemiLight)

    const sunLight = new THREE.DirectionalLight('#FFF9F0', 1.28)
    sunLight.position.set(14, 22, 12)
    sunLight.castShadow = true
    sunLight.shadow.mapSize.set(1024, 1024)
    sunLight.shadow.camera.near = 2
    sunLight.shadow.camera.far = 50
    sunLight.shadow.camera.left = -15
    sunLight.shadow.camera.right = 15
    sunLight.shadow.camera.top = 13
    sunLight.shadow.camera.bottom = -13
    sunLight.shadow.bias = -0.0006
    scene.add(sunLight)

    const fillLight = new THREE.DirectionalLight('#DCE6EC', 0.42)
    fillLight.position.set(-11, 8, -11)
    scene.add(fillLight)

    addCampusContext(scene)
    const records = createCampusModels()

    const ringGeo = new THREE.RingGeometry(0.92, 1.0, 48)
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#0D9488',
      side: THREE.DoubleSide,
    })
    const selectionRing = new THREE.Mesh(ringGeo, ringMat)
    selectionRing.rotation.x = -Math.PI / 2
    selectionRing.position.y = 0.03
    scene.add(selectionRing)

    const interactiveMeshes = []
    for (const id of Object.keys(records)) {
      const { group } = records[id]
      scene.add(group)
      group.traverse((obj) => {
        if (obj.isMesh) interactiveMeshes.push(obj)
      })
    }

    const applyHighlightStates = () => {
      const activeId = selectedIdRef.current
      const hoverId = hoveredIdRef.current

      for (const id of Object.keys(records)) {
        const isSelected = id === activeId
        const isHovered = id === hoverId && !isSelected

        records[id].group.traverse((obj) => {
          if (!obj.isMesh || !obj.material) return
          if (obj.userData.isPrimary) {
            if (isSelected) {
              obj.material.color.set(MATTE_COLORS.selected)
            } else if (isHovered) {
              obj.material.color.set(MATTE_COLORS.hover)
            } else {
              obj.material.color.set(obj.userData.baseColor)
            }
          } else if (isSelected && obj.userData.baseColor === MATTE_COLORS.roofMuted) {
            obj.material.color.set(MATTE_COLORS.selectedDark)
          } else {
            obj.material.color.set(obj.userData.baseColor)
          }
        })
      }

      if (activeId && records[activeId]) {
        const pos = BUILDING_BY_ID[activeId].position
        const radius = records[activeId].ringRadius
        selectionRing.visible = true
        selectionRing.scale.set(radius, radius, 1)
        selectionRing.position.set(pos[0], 0.035, pos[2])
      } else {
        selectionRing.visible = false
      }
    }
    applyHighlightsRef.current = applyHighlightStates

    // On-demand render loop: runs only while camera damps or scene changes
    const projVec = new THREE.Vector3()
    let frameId = 0
    let renderRequested = false

    const updateLabels = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      for (const b of BUILDINGS) {
        const el = labelRefs.current[b.id]
        const rec = records[b.id]
        if (!el || !rec) continue
        projVec.set(b.position[0], rec.labelHeight, b.position[2])
        projVec.project(camera)
        if (projVec.z > 1) {
          el.style.opacity = '0'
          continue
        }
        const x = (projVec.x * 0.5 + 0.5) * w
        const y = (-projVec.y * 0.5 + 0.5) * h
        el.style.opacity = '1'
        el.style.transform = `translate(-50%, -100%) translate(${x}px, ${y}px)`
      }
    }

    const renderFrame = () => {
      frameId = 0
      renderRequested = false
      const didMove = controls.update()
      renderer.render(scene, camera)
      updateLabels()
      if (didMove) {
        requestRender()
      }
    }

    const requestRender = () => {
      if (renderRequested) return
      renderRequested = true
      frameId = requestAnimationFrame(renderFrame)
    }
    requestRenderRef.current = requestRender

    controls.addEventListener('change', requestRender)

    // Pointer interaction with throttled hover raycasting
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let pointerDownPos = { x: 0, y: 0 }
    let isPointerDown = false
    let hoverRaf = 0

    const getHitBuildingId = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(interactiveMeshes, false)
      return hits.length > 0 ? hits[0].object.userData.buildingId : null
    }

    const onPointerDown = (e) => {
      isPointerDown = true
      pointerDownPos = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e) => {
      if (isPointerDown) return // Skip raycasting while orbiting
      const { clientX, clientY } = e
      if (hoverRaf) return
      hoverRaf = requestAnimationFrame(() => {
        hoverRaf = 0
        const hitId = getHitBuildingId(clientX, clientY)
        if (hitId !== hoveredIdRef.current) {
          hoveredIdRef.current = hitId
          onHoverRef.current?.(hitId)
          applyHighlightStates()
          requestRender()
        }
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab'
      })
    }

    const onPointerUp = (e) => {
      isPointerDown = false
      const dx = e.clientX - pointerDownPos.x
      const dy = e.clientY - pointerDownPos.y
      if (Math.hypot(dx, dy) > 6) return

      const hitId = getHitBuildingId(e.clientX, e.clientY)
      if (hitId) {
        onSelectRef.current(hitId)
      }
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointermove', onPointerMove)
    renderer.domElement.addEventListener('pointerup', onPointerUp)

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      requestRender()
    })
    resizeObserver.observe(container)

    applyHighlightStates()
    requestRender()

    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      if (hoverRaf) cancelAnimationFrame(hoverRaf)
      resizeObserver.disconnect()
      controls.removeEventListener('change', requestRender)
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      controls.dispose()
      mistTexture.dispose()
      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose()
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material?.dispose()
          }
        }
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      className="relative w-full h-[440px] sm:h-[510px]"
      style={{ background: 'linear-gradient(180deg, #F8FAFC 0%, #E6EEF2 100%)' }}
    >
      <div ref={mountRef} className="w-full h-full" />

      {BUILDINGS.map((b) => {
        const isSelected = b.id === selectedBuildingId
        const count = buildingStats[b.id]?.total || 0
        return (
          <button
            key={b.id}
            ref={(el) => {
              labelRefs.current[b.id] = el
            }}
            type="button"
            onClick={() => onSelectBuilding(b.id)}
            className={`absolute top-0 left-0 px-2.5 py-1 rounded-full text-[11px] font-medium border shadow-sm transition-colors whitespace-nowrap select-none ${
              isSelected
                ? 'bg-[#0D9488] text-white border-[#0D9488]'
                : 'bg-[#FFFFFF]/95 text-[#0F172A] border-[#E2E8F0] hover:border-[#0D9488]'
            }`}
          >
            {b.name}
            {count > 0 && (
              <span
                className={`ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-[#F1F5F9] text-[#475569]'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
