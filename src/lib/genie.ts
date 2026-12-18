import type { AppId } from "@/types/os";

export type GenieDirection = "minimize" | "restore";

type GenieOptions = {
  element: HTMLElement;
  winRect: DOMRect;
  dockRect: DOMRect;
  direction: GenieDirection;
  onComplete: () => void;
};

const MINIMIZE_DURATION_MS = 720;
const RESTORE_DURATION_MS = 700;
const MIN_STRIPS = 32;
const MAX_STRIPS = 64;
const TARGET_STRIP_PX = 8;
const PATH_SAMPLES = 24;
const BASE_CORNER_RADIUS = 12;
// Slight vertical overlap prevents subpixel hairline seams between adjacent strips.
const STRIP_OVERLAP_PX = 0.85;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInQuad(t: number): number {
  return t * t;
}

/**
 * Finds the Dock icon bounding box for a given app id.
 */
export function getDockIconRect(appId: AppId): DOMRect | null {
  const el = document.querySelector<HTMLElement>(`[data-dock-app="${appId}"]`);
  return el ? el.getBoundingClientRect() : null;
}

/**
 * Builds a smooth vector SVG/CSS path for the deformed window silhouette
 * with rounded corners and continuous curved side edges.
 */
function buildGenieSilhouettePath(
  topY: number,
  bottomY: number,
  getLeft: (y: number) => number,
  getRight: (y: number) => number,
  t: number,
): string {
  const height = Math.max(1, bottomY - topY);
  const leftTop = getLeft(topY);
  const rightTop = getRight(topY);
  const leftBot = getLeft(bottomY);
  const rightBot = getRight(bottomY);

  const topWidth = Math.max(1, rightTop - leftTop);
  const botWidth = Math.max(1, rightBot - leftBot);

  const rTop = Math.min(BASE_CORNER_RADIUS, topWidth * 0.45, height * 0.45);
  const rBot = Math.min(BASE_CORNER_RADIUS * (1 - t * 0.55), botWidth * 0.45, height * 0.45);

  const yStart = topY + rTop;
  const yEnd = Math.max(yStart, bottomY - rBot);

  const rightAtTopR = getRight(yStart);
  const leftAtBotR = getLeft(yEnd);

  const parts: string[] = [
    `M ${(leftTop + rTop).toFixed(2)} ${topY.toFixed(2)}`,
    `L ${(rightTop - rTop).toFixed(2)} ${topY.toFixed(2)}`,
    `Q ${rightTop.toFixed(2)} ${topY.toFixed(2)} ${rightAtTopR.toFixed(2)} ${yStart.toFixed(2)}`,
  ];

  for (let i = 1; i <= PATH_SAMPLES; i++) {
    const y = lerp(yStart, yEnd, i / PATH_SAMPLES);
    parts.push(`L ${getRight(y).toFixed(2)} ${y.toFixed(2)}`);
  }

  parts.push(`Q ${rightBot.toFixed(2)} ${bottomY.toFixed(2)} ${(rightBot - rBot).toFixed(2)} ${bottomY.toFixed(2)}`);
  parts.push(`L ${(leftBot + rBot).toFixed(2)} ${bottomY.toFixed(2)}`);
  parts.push(`Q ${leftBot.toFixed(2)} ${bottomY.toFixed(2)} ${leftAtBotR.toFixed(2)} ${yEnd.toFixed(2)}`);

  for (let i = PATH_SAMPLES - 1; i >= 0; i--) {
    const y = lerp(yStart, yEnd, i / PATH_SAMPLES);
    parts.push(`L ${getLeft(y).toFixed(2)} ${y.toFixed(2)}`);
  }

  parts.push(`Q ${leftTop.toFixed(2)} ${topY.toFixed(2)} ${(leftTop + rTop).toFixed(2)} ${topY.toFixed(2)}`);
  parts.push("Z");

  return parts.join(" ");
}

/**
 * Creates a lightweight static template clone of `element` for Genie strip slicing.
 * Embedded frames (`iframe`, `object`, `embed`, `video`) are replaced with static
 * placeholders so animating a window never instantiates 32-64 duplicate PDF/media views.
 */
