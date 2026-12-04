export const VEXIQUEST_SHARE_URL = 'https://vexiquest.vercel.app';

export function buildDiscoveryShareMessage(countryName: string): string {
  return [
    `I've just finished exploring ${countryName} on VexiQuest!`,
    '',
    'I got to learn about its flag, history and geography, discovered a few interesting facts, and earned a new stamp in MY ATLAS.',
    '',
    "Give it a try too — it's a fun way to discover countries!",
    '',
    VEXIQUEST_SHARE_URL,
  ].join('\n');
}

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

export async function triggerCountryDiscoveryShare(
  countryName: string,
  preferClipboardFallback: boolean = false
): Promise<ShareOutcome> {
  const text = buildDiscoveryShareMessage(countryName);

  if (!preferClipboardFallback && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      // Pass text only so the single VEXIQUEST_SHARE_URL inside text is never duplicated by OS share sheets
      await navigator.share({
        title: `${countryName} Discovery — VexiQuest`,
        text,
      });
      return 'shared';
    } catch (err) {
      if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through cleanly to clipboard copy when native Web Share cannot run in this context
    }
  }

  return copyDiscoveryShareMessage(countryName);
}

export async function copyDiscoveryShareMessage(countryName: string): Promise<ShareOutcome> {
  const text = buildDiscoveryShareMessage(countryName);

  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return 'copied';
    } catch {
      // Try execCommand fallback below before reporting failure
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) return 'copied';
    } catch {
      return 'failed';
    }
  }

  return 'failed';
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function traceTicketPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  stubX: number
) {
  const c = 10; // restrained stepped retro corners
  const sideR = 20;
  const seamR = 16;
  const midY = y + h / 2;

  ctx.beginPath();
  // Top-left stepped corner
  ctx.moveTo(x + c, y);
  ctx.lineTo(x + c, y + 5);
  ctx.lineTo(x + c + 5, y + 5);
  ctx.lineTo(x + c + 5, y);
  // Top edge to perforation notch
  ctx.lineTo(stubX - seamR, y);
  ctx.arc(stubX, y, seamR, Math.PI, 0, true);
  // Top edge to top-right stepped corner
  ctx.lineTo(x + w - c - 5, y);
  ctx.lineTo(x + w - c - 5, y + 5);
  ctx.lineTo(x + w - c, y + 5);
  ctx.lineTo(x + w - c, y);
  ctx.lineTo(x + w, y + c);
  // Right semicircular notch
  ctx.lineTo(x + w, midY - sideR);
  ctx.arc(x + w, midY, sideR, -Math.PI / 2, Math.PI / 2, true);
  ctx.lineTo(x + w, y + h - c);
  // Bottom-right stepped corner
  ctx.lineTo(x + w - c, y + h);
  ctx.lineTo(x + w - c, y + h - 5);
  ctx.lineTo(x + w - c - 5, y + h - 5);
  ctx.lineTo(x + w - c - 5, y + h);
  // Bottom edge back to perforation notch
  ctx.lineTo(stubX + seamR, y + h);
  ctx.arc(stubX, y + h, seamR, 0, Math.PI, true);
  // Bottom edge to bottom-left stepped corner
  ctx.lineTo(x + c + 5, y + h);
  ctx.lineTo(x + c + 5, y + h - 5);
  ctx.lineTo(x + c, y + h - 5);
  ctx.lineTo(x + c, y + h);
  ctx.lineTo(x, y + h - c);
  // Left semicircular notch
  ctx.lineTo(x, midY + sideR);
  ctx.arc(x, midY, sideR, Math.PI / 2, -Math.PI / 2, true);
  ctx.lineTo(x, y + c);
  ctx.closePath();
}

/**
 * Generates a refined retro-arcade Country Discovery Ticket PNG with selective palette
 * hierarchy, varied VexiQuest typography, perforated detachable stub, and clean solid
 * deep-teal/arcade-black surface (zero grid or repeating pattern).
 */
