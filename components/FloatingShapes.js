import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SHAPES_COUNT = 50;
const COLORS = [0x6366f1, 0x8b5cf6, 0xd946ef, 0xec4899, 0xf43f5e];

function getRandomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

function getRandomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

function getRandomNonZeroInRange(min, max, minAbs = 0.003) {
  let value = 0;
  while (Math.abs(value) < minAbs) {
    value = Math.random() * (max - min) + min;
  }
  return value;
}

function getRandomFloatSpeed(min = 0.18, max = 0.5) {
  let value = 0;
  while (value < min) {
    value = Math.random() * (max - min) + min;
  }
  return value;
}

function createGeometry(type) {
  switch (type) {
    case 'pyramid':
      return new THREE.ConeGeometry(0.22, 0.32, 4);
    case 'cube':
      return new THREE.BoxGeometry(0.28, 0.28, 0.28);
    case 'sphere':
      return new THREE.SphereGeometry(0.22, 18, 18);
    case 'cylinder':
      return new THREE.CylinderGeometry(0.16, 0.16, 0.32, 18);
    case 'octahedron':
      return new THREE.OctahedronGeometry(0.22);
    case 'torus':
      return new THREE.TorusGeometry(0.19, 0.06, 16, 32);
    default:
      return new THREE.BoxGeometry(0.28, 0.28, 0.28);
  }
}

function randomPositionInView(camera, z = 0) {
  // Distribuye en el área visible de la cámara (con margen)
  const margin = 0.5;
  const aspect = camera.aspect;
  const vFov = (camera.fov * Math.PI) / 180;
  const height = 2 * Math.tan(vFov / 2) * (camera.position.z - z);
  const width = height * aspect;
  return new THREE.Vector3(
    (Math.random() - 0.5) * (width - margin),
    (Math.random() - 0.5) * (height - margin),
    z
  );
}

const FloatingShapes = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current; // Store ref in variable for cleanup

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mount.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const pointLight = new THREE.PointLight(0xffffff, 0.7);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Geometric shapes
    const shapeTypes = ['pyramid', 'cube', 'sphere', 'cylinder', 'octahedron', 'torus'];
    const objects = [];
    for (let i = 0; i < SHAPES_COUNT; i++) {
      const type = shapeTypes[i % shapeTypes.length];
      const geometry = createGeometry(type);
      const material = new THREE.MeshBasicMaterial({
        color: getRandomColor(),
        wireframe: true,
        transparent: true,
        opacity: 0.7,
      });
      // Distribución inicial dentro del área visible
      const initialPos = randomPositionInView(camera, 0);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData = {
        originalPosition: initialPos.clone(),
        floatRadius: getRandomInRange(0.22, 0.32),
        floatSpeed: getRandomFloatSpeed(0.18, 0.5),
        floatPhase: Math.random() * Math.PI * 2,
        rotationSpeed: {
          x: getRandomNonZeroInRange(-0.012, 0.012, 0.003),
          y: getRandomNonZeroInRange(-0.012, 0.012, 0.003),
          z: getRandomNonZeroInRange(-0.012, 0.012, 0.003),
        },
        velocity: new THREE.Vector3(),
        radius: 0.28, // Para colisiones
      };
      mesh.position.copy(mesh.userData.originalPosition);
      scene.add(mesh);
      objects.push(mesh);
    }

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      const time = Date.now() * 0.0008;

      // Movimiento y repulsión
      for (let i = 0; i < objects.length; i++) {
        const obj = objects[i];
        const { originalPosition, floatRadius, floatSpeed, floatPhase, rotationSpeed, velocity, radius } = obj.userData;
        // Circular float
        const angle = time * floatSpeed + floatPhase;
        const target = originalPosition.clone();
        target.x += Math.cos(angle) * floatRadius;
        target.y += Math.sin(angle) * floatRadius;
        // Repulsión por mouse (más suave)
        const distMouse = obj.position.distanceTo(target);
        if (distMouse < 2.2) {
          const repulse = obj.position.clone().sub(target).normalize().multiplyScalar(0.08 / (distMouse + 0.1));
          velocity.add(repulse);
        }
        // Colisiones entre objetos (más suave)
        for (let j = 0; j < objects.length; j++) {
          if (i === j) continue;
          const other = objects[j];
          const minDist = radius + other.userData.radius;
          const dist = obj.position.distanceTo(other.position);
          if (dist < minDist * 0.95) {
            const push = obj.position.clone().sub(other.position).normalize().multiplyScalar((minDist - dist) * 0.015);
            velocity.add(push);
          }
        }
        // Suavizado y retorno a la órbita (más fuerte)
        velocity.add(target.sub(obj.position).multiplyScalar(0.025));
        // Mayor fricción
        velocity.multiplyScalar(0.96);
        // Limita la velocidad máxima
        const maxVel = 0.08;
        if (velocity.length() > maxVel) {
          velocity.setLength(maxVel);
        }
        obj.position.add(velocity);
        // Rotación
        obj.rotation.x += rotationSpeed.x;
        obj.rotation.y += rotationSpeed.y;
        obj.rotation.z += rotationSpeed.z;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      mount?.removeChild(renderer.domElement);
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};

export default FloatingShapes; 