function createGenieTemplate(element: HTMLElement): {
  template: HTMLElement;
  scrollOffsets: { index: number; top: number; left: number }[];
} {
  const template = element.cloneNode(true) as HTMLElement;

  // Replace heavy embedded elements with lightweight visual placeholders before slicing.
  const liveEmbeds = element.querySelectorAll<HTMLElement>("iframe, object, embed, video");
  const clonedEmbeds = template.querySelectorAll<HTMLElement>("iframe, object, embed, video");

  clonedEmbeds.forEach((clonedNode, i) => {
    const liveNode = liveEmbeds[i];
    const placeholder = document.createElement("div");
    placeholder.className = clonedNode.className;
    placeholder.style.cssText = clonedNode.style.cssText;

    const bg = liveNode ? getComputedStyle(liveNode).backgroundColor : "";
    const hasOpaqueBg = bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent";
    placeholder.style.backgroundColor = hasOpaqueBg ? bg : "#525659";
    placeholder.style.display = "flex";
    placeholder.style.alignItems = "center";
    placeholder.style.justifyContent = "center";
    placeholder.style.overflow = "hidden";
    placeholder.style.pointerEvents = "none";

    // Render a subtle document-sheet silhouette inside iframe placeholders so PDFs look natural while warping.
    if (clonedNode.tagName === "IFRAME") {
      const sheet = document.createElement("div");
      sheet.style.cssText =
        "width:72%;height:86%;background:#ffffff;box-shadow:0 2px 10px rgba(0,0,0,0.35);border-radius:2px;opacity:0.92;";
      placeholder.appendChild(sheet);
    }

    clonedNode.replaceWith(placeholder);
  });

  // Capture scroll offsets of scrollable descendants using indices aligned with the sanitized template.
  const scrollOffsets: { index: number; top: number; left: number }[] = [];
  const allSourceNodes = element.querySelectorAll<HTMLElement>("*");
  allSourceNodes.forEach((node, index) => {
    if (node.scrollTop > 0 || node.scrollLeft > 0) {
      scrollOffsets.push({ index, top: node.scrollTop, left: node.scrollLeft });
    }
  });

  return { template, scrollOffsets };
}

/**
 * Runs a hardware-accelerated horizontal slice-mesh Genie animation
 * with a vector-antialiased outer silhouette, consistent 1px vector border,
 * and unclipped soft shadow.
 */