export async function generateDiscoveryCardPng(
  countryName: string,
  countryCode: string,
  stampsCount: number
): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading timeout
    }
  }

  const W = 1200;
  const H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  // Clean dark arcade backdrop (zero grid, zero checkerboard, zero tiled texture)
  ctx.fillStyle = '#0B1114';
  ctx.fillRect(0, 0, W, H);
  const bgVignette = ctx.createRadialGradient(W * 0.44, H * 0.48, 80, W * 0.5, H * 0.5, W * 0.72);
  bgVignette.addColorStop(0, '#142225');
  bgVignette.addColorStop(1, '#090E11');
  ctx.fillStyle = bgVignette;
  ctx.fillRect(0, 0, W, H);

  const tx = 48;
  const ty = 46;
  const tw = 1104;
  const th = 538;
  const stubX = 884;
  const stubW = tx + tw - stubX;
  const stubCx = stubX + stubW / 2;

  // Soft elevation shadow under ticket
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  traceTicketPath(ctx, tx, ty, tw, th, stubX);
  ctx.fillStyle = '#12191D';
  ctx.fill();
  ctx.restore();

  // Clip ticket silhouette interior
  ctx.save();
  traceTicketPath(ctx, tx, ty, tw, th, stubX);
  ctx.clip();

  // Subtle tonal surface across main ticket (#1C3435 -> #12191D)
  const mainSurface = ctx.createLinearGradient(tx, ty, stubX, ty + th);
  mainSurface.addColorStop(0, '#1B3233');
  mainSurface.addColorStop(0.65, '#152527');
  mainSurface.addColorStop(1, '#12191D');
  ctx.fillStyle = mainSurface;
  ctx.fillRect(tx, ty, stubX - tx, th);

  // Darker arcade-black stub panel for natural tactile contrast
  ctx.fillStyle = '#10181C';
  ctx.fillRect(stubX, ty, stubW, th);

  // Subtle top header band inside main ticket
  ctx.fillStyle = 'rgba(18, 25, 29, 0.55)';
  ctx.fillRect(tx, ty, stubX - tx, 84);
  ctx.restore();

  // Single refined amber/gold outline along the notched ticket perimeter
  traceTicketPath(ctx, tx, ty, tw, th, stubX);
  ctx.strokeStyle = '#B9823E';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Thin structural divider under header band
  ctx.fillStyle = '#284B45';
  ctx.fillRect(tx + 36, ty + 84, stubX - tx - 72, 1);

  // Clean perforated seam divider
  ctx.save();
  ctx.strokeStyle = '#B9823E';
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 7]);
  ctx.beginPath();
  ctx.moveTo(stubX, ty + 24);
  ctx.lineTo(stubX, ty + th - 24);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Top Header: VexiQuest Wordmark + Subtle Oxide-Red Pass Label
  try {
    const logo = await loadImg('/branding/vexiquest-wordmark.png');
    const targetW = 192;
    const targetH = (logo.height / logo.width) * targetW;
    ctx.drawImage(logo, tx + 38, ty + 22, targetW, targetH);
  } catch {
    ctx.fillStyle = '#E8DDBD';
    ctx.font = 'bold 18px "Press Start 2P", monospace';
    ctx.fillText('VEXIQUEST', tx + 38, ty + 52);
  }

  // Selective Press Start 2P accent pill on right side of header
  ctx.fillStyle = '#984B3D';
  ctx.fillRect(stubX - 278, ty + 27, 240, 30);
  ctx.fillStyle = '#E8DDBD';
  ctx.font = '700 9px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('COUNTRY DISCOVERY PASS', stubX - 158, ty + 47);
  ctx.textAlign = 'left';

  // Main Section — Left Typography Column (purposeful editorial spacing, no redundant boxes)
  const leftX = tx + 44;

  ctx.fillStyle = '#52746A';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText('COUNTRY DISCOVERED', leftX, ty + 142);

  // Clean prominent Country Name (high-readability display rather than heavy pixel blocks)
  ctx.fillStyle = '#E8DDBD';
  ctx.font = '700 50px "IBM Plex Mono", "Segoe UI", sans-serif';
  ctx.fillText(countryName, leftX, ty + 202, 430);

  // Warm ivory readable completion summary
  ctx.fillStyle = '#D5CCB0';
  ctx.font = '400 19px "IBM Plex Mono", monospace';
  ctx.fillText('Explored its flag, history, geography', leftX, ty + 256);
  ctx.fillText('and fascinating facts.', leftX, ty + 284);

  // Clean inline Atlas progress strip with subtle left accent rule (no loud gold box)
  ctx.fillStyle = '#C49B51';
  ctx.fillRect(leftX, ty + 322, 3, 44);
  ctx.fillStyle = '#52746A';
  ctx.font = '600 12px "IBM Plex Mono", monospace';
  ctx.fillText('MY ATLAS RECORD', leftX + 16, ty + 338);
  ctx.fillStyle = '#E8DDBD';
  ctx.font = '400 34px "VT323", "IBM Plex Mono", monospace';
  ctx.fillText(`${stampsCount} / 195 COUNTRIES`, leftX + 16, ty + 368);

  // Main Section — Right National Flag & Restrained Discovery Stamp
  let loadedFlag: HTMLImageElement | null = null;
  try {
    loadedFlag = await loadImg(`/flags/${countryCode.toLowerCase()}.svg`);
    const maxFW = 264;
    const maxFH = 172;
    const ratio = loadedFlag.width && loadedFlag.height ? loadedFlag.width / loadedFlag.height : 1.5;
    let drawW = maxFW;
    let drawH = drawW / ratio;
    if (drawH > maxFH) {
      drawH = maxFH;
      drawW = drawH * ratio;
    }
    const fx = stubX - 42 - maxFW + (maxFW - drawW) / 2;
    const fy = ty + 124 + (maxFH - drawH) / 2;

    // Subtle elevation + hairline rim so flag stays clean and unaltered
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    ctx.drawImage(loadedFlag, fx, fy, drawW, drawH);
    ctx.restore();

    ctx.strokeStyle = 'rgba(232, 221, 189, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(fx, fy, drawW, drawH);
  } catch {
    // ignore if offline
  }

  // Restrained Oxide-Red & Muted-Amber Stamp Seal (noticeable, not overpowering)
  ctx.save();
  ctx.translate(stubX - 114, ty + 362);
  ctx.rotate(-0.11);
  ctx.fillStyle = 'rgba(152, 75, 61, 0.16)';
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#984B3D';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#C49B51';
  ctx.font = '600 9.5px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ATLAS STAMP', 0, -16);
  ctx.fillStyle = '#E8DDBD';
  ctx.font = '700 22px "IBM Plex Mono", monospace';
  ctx.fillText(countryCode.toUpperCase(), 0, 7);
  ctx.fillStyle = '#52746A';
  ctx.font = '600 9.5px "IBM Plex Mono", monospace';
  ctx.fillText('VERIFIED', 0, 25);
  ctx.restore();

  // Footer Row on Main Ticket: Exact Tagline + Subtle Single URL
  ctx.fillStyle = '#284B45';
  ctx.fillRect(tx + 36, ty + th - 82, stubX - tx - 72, 1);
  ctx.fillStyle = '#E8DDBD';
  ctx.font = '700 21px "IBM Plex Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('Explore, Learn, Discover!', leftX, ty + th - 38);

  ctx.fillStyle = '#B9823E';
  ctx.font = '500 15px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('https://vexiquest.vercel.app', stubX - 38, ty + th - 39);

  // =========================================================================
  // DETACHABLE RIGHT TICKET STUB
  // =========================================================================
  ctx.textAlign = 'center';
  ctx.fillStyle = '#C49B51';
  ctx.font = '700 11px "IBM Plex Mono", monospace';
  ctx.fillText('EXPEDITION STUB', stubCx, ty + 52);

  ctx.fillStyle = '#284B45';
  ctx.fillRect(stubX + 26, ty + 84, stubW - 52, 1);

  if (loadedFlag) {
    const sMaxW = 104;
    const sMaxH = 68;
    const ratio = loadedFlag.width && loadedFlag.height ? loadedFlag.width / loadedFlag.height : 1.5;
    let sw = sMaxW;
    let sh = sw / ratio;
    if (sh > sMaxH) {
      sh = sMaxH;
      sw = sh * ratio;
    }
    const sx = stubCx - sw / 2;
    const sy = ty + 118 + (sMaxH - sh) / 2;
    ctx.drawImage(loadedFlag, sx, sy, sw, sh);
    ctx.strokeStyle = 'rgba(232, 221, 189, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(sx, sy, sw, sh);
  }

  // VT323 Display Country Abbreviation on Stub
  ctx.fillStyle = '#984B3D';
  ctx.fillRect(stubCx - 42, ty + 220, 84, 48);
  ctx.fillStyle = '#E8DDBD';
  ctx.font = '400 42px "VT323", monospace';
  ctx.fillText(countryCode.toUpperCase(), stubCx, ty + 256);

  // Completion indicator
  ctx.fillStyle = '#E8DDBD';
  ctx.font = '600 14px "IBM Plex Mono", monospace';
  ctx.fillText('4 / 4 CHAPTERS', stubCx, ty + 324);
  ctx.fillStyle = '#52746A';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText('COMPLETE', stubCx, ty + 346);

  ctx.fillStyle = '#284B45';
  ctx.fillRect(stubX + 26, ty + th - 82, stubW - 52, 1);
  ctx.fillStyle = '#C49B51';
  ctx.font = '700 8.5px "Press Start 2P", monospace';
  ctx.fillText('MY ATLAS', stubCx, ty + th - 39);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}
