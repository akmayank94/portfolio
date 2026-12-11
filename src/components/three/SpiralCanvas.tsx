"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SkillItem } from "@/data/skills";
import { useTheme } from "@/components/layout/ThemeProvider";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawSkillIcon(ctx: CanvasRenderingContext2D, id: string, color: string) {
  ctx.save();
  ctx.translate(715, 165);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.arc(0, 0, 82, 0, Math.PI * 2);
  ctx.fillStyle = `${color}22`;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = `${color}77`;
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 5;

  switch (id) {
    case "python-ds": {
      drawRoundedRect(ctx, -38, -32, 46, 32, 10);
      ctx.stroke();
      drawRoundedRect(ctx, -8, 0, 46, 32, 10);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-22, -16, 4.5, 0, Math.PI * 2);
      ctx.arc(22, 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "machine-learning": {
      ctx.beginPath();
      ctx.moveTo(-42, 30);
      ctx.bezierCurveTo(-15, 25, -5, -20, 42, -32);
      ctx.stroke();
      [[-32, 16], [-12, 4], [10, -14], [30, -24], [-4, 24]].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case "deep-learning": {
      const layers = [
        [[-36, -24], [-36, 0], [-36, 24]],
        [[0, -30], [0, 0], [0, 30]],
        [[36, -15], [36, 15]],
      ];
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = 0.65;
      layers[0].forEach(([x1, y1]) =>
        layers[1].forEach(([x2, y2]) => {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        })
      );
      layers[1].forEach(([x1, y1]) =>
        layers[2].forEach(([x2, y2]) => {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        })
      );
      ctx.globalAlpha = 1;
      layers.flat().forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case "genai-rag": {
      ctx.beginPath();
      ctx.moveTo(0, -40);
      ctx.quadraticCurveTo(6, -6, 40, 0);
      ctx.quadraticCurveTo(6, 6, 0, 40);
      ctx.quadraticCurveTo(-6, 6, -40, 0);
      ctx.quadraticCurveTo(-6, -6, 0, -40);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(28, -28, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "sql-databases": {
      [-24, 0, 24].forEach((cy, idx) => {
        ctx.beginPath();
        ctx.ellipse(0, cy, 36, 12, 0, 0, Math.PI * 2);
        if (idx === 0) {
          ctx.fillStyle = `${color}33`;
          ctx.fill();
        }
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(-36, -24);
      ctx.lineTo(-36, 24);
      ctx.moveTo(36, -24);
      ctx.lineTo(36, 24);
      ctx.stroke();
      break;
    }
    case "bi-analytics": {
      [[-34, 10, 14, 26], [-12, -6, 14, 42], [10, -22, 14, 58], [32, -34, 14, 70]].forEach(
        ([bx, by, bw, bh]) => {
          drawRoundedRect(ctx, bx - 6, by, bw, bh, 4);
          ctx.fill();
        }
      );
      break;
    }
    case "deployment": {
      ctx.beginPath();
      ctx.arc(-18, 6, 18, Math.PI * 0.5, Math.PI * 1.5);
      ctx.arc(4, -10, 22, Math.PI, Math.PI * 1.9);
      ctx.arc(24, 6, 16, Math.PI * 1.5, Math.PI * 0.5);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.lineTo(0, 2);
      ctx.moveTo(-11, 13);
      ctx.lineTo(0, 2);
      ctx.lineTo(11, 13);
      ctx.stroke();
      break;
    }
    case "dev-tools": {
      ctx.beginPath();
      ctx.moveTo(-22, -26);
      ctx.lineTo(-22, 26);
      ctx.moveTo(-22, 10);
      ctx.bezierCurveTo(-22, -8, 22, -2, 22, -18);
      ctx.stroke();
      [[-22, -26], [-22, 26], [22, -18]].forEach(([gx, gy]) => {
        ctx.beginPath();
        ctx.arc(gx, gy, 8, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case "claude-code": {
      drawRoundedRect(ctx, -40, -30, 80, 60, 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-22, -10);
      ctx.lineTo(-8, 2);
      ctx.lineTo(-22, 14);
      ctx.moveTo(2, 14);
      ctx.lineTo(22, 14);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

function createCardTexture(skill: SkillItem, isDark: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 600;
  const ctx = canvas.getContext("2d")!;

  const renderCard = (bgImage?: HTMLImageElement) => {
    // 1. Base Gradient
    const grad = ctx.createLinearGradient(0, 0, 900, 600);
    if (isDark) {
      grad.addColorStop(0, "#17171d");
      grad.addColorStop(1, "#09090b");
    } else {
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(1, "#f2ede2");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 600);

    // 2. Translucent Skill Background Photo + Readability Scrim
    if (bgImage) {
      ctx.save();
      ctx.globalAlpha = isDark ? 0.34 : 0.24;
      ctx.drawImage(bgImage, 0, 0, 900, 600);
      ctx.restore();

      // Left-to-right readability fade so text always pops clearly
      const scrim = ctx.createLinearGradient(0, 0, 900, 0);
      if (isDark) {
        scrim.addColorStop(0, "rgba(9, 9, 11, 0.88)");
        scrim.addColorStop(0.6, "rgba(9, 9, 11, 0.58)");
        scrim.addColorStop(1, "rgba(9, 9, 11, 0.28)");
      } else {
        scrim.addColorStop(0, "rgba(255, 255, 255, 0.9)");
        scrim.addColorStop(0.6, "rgba(255, 255, 255, 0.65)");
        scrim.addColorStop(1, "rgba(255, 255, 255, 0.35)");
      }
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, 900, 600);
    }

    // 3. Subtle HUD Grid
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.045)";
    ctx.lineWidth = 1;
    for (let x = 90; x < 900; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 600);
      ctx.stroke();
    }
    for (let y = 90; y < 600; y += 90) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(900, y);
      ctx.stroke();
    }

    // 4. Radial Glow + Outer Frame
    const glow = ctx.createRadialGradient(715, 165, 15, 715, 165, 340);
    glow.addColorStop(0, `${skill.color}3A`);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 900, 600);

    ctx.strokeStyle = skill.color;
    ctx.lineWidth = 14;
    ctx.strokeRect(10, 10, 880, 580);

    // 5. Crisp Foreground Icon, Title & Tool Pills
    drawSkillIcon(ctx, skill.id, skill.color);

    ctx.fillStyle = `${skill.color}26`;
    drawRoundedRect(ctx, 52, 52, 150, 42, 21);
    ctx.fill();
    ctx.fillStyle = skill.color;
    ctx.font = "700 22px monospace";
    ctx.fillText(`SKILL ${skill.index}`, 74, 80);

    ctx.fillStyle = isDark ? "#F4F4F5" : "#111114";
    ctx.font = "700 58px sans-serif";
    ctx.fillText(skill.title, 52, 290);

    ctx.fillStyle = isDark ? "#D4D4D8" : "#3F3F46";
    ctx.font = "400 24px sans-serif";
    const shortTag = skill.tagline.length > 58 ? skill.tagline.slice(0, 58) + "..." : skill.tagline;
    ctx.fillText(shortTag, 52, 345);

    let pillX = 52;
    ctx.font = "600 21px monospace";
    skill.tools.slice(0, 3).forEach((tool) => {
      const textW = ctx.measureText(tool).width;
      const boxW = textW + 34;
      ctx.fillStyle = isDark ? "rgba(9,9,11,0.68)" : "rgba(255,255,255,0.8)";
      drawRoundedRect(ctx, pillX, 415, boxW, 46, 12);
      ctx.fill();
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = isDark ? "#F4F4F5" : "#18181B";
      ctx.fillText(tool, pillX + 17, 445);
      pillX += boxW + 14;
    });

    ctx.fillStyle = skill.color;
    ctx.font = "700 20px monospace";
    ctx.fillText("CLICK TO INSPECT TOOLS →", 52, 535);
  };

  renderCard();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    renderCard(img);
    texture.needsUpdate = true;
  };
  img.src = skill.image;

  return texture;
}

function CurvedCard({
  skill,
  index,
  total,
  activeIndex,
  isDark,
  onSelect,
}: {
  skill: SkillItem;
  index: number;
  total: number;
  activeIndex: number;
  isDark: boolean;
  onSelect: (index: number) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2.55, 1.68, 16, 4);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = -Math.pow(x, 2) * 0.13;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const texture = useMemo(() => createCardTexture(skill, isDark), [skill, isDark]);

  useEffect(() => {
    return () => {
      texture.dispose();
      geometry.dispose();
    };
  }, [texture, geometry]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    let offset = index - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const angle = offset * ((Math.PI * 2) / total);
    const radius = 3.5;

    const targetX = Math.sin(angle) * radius;
    const targetY = Math.cos(angle) * 0.52 - 0.18 - offset * 0.14;
    const targetZ = Math.cos(angle) * 2.15 - 1.1;

    const lerpSpeed = Math.min(1, delta * 6);
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, lerpSpeed);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, lerpSpeed);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, lerpSpeed);

    const targetRotY = -angle * 0.45;
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, lerpSpeed);

    const isFocused = index === activeIndex;
    const targetScale = isFocused ? 1.12 : 0.78;
    const s = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, lerpSpeed);
    meshRef.current.scale.set(s, s, s);
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  );
}

export function SpiralCanvas({
  skills,
  activeIndex,
  onSelect,
}: {
  skills: SkillItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="relative w-full h-[440px] sm:h-[540px] lg:h-[580px]">
      <div
        className="pointer-events-none absolute inset-0 m-auto w-32 h-32 sm:w-48 sm:h-48 rounded-full blur-3xl"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(245,196,81,0.55) 0%, rgba(245,158,11,0.12) 60%, transparent 100%)"
            : "radial-gradient(circle, rgba(217,119,6,0.35) 0%, rgba(245,196,81,0.12) 60%, transparent 100%)",
        }}
      />
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        {skills.map((skill, idx) => (
          <CurvedCard
            key={skill.id}
            skill={skill}
            index={idx}
            total={skills.length}
            activeIndex={activeIndex}
            isDark={isDark}
            onSelect={onSelect}
          />
        ))}
      </Canvas>
    </div>
  );
}