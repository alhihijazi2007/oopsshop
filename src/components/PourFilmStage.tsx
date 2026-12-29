import React, { useEffect, useRef, useState } from 'react';
import { COPY } from '../data/oopsExperience';
import { FloatingArt } from './FloatingObjects';

interface PourFilmStageProps {
  heroSubcopy?: string;
  onNavToneChange?: (isLightBg: boolean) => void;
}

// Desktop measured camera-travel & horizontal color-band curves (193 frames)
const S = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.001,0.002,0.003,0.005,0.008,0.011,0.015,0.019,0.024,0.03,0.036,0.042,0.049,0.057,0.067,0.077,0.087,0.099,0.11,0.122,0.135,0.146,0.158,0.171,0.184,0.197,0.211,0.225,0.24,0.255,0.269,0.284,0.298,0.313,0.327,0.34,0.354,0.368,0.384,0.402,0.419,0.438,0.457,0.478,0.499,0.518,0.538,0.559,0.58,0.602,0.625,0.649,0.674,0.699,0.726,0.753,0.781,0.809,0.838,0.867,0.896,0.925,0.958,0.99,1.022,1.054,1.084,1.114,1.142,1.165,1.187,1.208,1.228,1.246,1.264,1.281,1.297,1.312,1.326,1.34,1.353,1.366,1.378,1.39,1.402,1.414,1.427,1.441,1.454,1.467,1.479,1.492,1.505,1.516,1.526,1.537,1.548,1.559,1.57,1.582,1.593,1.605,1.616,1.628,1.64,1.653,1.665,1.678,1.69,1.704,1.719,1.735,1.752,1.769,1.787,1.806,1.826,1.844,1.863,1.883,1.904,1.926,1.948,1.972,1.996,2.02,2.045,2.07,2.095,2.12,2.145,2.171,2.197,2.222,2.252,2.281,2.31,2.339,2.367,2.395,2.422,2.444,2.465,2.485,2.504,2.522,2.538,2.553,2.567,2.581,2.593,2.605,2.616,2.626,2.635,2.644,2.653,2.661,2.668,2.676,2.682,2.688,2.693,2.698,2.702,2.705,2.708,2.71,2.712,2.714,2.715,2.716,2.717,2.718,2.718,2.718,2.718,2.718,2.718,2.718,2.718,2.718,2.718,2.718,2.718,2.718];
const E1 = [1.341,1.341,1.341,1.341,1.341,1.341,1.341,1.34,1.339,1.338,1.335,1.333,1.329,1.326,1.321,1.317,1.311,1.305,1.299,1.291,1.284,1.274,1.264,1.253,1.242,1.231,1.218,1.206,1.194,1.182,1.17,1.157,1.144,1.13,1.115,1.101,1.086,1.071,1.056,1.042,1.028,1.014,1.0,0.987,0.973,0.959,0.946,0.931,0.898,0.879,0.862,0.843,0.824,0.803,0.783,0.762,0.74,0.717,0.694,0.669,0.643,0.616,0.589,0.561,0.532,0.502,0.474,0.446,0.416,0.386,0.358,0.33,0.272,0.244,0.221,0.197,0.173,0.15,0.131,0.111,0.093,0.073,0.058,0.042,0.028,0.012,-0.001,-0.015,-0.027,-0.04,-0.052,-0.064,-0.076,-0.089,-0.102,-0.115,-0.128,-0.141,-0.154,-0.166,-0.177,-0.188,-0.199,-0.21,-0.221,-0.232,-0.243,-0.255,-0.266,-0.278,-0.29,-0.302,-0.314,-0.327,-0.339,-0.352,-0.365,-0.381,-0.397,-0.413,-0.431,-0.449,-0.468,-0.488,-0.506,-0.525,-0.545,-0.566,-0.588,-0.61,-0.633,-0.657,-0.682,-0.706,-0.731,-0.756,-0.782,-0.807,-0.833,-0.858,-0.884,-0.913,-0.943,-0.972,-1.001,-1.029,-1.057,-1.084,-1.106,-1.127,-1.147,-1.166,-1.183,-1.2,-1.215,-1.229,-1.242,-1.255,-1.266,-1.277,-1.287,-1.297,-1.306,-1.314,-1.322,-1.33,-1.337,-1.344,-1.35,-1.355,-1.359,-1.363,-1.367,-1.369,-1.372,-1.374,-1.376,-1.377,-1.378,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379,-1.379];
const E2 = [2.709,2.709,2.709,2.709,2.709,2.709,2.709,2.709,2.708,2.706,2.704,2.701,2.698,2.694,2.69,2.685,2.68,2.674,2.667,2.66,2.652,2.643,2.633,2.622,2.611,2.599,2.587,2.575,2.563,2.551,2.538,2.526,2.512,2.498,2.484,2.469,2.454,2.44,2.425,2.411,2.397,2.383,2.369,2.355,2.341,2.325,2.308,2.29,2.271,2.252,2.232,2.211,2.191,2.171,2.151,2.129,2.107,2.084,2.06,2.035,2.01,1.984,1.956,1.928,1.9,1.872,1.842,1.813,1.785,1.752,1.719,1.687,1.655,1.625,1.595,1.567,1.544,1.522,1.501,1.482,1.463,1.445,1.428,1.412,1.397,1.383,1.369,1.356,1.343,1.331,1.319,1.307,1.295,1.282,1.269,1.255,1.242,1.23,1.217,1.205,1.194,1.183,1.172,1.161,1.15,1.139,1.128,1.116,1.105,1.093,1.081,1.069,1.056,1.044,1.032,1.019,1.006,0.99,0.977,0.962,0.931,0.914,0.9,0.882,0.863,0.843,0.824,0.804,0.782,0.758,0.736,0.711,0.687,0.66,0.638,0.612,0.586,0.56,0.536,0.51,0.483,0.457,0.432,0.407,0.354,0.329,0.306,0.282,0.26,0.238,0.218,0.2,0.182,0.166,0.15,0.137,0.123,0.111,0.1,0.089,0.079,0.069,0.06,0.052,0.044,0.037,0.03,0.024,0.014,0.01,0.007,0.003,0.0,-0.002,-0.005,-0.007,-0.009,-0.01,-0.011,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012,-0.012];

