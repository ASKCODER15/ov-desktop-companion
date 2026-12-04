/**
 * OV Crisp Pixel-Art Companion Sprite Engine
 * Renders 9 Codex-inspired pixel pets + Lightweight Mini Pill preview:
 *   bit | dewey | fireball | hoots | rocky | seedy | stacky | bsod | nullsignal (+ none pill)
 *
 * Features:
 * - Integer pixel-grid art with 1px dark outlines, shading, specular highlights & blush cheeks
 * - Active Working Pose: pet sits and types on a pixel laptop when Antigravity / AI agents are active!
 * - Smooth blink, idle breathing, speech waveform pulse & reduced-motion friendliness
 */
(function (global) {
  const PIXEL_PET_IDS = new Set([
    'bit', 'dewey', 'fireball', 'hoots', 'rocky', 'seedy', 'stacky', 'bsod', 'nullsignal',
  ]);

  const PALETTES = {
    bit: {
      cobalt:   { main: '#4f7cff', hi: '#82a7ff', shade: '#2c4cc4', screen: '#172042', glyph: '#5ce1ff' },
      emerald:  { main: '#10b981', hi: '#6ee7b7', shade: '#047857', screen: '#0a2b22', glyph: '#a7f3d0' },
      amber:    { main: '#f59e0b', hi: '#fcd34d', shade: '#b45309', screen: '#331c05', glyph: '#fef08a' },
      obsidian: { main: '#475569', hi: '#94a3b8', shade: '#1e293b', screen: '#0b101b', glyph: '#e2e8f0' },
    },
    dewey: {
      azure:    { main: '#259df4', hi: '#7dd3fc', shade: '#0f6ec4', gleam: '#ffffff', cheek: '#ff7fa8' },
      mint:     { main: '#14b8a6', hi: '#5eead4', shade: '#0f766e', gleam: '#ffffff', cheek: '#ff8db8' },
      lavender: { main: '#818cf8', hi: '#c7d2fe', shade: '#4f46e5', gleam: '#ffffff', cheek: '#fda4af' },
      amber:    { main: '#f59e0b', hi: '#fde68a', shade: '#b45309', gleam: '#ffffff', cheek: '#fb7185' },
    },
    fireball: {
      ember:     { flameOut: '#f97316', flameMid: '#fb923c', flameIn: '#fef08a', body: '#fde8cc', shade: '#d9b58c', screen: '#1f1713' },
      blueflame: { flameOut: '#0284c7', flameMid: '#38bdf8', flameIn: '#e0f2fe', body: '#e2e8f0', shade: '#94a3b8', screen: '#0f172a' },
      solar:     { flameOut: '#eab308', flameMid: '#facc15', flameIn: '#ffffff', body: '#fef3c7', shade: '#d4b46a', screen: '#1f1713' },
      plasma:    { flameOut: '#e11d48', flameMid: '#fb7185', flameIn: '#ffe4e6', body: '#f5e1e6', shade: '#c49aa6', screen: '#1f1116' },
    },
    hoots: {
      amber:    { feather: '#ea580c', hi: '#fb923c', belly: '#fed7aa', shade: '#9a3412', rim: '#f8fafc', beak: '#facc15' },
      snowy:    { feather: '#cbd5e1', hi: '#f8fafc', belly: '#ffffff', shade: '#64748b', rim: '#1e293b', beak: '#f59e0b' },
      midnight: { feather: '#6d28d9', hi: '#a78bfa', belly: '#ddd6fe', shade: '#4c1d95', rim: '#f8fafc', beak: '#fbbf24' },
      forest:   { feather: '#4d7c0f', hi: '#a3e635', belly: '#ecfccb', shade: '#365314', rim: '#fefce8', beak: '#eab308' },
    },
    rocky: {
      sandstone: { shell: '#8d7f74', hi: '#b6a89b', shade: '#5e534a', face: '#f0dfd2', cheek: '#f28b9c' },
      slate:     { shell: '#64748b', hi: '#94a3b8', shade: '#334155', face: '#e2e8f0', cheek: '#fb7185' },
      moss:      { shell: '#78716c', hi: '#84cc16', shade: '#44403c', face: '#ecfccb', cheek: '#f472b6' },
      obsidian:  { shell: '#3f3f46', hi: '#71717a', shade: '#18181b', face: '#d4d4d8', cheek: '#f43f5e' },
    },
    seedy: {
      sprout: { body: '#ede6cb', hi: '#faf6e8', shade: '#bfb38d', leaf: '#65a30d', leafHi: '#a3e635', sprout: '#bef264' },
      sakura: { body: '#fce7f3', hi: '#ffffff', shade: '#db9eb9', leaf: '#db2777', leafHi: '#f472b6', sprout: '#fbcfe8' },
      golden: { body: '#fef3c7', hi: '#ffffff', shade: '#d4b76e', leaf: '#ca8a04', leafHi: '#facc15', sprout: '#fde047' },
      mint:   { body: '#e6f7ef', hi: '#ffffff', shade: '#9cd0b8', leaf: '#059669', leafHi: '#34d399', sprout: '#6ee7b7' },
    },
    stacky: {
      violet:   { top: '#6d5c8a', mid: '#52436b', bot: '#392e4d', hi: '#9684b5', face: '#191423', glow: '#5eead4' },
      midnight: { top: '#475569', mid: '#334155', bot: '#1e293b', hi: '#7c8ca3', face: '#0b1120', glow: '#38bdf8' },
      teal:     { top: '#14b8a6', mid: '#0d9488', bot: '#115e59', hi: '#5eead4', face: '#072421', glow: '#fef08a' },
      amber:    { top: '#d97706', mid: '#b45309', bot: '#78350f', hi: '#fbbf24', face: '#241205', glow: '#fde68a' },
    },
    bsod: {
      classic:  { shell: '#ffffff', hi: '#ffffff', shade: '#cbd5e1', screen: '#0b78ff', screenHi: '#3b9eff', glyph: '#ffffff', cheek: '#ff79a8', badge: '#0b78ff' },
      terminal: { shell: '#ffffff', hi: '#ffffff', shade: '#cbd5e1', screen: '#059669', screenHi: '#34d399', glyph: '#ecfdf5', cheek: '#fb7185', badge: '#10b981' },
      amber:    { shell: '#f5f5f4', hi: '#ffffff', shade: '#a8a29e', screen: '#d97706', screenHi: '#fbbf24', glyph: '#fffbeb', cheek: '#fb7185', badge: '#f59e0b' },
      retro:    { shell: '#424652', hi: '#646b7d', shade: '#242730', screen: '#1d4ed8', screenHi: '#60a5fa', glyph: '#ffffff', cheek: '#f472b6', badge: '#60a5fa' },
    },
    nullsignal: {
      void:    { shell: '#282b33', hi: '#414654', shade: '#14161b', screen: '#0c0d11', led: '#ef4444', emblem: '#71717a' },
      crimson: { shell: '#241c20', hi: '#422d36', shade: '#120d10', screen: '#0c080a', led: '#fb7185', emblem: '#e11d48' },
      matrix:  { shell: '#1d2420', hi: '#314238', shade: '#0f1411', screen: '#070b08', led: '#22c55e', emblem: '#4ade80' },
      amber:   { shell: '#26231d', hi: '#423a2c', shade: '#14120e', screen: '#0b0a07', led: '#f59e0b', emblem: '#fbbf24' },
    },
  };

  function getPal(id, skin) {
    const map = PALETTES[id];
    if (!map) return {};
    if (skin && map[skin]) return map[skin];
    return map[Object.keys(map)[0]];
  }

  // Pixel drawing helper rooted at top-left of sprite grid (ox, oy) with pixel unit u
  function mkPx(ctx, ox, oy, u) {
    return function px(gx, gy, w, h, color) {
      if (!color) return;
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.round(ox + gx * u),
        Math.round(oy + gy * u),
        Math.max(1, Math.round(w * u)),
        Math.max(1, Math.round(h * u))
      );
    };
  }

  function outlineRect(px, x, y, w, h, fill, shade) {
    const OUT = '#0a0c10';
    px(x + 1, y, w - 2, 1, OUT);
    px(x + 1, y + h - 1, w - 2, 1, OUT);
    px(x, y + 1, 1, h - 2, OUT);
    px(x + w - 1, y + 1, 1, h - 2, OUT);
    px(x + 1, y + 1, w - 2, h - 2, fill);
    if (shade) px(x + 1, y + h - 2, w - 2, 1, shade);
  }

  function drawEyesAndCheeks(px, lx, rx, ey, opts, eyeColor = '#0a0c10', cheekColor = '#ff79a8') {
    const blink = opts.blink > 0.45;
    if (blink) {
      px(lx, ey + 1, 2, 1, eyeColor);
      px(rx, ey + 1, 2, 1, eyeColor);
    } else if (opts.happy) {
      px(lx, ey, 1, 1, eyeColor); px(lx + 1, ey - 1, 1, 1, eyeColor);
      px(rx, ey - 1, 1, 1, eyeColor); px(rx + 1, ey, 1, 1, eyeColor);
    } else {
      px(lx, ey, 1.5, 2.5, eyeColor);
      px(rx, ey, 1.5, 2.5, eyeColor);
    }
    if (cheekColor) {
      px(lx - 1.5, ey + 2.5, 2, 1, cheekColor);
      px(rx + 1, ey + 2.5, 2, 1, cheekColor);
    }
  }

  function drawSittingLaptop(px, opts, accentColor = '#0b78ff', isDark = false) {
    const OUT = '#0a0c10';
    const lid = isDark ? '#272c3a' : '#d6dce6';
    const lidHi = isDark ? '#3e465c' : '#f1f5f9';
    const deck = isDark ? '#171a24' : '#9aa3b2';
    const typeAlt = opts.working ? Math.floor((opts.t || 0) * 8) % 2 : 0;

    // Angled open laptop lid in foreground (right-center typing posture!)
    px(7, 17, 12, 1, OUT);
    px(6, 18, 13, 6, OUT);
    px(7, 18, 11, 5, lidHi);
    px(7, 19, 11, 4, lid);
    px(6, 23, 12, 2, OUT);
    px(5, 24, 9, 1, deck);

    // Emblem / glow on back of lid
    if (accentColor) {
      px(11.5, 19.5, 2, 2, accentColor);
      px(12, 18.8, 1, 0.7, accentColor);
    }

    // Typing tiny pixel hands tapping keyboard
    px(5 + typeAlt * 0.6, 18, 2, 2, OUT);
    px(5.3 + typeAlt * 0.6, 18.4, 1.4, 1.2, isDark ? '#475569' : '#f8fafc');
    px(17 - typeAlt * 0.6, 18, 2, 2, OUT);
    px(17.3 - typeAlt * 0.6, 18.4, 1.4, 1.2, isDark ? '#475569' : '#f8fafc');
  }

  // 1. BIT — Terminal Cloud Bot
  function drawBit(px, pal, opts) {
    const OUT = '#0a0c10';
    // Fluffy cloud top lobes
    px(6, 2, 6, 2, OUT); px(7, 3, 4, 2, pal.hi);
    px(3, 4, 12, 2, OUT); px(4, 4, 10, 3, pal.main);
    px(2, 6, 14, 7, OUT); px(3, 6, 12, 7, pal.main);
    px(4, 5, 4, 2, pal.hi);
    px(3, 12, 12, 1, pal.shade);
    // Dark terminal visor
    px(4, 7, 10, 5, OUT);
    px(5, 7.5, 8, 4, pal.screen);
    // Glowing `>_` prompt
    if (opts.blink > 0.5) {
      px(6.5, 9.5, 5, 1, pal.glyph);
    } else {
      px(6, 8.5, 1, 1, pal.glyph);
      px(7, 9.5, 1, 1, pal.glyph);
      px(6, 10.5, 1, 1, pal.glyph);
      const pulse = !opts.working || Math.floor((opts.t || 0) * 3) % 2 === 0;
      if (pulse) px(9.5, 10.5, 2.5, 1, pal.glyph);
    }
    // Tiny torso + limbs
    outlineRect(px, 5, 13, 8, 5, pal.main, pal.shade);
    if (opts.working) {
      px(4, 18, 3, 2, OUT); px(5, 18.3, 1.5, 1.3, pal.shade);
      px(11, 18, 3, 2, OUT); px(11.5, 18.3, 1.5, 1.3, pal.shade);
      drawSittingLaptop(px, opts, pal.glyph, true);
    } else {
      px(3, 14, 2, 3, OUT); px(3.5, 14.5, 1, 2, pal.main);
      px(13, 14, 2, 3, OUT); px(13.5, 14.5, 1, 2, pal.main);
      px(5, 18, 3, 3, OUT); px(5.5, 18.5, 2, 2, pal.shade);
      px(10, 18, 3, 3, OUT); px(10.5, 18.5, 2, 2, pal.shade);
    }
  }

  // 2. DEWEY — Calm Focus Droplet
  function drawDewey(px, pal, opts) {
    const OUT = '#0a0c10';
    px(8, 2, 2, 2, OUT); px(8.4, 2.5, 1.2, 1.5, pal.hi);
    px(7, 4, 4, 2, OUT); px(7.5, 4.3, 3, 2, pal.hi);
    px(5, 6, 8, 3, OUT); px(6, 6.2, 6, 3, pal.main);
    px(3, 9, 12, 8, OUT); px(4, 9.2, 10, 7.5, pal.main);
    px(4, 16, 10, 2, OUT); px(5, 16, 8, 1.5, pal.shade);
    // Big glossy tear highlight
    px(5, 7, 2.5, 2.5, pal.gleam);
    px(6, 6, 1, 1, pal.gleam);
    // Cute eyes + cheeks
    drawEyesAndCheeks(px, 6, 11, 11, opts, OUT, pal.cheek);
    if (opts.speaking) px(8.2, 13.5, 1.6, 1, OUT);
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.hi, false);
    } else {
      px(1.5, 12, 2, 2.5, OUT); px(2, 12.4, 1, 1.7, pal.main);
      px(14.5, 12, 2, 2.5, OUT); px(15, 12.4, 1, 1.7, pal.main);
      px(5, 18, 2.5, 2.5, OUT); px(5.4, 18.3, 1.7, 1.7, pal.shade);
      px(10.5, 18, 2.5, 2.5, OUT); px(10.9, 18.3, 1.7, 1.7, pal.shade);
    }
  }

  // 3. FIREBALL — High-Energy Spark Bot
  function drawFireball(px, pal, opts) {
    const OUT = '#0a0c10';
    const flk = Math.floor((opts.t || 0) * (opts.reducedMotion ? 2 : 7)) % 2;
    // Animated flame crown
    px(8 + flk * 0.5, 1, 2, 2, pal.flameOut);
    px(5, 3, 8, 3, OUT);
    px(6, 3, 6, 3, pal.flameOut);
    px(6.5, 3.5 + flk * 0.3, 5, 2, pal.flameMid);
    px(7.5, 4.5, 3, 1.5, pal.flameIn);
    // Head + dark bezel
    outlineRect(px, 3, 6, 12, 9, pal.body, pal.shade);
    outlineRect(px, 4.5, 7.5, 9, 6, pal.flameOut, null);
    px(5.5, 8.5, 7, 4, pal.body);
    drawEyesAndCheeks(px, 6.5, 10, 9.5, opts, OUT, pal.flameMid);
    // Torso
    outlineRect(px, 5, 15, 8, 4, pal.body, pal.shade);
    px(7.5, 16, 3, 2, pal.flameOut);
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.flameOut, true);
    } else {
      px(3, 15.5, 2, 2.5, OUT); px(3.4, 16, 1.2, 1.5, pal.body);
      px(13, 15.5, 2, 2.5, OUT); px(13.4, 16, 1.2, 1.5, pal.body);
      px(5, 19, 3, 2, OUT); px(5.5, 19.3, 2, 1.3, pal.shade);
      px(10, 19, 3, 2, OUT); px(10.5, 19.3, 2, 1.3, pal.shade);
    }
  }

  // 4. HOOTS — Bespectacled Owl Reviewer
  function drawHoots(px, pal, opts) {
    const OUT = '#0a0c10';
    // Ear tufts
    px(3, 3, 2, 2, OUT); px(3.4, 3.4, 1.3, 1.3, pal.shade);
    px(13, 3, 2, 2, OUT); px(13.3, 3.4, 1.3, 1.3, pal.shade);
    // Round owl body
    outlineRect(px, 3, 4, 12, 14, pal.feather, pal.shade);
    px(4, 5, 10, 2, pal.hi);
    px(5.5, 12, 7, 5, pal.belly);
    // Large glasses + eyes
    px(4, 6, 4.5, 4.5, OUT); px(4.5, 6.5, 3.5, 3.5, pal.rim);
    px(9.5, 6, 4.5, 4.5, OUT); px(10, 6.5, 3.5, 3.5, pal.rim);
    px(8.5, 7.5, 1, 1, OUT);
    if (opts.blink > 0.5) {
      px(5.2, 8.2, 2, 1, OUT); px(10.8, 8.2, 2, 1, OUT);
    } else {
      px(5.6, 7.3, 1.6, 2, OUT); px(11, 7.3, 1.6, 2, OUT);
      px(5.8, 7.5, 0.7, 0.7, '#ffffff'); px(11.2, 7.5, 0.7, 0.7, '#ffffff');
    }
    // Beak
    px(8, 10, 2, 1.5, OUT); px(8.3, 10.2, 1.4, 1, pal.beak);
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.beak, false);
    } else {
      px(1.5, 10, 2, 5, OUT); px(2, 10.5, 1.3, 4, pal.shade);
      px(14.5, 10, 2, 5, OUT); px(14.7, 10.5, 1.3, 4, pal.shade);
      px(5, 18, 2.5, 2, pal.beak);
      px(10.5, 18, 2.5, 2, pal.beak);
    }
  }

  // 5. ROCKY — Steady Pebble Buddy
  function drawRocky(px, pal, opts) {
    const OUT = '#0a0c10';
    // Pebble tuft + rounded hood
    px(7.5, 3, 3, 2, OUT); px(8, 3.3, 2, 1.5, pal.hi);
    px(4, 5, 10, 2, OUT); px(5, 5.4, 8, 2, pal.hi);
    outlineRect(px, 2, 7, 14, 11, pal.shell, pal.shade);
    // Warm square face opening
    outlineRect(px, 4.5, 8.5, 9, 7, pal.face, null);
    drawEyesAndCheeks(px, 6, 10.5, 10.8, opts, OUT, pal.cheek);
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.hi, true);
    } else {
      px(4.5, 18, 3, 2.5, OUT); px(5, 18.4, 2, 1.7, pal.shade);
      px(10.5, 18, 3, 2.5, OUT); px(11, 18.4, 2, 1.7, pal.shade);
    }
  }

  // 6. SEEDY — Green Sprout Idea Bot
  function drawSeedy(px, pal, opts) {
    const OUT = '#0a0c10';
    const sway = opts.reducedMotion ? 0 : Math.sin((opts.t || 0) * 2.5) * 0.5;
    // Swaying green sprout leaves
    px(8.5, 5, 1, 3, pal.leaf);
    px(5 + sway, 3, 3.5, 2, OUT); px(5.4 + sway, 3.3, 2.7, 1.4, pal.leafHi);
    px(9.5 + sway, 2.5, 3.5, 2, OUT); px(9.9 + sway, 2.8, 2.7, 1.4, pal.leaf);
    // Cream cube head + inner screen
    outlineRect(px, 3, 7, 12, 9, pal.body, pal.shade);
    outlineRect(px, 4.5, 8.5, 9, 6, pal.hi, pal.body);
    drawEyesAndCheeks(px, 6, 10.5, 10.2, opts, OUT, '#f9a8d4');
    // Torso with sprout emblem
    outlineRect(px, 5.5, 16, 7, 3.5, pal.body, pal.shade);
    px(8.3, 17, 1.4, 1.6, pal.leaf);
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.leafHi, false);
    } else {
      px(5.5, 19.5, 2.5, 2, OUT); px(6, 19.7, 1.5, 1.4, pal.shade);
      px(10, 19.5, 2.5, 2, OUT); px(10.5, 19.7, 1.5, 1.4, pal.shade);
    }
  }

  // 7. STACKY — Triple Modular Stack
  function drawStacky(px, pal, opts) {
    const OUT = '#0a0c10';
    // Glowing antenna
    px(8.5, 2, 1, 2, OUT);
    px(7.8, 1, 2.4, 1.5, pal.glow);
    // Three stacked smiling blocks
    const tiers = [
      { y: 4, c: pal.top },
      { y: 9.5, c: pal.mid },
      { y: 15, c: pal.bot },
    ];
    tiers.forEach((tr, i) => {
      outlineRect(px, 4, tr.y, 10, 5, tr.c, null);
      px(5, tr.y + 1, 8, 0.7, pal.hi);
      px(5.5, tr.y + 2, 7, 2, pal.face);
      if (opts.blink > 0.5 && i === 0) {
        px(6.5, tr.y + 2.7, 1.2, 0.7, pal.glow);
        px(10.3, tr.y + 2.7, 1.2, 0.7, pal.glow);
      } else {
        px(6.5, tr.y + 2.4, 1, 1.2, i === 0 ? pal.glow : '#e2e8f0');
        px(10.5, tr.y + 2.4, 1, 1.2, i === 0 ? pal.glow : '#e2e8f0');
      }
    });
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.glow, true);
    } else {
      px(2, 11, 2, 3, OUT); px(2.4, 11.4, 1.2, 2, pal.mid);
      px(14, 11, 2, 3, OUT); px(14.4, 11.4, 1.2, 2, pal.mid);
      px(5, 20, 2.5, 1.5, OUT);
      px(10.5, 20, 2.5, 1.5, OUT);
    }
  }

  // 8. BSOD — White CRT Monitor Gremlin with Vibrant Blue Screen
  function drawBsod(px, pal, opts) {
    const OUT = '#0a0c10';
    // Curly antenna + glowing blue sphere
    px(8.5, 3, 1, 2, OUT);
    px(9, 2, 3, 1.5, OUT);
    px(11, 1, 2.5, 2.5, OUT);
    px(11.5, 1.4, 1.5, 1.5, pal.screenHi);
    // White CRT outer chassis
    outlineRect(px, 2, 5, 14, 10, pal.shell, pal.shade);
    px(3, 5.7, 12, 1, pal.hi);
    // Blue OLED screen
    px(3.5, 6.5, 11, 7.2, OUT);
    px(4, 7, 10, 6.2, pal.screen);
    // White triangle glint top-left (matching Codex BSOD signature!)
    px(4.7, 7.6, 1.6, 0.7, pal.glyph);
    px(4.7, 8.3, 0.9, 0.7, pal.glyph);
    // Black vertical pixel eyes + rosy cheeks
    drawEyesAndCheeks(px, 6.8, 10.5, 9, opts, OUT, pal.cheek);
    if (opts.speaking) {
      px(8.5, 11.5, 1.6, 1, OUT);
    }
    // White lower body + chest emblem
    outlineRect(px, 4.5, 15, 9, 4.5, pal.shell, pal.shade);
    px(7.8, 16, 2.4, 2, pal.badge);
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.badge, false);
    } else {
      px(2.5, 15.5, 2, 2.8, OUT); px(3, 16, 1.2, 2, pal.shell);
      px(13.5, 15.5, 2, 2.8, OUT); px(13.8, 16, 1.2, 2, pal.shell);
      px(5, 19.5, 2.8, 2, OUT); px(5.4, 19.8, 2, 1.3, pal.shade);
      px(10.2, 19.5, 2.8, 2, OUT); px(10.6, 19.8, 2, 1.3, pal.shade);
    }
  }

  // 9. NULL SIGNAL — Dark CRT Void Monitor displaying NULL
  function drawNullSignal(px, pal, opts) {
    const OUT = '#0a0c10';
    // Curled cord hook antenna on top
    px(8.5, 3, 1, 2, OUT);
    px(8.5, 1.5, 3, 1.5, OUT);
    px(11, 2, 1.5, 1.5, pal.shade);
    // Dark slate CRT monitor head
    outlineRect(px, 2.5, 5, 13, 10, pal.shell, pal.shade);
    px(4, 6.5, 10, 7, OUT);
    px(4.5, 7, 9, 6, pal.screen);

    // Crisp red pixel letters: N U L L (or pulse when working)
    const blinkLed = opts.blink > 0.65 ? pal.shade : pal.led;
    // N
    px(5, 8.8, 0.7, 2.6, blinkLed); px(5.7, 9.5, 0.6, 0.8, blinkLed); px(6.3, 8.8, 0.7, 2.6, blinkLed);
    // U
    px(7.4, 8.8, 0.6, 2.6, blinkLed); px(8, 10.8, 0.7, 0.6, blinkLed); px(8.7, 8.8, 0.6, 2.6, blinkLed);
    // L
    px(9.8, 8.8, 0.6, 2.6, blinkLed); px(10.4, 10.8, 1, 0.6, blinkLed);
    // L
    px(11.8, 8.8, 0.6, 2.6, blinkLed); px(12.4, 10.8, 1, 0.6, blinkLed);

    // Dark body with Ø glyph
    outlineRect(px, 5, 15, 8, 4.5, pal.shell, pal.shade);
    px(8.2, 16.2, 1.6, 1.8, pal.emblem);
    if (opts.working) {
      drawSittingLaptop(px, opts, pal.led, true);
    } else {
      px(3, 15.5, 2, 2.5, OUT); px(3.4, 16, 1.2, 1.5, pal.shade);
      px(13, 15.5, 2, 2.5, OUT); px(13.4, 16, 1.2, 1.5, pal.shade);
      px(5.2, 19.5, 2.6, 2, OUT);
      px(10.2, 19.5, 2.6, 2, OUT);
    }
  }

  function isPixelPet(id) {
    return PIXEL_PET_IDS.has(String(id || '').toLowerCase().trim());
  }

  function drawPet(ctx, id, cx, cy, pixelUnit = 3.2, opts = {}) {
    const key = String(id || '').toLowerCase().trim();
    if (!PIXEL_PET_IDS.has(key)) return false;
    const t = Number(opts.t) || 0;
    const bobAmp = opts.reducedMotion ? 0.5 : (opts.happy ? 4.0 : 1.8);
    const bobY = Math.sin(t * (opts.happy ? 9 : 3.2)) * bobAmp;
    const workingDrop = opts.working ? pixelUnit * 0.9 : 0;
    const flipX = opts.facing === -1 ? -1 : 1;
    const stretchX = Number(opts.stretchX) || 0;
    const stretchY = Number(opts.stretchY) || 0;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(cx + stretchX * 0.14, cy + bobY + workingDrop + stretchY * 0.14);
    ctx.scale(flipX, 1);

    const gridW = 18 * pixelUnit;
    const gridH = 23 * pixelUnit;
    const px = mkPx(ctx, -gridW * 0.5, -gridH * 0.5, pixelUnit);
    const pal = getPal(key, opts.skin);

    if (key === 'bit') drawBit(px, pal, opts);
    else if (key === 'dewey') drawDewey(px, pal, opts);
    else if (key === 'fireball') drawFireball(px, pal, opts);
    else if (key === 'hoots') drawHoots(px, pal, opts);
    else if (key === 'rocky') drawRocky(px, pal, opts);
    else if (key === 'seedy') drawSeedy(px, pal, opts);
    else if (key === 'stacky') drawStacky(px, pal, opts);
    else if (key === 'bsod') drawBsod(px, pal, opts);
    else if (key === 'nullsignal') drawNullSignal(px, pal, opts);

    // Subtle speaking waveform indicator beside mouth when talking
    if (opts.speaking) {
      const barH = 1 + Math.abs(Math.sin(t * 14)) * 2.5;
      px(16.5, 9 - barH * 0.5, 1, barH, pal.glow || pal.led || pal.glyph || '#5ce1ff');
    }

    ctx.restore();
    return true;
  }

  function drawMiniPillIcon(ctx, cx, cy, scale = 1) {
    ctx.save();
    const w = 64 * scale;
    const h = 22 * scale;
    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.fillStyle = '#1b1c20';
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = Math.max(1, 1.2 * scale);
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, h / 2);
    ctx.fill();
    ctx.stroke();

    // Dividers
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(cx - w * 0.16, y + 5 * scale, 1, h - 10 * scale);
    ctx.fillRect(cx + w * 0.16, y + 5 * scale, 1, h - 10 * scale);

    // 3 tiny glyphs (edit, wave, chevron)
    ctx.strokeStyle = '#d4d4d8';
    ctx.lineWidth = Math.max(1, 1.4 * scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Edit square + pencil
    const lx = cx - w * 0.33;
    ctx.strokeRect(lx - 3 * scale, cy - 3 * scale, 6 * scale, 6 * scale);
    // Waveform bars
    for (const [dx, bh] of [[-3, 3], [0, 7], [3, 4]]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * scale, cy - (bh * 0.5) * scale);
      ctx.lineTo(cx + dx * scale, cy + (bh * 0.5) * scale);
      ctx.stroke();
    }
    // Chevron down
    const rx = cx + w * 0.33;
    ctx.beginPath();
    ctx.moveTo(rx - 3 * scale, cy - 1.5 * scale);
    ctx.lineTo(rx, cy + 2 * scale);
    ctx.lineTo(rx + 3 * scale, cy - 1.5 * scale);
    ctx.stroke();
    ctx.restore();
  }

  global.OVPixelPets = {
    PIXEL_PET_IDS,
    PALETTES,
    isPixelPet,
    drawPet,
    drawMiniPillIcon,
  };
})(typeof window !== 'undefined' ? window : globalThis);
