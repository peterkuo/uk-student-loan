// Bespoke Muji-inspired geometric icon for UK Student Loan Write-Off.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  const br = (bg >> 16) & 255, bgc = (bg >> 8) & 255, bb = bg & 255;
  const fr = (fg >> 16) & 255, fgc = (fg >> 8) & 255, fb = fg & 255;
  const r = Math.round(br + (fr - br) * a);
  const g = Math.round(bgc + (fgc - bgc) * a);
  const b = Math.round(bb + (fb - bb) * a);
  return (r << 16) | (g << 8) | b;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const bg = 0x345747;
  const paper = 0xf5f3ec;
  const gold = 0xd6b57c;
  const stroke = Math.max(1.5, n * 0.036);

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n;
      const v = (y + 0.5) / n;
      let color = bg;

      // Subtle inner frame
      const fx = Math.abs(u - 0.5);
      const fy = Math.abs(v - 0.5);
      const frameDist = Math.abs(Math.max(fx, fy) - 0.36);
      if (frameDist < 0.015) {
        const alpha = Math.max(0, 1 - frameDist / 0.015) * 0.35;
        color = blend(color, paper, alpha);
      }

      // Baseline (write-off horizon) at v = 0.70 from u = 0.22 to 0.78
      if (u >= 0.20 && u <= 0.80) {
        const dy = Math.abs(v - 0.70) * n;
        if (dy < stroke) {
          color = blend(color, paper, Math.min(1, (stroke - dy) / 1.5));
        }
      }

      // Standard balance arc (rises slightly then slopes down towards write-off cliff)
      if (u >= 0.23 && u <= 0.76) {
        const t = (u - 0.23) / 0.53;
        const curveV = 0.42 - 0.14 * Math.sin(t * Math.PI * 0.9) + 0.18 * t * t;
        const dist = Math.abs(v - curveV) * n;
        if (dist < stroke * 1.1) {
          color = blend(color, paper, Math.min(1, (stroke * 1.1 - dist) / 1.5));
        }
      }

      // Write-off vertical drop tick at u = 0.76 (from curve to baseline)
      if (v >= 0.46 && v <= 0.70) {
        const dx = Math.abs(u - 0.76) * n;
        if (dx < stroke * 0.85) {
          color = blend(color, gold, Math.min(1, (stroke * 0.85 - dx) / 1.5));
        }
      }

      // Overpay / payoff line (warm gold curve reaching baseline at u = 0.62)
      if (u >= 0.23 && u <= 0.62) {
        const t = (u - 0.23) / 0.39;
        const payV = 0.42 + 0.28 * Math.pow(t, 1.35);
        const dist = Math.abs(v - payV) * n;
        if (dist < stroke * 0.9) {
          color = blend(color, gold, Math.min(1, (stroke * 0.9 - dist) / 1.5));
        }
      }

      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