export function playGenieAnimation({
  element,
  winRect,
  dockRect,
  direction,
  onComplete,
}: GenieOptions): () => void {
  if (winRect.width <= 0 || winRect.height <= 0 || dockRect.width <= 0 || dockRect.height <= 0) {
    onComplete();
    return () => {};
  }

  const stripCount = clamp(Math.round(winRect.height / TARGET_STRIP_PX), MIN_STRIPS, MAX_STRIPS);
  const sliceHeight = winRect.height / stripCount;

  const { template, scrollOffsets } = createGenieTemplate(element);

  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:45;pointer-events:none;overflow:hidden;contain:layout style paint;";

  // Layer 1: Soft unclipped shadow rendered from the smooth vector silhouette.
  const svgNS = "http://www.w3.org/2000/svg";
  const shadowSvg = document.createElementNS(svgNS, "svg");
  shadowSvg.setAttribute("width", "100%");
  shadowSvg.setAttribute("height", "100%");
  shadowSvg.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;filter:drop-shadow(0 18px 26px rgba(0,0,0,0.28));";
  const shadowPath = document.createElementNS(svgNS, "path");
  shadowPath.setAttribute("fill", "rgba(0,0,0,0.12)");
  shadowSvg.appendChild(shadowPath);
  overlay.appendChild(shadowSvg);

  // Layer 2: Clipped mesh container so outer edges & rounded corners are anti-aliased.
  const meshContainer = document.createElement("div");
  meshContainer.style.cssText = "position:fixed;inset:0;pointer-events:none;overflow:hidden;";
  overlay.appendChild(meshContainer);

  const strips: HTMLDivElement[] = [];

  for (let i = 0; i < stripCount; i++) {
    const sliceTop = i * sliceHeight;

    const strip = document.createElement("div");
    strip.style.cssText = [
      "position:fixed",
      "top:0",
      "left:0",
      `width:${winRect.width}px`,
      `height:${sliceHeight}px`,
      "overflow:hidden",
      "transform-origin:0 0",
      "will-change:transform",
      "backface-visibility:hidden",
    ].join(";");

    const clone = template.cloneNode(true) as HTMLElement;
    // Border, rounded corners, and shadow are handled by the vector silhouette layers.
    clone.classList.remove("hidden", "invisible", "rounded-xl", "shadow-xl", "ring-1");
    clone.style.position = "relative";
    clone.style.top = "0px";
    clone.style.left = "0px";
    clone.style.right = "auto";
    clone.style.bottom = "auto";
    clone.style.margin = "0";
    clone.style.borderRadius = "0px";
    clone.style.boxShadow = "none";
    clone.style.width = `${winRect.width}px`;
    clone.style.height = `${winRect.height}px`;
    clone.style.transform = `translate3d(0, ${-sliceTop}px, 0)`;
    clone.style.opacity = "1";
    clone.style.visibility = "visible";
    clone.style.display = "flex";
    clone.style.pointerEvents = "none";

    strip.appendChild(clone);
    meshContainer.appendChild(strip);
    strips.push(strip);
  }

  // Layer 3: Crisp 1px vector border matching the exact silhouette at native DPR.
  const borderSvg = document.createElementNS(svgNS, "svg");
  borderSvg.setAttribute("width", "100%");
  borderSvg.setAttribute("height", "100%");
  borderSvg.setAttribute("shape-rendering", "geometricPrecision");
  borderSvg.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;";
  const borderPath = document.createElementNS(svgNS, "path");
  borderPath.setAttribute("fill", "none");
  borderPath.setAttribute("stroke", "rgba(0,0,0,0.16)");
  borderPath.setAttribute("stroke-width", "1");
  borderPath.setAttribute("vector-effect", "non-scaling-stroke");
  borderSvg.appendChild(borderPath);
  overlay.appendChild(borderSvg);

  document.body.appendChild(overlay);

  // Restore scroll positions inside the cloned DOM after mounting.
  if (scrollOffsets.length > 0) {
    for (const strip of strips) {
      const cloneNodes = strip.firstElementChild?.querySelectorAll<HTMLElement>("*");
      if (!cloneNodes) continue;
      for (const offset of scrollOffsets) {
        const target = cloneNodes[offset.index];
        if (target) {
          target.scrollTop = offset.top;
          target.scrollLeft = offset.left;
        }
      }
    }
  }

  const dockCenterX = dockRect.left + dockRect.width / 2;
  const dockTargetY = dockRect.top + dockRect.height * 0.42;
  const funnelSpanY = Math.max(1, dockTargetY - winRect.top);
  const duration = direction === "minimize" ? MINIMIZE_DURATION_MS : RESTORE_DURATION_MS;

  let rafId = 0;
  let cancelled = false;
  const startTime = performance.now();

  const renderFrame = (t: number) => {
    const pinch = smoothstep(0, 0.38, t);

    const mouthHalfWidth = lerp(Math.max(10, dockRect.width * 0.3), 4, smoothstep(0.65, 1, t));
    const targetLeft = dockCenterX - mouthHalfWidth;
    const targetRight = dockCenterX + mouthHalfWidth;

    const bottomProgress = smoothstep(0, 0.42, t);
    const topProgress = easeInQuad(clamp((t - 0.1) / 0.9, 0, 1));

    const currentBottom = lerp(winRect.bottom, dockTargetY, bottomProgress);
    const currentTop = lerp(winRect.top, dockTargetY, topProgress);

    const getLeft = (y: number) => {
      const s = clamp((y - winRect.top) / funnelSpanY, 0, 1);
      const curve = (1 - Math.cos(Math.PI * s)) * 0.5;
      return lerp(winRect.left, lerp(winRect.left, targetLeft, curve), pinch);
    };

    const getRight = (y: number) => {
      const s = clamp((y - winRect.top) / funnelSpanY, 0, 1);
      const curve = (1 - Math.cos(Math.PI * s)) * 0.5;
      return lerp(winRect.right, lerp(winRect.right, targetRight, curve), pinch);
    };

    const opacity = 1 - smoothstep(0.86, 1, t);
    overlay.style.opacity = opacity.toFixed(3);

    const silhouetteD = buildGenieSilhouettePath(currentTop, currentBottom, getLeft, getRight, t);
    meshContainer.style.clipPath = `path("${silhouetteD}")`;
    shadowPath.setAttribute("d", silhouetteD);
    borderPath.setAttribute("d", silhouetteD);

    for (let i = 0; i < stripCount; i++) {
      const u0 = i / stripCount;
      const u1 = (i + 1) / stripCount;

      const y0 = lerp(currentTop, currentBottom, u0);
      const y1 = lerp(currentTop, currentBottom, u1);
      const stripHeight = Math.max(0.25, y1 - y0);

      const left0 = getLeft(y0);
      const right0 = getRight(y0);
      const left1 = getLeft(y1);
      const right1 = getRight(y1);

      const width0 = Math.max(0.5, right0 - left0);
      const width1 = Math.max(0.5, right1 - left1);
      // Slight horizontal expansion ensures the sheared strip fully fills the vector clip-path.
      const avgWidth = Math.max(width0, width1) + 2;

      const center0 = (left0 + right0) * 0.5;
      const center1 = (left1 + right1) * 0.5;
      const shearX = (center1 - center0) / sliceHeight;

      const overlap = i < stripCount - 1 ? STRIP_OVERLAP_PX : 0;
      const scaleX = avgWidth / winRect.width;
      const scaleY = (stripHeight + overlap) / sliceHeight;
      const tx = center0 - avgWidth * 0.5;

      strips[i].style.transform = `matrix(${scaleX.toFixed(4)}, 0, ${shearX.toFixed(4)}, ${scaleY.toFixed(4)}, ${tx.toFixed(2)}, ${y0.toFixed(2)})`;
    }
  };

  renderFrame(direction === "minimize" ? 0 : 1);

  const tick = (now: number) => {
    if (cancelled) return;
    const raw = clamp((now - startTime) / duration, 0, 1);
    const t = direction === "minimize" ? easeInOutCubic(raw) : 1 - easeOutCubic(raw);

    renderFrame(t);

    if (raw < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      onComplete();
      rafId = requestAnimationFrame(() => {
        overlay.remove();
      });
    }
  };

  rafId = requestAnimationFrame(tick);

  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
    overlay.remove();
  };
}
