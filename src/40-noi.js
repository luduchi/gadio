  /* ---------- Tiếng ồn (WebAudio, tạo ngay trong máy) ---------- */
  const TEN_ON = ['Trắng', 'Hồng', 'Nâu', 'Xanh dương', 'Tím', 'Sóng biển', 'Mưa', 'Binaural', 'Isochronic',
    'Mưa lâm râm', 'Mưa mái tôn', 'Mưa rào', 'Mưa có sấm xa', 'Suối chảy', 'Gió', 'Lửa trại', 'Đêm dế', 'Chim rừng',
    'Pad ấm', '432 Hz', 'Hang drum', 'Kalimba', 'Lo-fi mưa', 'Biển đêm'];
  const NOI = { g: null, nut: [], hen: 0, loai: -1, muc: null, thuDen: 0, nhip: 10 };
  const BUF = {};
  function bufNoi(mau) {
    const c = amCtx();
    if (BUF[mau]) return BUF[mau];
    const n = c.sampleRate * 6, b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0, lw = 0;
      for (let i = 0; i < n; i++) {
        const w = Math.random() * 2 - 1;
        let v;
        if (mau === 'trang') v = w * 0.5;
        else if (mau === 'hong') {
          b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
          b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
          v = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
        } else if (mau === 'nau') { last = (last + 0.02 * w) / 1.02; v = last * 3.5; }
        else if (mau === 'xanh') { v = (w - lw) * 0.35; lw = w; }
        else { const dd = w - lw; v = (dd - last) * 0.2; last = dd; lw = w; }
        d[i] = v;
      }
      // làm mượt chỗ nối vòng lặp
      const f = Math.floor(c.sampleRate * 0.05);
      for (let i = 0; i < f; i++) { const t = i / f; d[n - f + i] = d[n - f + i] * (1 - t) + d[i] * t; }
    }
    BUF[mau] = b;
    return b;
  }
  function nguonLap(mau, dich) {
    const c = amCtx(), s = c.createBufferSource();
    s.buffer = bufNoi(mau); s.loop = true;
    s.loopStart = Math.random() * 2;
    s.connect(dich); s.start(0, Math.random() * 5);
    NOI.nut.push(s);
    return s;
  }
  function locBo(loai, tan, q, dich) {
    const c = amCtx(), f = c.createBiquadFilter();
    f.type = loai; f.frequency.value = tan; if (q != null) f.Q.value = q;
    f.connect(dich); NOI.nut.push(f);
    return f;
  }
  function khuech(v, dich) { const g = amCtx().createGain(); g.gain.value = v; g.connect(dich); NOI.nut.push(g); return g; }
  function oscBo(kieu, tan, dich, t0, t1) {
    const c = amCtx(), o = c.createOscillator();
    o.type = kieu; o.frequency.value = tan; o.connect(dich);
    o.start(t0 || 0); if (t1) o.stop(t1);
    if (!t1) NOI.nut.push(o);
    return o;
  }
  // nốt gõ có đuôi ngân (hang, kalimba, chuông nhỏ)
  function not(tan, t, dai, muc, dich, kieu) {
    const c = amCtx(), g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(muc, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    g.connect(dich);
    const o = c.createOscillator(); o.type = kieu || 'sine'; o.frequency.value = tan; o.connect(g); o.start(t); o.stop(t + dai + 0.05);
    if (kieu !== 'triangle') { const o2 = c.createOscillator(), g2 = c.createGain(); g2.gain.value = 0.25; o2.frequency.value = tan * 2.01; o2.connect(g2); g2.connect(g); o2.start(t); o2.stop(t + dai * 0.6); }
  }
  function cum(mau, t, dai, muc, tan, q, dich) { // một tiếng ngắn: giọt mưa, củi nổ, bọt nước
    const c = amCtx(), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = bufNoi(mau); f.type = 'bandpass'; f.frequency.value = tan; f.Q.value = q;
    g.gain.setValueAtTime(muc, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    s.connect(f); f.connect(g); g.connect(dich); s.start(t, Math.random() * 5, dai + 0.05);
  }
  function chimHot(t, dich) {
    const c = amCtx(), g = c.createGain(), o = c.createOscillator();
    const f0 = ngau(2200, 4200), n = Math.floor(ngau(2, 6));
    g.gain.value = 0; g.connect(dich); o.connect(g);
    let tt = t;
    for (let i = 0; i < n; i++) {
      const d = ngau(0.05, 0.16);
      o.frequency.setValueAtTime(f0 * ngau(0.85, 1.1), tt);
      o.frequency.linearRampToValueAtTime(f0 * ngau(1.1, 1.5), tt + d);
      g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(ngau(0.04, 0.09), tt + 0.01); g.gain.linearRampToValueAtTime(0, tt + d);
      tt += d + ngau(0.02, 0.08);
    }
    o.start(t); o.stop(tt + 0.1);
  }
  function deKeu(t, tan, dich) {
    const c = amCtx(), g = c.createGain(), o = c.createOscillator();
    o.frequency.value = tan; g.gain.value = 0; o.connect(g); g.connect(dich);
    let tt = t;
    for (let i = 0; i < 3; i++) { g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(0.025, tt + 0.008); g.gain.linearRampToValueAtTime(0, tt + 0.03); tt += 0.045; }
    o.start(t); o.stop(tt + 0.05);
  }
  const PAD = [[146.8, 220, 277.2, 329.6], [130.8, 196, 261.6, 329.6], [110, 164.8, 220, 261.6], [123.5, 185, 246.9, 293.7]];
  const HANG = [293.7, 349.2, 392, 440, 523.3, 587.3, 698.5];
  const KALI = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7];
  function batDauLop(loai, ra) {
    const c = amCtx(), t0 = c.currentTime;
    const ev = []; // việc lặp: [hàm, khoảng giây min, max, lần kế]
    const lap = (fn, a, b) => ev.push({ fn, a, b, ke: t0 + ngau(0, b) });
    const mua = (muc, thua) => {
      const m = khuech(muc, ra);
      nguonLap('hong', locBo('highpass', 500, 0.5, locBo('lowpass', 7000, 0.5, m)));
      lap(t => cum('trang', t, ngau(0.02, 0.05), ngau(0.05, 0.25), ngau(1500, 5000), 3, ra), thua * 0.02, thua * 0.12);
    };
    const bien = muc => {
      const g = khuech(0, ra);
      nguonLap('nau', locBo('lowpass', 900, 0.4, g));
      nguonLap('hong', locBo('highpass', 1500, 0.3, khuech(0.25, g)));
      lap(t => { const d = ngau(7, 12); g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value || 0.15 * muc, t); g.gain.linearRampToValueAtTime(muc * ngau(0.8, 1.2), t + d * 0.45); g.gain.linearRampToValueAtTime(muc * 0.15, t + d); }, 7, 12);
    };
    const de = muc => { const g = khuech(muc, ra); [4200, 4600, 3900, 5100].forEach((f, i) => lap(t => deKeu(t, f, g), 0.6 + i * 0.2, 1.4 + i * 0.3)); };
    const pad = (muc, doi) => {
      const g = khuech(muc, locBo('lowpass', 1400, 0.5, ra));
      const os = [0, 1, 2, 3].map(i => { const o = oscBo(i % 2 ? 'triangle' : 'sine', PAD[0][i], khuech(0.18, g)); return o; });
      let i = 0;
      lap(t => { i = (i + 1) % PAD.length; os.forEach((o, k) => o.frequency.linearRampToValueAtTime(PAD[i][k] * (doi || 1), t + 3)); }, 9, 11);
    };
    switch (loai) {
      case 0: nguonLap('trang', khuech(0.5, ra)); break;
      case 1: nguonLap('hong', khuech(0.9, ra)); break;
      case 2: nguonLap('nau', khuech(0.9, ra)); break;
      case 3: nguonLap('xanh', khuech(0.9, ra)); break;
      case 4: nguonLap('tim', khuech(1.2, ra)); break;
      case 5: bien(0.9); break;
      case 6: mua(0.7, 1); break;
      case 7: {
        const m = c.createChannelMerger(2); m.connect(khuech(0.35, ra)); NOI.nut.push(m);
        [200, 200 + NOI.nhip].forEach((f, i) => { const o = c.createOscillator(); o.frequency.value = f; o.connect(m, 0, i); o.start(); NOI.nut.push(o); });
        break;
      }
      case 8: {
        const g = khuech(0, ra); oscBo('sine', 250, g);
        const lfo = oscBo('square', NOI.nhip, khuech(0.15, g.gain)); g.gain.value = 0.15; void lfo;
        break;
      }
      case 9: mua(0.35, 3); break;
      case 10: { mua(0.3, 1); const m = khuech(0.6, ra); lap(t => cum('trang', t, ngau(0.04, 0.09), ngau(0.2, 0.6), ngau(2200, 3800), 8, m), 0.01, 0.08); break; }
      case 11: { const g = khuech(0.6, ra); nguonLap('trang', locBo('lowpass', 3500, 0.5, g)); mua(0.4, 0.5); lap(t => { g.gain.linearRampToValueAtTime(ngau(0.4, 0.9), t + 4); }, 5, 9); break; }
      case 12: {
        mua(0.55, 1);
        const g = khuech(1, ra);
        lap(t => { const s = c.createBufferSource(), f = c.createBiquadFilter(), gg = c.createGain(); s.buffer = bufNoi('nau'); f.type = 'lowpass'; f.frequency.value = 160; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(ngau(0.8, 1.6), t + ngau(0.3, 1)); gg.gain.exponentialRampToValueAtTime(0.0001, t + ngau(4, 7)); s.connect(f); f.connect(gg); gg.connect(g); s.start(t, Math.random() * 4, 7.5); }, 30, 75);
        break;
      }
      case 13: {
        const g = khuech(0.5, ra);
        [600, 1100, 1900].forEach(f => { const b = locBo('bandpass', f, 1.2, g); nguonLap('trang', b); lap(t => b.frequency.linearRampToValueAtTime(f * ngau(0.7, 1.3), t + 0.8), 0.6, 1.2); });
        lap(t => { const o = c.createOscillator(), gg = c.createGain(), f = ngau(400, 1000); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.8, t + 0.04); gg.gain.setValueAtTime(0.05, t); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.06); o.connect(gg); gg.connect(ra); o.start(t); o.stop(t + 0.08); }, 0.05, 0.35);
        break;
      }
      case 14: {
        const g = khuech(0.6, ra), b = locBo('bandpass', 500, 0.8, g);
        nguonLap('hong', b);
        lap(t => { const d = ngau(3, 7); g.gain.linearRampToValueAtTime(ngau(0.2, 1), t + d); b.frequency.linearRampToValueAtTime(ngau(300, 1200), t + d); }, 3, 7);
        break;
      }
      case 15: {
        nguonLap('nau', locBo('lowpass', 350, 0.5, khuech(0.8, ra)));
        lap(t => cum('trang', t, ngau(0.005, 0.02), ngau(0.2, 0.7), ngau(2000, 6000), 1, ra), 0.04, 0.5);
        lap(t => { for (let i = 0; i < 4; i++) cum('trang', t + i * ngau(0.01, 0.05), 0.015, ngau(0.4, 0.9), ngau(1500, 4000), 1, ra); }, 3, 9);
        break;
      }
      case 16: nguonLap('nau', locBo('lowpass', 500, 0.5, khuech(0.12, ra))); de(1); break;
      case 17: { nguonLap('hong', locBo('lowpass', 1200, 0.5, khuech(0.08, ra))); const g = khuech(1, ra); lap(t => chimHot(t, g), 0.8, 4); break; }
      case 18: pad(0.9); break;
      case 19: {
        const g = khuech(0.6, ra);
        [216, 272.1, 324, 432].forEach((f, i) => { const gg = khuech(0.12, g); oscBo('sine', f, gg); lap(t => gg.gain.linearRampToValueAtTime(ngau(0.04, 0.16), t + 6), 6 + i, 10 + i); });
        break;
      }
      case 20: { const d = c.createDelay(1); d.delayTime.value = 0.42; const fb = khuech(0.35, d); d.connect(fb); d.connect(khuech(0.5, ra)); NOI.nut.push(d); const g = khuech(1, ra); g.connect(d); lap(t => not(HANG[Math.floor(Math.random() * HANG.length)], t, ngau(2.5, 4), 0.25, g), 1.5, 3.2); break; }
      case 21: {
        const d = c.createDelay(1); d.delayTime.value = 0.33; const fb = khuech(0.4, d); d.connect(fb); d.connect(khuech(0.45, ra)); NOI.nut.push(d);
        const g = khuech(1, ra); g.connect(d);
        lap(t => { const n = Math.floor(ngau(3, 7)); let tt = t; for (let i = 0; i < n; i++) { not(KALI[Math.floor(Math.random() * KALI.length)], tt, 1.2, 0.18, g, 'triangle'); tt += ngau(0.18, 0.4); } }, 4, 8);
        break;
      }
      case 22: {
        pad(0.45, 0.5); mua(0.18, 3);
        lap(t => cum('trang', t, 0.004, ngau(0.05, 0.2), ngau(3000, 7000), 1, ra), 0.05, 0.6);
        const g = khuech(1, ra); lap(t => not(HANG[Math.floor(Math.random() * 5)] / 2, t, 2.2, 0.12, g, 'triangle'), 1.2, 2.6);
        break;
      }
      case 23: bien(0.7); de(0.5); [216, 324, 432].forEach(f => oscBo('sine', f, khuech(0.025, ra))); break;
      default: nguonLap('nau', khuech(0.9, ra));
    }
    NOI.ev = ev;
    clearInterval(NOI.hen);
    const nhip = () => {
      const t = c.currentTime;
      ev.forEach(x => { while (x.ke < t + 1.5) { try { x.fn(Math.max(x.ke, t + 0.02)); } catch (e) { log('noi ' + e.message); } x.ke += ngau(x.a, x.b); } });
    };
    nhip();
    NOI.hen = setInterval(nhip, 400);
  }
  function mucNoi() { return Math.pow((NOI.muc == null ? S.tron.on : NOI.muc) / 100, 1.6) * 0.9; }
  function phatNoi(loai, muc) {
    const c = amCtx();
    if (!c) return false;
    tatNoi();
    NOI.loai = loai; NOI.muc = muc == null ? null : muc;
    NOI.nhip = S.tron.nhip || 10;
    NOI.g = c.createGain();
    NOI.g.gain.value = 0.0001;
    NOI.g.connect(c.destination);
    batDauLop(loai, NOI.g);
    NOI.g.gain.setTargetAtTime(mucNoi() * (henG.mo == null ? 1 : henG.mo), c.currentTime, 0.4);
    return true;
  }
  function tatNoi() {
    clearInterval(NOI.hen); clearTimeout(NOI.thuDen);
    NOI.nut.forEach(n => { try { if (n.stop) n.stop(); } catch (x) { } try { n.disconnect(); } catch (x) { } });
    NOI.nut = [];
    if (NOI.g) { try { NOI.g.disconnect(); } catch (x) { } }
    NOI.g = null; NOI.loai = -1;
  }
  const dangNoi = () => !!NOI.g;
  let thuOnMo = false;
  function batNoiNeuCan() { if (S.tron.bat && !THU.mo && (!dangNoi() || NOI.loai !== S.tron.loai)) phatNoi(S.tron.loai); }
  function dungNoiNeuCan() { if (!thuOnMo && !THU.mo) tatNoi(); }

  function capAmNoi() {
    if (!NOI.g || !ctxA) return;
    let v = mucNoi();
    if (henG.mo != null) v *= henG.mo;
    if (AS.doc && A_().ha) v *= Math.max(0, A_().mucHa) / 100;
    NOI.g.gain.setTargetAtTime(v, ctxA.currentTime, 0.25);
  }
  const tenOn = (l, nhip) => (l === 7 || l === 8) ? TEN_ON[l] + ' · ' + tenNhip(nhip) : TEN_ON[l];
  const NHIP = [2, 6, 10, 16, 40], TEN_NHIP = ['Delta', 'Theta', 'Alpha', 'Beta', 'Gamma'];
  const chuanNhip = n => NHIP.indexOf(+n) >= 0 ? +n : 10;
  const tenNhip = n => { const i = NHIP.indexOf(+n); return i >= 0 ? TEN_NHIP[i] + ' ' + n + ' Hz' : n + ' Hz'; };
