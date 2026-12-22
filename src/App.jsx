import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  Phone,
  Sparkles,
  ExternalLink,
  SlidersHorizontal,
  Plus,
  X,
  FolderGit2,
  Trash2,
} from "lucide-react";

/**
 * Resume & Portfolio Data
 * All factual details come directly from ANTONY RICKY PONG D's profile.
 */
const SKILL_FILTERS = [
  "All",
  "Java",
  "Python",
  "Full Stack",
  "React.js",
  "Node.js",
  "Express.js",
  "MySQL",
  "MongoDB",
  "Machine Learning",
];

const SKILL_ENERGY_MAP = {
  All: { hueShift: 0.0, energy: 1.0, accentMix: 0.16 },
  Java: { hueShift: -0.05, energy: 1.15, accentMix: 0.24 },
  Python: { hueShift: 0.06, energy: 1.2, accentMix: 0.28 },
  "Full Stack": { hueShift: 0.02, energy: 1.25, accentMix: 0.3 },
  "React.js": { hueShift: 0.08, energy: 1.18, accentMix: 0.26 },
  "Node.js": { hueShift: -0.08, energy: 1.12, accentMix: 0.22 },
  "Express.js": { hueShift: -0.03, energy: 1.1, accentMix: 0.2 },
  MySQL: { hueShift: 0.1, energy: 1.08, accentMix: 0.22 },
  MongoDB: { hueShift: -0.1, energy: 1.16, accentMix: 0.25 },
  "Machine Learning": { hueShift: 0.04, energy: 1.38, accentMix: 0.38 },
};

const RESUME_PROJECTS = [
  {
    code: "01",
    name: "Farming Products Selling System",
    stack: "Java / MySQL",
    tags: ["Java", "MySQL", "Full Stack"],
    summary:
      "Developed an agricultural e-commerce platform supporting four user roles: farmers, traders, admins and end users.",
    features: [
      "Profile management.",
      "Product listing.",
      "Equipment rental.",
      "Transaction monitoring.",
      "Admin reporting.",
      "Optimized MySQL queries.",
      "Object-Oriented Programming principles.",
    ],
  },
  {
    code: "02",
    name: "Fitness Tracker",
    stack: "MongoDB / Express.js / React.js / Node.js",
    tags: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Full Stack",
    ],
    summary:
      "Developed a full-stack fitness application for workout logging, fitness tracking and calorie estimation.",
    features: [
      "JWT authentication.",
      "Real-time updates.",
      "Workout categorization.",
      "RESTful APIs.",
      "React hooks and state management.",
    ],
  },
  {
    code: "03",
    name: "Banking Churn Customer Prediction",
    stack: "Python / Scikit-learn / XGBoost",
    tags: ["Python", "Machine Learning"],
    summary:
      "Developed a machine learning pipeline using a 10,000-record banking dataset.",
    features: [
      "Evaluated KNN, Decision Trees, Random Forest and XGBoost.",
      "Performed data cleaning and feature engineering.",
      "Achieved 86% accuracy using Random Forest.",
      "Evaluated using precision, recall and F1-score.",
    ],
  },
];

const TECHNICAL_SKILLS = [
  {
    group: "Programming",
    items: "Java, Python, C, JavaScript, HTML, CSS.",
    tags: ["Java", "Python"],
  },
  {
    group: "Frontend",
    items: "React.js, Bootstrap, Responsive Web Design.",
    tags: ["React.js", "Full Stack"],
  },
  {
    group: "Backend",
    items: "Node.js, Express.js, REST APIs.",
    tags: ["Node.js", "Express.js", "Full Stack"],
  },
  {
    group: "Databases",
    items: "MySQL, MongoDB.",
    tags: ["MySQL", "MongoDB", "Full Stack"],
  },
  {
    group: "Machine Learning",
    items:
      "Scikit-learn, XGBoost, KNN, Decision Trees, Random Forest, Pandas, Google Colab.",
    tags: ["Python", "Machine Learning"],
  },
  {
    group: "UI/UX Design",
    items:
      "User Interface Design, User Experience Design, Wireframing, Prototyping, Typography, Color Theory, Responsive Design, User Flow Design, Figma, Canva.",
    tags: ["All"],
  },
  {
    group: "Development Tools",
    items:
      "Git, GitHub, Visual Studio Code, Apache NetBeans, Cisco Packet Tracer.",
    tags: ["All"],
  },
];