function lerpArr(arr: number[], f: number): number {
  const clamped = Math.max(0, Math.min(arr.length - 1, f));
  const i = Math.floor(clamped);
  const t = clamped - i;
  if (i >= arr.length - 1) return arr[arr.length - 1];
  return arr[i] + (arr[i + 1] - arr[i]) * t;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

interface FloatingBit {
  wy: number;
  wxOffset: number;
  size: number;
  rot: number;
  kind: 'petal' | 'droplet' | 'sparkle';
  color: string;
  phase: number;
}

const DESKTOP_BITS: FloatingBit[] = [
  { wy: 0.44, wxOffset: -0.09, size: 12, rot: 0.4, kind: 'droplet', color: '#F3C77D', phase: 0.2 },
  { wy: 0.58, wxOffset: 0.085, size: 11, rot: -0.3, kind: 'sparkle', color: '#F5E6D3', phase: 1.1 },
  { wy: 0.74, wxOffset: -0.08, size: 17, rot: 0.9, kind: 'petal', color: '#F79AC0', phase: 2.0 },
  { wy: 0.92, wxOffset: 0.095, size: 13, rot: -0.6, kind: 'droplet', color: '#E8A855', phase: 2.8 },
  { wy: 1.38, wxOffset: -0.14, size: 21, rot: 0.7, kind: 'petal', color: '#C8296B', phase: 0.6 },
  { wy: 1.48, wxOffset: 0.13, size: 14, rot: -0.5, kind: 'droplet', color: '#D88D38', phase: 1.4 },
  { wy: 1.62, wxOffset: -0.17, size: 14, rot: 0.2, kind: 'sparkle', color: '#C8296B', phase: 2.2 },
  { wy: 1.74, wxOffset: 0.16, size: 23, rot: 1.1, kind: 'petal', color: '#E65B93', phase: 0.9 },
  { wy: 1.88, wxOffset: -0.12, size: 17, rot: -0.9, kind: 'petal', color: '#8F194C', phase: 1.9 },
  { wy: 2.02, wxOffset: 0.17, size: 15, rot: 0.4, kind: 'droplet', color: '#DF943E', phase: 2.5 },
  { wy: 2.15, wxOffset: -0.16, size: 20, rot: -1.1, kind: 'petal', color: '#B44B89', phase: 0.4 },
  { wy: 2.28, wxOffset: 0.12, size: 14, rot: 0.3, kind: 'sparkle', color: '#C8296B', phase: 1.7 },
  { wy: 2.42, wxOffset: -0.11, size: 22, rot: 0.8, kind: 'petal', color: '#C8296B', phase: 2.9 },
  { wy: 2.86, wxOffset: -0.13, size: 15, rot: -0.4, kind: 'droplet', color: '#F5E6D3', phase: 0.5 },
  { wy: 2.94, wxOffset: 0.14, size: 18, rot: 0.8, kind: 'petal', color: '#F7A5C8', phase: 1.6 },
  { wy: 3.04, wxOffset: -0.18, size: 15, rot: 0.1, kind: 'sparkle', color: '#F5E6D3', phase: 2.3 },
  { wy: 3.10, wxOffset: 0.18, size: 13, rot: -0.2, kind: 'droplet', color: '#F3C77D', phase: 0.8 },
];

// Mobile petals & droplets mapped directly into the unified 0..3.0 mobile world!
const MOBILE_BITS: FloatingBit[] = [
  { wy: 0.80, wxOffset: -0.14, size: 9, rot: 0.4, kind: 'droplet', color: '#F3C77D', phase: 0.2 },
  { wy: 0.88, wxOffset: 0.16, size: 10, rot: -0.3, kind: 'sparkle', color: '#F5E6D3', phase: 1.1 },
  { wy: 0.94, wxOffset: -0.12, size: 13, rot: 0.8, kind: 'petal', color: '#F79AC0', phase: 2.0 },
  { wy: 1.44, wxOffset: -0.20, size: 14, rot: 0.6, kind: 'petal', color: '#C8296B', phase: 0.6 },
  { wy: 1.52, wxOffset: 0.20, size: 11, rot: -0.5, kind: 'droplet', color: '#D88D38', phase: 1.4 },
  { wy: 1.66, wxOffset: -0.24, size: 11, rot: 0.2, kind: 'sparkle', color: '#C8296B', phase: 2.2 },
  { wy: 1.72, wxOffset: 0.22, size: 15, rot: 1.0, kind: 'petal', color: '#E65B93', phase: 0.9 },
  { wy: 1.88, wxOffset: -0.18, size: 13, rot: -0.8, kind: 'petal', color: '#8F194C', phase: 1.9 },
  { wy: 1.94, wxOffset: 0.16, size: 11, rot: 0.4, kind: 'droplet', color: '#DF943E', phase: 2.5 },
  { wy: 2.54, wxOffset: -0.18, size: 11, rot: -0.4, kind: 'droplet', color: '#F5E6D3', phase: 0.5 },
  { wy: 2.60, wxOffset: 0.20, size: 13, rot: 0.8, kind: 'petal', color: '#F7A5C8', phase: 1.6 },
  { wy: 2.66, wxOffset: -0.22, size: 11, rot: 0.1, kind: 'sparkle', color: '#F5E6D3', phase: 2.3 },
];

export const PourFilmStage: React.FC<PourFilmStageProps> = ({
  heroSubcopy,
  onNavToneChange,
}) => {
  const t = COPY;
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const band2BgRef = useRef<HTMLDivElement | null>(null);
  const band3BgRef = useRef<HTMLDivElement | null>(null);

  // Mobile unified scrolling editorial world (all 3 mobile scenes scroll cleanly together!)
  const mobileWorldRef = useRef<HTMLDivElement | null>(null);

  // Desktop refs
  const band1ClipRef = useRef<HTMLDivElement | null>(null);
  const beat1HeadRef = useRef<HTMLDivElement | null>(null);
  const beat2HeadRef = useRef<HTMLDivElement | null>(null);
  const beat3HeadRef = useRef<HTMLDivElement | null>(null);
  const beat1SubRef = useRef<HTMLDivElement | null>(null);
  const beat2SubRef = useRef<HTMLDivElement | null>(null);
  const beat3SubRef = useRef<HTMLDivElement | null>(null);
  const tagsRef = useRef<HTMLUListElement | null>(null);
  const navMiniLogoRef = useRef<HTMLAnchorElement | null>(null);

  // Shared floating cutout refs
  const bottleWrapRef = useRef<HTMLDivElement | null>(null);
  const brushWrapRef = useRef<HTMLDivElement | null>(null);
  const compactWrapRef = useRef<HTMLDivElement | null>(null);
  const pencilsWrapRef = useRef<HTMLDivElement | null>(null);
  const shampooWrapRef = useRef<HTMLDivElement | null>(null);
  const giftBoxWrapRef = useRef<HTMLDivElement | null>(null);

  const pointerRef = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.innerWidth < 768 || window.innerWidth / Math.max(1, window.innerHeight) <= 0.95
      : false
  );
  const [navOnBeige, setNavOnBeige] = useState<boolean>(() => isMobile);
  const navOnBeigeRef = useRef<boolean>(isMobile);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const checkViewport = () => {
      setIsMobile(
        window.innerWidth < 768 ||
          window.innerWidth / Math.max(1, window.innerHeight) <= 0.95
      );
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);

    return () => {
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', checkViewport);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const onPointerMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerRef.current.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    let rafId = 0;
    let cur = 0;
    let lastTime = performance.now();

    const drawLiquidAndBits = (
      ctx: CanvasRenderingContext2D,
      W: number,
      H: number,
      mobile: boolean,
      frame: number,
      throatX: number,
      throatY: number,
      mouthX: number,
      mouthY: number,
      mouthDirX: number,
      mouthDirY: number,
      mouthWTarget: number,
      wyJoin: number,
      wyEnd: number,
      streamX: (wy: number) => number,
      worldToScreenY: (wy: number) => number,
      splashWy: number,
      splashProgress: number
    ) => {
      const centerPts: [number, number][] = [];
      const halfWidths: number[] = [];

      const baseW = mobile ? 13.5 : Math.min(W * 0.024, 30);
      const joinX = streamX(wyJoin);
      const joinY = worldToScreenY(wyJoin);
      const mouthW = Math.max(baseW * 1.26, mouthWTarget);

      // SEGMENT 1: True monotonic gravity parabola exiting TANGENT directly from the glass pouring lip!
      // Clamp tangent length mathematically so cp1x NEVER overshoots joinX (zero unnatural hook-back).
      const arcSteps = 44;
      const dxReach = Math.max(12, mouthX - joinX);
      const maxTanX = (dxReach * 0.72) / Math.max(0.2, Math.abs(mouthDirX));
      const tanLen = Math.min(maxTanX, Math.max(24, (joinY - mouthY) * 0.44));
      const cp1x = mouthX + mouthDirX * tanLen;
      const cp1y = mouthY + mouthDirY * tanLen;
      const cp2x = joinX;
      const cp2y = mouthY + (joinY - mouthY) * 0.52;

      for (let i = 0; i <= arcSteps; i++) {
        const u = i / arcSteps;
        const inv = 1 - u;
        const cx =
          inv * inv * inv * mouthX +
          3 * inv * inv * u * cp1x +
          3 * inv * u * u * cp2x +
          u * u * u * joinX;
        const cy =
          inv * inv * inv * mouthY +
          3 * inv * inv * u * cp1y +
          3 * inv * u * u * cp2y +
          u * u * u * joinY;

        // Real fluid vena-contracta: fuller at the pouring lip, gracefully tapering as gravity accelerates!
        const taper = mouthW * Math.pow(1 - u, 1.75) + baseW * (1 - Math.pow(1 - u, 1.75));
        const subtleRipple = 1 + 0.035 * Math.sin(u * 10 - frame * 0.16);
        centerPts.push([cx, cy]);
        halfWidths.push(Math.max(5.5, taper * subtleRipple * 0.5));
      }

      // SEGMENT 2: Unbroken vertical + spiraling perfume stream from wyJoin down to wyEnd (Gift Box!)
      const bodySteps = 140;
      const spiralStart = mobile ? 1.04 : 1.15;
      const spiralEnd = mobile ? 2.12 : 2.55;

      for (let i = 1; i <= bodySteps; i++) {
        const wy = wyJoin + ((wyEnd - wyJoin) * i) / bodySteps;
        const spiralEnv =
          wy > spiralStart && wy < spiralEnd
            ? 1 + 0.36 * Math.sin(((wy - spiralStart) / (spiralEnd - spiralStart)) * Math.PI)
            : 1;
        const pulse = 1 + 0.08 * Math.sin(wy * 14 - frame * 0.16);
        const width = Math.max(7, baseW * spiralEnv * pulse);
        centerPts.push([streamX(wy), worldToScreenY(wy)]);
        halfWidths.push(width * 0.5);
      }

      const totalPts = centerPts.length - 1;

      // Smooth perpendicular normals along the entire ribbon so the curved mouth exit keeps full thickness
      const normals: [number, number][] = [];
      for (let i = 0; i <= totalPts; i++) {
        const prev = centerPts[Math.max(0, i - 1)];
        const next = centerPts[Math.min(totalPts, i + 1)];
        const tx = next[0] - prev[0];
        const ty = next[1] - prev[1];
        const len = Math.hypot(tx, ty) || 1;
        normals.push([-ty / len, tx / len]);
      }

      // Seamlessly prepend the translucent interior-neck points (throat -> mouth) into a SINGLE ribbon path!
      const throatSteps = 12;
      const fullPts: [number, number][] = [];
      const fullHWs: number[] = [];
      const fullNormals: [number, number][] = [];
      const tdx = mouthX - throatX;
      const tdy = mouthY - throatY;
      const tLen = Math.hypot(tdx, tdy) || 1;
      const tnx = -tdy / tLen;
      const tny = tdx / tLen;

      for (let i = 0; i < throatSteps; i++) {
        const u = i / throatSteps;
        fullPts.push([throatX + tdx * u, throatY + tdy * u]);
        fullHWs.push(halfWidths[0] * (0.68 + 0.32 * u));
        // Blend normal smoothly from neck normal into the exact arc entry normal
        const bnx = tnx * (1 - u) + normals[0][0] * u;
        const bny = tny * (1 - u) + normals[0][1] * u;
        const bl = Math.hypot(bnx, bny) || 1;
        fullNormals.push([bnx / bl, bny / bl]);
      }
      for (let i = 0; i <= totalPts; i++) {
        fullPts.push(centerPts[i]);
        fullHWs.push(halfWidths[i]);
        fullNormals.push(normals[i]);
      }

      const traceExternalRibbon = (scaleW: number, normalShift: number, startIdx = 0) => {
        ctx.beginPath();
        for (let i = startIdx; i <= totalPts; i++) {
          const [cx, cy] = centerPts[i];
          const [nx, ny] = normals[i];
          const d = halfWidths[i] * scaleW + normalShift;
          const px = cx - nx * d;
          const py = cy - ny * d;
          if (i === startIdx) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        for (let i = totalPts; i >= startIdx; i--) {
          const [cx, cy] = centerPts[i];
          const [nx, ny] = normals[i];
          const d = halfWidths[i] * scaleW - normalShift;
          ctx.lineTo(cx + nx * d, cy + ny * d);
        }
        ctx.closePath();
      };

      const traceThroatStrip = () => {
        // Exact polygon from deep inside neck (index 0) to 2 steps past mouth lip (overlap cleanly)
        const endI = throatSteps + 2;
        ctx.beginPath();
        for (let i = 0; i <= endI; i++) {
          const [cx, cy] = fullPts[i];
          const [nx, ny] = fullNormals[i];
          const d = fullHWs[i];
          if (i === 0) ctx.moveTo(cx - nx * d, cy - ny * d);
          else ctx.lineTo(cx - nx * d, cy - ny * d);
        }
        for (let i = endI; i >= 0; i--) {
          const [cx, cy] = fullPts[i];
          const [nx, ny] = fullNormals[i];
          const d = fullHWs[i];
          ctx.lineTo(cx + nx * d, cy + ny * d);
        }
        ctx.closePath();
      };

      // Warm translucent amber liquid emerging smoothly from INSIDE the crystal glass neck!
      // Dissolves from alpha 0 inside the collar -> rich translucent amber at the open glass rim.
      if (mouthY > -160 && mouthY < H + 160) {
        const throatGrad = ctx.createLinearGradient(throatX, throatY, mouthX, mouthY);
        throatGrad.addColorStop(0, 'rgba(202, 108, 44, 0)');
        throatGrad.addColorStop(0.35, 'rgba(214, 120, 52, 0.56)');
        throatGrad.addColorStop(0.85, 'rgba(224, 134, 62, 0.94)');
        throatGrad.addColorStop(1, 'rgba(226, 138, 66, 1)');
        traceThroatStrip();
        ctx.fillStyle = throatGrad;
        ctx.fill();
      }

      // Warm luminous outer aura (starts just outside the rim so the glass neck stays crisp!)
      traceExternalRibbon(1.42, 0, 1);
      ctx.fillStyle = 'rgba(243, 199, 125, 0.20)';
      ctx.fill();

      // Main golden-rose sculpted perfume body — begins cleanly right at the glass mouth lip!
      const grad = ctx.createLinearGradient(0, mouthY, 0, worldToScreenY(wyEnd));
      grad.addColorStop(0, '#E28A42');
      grad.addColorStop(0.12, '#F2AE60');
      grad.addColorStop(0.32, '#E48942');
      grad.addColorStop(0.55, '#E86295');
      grad.addColorStop(0.78, '#E89E4A');
      grad.addColorStop(1, '#F5CB84');
      traceExternalRibbon(1.0, 0, 0);
      ctx.fillStyle = grad;
      ctx.fill();

      // Inner honey core fading in smoothly right from the glass lip
      const coreGrad = ctx.createLinearGradient(mouthX, mouthY, cp1x, cp1y + 60);
      coreGrad.addColorStop(0, 'rgba(252, 232, 192, 0.18)');
      coreGrad.addColorStop(0.55, 'rgba(252, 232, 192, 0.68)');
      coreGrad.addColorStop(1, 'rgba(252, 232, 192, 0.74)');
      traceExternalRibbon(0.52, -1.0, 0);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      // Glossy specular liquid highlight catching the light right as it clears the glass rim!
      ctx.beginPath();
      for (let i = 1; i <= totalPts; i++) {
        const [cx, cy] = centerPts[i];
        const [nx, ny] = normals[i];
        const d = halfWidths[i] * 0.36;
        const px = cx - nx * d;
        const py = cy - ny * d;
        if (i === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      const hlGrad = ctx.createLinearGradient(mouthX, mouthY, cp1x, cp1y + 40);
      hlGrad.addColorStop(0, 'rgba(255, 250, 238, 0.25)');
      hlGrad.addColorStop(0.45, 'rgba(255, 250, 238, 0.90)');
      hlGrad.addColorStop(1, 'rgba(255, 250, 238, 0.92)');
      ctx.strokeStyle = hlGrad;
      ctx.lineWidth = mobile ? 2.4 : 4.0;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Tiny glistening amber droplet clinging just beneath the lower glass lip as it pours
      if (mouthY > -80 && mouthY < H + 80) {
        const dropOffset = Math.sin(frame * 0.14) * 2.2;
        const d1x = mouthX + mouthDirX * (mouthW * 0.44) + 3;
        const d1y = mouthY + mouthDirY * (mouthW * 0.44) + 12 + dropOffset;
        ctx.beginPath();
        ctx.arc(d1x, d1y, mobile ? 2.6 : 4.0, 0, Math.PI * 2);
        ctx.fillStyle = '#F5C272';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(d1x - 1, d1y - 1, mobile ? 0.9 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF9EC';
        ctx.fill();
      }

      // Landing Splash Crown inside the open OOPS Gift Box
      const splashY = worldToScreenY(splashWy);
      const splashX = streamX(splashWy);
      if (splashY > -100 && splashY < H + 120) {
        ctx.save();
        ctx.translate(splashX, splashY);
        const sc = (mobile ? 0.58 : 0.72) + splashProgress * (mobile ? 0.34 : 0.48);
        ctx.scale(sc, sc);

        const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, 86);
        glow.addColorStop(0, 'rgba(245, 230, 211, 0.95)');
        glow.addColorStop(0.5, 'rgba(242, 146, 186, 0.5)');
        glow.addColorStop(1, 'rgba(242, 146, 186, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.ellipse(0, 0, 88, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        for (let k = 0; k < 10; k++) {
          const ang = -Math.PI * 0.12 - (k / 9) * Math.PI * 0.76;
          const dist = 36 + (k % 3) * 22 + splashProgress * 20;
          const dx = Math.cos(ang) * dist * 1.18;
          const dy = Math.sin(ang) * dist * 0.88;
          const r = 4.6 + (k % 3) * 2.5;

          ctx.beginPath();
          ctx.arc(dx, dy, r, 0, Math.PI * 2);
          ctx.fillStyle = k % 2 === 0 ? '#F5E6D3' : '#F48EB8';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(dx - r * 0.28, dy - r * 0.28, r * 0.34, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF9F0';
          ctx.fill();
        }
        ctx.restore();
      }

      // Floating rose petals, scent droplets & sparkles
      const bits = mobile ? MOBILE_BITS : DESKTOP_BITS;
      for (const bit of bits) {
        const sy = worldToScreenY(bit.wy);
        if (sy < -60 || sy > H + 60) continue;
        const driftX = Math.sin(frame * 0.045 + bit.phase) * (mobile ? 8 : 16);
        const driftY = Math.cos(frame * 0.035 + bit.phase) * (mobile ? 6 : 10);
        const sx = streamX(bit.wy) + bit.wxOffset * W + driftX;

        ctx.save();
        ctx.translate(sx, sy + driftY);
        ctx.rotate(bit.rot + frame * 0.012 * (bit.phase > 1.5 ? 1 : -1));

        if (bit.kind === 'petal') {
          ctx.fillStyle = bit.color;
          ctx.beginPath();
          ctx.moveTo(0, -bit.size);
          ctx.bezierCurveTo(bit.size * 0.9, -bit.size * 0.4, bit.size * 0.8, bit.size * 0.7, 0, bit.size);
          ctx.bezierCurveTo(-bit.size * 0.8, bit.size * 0.7, -bit.size * 0.9, -bit.size * 0.4, 0, -bit.size);
          ctx.fill();
        } else if (bit.kind === 'droplet') {
          ctx.fillStyle = bit.color;
          ctx.beginPath();
          ctx.arc(0, 0, bit.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255, 250, 240, 0.88)';
          ctx.beginPath();
          ctx.arc(-bit.size * 0.2, -bit.size * 0.2, bit.size * 0.22, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = bit.color;
          ctx.beginPath();
          ctx.moveTo(0, -bit.size);
          ctx.quadraticCurveTo(0, 0, bit.size, 0);
          ctx.quadraticCurveTo(0, 0, 0, bit.size);
          ctx.quadraticCurveTo(0, 0, -bit.size, 0);
          ctx.quadraticCurveTo(0, 0, 0, -bit.size);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const drawFrame = (frame: number, W: number, H: number, mobile: boolean) => {
      const canvas = canvasRef.current;
      let ctx: CanvasRenderingContext2D | null = null;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = Math.round(W * dpr);
        const ch = Math.round(H * dpr);
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }
        ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, W, H);
        }
      }

      if (mobile) {
        /* ==============================================================
           UNIFIED MOBILE WORLD CAMERA (camY: 0.0 -> 2.0 screen heights)
           EVERYTHING (bands, curved dome, text, liquid pour & cutouts)
           shares ONE exact coordinate system — ZERO sync drift, ZERO collisions!
           ============================================================== */
        const camY = clamp(frame / 192, 0, 1) * 2.0;
        const worldToScreenY = (wy: number) => (wy - camY) * H;

        // Band 2 (Silk Beige) spans wy = 1.00 .. 2.00; Band 3 (Plum Rose) spans wy = 2.00 .. 3.00
        const edge1Y = worldToScreenY(1.0);
        const edge2Y = worldToScreenY(2.0);

        if (band2BgRef.current) {
          const top2 = clamp(edge1Y, 0, H);
          const bot2 = clamp(edge2Y, 0, H);
          band2BgRef.current.style.transform = `translate3d(0, ${top2.toFixed(1)}px, 0)`;
          band2BgRef.current.style.height = `${Math.max(0, bot2 - top2 + 1).toFixed(1)}px`;
        }
        if (band3BgRef.current) {
          const top3 = clamp(edge2Y, 0, H);
          band3BgRef.current.style.transform = `translate3d(0, ${top3.toFixed(1)}px, 0)`;
          band3BgRef.current.style.height = `${Math.max(0, H - top3 + 1).toFixed(1)}px`;
        }

        // Scroll the 3-screen mobile editorial world cleanly with camY!
        if (mobileWorldRef.current) {
          mobileWorldRef.current.style.transform = `translate3d(0, ${(-camY * H).toFixed(1)}px, 0)`;
        }

        // Continuous mobile liquid stream: starts slightly left of center (0.45*W) beneath the tilted bottle
        // so the full crystal bottle breathes on the right, then glides seamlessly to dead-center (0.50*W) into the Gift Box!
        const mobileStreamX = (wy: number) => {
          const tShift = clamp((wy - 0.94) / 0.34, 0, 1);
          const easeShift = tShift * tShift * (3 - 2 * tShift);
          const centerX = W * (0.45 + 0.05 * easeShift);
          const amp = W * 0.14;
          const spiralEnv =
            wy > 1.28 && wy < 2.28
              ? Math.sin(((wy - 1.28) / 1.0) * Math.PI)
              : 0;
          const spiralWave = Math.sin((wy - 1.32) * 6.2) * amp * spiralEnv;
          const ripple = Math.sin(wy * 14 - frame * 0.12) * 2.4;
          return centerX + spiralWave + ripple;
        };

        // Exact pixel-verified mouth & glass-throat coordinates in cutout-perfume.png (749 x 777)
        const bottleW = bottleWrapRef.current?.offsetWidth || 158;
        const bottleH = bottleW * (777 / 749);
        const bottleRotDeg = -90 + (frame - 15) * -0.035;
        const rad = (bottleRotDeg * Math.PI) / 180;
        const cosR = Math.cos(rad);
        const sinR = Math.sin(rad);

        // Pouring lip center (142, 74) & deep clear glass throat interior (196, 128)
        const dxM = -0.3104 * bottleW;
        const dyM = -0.4048 * bottleH;
        const mouthOffX = dxM * cosR - dyM * sinR;
        const mouthOffY = dxM * sinR + dyM * cosR;

        const dxT = -0.2383 * bottleW;
        const dyT = -0.3353 * bottleH;
        const throatOffX = dxT * cosR - dyT * sinR;
        const throatOffY = dxT * sinR + dyT * cosR;

        const arcReachMob = Math.min(bottleW * 0.28, 46);
        const bottleCx = W * 0.45 + arcReachMob - mouthOffX;
        const bottleCy = worldToScreenY(0.72) - mouthOffY;
        const mouthX = bottleCx + mouthOffX;
        const mouthY = bottleCy + mouthOffY;
        const throatX = bottleCx + throatOffX;
        const throatY = bottleCy + throatOffY;

        // Exact measured unit neck exit vector (-0.517, -0.856) rotated by bottleRotDeg
        const neckDirX = -0.517 * cosR - -0.856 * sinR;
        const neckDirY = -0.517 * sinR + -0.856 * cosR;

        if (bottleWrapRef.current) {
          const vis = bottleCy > -H * 0.45 && bottleCy < H * 1.45;
          bottleWrapRef.current.style.visibility = vis ? 'visible' : 'hidden';
          if (vis) {
            bottleWrapRef.current.style.transform = `translate3d(${bottleCx.toFixed(
              1
            )}px, ${bottleCy.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${bottleRotDeg.toFixed(
              2
            )}deg)`;
          }
        }

        if (ctx) {
          drawLiquidAndBits(
            ctx,
            W,
            H,
            true,
            frame,
            throatX,
            throatY,
            mouthX,
            mouthY,
            neckDirX,
            neckDirY,
            bottleW * 0.095,
            0.94,
            2.74,
            mobileStreamX,
            worldToScreenY,
            2.72,
            clamp((camY - 1.55) / 0.45, 0, 1)
          );
          ctx.restore();
        }

        // Place Scene 2 & Scene 3 mobile cutouts in exact unified world coordinates!
        const placeMob = (
          el: HTMLDivElement | null,
          wy: number,
          wx: number,
          rotBase: number,
          rotScroll: number
        ) => {
          if (!el) return;
          const sy = worldToScreenY(wy);
          const vis = sy > -H * 0.45 && sy < H * 1.45;
          el.style.visibility = vis ? 'visible' : 'hidden';
          if (vis) {
            const rot = rotBase + (frame - 60) * rotScroll;
            el.style.transform = `translate3d(${wx.toFixed(1)}px, ${sy.toFixed(
              1
            )}px, 0) translate(-50%, -50%) rotate(${rot.toFixed(2)}deg)`;
          }
        };

        // Scene 2 balanced 2×2 diagonal constellation strictly BELOW "IT PICKS BEAUTY UP." (zero text overlap!)
        placeMob(brushWrapRef.current, 1.59, W * 0.19, -14, 0.14);
        placeMob(compactWrapRef.current, 1.64, W * 0.81, 10, -0.12);
        placeMob(pencilsWrapRef.current, 1.84, W * 0.20, 14, -0.14);
        placeMob(shampooWrapRef.current, 1.86, W * 0.81, -10, 0.10);

        // Scene 3 centered open OOPS Gift Box catching the pour!
        placeMob(giftBoxWrapRef.current, 2.79, W * 0.50, 0, 0);

        // Smart Mobile Nav/Cart Contrast:
        // Light Silk Beige is behind y = 32px during:
        //  (a) Top curved dome of Scene 1 (camY < 0.29)
        //  (b) Scene 2 Silk Beige band (edge1Y < 36 && edge2Y > 36)
        const isLightBehindTop =
          camY < 0.29 || (edge1Y < 36 && edge2Y > 36);
        if (isLightBehindTop !== navOnBeigeRef.current) {
          navOnBeigeRef.current = isLightBehindTop;
          setNavOnBeige(isLightBehindTop);
          onNavToneChange?.(isLightBehindTop);
        }
        return;
      }

      /* ==============================================================
         DESKTOP CINEMATIC SCROLL-SCRUBBED STAGE (PRESERVED!)
         ============================================================== */
      const s = lerpArr(S, frame);
      const edge1Y = lerpArr(E1, frame) * H;
      const edge2Y = lerpArr(E2, frame) * H;

      if (band2BgRef.current) {
        const top2 = clamp(edge1Y, 0, H);
        const bot2 = clamp(edge2Y, 0, H);
        band2BgRef.current.style.transform = `translate3d(0, ${top2.toFixed(1)}px, 0)`;
        band2BgRef.current.style.height = `${Math.max(0, bot2 - top2 + 1).toFixed(1)}px`;
      }
      if (band3BgRef.current) {
        const top3 = clamp(edge2Y, 0, H);
        band3BgRef.current.style.transform = `translate3d(0, ${top3.toFixed(1)}px, 0)`;
        band3BgRef.current.style.height = `${Math.max(0, H - top3 + 1).toFixed(1)}px`;
      }

      const streamCenterX = W * 0.63;
      const worldToScreenY = (wy: number) => (wy - s) * H;
      const desktopStreamX = (wy: number) => {
        const amp = Math.min(W * 0.068, 98);
        const spiralEnv =
          wy > 1.0 && wy < 2.74 ? Math.sin(((wy - 1.0) / 1.74) * Math.PI) : 0;
        const spiralWave = Math.sin((wy - 1.04) * 4.5) * amp * spiralEnv;
        const ripple = Math.sin(wy * 11 - frame * 0.12) * 3.4;
        return streamCenterX + spiralWave + ripple;
      };

      const mx = pointerRef.current.sx;
      const my = pointerRef.current.sy;

      // Exact pixel-verified crystal bottle mouth & glass-throat lock (0.0px drift even with parallax!)
      const bottleW = bottleWrapRef.current?.offsetWidth || 400;
      const bottleH = bottleW * (777 / 749);
      const bottleRotDeg = -88 + (frame - 20) * -0.05 + mx * 1.4;
      const rad = (bottleRotDeg * Math.PI) / 180;
      const cosR = Math.cos(rad);
      const sinR = Math.sin(rad);

      const dxM = -0.3104 * bottleW;
      const dyM = -0.4048 * bottleH;
      const mouthOffX = dxM * cosR - dyM * sinR;
      const mouthOffY = dxM * sinR + dyM * cosR;

      const dxT = -0.2383 * bottleW;
      const dyT = -0.3353 * bottleH;
      const throatOffX = dxT * cosR - dyT * sinR;
      const throatOffY = dxT * sinR + dyT * cosR;

      const bottleCx = streamCenterX + bottleW * 0.24 - mouthOffX + mx * 8;
      const bottleCy = worldToScreenY(0.35) - mouthOffY + my * 6;
      const mouthX = bottleCx + mouthOffX;
      const mouthY = bottleCy + mouthOffY;
      const throatX = bottleCx + throatOffX;
      const throatY = bottleCy + throatOffY;

      const neckDirX = -0.517 * cosR - -0.856 * sinR;
      const neckDirY = -0.517 * sinR + -0.856 * cosR;

      if (bottleWrapRef.current) {
        const vis = bottleCy > -H * 0.65 && bottleCy < H * 1.65;
        bottleWrapRef.current.style.visibility = vis ? 'visible' : 'hidden';
        if (vis) {
          bottleWrapRef.current.style.transform = `translate3d(${bottleCx.toFixed(
            1
          )}px, ${bottleCy.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${bottleRotDeg.toFixed(
            2
          )}deg)`;
        }
      }

      if (ctx) {
        drawLiquidAndBits(
          ctx,
          W,
          H,
          false,
          frame,
          throatX,
          throatY,
          mouthX,
          mouthY,
          neckDirX,
          neckDirY,
          bottleW * 0.094,
          0.68,
          3.16,
          desktopStreamX,
          worldToScreenY,
          3.14,
          clamp((frame - 135) / 52, 0, 1)
        );
        ctx.restore();
      }

      const clip1 = `inset(0px 0px ${Math.max(0, H - edge1Y).toFixed(1)}px 0px)`;
      const clip2 = `inset(${Math.max(0, edge1Y).toFixed(1)}px 0px ${Math.max(0, H - edge2Y).toFixed(1)}px 0px)`;
      const clip3 = `inset(${Math.max(0, edge2Y).toFixed(1)}px 0px 0px 0px)`;

      if (band1ClipRef.current) {
        band1ClipRef.current.style.clipPath = clip1;
      }

      const beatCenters = [0.5, 1.92, S[192] + 0.46];
      const headRefs = [beat1HeadRef.current, beat2HeadRef.current, beat3HeadRef.current];
      const subRefs = [beat1SubRef.current, beat2SubRef.current, beat3SubRef.current];
      const subClips = [clip1, clip2, clip3];

      beatCenters.forEach((center, idx) => {
        const hEl = headRefs[idx];
        const sEl = subRefs[idx];
        if (!hEl || !sEl) return;

        if (idx > 0) hEl.style.clipPath = subClips[idx];
        sEl.style.clipPath = subClips[idx];

        const y = (center - s) * H;
        const op =
          idx === 0
            ? clamp((y / H + 0.25) / 0.22, 0, 1)
            : clamp((y / H - 0.14) / 0.16, 0, 1);
        const ty = y - H * 0.5;
        hEl.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        sEl.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        hEl.style.opacity = op.toFixed(3);
        sEl.style.opacity = clamp((y / H - 0.14) / 0.16, 0, 1).toFixed(3);
        const vis = op <= 0.01 ? 'hidden' : 'visible';
        hEl.style.visibility = vis;
        sEl.style.visibility = vis;
      });

      const placeDesk = (
        el: HTMLDivElement | null,
        wy: number,
        wx: number,
        rotBase: number,
        rotScroll: number,
        scaleVal = 1,
        depth = 1
      ) => {
        if (!el) return;
        const sy = worldToScreenY(wy);
        const visible = sy > -H * 0.65 && sy < H * 1.65;
        el.style.visibility = visible ? 'visible' : 'hidden';
        if (visible) {
          const rot = rotBase + (frame - 60) * rotScroll + mx * 2.4 * depth;
          const px = wx + mx * 14 * depth;
          const py = sy + my * 10 * depth;
          el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(
            1
          )}px, 0) translate(-50%, -50%) rotate(${rot.toFixed(2)}deg) scale(${scaleVal})`;
        }
      };

      // Scene 2 cutouts strictly inside the central visual lane (x = 46%..77%):
      // completely clear of left headline (x <= 37%) AND right pointer labels (x >= 80%) at every desktop width!
      placeDesk(brushWrapRef.current, 1.68, W * 0.53, -12, 0.15, 0.96, 1.1);
      placeDesk(compactWrapRef.current, 1.90, W * 0.705, 10, -0.13, 0.96, 0.95);
      placeDesk(pencilsWrapRef.current, 2.13, W * 0.535, 14, -0.15, 0.94, 1.2);
      placeDesk(shampooWrapRef.current, 2.30, W * 0.705, -10, 0.10, 0.90, 0.85);
      placeDesk(giftBoxWrapRef.current, 3.26, W * 0.63, 0, 0, 1.04, 0.5);

      if (navMiniLogoRef.current) {
        const miniOp = clamp((frame - 36) / 22, 0, 1);
        navMiniLogoRef.current.style.opacity = miniOp.toFixed(3);
        navMiniLogoRef.current.style.pointerEvents = miniOp > 0.2 ? 'auto' : 'none';
      }

      if (tagsRef.current) {
        const tagShift = (S[96] - s) * H;
        tagsRef.current.style.clipPath = clip2;
        tagsRef.current.style.transform = `translate3d(0, ${tagShift.toFixed(1)}px, 0)`;
        tagsRef.current.style.opacity = '1';
        tagsRef.current.classList.toggle('tags-active', frame >= 76 && frame <= 136);
      }

      const isBeigeUnderNav = edge1Y < 46 && edge2Y > 46;
      if (isBeigeUnderNav !== navOnBeigeRef.current) {
        navOnBeigeRef.current = isBeigeUnderNav;
        setNavOnBeige(isBeigeUnderNav);
        onNavToneChange?.(isBeigeUnderNav);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(1, now - lastTime));
      lastTime = now;

      const track = trackRef.current;
      const stage = stageRef.current;
      if (track && stage) {
        const rect = track.getBoundingClientRect();
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const mobile = W < 768 || W / Math.max(1, H) <= 0.95;

        const maxScroll = Math.max(1, rect.height - H);
        const progress = clamp(-rect.top / maxScroll, 0, 1);
        const goal = progress * 192;

        const alpha = 1 - Math.exp(-dt / 85);
        cur += (goal - cur) * alpha;
        if (Math.abs(goal - cur) < 0.04) cur = goal;

        pointerRef.current.sx += (pointerRef.current.x - pointerRef.current.sx) * 0.08;
        pointerRef.current.sy += (pointerRef.current.y - pointerRef.current.sy) * 0.08;

        drawFrame(cur, W, H, mobile);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, [reducedMotion, onNavToneChange]);

  if (reducedMotion) {
    return (
      <header id="top" className="relative">
        <div className="bg-[#C8296B] text-[#F5E6D3] min-h-screen flex flex-col justify-between p-[var(--pad)]">
          <div className="flex items-center justify-start sm:justify-center">
            <nav className="flex items-center gap-4 sm:gap-8 px-4 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#F5E6D3] text-[#C8296B] font-anton-label shadow-lg">
              <a href="#products" className="nav-link">{t.nav.products}</a>
              <a href="#gifts" className="nav-link">{t.nav.gifts}</a>
              <a href="#contact" className="nav-link">{t.nav.contact}</a>
            </nav>
          </div>
          <div className="my-auto py-12 grid grid-cols-1 md:grid-cols-2 items-center gap-8 text-center md:text-left">
            <div>
              <img src="/images/oops-logo-sticker.png" alt="OOPS" className="w-40 mx-auto md:mx-0 mb-5" />
              <h1 className="font-anton text-[clamp(48px,11vw,140px)]">{t.film.b1Line1}<br />{t.film.b1Line2}</h1>
              <p className="font-serif-italic text-xl mt-4 max-w-[16em] mx-auto md:mx-0">{heroSubcopy || t.film.b1Sub}</p>
            </div>
            <FloatingArt kind="perfume" className="w-56 sm:w-72 mx-auto" />
          </div>
        </div>
        <div className="bg-[#F5E6D3] text-[#C8296B] min-h-screen flex items-center p-[var(--pad)]">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 w-full text-center md:text-left">
            <div>
              <h2 className="font-anton text-[clamp(44px,10vw,130px)]">{t.film.b2Line1}<br />{t.film.b2Line2} {t.film.b2Line3}</h2>
              <p className="font-serif-italic text-xl mt-5 max-w-[15em] mx-auto md:mx-0">{t.film.b2Sub}</p>
            </div>
            <div className="flex items-center justify-center gap-4">
              <FloatingArt kind="brush" className="w-32 sm:w-40" />
              <FloatingArt kind="compact" className="w-36 sm:w-44" />
            </div>
          </div>
        </div>
        <div className="bg-[#A91E5A] text-[#F5E6D3] min-h-screen flex items-center p-[var(--pad)]">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 w-full text-center md:text-left">
            <div>
              <h2 className="font-anton text-[clamp(44px,10vw,130px)]">{t.film.b3Line1}<br />{t.film.b3Line2}</h2>
              <p className="font-serif-italic text-xl mt-5 max-w-[16em] mx-auto md:mx-0">{t.film.b3Sub}</p>
              <a href="#products" className="oops-btn mt-7">{t.film.b3Cta}</a>
            </div>
            <FloatingArt kind="giftbox" className="w-60 sm:w-72 mx-auto" />
          </div>
        </div>
      </header>
    );
  }

  const pointerTags = [
    { label: t.film.tags.scent, left: '80%', top: '16%', lineW: 'clamp(24px, 3vw, 48px)' },
    { label: t.film.tags.brush, left: '80%', top: '36%', lineW: 'clamp(24px, 3vw, 48px)' },
    { label: t.film.tags.compact, left: '80%', top: '57%', lineW: 'clamp(24px, 3vw, 48px)' },
    { label: t.film.tags.colors, left: '80%', top: '78%', lineW: 'clamp(24px, 3vw, 48px)' },
  ];

  const giantTitleClass = 'font-anton leading-[0.95]';

  return (
    <header
      id="top"
      ref={trackRef}
      className="relative"
      style={{ height: isMobile ? '320vh' : '520vh' }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden select-none bg-[#C8296B]"
      >
        {/* LAYER 1 (z-10): FULL-BLEED COLOR BANDS */}
        <div
          ref={band2BgRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 bg-[#F5E6D3] pointer-events-none will-change-transform"
          style={{ zIndex: 10, height: 0 }}
        />
        <div
          ref={band3BgRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 bg-[#A91E5A] pointer-events-none will-change-transform"
          style={{ zIndex: 11, height: 0 }}
        />

        {/* ============================================================
            MOBILE: UNIFIED 3-SCREEN VERTICAL EDITORIAL WORLD
            zIndex: 35 puts ALL mobile headlines, subtitles & CTA cleanly IN FRONT
            of the pouring liquid stream (z-22) and floating cutouts (z-26) so the
            stream glides gracefully BEHIND the words and never covers them!
           ============================================================ */}
        {isMobile ? (
          <div
            ref={mobileWorldRef}
            className="absolute inset-x-0 top-0 will-change-transform pointer-events-none"
            style={{ zIndex: 35, height: '300svh' }}
          >
            {/* MOBILE SCENE 1 (0 -> 100svh) */}
            <div className="relative w-full h-[100svh]">
              {/* Lush Symmetrical Sweeping Silk Beige Curved Dome at Top */}
              <div
                className="absolute inset-x-0 top-0 h-[37svh] flex items-center justify-center pt-10 pb-4"
                style={{
                  clipPath: 'ellipse(84vw 37svh at 50% 0%)',
                  background:
                    'radial-gradient(ellipse 90% 95% at 50% 35%, #FBF3E8 0%, #F5E6D3 74%, #EBD3B9 100%)',
                }}
              >
                <img
                  src="/images/oops-logo-sticker.png"
                  alt="OOPS — Every gift has a story"
                  className="h-[20svh] max-h-[175px] w-auto object-contain drop-shadow-[0_14px_24px_rgba(200,41,107,0.22)]"
                />
              </div>

              {/* Clean Centered Editorial Headline + Subtitle right beneath the dome */}
              <div
                className="absolute inset-x-0 px-6 text-center"
                style={{ top: '39.5svh' }}
              >
                <h1
                  className="font-anton leading-[0.94] text-[#F5E6D3]"
                  style={{
                    fontSize: 'clamp(40px, 12.2vw, 56px)',
                    textShadow: '0 4px 18px rgba(125, 20, 66, 0.35)',
                  }}
                >
                  <span className="block">{t.film.b1Line1}</span>
                  <span className="block">{t.film.b1Line2}</span>
                </h1>
                <p
                  className="font-serif-italic text-[15px] sm:text-[17px] leading-[1.32] text-[#F5E6D3]/95 mt-2.5 max-w-[270px] mx-auto"
                  style={{ textShadow: '0 2px 12px rgba(125, 20, 66, 0.35)' }}
                >
                  {heroSubcopy || t.film.b1Sub}
                </p>
              </div>
            </div>

            {/* MOBILE SCENE 2 (100svh -> 200svh) — Text floats cleanly ABOVE the pouring stream */}
            <div className="relative w-full h-[100svh]">
              <div
                className="absolute inset-x-0 px-6 py-4 text-center"
                style={{
                  top: '9svh',
                  background:
                    'radial-gradient(ellipse 72% 68% at 50% 52%, rgba(245, 230, 211, 0.84) 0%, rgba(245, 230, 211, 0.42) 56%, rgba(245, 230, 211, 0) 100%)',
                }}
              >
                <h2
                  className="font-anton leading-[0.94] text-[#C8296B]"
                  style={{
                    fontSize: 'clamp(40px, 12vw, 56px)',
                    textShadow:
                      '0 0 18px rgba(245, 230, 211, 0.96), 0 0 6px rgba(245, 230, 211, 0.96)',
                  }}
                >
                  <span className="block">{t.film.b2Line1}</span>
                  <span className="block">
                    {t.film.b2Line2} {t.film.b2Line3}
                  </span>
                </h2>
                <p
                  className="font-serif-italic text-[15px] sm:text-[17px] leading-[1.34] text-[#7D1442] mt-2.5 max-w-[280px] mx-auto"
                  style={{
                    textShadow:
                      '0 0 14px rgba(245, 230, 211, 0.98), 0 0 5px rgba(245, 230, 211, 0.98)',
                  }}
                >
                  {t.film.b2Sub}
                </p>
              </div>
            </div>

            {/* MOBILE SCENE 3 (200svh -> 300svh) — Text & CTA float cleanly ABOVE the pouring stream */}
            <div className="relative w-full h-[100svh]">
              <div
                className="absolute inset-x-0 px-6 py-4 text-center pointer-events-auto"
                style={{
                  top: '9svh',
                  background:
                    'radial-gradient(ellipse 74% 68% at 50% 48%, rgba(169, 30, 90, 0.82) 0%, rgba(169, 30, 90, 0.4) 58%, rgba(169, 30, 90, 0) 100%)',
                }}
              >
                <h2
                  className="font-anton leading-[0.94] text-[#F5E6D3]"
                  style={{
                    fontSize: 'clamp(42px, 12.5vw, 58px)',
                    textShadow:
                      '0 0 20px rgba(169, 30, 90, 0.95), 0 2px 8px rgba(125, 20, 66, 0.65)',
                  }}
                >
                  <span className="block">{t.film.b3Line1}</span>
                  <span className="block">{t.film.b3Line2}</span>
                </h2>
                <p
                  className="font-serif-italic text-[15px] sm:text-[17px] leading-[1.34] text-[#F5E6D3]/95 mt-2.5 max-w-[270px] mx-auto"
                  style={{
                    textShadow:
                      '0 0 16px rgba(169, 30, 90, 0.95), 0 1px 6px rgba(125, 20, 66, 0.65)',
                  }}
                >
                  {t.film.b3Sub}
                </p>
                <div className="mt-4">
                  <a
                    href="#products"
                    className="oops-btn !min-h-[44px] !px-7 !text-[15px] shadow-[0_8px_22px_rgba(125,20,66,0.35)]"
                  >
                    {t.film.b3Cta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ============================================================
             DESKTOP: FULL-BODIED LEFT HALF-CIRCLE + DEPTH-LAYERED HEADLINES
             ============================================================ */
          <>
            <div
              ref={band1ClipRef}
              className="absolute inset-0 pointer-events-none"
              style={{ zIndex: 15 }}
            >
              <div
                ref={beat1HeadRef}
                className="absolute inset-x-0 pointer-events-none will-change-transform"
                style={{ top: '-18svh', height: '136svh' }}
              >
                <div
                  className="absolute inset-0 flex items-center"
                  style={{ paddingLeft: '31vw' }}
                >
                  <h1
                    className={`${giantTitleClass} text-[#F5E6D3]`}
                    style={{ fontSize: 'min(14.2vw, 26.5vh)' }}
                  >
                    <span className="block">{t.film.b1Line1}</span>
                    <span className="block">{t.film.b1Line2}</span>
                  </h1>
                </div>

                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: 'ellipse(44vw 64svh at 0px 68svh)',
                    background:
                      'radial-gradient(ellipse 98% 96% at 0% 50%, #FBF3E8 0%, #F5E6D3 74%, #ECD4BA 100%)',
                  }}
                >
                  <div
                    className="absolute flex items-center justify-center"
                    style={{
                      left: 'clamp(14px, 2.8vw, 44px)',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 'clamp(200px, 25.5vw, 370px)',
                    }}
                  >
                    <img
                      src="/images/oops-logo-sticker.png"
                      alt="OOPS — Every gift has a story"
                      className="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(200,41,107,0.2)]"
                    />
                  </div>

                  <div
                    className="absolute inset-0 flex items-center"
                    style={{ paddingLeft: '31vw' }}
                  >
                    <span
                      aria-hidden="true"
                      className={`${giantTitleClass} text-[#C8296B] block`}
                      style={{ fontSize: 'min(14.2vw, 26.5vh)' }}
                    >
                      <span className="block">{t.film.b1Line1}</span>
                      <span className="block">{t.film.b1Line2}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={beat2HeadRef}
              className="absolute inset-0 flex items-center pointer-events-none will-change-transform"
              style={{ zIndex: 30, paddingInline: 'var(--pad)' }}
            >
              <h2
                className={`${giantTitleClass} text-[#C8296B] max-w-[37vw]`}
                style={{
                  fontSize: 'min(9.8vw, 19vh)',
                  textShadow: '0 0 18px rgba(245, 230, 211, 0.88)',
                }}
              >
                <span className="block">{t.film.b2Line1}</span>
                <span className="block">{t.film.b2Line2}</span>
                <span className="block">{t.film.b2Line3}</span>
              </h2>
            </div>

            <div
              ref={beat3HeadRef}
              className="absolute inset-0 flex items-center pointer-events-none will-change-transform"
              style={{ zIndex: 30, paddingInline: 'var(--pad)' }}
            >
              <h2
                className={`${giantTitleClass} text-[#F5E6D3] max-w-[44vw]`}
                style={{ fontSize: 'min(12.8vw, 23vh)' }}
              >
                <span className="block">{t.film.b3Line1}</span>
                <span className="block">{t.film.b3Line2}</span>
              </h2>
            </div>
          </>
        )}

        {/* LAYER 2B (z-20): TILTED CRYSTAL PERFUME BOTTLE — RIGHT BEHIND THE POUR CANVAS
            SO THE GOLDEN LIQUID VISIBLY WELLS UP AND ROLLS RIGHT OUT OF THE GLASS MOUTH! */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 20 }}>
          <div
            ref={bottleWrapRef}
            className="absolute top-0 left-0 w-[158px] sm:w-[270px] lg:w-[410px] will-change-transform"
          >
            <FloatingArt kind="perfume" className="w-full h-auto" />
          </div>
        </div>

        {/* LAYER 3 (z-22): CONTINUOUS SCULPTED LIQUID PERFUME POUR & PETALS CANVAS */}
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Continuous golden-rose perfume pour cascading from a tilted crystal bottle through floating makeup brushes, velvet blush, scent petals and colored pencils into an open OOPS gift box"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 22 }}
        />

        {/* LAYER 4 (z-26): FRAMELESS FLOATING CUTOUT OBJECTS (FRONT OF GIFT BOX CATCHES STREAM, BEHIND TEXT!) */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 26 }}>
          <div
            ref={brushWrapRef}
            className="absolute top-0 left-0 w-[96px] md:w-[clamp(140px,13vw,200px)] will-change-transform"
          >
            <FloatingArt kind="brush" className="w-full h-auto" />
          </div>

          <div
            ref={compactWrapRef}
            className="absolute top-0 left-0 w-[104px] md:w-[clamp(145px,13.2vw,205px)] will-change-transform"
          >
            <FloatingArt kind="compact" className="w-full h-auto" />
          </div>

          <div
            ref={pencilsWrapRef}
            className="absolute top-0 left-0 w-[92px] md:w-[clamp(132px,12.4vw,190px)] will-change-transform"
          >
            <FloatingArt kind="pencils" className="w-full h-auto" />
          </div>

          <div
            ref={shampooWrapRef}
            className="absolute top-0 left-0 w-[84px] md:w-[clamp(118px,10.8vw,168px)] will-change-transform"
          >
            <FloatingArt kind="shampoo" className="w-full h-auto" />
          </div>

          <div
            ref={giftBoxWrapRef}
            className="absolute top-0 left-0 w-[205px] sm:w-[290px] lg:w-[410px] will-change-transform"
          >
            <FloatingArt kind="giftbox" className="w-full h-auto" />
          </div>
        </div>

        {/* LAYER 5 (z-34): DESKTOP FOREGROUND COPY, CTA & POINTER TAGS */}
        {!isMobile && (
          <>
            <div
              ref={beat1SubRef}
              className="absolute inset-0 pointer-events-none will-change-transform"
              style={{ zIndex: 34 }}
            >
              <div
                className="absolute"
                style={{
                  left: '43.5vw',
                  right: 'var(--pad)',
                  top: 'calc(50% + min(14.8vw, 27.5vh))',
                }}
              >
                <p
                  className="font-serif-italic text-[#F5E6D3] leading-[1.26]"
                  style={{ fontSize: 'clamp(17px, 1.55vw, 24px)', maxWidth: '17em' }}
                >
                  {heroSubcopy || t.film.b1Sub}
                </p>
              </div>
            </div>

            <div
              ref={beat2SubRef}
              className="absolute inset-0 pointer-events-none will-change-transform"
              style={{ zIndex: 34, paddingInline: 'var(--pad)' }}
            >
              <div
                className="absolute left-[var(--pad)] right-[var(--pad)]"
                style={{ top: 'calc(50% + min(15.2vw, 29vh))' }}
              >
                <p
                  className="font-serif-italic text-[#7D1442] leading-[1.26]"
                  style={{
                    fontSize: 'clamp(17px, 1.5vw, 23px)',
                    maxWidth: '13.5em',
                    textShadow: '0 0 14px rgba(245, 230, 211, 0.92)',
                  }}
                >
                  {t.film.b2Sub}
                </p>
              </div>
            </div>

            <div
              ref={beat3SubRef}
              className="absolute inset-0 pointer-events-none will-change-transform"
              style={{ zIndex: 34, paddingInline: 'var(--pad)' }}
            >
              <div
                className="absolute left-[var(--pad)] right-[var(--pad)] pointer-events-auto"
                style={{ top: 'calc(50% + min(13.2vw, 23.5vh))' }}
              >
                <p
                  className="font-serif-italic text-[#F5E6D3] leading-[1.26]"
                  style={{ fontSize: 'clamp(18px, 1.55vw, 24px)', maxWidth: '15.5em' }}
                >
                  {t.film.b3Sub}
                </p>
                <div className="mt-6">
                  <a href="#products" className="oops-btn">
                    {t.film.b3Cta}
                  </a>
                </div>
              </div>
            </div>

            <ul
              ref={tagsRef}
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 list-none m-0 p-0 pointer-events-none will-change-transform text-[#C8296B]"
              style={{ zIndex: 36 }}
            >
              {pointerTags.map((tag, i) => (
                <li
                  key={i}
                  className="absolute flex items-center gap-2.5"
                  style={{ left: tag.left, top: tag.top }}
                >
                  <span className="tag-line block shrink-0" style={{ width: tag.lineW }} />
                  <span
                    className="tag-text font-anton leading-[1.02] block whitespace-nowrap"
                    style={{
                      fontSize: 'clamp(15px, 1.2vw, 20px)',
                      textShadow:
                        '0 0 14px rgba(245, 230, 211, 0.98), 0 0 5px rgba(245, 230, 211, 0.98)',
                    }}
                  >
                    <span className="block">{tag.label[0]}</span>
                    <span className="block">{tag.label[1]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* LAYER 6 (z-45): CLEAN RESPONSIVE NAV PILL */}
        <div
          className="absolute top-0 inset-x-0 flex items-center justify-between pointer-events-none"
          style={{
            zIndex: 45,
            padding: isMobile ? '12px 14px' : '20px var(--pad)',
          }}
        >
          <a
            ref={navMiniLogoRef}
            href="#top"
            aria-label="Back to top"
            style={{ opacity: 0, pointerEvents: 'none' }}
            className="w-11 h-11 rounded-full bg-[#F5E6D3] p-0.5 shadow-md shrink-0 transition-opacity duration-200 hidden md:block"
          >
            <img
              src="/images/oops-logo-circle.png"
              alt="OOPS"
              className="w-full h-full rounded-full object-cover"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className={`pointer-events-auto md:absolute md:left-1/2 md:-translate-x-1/2 inline-flex items-center gap-0.5 sm:gap-2 p-1 sm:p-1.5 rounded-full border-2 shadow-[0_10px_28px_rgba(125,20,66,0.22)] transition-colors duration-200 ${
              navOnBeige
                ? 'bg-[#C8296B] text-[#F5E6D3] border-[#7D1442]/30'
                : 'bg-[#F5E6D3] text-[#C8296B] border-[#C8296B]/25'
            }`}
          >
            {[
              { href: '#products', label: t.nav.products },
              { href: '#gifts', label: t.nav.gifts },
              { href: '#contact', label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`font-anton-label text-[13px] sm:text-[17px] px-3 sm:px-6 py-2 sm:py-2.5 rounded-full no-underline transition-colors duration-200 ${
                  navOnBeige
                    ? 'hover:bg-[#F5E6D3] hover:text-[#C8296B]'
                    : 'hover:bg-[#C8296B] hover:text-[#F5E6D3]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="w-16 sm:w-28" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
};