const CUSTOM_PROJECTS_STORAGE_KEY = "antony_portfolio_custom_projects_v1";

/**
 * Custom GLSL Shaders for Sculpted Twisted Hollow Ring Particle Cloud
 */
const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uAccentMix;
  uniform float uHueShift;
  uniform vec2 uPointer;
  uniform float uPointerStrength;
  uniform float uPixelRatio;

  attribute float aSeed;
  attribute float aRadiusOffset;
  attribute float aAccentWeight;

  varying vec3 vColor;
  varying float vAlpha;

  // Deterministic 3D hash noise helper
  float hash(float n) {
    return fract(sin(n) * 43758.5453123);
  }

  vec3 rotateY(vec3 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  vec3 rotateX(vec3 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  }

  void main() {
    // Base position is already sculpted along a twisted hollow torus-knot ribbon
    vec3 basePos = position;

    float t = uTime * 0.24 * uEnergy;
    float twistPhase = aSeed * 6.2831853 + uTime * 0.32;

    // Subtle breathing & ribbon curl
    vec3 radialDir = normalize(vec3(basePos.x, basePos.y * 0.75, basePos.z) + vec3(0.0001));
    float shellWave = sin(twistPhase * 2.0 + length(basePos) * 1.4) * 0.12 * aRadiusOffset;
    vec3 sculpted = basePos + radialDir * shellWave;

    // Secondary micro-turbulence in GLSL
    sculpted.x += sin(uTime * 0.55 + aSeed * 19.0) * 0.045;
    sculpted.y += cos(uTime * 0.48 + aSeed * 27.0) * 0.045;
    sculpted.z += sin(uTime * 0.52 + aSeed * 31.0) * 0.045;

    // Fluid cursor/touch disturbance in clip-aligned space
    vec3 pointerWorld = vec3(uPointer.x * 4.4, uPointer.y * 2.8, 0.8);
    vec3 toParticle = sculpted - pointerWorld;
    float dist = length(toParticle);
    float radius = 2.05;
    float falloff = smoothstep(radius, 0.0, dist);

    vec3 pushDir = normalize(toParticle + vec3(0.0001));
    vec3 swirlDir = normalize(cross(pushDir, vec3(0.0, 0.0, 1.0)) + vec3(0.0001));

    // Spring displacement: push outward + swirl tangentially, smoothly returning to sculpted
    vec3 displacement = (pushDir * 1.15 + swirlDir * 0.55) * falloff * falloff * uPointerStrength;
    vec3 finalPos = sculpted + displacement;

    // Slow global studio rotation
    finalPos = rotateY(finalPos, t * 0.55);
    finalPos = rotateX(finalPos, sin(t * 0.35) * 0.28);

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective point sizing with mobile-safe clamp
    float distFactor = 1.0 / max(0.75, -mvPosition.z);
    float baseSize = mix(1.2, 2.7, hash(aSeed * 101.0));
    float disturbanceBoost = 1.0 + falloff * 0.85 * uPointerStrength;
    gl_PointSize = clamp(baseSize * distFactor * uPixelRatio * 14.5 * disturbanceBoost, 1.0, 7.5);

    // Palette: pure white, cool grey, sparse lavender (#aa88ff) highlights
    vec3 greyTone = mix(vec3(0.36), vec3(0.96), hash(aSeed * 73.0));
    vec3 lavender = vec3(0.666, 0.533, 1.0); // #aa88ff

    // Subtle hue shift based on active skill chip
    lavender = mix(
      lavender,
      vec3(
        clamp(lavender.r + uHueShift * 0.45, 0.35, 1.0),
        clamp(lavender.g - abs(uHueShift) * 0.2, 0.35, 0.9),
        clamp(lavender.b + uHueShift * 0.25, 0.5, 1.0)
      ),
      0.55
    );

    float highlightMask = smoothstep(0.66, 0.98, aAccentWeight + falloff * 0.24 * uPointerStrength);
    float mixFactor = clamp(highlightMask * (uAccentMix * 2.4), 0.0, 0.92);

    vColor = mix(greyTone, lavender, mixFactor);
    vAlpha = clamp((0.35 + 0.55 * hash(aSeed * 53.0)) * (0.85 + 0.25 * falloff), 0.18, 0.95);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp core with subtle studio glow
    float core = smoothstep(0.5, 0.06, d);
    float halo = smoothstep(0.5, 0.2, d) * 0.35;
    float alpha = (core + halo) * vAlpha;

    gl_FragColor = vec4(vColor * (1.0 + core * 0.22), alpha);
  }
`;

/**
 * Generates a sculpted, twisted hollow ring / torus-knot-like ribbon point cloud.
 */
function buildSculptedRingGeometry(count) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const radiusOffsets = new Float32Array(count);
  const accentWeights = new Float32Array(count);

  const p = 2; // torus knot windings
  const q = 3;

  for (let i = 0; i < count; i++) {
    const seed = Math.random();
    const u = (i / count) * Math.PI * 2 * p + (Math.random() - 0.5) * 0.08;
    const tubeAngle = Math.random() * Math.PI * 2;

    // Hollow shell bias (concentrated near outer/inner ribbon skin)
    const shell = Math.pow(Math.random(), 0.55);
    const tubeRadius = 0.42 + shell * 0.58;

    // Base torus-knot spine
    const r = 1.95 + 0.58 * Math.cos(q * u);
    const sx = r * Math.cos(p * u);
    const sy = r * Math.sin(p * u);
    const sz = 0.68 * Math.sin(q * u);

    // Local ribbon cross-section twist
    const twist = u * 1.5;
    const localX = Math.cos(tubeAngle + twist) * tubeRadius * 1.25;
    const localY = Math.sin(tubeAngle + twist) * tubeRadius * 0.58;
    const localZ = Math.sin(tubeAngle * 2.0 - twist) * tubeRadius * 0.72;

    const i3 = i * 3;
    positions[i3] = sx + localX;
    positions[i3 + 1] = sy + localY;
    positions[i3 + 2] = sz + localZ;

    seeds[i] = seed;
    radiusOffsets[i] = shell;
    accentWeights[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute("aRadiusOffset", new THREE.BufferAttribute(radiusOffsets, 1));
  geometry.setAttribute("aAccentWeight", new THREE.BufferAttribute(accentWeights, 1));
  return geometry;
}

/**
 * Full-screen Three.js WebGL Particle Canvas with cursor/touch fluid disturbance,
 * subtle camera parallax, context-loss recovery, and clean unmount disposal.
 */
function ParticleHeroCanvas({ activeFilter, onContextStatus }) {
  const containerRef = useRef(null);
  const pointerTargetRef = useRef({ x: 0, y: 0, active: 0 });
  const pointerSmoothRef = useRef({ x: 0, y: 0, active: 0 });
  const energyTargetRef = useRef(SKILL_ENERGY_MAP.All);

  useEffect(() => {
    energyTargetRef.current = SKILL_ENERGY_MAP[activeFilter] || SKILL_ENERGY_MAP.All;
  }, [activeFilter]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile =
      window.matchMedia("(max-width: 767px)").matches ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const particleCount = isMobile ? 16000 : 42000;

    let renderer;
    let scene;
    let camera;
    let points;
    let geometry;
    let material;
    let rafId = 0;
    let disposed = false;

    const uniforms = {
      uTime: { value: 0 },
      uEnergy: { value: 1.0 },
      uAccentMix: { value: 0.16 },
      uHueShift: { value: 0.0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: 0.0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2) },
    };

    try {
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x000000);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
      camera.position.set(0, 0, 6.2);

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: isMobile ? "low-power" : "high-performance",
        alpha: false,
      });
      renderer.setPixelRatio(uniforms.uPixelRatio.value);
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      geometry = buildSculptedRingGeometry(particleCount);
      material = new THREE.ShaderMaterial({
        vertexShader: PARTICLE_VERTEX_SHADER,
        fragmentShader: PARTICLE_FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);
      onContextStatus?.("active");
    } catch (err) {
      onContextStatus?.("fallback");
      return;
    }

    const canvasEl = renderer.domElement;

    const handleContextLost = (event) => {
      event.preventDefault();
      cancelAnimationFrame(rafId);
      onContextStatus?.("lost");
    };

    const handleContextRestored = () => {
      onContextStatus?.("active");
      rafId = requestAnimationFrame(animate);
    };

    canvasEl.addEventListener("webglcontextlost", handleContextLost, false);
    canvasEl.addEventListener("webglcontextrestored", handleContextRestored, false);

    const updatePointerFromClient = (clientX, clientY, active = 1) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      pointerTargetRef.current = { x: nx, y: ny, active };
    };

    const onPointerMove = (e) => updatePointerFromClient(e.clientX, e.clientY, 1);
    const onPointerLeave = () => {
      pointerTargetRef.current.active = 0;
    };
    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY, 1.15);
      }
    };
    const onTouchEnd = () => {
      pointerTargetRef.current.active = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    const onResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      uniforms.uPixelRatio.value = Math.min(
        window.devicePixelRatio || 1,
        isMobile ? 1.5 : 2
      );
      renderer.setPixelRatio(uniforms.uPixelRatio.value);
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const targetCfg = energyTargetRef.current;

      // Smooth pointer spring-back
      const pTarget = pointerTargetRef.current;
      const pSmooth = pointerSmoothRef.current;
      pSmooth.x += (pTarget.x - pSmooth.x) * 0.08;
      pSmooth.y += (pTarget.y - pSmooth.y) * 0.08;
      pSmooth.active += (pTarget.active - pSmooth.active) * 0.05;

      uniforms.uTime.value = elapsed;
      uniforms.uEnergy.value += (targetCfg.energy - uniforms.uEnergy.value) * 0.05;
      uniforms.uAccentMix.value +=
        (targetCfg.accentMix - uniforms.uAccentMix.value) * 0.06;
      uniforms.uHueShift.value +=
        (targetCfg.hueShift - uniforms.uHueShift.value) * 0.06;
      uniforms.uPointer.value.set(pSmooth.x, pSmooth.y);
      uniforms.uPointerStrength.value = pSmooth.active;

      // Subtle camera parallax following cursor/touch
      camera.position.x += (pSmooth.x * 0.55 - camera.position.x) * 0.045;
      camera.position.y += (pSmooth.y * 0.38 - camera.position.y) * 0.045;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", onResize);
      canvasEl.removeEventListener("webglcontextlost", handleContextLost);
      canvasEl.removeEventListener("webglcontextrestored", handleContextRestored);

      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
    };
  }, [onContextStatus]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full bg-black"
    />
  );
}

/**
 * Software Project Card for Antony's actual builds (and user-added localStorage projects)
 */
function SoftwareProjectCard({ project, isHighlighted, onDelete }) {
  return (
    <article
      className={`overflow-hidden border transition-colors duration-300 ${
        isHighlighted
          ? "border-[var(--accent)] bg-[#141022]/85 shadow-[0_0_24px_rgba(170,136,255,0.18)]"
          : "border-[var(--accent)]/40 bg-[#0b0a10]/85 hover:border-[var(--accent)]"
      } backdrop-blur-md`}
    >
      <div className="flex items-center justify-between border-b border-[var(--line)] bg-black/65 px-3.5 py-2">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]">
          <span className="inline-flex items-center gap-1 border border-[var(--accent)]/50 bg-[var(--accent)]/15 px-1.5 py-0.5 text-[9px] text-[var(--accent)]">
            <FolderGit2 className="h-2.5 w-2.5" />
            PROJECT {project.code}
          </span>
          {project.isCustom && (
            <span className="border border-white/20 bg-[var(--chip)] px-1.5 py-0.5 text-[9px] text-[var(--text)]">
              CUSTOM
            </span>
          )}
        </div>
        {project.isCustom && onDelete && (
          <button
            type="button"
            onClick={() => onDelete(project.id)}
            aria-label={`Delete ${project.name}`}
            className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.14em] text-[var(--muted)] hover:text-red-400"
          >
            <Trash2 className="h-3 w-3" />
            Remove
          </button>
        )}
      </div>

      <div className="p-3.5">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
          {project.code} — {project.name}
        </h3>
        <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
          {project.stack}
        </p>
        <p className="mt-2 text-[11px] leading-relaxed text-[var(--text)]">
          {project.summary}
        </p>

        {project.features?.length > 0 && (
          <ul className="mt-2.5 space-y-1 border-t border-[var(--line)]/80 pt-2 text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
            {project.features.map((feat) => (
              <li key={feat}>- {feat}</li>
            ))}
          </ul>
        )}

        {project.repoUrl && (
          <div className="mt-3 pt-1">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-[var(--line)] bg-[var(--chip)] px-2 py-1 text-[9px] uppercase tracking-[0.16em] text-white hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Repository
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

/**
 * Modal/Form for adding a new software project persisted to localStorage.
 */
function AddProjectModal({ isOpen, onClose, onAddProject, nextCode }) {
  const [name, setName] = useState("");
  const [stack, setStack] = useState("");
  const [summary, setSummary] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [selectedTags, setSelectedTags] = useState(["Full Stack"]);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const toggleTag = (tag) => {
    if (tag === "All") return;
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedStack = stack.trim();
    const trimmedSummary = summary.trim();

    if (!trimmedName || !trimmedStack || !trimmedSummary) {
      setError("Project title, tech stack, and summary are required.");
      return;
    }

    const features = featuresText
      .split("\n")
      .map((line) => line.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);

    let safeUrl = "";
    if (repoUrl.trim()) {
      try {
        const parsed = new URL(repoUrl.trim());
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
          safeUrl = parsed.toString();
        }
      } catch {
        setError("Repository URL must start with http:// or https://.");
        return;
      }
    }

    onAddProject({
      id: `custom-${Date.now()}`,
      code: nextCode,
      name: trimmedName,
      stack: trimmedStack,
      summary: trimmedSummary,
      features,
      repoUrl: safeUrl,
      tags: selectedTags.length > 0 ? selectedTags : ["Full Stack"],
      isCustom: true,
    });

    setName("");
    setStack("");
    setSummary("");
    setFeaturesText("");
    setRepoUrl("");
    setSelectedTags(["Full Stack"]);
    setError("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-lg border border-[var(--accent)]/60 bg-[#08080c] p-5 text-[var(--text)] shadow-[0_0_40px_rgba(170,136,255,0.2)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
          <div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-[var(--accent)]">
              LOCALSTORAGE SHOWCASE
            </p>
            <h2
              id="add-project-title"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              + Add Project ({nextCode})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="border border-[var(--line)] bg-[var(--chip)] p-1.5 text-[var(--muted)] hover:border-[var(--accent)] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-[11px]">
          {error && (
            <p className="border border-red-500/60 bg-red-950/40 px-2.5 py-1.5 text-[10px] uppercase text-red-200">
              {error}
            </p>
          )}

          <div>
            <label className="block text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Project Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Smart Inventory Engine"
              className="mt-1 w-full border border-[var(--line)] bg-[#121216] px-2.5 py-1.5 text-white outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Tech Stack *
            </label>
            <input
              type="text"
              value={stack}
              onChange={(e) => setStack(e.target.value)}
              placeholder="e.g., React.js / Node.js / MySQL"
              className="mt-1 w-full border border-[var(--line)] bg-[#121216] px-2.5 py-1.5 text-white outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Summary *
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Concise description of what you built and the problem it solves."
              className="mt-1 w-full border border-[var(--line)] bg-[#121216] px-2.5 py-1.5 text-white outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Key Features (one per line)
            </label>
            <textarea
              rows={3}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder={"RESTful APIs\nRole-based access control\nAutomated reporting"}
              className="mt-1 w-full border border-[var(--line)] bg-[#121216] px-2.5 py-1.5 text-white outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Repository / Demo URL (optional)
            </label>
            <input
              type="url"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/..."
              className="mt-1 w-full border border-[var(--line)] bg-[#121216] px-2.5 py-1.5 text-white outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <span className="block text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Skill Filter Tags
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SKILL_FILTERS.filter((t) => t !== "All").map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`border px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white"
                        : "border-[var(--line)] bg-[var(--chip)] text-[var(--muted)]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[var(--line)] pt-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="border border-[var(--accent)] bg-[var(--accent)]/20 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-white hover:bg-[var(--accent)]/35"
            >
              Save Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/**
 * Circular SVG Logo with Star Symbol
 */
function BrandStarLogo() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="18"
        cy="18"
        r="16.5"
        stroke="rgba(221,221,221,0.35)"
        strokeWidth="1"
      />
      <path
        d="M18 6.5L20.4 15.6L29.5 18L20.4 20.4L18 29.5L15.6 20.4L6.5 18L15.6 15.6L18 6.5Z"
        fill="#aa88ff"
        fillOpacity="0.9"
      />
      <circle cx="18" cy="18" r="2.2" fill="#000000" />
    </svg>
  );
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [contextStatus, setContextStatus] = useState("active");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [customProjects, setCustomProjects] = useState(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_PROJECTS_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Profile URLs for LinkedIn & GitHub
  const [linkedinUrl, setLinkedinUrl] = useState(
    "https://www.linkedin.com/in/antony-ricky-pong-d-886298353"
  );
  const [githubUrl, setGithubUrl] = useState("https://github.com/Antony-16");
  const [editingLinks, setEditingLinks] = useState(false);

  // Persist custom projects to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        CUSTOM_PROJECTS_STORAGE_KEY,
        JSON.stringify(customProjects)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [customProjects]);

  // Sync document title & meta description
  const allSoftwareProjects = useMemo(
    () => [...RESUME_PROJECTS, ...customProjects],
    [customProjects]
  );

  const matchesFilter = (tags = []) => {
    if (activeFilter === "All") return true;
    return tags.includes(activeFilter);
  };

  const nextProjectCode = useMemo(() => {
    const nextNum = allSoftwareProjects.length + 1;
    return String(nextNum).padStart(2, "0");
  }, [allSoftwareProjects.length]);

  const handleAddProject = (newProject) => {
    setCustomProjects((prev) => [...prev, newProject]);
  };

  const handleDeleteCustomProject = (id) => {
    setCustomProjects((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("antonyrickypong@gmail.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div
      style={{
        "--accent": "#aa88ff",
        "--text": "#dddddd",
        "--muted": "#8a8a8a",
        "--chip": "#1c1c1c",
        "--line": "#2a2a2a",
      }}
      className="relative min-h-screen w-full overflow-x-hidden bg-black font-mono text-[var(--text)] selection:bg-[var(--accent)]/30 selection:text-white"
    >
      {/* Full-screen GPU Particle Cloud */}
      <ParticleHeroCanvas
        activeFilter={activeFilter}
        onContextStatus={setContextStatus}
      />

      {/* Subtle vignette for text legibility without hiding the particle cloud */}
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.68)_100%)]" />

      {/* Top Bar: Brand Header (Top-Left) & 07 Counter (Top-Right) */}
      <header className="relative z-20 flex items-start justify-between px-4 pt-4 md:px-7 md:pt-6">
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <BrandStarLogo />
            <div>
              <h1 className="text-sm font-semibold uppercase tracking-[0.28em] text-white drop-shadow-[0_0_12px_rgba(170,136,255,0.35)] md:text-base">
                ANTONY RICKY PONG D
              </h1>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
                Software Engineer
              </p>
            </div>
          </div>

          {/* Interactive Skill Filter Chips (Desktop only per responsive spec) */}
          <nav
            aria-label="Skill filter chips"
            className="hidden max-w-xl flex-wrap gap-1.5 md:flex"
          >
            {SKILL_FILTERS.map((chip) => {
              const selected = activeFilter === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setActiveFilter(chip)}
                  className={`border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] transition-all duration-200 ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white shadow-[0_0_14px_rgba(170,136,255,0.28)]"
                      : "border-[var(--line)] bg-[var(--chip)]/85 text-[var(--muted)] hover:border-[var(--accent)]/60 hover:text-[var(--text)]"
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Circular Counter: 07 */}
        <div className="flex items-center gap-2.5">
          {contextStatus !== "active" && (
            <span className="border border-[var(--line)] bg-black/80 px-2 py-1 text-[9px] uppercase tracking-[0.16em] text-[var(--accent)]">
              WEBGL {contextStatus.toUpperCase()}
            </span>
          )}
          <div
            aria-label="Studio index 07"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-black/75 text-[11px] tracking-[0.18em] text-white shadow-[0_0_18px_rgba(170,136,255,0.16)] backdrop-blur-md"
          >
            07
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-6 px-4 pb-10 pt-[46vh] md:grid-cols-12 md:items-start md:gap-8 md:px-7 md:pb-12 md:pt-8">
        {/* Left-Side Software Projects Showcase (Desktop) */}
        <section
          aria-label="Software projects showcase"
          className="hidden md:col-span-4 md:block lg:col-span-4"
        >
          <div className="max-h-[74vh] space-y-3 overflow-y-auto pr-1">
            <div className="flex items-center justify-between border-b border-[var(--line)] bg-black/75 px-3 py-2 backdrop-blur-md">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                SOFTWARE PROJECTS ({allSoftwareProjects.length})
              </h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-1 border border-[var(--accent)]/60 bg-[var(--accent)]/15 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-[var(--accent)]/30"
              >
                <Plus className="h-2.5 w-2.5" />
                Add Project
              </button>
            </div>

            {allSoftwareProjects.map((project) => (
              <SoftwareProjectCard
                key={project.id || project.code}
                project={project}
                isHighlighted={
                  activeFilter !== "All" && matchesFilter(project.tags)
                }
                onDelete={handleDeleteCustomProject}
              />
            ))}
          </div>
        </section>

        {/* Center Spacer so the sculpted WebGL ring stays visible */}
        <div className="hidden lg:col-span-3 lg:block" />

        {/* Right-Side Personal Information Column */}
        <aside
          aria-label="Personal information and resume"
          className="md:col-span-8 lg:col-span-5"
        >
          <div className="max-h-[74vh] space-y-6 overflow-y-auto border border-[var(--line)] bg-black/72 p-4 backdrop-blur-md md:p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0.55, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.55, y: -4 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 text-[11px] uppercase leading-relaxed tracking-[0.1em]"
              >
                {/* [ABOUT] */}
                <section className="space-y-1.5 border-b border-[var(--line)] pb-4">
                  <h2 className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)]">
                    [ABOUT]
                  </h2>
                  <p className="font-semibold text-white">ANTONY RICKY PONG D</p>
                  <p className="text-[var(--text)]">
                    Software Engineer / Full Stack Developer
                  </p>
                  <p className="text-[var(--muted)]">
                    Integrated M.Tech Computer Science &amp; Engineering graduate
                    from Vellore Institute of Technology, in collaboration with
                    Virtusa.
                  </p>
                  <p className="text-[var(--muted)]">
                    10 months of industry experience as a Technology Intern at
                    Virtusa Consulting Services.
                  </p>
                  <p className="text-[var(--text)]">
                    Passionate about developing innovative applications, building
                    responsive interfaces and solving real-world problems through
                    technology.
                  </p>
                </section>

                {/* [EDUCATION] */}
                <section className="space-y-2 border-b border-[var(--line)] pb-4">
                  <h2 className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)]">
                    [EDUCATION]
                  </h2>
                  <div className="space-y-0.5">
                    <p className="font-medium text-white">
                      Vellore Institute of Technology, Vellore
                    </p>
                    <p className="text-[var(--text)]">
                      Integrated M.Tech — Computer Science &amp; Engineering
                    </p>
                    <p className="text-[var(--muted)]">2021 – 2026</p>
                    <p className="text-[var(--accent)]">CGPA: 6.63</p>
                  </div>
                  <div className="space-y-0.5 pt-1">
                    <p className="font-medium text-white">
                      Mount Zion Matriculation Higher Secondary School,
                      Pudukkottai
                    </p>
                    <p className="text-[var(--text)]">
                      Higher Secondary — 82%
                    </p>
                    <p className="text-[var(--muted)]">2020 – 2021</p>
                    <p className="text-[var(--text)]">SSLC — 75%</p>
                    <p className="text-[var(--muted)]">2018 – 2019</p>
                  </div>
                </section>

                {/* [EXPERIENCE] */}
                <section className="space-y-1.5 border-b border-[var(--line)] pb-4">
                  <h2 className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)]">
                    [EXPERIENCE]
                  </h2>
                  <p className="font-medium text-white">
                    Virtusa Consulting Services Pvt Ltd
                  </p>
                  <p className="text-[var(--text)]">Technology Intern</p>
                  <p className="text-[var(--muted)]">Chennai, India</p>
                  <p className="text-[var(--muted)]">August 2025 – June 2026</p>
                  <ul className="mt-1.5 space-y-1 text-[var(--text)]">
                    <li>
                      - Gained 10 months of industry exposure in software
                      engineering.
                    </li>
                    <li>
                      - Collaborated with engineering teams on technology
                      projects.
                    </li>
                    <li>
                      - Participated in the M.Tech–Virtusa industry collaboration
                      program.
                    </li>
                    <li>
                      - Developed knowledge of SDLC and professional coding
                      standards.
                    </li>
                    <li>
                      - Worked with enterprise-level tools and workflows.
                    </li>
                  </ul>
                </section>

                {/* [TECHNICAL SKILLS] */}
                <section className="space-y-2 border-b border-[var(--line)] pb-4">
                  <h2 className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)]">
                    [TECHNICAL SKILLS]
                  </h2>
                  <div className="space-y-1.5">
                    {TECHNICAL_SKILLS.map((skill) => {
                      const highlighted =
                        activeFilter !== "All" && matchesFilter(skill.tags);
                      return (
                        <div
                          key={skill.group}
                          className={`px-2 py-1 transition-colors ${
                            highlighted
                              ? "border-l-2 border-[var(--accent)] bg-[var(--accent)]/10 text-white"
                              : "text-[var(--muted)]"
                          }`}
                        >
                          <span className="text-white">{skill.group}: </span>
                          <span>{skill.items}</span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* [INTERNSHIP & CERTIFICATIONS] */}
                <section className="space-y-1.5 border-b border-[var(--line)] pb-4">
                  <h2 className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)]">
                    [INTERNSHIP &amp; CERTIFICATIONS]
                  </h2>
                  <p className="font-medium text-white">
                    Full Stack Development Summer Internship — Imarticus
                  </p>
                  <p className="text-[var(--muted)]">June 2024 – July 2024</p>
                  <p className="text-[var(--text)]">
                    Hands-on training in React, Node.js and MongoDB.
                  </p>
                  <div className="pt-1 text-[var(--muted)]">
                    <p className="text-white">Certifications:</p>
                    <p>- Exploratory Data Analysis — Infosys Springboard.</p>
                    <p>- Networking Basics — Cisco Networking Academy.</p>
                  </div>
                </section>

                {/* [CONTACT] */}
                <section className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)]">
                      [CONTACT]
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingLinks((prev) => !prev)}
                      className="flex items-center gap-1 border border-[var(--line)] bg-[var(--chip)] px-2 py-0.5 text-[9px] text-[var(--text)] hover:border-[var(--accent)]"
                    >
                      <SlidersHorizontal className="h-2.5 w-2.5" />
                      {editingLinks ? "Done" : "Set URLs"}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="mailto:antonyrickypong@gmail.com"
                      className="inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1.5 lowercase text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      antonyrickypong@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 border border-[var(--line)] bg-black px-2 py-1.5 text-[10px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--accent)]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <a
                      href="tel:+916381856865"
                      className="inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1.5 text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      +91 6381856865
                    </a>
                  </div>

                  {editingLinks ? (
                    <div className="space-y-2 border border-[var(--line)] bg-black/80 p-2.5">
                      <div>
                        <label className="block text-[9px] text-[var(--muted)]">
                          LinkedIn Profile URL
                        </label>
                        <input
                          type="url"
                          value={linkedinUrl}
                          onChange={(e) => setLinkedinUrl(e.target.value)}
                          placeholder="https://www.linkedin.com/in/your-profile"
                          className="mt-1 w-full border border-[var(--line)] bg-[#121212] px-2 py-1 text-[10px] text-white outline-none focus:border-[var(--accent)]"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] text-[var(--muted)]">
                          GitHub Profile URL
                        </label>
                        <input
                          type="url"
                          value={githubUrl}
                          onChange={(e) => setGithubUrl(e.target.value)}
                          placeholder="https://github.com/your-username"
                          className="mt-1 w-full border border-[var(--line)] bg-[#121212] px-2 py-1 text-[10px] text-white outline-none focus:border-[var(--accent)]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {linkedinUrl ? (
                        <a
                          href={linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 border border-[var(--accent)]/60 bg-[var(--accent)]/15 px-2.5 py-1.5 text-white hover:bg-[var(--accent)]/25"
                        >
                          LinkedIn
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEditingLinks(true)}
                          className="inline-flex items-center gap-1 border border-dashed border-[var(--line)] px-2.5 py-1.5 text-[10px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-white"
                        >
                          LinkedIn: Add actual profile URL
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      )}

                      {githubUrl ? (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 border border-[var(--accent)]/60 bg-[var(--accent)]/15 px-2.5 py-1.5 text-white hover:bg-[var(--accent)]/25"
                        >
                          GitHub
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEditingLinks(true)}
                          className="inline-flex items-center gap-1 border border-dashed border-[var(--line)] px-2.5 py-1.5 text-[10px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-white"
                        >
                          GitHub: Add actual profile URL
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  )}
                </section>
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </main>

      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProject={handleAddProject}
        nextCode={nextProjectCode}
      />
    </div>
  );
}