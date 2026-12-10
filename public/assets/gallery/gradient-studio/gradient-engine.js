const Vn = ["soft", "halftone", "tiles", "dither", "organic-lines", "straight-lines", "hatching"];
function Cc(i) {
  return i === "halftone" || i === "tiles" || i === "dither";
}
const _l = 0.5, vl = -30, Xi = {
  layers: 8,
  points: 16,
  samples: 3600
}, rn = () => crypto.randomUUID(), Ti = (i) => structuredClone(i);
function Pc(i = "mesh") {
  const e = ["#23285c", "#8a9fbb", "#f0b598", "#e36944"], t = [0.6, 0.48, 0.48, 0.4];
  return {
    id: rn(),
    name: i === "mesh" ? "Color field" : i === "linear" ? "Linear gradient" : "Radial glow",
    kind: i,
    visible: !0,
    locked: !1,
    opacity: 1,
    blend: "normal",
    start: { x: 0.15, y: 0.8 },
    end: { x: 0.85, y: 0.2 },
    center: { x: 0.5, y: 0.5 },
    radius: { x: 0.55, y: 0.55 },
    stops: [
      { id: rn(), color: e[0], opacity: 1, position: 0 },
      { id: rn(), color: e[2], opacity: 1, position: 1 }
    ],
    points: e.map((n, r) => ({
      id: rn(),
      color: n,
      opacity: 1,
      x: [0.14, 0.66, 0.33, 0.83][r],
      y: [0.24, 0.12, 0.72, 0.8][r],
      radius: t[r],
      radiusY: t[r],
      rotation: 0,
      influence: 1,
      falloff: 2
    })),
    motion: {
      spin: 0,
      drift: 0.13,
      wave: 0,
      ripple: 0,
      stir: 0.24,
      flow: 0,
      scale: 2,
      direction: 1,
      phase: 0
    },
    interaction: { radius: 0.27, strength: 0.8, decay: 1 },
    surface: {
      kind: "soft",
      halftoneMode: "dots",
      dotSize: 0.84,
      ink: _l,
      lineAngle: vl,
      grain: 0.025,
      dither: 1,
      glow: 0.05,
      edge: 0.12,
      minCell: 4,
      maxCell: 32,
      detail: 0.6,
      blackCutoff: 0.04,
      spacing: 6,
      contrast: 0.55,
      retention: 0.85,
      gap: 1.5,
      numerals: !1
    },
    gesture: []
  };
}
function Lc() {
  return {
    version: 3,
    variation: "free",
    id: rn(),
    name: "Untitled study",
    seed: 421,
    aspect: 4 / 3,
    duration: 12,
    background: null,
    layers: []
  };
}
function xl() {
  return { ...Lc(), background: "#11131c", layers: [Pc()] };
}
function Ot(i, e) {
  if (!i || typeof i != "object" || Array.isArray(i))
    throw Error(`${e} must be an object.`);
  return i;
}
function He(i, e, t, n) {
  if (typeof i != "number" || !Number.isFinite(i) || i < e || i > t)
    throw Error(`${n} must be between ${e} and ${t}.`);
  return i;
}
function Jr(i, e, t = 120) {
  if (typeof i != "string" || !i.trim() || i.length > t)
    throw Error(`${e} is missing or too long.`);
  return i;
}
function tr(i) {
  if (typeof i != "boolean") throw Error("Invalid boolean setting.");
  return i;
}
function Di(i, e) {
  if (!e.includes(i))
    throw Error(`Unsupported setting: ${String(i).slice(0, 40)}.`);
  return i;
}
function Qr(i) {
  if (typeof i != "string" || !/^#[\da-f]{6}$/i.test(i))
    throw Error("Colors must be six-digit hex values.");
  return i.toLowerCase();
}
function ti(i, e = -2, t = 3) {
  const n = Ot(i, "Position");
  return { x: He(n.x, e, t, "X"), y: He(n.y, e, t, "Y") };
}
function vi(i, e, t, n) {
  if (!Array.isArray(i) || i.length < e || i.length > t)
    throw Error(`${n} must contain ${e}–${t} items.`);
  return i;
}
function Dc(i) {
  const e = Ot(i, "Project");
  if (e.version !== 1 && e.version !== 2) return i;
  const t = Ti(e);
  return t.version = 3, t.variation = "free", t.layers = vi(t.layers, 1, Xi.layers, "Layers").map((n) => {
    const r = Ot(n, "Layer"), s = Ot(r.motion, "Motion"), a = Ot(r.surface, "Surface");
    let o = a;
    if (e.version === 1) {
      const { folds: l, depth: c, ...u } = a;
      o = {
        ...u,
        kind: a.kind === "fold" ? "soft" : a.kind,
        minCell: 4,
        maxCell: 32,
        detail: 0.6,
        blackCutoff: 0.04,
        gap: Math.min(3.2, Number(a.gap) * Number(a.spacing))
      };
    }
    return {
      ...r,
      motion: e.version === 1 ? { ...s, flow: 0 } : s,
      points: vi(r.points, 1, Xi.points, "Mesh points").map((l) => {
        const c = Ot(l, "Point");
        return { ...c, radiusY: c.radius, rotation: 0, influence: 1 };
      }),
      surface: {
        ...o,
        halftoneMode: a.kind === "halftone" ? "overlay" : "dots",
        dotSize: 0.84
      }
    };
  }), t;
}
function Ic(i) {
  return !!i && typeof i == "object" && [1, 2].includes(i.version);
}
function Un(i) {
  const e = Ot(Dc(i), "Project");
  if (e.version !== 3)
    throw Error("Unsupported project version. Expected version 1, 2 or 3.");
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Jr(r, "ID");
    if (t.has(s)) throw Error("Duplicate project object ID.");
    return t.add(s), s;
  };
  return {
    version: 3,
    variation: Di(e.variation, ["free", "bounded"]),
    id: n(e.id),
    name: Jr(e.name, "Project name"),
    seed: He(e.seed, 0, 2147483647, "Seed"),
    aspect: He(e.aspect, 0.25, 4, "Aspect ratio"),
    duration: He(e.duration, 2, 60, "Duration"),
    background: e.background === null ? null : Qr(e.background),
    layers: vi(e.layers, 0, Xi.layers, "Layers").map((r) => {
      const s = Ot(r, "Layer"), a = Ot(s.motion, "Motion"), o = Ot(s.surface, "Surface"), l = Ot(s.interaction, "Interaction");
      let c = -1;
      return {
        id: n(s.id),
        name: Jr(s.name, "Layer name"),
        kind: Di(s.kind, ["linear", "radial", "mesh"]),
        visible: tr(s.visible),
        locked: tr(s.locked),
        opacity: He(s.opacity, 0, 1, "Opacity"),
        blend: Di(s.blend, ["normal", "multiply", "screen", "overlay"]),
        start: ti(s.start),
        end: ti(s.end),
        center: ti(s.center),
        radius: ti(s.radius, 0.01, 3),
        stops: vi(s.stops, 2, 8, "Color stops").map((u) => {
          const d = Ot(u, "Stop");
          return {
            id: n(d.id),
            color: Qr(d.color),
            opacity: He(d.opacity, 0, 1, "Stop opacity"),
            position: He(d.position, 0, 1, "Stop position")
          };
        }).sort((u, d) => u.position - d.position),
        points: vi(s.points, 1, 16, "Mesh points").map((u) => {
          const d = Ot(u, "Point");
          return {
            id: n(d.id),
            ...ti(d),
            color: Qr(d.color),
            opacity: He(d.opacity, 0, 1, "Point opacity"),
            radius: He(d.radius, 0.01, 2, "Horizontal spread"),
            radiusY: He(d.radiusY, 0.01, 2, "Vertical spread"),
            rotation: He(d.rotation, -180, 180, "Point rotation"),
            influence: He(d.influence, 0.1, 8, "Point influence"),
            falloff: He(d.falloff, 0.3, 6, "Point falloff")
          };
        }),
        motion: {
          spin: He(a.spin, -1, 1, "Spin"),
          drift: He(a.drift, 0, 1, "Drift"),
          wave: He(a.wave, 0, 1, "Wave"),
          ripple: He(a.ripple, 0, 1, "Ripple"),
          stir: He(a.stir, 0, 1, "Stir"),
          flow: He(a.flow, 0, 1, "Flow"),
          scale: He(a.scale, 0.5, 10, "Scale"),
          direction: He(a.direction, -1, 1, "Direction"),
          phase: He(a.phase, 0, 1, "Phase")
        },
        interaction: {
          radius: He(l.radius, 0.03, 1, "Brush radius"),
          strength: He(l.strength, 0, 2, "Brush strength"),
          decay: He(l.decay, 0.1, 3, "Decay")
        },
        surface: {
          kind: Di(o.kind, Vn),
          ink: He(o.ink === void 0 ? _l : o.ink, 0.05, 1, "Ink amount"),
          lineAngle: He(o.lineAngle === void 0 ? vl : o.lineAngle, -180, 180, "Line angle"),
          halftoneMode: Di(o.halftoneMode, ["dots", "overlay"]),
          dotSize: He(o.dotSize, 0.1, 0.98, "Dot diameter"),
          grain: He(o.grain, 0, 0.3, "Grain"),
          dither: He(o.dither, 0, 1, "Dither"),
          glow: He(o.glow, 0, 0.5, "Glow"),
          edge: He(o.edge, 0, 1, "Edge"),
          minCell: He(o.minCell, 2, 32, "Minimum cell size"),
          maxCell: He(o.maxCell, Number(o.minCell), 128, "Maximum cell size"),
          detail: He(o.detail, 0.01, 1, "Subdivision detail"),
          blackCutoff: He(o.blackCutoff, 0, 0.5, "Black cutoff"),
          spacing: He(o.spacing, 2, 40, "Spacing"),
          contrast: He(o.contrast, 0, 1, "Contrast"),
          retention: He(o.retention, 0, 1, "Color retention"),
          gap: He(o.gap, 0, Math.min(8, Number(o.minCell) * 0.8), "Gap"),
          numerals: tr(o.numerals)
        },
        gesture: vi(s.gesture, 0, Xi.samples, "Gesture samples").map(
          (u) => {
            const d = Ot(u, "Gesture sample"), f = He(d.t, 0, 1, "Gesture time");
            if (f < c) throw Error("Gesture samples must be chronological.");
            return c = f, {
              ...ti(d, 0, 1),
              t: f,
              pressure: He(d.pressure, 0, 1, "Pressure"),
              active: tr(d.active)
            };
          }
        )
      };
    })
  };
}
function Ml(i) {
  const e = Ti(i);
  return e.id = rn(), e.layers.forEach((t) => {
    t.id = rn(), t.points.forEach((n) => n.id = rn()), t.stops.forEach((n) => n.id = rn());
  }), e;
}
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const ba = "186", Si = { ROTATE: 0, DOLLY: 1, PAN: 2 }, xi = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, Uc = 0, io = 1, Nc = 2, Pr = 1, Fc = 2, zi = 3, Kn = 0, Bt = 1, nn = 2, Ht = 0, Gi = 1, ro = 2, so = 3, ao = 4, Oc = 5, gi = 100, Bc = 101, zc = 102, kc = 103, Gc = 104, Hc = 200, Vc = 201, Wc = 202, Xc = 203, Sl = 204, yl = 205, Yc = 206, qc = 207, Kc = 208, Zc = 209, $c = 210, Jc = 211, Qc = 212, jc = 213, eu = 214, Ls = 0, Ds = 1, Is = 2, Yi = 3, Us = 4, Ns = 5, Fs = 6, Os = 7, bl = 0, tu = 1, nu = 2, hn = 0, El = 1, Tl = 2, Al = 3, wl = 4, Rl = 5, Cl = 6, Pl = 7, Ll = 300, Zn = 301, Ai = 302, jr = 303, es = 304, Xr = 306, Bs = 1e3, yn = 1001, zs = 1002, mt = 1003, iu = 1004, nr = 1005, Et = 1006, ts = 1007, Wn = 1008, Zt = 1009, Dl = 1010, Il = 1011, qi = 1012, Ea = 1013, pn = 1014, sn = 1015, mn = 1016, Ta = 1017, Aa = 1018, Ki = 1020, Ul = 35902, Nl = 35899, Fl = 1021, Ol = 1022, Gt = 1023, En = 1026, Xn = 1027, Bl = 1028, wa = 1029, $n = 1030, Ra = 1031, Ca = 1033, Lr = 33776, Dr = 33777, Ir = 33778, Ur = 33779, ks = 35840, Gs = 35841, Hs = 35842, Vs = 35843, Ws = 36196, Xs = 37492, Ys = 37496, qs = 37488, Ks = 37489, Fr = 37490, Zs = 37491, $s = 37808, Js = 37809, Qs = 37810, js = 37811, ea = 37812, ta = 37813, na = 37814, ia = 37815, ra = 37816, sa = 37817, aa = 37818, oa = 37819, la = 37820, ca = 37821, ua = 36492, fa = 36494, da = 36495, ha = 36283, pa = 36284, Or = 36285, ma = 36286, ru = 3200, oo = 0, su = 1, In = "", qt = "srgb", wi = "srgb-linear", Br = "linear", at = "srgb", ns = 7680, au = 519, ou = 512, lu = 513, cu = 514, Pa = 515, uu = 516, fu = 517, La = 518, du = 519, hu = 35044, lo = "300 es", dn = 2e3, zr = 2001;
function pu(i) {
  for (let e = i.length - 1; e >= 0; --e)
    if (i[e] >= 65535) return !0;
  return !1;
}
function kr(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function mu() {
  const i = kr("canvas");
  return i.style.display = "block", i;
}
const co = {};
function uo(...i) {
  const e = "THREE." + i.shift();
  console.log(e, ...i);
}
function zl(i) {
  const e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = i[1];
    t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i;
}
function Oe(...i) {
  i = zl(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function tt(...i) {
  i = zl(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
  }
}
function yi(...i) {
  const e = i.join(" ");
  e in co || (co[e] = !0, Oe(...i));
}
function gu(i, e, t) {
  return new Promise(function(n, r) {
    function s() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          r();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          n();
      }
    }
    setTimeout(s, t);
  });
}
const _u = {
  [Ls]: Ds,
  [Is]: Fs,
  [Us]: Os,
  [Yi]: Ns,
  [Ds]: Ls,
  [Fs]: Is,
  [Os]: Us,
  [Ns]: Yi
};
class Fn {
  /**
   * Adds the given event listener to the given event type.
   *
   * @param {string} type - The type of event to listen to.
   * @param {Function} listener - The function that gets called when the event is fired.
   */
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  /**
   * Returns `true` if the given event listener has been added to the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to check.
   * @return {boolean} Whether the given event listener has been added to the given event type.
   */
  hasEventListener(e, t) {
    const n = this._listeners;
    return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  /**
   * Removes the given event listener from the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to remove.
   */
  removeEventListener(e, t) {
    const n = this._listeners;
    if (n === void 0) return;
    const r = n[e];
    if (r !== void 0) {
      const s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  /**
   * Dispatches an event object.
   *
   * @param {Object} event - The event that gets fired.
   */
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      const r = n.slice(0);
      for (let s = 0, a = r.length; s < a; s++)
        r[s].call(this, e);
      e.target = null;
    }
  }
}
const Rt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let fo = 1234567;
const Hi = Math.PI / 180, Zi = 180 / Math.PI;
function Pi() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Rt[i & 255] + Rt[i >> 8 & 255] + Rt[i >> 16 & 255] + Rt[i >> 24 & 255] + "-" + Rt[e & 255] + Rt[e >> 8 & 255] + "-" + Rt[e >> 16 & 15 | 64] + Rt[e >> 24 & 255] + "-" + Rt[t & 63 | 128] + Rt[t >> 8 & 255] + "-" + Rt[t >> 16 & 255] + Rt[t >> 24 & 255] + Rt[n & 255] + Rt[n >> 8 & 255] + Rt[n >> 16 & 255] + Rt[n >> 24 & 255]).toLowerCase();
}
function Ze(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function Da(i, e) {
  return (i % e + e) % e;
}
function vu(i, e, t, n, r) {
  return n + (i - e) * (r - n) / (t - e);
}
function xu(i, e, t) {
  return i !== e ? (t - i) / (e - i) : 0;
}
function Vi(i, e, t) {
  return (1 - t) * i + t * e;
}
function Mu(i, e, t, n) {
  return Vi(i, e, 1 - Math.exp(-t * n));
}
function Su(i, e = 1) {
  return e - Math.abs(Da(i, e * 2) - e);
}
function yu(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * (3 - 2 * i));
}
function bu(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * i * (i * (i * 6 - 15) + 10));
}
function Eu(i, e) {
  return i + Math.floor(Math.random() * (e - i + 1));
}
function Tu(i, e) {
  return i + Math.random() * (e - i);
}
function Au(i) {
  return i * (0.5 - Math.random());
}
function wu(i) {
  i !== void 0 && (fo = i);
  let e = fo += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function Ru(i) {
  return i * Hi;
}
function Cu(i) {
  return i * Zi;
}
function Pu(i) {
  return i > 0 && Number.isInteger(i) && 2 ** Math.round(Math.log2(i)) === i;
}
function Lu(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}
function Du(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function Iu(i, e, t, n, r) {
  const s = Math.cos, a = Math.sin, o = s(t / 2), l = a(t / 2), c = s((e + n) / 2), u = a((e + n) / 2), d = s((e - n) / 2), f = a((e - n) / 2), p = s((n - e) / 2), v = a((n - e) / 2);
  switch (r) {
    case "XYX":
      i.set(o * u, l * d, l * f, o * c);
      break;
    case "YZY":
      i.set(l * f, o * u, l * d, o * c);
      break;
    case "ZXZ":
      i.set(l * d, l * f, o * u, o * c);
      break;
    case "XZX":
      i.set(o * u, l * v, l * p, o * c);
      break;
    case "YXY":
      i.set(l * p, o * u, l * v, o * c);
      break;
    case "ZYZ":
      i.set(l * v, l * p, o * u, o * c);
      break;
    default:
      Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + r);
  }
}
function _i(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
function Lt(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
    case Uint8ClampedArray:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
const kl = {
  DEG2RAD: Hi,
  RAD2DEG: Zi,
  /**
   * Generate a [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier)
   * (universally unique identifier).
   *
   * @static
   * @method
   * @return {string} The UUID.
   */
  generateUUID: Pi,
  /**
   * Clamps the given value between min and max.
   *
   * @static
   * @method
   * @param {number} value - The value to clamp.
   * @param {number} min - The min value.
   * @param {number} max - The max value.
   * @return {number} The clamped value.
   */
  clamp: Ze,
  /**
   * Computes the Euclidean modulo of the given parameters that
   * is `( ( n % m ) + m ) % m`.
   *
   * @static
   * @method
   * @param {number} n - The first parameter.
   * @param {number} m - The second parameter.
   * @return {number} The Euclidean modulo.
   */
  euclideanModulo: Da,
  /**
   * Performs a linear mapping from range `<a1, a2>` to range `<b1, b2>`
   * for the given value.
   *
   * @static
   * @method
   * @param {number} x - The value to be mapped.
   * @param {number} a1 - Minimum value for range A.
   * @param {number} a2 - Maximum value for range A.
   * @param {number} b1 - Minimum value for range B.
   * @param {number} b2 - Maximum value for range B.
   * @return {number} The mapped value.
   */
  mapLinear: vu,
  /**
   * Returns the percentage in the closed interval `[0, 1]` of the given value
   * between the start and end point.
   *
   * @static
   * @method
   * @param {number} x - The start point
   * @param {number} y - The end point.
   * @param {number} value - A value between start and end.
   * @return {number} The interpolation factor.
   */
  inverseLerp: xu,
  /**
   * Returns a value linearly interpolated from two known points based on the given interval -
   * `t = 0` will return `x` and `t = 1` will return `y`.
   *
   * @static
   * @method
   * @param {number} x - The start point
   * @param {number} y - The end point.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {number} The interpolated value.
   */
  lerp: Vi,
  /**
   * Smoothly interpolate a number from `x` to `y` in  a spring-like manner using a delta
   * time to maintain frame rate independent movement. For details, see
   * [Frame rate independent damping using lerp](http://www.rorydriscoll.com/2016/03/07/frame-rate-independent-damping-using-lerp/).
   *
   * @static
   * @method
   * @param {number} x - The current point.
   * @param {number} y - The target point.
   * @param {number} lambda - A higher lambda value will make the movement more sudden,
   * and a lower value will make the movement more gradual.
   * @param {number} dt - Delta time in seconds.
   * @return {number} The interpolated value.
   */
  damp: Mu,
  /**
   * Returns a value that alternates between `0` and the given `length` parameter.
   *
   * @static
   * @method
   * @param {number} x - The value to pingpong.
   * @param {number} [length=1] - The positive value the function will pingpong to.
   * @return {number} The alternated value.
   */
  pingpong: Su,
  /**
   * Returns a value in the range `[0,1]` that represents the percentage that `x` has
   * moved between `min` and `max`, but smoothed or slowed down the closer `x` is to
   * the `min` and `max`.
   *
   * See [Smoothstep](http://en.wikipedia.org/wiki/Smoothstep) for more details.
   *
   * @static
   * @method
   * @param {number} x - The value to evaluate based on its position between min and max.
   * @param {number} min - The min value. Any x value below min will be `0`.
   * @param {number} max - The max value. Any x value above max will be `1`.
   * @return {number} The alternated value.
   */
  smoothstep: yu,
  /**
   * A [variation on smoothstep](https://en.wikipedia.org/wiki/Smoothstep#Variations)
   * that has zero 1st and 2nd order derivatives at x=0 and x=1.
   *
   * @static
   * @method
   * @param {number} x - The value to evaluate based on its position between min and max.
   * @param {number} min - The min value. Any x value below min will be `0`.
   * @param {number} max - The max value. Any x value above max will be `1`.
   * @return {number} The alternated value.
   */
  smootherstep: bu,
  /**
   * Returns a random integer from `<low, high>` interval.
   *
   * @static
   * @method
   * @param {number} low - The lower value boundary.
   * @param {number} high - The upper value boundary
   * @return {number} A random integer.
   */
  randInt: Eu,
  /**
   * Returns a random float from `<low, high>` interval.
   *
   * @static
   * @method
   * @param {number} low - The lower value boundary.
   * @param {number} high - The upper value boundary
   * @return {number} A random float.
   */
  randFloat: Tu,
  /**
   * Returns a random integer from `<-range/2, range/2>` interval.
   *
   * @static
   * @method
   * @param {number} range - Defines the value range.
   * @return {number} A random float.
   */
  randFloatSpread: Au,
  /**
   * Returns a deterministic pseudo-random float in the interval `[0, 1]`.
   *
   * @static
   * @method
   * @param {number} [s] - The integer seed.
   * @return {number} A random float.
   */
  seededRandom: wu,
  /**
   * Converts degrees to radians.
   *
   * @static
   * @method
   * @param {number} degrees - A value in degrees.
   * @return {number} The converted value in radians.
   */
  degToRad: Ru,
  /**
   * Converts radians to degrees.
   *
   * @static
   * @method
   * @param {number} radians - A value in radians.
   * @return {number} The converted value in degrees.
   */
  radToDeg: Cu,
  /**
   * Returns `true` if the given number is a power of two.
   *
   * @static
   * @method
   * @param {number} value - The value to check.
   * @return {boolean} Whether the given number is a power of two or not.
   */
  isPowerOfTwo: Pu,
  /**
   * Returns the smallest power of two that is greater than or equal to the given number.
   *
   * @static
   * @method
   * @param {number} value - The value to find a POT for.
   * @return {number} The smallest power of two that is greater than or equal to the given number.
   */
  ceilPowerOfTwo: Lu,
  /**
   * Returns the largest power of two that is less than or equal to the given number.
   *
   * @static
   * @method
   * @param {number} value - The value to find a POT for.
   * @return {number} The largest power of two that is less than or equal to the given number.
   */
  floorPowerOfTwo: Du,
  /**
   * Sets the given quaternion from the [Intrinsic Proper Euler Angles](https://en.wikipedia.org/wiki/Euler_angles)
   * defined by the given angles and order.
   *
   * Rotations are applied to the axes in the order specified by order:
   * rotation by angle `a` is applied first, then by angle `b`, then by angle `c`.
   *
   * @static
   * @method
   * @param {Quaternion} q - The quaternion to set.
   * @param {number} a - The rotation applied to the first axis, in radians.
   * @param {number} b - The rotation applied to the second axis, in radians.
   * @param {number} c - The rotation applied to the third axis, in radians.
   * @param {('XYX'|'XZX'|'YXY'|'YZY'|'ZXZ'|'ZYZ')} order - A string specifying the axes order.
   */
  setQuaternionFromProperEuler: Iu,
  /**
   * Normalizes the given value according to the given typed array.
   *
   * @static
   * @method
   * @param {number} value - The float value in the range `[0,1]` to normalize.
   * @param {TypedArray} array - The typed array that defines the data type of the value.
   * @return {number} The normalize value.
   */
  normalize: Lt,
  /**
   * Denormalizes the given value according to the given typed array.
   *
   * @static
   * @method
   * @param {number} value - The value to denormalize.
   * @param {TypedArray} array - The typed array that defines the data type of the value.
   * @return {number} The denormalize (float) value in the range `[0,1]`.
   */
  denormalize: _i
}, Ha = class Ha {
  /**
   * Constructs a new 2D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   */
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  /**
   * Alias for {@link Vector2#x}.
   *
   * @type {number}
   */
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  /**
   * Alias for {@link Vector2#y}.
   *
   * @type {number}
   */
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @return {Vector2} A reference to this vector.
   */
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector2} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @param {number} value - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector2} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector2} v - The vector to copy.
   * @return {Vector2} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector2} v - The vector to add.
   * @return {Vector2} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector2} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector2} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector2} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector2} v - The vector to subtract.
   * @return {Vector2} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector2} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector2} v - The vector to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector2} v - The vector to divide.
   * @return {Vector2} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector2} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Multiplies this vector (with an implicit 1 as the 3rd component) by
   * the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {Vector2} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
  }
  /**
   * If this vector's x or y value is greater than the given vector's x or y
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is less than the given vector's x or y
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is greater than the max vector's x or y
   * value, it is replaced by the corresponding value.
   * If this vector's x or y value is less than the min vector's x or y value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector2} min - The minimum x and y values.
   * @param {Vector2} max - The maximum x and y values in the desired range.
   * @return {Vector2} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = Ze(this.x, e.x, t.x), this.y = Ze(this.y, e.y, t.y), this;
  }
  /**
   * If this vector's x or y values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x or y values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = Ze(this.x, e, t), this.y = Ze(this.y, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ze(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector2} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x and y = -y.
   *
   * @return {Vector2} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the cross product with.
   * @return {number} The result of the cross product.
   */
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Computes the angle in radians of this vector with respect to the positive x-axis.
   *
   * @return {number} The angle in radians.
   */
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector2} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(Ze(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector2} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector2} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector2} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector2} v1 - The first vector.
   * @param {Vector2} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector2} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]` and y
   * value to be `array[ offset + 1 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector2} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector2} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  /**
   * Rotates this vector around the given center by the given angle.
   *
   * @param {Vector2} center - The point around which to rotate.
   * @param {number} angle - The angle to rotate, in radians.
   * @return {Vector2} A reference to this vector.
   */
  rotateAround(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = this.x - e.x, a = this.y - e.y;
    return this.x = s * n - a * r + e.x, this.y = s * r + a * n + e.y, this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
Ha.prototype.isVector2 = !0;
let De = Ha;
class Nn {
  /**
   * Constructs a new quaternion.
   *
   * @param {number} [x=0] - The x value of this quaternion.
   * @param {number} [y=0] - The y value of this quaternion.
   * @param {number} [z=0] - The z value of this quaternion.
   * @param {number} [w=1] - The w value of this quaternion.
   */
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
  }
  /**
   * Interpolates between two quaternions via SLERP. This implementation assumes the
   * quaternion data are managed in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
   * @see {@link Quaternion#slerp}
   */
  static slerpFlat(e, t, n, r, s, a, o) {
    let l = n[r + 0], c = n[r + 1], u = n[r + 2], d = n[r + 3], f = s[a + 0], p = s[a + 1], v = s[a + 2], S = s[a + 3];
    if (d !== S || l !== f || c !== p || u !== v) {
      let m = l * f + c * p + u * v + d * S;
      m < 0 && (f = -f, p = -p, v = -v, S = -S, m = -m);
      let h = 1 - o;
      if (m < 0.9995) {
        const E = Math.acos(m), U = Math.sin(E);
        h = Math.sin(h * E) / U, o = Math.sin(o * E) / U, l = l * h + f * o, c = c * h + p * o, u = u * h + v * o, d = d * h + S * o;
      } else {
        l = l * h + f * o, c = c * h + p * o, u = u * h + v * o, d = d * h + S * o;
        const E = 1 / Math.sqrt(l * l + c * c + u * u + d * d);
        l *= E, c *= E, u *= E, d *= E;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = u, e[t + 3] = d;
  }
  /**
   * Multiplies two quaternions. This implementation assumes the quaternion data are managed
   * in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @return {Array<number>} The destination array.
   * @see {@link Quaternion#multiplyQuaternions}.
   */
  static multiplyQuaternionsFlat(e, t, n, r, s, a) {
    const o = n[r], l = n[r + 1], c = n[r + 2], u = n[r + 3], d = s[a], f = s[a + 1], p = s[a + 2], v = s[a + 3];
    return e[t] = o * v + u * d + l * p - c * f, e[t + 1] = l * v + u * f + c * d - o * p, e[t + 2] = c * v + u * p + o * f - l * d, e[t + 3] = u * v - o * d - l * f - c * p, e;
  }
  /**
   * The x value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The y value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The z value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * The w value of this quaternion.
   *
   * @type {number}
   * @default 1
   */
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  /**
   * Sets the quaternion components.
   *
   * @param {number} x - The x value of this quaternion.
   * @param {number} y - The y value of this quaternion.
   * @param {number} z - The z value of this quaternion.
   * @param {number} w - The w value of this quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  set(e, t, n, r) {
    return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new quaternion with copied values from this instance.
   *
   * @return {Quaternion} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  /**
   * Copies the values of the given quaternion to this instance.
   *
   * @param {Quaternion} quaternion - The quaternion to copy.
   * @return {Quaternion} A reference to this quaternion.
   */
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the rotation specified by the given
   * Euler angles.
   *
   * @param {Euler} euler - The Euler angles.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromEuler(e, t = !0) {
    const n = e._x, r = e._y, s = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(n / 2), u = o(r / 2), d = o(s / 2), f = l(n / 2), p = l(r / 2), v = l(s / 2);
    switch (a) {
      case "XYZ":
        this._x = f * u * d + c * p * v, this._y = c * p * d - f * u * v, this._z = c * u * v + f * p * d, this._w = c * u * d - f * p * v;
        break;
      case "YXZ":
        this._x = f * u * d + c * p * v, this._y = c * p * d - f * u * v, this._z = c * u * v - f * p * d, this._w = c * u * d + f * p * v;
        break;
      case "ZXY":
        this._x = f * u * d - c * p * v, this._y = c * p * d + f * u * v, this._z = c * u * v + f * p * d, this._w = c * u * d - f * p * v;
        break;
      case "ZYX":
        this._x = f * u * d - c * p * v, this._y = c * p * d + f * u * v, this._z = c * u * v - f * p * d, this._w = c * u * d + f * p * v;
        break;
      case "YZX":
        this._x = f * u * d + c * p * v, this._y = c * p * d + f * u * v, this._z = c * u * v - f * p * d, this._w = c * u * d - f * p * v;
        break;
      case "XZY":
        this._x = f * u * d - c * p * v, this._y = c * p * d - f * u * v, this._z = c * u * v + f * p * d, this._w = c * u * d + f * p * v;
        break;
      default:
        Oe("Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given axis and angle.
   *
   * @param {Vector3} axis - The normalized axis.
   * @param {number} angle - The angle in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromAxisAngle(e, t) {
    const n = t / 2, r = Math.sin(n);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromRotationMatrix(e) {
    const t = e.elements, n = t[0], r = t[4], s = t[8], a = t[1], o = t[5], l = t[9], c = t[2], u = t[6], d = t[10], f = n + o + d;
    if (f > 0) {
      const p = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / p, this._x = (u - l) * p, this._y = (s - c) * p, this._z = (a - r) * p;
    } else if (n > o && n > d) {
      const p = 2 * Math.sqrt(1 + n - o - d);
      this._w = (u - l) / p, this._x = 0.25 * p, this._y = (r + a) / p, this._z = (s + c) / p;
    } else if (o > d) {
      const p = 2 * Math.sqrt(1 + o - n - d);
      this._w = (s - c) / p, this._x = (r + a) / p, this._y = 0.25 * p, this._z = (l + u) / p;
    } else {
      const p = 2 * Math.sqrt(1 + d - n - o);
      this._w = (a - r) / p, this._x = (s + c) / p, this._y = (l + u) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion to the rotation required to rotate the direction vector
   * `vFrom` to the direction vector `vTo`.
   *
   * @param {Vector3} vFrom - The first (normalized) direction vector.
   * @param {Vector3} vTo - The second (normalized) direction vector.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  /**
   * Returns the angle between this quaternion and the given one in radians.
   *
   * @param {Quaternion} q - The quaternion to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Ze(this.dot(e), -1, 1)));
  }
  /**
   * Rotates this quaternion by a given angular step to the given quaternion.
   * The method ensures that the final quaternion will not overshoot `q`.
   *
   * @param {Quaternion} q - The target quaternion.
   * @param {number} step - The angular step in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  rotateTowards(e, t) {
    const n = this.angleTo(e);
    if (n === 0) return this;
    const r = Math.min(1, t / n);
    return this.slerp(e, r), this;
  }
  /**
   * Sets this quaternion to the identity quaternion; that is, to the
   * quaternion that represents "no rotation".
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  identity() {
    return this.set(0, 0, 0, 1);
  }
  /**
   * Inverts this quaternion via {@link Quaternion#conjugate}. The
   * quaternion is assumed to have unit length.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  invert() {
    return this.conjugate();
  }
  /**
   * Returns the rotational conjugate of this quaternion. The conjugate of a
   * quaternion represents the same rotation in the opposite direction about
   * the rotational axis.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  /**
   * Calculates the dot product of this quaternion and the given one.
   *
   * @param {Quaternion} v - The quaternion to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  /**
   * Computes the squared Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector. This can be useful if you are comparing the
   * lengths of two quaternions, as this is a slightly more efficient calculation than
   * {@link Quaternion#length}.
   *
   * @return {number} The squared Euclidean length.
   */
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  /**
   * Computes the Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector.
   *
   * @return {number} The Euclidean length.
   */
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  /**
   * Normalizes this quaternion - that is, calculated the quaternion that performs
   * the same rotation as this one, but has a length equal to `1`.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  /**
   * Multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  /**
   * Pre-multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  /**
   * Multiplies the given quaternions and stores the result in this instance.
   *
   * @param {Quaternion} a - The first quaternion.
   * @param {Quaternion} b - The second quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiplyQuaternions(e, t) {
    const n = e._x, r = e._y, s = e._z, a = e._w, o = t._x, l = t._y, c = t._z, u = t._w;
    return this._x = n * u + a * o + r * c - s * l, this._y = r * u + a * l + s * o - n * c, this._z = s * u + a * c + n * l - r * o, this._w = a * u - n * o - r * l - s * c, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between this quaternion and the target quaternion.
   *
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerp(e, t) {
    let n = e._x, r = e._y, s = e._z, a = e._w, o = this.dot(e);
    o < 0 && (n = -n, r = -r, s = -s, a = -a, o = -o);
    let l = 1 - t;
    if (o < 0.9995) {
      const c = Math.acos(o), u = Math.sin(c);
      l = Math.sin(l * c) / u, t = Math.sin(t * c) / u, this._x = this._x * l + n * t, this._y = this._y * l + r * t, this._z = this._z * l + s * t, this._w = this._w * l + a * t, this._onChangeCallback();
    } else
      this._x = this._x * l + n * t, this._y = this._y * l + r * t, this._z = this._z * l + s * t, this._w = this._w * l + a * t, this.normalize();
    return this;
  }
  /**
   * Performs a spherical linear interpolation between the given quaternions
   * and stores the result in this quaternion.
   *
   * @param {Quaternion} qa - The source quaternion.
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  /**
   * Sets this quaternion to a uniformly random, normalized quaternion.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), s = Math.sqrt(n);
    return this.set(
      r * Math.sin(e),
      r * Math.cos(e),
      s * Math.sin(t),
      s * Math.cos(t)
    );
  }
  /**
   * Returns `true` if this quaternion is equal with the given one.
   *
   * @param {Quaternion} quaternion - The quaternion to test for equality.
   * @return {boolean} Whether this quaternion is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  /**
   * Sets this quaternion's components from the given array.
   *
   * @param {Array<number>} array - An array holding the quaternion component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this quaternion to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The quaternion components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  /**
   * Sets the components of this quaternion from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
   * @param {number} index - The index into the attribute.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the
   * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
   *
   * @return {Array<number>} The serialized quaternion.
   */
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
const Va = class Va {
  /**
   * Constructs a new 3D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   */
  constructor(e = 0, t = 0, n = 0) {
    this.x = e, this.y = t, this.z = n;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @return {Vector3} A reference to this vector.
   */
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector3} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  /**
   * Sets the vector's x component to the given value.
   *
   * @param {number} x - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value.
   *
   * @param {number} y - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value.
   *
   * @param {number} z - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @param {number} value - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector3} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3} v - The vector to copy.
   * @return {Vector3} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector3} v - The vector to add.
   * @return {Vector3} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector3} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector3|Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector3} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector3} v - The vector to subtract.
   * @return {Vector3} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector3} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector3} v - The vector to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  /**
   * Multiplies the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  /**
   * Applies the given Euler rotation to this vector.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Vector3} A reference to this vector.
   */
  applyEuler(e) {
    return this.applyQuaternion(ho.setFromEuler(e));
  }
  /**
   * Applies a rotation specified by an axis and an angle to this vector.
   *
   * @param {Vector3} axis - A normalized vector representing the rotation axis.
   * @param {number} angle - The angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  applyAxisAngle(e, t) {
    return this.applyQuaternion(ho.setFromAxisAngle(e, t));
  }
  /**
   * Multiplies this vector with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6] * r, this.y = s[1] * t + s[4] * n + s[7] * r, this.z = s[2] * t + s[5] * n + s[8] * r, this;
  }
  /**
   * Multiplies this vector by the given normal matrix and normalizes
   * the result.
   *
   * @param {Matrix3} m - The normal matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  /**
   * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
   * divides by perspective.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements, a = 1 / (s[3] * t + s[7] * n + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * n + s[8] * r + s[12]) * a, this.y = (s[1] * t + s[5] * n + s[9] * r + s[13]) * a, this.z = (s[2] * t + s[6] * n + s[10] * r + s[14]) * a, this;
  }
  /**
   * Applies the given Quaternion to this vector.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Vector3} A reference to this vector.
   */
  applyQuaternion(e) {
    const t = this.x, n = this.y, r = this.z, s = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * r - o * n), u = 2 * (o * t - s * r), d = 2 * (s * n - a * t);
    return this.x = t + l * c + a * d - o * u, this.y = n + l * u + o * c - s * d, this.z = r + l * d + s * u - a * c, this;
  }
  /**
   * Projects this vector from world space into the camera's normalized
   * device coordinate (NDC) space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  /**
   * Unprojects this vector from the camera's normalized device coordinate (NDC)
   * space into world space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  /**
   * Transforms this vector by the upper left 3x3 sub-matrix of the given 4x4 matrix,
   * and normalizes the result.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Vector3} A reference to this vector.
   */
  transformDirection(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * n + s[8] * r, this.y = s[1] * t + s[5] * n + s[9] * r, this.z = s[2] * t + s[6] * n + s[10] * r, this.normalize();
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector3} v - The vector to divide.
   * @return {Vector3} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector3} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * If this vector's x, y or z value is greater than the given vector's x, y or z
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is less than the given vector's x, y or z
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is greater than the max vector's x, y or z
   * value, it is replaced by the corresponding value.
   * If this vector's x, y or z value is less than the min vector's x, y or z value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector3} min - The minimum x, y and z values.
   * @param {Vector3} max - The maximum x, y and z values in the desired range.
   * @return {Vector3} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = Ze(this.x, e.x, t.x), this.y = Ze(this.y, e.y, t.y), this.z = Ze(this.z, e.z, t.z), this;
  }
  /**
   * If this vector's x, y or z values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y or z values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = Ze(this.x, e, t), this.y = Ze(this.y, e, t), this.z = Ze(this.z, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ze(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector3} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
   *
   * @return {Vector3} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector3} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector3} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector3} v1 - The first vector.
   * @param {Vector3} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the cross product with.
   * @return {Vector3} The result of the cross product.
   */
  cross(e) {
    return this.crossVectors(this, e);
  }
  /**
   * Calculates the cross product of the given vectors and stores the result
   * in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  crossVectors(e, t) {
    const n = e.x, r = e.y, s = e.z, a = t.x, o = t.y, l = t.z;
    return this.x = r * l - s * o, this.y = s * a - n * l, this.z = n * o - r * a, this;
  }
  /**
   * Projects this vector onto the given one.
   *
   * @param {Vector3} v - The vector to project to.
   * @return {Vector3} A reference to this vector.
   */
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  /**
   * Projects this vector onto a plane by subtracting this
   * vector projected onto the plane's normal from this vector.
   *
   * @param {Vector3} planeNormal - The plane normal.
   * @return {Vector3} A reference to this vector.
   */
  projectOnPlane(e) {
    return is.copy(this).projectOnVector(e), this.sub(is);
  }
  /**
   * Reflects this vector off a plane orthogonal to the given normal vector.
   *
   * @param {Vector3} normal - The (normalized) normal vector.
   * @return {Vector3} A reference to this vector.
   */
  reflect(e) {
    return this.sub(is.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector3} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(Ze(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector3} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
    return t * t + n * n + r * r;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {Spherical} s - The spherical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The phi angle in radians.
   * @param {number} theta - The theta angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  setFromSphericalCoords(e, t, n) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {Cylindrical} c - The cylindrical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} theta - The theta angle in radians.
   * @param {number} y - The y value.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  /**
   * Sets the vector components to the scale elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = r, this;
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  /**
   * Sets the vector components from the given Euler angles.
   *
   * @param {Euler} e - The Euler angles to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  /**
   * Sets the vector components from the RGB components of the
   * given color.
   *
   * @param {Color} c - The color to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector3} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
   * and z value to be `array[ offset + 2 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector3} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector3} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  /**
   * Sets this vector to a uniformly random point on a unit sphere.
   *
   * @return {Vector3} A reference to this vector.
   */
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
Va.prototype.isVector3 = !0;
let k = Va;
const is = /* @__PURE__ */ new k(), ho = /* @__PURE__ */ new Nn(), Wa = class Wa {
  /**
   * Constructs a new 3x3 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   */
  constructor(e, t, n, r, s, a, o, l, c) {
    this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r, s, a, o, l, c);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @return {Matrix3} A reference to this matrix.
   */
  set(e, t, n, r, s, a, o, l, c) {
    const u = this.elements;
    return u[0] = e, u[1] = r, u[2] = o, u[3] = t, u[4] = s, u[5] = l, u[6] = n, u[7] = a, u[8] = c, this;
  }
  /**
   * Sets this matrix to the 3x3 identity matrix.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix3} m - The matrix to copy.
   * @return {Matrix3} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix3} A reference to this matrix.
   */
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  /**
   * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[4],
      t[8],
      t[1],
      t[5],
      t[9],
      t[2],
      t[6],
      t[10]
    ), this;
  }
  /**
   * Post-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 3x3 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix3} a - The first matrix.
   * @param {Matrix3} b - The second matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], u = n[4], d = n[7], f = n[2], p = n[5], v = n[8], S = r[0], m = r[3], h = r[6], E = r[1], U = r[4], M = r[7], y = r[2], b = r[5], R = r[8];
    return s[0] = a * S + o * E + l * y, s[3] = a * m + o * U + l * b, s[6] = a * h + o * M + l * R, s[1] = c * S + u * E + d * y, s[4] = c * m + u * U + d * b, s[7] = c * h + u * M + d * R, s[2] = f * S + p * E + v * y, s[5] = f * m + p * U + v * b, s[8] = f * h + p * M + v * R, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], l = e[6], c = e[7], u = e[8];
    return t * a * u - t * o * c - n * s * u + n * o * l + r * s * c - r * a * l;
  }
  /**
   * Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], l = e[6], c = e[7], u = e[8], d = u * a - o * c, f = o * l - u * s, p = c * s - a * l, v = t * d + n * f + r * p;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const S = 1 / v;
    return e[0] = d * S, e[1] = (r * c - u * n) * S, e[2] = (o * n - r * a) * S, e[3] = f * S, e[4] = (u * t - r * l) * S, e[5] = (r * s - o * t) * S, e[6] = p * S, e[7] = (n * l - c * t) * S, e[8] = (a * t - n * s) * S, this;
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  /**
   * Computes the normal matrix which is the inverse transpose of the upper
   * left 3x3 portion of the given 4x4 matrix.
   *
   * @param {Matrix4} matrix4 - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  /**
   * Transposes this matrix into the supplied array, and returns itself unchanged.
   *
   * @param {Array<number>} r - An array to store the transposed matrix elements.
   * @return {Matrix3} A reference to this matrix.
   */
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  /**
   * Sets the UV transform matrix from offset, repeat, rotation, and center.
   *
   * @param {number} tx - Offset x.
   * @param {number} ty - Offset y.
   * @param {number} sx - Repeat x.
   * @param {number} sy - Repeat y.
   * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
   * @param {number} cx - Center x of rotation.
   * @param {number} cy - Center y of rotation
   * @return {Matrix3} A reference to this matrix.
   */
  setUvTransform(e, t, n, r, s, a, o) {
    const l = Math.cos(s), c = Math.sin(s);
    return this.set(
      n * l,
      n * c,
      -n * (l * a + c * o) + a + e,
      -r * c,
      r * l,
      -r * (-c * a + l * o) + o + t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Scales this matrix with the given scalar values.
   *
   * @deprecated
   * @param {number} sx - The amount to scale in the X axis.
   * @param {number} sy - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  scale(e, t) {
    return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(rs.makeScale(e, t)), this;
  }
  /**
   * Rotates this matrix by the given angle.
   *
   * @deprecated
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  rotate(e) {
    return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(rs.makeRotation(-e)), this;
  }
  /**
   * Translates this matrix by the given scalar values.
   *
   * @deprecated
   * @param {number} tx - The amount to translate in the X axis.
   * @param {number} ty - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  translate(e, t) {
    return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(rs.makeTranslation(e, t)), this;
  }
  // for 2D Transforms
  /**
   * Sets this matrix as a 2D translation transform.
   *
   * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(
      1,
      0,
      e.x,
      0,
      1,
      e.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      e,
      0,
      1,
      t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D rotational transformation.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  makeRotation(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      n,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D scale transform.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeScale(e, t) {
    return this.set(
      e,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix3} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 9; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix3} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix3} A clone of this instance.
   */
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
Wa.prototype.isMatrix3 = !0;
let ke = Wa;
const rs = /* @__PURE__ */ new ke(), po = /* @__PURE__ */ new ke().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), mo = /* @__PURE__ */ new ke().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function Uu() {
  const i = {
    enabled: !0,
    workingColorSpace: wi,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(r, s, a) {
      return this.enabled === !1 || s === a || !s || !a || (this.spaces[s].transfer === at && (r.r = bn(r.r), r.g = bn(r.g), r.b = bn(r.b)), this.spaces[s].primaries !== this.spaces[a].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === at && (r.r = bi(r.r), r.g = bi(r.g), r.b = bi(r.b))), r;
    },
    workingToColorSpace: function(r, s) {
      return this.convert(r, this.workingColorSpace, s);
    },
    colorSpaceToWorking: function(r, s) {
      return this.convert(r, s, this.workingColorSpace);
    },
    getPrimaries: function(r) {
      return this.spaces[r].primaries;
    },
    getTransfer: function(r) {
      return r === In ? Br : this.spaces[r].transfer;
    },
    getToneMappingMode: function(r) {
      return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
    },
    getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
      return r.fromArray(this.spaces[s].luminanceCoefficients);
    },
    define: function(r) {
      Object.assign(this.spaces, r);
    },
    // Internal APIs
    _getMatrix: function(r, s, a) {
      return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(r) {
      return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(r = this.workingColorSpace) {
      return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
    },
    // Deprecated
    fromWorkingColorSpace: function(r, s) {
      return yi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(r, s);
    },
    toWorkingColorSpace: function(r, s) {
      return yi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(r, s);
    }
  }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({
    [wi]: {
      primaries: e,
      whitePoint: n,
      transfer: Br,
      toXYZ: po,
      fromXYZ: mo,
      luminanceCoefficients: t,
      workingColorSpaceConfig: { unpackColorSpace: qt },
      outputColorSpaceConfig: { drawingBufferColorSpace: qt }
    },
    [qt]: {
      primaries: e,
      whitePoint: n,
      transfer: at,
      toXYZ: po,
      fromXYZ: mo,
      luminanceCoefficients: t,
      outputColorSpaceConfig: { drawingBufferColorSpace: qt }
    }
  }), i;
}
const Qe = /* @__PURE__ */ Uu();
function bn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function bi(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let ni;
class Nu {
  /**
   * Returns a data URI containing a representation of the given image.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
   * @param {string} [type='image/png'] - Indicates the image format.
   * @return {string} The data URI.
   */
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let n;
    if (e instanceof HTMLCanvasElement)
      n = e;
    else {
      ni === void 0 && (ni = kr("canvas")), ni.width = e.width, ni.height = e.height;
      const r = ni.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), n = ni;
    }
    return n.toDataURL(t);
  }
  /**
   * Converts the given sRGB image data to linear color space.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
   * @return {HTMLCanvasElement|Object} The converted image.
   */
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = kr("canvas");
      t.width = e.width, t.height = e.height;
      const n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      const r = n.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let a = 0; a < s.length; a++)
        s[a] = bn(s[a] / 255) * 255;
      return n.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let n = 0; n < t.length; n++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(bn(t[n] / 255) * 255) : t[n] = bn(t[n]);
      return {
        data: t,
        width: e.width,
        height: e.height
      };
    } else
      return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let Fu = 0;
class Ia {
  /**
   * Constructs a new texture source.
   *
   * @param {any} [data=null] - The data definition of a texture.
   */
  constructor(e = null) {
    this.isTextureSource = !0, Object.defineProperty(this, "id", { value: Fu++ }), this.uuid = Pi(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  /**
   * Returns the dimensions of the source into the given target vector.
   *
   * @param {(Vector2|Vector3)} target - The target object the result is written into.
   * @return {(Vector2|Vector3)} The dimensions of the source.
   */
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  /**
   * When the property is set to `true`, the engine allocates the memory
   * for the texture (if necessary) and triggers the actual texture upload
   * to the GPU next time the source is used.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Serializes the source into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized source.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0)
      return e.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let a = 0, o = r.length; a < o; a++)
          r[a].isDataTexture ? s.push(ss(r[a].image)) : s.push(ss(r[a]));
      } else
        s = ss(r);
      n.url = s;
    }
    return t || (e.images[this.uuid] = n), n;
  }
}
function ss(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Nu.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (Oe("Texture: Unable to serialize Texture."), {});
}
let Ou = 0;
const as = /* @__PURE__ */ new k();
class Ut extends Fn {
  /**
   * Constructs a new texture.
   *
   * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(e = Ut.DEFAULT_IMAGE, t = Ut.DEFAULT_MAPPING, n = yn, r = yn, s = Et, a = Wn, o = Gt, l = Zt, c = Ut.DEFAULT_ANISOTROPY, u = In) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Ou++ }), this.uuid = Pi(), this.name = "", this.source = new Ia(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = r, this.magFilter = s, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new De(0, 0), this.repeat = new De(1, 1), this.center = new De(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new ke(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.normalized = !1;
  }
  /**
   * The width of the texture in pixels.
   */
  get width() {
    return this.source.getSize(as).x;
  }
  /**
   * The height of the texture in pixels.
   */
  get height() {
    return this.source.getSize(as).y;
  }
  /**
   * The depth of the texture in pixels.
   */
  get depth() {
    return this.source.getSize(as).z;
  }
  /**
   * The image object holding the texture data.
   *
   * @type {?Object}
   */
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  /**
   * Updates the texture transformation matrix from the properties {@link Texture#offset},
   * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
   */
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  /**
   * Adds a range of data in the data texture to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Returns a new texture with copied values from this instance.
   *
   * @return {Texture} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {Texture} source - The texture to copy.
   * @return {Texture} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  /**
   * Sets this texture's properties based on `values`.
   * @param {Object} values - A container with texture parameters.
   */
  setValues(e) {
    for (const t in e) {
      const n = e[t];
      if (n === void 0) {
        Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const r = this[t];
      if (r === void 0) {
        Oe(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
    }
  }
  /**
   * Serializes the texture into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized texture.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.7,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      normalized: this.normalized,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Texture#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Transforms the given uv vector with the textures uv transformation matrix.
   *
   * @param {Vector2} uv - The uv vector.
   * @return {Vector2} The transformed uv vector.
   */
  transformUv(e) {
    if (this.mapping !== Ll) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case Bs:
          e.x = e.x - Math.floor(e.x);
          break;
        case yn:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case zs:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case Bs:
          e.y = e.y - Math.floor(e.y);
          break;
        case yn:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case zs:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  /**
   * Setting this property to `true` indicates the engine the texture
   * must be updated in the next render. This triggers a texture upload
   * to the GPU and ensures correct texture parameter configuration.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  /**
   * Setting this property to `true` indicates the engine the PMREM
   * must be regenerated.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
Ut.DEFAULT_IMAGE = null;
Ut.DEFAULT_MAPPING = Ll;
Ut.DEFAULT_ANISOTROPY = 1;
const Xa = class Xa {
  /**
   * Constructs a new 4D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   * @param {number} [w=1] - The w value of this vector.
   */
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.x = e, this.y = t, this.z = n, this.w = r;
  }
  /**
   * Alias for {@link Vector4#z}.
   *
   * @type {number}
   */
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  /**
   * Alias for {@link Vector4#w}.
   *
   * @type {number}
   */
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @param {number} w - The value of the w component.
   * @return {Vector4} A reference to this vector.
   */
  set(e, t, n, r) {
    return this.x = e, this.y = t, this.z = n, this.w = r, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector4} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Sets the vector's w component to the given value
   *
   * @param {number} w - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setW(e) {
    return this.w = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @param {number} value - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector4} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3|Vector4} v - The vector to copy.
   * @return {Vector4} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector4} v - The vector to add.
   * @return {Vector4} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector4} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector4} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector4} v - The vector to subtract.
   * @return {Vector4} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector4} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector4} v - The vector to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  /**
   * Multiplies this vector with the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * s, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * s, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * s, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * s, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector4} v - The vector to divide.
   * @return {Vector4} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector4} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Sets the x, y and z components of this
   * vector to the quaternion's axis and w to the angle.
   *
   * @param {Quaternion} q - The Quaternion to set.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  /**
   * Sets the x, y and z components of this
   * vector to the axis of rotation and w to the angle.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromRotationMatrix(e) {
    let t, n, r, s;
    const l = e.elements, c = l[0], u = l[4], d = l[8], f = l[1], p = l[5], v = l[9], S = l[2], m = l[6], h = l[10];
    if (Math.abs(u - f) < 0.01 && Math.abs(d - S) < 0.01 && Math.abs(v - m) < 0.01) {
      if (Math.abs(u + f) < 0.1 && Math.abs(d + S) < 0.1 && Math.abs(v + m) < 0.1 && Math.abs(c + p + h - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const U = (c + 1) / 2, M = (p + 1) / 2, y = (h + 1) / 2, b = (u + f) / 4, R = (d + S) / 4, _ = (v + m) / 4;
      return U > M && U > y ? U < 0.01 ? (n = 0, r = 0.707106781, s = 0.707106781) : (n = Math.sqrt(U), r = b / n, s = R / n) : M > y ? M < 0.01 ? (n = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(M), n = b / r, s = _ / r) : y < 0.01 ? (n = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(y), n = R / s, r = _ / s), this.set(n, r, s, t), this;
    }
    let E = Math.sqrt((m - v) * (m - v) + (d - S) * (d - S) + (f - u) * (f - u));
    return Math.abs(E) < 1e-3 && (E = 1), this.x = (m - v) / E, this.y = (d - S) / E, this.z = (f - u) / E, this.w = Math.acos((c + p + h - 1) / 2), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
   * value, it is replaced by the corresponding value.
   * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector4} min - The minimum x, y and z values.
   * @param {Vector4} max - The maximum x, y and z values in the desired range.
   * @return {Vector4} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = Ze(this.x, e.x, t.x), this.y = Ze(this.y, e.y, t.y), this.z = Ze(this.z, e.z, t.z), this.w = Ze(this.w, e.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y, z or w values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = Ze(this.x, e, t), this.y = Ze(this.y, e, t), this.z = Ze(this.z, e, t), this.w = Ze(this.w, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ze(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector4} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
   *
   * @return {Vector4} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector4} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector4} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector4} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector4} v1 - The first vector.
   * @param {Vector4} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector4} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
   * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector4} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector4} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
Xa.prototype.isVector4 = !0;
let Ke = Xa;
class Bu extends Fn {
  /**
   * Render target options.
   *
   * @typedef {Object} RenderTarget~Options
   * @property {boolean} [generateMipmaps=false] - Whether to generate mipmaps or not.
   * @property {number} [magFilter=LinearFilter] - The mag filter.
   * @property {number} [minFilter=LinearFilter] - The min filter.
   * @property {number} [format=RGBAFormat] - The texture format.
   * @property {number} [type=UnsignedByteType] - The texture type.
   * @property {?string} [internalFormat=null] - The texture's internal format.
   * @property {number} [wrapS=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [wrapT=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [anisotropy=1] - The texture's anisotropy value.
   * @property {string} [colorSpace=NoColorSpace] - The texture's color space.
   * @property {boolean} [depthBuffer=true] - Whether to allocate a depth buffer or not.
   * @property {boolean} [stencilBuffer=false] - Whether to allocate a stencil buffer or not.
   * @property {boolean} [resolveColorBuffer=true] - Whether to resolve the color buffer or not. Only relevant for multisampled render targets.
   * @property {boolean} [resolveDepthBuffer=true] - Whether to resolve the depth buffer or not. Only relevant for multisampled render targets.
   * @property {boolean} [resolveStencilBuffer=true] - Whether to resolve the stencil buffer or not. Only relevant for multisampled render targets.
   * @property {boolean} [storeMultisampledColorBuffer=true] - Whether to store the multisampled color buffer or not. Setting to `false` saves memory bandwidth when the multisampled data are not needed after a render pass.
   * @property {boolean} [storeMultisampledDepthBuffer=true] - Whether to store the multisampled depth buffer or not. Setting to `false` saves memory bandwidth when the multisampled data are not needed after a render pass.
   * @property {boolean} [storeMultisampledStencilBuffer=true] - Whether to store the multisampled stencil buffer or not. Setting to `false` saves memory bandwidth when the multisampled data are not needed after a render pass.
   * @property {?Texture} [depthTexture=null] - Reference to a depth texture.
   * @property {number} [samples=0] - The MSAA samples count.
   * @property {number} [count=1] - Defines the number of color attachments . Must be at least `1`.
   * @property {number} [depth=1] - The texture depth.
   * @property {boolean} [multiview=false] - Whether this target is used for multiview rendering (WebGL OVR_multiview2 extension).
   * @property {boolean} [useArrayDepthTexture=false] - Whether to create the depth texture as an array texture for per-layer depth testing. This is separate from multiview so layered render targets can use array depth without the multiview extension.
   */
  /**
   * Constructs a new render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: Et,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveColorBuffer: !0,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      storeMultisampledColorBuffer: !0,
      storeMultisampledDepthBuffer: !0,
      storeMultisampledStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1,
      depth: 1,
      multiview: !1,
      useArrayDepthTexture: !1
    }, n), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new Ke(0, 0, e, t), this.scissorTest = !1, this.viewport = new Ke(0, 0, e, t), this.textures = [];
    const r = { width: e, height: t, depth: n.depth }, s = new Ut(r), a = n.count;
    for (let o = 0; o < a; o++)
      this.textures[o] = s.clone(), this.textures[o].isRenderTargetTexture = !0, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveColorBuffer = n.resolveColorBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    const t = {
      minFilter: Et,
      generateMipmaps: !1,
      flipY: !1,
      internalFormat: null
    };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++)
      this.textures[n].setValues(t);
  }
  /**
   * The texture representing the default color attachment.
   *
   * @type {Texture}
   */
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
  }
  /**
   * Instead of saving the depth in a renderbuffer, a texture
   * can be used instead which is useful for further processing
   * e.g. in context of post-processing.
   *
   * @type {?DepthTexture}
   * @default null
   */
  get depthTexture() {
    return this._depthTexture;
  }
  /**
   * Sets the size of this render target.
   *
   * @param {number} width - The width.
   * @param {number} height - The height.
   * @param {number} [depth=1] - The depth.
   */
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let r = 0, s = this.textures.length; r < s; r++)
        this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n, this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  /**
   * Returns a new render target with copied values from this instance.
   *
   * @return {RenderTarget} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the settings of the given render target. This is a structural copy so
   * no resources are shared between render targets after the copy. That includes
   * all MRT textures and the depth texture.
   *
   * @param {RenderTarget} source - The render target to copy.
   * @return {RenderTarget} A reference to this instance.
   */
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      const r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new Ia(r);
    }
    if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null)
      if (e.depthTexture.renderTarget === e) {
        const t = e.depthTexture.clone();
        t.renderTarget = null, this.depthTexture = t;
      } else
        this.depthTexture = e.depthTexture;
    return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires RenderTarget#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Tt extends Bu {
  /**
   * Constructs a new 3D render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = !0;
  }
}
class Gl extends Ut {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = mt, this.minFilter = mt, this.wrapR = yn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {DataArrayTexture} source - The texture to copy.
   * @return {DataArrayTexture} A reference to this instance.
   */
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
  /**
   * Describes that a specific layer of the texture needs to be updated.
   * Normally when {@link Texture#needsUpdate} is set to `true`, the
   * entire data texture array is sent to the GPU. Marking specific
   * layers will only transmit subsets of all mipmaps associated with a
   * specific depth in the array which is often much more performant.
   *
   * @param {number} layerIndex - The layer index that should be updated.
   */
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  /**
   * Resets the layer updates registry.
   */
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class zu extends Ut {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = mt, this.minFilter = mt, this.wrapR = yn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {Data3DTexture} source - The texture to copy.
   * @return {Data3DTexture} A reference to this instance.
   */
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
}
const Wr = class Wr {
  /**
   * Constructs a new 4x4 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   */
  constructor(e, t, n, r, s, a, o, l, c, u, d, f, p, v, S, m) {
    this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r, s, a, o, l, c, u, d, f, p, v, S, m);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   * @return {Matrix4} A reference to this matrix.
   */
  set(e, t, n, r, s, a, o, l, c, u, d, f, p, v, S, m) {
    const h = this.elements;
    return h[0] = e, h[4] = t, h[8] = n, h[12] = r, h[1] = s, h[5] = a, h[9] = o, h[13] = l, h[2] = c, h[6] = u, h[10] = d, h[14] = f, h[3] = p, h[7] = v, h[11] = S, h[15] = m, this;
  }
  /**
   * Sets this matrix to the 4x4 identity matrix.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix4} A clone of this instance.
   */
  clone() {
    return new Wr().fromArray(this.elements);
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix4} m - The matrix to copy.
   * @return {Matrix4} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  /**
   * Copies the translation component of the given matrix
   * into this matrix's translation component.
   *
   * @param {Matrix4} m - The matrix to copy the translation component.
   * @return {Matrix4} A reference to this matrix.
   */
  copyPosition(e) {
    const t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  /**
   * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[3],
      t[6],
      0,
      t[1],
      t[4],
      t[7],
      0,
      t[2],
      t[5],
      t[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the basis vectors of this matrix into the three vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  extractBasis(e, t, n) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
  }
  /**
   * Sets the given basis vectors to this matrix.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeBasis(e, t, n) {
    return this.set(
      e.x,
      t.x,
      n.x,
      0,
      e.y,
      t.y,
      n.y,
      0,
      e.z,
      t.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the rotation component of the given matrix
   * into this matrix's rotation component.
   *
   * Note: This method does not support reflection matrices.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  extractRotation(e) {
    if (e.determinantAffine() === 0)
      return this.identity();
    const t = this.elements, n = e.elements, r = 1 / ii.setFromMatrixColumn(e, 0).length(), s = 1 / ii.setFromMatrixColumn(e, 1).length(), a = 1 / ii.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * s, t[5] = n[5] * s, t[6] = n[6] * s, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
   * the rotation specified by the given Euler angles. The rest of
   * the matrix is set to the identity. Depending on the {@link Euler#order},
   * there are six possible outcomes. See [this page](https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix)
   * for a complete list.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromEuler(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(r), c = Math.sin(r), u = Math.cos(s), d = Math.sin(s);
    if (e.order === "XYZ") {
      const f = a * u, p = a * d, v = o * u, S = o * d;
      t[0] = l * u, t[4] = -l * d, t[8] = c, t[1] = p + v * c, t[5] = f - S * c, t[9] = -o * l, t[2] = S - f * c, t[6] = v + p * c, t[10] = a * l;
    } else if (e.order === "YXZ") {
      const f = l * u, p = l * d, v = c * u, S = c * d;
      t[0] = f + S * o, t[4] = v * o - p, t[8] = a * c, t[1] = a * d, t[5] = a * u, t[9] = -o, t[2] = p * o - v, t[6] = S + f * o, t[10] = a * l;
    } else if (e.order === "ZXY") {
      const f = l * u, p = l * d, v = c * u, S = c * d;
      t[0] = f - S * o, t[4] = -a * d, t[8] = v + p * o, t[1] = p + v * o, t[5] = a * u, t[9] = S - f * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
    } else if (e.order === "ZYX") {
      const f = a * u, p = a * d, v = o * u, S = o * d;
      t[0] = l * u, t[4] = v * c - p, t[8] = f * c + S, t[1] = l * d, t[5] = S * c + f, t[9] = p * c - v, t[2] = -c, t[6] = o * l, t[10] = a * l;
    } else if (e.order === "YZX") {
      const f = a * l, p = a * c, v = o * l, S = o * c;
      t[0] = l * u, t[4] = S - f * d, t[8] = v * d + p, t[1] = d, t[5] = a * u, t[9] = -o * u, t[2] = -c * u, t[6] = p * d + v, t[10] = f - S * d;
    } else if (e.order === "XZY") {
      const f = a * l, p = a * c, v = o * l, S = o * c;
      t[0] = l * u, t[4] = -d, t[8] = c * u, t[1] = f * d + S, t[5] = a * u, t[9] = p * d - v, t[2] = v * d - p, t[6] = o * u, t[10] = S * d + f;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component of this matrix to the rotation specified by
   * the given Quaternion as outlined [here](https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion)
   * The rest of the matrix is set to the identity.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromQuaternion(e) {
    return this.compose(ku, e, Gu);
  }
  /**
   * Sets the rotation component of the transformation matrix, looking from `eye` towards
   * `target`, and oriented by the up-direction.
   *
   * @param {Vector3} eye - The eye vector.
   * @param {Vector3} target - The target vector.
   * @param {Vector3} up - The up vector.
   * @return {Matrix4} A reference to this matrix.
   */
  lookAt(e, t, n) {
    const r = this.elements;
    return zt.subVectors(e, t), zt.lengthSq() === 0 && (zt.z = 1), zt.normalize(), Rn.crossVectors(n, zt), Rn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? zt.x += 1e-4 : zt.z += 1e-4, zt.normalize(), Rn.crossVectors(n, zt)), Rn.normalize(), ir.crossVectors(zt, Rn), r[0] = Rn.x, r[4] = ir.x, r[8] = zt.x, r[1] = Rn.y, r[5] = ir.y, r[9] = zt.y, r[2] = Rn.z, r[6] = ir.z, r[10] = zt.z, this;
  }
  /**
   * Post-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 4x4 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix4} a - The first matrix.
   * @param {Matrix4} b - The second matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], u = n[1], d = n[5], f = n[9], p = n[13], v = n[2], S = n[6], m = n[10], h = n[14], E = n[3], U = n[7], M = n[11], y = n[15], b = r[0], R = r[4], _ = r[8], T = r[12], D = r[1], C = r[5], P = r[9], N = r[13], L = r[2], z = r[6], V = r[10], I = r[14], q = r[3], W = r[7], G = r[11], Z = r[15];
    return s[0] = a * b + o * D + l * L + c * q, s[4] = a * R + o * C + l * z + c * W, s[8] = a * _ + o * P + l * V + c * G, s[12] = a * T + o * N + l * I + c * Z, s[1] = u * b + d * D + f * L + p * q, s[5] = u * R + d * C + f * z + p * W, s[9] = u * _ + d * P + f * V + p * G, s[13] = u * T + d * N + f * I + p * Z, s[2] = v * b + S * D + m * L + h * q, s[6] = v * R + S * C + m * z + h * W, s[10] = v * _ + S * P + m * V + h * G, s[14] = v * T + S * N + m * I + h * Z, s[3] = E * b + U * D + M * L + y * q, s[7] = E * R + U * C + M * z + y * W, s[11] = E * _ + U * P + M * V + y * G, s[15] = E * T + U * N + M * I + y * Z, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[12], a = e[1], o = e[5], l = e[9], c = e[13], u = e[2], d = e[6], f = e[10], p = e[14], v = e[3], S = e[7], m = e[11], h = e[15], E = l * p - c * f, U = o * p - c * d, M = o * f - l * d, y = a * p - c * u, b = a * f - l * u, R = a * d - o * u;
    return t * (S * E - m * U + h * M) - n * (v * E - m * y + h * b) + r * (v * U - S * y + h * R) - s * (v * M - S * b + m * R);
  }
  /**
   * Computes and returns the determinant of the 4x4 matrix, but assumes the
   * matrix is affine, saving some computations.
   *
   * For affine matrices (like an object's world matrix), this value equals the
   * full 4x4 {@link Matrix4#determinant} but is cheaper to compute.
   *
   * Assumes the bottom row is [0, 0, 0, 1].
   *
   * @return {number} The determinant of the matrix.
   */
  determinantAffine() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[1], a = e[5], o = e[9], l = e[2], c = e[6], u = e[10];
    return t * (a * u - o * c) - n * (s * u - o * l) + r * (s * c - a * l);
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  /**
   * Sets the position component for this matrix from the given vector,
   * without affecting the rest of the matrix.
   *
   * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
   * @param {number} y - The y component of the vector.
   * @param {number} z - The z component of the vector.
   * @return {Matrix4} A reference to this matrix.
   */
  setPosition(e, t, n) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
  }
  /**
   * Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], l = e[6], c = e[7], u = e[8], d = e[9], f = e[10], p = e[11], v = e[12], S = e[13], m = e[14], h = e[15], E = t * o - n * a, U = t * l - r * a, M = t * c - s * a, y = n * l - r * o, b = n * c - s * o, R = r * c - s * l, _ = u * S - d * v, T = u * m - f * v, D = u * h - p * v, C = d * m - f * S, P = d * h - p * S, N = f * h - p * m, L = E * N - U * P + M * C + y * D - b * T + R * _;
    if (L === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const z = 1 / L;
    return e[0] = (o * N - l * P + c * C) * z, e[1] = (r * P - n * N - s * C) * z, e[2] = (S * R - m * b + h * y) * z, e[3] = (f * b - d * R - p * y) * z, e[4] = (l * D - a * N - c * T) * z, e[5] = (t * N - r * D + s * T) * z, e[6] = (m * M - v * R - h * U) * z, e[7] = (u * R - f * M + p * U) * z, e[8] = (a * P - o * D + c * _) * z, e[9] = (n * D - t * P - s * _) * z, e[10] = (v * b - S * M + h * E) * z, e[11] = (d * M - u * b - p * E) * z, e[12] = (o * T - a * C - l * _) * z, e[13] = (t * C - n * T + r * _) * z, e[14] = (S * U - v * y - m * E) * z, e[15] = (u * y - d * U + f * E) * z, this;
  }
  /**
   * Scales each of the first three columns of this matrix by the corresponding component of the given vector.
   *
   * @param {Vector3} v - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  scale(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z;
    return t[0] *= n, t[4] *= r, t[8] *= s, t[1] *= n, t[5] *= r, t[9] *= s, t[2] *= n, t[6] *= r, t[10] *= s, t[3] *= n, t[7] *= r, t[11] *= s, this;
  }
  /**
   * Gets the maximum scale value of the three axes.
   *
   * @return {number} The maximum scale.
   */
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, r));
  }
  /**
   * Sets this matrix as a translation transform from the given vector.
   *
   * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @param {number} z - The amount to translate in the z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(
      1,
      0,
      0,
      e.x,
      0,
      1,
      0,
      e.y,
      0,
      0,
      1,
      e.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      e,
      0,
      1,
      0,
      t,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the X axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationX(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Y axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationY(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Z axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationZ(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the given axis by
   * the given angle.
   *
   * @param {Vector3} axis - The normalized rotation axis.
   * @param {number} angle - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationAxis(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = 1 - n, a = e.x, o = e.y, l = e.z, c = s * a, u = s * o;
    return this.set(
      c * a + n,
      c * o - r * l,
      c * l + r * o,
      0,
      c * o + r * l,
      u * o + n,
      u * l - r * a,
      0,
      c * l - r * o,
      u * l + r * a,
      s * l * l + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a scale transformation.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @param {number} z - The amount to scale in the Z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeScale(e, t, n) {
    return this.set(
      e,
      0,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a shear transformation.
   *
   * @param {number} xy - The amount to shear X by Y.
   * @param {number} xz - The amount to shear X by Z.
   * @param {number} yx - The amount to shear Y by X.
   * @param {number} yz - The amount to shear Y by Z.
   * @param {number} zx - The amount to shear Z by X.
   * @param {number} zy - The amount to shear Z by Y.
   * @return {Matrix4} A reference to this matrix.
   */
  makeShear(e, t, n, r, s, a) {
    return this.set(
      1,
      n,
      s,
      0,
      e,
      1,
      a,
      0,
      t,
      r,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix to the transformation composed of the given position,
   * rotation (Quaternion) and scale.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  compose(e, t, n) {
    const r = this.elements, s = t._x, a = t._y, o = t._z, l = t._w, c = s + s, u = a + a, d = o + o, f = s * c, p = s * u, v = s * d, S = a * u, m = a * d, h = o * d, E = l * c, U = l * u, M = l * d, y = n.x, b = n.y, R = n.z;
    return r[0] = (1 - (S + h)) * y, r[1] = (p + M) * y, r[2] = (v - U) * y, r[3] = 0, r[4] = (p - M) * b, r[5] = (1 - (f + h)) * b, r[6] = (m + E) * b, r[7] = 0, r[8] = (v + U) * R, r[9] = (m - E) * R, r[10] = (1 - (f + S)) * R, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  /**
   * Decomposes this matrix into its position, rotation and scale components
   * and provides the result in the given objects.
   *
   * Note: Not all matrices are decomposable in this way. For example, if an
   * object has a non-uniformly scaled parent, then the object's world matrix
   * may not be decomposable, and this method may not be appropriate.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  decompose(e, t, n) {
    const r = this.elements;
    e.x = r[12], e.y = r[13], e.z = r[14];
    const s = this.determinantAffine();
    if (s === 0)
      return n.set(1, 1, 1), t.identity(), this;
    let a = ii.set(r[0], r[1], r[2]).length();
    const o = ii.set(r[4], r[5], r[6]).length(), l = ii.set(r[8], r[9], r[10]).length();
    s < 0 && (a = -a), jt.copy(this);
    const c = 1 / a, u = 1 / o, d = 1 / l;
    return jt.elements[0] *= c, jt.elements[1] *= c, jt.elements[2] *= c, jt.elements[4] *= u, jt.elements[5] *= u, jt.elements[6] *= u, jt.elements[8] *= d, jt.elements[9] *= d, jt.elements[10] *= d, t.setFromRotationMatrix(jt), n.x = a, n.y = o, n.z = l, this;
  }
  /**
  	 * Creates a perspective projection matrix. This is used internally by
  	 * {@link PerspectiveCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makePerspective(e, t, n, r, s, a, o = dn, l = !1) {
    const c = this.elements, u = 2 * s / (t - e), d = 2 * s / (n - r), f = (t + e) / (t - e), p = (n + r) / (n - r);
    let v, S;
    if (l)
      v = s / (a - s), S = a * s / (a - s);
    else if (o === dn)
      v = -(a + s) / (a - s), S = -2 * a * s / (a - s);
    else if (o === zr)
      v = -a / (a - s), S = -a * s / (a - s);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = u, c[4] = 0, c[8] = f, c[12] = 0, c[1] = 0, c[5] = d, c[9] = p, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = v, c[14] = S, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  /**
  	 * Creates a orthographic projection matrix. This is used internally by
  	 * {@link OrthographicCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makeOrthographic(e, t, n, r, s, a, o = dn, l = !1) {
    const c = this.elements, u = 2 / (t - e), d = 2 / (n - r), f = -(t + e) / (t - e), p = -(n + r) / (n - r);
    let v, S;
    if (l)
      v = 1 / (a - s), S = a / (a - s);
    else if (o === dn)
      v = -2 / (a - s), S = -(a + s) / (a - s);
    else if (o === zr)
      v = -1 / (a - s), S = -s / (a - s);
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = u, c[4] = 0, c[8] = 0, c[12] = f, c[1] = 0, c[5] = d, c[9] = 0, c[13] = p, c[2] = 0, c[6] = 0, c[10] = v, c[14] = S, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix4} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 16; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix4} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
  }
};
Wr.prototype.isMatrix4 = !0;
let _t = Wr;
const ii = /* @__PURE__ */ new k(), jt = /* @__PURE__ */ new _t(), ku = /* @__PURE__ */ new k(0, 0, 0), Gu = /* @__PURE__ */ new k(1, 1, 1), Rn = /* @__PURE__ */ new k(), ir = /* @__PURE__ */ new k(), zt = /* @__PURE__ */ new k(), go = /* @__PURE__ */ new _t(), _o = /* @__PURE__ */ new Nn();
class Jn {
  /**
   * Constructs a new euler instance.
   *
   * @param {number} [x=0] - The angle of the x axis in radians.
   * @param {number} [y=0] - The angle of the y axis in radians.
   * @param {number} [z=0] - The angle of the z axis in radians.
   * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
   */
  constructor(e = 0, t = 0, n = 0, r = Jn.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = n, this._order = r;
  }
  /**
   * The angle of the x axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The angle of the y axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The angle of the z axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * A string representing the order that the rotations are applied.
   *
   * @type {string}
   * @default 'XYZ'
   */
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  /**
   * Sets the Euler components.
   *
   * @param {number} x - The angle of the x axis in radians.
   * @param {number} y - The angle of the y axis in radians.
   * @param {number} z - The angle of the z axis in radians.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  set(e, t, n, r = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new Euler instance with copied values from this instance.
   *
   * @return {Euler} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  /**
   * Copies the values of the given Euler instance to this instance.
   *
   * @param {Euler} euler - The Euler instance to copy.
   * @return {Euler} A reference to this Euler instance.
   */
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a pure rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromRotationMatrix(e, t = this._order, n = !0) {
    const r = e.elements, s = r[0], a = r[4], o = r[8], l = r[1], c = r[5], u = r[9], d = r[2], f = r[6], p = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Ze(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-u, p), this._z = Math.atan2(-a, s)) : (this._x = Math.atan2(f, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ze(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-d, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ze(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-d, p), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-Ze(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._x = Math.atan2(f, p), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Ze(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-u, c), this._y = Math.atan2(-d, s)) : (this._x = 0, this._y = Math.atan2(o, p));
        break;
      case "XZY":
        this._z = Math.asin(-Ze(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(o, s)) : (this._x = Math.atan2(-u, p), this._y = 0);
        break;
      default:
        Oe("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a normalized quaternion.
   *
   * @param {Quaternion} q - A normalized Quaternion.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromQuaternion(e, t, n) {
    return go.makeRotationFromQuaternion(e), this.setFromRotationMatrix(go, t, n);
  }
  /**
   * Sets the angles of this Euler instance from the given vector.
   *
   * @param {Vector3} v - The vector.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  /**
   * Resets the euler angle with a new order by creating a quaternion from this
   * euler angle and then setting this euler angle with the quaternion and the
   * new order.
   *
   * Warning: This discards revolution information.
   *
   * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  reorder(e) {
    return _o.setFromEuler(this), this.setFromQuaternion(_o, e);
  }
  /**
   * Returns `true` if this Euler instance is equal with the given one.
   *
   * @param {Euler} euler - The Euler instance to test for equality.
   * @return {boolean} Whether this Euler instance is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  /**
   * Sets this Euler instance's components to values from the given array. The first three
   * entries of the array are assign to the x,y and z components. An optional fourth entry
   * defines the Euler order.
   *
   * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
   * @return {Euler} A reference to this Euler instance.
   */
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this Euler instance to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number,number,number,string>} The Euler components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
Jn.DEFAULT_ORDER = "XYZ";
class Ua {
  /**
   * Constructs a new layers instance, with membership
   * initially set to layer `0`.
   */
  constructor() {
    this.mask = 1;
  }
  /**
   * Sets membership to the given layer, and remove membership all other layers.
   *
   * @param {number} layer - The layer to set.
   */
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  /**
   * Adds membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  /**
   * Adds membership to all layers.
   */
  enableAll() {
    this.mask = -1;
  }
  /**
   * Toggles the membership of the given layer.
   *
   * @param {number} layer - The layer to toggle.
   */
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  /**
   * Removes membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  /**
   * Removes the membership from all layers.
   */
  disableAll() {
    this.mask = 0;
  }
  /**
   * Returns `true` if this and the given layers object have at least one
   * layer in common.
   *
   * @param {Layers} layers - The layers to test.
   * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
   */
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  /**
   * Returns `true` if the given layer is enabled.
   *
   * @param {number} layer - The layer to test.
   * @return {boolean } Whether the given layer is enabled or not.
   */
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let Hu = 0;
const vo = /* @__PURE__ */ new k(), ri = /* @__PURE__ */ new Nn(), gn = /* @__PURE__ */ new _t(), rr = /* @__PURE__ */ new k(), Ii = /* @__PURE__ */ new k(), Vu = /* @__PURE__ */ new k(), Wu = /* @__PURE__ */ new Nn(), xo = /* @__PURE__ */ new k(1, 0, 0), Mo = /* @__PURE__ */ new k(0, 1, 0), So = /* @__PURE__ */ new k(0, 0, 1), yo = { type: "added" }, Xu = { type: "removed" }, si = { type: "childadded", child: null }, os = { type: "childremoved", child: null };
class Vt extends Fn {
  /**
   * Constructs a new 3D object.
   */
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Hu++ }), this.uuid = Pi(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Vt.DEFAULT_UP.clone();
    const e = new k(), t = new Jn(), n = new Nn(), r = new k(1, 1, 1);
    function s() {
      n.setFromEuler(t, !1);
    }
    function a() {
      t.setFromQuaternion(n, void 0, !1);
    }
    t._onChange(s), n._onChange(a), Object.defineProperties(this, {
      /**
       * Represents the object's local position.
       *
       * @name Object3D#position
       * @type {Vector3}
       * @default (0,0,0)
       */
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      /**
       * Represents the object's local rotation as Euler angles, in radians.
       *
       * @name Object3D#rotation
       * @type {Euler}
       * @default (0,0,0)
       */
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      /**
       * Represents the object's local rotation as Quaternions.
       *
       * @name Object3D#quaternion
       * @type {Quaternion}
       */
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      /**
       * Represents the object's local scale.
       *
       * @name Object3D#scale
       * @type {Vector3}
       * @default (1,1,1)
       */
      scale: {
        configurable: !0,
        enumerable: !0,
        value: r
      },
      /**
       * Represents the object's model-view matrix.
       *
       * @name Object3D#modelViewMatrix
       * @type {Matrix4}
       */
      modelViewMatrix: {
        value: new _t()
      },
      /**
       * Represents the object's normal matrix.
       *
       * @name Object3D#normalMatrix
       * @type {Matrix3}
       */
      normalMatrix: {
        value: new ke()
      }
    }), this.matrix = new _t(), this.matrixWorld = new _t(), this.matrixAutoUpdate = Vt.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Ua(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeShadow() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onAfterShadow() {
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onAfterRender() {
  }
  /**
   * Applies the given transformation matrix to the object and updates the object's position,
   * rotation and scale.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   */
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  /**
   * Applies a rotation represented by given the quaternion to the 3D object.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Object3D} A reference to this instance.
   */
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  /**
   * Sets the given rotation represented as an axis/angle couple to the 3D object.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   */
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  /**
   * Sets the given rotation represented as Euler angles to the 3D object.
   *
   * @param {Euler} euler - The Euler angles.
   */
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  /**
   * Sets the given rotation represented as rotation matrix to the 3D object.
   *
   * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
   * a pure rotation matrix (i.e, unscaled).
   */
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  /**
   * Sets the given rotation represented as a Quaternion to the 3D object.
   *
   * @param {Quaternion} q - The Quaternion
   */
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  /**
   * Rotates the 3D object along an axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnAxis(e, t) {
    return ri.setFromAxisAngle(e, t), this.quaternion.multiply(ri), this;
  }
  /**
   * Rotates the 3D object along an axis in world space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnWorldAxis(e, t) {
    return ri.setFromAxisAngle(e, t), this.quaternion.premultiply(ri), this;
  }
  /**
   * Rotates the 3D object around its X axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateX(e) {
    return this.rotateOnAxis(xo, e);
  }
  /**
   * Rotates the 3D object around its Y axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateY(e) {
    return this.rotateOnAxis(Mo, e);
  }
  /**
   * Rotates the 3D object around its Z axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateZ(e) {
    return this.rotateOnAxis(So, e);
  }
  /**
   * Translate the 3D object by a distance along the given axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateOnAxis(e, t) {
    return vo.copy(e).applyQuaternion(this.quaternion), this.position.add(vo.multiplyScalar(t)), this;
  }
  /**
   * Translate the 3D object by a distance along its X-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateX(e) {
    return this.translateOnAxis(xo, e);
  }
  /**
   * Translate the 3D object by a distance along its Y-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateY(e) {
    return this.translateOnAxis(Mo, e);
  }
  /**
   * Translate the 3D object by a distance along its Z-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateZ(e) {
    return this.translateOnAxis(So, e);
  }
  /**
   * Converts the given vector from this 3D object's local space to world space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  /**
   * Converts the given vector from this 3D object's world space to local space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(gn.copy(this.matrixWorld).invert());
  }
  /**
   * Rotates the object to face a point in world space.
   *
   * This method does not support objects having non-uniformly-scaled parent(s).
   *
   * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
   * @param {number} [y] - The y coordinate in world space.
   * @param {number} [z] - The z coordinate in world space.
   */
  lookAt(e, t, n) {
    e.isVector3 ? rr.copy(e) : rr.set(e, t, n);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), Ii.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? gn.lookAt(Ii, rr, this.up) : gn.lookAt(rr, Ii, this.up), this.quaternion.setFromRotationMatrix(gn), r && (gn.extractRotation(r.matrixWorld), ri.setFromRotationMatrix(gn), this.quaternion.premultiply(ri.invert()));
  }
  /**
   * Adds the given 3D object as a child to this 3D object. An arbitrary number of
   * objects may be added. Any current parent on an object passed in here will be
   * removed, since an object can have at most one parent.
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to add.
   * @return {Object3D} A reference to this instance.
   */
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (tt("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(yo), si.child = e, this.dispatchEvent(si), si.child = null) : tt("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  /**
   * Removes the given 3D object as child from this 3D object.
   * An arbitrary number of objects may be removed.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @param {Object3D} object - The 3D object to remove.
   * @return {Object3D} A reference to this instance.
   */
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Xu), os.child = e, this.dispatchEvent(os), os.child = null), this;
  }
  /**
   * Removes this 3D object from its current parent.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  /**
   * Removes all child objects.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  clear() {
    return this.remove(...this.children);
  }
  /**
   * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
   * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to attach.
   * @return {Object3D} A reference to this instance.
   */
  attach(e) {
    return this.updateWorldMatrix(!0, !1), gn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), gn.multiply(e.parent.matrixWorld)), e.applyMatrix4(gn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(yo), si.child = e, this.dispatchEvent(si), si.child = null, this;
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching ID.
   *
   * @param {number} id - The id.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching name.
   *
   * @param {string} name - The name.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, r = this.children.length; n < r; n++) {
      const a = this.children[n].getObjectByProperty(e, t);
      if (a !== void 0)
        return a;
    }
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns all 3D objects with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @param {Array<Object3D>} result - The method stores the result in this array.
   * @return {Array<Object3D>} The found 3D objects.
   */
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    const r = this.children;
    for (let s = 0, a = r.length; s < a; s++)
      r[s].getObjectsByProperty(e, t, n);
    return n;
  }
  /**
   * Returns a vector representing the position of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's position in world space.
   */
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  /**
   * Returns a Quaternion representing the position of the 3D object in world space.
   *
   * @param {Quaternion} target - The target Quaternion the result is stored to.
   * @return {Quaternion} The 3D object's rotation in world space.
   */
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ii, e, Vu), e;
  }
  /**
   * Returns a vector representing the scale of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's scale in world space.
   */
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ii, Wu, e), e;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  /**
   * Abstract method to get intersections between a casted ray and this
   * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
   * implement this method in order to use raycasting.
   *
   * @abstract
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - An array holding the result of the method.
   */
  raycast() {
  }
  /**
   * Abstract method to test whether this 3D object intersects the given frustum.
   * Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
   * implement this method in order to use frustum culling.
   *
   * @abstract
   * @param {Frustum|FrustumArray} frustum - The frustum to test.
   * @return {boolean|undefined} Whether this 3D object intersects the given frustum or not.
   */
  intersectsFrustum() {
  }
  /**
   * Executes the callback on this 3D object and all descendants.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverse(e) {
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverse(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
   * Descendants of invisible 3D objects are not traversed.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverseVisible(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  /**
   * Updates the transformation matrix in local space by computing it from the current
   * position, rotation and scale values.
   */
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, n = e.y, r = e.z, s = this.matrix.elements;
      s[12] += t - s[0] * t - s[4] * n - s[8] * r, s[13] += n - s[1] * t - s[5] * n - s[9] * r, s[14] += r - s[2] * t - s[6] * n - s[10] * r;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  /**
   * Updates the transformation matrix in world space of this 3D objects and its descendants.
   *
   * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
   * local space. The computation of the local and world matrix can be controlled with the
   * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
   * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
   *
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
   */
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].updateMatrixWorld(e);
  }
  /**
   * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
   * update of ancestor and descendant nodes.
   *
   * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
   * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
   */
  updateWorldMatrix(e, t, n = !1) {
    const r = this.parent;
    if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, n = !0), t === !0) {
      const s = this.children;
      for (let a = 0, o = s.length; a < o; a++)
        s[a].updateWorldMatrix(!1, !0, n);
    }
  }
  /**
   * Serializes the 3D object into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized 3D object.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", n = {};
    t && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.7,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, r.name = this.name, r.castShadow = this.castShadow, r.receiveShadow = this.receiveShadow, r.visible = this.visible, r.frustumCulled = this.frustumCulled, r.renderOrder = this.renderOrder, r.static = this.static, r.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((o) => ({
      ...o,
      boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
      boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0
    })), r.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function s(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const l = o.shapes;
        if (Array.isArray(l))
          for (let c = 0, u = l.length; c < u; c++) {
            const d = l[c];
            s(e.shapes, d);
          }
        else
          s(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          o.push(s(e.materials, this.material[l]));
        r.material = o;
      } else
        r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let o = 0; o < this.children.length; o++)
        r.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        r.animations.push(s(e.animations, l));
      }
    }
    if (t) {
      const o = a(e.geometries), l = a(e.materials), c = a(e.textures), u = a(e.images), d = a(e.shapes), f = a(e.skeletons), p = a(e.animations), v = a(e.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), u.length > 0 && (n.images = u), d.length > 0 && (n.shapes = d), f.length > 0 && (n.skeletons = f), p.length > 0 && (n.animations = p), v.length > 0 && (n.nodes = v);
    }
    return n.object = r, n;
    function a(o) {
      const l = [];
      for (const c in o) {
        const u = o[c];
        delete u.metadata, l.push(u);
      }
      return l;
    }
  }
  /**
   * Returns a new 3D object with copied values from this instance.
   *
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
   * @return {Object3D} A clone of this instance.
   */
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  /**
   * Copies the values of the given 3D object to this instance.
   *
   * @param {Object3D} source - The 3D object to copy.
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
   * @return {Object3D} A reference to this instance.
   */
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0)
      for (let n = 0; n < e.children.length; n++) {
        const r = e.children[n];
        this.add(r.clone());
      }
    return this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * Geometries, materials and textures are potentially shared with other
   * 3D objects and must be disposed of separately.
   *
   * @fires Object3D#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
Vt.DEFAULT_UP = /* @__PURE__ */ new k(0, 1, 0);
Vt.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
class sr extends Vt {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Yu = { type: "move" };
class ls {
  /**
   * Constructs a new XR controller.
   */
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  /**
   * Returns a group representing the hand space of the XR controller.
   *
   * @return {Group} A group representing the hand space of the XR controller.
   */
  getHandSpace() {
    return this._hand === null && (this._hand = new sr(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  /**
   * Returns a group representing the target ray space of the XR controller.
   *
   * @return {Group} A group representing the target ray space of the XR controller.
   */
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new sr(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new k(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new k()), this._targetRay;
  }
  /**
   * Returns a group representing the grip space of the XR controller.
   *
   * @return {Group} A group representing the grip space of the XR controller.
   */
  getGripSpace() {
    return this._grip === null && (this._grip = new sr(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new k(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new k(), this._grip.eventsEnabled = !1), this._grip;
  }
  /**
   * Dispatches the given event to the groups representing
   * the different coordinate spaces of the XR controller.
   *
   * @param {Object} event - The event to dispatch.
   * @return {WebXRController} A reference to this instance.
   */
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  /**
   * Connects the controller with the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t)
        for (const n of e.hand.values())
          this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  /**
   * Disconnects the controller from the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  /**
   * Updates the controller with the given input source, XR frame and reference space.
   * This updates the transformations of the groups that represent the different
   * coordinate systems of the controller.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @param {XRFrame} frame - The XR frame.
   * @param {XRReferenceSpace} referenceSpace - The reference space.
   * @return {WebXRController} A reference to this instance.
   */
  update(e, t, n) {
    let r = null, s = null, a = null;
    const o = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        a = !0;
        for (const S of e.hand.values()) {
          const m = t.getJointPose(S, n), h = this._getHandJoint(c, S);
          m !== null && (h.matrix.fromArray(m.transform.matrix), h.matrix.decompose(h.position, h.rotation, h.scale), h.matrixWorldNeedsUpdate = !0, h.jointRadius = m.radius), h.visible = m !== null;
        }
        const u = c.joints["index-finger-tip"], d = c.joints["thumb-tip"], f = u.position.distanceTo(d.position), p = 0.02, v = 5e-3;
        c.inputState.pinching && f > p + v ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !c.inputState.pinching && f <= p - v && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else
        l !== null && e.gripSpace && (s = t.getPose(e.gripSpace, n), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1, l.eventsEnabled && l.dispatchEvent({
          type: "gripUpdated",
          data: e,
          target: this
        })));
      o !== null && (r = t.getPose(e.targetRaySpace, n), r === null && s !== null && (r = s), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Yu)));
    }
    return o !== null && (o.visible = r !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = a !== null), this;
  }
  /**
   * Returns a group representing the hand joint for the given input joint.
   *
   * @private
   * @param {Group} hand - The group representing the hand space.
   * @param {XRJointSpace} inputjoint - The hand joint data.
   * @return {Group} A group representing the hand joint for the given input joint.
   */
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const n = new sr();
      n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}
const Hl = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Cn = { h: 0, s: 0, l: 0 }, ar = { h: 0, s: 0, l: 0 };
function cs(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class nt {
  /**
   * Constructs a new color.
   *
   * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
   * and that method is used throughout the rest of the documentation.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   */
  constructor(e, t, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  /**
   * Sets the colors's components from the given values.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   * @return {Color} A reference to this color.
   */
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(e, t, n);
    return this;
  }
  /**
   * Sets the colors's components to the given scalar value.
   *
   * @param {number} scalar - The scalar value.
   * @return {Color} A reference to this color.
   */
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  /**
   * Sets this color from a hexadecimal value.
   *
   * @param {number} hex - The hexadecimal value.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHex(e, t = qt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Qe.colorSpaceToWorking(this, t), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} r - Red channel value between `0.0` and `1.0`.
   * @param {number} g - Green channel value between `0.0` and `1.0`.
   * @param {number} b - Blue channel value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setRGB(e, t, n, r = Qe.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, Qe.colorSpaceToWorking(this, r), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHSL(e, t, n, r = Qe.workingColorSpace) {
    if (e = Da(e, 1), t = Ze(t, 0, 1), n = Ze(n, 0, 1), t === 0)
      this.r = this.g = this.b = n;
    else {
      const s = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - s;
      this.r = cs(a, s, e + 1 / 3), this.g = cs(a, s, e), this.b = cs(a, s, e - 1 / 3);
    }
    return Qe.colorSpaceToWorking(this, r), this;
  }
  /**
   * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
   * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
   * any [X11 color name](https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart) -
   * all 140 color names are supported).
   *
   * @param {string} style - Color as a CSS-style string.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setStyle(e, t = qt) {
    function n(s) {
      s !== void 0 && parseFloat(s) < 1 && Oe("Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const a = r[1], o = r[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setRGB(
              Math.min(255, parseInt(s[1], 10)) / 255,
              Math.min(255, parseInt(s[2], 10)) / 255,
              Math.min(255, parseInt(s[3], 10)) / 255,
              t
            );
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setRGB(
              Math.min(100, parseInt(s[1], 10)) / 100,
              Math.min(100, parseInt(s[2], 10)) / 100,
              Math.min(100, parseInt(s[3], 10)) / 100,
              t
            );
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setHSL(
              parseFloat(s[1]) / 360,
              parseFloat(s[2]) / 100,
              parseFloat(s[3]) / 100,
              t
            );
          break;
        default:
          Oe("Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = r[1], a = s.length;
      if (a === 3)
        return this.setRGB(
          parseInt(s.charAt(0), 16) / 15,
          parseInt(s.charAt(1), 16) / 15,
          parseInt(s.charAt(2), 16) / 15,
          t
        );
      if (a === 6)
        return this.setHex(parseInt(s, 16), t);
      Oe("Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  /**
   * Sets this color from a color name. Faster than {@link Color#setStyle} if
   * you don't need the other CSS-style formats.
   *
   * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
   * ```js
   * Color.NAMES.aliceblue // returns 0xF0F8FF
   * ```
   *
   * @param {string} style - The color name.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setColorName(e, t = qt) {
    const n = Hl[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : Oe("Color: Unknown color " + e), this;
  }
  /**
   * Returns a new color with copied values from this instance.
   *
   * @return {Color} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  /**
   * Copies the values of the given color to this instance.
   *
   * @param {Color} color - The color to copy.
   * @return {Color} A reference to this color.
   */
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copySRGBToLinear(e) {
    return this.r = bn(e.r), this.g = bn(e.g), this.b = bn(e.b), this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copyLinearToSRGB(e) {
    return this.r = bi(e.r), this.g = bi(e.g), this.b = bi(e.b), this;
  }
  /**
   * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  /**
   * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  /**
   * Returns the hexadecimal value of this color.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {number} The hexadecimal value.
   */
  getHex(e = qt) {
    return Qe.workingToColorSpace(Ct.copy(this), e), Math.round(Ze(Ct.r * 255, 0, 255)) * 65536 + Math.round(Ze(Ct.g * 255, 0, 255)) * 256 + Math.round(Ze(Ct.b * 255, 0, 255));
  }
  /**
   * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The hexadecimal value as a string.
   */
  getHexString(e = qt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  /**
   * Converts the colors RGB values into the HSL format and stores them into the
   * given target object.
   *
   * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {{h:number,s:number,l:number}} The HSL representation of this color.
   */
  getHSL(e, t = Qe.workingColorSpace) {
    Qe.workingToColorSpace(Ct.copy(this), t);
    const n = Ct.r, r = Ct.g, s = Ct.b, a = Math.max(n, r, s), o = Math.min(n, r, s);
    let l, c;
    const u = (o + a) / 2;
    if (o === a)
      l = 0, c = 0;
    else {
      const d = a - o;
      switch (c = u <= 0.5 ? d / (a + o) : d / (2 - a - o), a) {
        case n:
          l = (r - s) / d + (r < s ? 6 : 0);
          break;
        case r:
          l = (s - n) / d + 2;
          break;
        case s:
          l = (n - r) / d + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = u, e;
  }
  /**
   * Returns the RGB values of this color and stores them into the given target object.
   *
   * @param {Color} target - The target color that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} The RGB representation of this color.
   */
  getRGB(e, t = Qe.workingColorSpace) {
    return Qe.workingToColorSpace(Ct.copy(this), t), e.r = Ct.r, e.g = Ct.g, e.b = Ct.b, e;
  }
  /**
   * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The CSS representation of this color.
   */
  getStyle(e = qt) {
    Qe.workingToColorSpace(Ct.copy(this), e);
    const t = Ct.r, n = Ct.g, r = Ct.b;
    return e !== qt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
  }
  /**
   * Adds the given HSL values to this color's values.
   * Internally, this converts the color's RGB values to HSL, adds HSL
   * and then converts the color back to RGB.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @return {Color} A reference to this color.
   */
  offsetHSL(e, t, n) {
    return this.getHSL(Cn), this.setHSL(Cn.h + e, Cn.s + t, Cn.l + n);
  }
  /**
   * Adds the RGB values of the given color to the RGB values of this color.
   *
   * @param {Color} color - The color to add.
   * @return {Color} A reference to this color.
   */
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  /**
   * Adds the RGB values of the given colors and stores the result in this instance.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @return {Color} A reference to this color.
   */
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  /**
   * Adds the given scalar value to the RGB values of this color.
   *
   * @param {number} s - The scalar to add.
   * @return {Color} A reference to this color.
   */
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  /**
   * Subtracts the RGB values of the given color from the RGB values of this color.
   *
   * @param {Color} color - The color to subtract.
   * @return {Color} A reference to this color.
   */
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  /**
   * Multiplies the RGB values of the given color with the RGB values of this color.
   *
   * @param {Color} color - The color to multiply.
   * @return {Color} A reference to this color.
   */
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  /**
   * Multiplies the given scalar value with the RGB values of this color.
   *
   * @param {number} s - The scalar to multiply.
   * @return {Color} A reference to this color.
   */
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  /**
   * Linearly interpolates this color's RGB values toward the RGB values of the
   * given color. The alpha argument can be thought of as the ratio between
   * the two colors, where `0.0` is this color and `1.0` is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  /**
   * Linearly interpolates between the given colors and stores the result in this instance.
   * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
   * is the first and `1.0` is the second color.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  /**
   * Linearly interpolates this color's HSL values toward the HSL values of the
   * given color. It differs from {@link Color#lerp} by not interpolating straight
   * from one color to the other, but instead going through all the hues in between
   * those two colors. The alpha argument can be thought of as the ratio between
   * the two colors, where 0.0 is this color and 1.0 is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpHSL(e, t) {
    this.getHSL(Cn), e.getHSL(ar);
    const n = Vi(Cn.h, ar.h, t), r = Vi(Cn.s, ar.s, t), s = Vi(Cn.l, ar.l, t);
    return this.setHSL(n, r, s), this;
  }
  /**
   * Sets the color's RGB components from the given 3D vector.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Color} A reference to this color.
   */
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  /**
   * Transforms this color with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix.
   * @return {Color} A reference to this color.
   */
  applyMatrix3(e) {
    const t = this.r, n = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * n + s[6] * r, this.g = s[1] * t + s[4] * n + s[7] * r, this.b = s[2] * t + s[5] * n + s[8] * r, this;
  }
  /**
   * Returns `true` if this color is equal with the given one.
   *
   * @param {Color} c - The color to test for equality.
   * @return {boolean} Whether this bounding color is equal with the given one.
   */
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  /**
   * Sets this color's RGB components from the given array.
   *
   * @param {Array<number>} array - An array holding the RGB values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Color} A reference to this color.
   */
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  /**
   * Writes the RGB components of this color to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the color components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The color components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  /**
   * Sets the components of this color from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding color data.
   * @param {number} index - The index into the attribute.
   * @return {Color} A reference to this color.
   */
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the color
   * as a hexadecimal value.
   *
   * @return {number} The hexadecimal value.
   */
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Ct = /* @__PURE__ */ new nt();
nt.NAMES = Hl;
class ga extends Vt {
  /**
   * Constructs a new scene.
   */
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Jn(), this.environmentIntensity = 1, this.environmentRotation = new Jn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const en = /* @__PURE__ */ new k(), _n = /* @__PURE__ */ new k(), us = /* @__PURE__ */ new k(), vn = /* @__PURE__ */ new k(), ai = /* @__PURE__ */ new k(), oi = /* @__PURE__ */ new k(), bo = /* @__PURE__ */ new k(), fs = /* @__PURE__ */ new k(), ds = /* @__PURE__ */ new k(), hs = /* @__PURE__ */ new k(), ps = /* @__PURE__ */ new Ke(), ms = /* @__PURE__ */ new Ke(), gs = /* @__PURE__ */ new Ke();
class $t {
  /**
   * Constructs a new triangle.
   *
   * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
   * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
   * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
   */
  constructor(e = new k(), t = new k(), n = new k()) {
    this.a = e, this.b = t, this.c = n;
  }
  /**
   * Computes the normal vector of a triangle.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  static getNormal(e, t, n, r) {
    r.subVectors(n, t), en.subVectors(e, t), r.cross(en);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  static getBarycoord(e, t, n, r, s) {
    en.subVectors(r, t), _n.subVectors(n, t), us.subVectors(e, t);
    const a = en.dot(en), o = en.dot(_n), l = en.dot(us), c = _n.dot(_n), u = _n.dot(us), d = a * c - o * o;
    if (d === 0)
      return s.set(0, 0, 0), null;
    const f = 1 / d, p = (c * l - o * u) * f, v = (a * u - o * l) * f;
    return s.set(1 - p - v, v, p);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  static containsPoint(e, t, n, r) {
    return this.getBarycoord(e, t, n, r, vn) === null ? !1 : vn.x >= 0 && vn.y >= 0 && vn.x + vn.y <= 1;
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} p1 - The first corner of the triangle.
   * @param {Vector3} p2 - The second corner of the triangle.
   * @param {Vector3} p3 - The third corner of the triangle.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  static getInterpolation(e, t, n, r, s, a, o, l) {
    return this.getBarycoord(e, t, n, r, vn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, vn.x), l.addScaledVector(a, vn.y), l.addScaledVector(o, vn.z), l);
  }
  /**
   * Computes the value barycentrically interpolated for the given attribute and indices.
   *
   * @param {BufferAttribute} attr - The attribute to interpolate.
   * @param {number} i1 - Index of first vertex.
   * @param {number} i2 - Index of second vertex.
   * @param {number} i3 - Index of third vertex.
   * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The interpolated attribute value.
   */
  static getInterpolatedAttribute(e, t, n, r, s, a) {
    return ps.setScalar(0), ms.setScalar(0), gs.setScalar(0), ps.fromBufferAttribute(e, t), ms.fromBufferAttribute(e, n), gs.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(ps, s.x), a.addScaledVector(ms, s.y), a.addScaledVector(gs, s.z), a;
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  static isFrontFacing(e, t, n, r) {
    return en.subVectors(n, t), _n.subVectors(e, t), en.cross(_n).dot(r) < 0;
  }
  /**
   * Sets the triangle's vertices by copying the given values.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  /**
   * Sets the triangle's vertices by copying the given array values.
   *
   * @param {Array<Vector3>} points - An array with 3D points.
   * @param {number} i0 - The array index representing the first corner of the triangle.
   * @param {number} i1 - The array index representing the second corner of the triangle.
   * @param {number} i2 - The array index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromPointsAndIndices(e, t, n, r) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
  }
  /**
   * Sets the triangle's vertices by copying the given attribute values.
   *
   * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
   * @param {number} i0 - The attribute index representing the first corner of the triangle.
   * @param {number} i1 - The attribute index representing the second corner of the triangle.
   * @param {number} i2 - The attribute index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromAttributeAndIndices(e, t, n, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
  }
  /**
   * Returns a new triangle with copied values from this instance.
   *
   * @return {Triangle} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given triangle to this instance.
   *
   * @param {Triangle} triangle - The triangle to copy.
   * @return {Triangle} A reference to this triangle.
   */
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  /**
   * Computes the area of the triangle.
   *
   * @return {number} The triangle's area.
   */
  getArea() {
    return en.subVectors(this.c, this.b), _n.subVectors(this.a, this.b), en.cross(_n).length() * 0.5;
  }
  /**
   * Computes the midpoint of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's midpoint.
   */
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  /**
   * Computes the normal of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  getNormal(e) {
    return $t.getNormal(this.a, this.b, this.c, e);
  }
  /**
   * Computes a plane the triangle lies within.
   *
   * @param {Plane} target - The target vector that is used to store the method's result.
   * @return {Plane} The plane the triangle lies within.
   */
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  getBarycoord(e, t) {
    return $t.getBarycoord(e, this.a, this.b, this.c, t);
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  getInterpolation(e, t, n, r, s) {
    return $t.getInterpolation(e, this.a, this.b, this.c, t, n, r, s);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  containsPoint(e) {
    return $t.containsPoint(e, this.a, this.b, this.c);
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  isFrontFacing(e) {
    return $t.isFrontFacing(this.a, this.b, this.c, e);
  }
  /**
   * Returns `true` if this triangle intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this triangle intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  /**
   * Returns the closest point on the triangle to the given point.
   *
   * @param {Vector3} p - The point to compute the closest point for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on the triangle.
   */
  closestPointToPoint(e, t) {
    const n = this.a, r = this.b, s = this.c;
    let a, o;
    ai.subVectors(r, n), oi.subVectors(s, n), fs.subVectors(e, n);
    const l = ai.dot(fs), c = oi.dot(fs);
    if (l <= 0 && c <= 0)
      return t.copy(n);
    ds.subVectors(e, r);
    const u = ai.dot(ds), d = oi.dot(ds);
    if (u >= 0 && d <= u)
      return t.copy(r);
    const f = l * d - u * c;
    if (f <= 0 && l >= 0 && u <= 0)
      return a = l / (l - u), t.copy(n).addScaledVector(ai, a);
    hs.subVectors(e, s);
    const p = ai.dot(hs), v = oi.dot(hs);
    if (v >= 0 && p <= v)
      return t.copy(s);
    const S = p * c - l * v;
    if (S <= 0 && c >= 0 && v <= 0)
      return o = c / (c - v), t.copy(n).addScaledVector(oi, o);
    const m = u * v - p * d;
    if (m <= 0 && d - u >= 0 && p - v >= 0)
      return bo.subVectors(s, r), o = (d - u) / (d - u + (p - v)), t.copy(r).addScaledVector(bo, o);
    const h = 1 / (m + S + f);
    return a = S * h, o = f * h, t.copy(n).addScaledVector(ai, a).addScaledVector(oi, o);
  }
  /**
   * Returns `true` if this triangle is equal with the given one.
   *
   * @param {Triangle} triangle - The triangle to test for equality.
   * @return {boolean} Whether this triangle is equal with the given one.
   */
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class Ji {
  /**
   * Constructs a new bounding box.
   *
   * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
   * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
   */
  constructor(e = new k(1 / 0, 1 / 0, 1 / 0), t = new k(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  /**
   * Sets the lower and upper boundaries of this box.
   * Please note that this method only copies the values from the given objects.
   *
   * @param {Vector3} min - The lower boundary of the box.
   * @param {Vector3} max - The upper boundary of the box.
   * @return {Box3} A reference to this bounding box.
   */
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<number>} array - An array holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3)
      this.expandByPoint(tn.fromArray(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++)
      this.expandByPoint(tn.fromBufferAttribute(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
   * @return {Box3} A reference to this bounding box.
   */
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  /**
   * Centers this box on the given center vector and sets this box's width, height and
   * depth to the given size values.
   *
   * @param {Vector3} center - The center of the box.
   * @param {Vector3} size - The x, y and z dimensions of the box.
   * @return {Box3} A reference to this bounding box.
   */
  setFromCenterAndSize(e, t) {
    const n = tn.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  /**
   * Computes the world-axis-aligned bounding box for the given 3D object
   * (including its children), accounting for the object's, and children's,
   * world transforms. The function may result in a larger box than strictly necessary.
   *
   * Note: To compute the correct bounding box, make sure the given 3D object
   * has an up-to-date world matrix that reflects the current transformation of its
   * ancestor nodes. Call `object.updateWorldMatrix( true, false )` beforehand if
   * you're unsure.
   *
   * @param {Object3D} object - The 3D object to compute the bounding box for.
   * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
   * world-axis-aligned bounding box at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  /**
   * Returns a new box with copied values from this instance.
   *
   * @return {Box3} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given box to this instance.
   *
   * @param {Box3} box - The box to copy.
   * @return {Box3} A reference to this bounding box.
   */
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  /**
   * Makes this box empty which means in encloses a zero space in 3D.
   *
   * @return {Box3} A reference to this bounding box.
   */
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  /**
   * Returns true if this box includes zero points within its bounds.
   * Note that a box with equal lower and upper bounds still includes one
   * point, the one both bounds share.
   *
   * @return {boolean} Whether this box is empty or not.
   */
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  /**
   * Returns the center point of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The center point.
   */
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  /**
   * Returns the dimensions of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The size.
   */
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  /**
   * Expands the boundaries of this box to include the given point.
   *
   * @param {Vector3} point - The point that should be included by the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  /**
   * Expands this box equilaterally by the given vector. The width of this
   * box will be expanded by the x component of the vector in both
   * directions. The height of this box will be expanded by the y component of
   * the vector in both directions. The depth of this box will be
   * expanded by the z component of the vector in both directions.
   *
   * @param {Vector3} vector - The vector that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  /**
   * Expands each dimension of the box by the given scalar. If negative, the
   * dimensions of the box will be contracted.
   *
   * @param {number} scalar - The scalar value that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  /**
   * Expands the boundaries of this box to include the given 3D object and
   * its children, accounting for the object's, and children's, world
   * transforms. The function may result in a larger box than strictly
   * necessary (unless the precise parameter is set to true).
   *
   * @param {Object3D} object - The 3D object that should expand the bounding box.
   * @param {boolean} precise - If set to `true`, the method expands the bounding box
   * as little as necessary at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const n = e.geometry;
    if (n !== void 0) {
      const s = n.getAttribute("position");
      if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0)
        for (let a = 0, o = s.count; a < o; a++)
          e.isMesh === !0 ? e.getVertexPosition(a, tn) : tn.fromBufferAttribute(s, a), tn.applyMatrix4(e.matrixWorld), this.expandByPoint(tn);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), or.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), or.copy(n.boundingBox)), or.applyMatrix4(e.matrixWorld), this.union(or);
    }
    const r = e.children;
    for (let s = 0, a = r.length; s < a; s++)
      this.expandByObject(r[s], t);
    return this;
  }
  /**
   * Returns `true` if the given point lies within or on the boundaries of this box.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the bounding box contains the given point or not.
   */
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  /**
   * Returns `true` if this bounding box includes the entirety of the given bounding box.
   * If this box and the given one are identical, this function also returns `true`.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box contains the given bounding box or not.
   */
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  /**
   * Returns a point as a proportion of this box's width, height and depth.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A point as a proportion of this box's width, height and depth.
   */
  getParameter(e, t) {
    return t.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  /**
   * Returns `true` if the given bounding box intersects with this bounding box.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with this bounding box.
   */
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  /**
   * Returns `true` if the given bounding sphere intersects with this bounding box.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
   */
  intersectsSphere(e) {
    return this.clampPoint(e.center, tn), tn.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  /**
   * Returns `true` if the given plane intersects with this bounding box.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether the given plane intersects with this bounding box.
   */
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  /**
   * Returns `true` if the given triangle intersects with this bounding box.
   *
   * @param {Triangle} triangle - The triangle to test.
   * @return {boolean} Whether the given triangle intersects with this bounding box.
   */
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Ui), lr.subVectors(this.max, Ui), li.subVectors(e.a, Ui), ci.subVectors(e.b, Ui), ui.subVectors(e.c, Ui), Pn.subVectors(ci, li), Ln.subVectors(ui, ci), Bn.subVectors(li, ui);
    let t = [
      0,
      -Pn.z,
      Pn.y,
      0,
      -Ln.z,
      Ln.y,
      0,
      -Bn.z,
      Bn.y,
      Pn.z,
      0,
      -Pn.x,
      Ln.z,
      0,
      -Ln.x,
      Bn.z,
      0,
      -Bn.x,
      -Pn.y,
      Pn.x,
      0,
      -Ln.y,
      Ln.x,
      0,
      -Bn.y,
      Bn.x,
      0
    ];
    return !_s(t, li, ci, ui, lr) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !_s(t, li, ci, ui, lr)) ? !1 : (cr.crossVectors(Pn, Ln), t = [cr.x, cr.y, cr.z], _s(t, li, ci, ui, lr));
  }
  /**
   * Clamps the given point within the bounds of this box.
   *
   * @param {Vector3} point - The point to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  /**
   * Returns the euclidean distance from any edge of this box to the specified point. If
   * the given point lies inside of this box, the distance will be `0`.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The euclidean distance.
   */
  distanceToPoint(e) {
    return this.clampPoint(e, tn).distanceTo(e);
  }
  /**
   * Returns a bounding sphere that encloses this bounding box.
   *
   * @param {Sphere} target - The target sphere that is used to store the method's result.
   * @return {Sphere} The bounding sphere that encloses this bounding box.
   */
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(tn).length() * 0.5), e;
  }
  /**
   * Computes the intersection of this bounding box and the given one, setting the upper
   * bound of this box to the lesser of the two boxes' upper bounds and the
   * lower bound of this box to the greater of the two boxes' lower bounds. If
   * there's no overlap, makes this box empty.
   *
   * @param {Box3} box - The bounding box to intersect with.
   * @return {Box3} A reference to this bounding box.
   */
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  /**
   * Computes the union of this box and another and the given one, setting the upper
   * bound of this box to the greater of the two boxes' upper bounds and the
   * lower bound of this box to the lesser of the two boxes' lower bounds.
   *
   * @param {Box3} box - The bounding box that will be unioned with this instance.
   * @return {Box3} A reference to this bounding box.
   */
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  /**
   * Transforms this bounding box by the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Box3} A reference to this bounding box.
   */
  applyMatrix4(e) {
    return this.isEmpty() ? this : (xn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), xn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), xn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), xn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), xn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), xn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), xn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), xn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(xn), this);
  }
  /**
   * Adds the given offset to both the upper and lower bounds of this bounding box,
   * effectively moving it in 3D space.
   *
   * @param {Vector3} offset - The offset that should be used to translate the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  /**
   * Returns `true` if this bounding box is equal with the given one.
   *
   * @param {Box3} box - The box to test for equality.
   * @return {boolean} Whether this bounding box is equal with the given one.
   */
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      min: this.min.toArray(),
      max: this.max.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @param {Object} json - The serialized json to set the box from.
   * @return {Box3} A reference to this bounding box.
   */
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const xn = [
  /* @__PURE__ */ new k(),
  /* @__PURE__ */ new k(),
  /* @__PURE__ */ new k(),
  /* @__PURE__ */ new k(),
  /* @__PURE__ */ new k(),
  /* @__PURE__ */ new k(),
  /* @__PURE__ */ new k(),
  /* @__PURE__ */ new k()
], tn = /* @__PURE__ */ new k(), or = /* @__PURE__ */ new Ji(), li = /* @__PURE__ */ new k(), ci = /* @__PURE__ */ new k(), ui = /* @__PURE__ */ new k(), Pn = /* @__PURE__ */ new k(), Ln = /* @__PURE__ */ new k(), Bn = /* @__PURE__ */ new k(), Ui = /* @__PURE__ */ new k(), lr = /* @__PURE__ */ new k(), cr = /* @__PURE__ */ new k(), zn = /* @__PURE__ */ new k();
function _s(i, e, t, n, r) {
  for (let s = 0, a = i.length - 3; s <= a; s += 3) {
    zn.fromArray(i, s);
    const o = r.x * Math.abs(zn.x) + r.y * Math.abs(zn.y) + r.z * Math.abs(zn.z), l = e.dot(zn), c = t.dot(zn), u = n.dot(zn);
    if (Math.max(-Math.max(l, c, u), Math.min(l, c, u)) > o)
      return !1;
  }
  return !0;
}
const xt = /* @__PURE__ */ new k(), ur = /* @__PURE__ */ new De();
let qu = 0;
class It extends Fn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n = !1) {
    if (super(), Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: qu++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = hu, this.updateRanges = [], this.gpuType = sn, this.version = 0;
  }
  /**
   * A callback function that is executed after the renderer has transferred the attribute
   * array data to the GPU.
   */
  onUploadCallback() {
  }
  /**
   * Flag to indicate that this attribute has changed and should be re-sent to
   * the GPU. Set this to `true` when you modify the value of the array.
   *
   * @type {number}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Sets the usage of this buffer attribute.
   *
   * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
   * @return {BufferAttribute} A reference to this buffer attribute.
   */
  setUsage(e) {
    return this.usage = e, this;
  }
  /**
   * Adds a range of data in the data array to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Copies the values of the given buffer attribute to this instance.
   *
   * @param {BufferAttribute} source - The buffer attribute to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  /**
   * Copies a vector from the given buffer attribute to this one. The start
   * and destination position in the attribute buffers are represented by the
   * given indices.
   *
   * @param {number} index1 - The destination index into this buffer attribute.
   * @param {BufferAttribute} attribute - The buffer attribute to copy from.
   * @param {number} index2 - The source index into the given buffer attribute.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++)
      this.array[e + r] = t.array[n + r];
    return this;
  }
  /**
   * Copies the given array data into this buffer attribute.
   *
   * @param {(TypedArray|Array)} array - The array to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyArray(e) {
    return this.array.set(e), this;
  }
  /**
   * Applies the given 3x3 matrix to the given attribute. Works with
   * item size `2` and `3`.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, n = this.count; t < n; t++)
        ur.fromBufferAttribute(this, t), ur.applyMatrix3(e), this.setXY(t, ur.x, ur.y);
    else if (this.itemSize === 3)
      for (let t = 0, n = this.count; t < n; t++)
        xt.fromBufferAttribute(this, t), xt.applyMatrix3(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++)
      xt.fromBufferAttribute(this, t), xt.applyMatrix4(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  /**
   * Applies the given 3x3 normal matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix3} m - The normal matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++)
      xt.fromBufferAttribute(this, t), xt.applyNormalMatrix(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3` and with direction vectors.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++)
      xt.fromBufferAttribute(this, t), xt.transformDirection(e), this.setXYZ(t, xt.x, xt.y, xt.z);
    return this;
  }
  /**
   * Sets the given array data in the buffer attribute.
   *
   * @param {(TypedArray|Array)} value - The array data to set.
   * @param {number} [offset=0] - The offset in this buffer attribute's array.
   * @return {BufferAttribute} A reference to this instance.
   */
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  /**
   * Returns the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @return {number} The returned value.
   */
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = _i(n, this.array)), n;
  }
  /**
   * Sets the given value to the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @param {number} value - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setComponent(e, t, n) {
    return this.normalized && (n = Lt(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  /**
   * Returns the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The x component.
   */
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = _i(t, this.array)), t;
  }
  /**
   * Sets the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setX(e, t) {
    return this.normalized && (t = Lt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  /**
   * Returns the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The y component.
   */
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = _i(t, this.array)), t;
  }
  /**
   * Sets the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} y - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setY(e, t) {
    return this.normalized && (t = Lt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  /**
   * Returns the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The z component.
   */
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = _i(t, this.array)), t;
  }
  /**
   * Sets the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} z - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setZ(e, t) {
    return this.normalized && (t = Lt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  /**
   * Returns the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The w component.
   */
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = _i(t, this.array)), t;
  }
  /**
   * Sets the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} w - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setW(e, t) {
    return this.normalized && (t = Lt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  /**
   * Sets the x and y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = Lt(t, this.array), n = Lt(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  /**
   * Sets the x, y and z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZ(e, t, n, r) {
    return e *= this.itemSize, this.normalized && (t = Lt(t, this.array), n = Lt(n, this.array), r = Lt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
  }
  /**
   * Sets the x, y, z and w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @param {number} w - The value for the w component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZW(e, t, n, r, s) {
    return e *= this.itemSize, this.normalized && (t = Lt(t, this.array), n = Lt(n, this.array), r = Lt(r, this.array), s = Lt(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = s, this;
  }
  /**
   * Sets the given callback function that is executed after the Renderer has transferred
   * the attribute array data to the GPU. Can be used to perform clean-up operations after
   * the upload when attribute data are not needed anymore on the CPU side.
   *
   * @param {Function} callback - The `onUpload()` callback.
   * @return {BufferAttribute} A reference to this instance.
   */
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  /**
   * Returns a new buffer attribute with copied values from this instance.
   *
   * @return {BufferAttribute} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  /**
   * Serializes the buffer attribute into JSON.
   *
   * @return {Object} A JSON object representing the serialized buffer attribute.
   */
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
  }
  /**
   * Disposes of the buffer attribute. Available only in {@link WebGPURenderer}.
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Vl extends It {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
}
class Wl extends It {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
}
class pt extends It {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}
const Ku = /* @__PURE__ */ new Ji(), Ni = /* @__PURE__ */ new k(), vs = /* @__PURE__ */ new k();
class Na {
  /**
   * Constructs a new sphere.
   *
   * @param {Vector3} [center=(0,0,0)] - The center of the sphere
   * @param {number} [radius=-1] - The radius of the sphere.
   */
  constructor(e = new k(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  /**
   * Sets the sphere's components by copying the given values.
   *
   * @param {Vector3} center - The center.
   * @param {number} radius - The radius.
   * @return {Sphere} A reference to this sphere.
   */
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  /**
   * Computes the minimum bounding sphere for list of points.
   * If the optional center point is given, it is used as the sphere's
   * center. Otherwise, the center of the axis-aligned bounding box
   * encompassing the points is calculated.
   *
   * @param {Array<Vector3>} points - A list of points in 3D space.
   * @param {Vector3} [optionalCenter] - The center of the sphere.
   * @return {Sphere} A reference to this sphere.
   */
  setFromPoints(e, t) {
    const n = this.center;
    t !== void 0 ? n.copy(t) : Ku.setFromPoints(e).getCenter(n);
    let r = 0;
    for (let s = 0, a = e.length; s < a; s++)
      r = Math.max(r, n.distanceToSquared(e[s]));
    return this.radius = Math.sqrt(r), this;
  }
  /**
   * Copies the values of the given sphere to this instance.
   *
   * @param {Sphere} sphere - The sphere to copy.
   * @return {Sphere} A reference to this sphere.
   */
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  /**
   * Returns `true` if the sphere is empty (the radius set to a negative number).
   *
   * Spheres with a radius of `0` contain only their center point and are not
   * considered to be empty.
   *
   * @return {boolean} Whether this sphere is empty or not.
   */
  isEmpty() {
    return this.radius < 0;
  }
  /**
   * Makes this sphere empty which means in encloses a zero space in 3D.
   *
   * @return {Sphere} A reference to this sphere.
   */
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  /**
   * Returns `true` if this sphere contains the given point inclusive of
   * the surface of the sphere.
   *
   * @param {Vector3} point - The point to check.
   * @return {boolean} Whether this sphere contains the given point or not.
   */
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  /**
   * Returns the closest distance from the boundary of the sphere to the
   * given point. If the sphere contains the point, the distance will
   * be negative.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The distance to the point.
   */
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  /**
   * Returns `true` if this sphere intersects with the given one.
   *
   * @param {Sphere} sphere - The sphere to test.
   * @return {boolean} Whether this sphere intersects with the given one or not.
   */
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  /**
   * Returns `true` if this sphere intersects with the given box.
   *
   * @param {Box3} box - The box to test.
   * @return {boolean} Whether this sphere intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  /**
   * Returns `true` if this sphere intersects with the given plane.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether this sphere intersects with the given plane or not.
   */
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  /**
   * Clamps a point within the sphere. If the point is outside the sphere, it
   * will clamp it to the closest point on the edge of the sphere. Points
   * already inside the sphere will not be affected.
   *
   * @param {Vector3} point - The plane to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    const n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  /**
   * Returns a bounding box that encloses this sphere.
   *
   * @param {Box3} target - The target box that is used to store the method's result.
   * @return {Box3} The bounding box that encloses this sphere.
   */
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  /**
   * Transforms this sphere with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Sphere} A reference to this sphere.
   */
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  /**
   * Translates the sphere's center by the given offset.
   *
   * @param {Vector3} offset - The offset.
   * @return {Sphere} A reference to this sphere.
   */
  translate(e) {
    return this.center.add(e), this;
  }
  /**
   * Expands the boundaries of this sphere to include the given point.
   *
   * @param {Vector3} point - The point to include.
   * @return {Sphere} A reference to this sphere.
   */
  expandByPoint(e) {
    if (this.isEmpty())
      return this.center.copy(e), this.radius = 0, this;
    Ni.subVectors(e, this.center);
    const t = Ni.lengthSq();
    if (t > this.radius * this.radius) {
      const n = Math.sqrt(t), r = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ni, r / n), this.radius += r;
    }
    return this;
  }
  /**
   * Expands this sphere to enclose both the original sphere and the given sphere.
   *
   * @param {Sphere} sphere - The sphere to include.
   * @return {Sphere} A reference to this sphere.
   */
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (vs.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Ni.copy(e.center).add(vs)), this.expandByPoint(Ni.copy(e.center).sub(vs))), this);
  }
  /**
   * Returns `true` if this sphere is equal with the given one.
   *
   * @param {Sphere} sphere - The sphere to test for equality.
   * @return {boolean} Whether this bounding sphere is equal with the given one.
   */
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  /**
   * Returns a new sphere with copied values from this instance.
   *
   * @return {Sphere} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      radius: this.radius,
      center: this.center.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @param {Object} json - The serialized json to set the sphere from.
   * @return {Sphere} A reference to this bounding sphere.
   */
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
let Zu = 0;
const Xt = /* @__PURE__ */ new _t(), xs = /* @__PURE__ */ new Vt(), fi = /* @__PURE__ */ new k(), kt = /* @__PURE__ */ new Ji(), Fi = /* @__PURE__ */ new Ji(), bt = /* @__PURE__ */ new k();
class At extends Fn {
  /**
   * Constructs a new geometry.
   */
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Zu++ }), this.uuid = Pi(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = !1;
  }
  /**
   * Returns the index of this geometry.
   *
   * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
   */
  getIndex() {
    return this.index;
  }
  /**
   * Sets the given index to this geometry.
   *
   * @param {Array<number>|BufferAttribute} index - The index to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (pu(e) ? Wl : Vl)(e, 1) : this.index = e, this;
  }
  /**
   * Sets the given indirect attribute to this geometry.
   *
   * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
   * @param {number|Array<number>} [indirectOffset=0] - The offset, in bytes, into the indirect drawing buffer where the value data begins. If an array is provided, multiple indirect draw calls will be made for each offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  /**
   * Returns the indirect attribute of this geometry.
   *
   * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
   */
  getIndirect() {
    return this.indirect;
  }
  /**
   * Returns the buffer attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
   * Returns `undefined` if not attribute has been found.
   */
  getAttribute(e) {
    return this.attributes[e];
  }
  /**
   * Sets the given attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  /**
   * Deletes the attribute for the given name.
   *
   * @param {string} name - The attribute name to delete.
   * @return {BufferGeometry} A reference to this instance.
   */
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  /**
   * Returns `true` if this geometry has an attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {boolean} Whether this geometry has an attribute for the given name or not.
   */
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  /**
   * Adds a group to this geometry.
   *
   * @param {number} start - The first element in this draw call. That is the first
   * vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - Specifies how many vertices (or indices) are part of this group.
   * @param {number} [materialIndex=0] - The material array index to use.
   */
  addGroup(e, t, n = 0) {
    this.groups.push({
      start: e,
      count: t,
      materialIndex: n
    });
  }
  /**
   * Clears all groups.
   */
  clearGroups() {
    this.groups = [];
  }
  /**
   * Sets the draw range for this geometry.
   *
   * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
   * For indexed BufferGeometry, `count` is the number of indices to render.
   */
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  /**
   * Applies the given 4x4 transformation matrix to the geometry.
   *
   * @param {Matrix4} matrix - The matrix to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const s = new ke().getNormalMatrix(e);
      n.applyNormalMatrix(s), n.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  /**
   * Applies the rotation represented by the Quaternion to the geometry.
   *
   * @param {Quaternion} q - The Quaternion to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyQuaternion(e) {
    return Xt.makeRotationFromQuaternion(e), this.applyMatrix4(Xt), this;
  }
  /**
   * Rotates the geometry about the X axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateX(e) {
    return Xt.makeRotationX(e), this.applyMatrix4(Xt), this;
  }
  /**
   * Rotates the geometry about the Y axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateY(e) {
    return Xt.makeRotationY(e), this.applyMatrix4(Xt), this;
  }
  /**
   * Rotates the geometry about the Z axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateZ(e) {
    return Xt.makeRotationZ(e), this.applyMatrix4(Xt), this;
  }
  /**
   * Translates the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#position} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x offset.
   * @param {number} y - The y offset.
   * @param {number} z - The z offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  translate(e, t, n) {
    return Xt.makeTranslation(e, t, n), this.applyMatrix4(Xt), this;
  }
  /**
   * Scales the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#scale} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x scale.
   * @param {number} y - The y scale.
   * @param {number} z - The z scale.
   * @return {BufferGeometry} A reference to this instance.
   */
  scale(e, t, n) {
    return Xt.makeScale(e, t, n), this.applyMatrix4(Xt), this;
  }
  /**
   * Rotates the geometry to face a point in 3D space. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
   * real-time mesh rotation.
   *
   * @param {Vector3} vector - The target point.
   * @return {BufferGeometry} A reference to this instance.
   */
  lookAt(e) {
    return xs.lookAt(e), xs.updateMatrix(), this.applyMatrix4(xs.matrix), this;
  }
  /**
   * Center the geometry based on its bounding box.
   *
   * @return {BufferGeometry} A reference to this instance.
   */
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(fi).negate(), this.translate(fi.x, fi.y, fi.z), this;
  }
  /**
   * Defines a geometry by creating a `position` attribute based on the given array of points. The array
   * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
   * set to `0`.
   *
   * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
   * data from the array. The length of the array must match the vertex count.
   *
   * @param {Array<Vector2>|Array<Vector3>} points - The points.
   * @return {BufferGeometry} A reference to this instance.
   */
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const n = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const a = e[r];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new pt(n, 3));
    } else {
      const n = Math.min(e.length, t.count);
      for (let r = 0; r < n; r++) {
        const s = e[r];
        t.setXYZ(r, s.x, s.y, s.z || 0);
      }
      e.length > t.count && Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  /**
   * Computes the bounding box of the geometry, and updates the `boundingBox` member.
   * The bounding box is not computed by the engine; it must be computed by your app.
   * You may need to recompute the bounding box if the geometry vertices are modified.
   */
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ji());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new k(-1 / 0, -1 / 0, -1 / 0),
        new k(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let n = 0, r = t.length; n < r; n++) {
          const s = t[n];
          kt.setFromBufferAttribute(s), this.morphTargetsRelative ? (bt.addVectors(this.boundingBox.min, kt.min), this.boundingBox.expandByPoint(bt), bt.addVectors(this.boundingBox.max, kt.max), this.boundingBox.expandByPoint(bt)) : (this.boundingBox.expandByPoint(kt.min), this.boundingBox.expandByPoint(kt.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  /**
   * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if the geometry vertices are modified.
   */
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Na());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new k(), 1 / 0);
      return;
    }
    if (e) {
      const n = this.boundingSphere.center;
      if (kt.setFromBufferAttribute(e), t)
        for (let s = 0, a = t.length; s < a; s++) {
          const o = t[s];
          Fi.setFromBufferAttribute(o), this.morphTargetsRelative ? (bt.addVectors(kt.min, Fi.min), kt.expandByPoint(bt), bt.addVectors(kt.max, Fi.max), kt.expandByPoint(bt)) : (kt.expandByPoint(Fi.min), kt.expandByPoint(Fi.max));
        }
      kt.getCenter(n);
      let r = 0;
      for (let s = 0, a = e.count; s < a; s++)
        bt.fromBufferAttribute(e, s), r = Math.max(r, n.distanceToSquared(bt));
      if (t)
        for (let s = 0, a = t.length; s < a; s++) {
          const o = t[s], l = this.morphTargetsRelative;
          for (let c = 0, u = o.count; c < u; c++)
            bt.fromBufferAttribute(o, c), l && (fi.fromBufferAttribute(e, c), bt.add(fi)), r = Math.max(r, n.distanceToSquared(bt));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  /**
   * Calculates and adds a tangent attribute to this geometry.
   *
   * The computation is only supported for indexed geometries and if position, normal, and uv attributes
   * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
   * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
   */
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.position, r = t.normal, s = t.uv;
    let a = this.getAttribute("tangent");
    (a === void 0 || a.count !== n.count) && (a = new It(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", a));
    const o = [], l = [];
    for (let _ = 0; _ < n.count; _++)
      o[_] = new k(), l[_] = new k();
    const c = new k(), u = new k(), d = new k(), f = new De(), p = new De(), v = new De(), S = new k(), m = new k();
    function h(_, T, D) {
      c.fromBufferAttribute(n, _), u.fromBufferAttribute(n, T), d.fromBufferAttribute(n, D), f.fromBufferAttribute(s, _), p.fromBufferAttribute(s, T), v.fromBufferAttribute(s, D), u.sub(c), d.sub(c), p.sub(f), v.sub(f);
      const C = 1 / (p.x * v.y - v.x * p.y);
      isFinite(C) && (S.copy(u).multiplyScalar(v.y).addScaledVector(d, -p.y).multiplyScalar(C), m.copy(d).multiplyScalar(p.x).addScaledVector(u, -v.x).multiplyScalar(C), o[_].add(S), o[T].add(S), o[D].add(S), l[_].add(m), l[T].add(m), l[D].add(m));
    }
    let E = this.groups;
    E.length === 0 && (E = [{
      start: 0,
      count: e.count
    }]);
    for (let _ = 0, T = E.length; _ < T; ++_) {
      const D = E[_], C = D.start, P = D.count;
      for (let N = C, L = C + P; N < L; N += 3)
        h(
          e.getX(N + 0),
          e.getX(N + 1),
          e.getX(N + 2)
        );
    }
    const U = new k(), M = new k(), y = new k(), b = new k();
    function R(_) {
      y.fromBufferAttribute(r, _), b.copy(y);
      const T = o[_];
      U.copy(T), U.sub(y.multiplyScalar(y.dot(T))).normalize(), M.crossVectors(b, T);
      const C = M.dot(l[_]) < 0 ? -1 : 1;
      a.setXYZW(_, U.x, U.y, U.z, C);
    }
    for (let _ = 0, T = E.length; _ < T; ++_) {
      const D = E[_], C = D.start, P = D.count;
      for (let N = C, L = C + P; N < L; N += 3)
        R(e.getX(N + 0)), R(e.getX(N + 1)), R(e.getX(N + 2));
    }
    this._transformed = !0;
  }
  /**
   * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
   * each vertex normal to be the average of the face normals of the faces that share that vertex.
   * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
   * to be the same as the face normal.
   */
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0 || n.count !== t.count)
        n = new It(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, p = n.count; f < p; f++)
          n.setXYZ(f, 0, 0, 0);
      const r = new k(), s = new k(), a = new k(), o = new k(), l = new k(), c = new k(), u = new k(), d = new k();
      if (e)
        for (let f = 0, p = e.count; f < p; f += 3) {
          const v = e.getX(f + 0), S = e.getX(f + 1), m = e.getX(f + 2);
          r.fromBufferAttribute(t, v), s.fromBufferAttribute(t, S), a.fromBufferAttribute(t, m), u.subVectors(a, s), d.subVectors(r, s), u.cross(d), o.fromBufferAttribute(n, v), l.fromBufferAttribute(n, S), c.fromBufferAttribute(n, m), o.add(u), l.add(u), c.add(u), n.setXYZ(v, o.x, o.y, o.z), n.setXYZ(S, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let f = 0, p = t.count; f < p; f += 3)
          r.fromBufferAttribute(t, f + 0), s.fromBufferAttribute(t, f + 1), a.fromBufferAttribute(t, f + 2), u.subVectors(a, s), d.subVectors(r, s), u.cross(d), n.setXYZ(f + 0, u.x, u.y, u.z), n.setXYZ(f + 1, u.x, u.y, u.z), n.setXYZ(f + 2, u.x, u.y, u.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  /**
   * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
   * correct lighting on the geometry surfaces.
   */
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++)
      bt.fromBufferAttribute(e, t), bt.normalize(), e.setXYZ(t, bt.x, bt.y, bt.z);
  }
  /**
   * Return a new non-index version of this indexed geometry. If the geometry
   * is already non-indexed, the method is a NOOP.
   *
   * @return {BufferGeometry} The non-indexed version of this indexed geometry.
   */
  toNonIndexed() {
    function e(o, l) {
      const c = o.array, u = o.itemSize, d = o.normalized, f = new c.constructor(l.length * u);
      let p = 0, v = 0;
      for (let S = 0, m = l.length; S < m; S++) {
        o.isInterleavedBufferAttribute ? p = l[S] * o.data.stride + o.offset : p = l[S] * u;
        for (let h = 0; h < u; h++)
          f[v++] = c[p++];
      }
      return new It(f, u, d);
    }
    if (this.index === null)
      return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new At(), n = this.index.array, r = this.attributes;
    for (const o in r) {
      const l = r[o], c = e(l, n);
      t.setAttribute(o, c);
    }
    const s = this.morphAttributes;
    for (const o in s) {
      const l = [], c = s[o];
      for (let u = 0, d = c.length; u < d; u++) {
        const f = c[u], p = e(f, n);
        l.push(p);
      }
      t.morphAttributes[o] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      const c = a[o];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  /**
   * Serializes the geometry into JSON.
   *
   * @return {Object} A JSON object representing the serialized geometry.
   */
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
      const l = this.parameters;
      for (const c in l)
        l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = {
      type: t.array.constructor.name,
      array: Array.prototype.slice.call(t.array)
    });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    const r = {};
    let s = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], u = [];
      for (let d = 0, f = c.length; d < f; d++) {
        const p = c[d];
        u.push(p.toJSON(e.data));
      }
      u.length > 0 && (r[l] = u, s = !0);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = o.toJSON()), e;
  }
  /**
   * Returns a new geometry with copied values from this instance.
   *
   * @return {BufferGeometry} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given geometry to this instance.
   *
   * @param {BufferGeometry} source - The geometry to copy.
   * @return {BufferGeometry} A reference to this instance.
   */
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const n = e.index;
    n !== null && this.setIndex(n.clone());
    const r = e.attributes;
    for (const c in r) {
      const u = r[c];
      this.setAttribute(c, u.clone(t));
    }
    const s = e.morphAttributes;
    for (const c in s) {
      const u = [], d = s[c];
      for (let f = 0, p = d.length; f < p; f++)
        u.push(d[f].clone(t));
      this.morphAttributes[c] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const a = e.groups;
    for (let c = 0, u = a.length; c < u; c++) {
      const d = a[c];
      this.addGroup(d.start, d.count, d.materialIndex);
    }
    const o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires BufferGeometry#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const Ms = /* @__PURE__ */ new k(), $u = /* @__PURE__ */ new k(), Ju = /* @__PURE__ */ new ke();
class Sn {
  /**
   * Constructs a new plane.
   *
   * @param {Vector3} [normal=(1,0,0)] - A unit length vector defining the normal of the plane.
   * @param {number} [constant=0] - The signed distance from the origin to the plane.
   */
  constructor(e = new k(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  /**
   * Sets the plane components by copying the given values.
   *
   * @param {Vector3} normal - The normal.
   * @param {number} constant - The constant.
   * @return {Plane} A reference to this plane.
   */
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  /**
   * Sets the plane components by defining `x`, `y`, `z` as the
   * plane normal and `w` as the constant.
   *
   * @param {number} x - The value for the normal's x component.
   * @param {number} y - The value for the normal's y component.
   * @param {number} z - The value for the normal's z component.
   * @param {number} w - The constant value.
   * @return {Plane} A reference to this plane.
   */
  setComponents(e, t, n, r) {
    return this.normal.set(e, t, n), this.constant = r, this;
  }
  /**
   * Sets the plane from the given normal and coplanar point (that is a point
   * that lies onto the plane).
   *
   * @param {Vector3} normal - The normal.
   * @param {Vector3} point - A coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  /**
   * Sets the plane from three coplanar points. The winding order is
   * assumed to be counter-clockwise, and determines the direction of
   * the plane normal.
   *
   * @param {Vector3} a - The first coplanar point.
   * @param {Vector3} b - The second coplanar point.
   * @param {Vector3} c - The third coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromCoplanarPoints(e, t, n) {
    const r = Ms.subVectors(n, t).cross($u.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  /**
   * Copies the values of the given plane to this instance.
   *
   * @param {Plane} plane - The plane to copy.
   * @return {Plane} A reference to this plane.
   */
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  /**
   * Normalizes the plane normal and adjusts the constant accordingly.
   *
   * @return {Plane} A reference to this plane.
   */
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  /**
   * Negates both the plane normal and the constant.
   *
   * @return {Plane} A reference to this plane.
   */
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  /**
   * Returns the signed distance from the given point to this plane.
   *
   * @param {Vector3} point - The point to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  /**
   * Returns the signed distance from the given sphere to this plane.
   *
   * @param {Sphere} sphere - The sphere to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  /**
   * Projects a the given point onto the plane.
   *
   * @param {Vector3} point - The point to project.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The projected point on the plane.
   */
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  /**
   * Returns the intersection point of the passed line and the plane. Returns
   * `null` if the line does not intersect. Returns the line's starting point if
   * the line is coplanar with the plane.
   *
   * @param {Line3} line - The line to compute the intersection for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @param {boolean} [clampToLine=true] - Whether to clamp the intersection to the line segment.
   * @return {?Vector3} The intersection point. Returns `null` if no intersection is detected.
   */
  intersectLine(e, t, n = !0) {
    const r = e.delta(Ms), s = this.normal.dot(r);
    if (s === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const a = -(e.start.dot(this.normal) + this.constant) / s;
    return n === !0 && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(r, a);
  }
  /**
   * Returns `true` if the given line segment intersects with (passes through) the plane.
   *
   * @param {Line3} line - The line to test.
   * @return {boolean} Whether the given line segment intersects with the plane or not.
   */
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  /**
   * Returns `true` if the given bounding box intersects with the plane.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with the plane or not.
   */
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns `true` if the given bounding sphere intersects with the plane.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with the plane or not.
   */
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns a coplanar vector to the plane, by calculating the
   * projection of the normal at the origin onto the plane.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The coplanar point.
   */
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  /**
   * Apply a 4x4 matrix to the plane. The matrix must be an affine, homogeneous transform.
   *
   * The optional normal matrix can be pre-computed like so:
   * ```js
   * const optionalNormalMatrix = new THREE.Matrix3().getNormalMatrix( matrix );
   * ```
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @param {Matrix4} [optionalNormalMatrix] - A pre-computed normal matrix.
   * @return {Plane} A reference to this plane.
   */
  applyMatrix4(e, t) {
    const n = t || Ju.getNormalMatrix(e), r = this.coplanarPoint(Ms).applyMatrix4(e), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -r.dot(s), this;
  }
  /**
   * Translates the plane by the distance defined by the given offset vector.
   * Note that this only affects the plane constant and will not affect the normal vector.
   *
   * @param {Vector3} offset - The offset vector.
   * @return {Plane} A reference to this plane.
   */
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  /**
   * Returns `true` if this plane is equal with the given one.
   *
   * @param {Plane} plane - The plane to test for equality.
   * @return {boolean} Whether this plane is equal with the given one.
   */
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  /**
   * Returns a new plane with copied values from this instance.
   *
   * @return {Plane} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Returns a serialized structure of the plane.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      normal: this.normal.toArray(),
      constant: this.constant
    };
  }
  /**
   * Sets the plane properties from the given JSON.
   *
   * @param {Object} json - The serialized json to set the plane from.
   * @return {Plane} A reference to this plane.
   */
  fromJSON(e) {
    return this.normal.fromArray(e.normal), this.constant = e.constant, this;
  }
}
let Qu = 0;
class Yr extends Fn {
  /**
   * Constructs a new material.
   */
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Qu++ }), this.uuid = Pi(), this.name = "", this.type = "Material", this.blending = Gi, this.side = Kn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Sl, this.blendDst = yl, this.blendEquation = gi, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new nt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Yi, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = au, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ns, this.stencilZFail = ns, this.stencilZPass = ns, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  /**
   * Sets the alpha value to be used when running an alpha test. The material
   * will not be rendered if the opacity is lower than this value.
   *
   * @type {number}
   * @readonly
   * @default 0
   */
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  /**
   * An optional callback that is executed immediately before the material is used to render a 3D object.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Scene} scene - The scene.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Object3D} object - The 3D object.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * An optional callback that is executed immediately before the shader
   * program is compiled. This function is called with the shader source code
   * as a parameter. Useful for the modification of built-in materials.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}. The
   * recommended approach when customizing materials is to use `WebGPURenderer` with the new
   * Node Material system and [TSL](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language).
   *
   * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
   * @param {WebGLRenderer} renderer - A reference to the renderer.
   */
  onBeforeCompile() {
  }
  /**
   * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
   * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
   * shader or recompile the shader for this material as needed.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @return {string} The custom program cache key.
   */
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  /**
   * This method can be used to set default values from parameter objects.
   * It is a generic implementation so it can be used with different types
   * of materials.
   *
   * @param {Object} [values] - The material values to set.
   */
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const n = e[t];
        if (n === void 0) {
          Oe(`Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const r = this[t];
        if (r === void 0) {
          Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(n) : r && r.isVector2 && n && n.isVector2 || r && r.isEuler && n && n.isEuler || r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
      }
  }
  /**
   * Serializes the material into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized material.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.7,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, n.blending = this.blending, n.side = this.side, n.shadowSide = this.shadowSide, n.vertexColors = this.vertexColors, n.opacity = this.opacity, n.transparent = this.transparent, n.blendSrc = this.blendSrc, n.blendDst = this.blendDst, n.blendEquation = this.blendEquation, n.blendSrcAlpha = this.blendSrcAlpha, n.blendDstAlpha = this.blendDstAlpha, n.blendEquationAlpha = this.blendEquationAlpha, n.blendColor = this.blendColor.getHex(), n.blendAlpha = this.blendAlpha, n.depthFunc = this.depthFunc, n.depthTest = this.depthTest, n.depthWrite = this.depthWrite, n.colorWrite = this.colorWrite, n.clipIntersection = this.clipIntersection, n.clipShadows = this.clipShadows, n.stencilWriteMask = this.stencilWriteMask, n.stencilFunc = this.stencilFunc, n.stencilRef = this.stencilRef, n.stencilFuncMask = this.stencilFuncMask, n.stencilFail = this.stencilFail, n.stencilZFail = this.stencilZFail, n.stencilZPass = this.stencilZPass, n.stencilWrite = this.stencilWrite, n.polygonOffset = this.polygonOffset, n.polygonOffsetFactor = this.polygonOffsetFactor, n.polygonOffsetUnits = this.polygonOffsetUnits, n.dithering = this.dithering, n.alphaTest = this.alphaTest, n.alphaHash = this.alphaHash, n.alphaToCoverage = this.alphaToCoverage, n.premultipliedAlpha = this.premultipliedAlpha, n.forceSinglePass = this.forceSinglePass, n.allowOverride = this.allowOverride, n.visible = this.visible, n.toneMapped = this.toneMapped, n.name = this.name, this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n.clippingPlanes = this.clippingPlanes.map((s) => s.toJSON())), this.rotation !== void 0 && (n.rotation = this.rotation), this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking), this.linewidth !== void 0 && (n.linewidth = this.linewidth), this.linecap !== void 0 && (n.linecap = this.linecap), this.linejoin !== void 0 && (n.linejoin = this.linejoin), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.wireframe !== void 0 && (n.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (n.flatShading = this.flatShading), this.fog !== void 0 && (n.fog = this.fog), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function r(s) {
      const a = [];
      for (const o in s) {
        const l = s[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (t) {
      const s = r(e.textures), a = r(e.images);
      s.length > 0 && (n.textures = s), a.length > 0 && (n.images = a);
    }
    return n;
  }
  /**
   * Deserializes the material from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized material.
   * @param {Object<string,Texture>} textures - A dictionary holding textures referenced by the material.
   * @return {Material} A reference to this material.
   */
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new nt().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessRange = e.iridescenceThicknessRange), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((n) => new Sn().fromJSON(n))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let n = e.normalScale;
      Array.isArray(n) === !1 && (n = [n, n]), this.normalScale = new De().fromArray(n);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new De().fromArray(e.clearcoatNormalScale)), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  /**
   * Returns a new material with copied values from this instance.
   *
   * @return {Material} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given material to this instance.
   *
   * @param {Material} source - The material to copy.
   * @return {Material} A reference to this instance.
   */
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let n = null;
    if (t !== null) {
      const r = t.length;
      n = new Array(r);
      for (let s = 0; s !== r; ++s)
        n[s] = t[s].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Material#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Setting this property to `true` indicates the engine the material
   * needs to be recompiled.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
const Mn = /* @__PURE__ */ new k(), Ss = /* @__PURE__ */ new k(), fr = /* @__PURE__ */ new k(), dr = /* @__PURE__ */ new k();
class Fa {
  /**
   * Constructs a new ray.
   *
   * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
   * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
   */
  constructor(e = new k(), t = new k(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  /**
   * Sets the ray's components by copying the given values.
   *
   * @param {Vector3} origin - The origin.
   * @param {Vector3} direction - The direction.
   * @return {Ray} A reference to this ray.
   */
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  /**
   * Copies the values of the given ray to this instance.
   *
   * @param {Ray} ray - The ray to copy.
   * @return {Ray} A reference to this ray.
   */
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  /**
   * Returns a vector that is located at a given distance along this ray.
   *
   * @param {number} t - The distance along the ray to retrieve a position for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A position on the ray.
   */
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  /**
   * Adjusts the direction of the ray to point at the given vector in world space.
   *
   * @param {Vector3} v - The target position.
   * @return {Ray} A reference to this ray.
   */
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  /**
   * Shift the origin of this ray along its direction by the given distance.
   *
   * @param {number} t - The distance along the ray to interpolate.
   * @return {Ray} A reference to this ray.
   */
  recast(e) {
    return this.origin.copy(this.at(e, Mn)), this;
  }
  /**
   * Returns the point along this ray that is closest to the given point.
   *
   * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on this ray.
   */
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  /**
   * Returns the distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The distance.
   */
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  /**
   * Returns the squared distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The squared distance.
   */
  distanceSqToPoint(e) {
    const t = Mn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Mn.copy(this.origin).addScaledVector(this.direction, t), Mn.distanceToSquared(e));
  }
  /**
   * Returns the squared distance between this ray and the given line segment.
   *
   * @param {Vector3} v0 - The start point of the line segment.
   * @param {Vector3} v1 - The end point of the line segment.
   * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
   * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
   * @return {number} The squared distance.
   */
  distanceSqToSegment(e, t, n, r) {
    Ss.copy(e).add(t).multiplyScalar(0.5), fr.copy(t).sub(e).normalize(), dr.copy(this.origin).sub(Ss);
    const s = e.distanceTo(t) * 0.5, a = -this.direction.dot(fr), o = dr.dot(this.direction), l = -dr.dot(fr), c = dr.lengthSq(), u = Math.abs(1 - a * a);
    let d, f, p, v;
    if (u > 0)
      if (d = a * l - o, f = a * o - l, v = s * u, d >= 0)
        if (f >= -v)
          if (f <= v) {
            const S = 1 / u;
            d *= S, f *= S, p = d * (d + a * f + 2 * o) + f * (a * d + f + 2 * l) + c;
          } else
            f = s, d = Math.max(0, -(a * f + o)), p = -d * d + f * (f + 2 * l) + c;
        else
          f = -s, d = Math.max(0, -(a * f + o)), p = -d * d + f * (f + 2 * l) + c;
      else
        f <= -v ? (d = Math.max(0, -(-a * s + o)), f = d > 0 ? -s : Math.min(Math.max(-s, -l), s), p = -d * d + f * (f + 2 * l) + c) : f <= v ? (d = 0, f = Math.min(Math.max(-s, -l), s), p = f * (f + 2 * l) + c) : (d = Math.max(0, -(a * s + o)), f = d > 0 ? s : Math.min(Math.max(-s, -l), s), p = -d * d + f * (f + 2 * l) + c);
    else
      f = a > 0 ? -s : s, d = Math.max(0, -(a * f + o)), p = -d * d + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, d), r && r.copy(Ss).addScaledVector(fr, f), p;
  }
  /**
   * Intersects this ray with the given sphere, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    Mn.subVectors(e.center, this.origin);
    const n = Mn.dot(this.direction), r = Mn.dot(Mn) - n * n, s = e.radius * e.radius;
    if (r > s) return null;
    const a = Math.sqrt(s - r), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
  }
  /**
   * Returns `true` if this ray intersects with the given sphere.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @return {boolean} Whether this ray intersects with the given sphere or not.
   */
  intersectsSphere(e) {
    return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  /**
   * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
   * does not intersect with the plane.
   *
   * @param {Plane} plane - The plane to compute the distance to.
   * @return {?number} Whether this ray intersects with the given sphere or not.
   */
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  /**
   * Intersects this ray with the given plane, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Plane} plane - The plane to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectPlane(e, t) {
    const n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  /**
   * Returns `true` if this ray intersects with the given plane.
   *
   * @param {Plane} plane - The plane to intersect.
   * @return {boolean} Whether this ray intersects with the given plane or not.
   */
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  /**
   * Intersects this ray with the given bounding box, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Box3} box - The box to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectBox(e, t) {
    let n, r, s, a, o, l;
    const c = 1 / this.direction.x, u = 1 / this.direction.y, d = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (e.min.x - f.x) * c, r = (e.max.x - f.x) * c) : (n = (e.max.x - f.x) * c, r = (e.min.x - f.x) * c), u >= 0 ? (s = (e.min.y - f.y) * u, a = (e.max.y - f.y) * u) : (s = (e.max.y - f.y) * u, a = (e.min.y - f.y) * u), n > a || s > r || ((s > n || isNaN(n)) && (n = s), (a < r || isNaN(r)) && (r = a), d >= 0 ? (o = (e.min.z - f.z) * d, l = (e.max.z - f.z) * d) : (o = (e.max.z - f.z) * d, l = (e.min.z - f.z) * d), n > l || o > r) || ((o > n || n !== n) && (n = o), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(n >= 0 ? n : r, t);
  }
  /**
   * Returns `true` if this ray intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this ray intersects with the given box or not.
   */
  intersectsBox(e) {
    return this.intersectBox(e, Mn) !== null;
  }
  /**
   * Intersects this ray with the given triangle, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Vector3} a - The first vertex of the triangle.
   * @param {Vector3} b - The second vertex of the triangle.
   * @param {Vector3} c - The third vertex of the triangle.
   * @param {boolean} backfaceCulling - Whether to use backface culling or not.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectTriangle(e, t, n, r, s) {
    const a = this.origin, o = this.direction, l = o.x, c = o.y, u = o.z, d = e.x - a.x, f = e.y - a.y, p = e.z - a.z, v = t.x - a.x, S = t.y - a.y, m = t.z - a.z, h = n.x - a.x, E = n.y - a.y, U = n.z - a.z, M = Math.abs(l), y = Math.abs(c), b = Math.abs(u);
    let R, _, T, D, C, P, N, L, z, V, I, q;
    if (M >= y && M >= b ? (T = l, P = d, z = v, q = h, l >= 0 ? (R = c, _ = u, D = f, C = p, N = S, L = m, V = E, I = U) : (R = u, _ = c, D = p, C = f, N = m, L = S, V = U, I = E)) : y >= b ? (T = c, P = f, z = S, q = E, c >= 0 ? (R = u, _ = l, D = p, C = d, N = m, L = v, V = U, I = h) : (R = l, _ = u, D = d, C = p, N = v, L = m, V = h, I = U)) : (T = u, P = p, z = m, q = U, u >= 0 ? (R = l, _ = c, D = d, C = f, N = v, L = S, V = h, I = E) : (R = c, _ = l, D = f, C = d, N = S, L = v, V = E, I = h)), T === 0) return null;
    const W = R / T, G = _ / T, Z = 1 / T, pe = D - W * P, xe = C - G * P, Ge = N - W * z, ye = L - G * z, Be = V - W * q, Q = I - G * q, J = Be * ye - Q * Ge, se = pe * Q - xe * Be, Te = Ge * xe - ye * pe;
    if (r) {
      if (J < 0 || se < 0 || Te < 0) return null;
    } else if ((J < 0 || se < 0 || Te < 0) && (J > 0 || se > 0 || Te > 0)) return null;
    const oe = J + se + Te;
    if (oe === 0) return null;
    const Ie = Z * (J * P + se * z + Te * q);
    return (oe > 0 ? Ie < 0 : Ie > 0) ? null : this.at(Ie / oe, s);
  }
  /**
   * Transforms this ray with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix4 - The transformation matrix.
   * @return {Ray} A reference to this ray.
   */
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  /**
   * Returns `true` if this ray is equal with the given one.
   *
   * @param {Ray} ray - The ray to test for equality.
   * @return {boolean} Whether this ray is equal with the given one.
   */
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  /**
   * Returns a new ray with copied values from this instance.
   *
   * @return {Ray} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class Xl extends Yr {
  /**
   * Constructs a new mesh basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new nt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Jn(), this.combine = bl, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const Eo = /* @__PURE__ */ new _t(), kn = /* @__PURE__ */ new Fa(), hr = /* @__PURE__ */ new Na(), To = /* @__PURE__ */ new k(), pr = /* @__PURE__ */ new k(), mr = /* @__PURE__ */ new k(), gr = /* @__PURE__ */ new k(), ys = /* @__PURE__ */ new k(), _r = /* @__PURE__ */ new k(), Ao = /* @__PURE__ */ new k(), vr = /* @__PURE__ */ new k();
class Jt extends Vt {
  /**
   * Constructs a new mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   */
  constructor(e = new At(), t = new Xl()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  /**
   * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, a = r.length; s < a; s++) {
          const o = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
        }
      }
    }
  }
  /**
   * Returns the local-space position of the vertex at the given index, taking into
   * account the current animation state of both morph targets and skinning.
   *
   * @param {number} index - The vertex index.
   * @param {Vector3} target - The target object that is used to store the method's result.
   * @return {Vector3} The vertex position in local space.
   */
  getVertexPosition(e, t) {
    const n = this.geometry, r = n.attributes.position, s = n.morphAttributes.position, a = n.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const o = this.morphTargetInfluences;
    if (s && o) {
      _r.set(0, 0, 0);
      for (let l = 0, c = s.length; l < c; l++) {
        const u = o[l], d = s[l];
        u !== 0 && (ys.fromBufferAttribute(d, e), a ? _r.addScaledVector(ys, u) : _r.addScaledVector(ys.sub(t), u));
      }
      t.add(_r);
    }
    return t;
  }
  /**
   * Returns `true` if this mesh intersects the given frustum.
   *
   * @param {Frustum|FrustumArray} frustum - The frustum to test.
   * @return {boolean} Whether this mesh intersects the given frustum or not.
   */
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(e, t) {
    const n = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), hr.copy(n.boundingSphere), hr.applyMatrix4(s), kn.copy(e.ray).recast(e.near), !(hr.containsPoint(kn.origin) === !1 && (kn.intersectSphere(hr, To) === null || kn.origin.distanceToSquared(To) > (e.far - e.near) ** 2)) && (Eo.copy(s).invert(), kn.copy(e.ray).applyMatrix4(Eo), !(n.boundingBox !== null && kn.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(e, t, kn)));
  }
  _computeIntersections(e, t, n) {
    let r;
    const s = this.geometry, a = this.material, o = s.index, l = s.attributes.position, c = s.attributes.uv, u = s.attributes.uv1, d = s.attributes.normal, f = s.groups, p = s.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let v = 0, S = f.length; v < S; v++) {
          const m = f[v], h = a[m.materialIndex], E = Math.max(m.start, p.start), U = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
          for (let M = E, y = U; M < y; M += 3) {
            const b = o.getX(M), R = o.getX(M + 1), _ = o.getX(M + 2);
            r = xr(this, h, e, n, c, u, d, b, R, _), r && (r.faceIndex = Math.floor(M / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const v = Math.max(0, p.start), S = Math.min(o.count, p.start + p.count);
        for (let m = v, h = S; m < h; m += 3) {
          const E = o.getX(m), U = o.getX(m + 1), M = o.getX(m + 2);
          r = xr(this, a, e, n, c, u, d, E, U, M), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let v = 0, S = f.length; v < S; v++) {
          const m = f[v], h = a[m.materialIndex], E = Math.max(m.start, p.start), U = Math.min(l.count, Math.min(m.start + m.count, p.start + p.count));
          for (let M = E, y = U; M < y; M += 3) {
            const b = M, R = M + 1, _ = M + 2;
            r = xr(this, h, e, n, c, u, d, b, R, _), r && (r.faceIndex = Math.floor(M / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const v = Math.max(0, p.start), S = Math.min(l.count, p.start + p.count);
        for (let m = v, h = S; m < h; m += 3) {
          const E = m, U = m + 1, M = m + 2;
          r = xr(this, a, e, n, c, u, d, E, U, M), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
  }
}
function ju(i, e, t, n, r, s, a, o) {
  let l;
  if (e.side === Bt ? l = n.intersectTriangle(a, s, r, !0, o) : l = n.intersectTriangle(r, s, a, e.side === Kn, o), l === null) return null;
  vr.copy(o), vr.applyMatrix4(i.matrixWorld);
  const c = t.ray.origin.distanceTo(vr);
  return c < t.near || c > t.far ? null : {
    distance: c,
    point: vr.clone(),
    object: i
  };
}
function xr(i, e, t, n, r, s, a, o, l, c) {
  i.getVertexPosition(o, pr), i.getVertexPosition(l, mr), i.getVertexPosition(c, gr);
  const u = ju(i, e, t, n, pr, mr, gr, Ao);
  if (u) {
    const d = new k();
    $t.getBarycoord(Ao, pr, mr, gr, d), r && (u.uv = $t.getInterpolatedAttribute(r, o, l, c, d, new De())), s && (u.uv1 = $t.getInterpolatedAttribute(s, o, l, c, d, new De())), a && (u.normal = $t.getInterpolatedAttribute(a, o, l, c, d, new k()), u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1));
    const f = {
      a: o,
      b: l,
      c,
      normal: new k(),
      materialIndex: 0
    };
    $t.getNormal(pr, mr, gr, f.normal), u.face = f, u.barycoord = d;
  }
  return u;
}
class Oa extends Ut {
  /**
   * Constructs a new data texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=NearestFilter] - The mag filter value.
   * @param {number} [minFilter=NearestFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(e = null, t = 1, n = 1, r, s, a, o, l, c = mt, u = mt, d, f) {
    super(null, a, o, l, c, u, r, s, d, f), this.isDataTexture = !0, this.image = { data: e, width: t, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const Gn = /* @__PURE__ */ new Na(), ef = /* @__PURE__ */ new De(0.5, 0.5), Mr = /* @__PURE__ */ new k();
class Yl {
  /**
   * Constructs a new frustum.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   */
  constructor(e = new Sn(), t = new Sn(), n = new Sn(), r = new Sn(), s = new Sn(), a = new Sn()) {
    this.planes = [e, t, n, r, s, a];
  }
  /**
   * Sets the frustum planes by copying the given planes.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   * @return {Frustum} A reference to this frustum.
   */
  set(e, t, n, r, s, a) {
    const o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(s), o[5].copy(a), this;
  }
  /**
   * Copies the values of the given frustum to this instance.
   *
   * @param {Frustum} frustum - The frustum to copy.
   * @return {Frustum} A reference to this frustum.
   */
  copy(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      t[n].copy(e.planes[n]);
    return this;
  }
  /**
   * Sets the frustum planes from the given projection matrix.
   *
   * @param {Matrix4} m - The projection matrix.
   * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} coordinateSystem - The coordinate system.
   * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
   * @return {Frustum} A reference to this frustum.
   */
  setFromProjectionMatrix(e, t = dn, n = !1) {
    const r = this.planes, s = e.elements, a = s[0], o = s[1], l = s[2], c = s[3], u = s[4], d = s[5], f = s[6], p = s[7], v = s[8], S = s[9], m = s[10], h = s[11], E = s[12], U = s[13], M = s[14], y = s[15];
    if (r[0].setComponents(c - a, p - u, h - v, y - E).normalize(), r[1].setComponents(c + a, p + u, h + v, y + E).normalize(), r[2].setComponents(c + o, p + d, h + S, y + U).normalize(), r[3].setComponents(c - o, p - d, h - S, y - U).normalize(), n)
      r[4].setComponents(l, f, m, M).normalize(), r[5].setComponents(c - l, p - f, h - m, y - M).normalize();
    else if (r[4].setComponents(c - l, p - f, h - m, y - M).normalize(), t === dn)
      r[5].setComponents(c + l, p + f, h + m, y + M).normalize();
    else if (t === zr)
      r[5].setComponents(l, f, m, M).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  /**
   * Returns `true` if the 3D object's bounding sphere is intersecting this frustum.
   *
   * Note that the 3D object must have a geometry so that the bounding sphere can be calculated.
   *
   * @param {Object3D} object - The 3D object to test.
   * @return {boolean} Whether the 3D object's bounding sphere is intersecting this frustum or not.
   */
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), Gn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), Gn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(Gn);
  }
  /**
   * Returns `true` if the given sprite is intersecting this frustum.
   *
   * @param {Sprite} sprite - The sprite to test.
   * @return {boolean} Whether the sprite is intersecting this frustum or not.
   */
  intersectsSprite(e) {
    Gn.center.set(0, 0, 0);
    const t = ef.distanceTo(e.center);
    return Gn.radius = 0.7071067811865476 + t, Gn.applyMatrix4(e.matrixWorld), this.intersectsSphere(Gn);
  }
  /**
   * Returns `true` if the given bounding sphere is intersecting this frustum.
   *
   * This is a fast, conservative test that favors performance over precision. It can
   * report false positives for spheres that lie outside the frustum but are not separated
   * by a single frustum plane. It never reports false negatives, so it is safe for culling.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the bounding sphere is intersecting this frustum or not.
   */
  intersectsSphere(e) {
    const t = this.planes, n = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++)
      if (t[s].distanceToPoint(n) < r)
        return !1;
    return !0;
  }
  /**
   * Returns `true` if the given bounding box is intersecting this frustum.
   *
   * This is a fast, conservative test that favors performance over precision. It can
   * report false positives for large boxes that lie outside the frustum but are not
   * separated by a single frustum plane. It never reports false negatives, so it is
   * safe for culling.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box is intersecting this frustum or not.
   */
  intersectsBox(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) {
      const r = t[n];
      if (Mr.x = r.normal.x > 0 ? e.max.x : e.min.x, Mr.y = r.normal.y > 0 ? e.max.y : e.min.y, Mr.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Mr) < 0)
        return !1;
    }
    return !0;
  }
  /**
   * Returns `true` if the given point lies within the frustum.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the point lies within this frustum or not.
   */
  containsPoint(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      if (t[n].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  /**
   * Returns a new frustum with copied values from this instance.
   *
   * @return {Frustum} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class ql extends Ut {
  /**
   * Constructs a new cube texture.
   *
   * @param {Array<Image>} [images=[]] - An array holding a image for each side of a cube.
   * @param {number} [mapping=CubeReflectionMapping] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space value.
   */
  constructor(e = [], t = Zn, n, r, s, a, o, l, c, u) {
    super(e, t, n, r, s, a, o, l, c, u), this.isCubeTexture = !0, this.flipY = !1;
  }
  /**
   * Alias for {@link CubeTexture#image}.
   *
   * @type {Array<Image>}
   */
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class $i extends Ut {
  /**
   * Constructs a new depth texture.
   *
   * @param {number} width - The width of the texture.
   * @param {number} height - The height of the texture.
   * @param {number} [type=UnsignedIntType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {number} [format=DepthFormat] - The texture format.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e, t, n = pn, r, s, a, o = mt, l = mt, c, u = En, d = 1) {
    if (u !== En && u !== Xn)
      throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const f = { width: e, height: t, depth: d };
    super(f, r, s, a, o, l, u, n, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new Ia(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.compareFunction = this.compareFunction, t;
  }
}
class tf extends $i {
  /**
   * Constructs a new cube depth texture.
   *
   * @param {number} size - The size (width and height) of each cube face.
   * @param {number} [type=UnsignedIntType] - The texture type.
   * @param {number} [mapping=CubeReflectionMapping] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=NearestFilter] - The mag filter value.
   * @param {number} [minFilter=NearestFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {number} [format=DepthFormat] - The texture format.
   */
  constructor(e, t = pn, n = Zn, r, s, a = mt, o = mt, l, c = En) {
    const u = { width: e, height: e, depth: 1 }, d = [u, u, u, u, u, u];
    super(e, e, t, n, r, s, a, o, l, c), this.image = d, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  /**
   * Alias for {@link CubeDepthTexture#image}.
   *
   * @type {Array<Image>}
   */
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Kl extends Ut {
  /**
   * Creates a new raw texture.
   *
   * @param {?(WebGLTexture|GPUTexture)} [sourceTexture=null] - The external texture.
   */
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class Qn extends At {
  /**
   * Constructs a new box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [widthSegments=1] - Number of segmented rectangular faces along the width of the sides.
   * @param {number} [heightSegments=1] - Number of segmented rectangular faces along the height of the sides.
   * @param {number} [depthSegments=1] - Number of segmented rectangular faces along the depth of the sides.
   */
  constructor(e = 1, t = 1, n = 1, r = 1, s = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: n,
      widthSegments: r,
      heightSegments: s,
      depthSegments: a
    };
    const o = this;
    r = Math.floor(r), s = Math.floor(s), a = Math.floor(a);
    const l = [], c = [], u = [], d = [];
    let f = 0, p = 0;
    v("z", "y", "x", -1, -1, n, t, e, a, s, 0), v("z", "y", "x", 1, -1, n, t, -e, a, s, 1), v("x", "z", "y", 1, 1, e, n, t, r, a, 2), v("x", "z", "y", 1, -1, e, n, -t, r, a, 3), v("x", "y", "z", 1, -1, e, t, n, r, s, 4), v("x", "y", "z", -1, -1, e, t, -n, r, s, 5), this.setIndex(l), this.setAttribute("position", new pt(c, 3)), this.setAttribute("normal", new pt(u, 3)), this.setAttribute("uv", new pt(d, 2));
    function v(S, m, h, E, U, M, y, b, R, _, T) {
      const D = M / R, C = y / _, P = M / 2, N = y / 2, L = b / 2, z = R + 1, V = _ + 1;
      let I = 0, q = 0;
      const W = new k();
      for (let G = 0; G < V; G++) {
        const Z = G * C - N;
        for (let pe = 0; pe < z; pe++) {
          const xe = pe * D - P;
          W[S] = xe * E, W[m] = Z * U, W[h] = L, c.push(W.x, W.y, W.z), W[S] = 0, W[m] = 0, W[h] = b > 0 ? 1 : -1, u.push(W.x, W.y, W.z), d.push(pe / R), d.push(1 - G / _), I += 1;
        }
      }
      for (let G = 0; G < _; G++)
        for (let Z = 0; Z < R; Z++) {
          const pe = f + Z + z * G, xe = f + Z + z * (G + 1), Ge = f + (Z + 1) + z * (G + 1), ye = f + (Z + 1) + z * G;
          l.push(pe, xe, ye), l.push(xe, Ge, ye), q += 6;
        }
      o.addGroup(p, q, T), p += q, f += I;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {BoxGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Qn(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
class Ri extends At {
  /**
   * Constructs a new cylinder geometry.
   *
   * @param {number} [radiusTop=1] - Radius of the cylinder at the top.
   * @param {number} [radiusBottom=1] - Radius of the cylinder at the bottom.
   * @param {number} [height=1] - Height of the cylinder.
   * @param {number} [radialSegments=32] - Number of segmented faces around the circumference of the cylinder.
   * @param {number} [heightSegments=1] - Number of rows of faces along the height of the cylinder.
   * @param {boolean} [openEnded=false] - Whether the base of the cylinder is open or capped.
   * @param {number} [thetaStart=0] - Start angle for first segment, in radians.
   * @param {number} [thetaLength=Math.PI*2] - The central angle, often called theta, of the circular sector, in radians.
   * The default value results in a complete cylinder.
   */
  constructor(e = 1, t = 1, n = 1, r = 32, s = 1, a = !1, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: e,
      radiusBottom: t,
      height: n,
      radialSegments: r,
      heightSegments: s,
      openEnded: a,
      thetaStart: o,
      thetaLength: l
    };
    const c = this;
    r = Math.floor(r), s = Math.floor(s);
    const u = [], d = [], f = [], p = [];
    let v = 0;
    const S = [], m = n / 2;
    let h = 0;
    E(), a === !1 && (e > 0 && U(!0), t > 0 && U(!1)), this.setIndex(u), this.setAttribute("position", new pt(d, 3)), this.setAttribute("normal", new pt(f, 3)), this.setAttribute("uv", new pt(p, 2));
    function E() {
      const M = new k(), y = new k();
      let b = 0;
      const R = (t - e) / n;
      for (let _ = 0; _ <= s; _++) {
        const T = [], D = _ / s, C = D * (t - e) + e;
        for (let P = 0; P <= r; P++) {
          const N = P / r, L = N * l + o, z = Math.sin(L), V = Math.cos(L);
          y.x = C * z, y.y = -D * n + m, y.z = C * V, d.push(y.x, y.y, y.z), M.set(z, R, V).normalize(), f.push(M.x, M.y, M.z), p.push(N, 1 - D), T.push(v++);
        }
        S.push(T);
      }
      for (let _ = 0; _ < r; _++)
        for (let T = 0; T < s; T++) {
          const D = S[T][_], C = S[T + 1][_], P = S[T + 1][_ + 1], N = S[T][_ + 1];
          (e > 0 || T !== 0) && (u.push(D, C, N), b += 3), (t > 0 || T !== s - 1) && (u.push(C, P, N), b += 3);
        }
      c.addGroup(h, b, 0), h += b;
    }
    function U(M) {
      const y = v, b = new De(), R = new k();
      let _ = 0;
      const T = M === !0 ? e : t, D = M === !0 ? 1 : -1;
      for (let P = 1; P <= r; P++)
        d.push(0, m * D, 0), f.push(0, D, 0), p.push(0.5, 0.5), v++;
      const C = v;
      for (let P = 0; P <= r; P++) {
        const L = P / r * l + o, z = Math.cos(L), V = Math.sin(L);
        R.x = T * V, R.y = m * D, R.z = T * z, d.push(R.x, R.y, R.z), f.push(0, D, 0), b.x = z * 0.5 + 0.5, b.y = V * 0.5 * D + 0.5, p.push(b.x, b.y), v++;
      }
      for (let P = 0; P < r; P++) {
        const N = y + P, L = C + P;
        M === !0 ? u.push(L, L + 1, N) : u.push(L + 1, L, N), _ += 3;
      }
      c.addGroup(h, _, M === !0 ? 1 : 2), h += _;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {CylinderGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Ri(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class Ba extends Ri {
  /**
   * Constructs a new cone geometry.
   *
   * @param {number} [radius=1] - Radius of the cone base.
   * @param {number} [height=1] - Height of the cone.
   * @param {number} [radialSegments=32] - Number of segmented faces around the circumference of the cone.
   * @param {number} [heightSegments=1] - Number of rows of faces along the height of the cone.
   * @param {boolean} [openEnded=false] - Whether the base of the cone is open or capped.
   * @param {number} [thetaStart=0] - Start angle for first segment, in radians.
   * @param {number} [thetaLength=Math.PI*2] - The central angle, often called theta, of the circular sector, in radians.
   * The default value results in a complete cone.
   */
  constructor(e = 1, t = 1, n = 32, r = 1, s = !1, a = 0, o = Math.PI * 2) {
    super(0, e, t, n, r, s, a, o), this.type = "ConeGeometry", this.parameters = {
      radius: e,
      height: t,
      radialSegments: n,
      heightSegments: r,
      openEnded: s,
      thetaStart: a,
      thetaLength: o
    };
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {ConeGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Ba(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class Qi extends At {
  /**
   * Constructs a new plane geometry.
   *
   * @param {number} [width=1] - The width along the X axis.
   * @param {number} [height=1] - The height along the Y axis
   * @param {number} [widthSegments=1] - The number of segments along the X axis.
   * @param {number} [heightSegments=1] - The number of segments along the Y axis.
   */
  constructor(e = 1, t = 1, n = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: t,
      widthSegments: n,
      heightSegments: r
    };
    const s = e / 2, a = t / 2, o = Math.floor(n), l = Math.floor(r), c = o + 1, u = l + 1, d = e / o, f = t / l, p = [], v = [], S = [], m = [];
    for (let h = 0; h < u; h++) {
      const E = h * f - a;
      for (let U = 0; U < c; U++) {
        const M = U * d - s;
        v.push(M, -E, 0), S.push(0, 0, 1), m.push(U / o), m.push(1 - h / l);
      }
    }
    for (let h = 0; h < l; h++)
      for (let E = 0; E < o; E++) {
        const U = E + c * h, M = E + c * (h + 1), y = E + 1 + c * (h + 1), b = E + 1 + c * h;
        p.push(U, M, b), p.push(M, y, b);
      }
    this.setIndex(p), this.setAttribute("position", new pt(v, 3)), this.setAttribute("normal", new pt(S, 3)), this.setAttribute("uv", new pt(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {PlaneGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Qi(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class Gr extends At {
  /**
   * Constructs a new ring geometry.
   *
   * @param {number} [innerRadius=0.5] - The inner radius of the ring.
   * @param {number} [outerRadius=1] - The outer radius of the ring.
   * @param {number} [thetaSegments=32] - Number of segments. A higher number means the ring will be more round. Minimum is `3`.
   * @param {number} [phiSegments=1] - Number of segments per ring segment. Minimum is `1`.
   * @param {number} [thetaStart=0] - Starting angle in radians.
   * @param {number} [thetaLength=Math.PI*2] - Central angle in radians.
   */
  constructor(e = 0.5, t = 1, n = 32, r = 1, s = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = {
      innerRadius: e,
      outerRadius: t,
      thetaSegments: n,
      phiSegments: r,
      thetaStart: s,
      thetaLength: a
    }, n = Math.max(3, n), r = Math.max(1, r);
    const o = [], l = [], c = [], u = [];
    let d = e;
    const f = (t - e) / r, p = new k(), v = new De();
    for (let S = 0; S <= r; S++) {
      for (let m = 0; m <= n; m++) {
        const h = s + m / n * a;
        p.x = d * Math.cos(h), p.y = d * Math.sin(h), l.push(p.x, p.y, p.z), c.push(0, 0, 1), v.x = (p.x / t + 1) / 2, v.y = (p.y / t + 1) / 2, u.push(v.x, v.y);
      }
      d += f;
    }
    for (let S = 0; S < r; S++) {
      const m = S * (n + 1);
      for (let h = 0; h < n; h++) {
        const E = h + m, U = E, M = E + n + 1, y = E + n + 2, b = E + 1;
        o.push(U, M, b), o.push(M, y, b);
      }
    }
    this.setIndex(o), this.setAttribute("position", new pt(l, 3)), this.setAttribute("normal", new pt(c, 3)), this.setAttribute("uv", new pt(u, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {RingGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Gr(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
  }
}
class Hr extends At {
  /**
   * Constructs a new sphere geometry.
   *
   * @param {number} [radius=1] - The sphere radius.
   * @param {number} [widthSegments=32] - The number of horizontal segments. Minimum value is `3`.
   * @param {number} [heightSegments=16] - The number of vertical segments. Minimum value is `2`.
   * @param {number} [phiStart=0] - The horizontal starting angle in radians.
   * @param {number} [phiLength=Math.PI*2] - The horizontal sweep angle size.
   * @param {number} [thetaStart=0] - The vertical starting angle in radians.
   * @param {number} [thetaLength=Math.PI] - The vertical sweep angle size.
   */
  constructor(e = 1, t = 32, n = 16, r = 0, s = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: e,
      widthSegments: t,
      heightSegments: n,
      phiStart: r,
      phiLength: s,
      thetaStart: a,
      thetaLength: o
    }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
    const l = Math.min(a + o, Math.PI);
    let c = 0;
    const u = [], d = new k(), f = new k(), p = [], v = [], S = [], m = [];
    for (let h = 0; h <= n; h++) {
      const E = [], U = h / n, M = a + U * o, y = e * Math.cos(M), b = Math.sqrt(e * e - y * y);
      let R = 0;
      h === 0 && a === 0 ? R = 0.5 / t : h === n && l === Math.PI && (R = -0.5 / t);
      for (let _ = 0; _ <= t; _++) {
        const T = _ / t, D = r + T * s;
        d.x = -b * Math.cos(D), d.y = y, d.z = b * Math.sin(D), v.push(d.x, d.y, d.z), f.copy(d).normalize(), S.push(f.x, f.y, f.z), m.push(T + R, 1 - U), E.push(c++);
      }
      u.push(E);
    }
    for (let h = 0; h < n; h++)
      for (let E = 0; E < t; E++) {
        const U = u[h][E + 1], M = u[h][E], y = u[h + 1][E], b = u[h + 1][E + 1];
        (h !== 0 || a > 0) && p.push(U, M, b), (h !== n - 1 || l < Math.PI) && p.push(M, y, b);
      }
    this.setIndex(p), this.setAttribute("position", new pt(v, 3)), this.setAttribute("normal", new pt(S, 3)), this.setAttribute("uv", new pt(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {SphereGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Hr(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
}
class za extends At {
  /**
   * Constructs a new torus geometry.
   *
   * @param {number} [radius=1] - Radius of the torus, from the center of the torus to the center of the tube.
   * @param {number} [tube=0.4] - Radius of the tube. Must be smaller than `radius`.
   * @param {number} [radialSegments=12] - The number of radial segments.
   * @param {number} [tubularSegments=48] - The number of tubular segments.
   * @param {number} [arc=Math.PI*2] - Central angle in radians.
   * @param {number} [thetaStart=0] - Start of the tubular sweep in radians.
   * @param {number} [thetaLength=Math.PI*2] - Length of the tubular sweep in radians.
   */
  constructor(e = 1, t = 0.4, n = 12, r = 48, s = Math.PI * 2, a = 0, o = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: e,
      tube: t,
      radialSegments: n,
      tubularSegments: r,
      arc: s,
      thetaStart: a,
      thetaLength: o
    }, n = Math.floor(n), r = Math.floor(r);
    const l = [], c = [], u = [], d = [], f = new k(), p = new k(), v = new k();
    for (let S = 0; S <= n; S++) {
      const m = a + S / n * o;
      for (let h = 0; h <= r; h++) {
        const E = h / r * s;
        p.x = (e + t * Math.cos(m)) * Math.cos(E), p.y = (e + t * Math.cos(m)) * Math.sin(E), p.z = t * Math.sin(m), c.push(p.x, p.y, p.z), f.x = e * Math.cos(E), f.y = e * Math.sin(E), v.subVectors(p, f).normalize(), u.push(v.x, v.y, v.z), d.push(h / r), d.push(S / n);
      }
    }
    for (let S = 1; S <= n; S++)
      for (let m = 1; m <= r; m++) {
        const h = (r + 1) * S + m - 1, E = (r + 1) * (S - 1) + m - 1, U = (r + 1) * (S - 1) + m, M = (r + 1) * S + m;
        l.push(h, E, M), l.push(E, U, M);
      }
    this.setIndex(l), this.setAttribute("position", new pt(c, 3)), this.setAttribute("normal", new pt(u, 3)), this.setAttribute("uv", new pt(d, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {TorusGeometry} A new instance.
   */
  static fromJSON(e) {
    return new za(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc, e.thetaStart, e.thetaLength);
  }
}
function Ci(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const n in i[t]) {
      const r = i[t][n];
      if (wo(r))
        r.isRenderTargetTexture ? (Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = r.clone();
      else if (Array.isArray(r))
        if (wo(r[0])) {
          const s = [];
          for (let a = 0, o = r.length; a < o; a++)
            s[a] = r[a].clone();
          e[t][n] = s;
        } else
          e[t][n] = r.slice();
      else
        e[t][n] = r;
    }
  }
  return e;
}
function Dt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const n = Ci(i[t]);
    for (const r in n)
      e[r] = n[r];
  }
  return e;
}
function wo(i) {
  return i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion);
}
function nf(i) {
  const e = [];
  for (let t = 0; t < i.length; t++)
    e.push(i[t].clone());
  return e;
}
function Zl(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : Qe.workingColorSpace;
}
const rf = { clone: Ci, merge: Dt };
var sf = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, af = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Nt extends Yr {
  /**
   * Constructs a new shader material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = sf, this.fragmentShader = af, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Ci(e.uniforms), this.uniformsGroups = nf(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const a = this.uniforms[r].value;
      a && a.isTexture ? t.uniforms[r] = {
        type: "t",
        value: a.toJSON(e).uuid
      } : a && a.isColor ? t.uniforms[r] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? t.uniforms[r] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? t.uniforms[r] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? t.uniforms[r] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? t.uniforms[r] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? t.uniforms[r] = {
        type: "m4",
        value: a.toArray()
      } : t.uniforms[r] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const n = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (n[r] = !0);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
  /**
   * Deserializes the material from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized material.
   * @param {Object<string,Texture>} textures - A dictionary holding textures referenced by the material.
   * @return {ShaderMaterial} A reference to this material.
   */
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0)
      for (const n in e.uniforms) {
        const r = e.uniforms[n];
        switch (this.uniforms[n] = {}, r.type) {
          case "t":
            this.uniforms[n].value = t[r.value] || null;
            break;
          case "c":
            this.uniforms[n].value = new nt().setHex(r.value);
            break;
          case "v2":
            this.uniforms[n].value = new De().fromArray(r.value);
            break;
          case "v3":
            this.uniforms[n].value = new k().fromArray(r.value);
            break;
          case "v4":
            this.uniforms[n].value = new Ke().fromArray(r.value);
            break;
          case "m3":
            this.uniforms[n].value = new ke().fromArray(r.value);
            break;
          case "m4":
            this.uniforms[n].value = new _t().fromArray(r.value);
            break;
          default:
            this.uniforms[n].value = r.value;
        }
      }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0)
      for (const n in e.extensions)
        this.extensions[n] = e.extensions[n];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
}
class of extends Nt {
  /**
   * Constructs a new raw shader material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}
class lf extends Yr {
  /**
   * Constructs a new mesh depth material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = ru, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class cf extends Yr {
  /**
   * Constructs a new mesh distance material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const Sr = /* @__PURE__ */ new k(), yr = /* @__PURE__ */ new Nn(), ln = /* @__PURE__ */ new k();
class ka extends Vt {
  /**
   * Constructs a new camera.
   */
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new _t(), this.projectionMatrix = new _t(), this.projectionMatrixInverse = new _t(), this.coordinateSystem = dn, this._reversedDepth = !1;
  }
  /**
   * The flag that indicates whether the camera uses a reversed depth buffer.
   *
   * @type {boolean}
   * @default false
   */
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * This method is overwritten since cameras have a different forward vector compared to other
   * 3D objects. A camera looks down its local, negative z-axis by default.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(Sr, yr, ln), ln.x === 1 && ln.y === 1 && ln.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Sr, yr, ln.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, n = !1) {
    super.updateWorldMatrix(e, t, n), this.matrixWorld.decompose(Sr, yr, ln), ln.x === 1 && ln.y === 1 && ln.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Sr, yr, ln.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Dn = /* @__PURE__ */ new k(), Ro = /* @__PURE__ */ new De(), Co = /* @__PURE__ */ new De();
class Kt extends ka {
  /**
   * Constructs a new perspective camera.
   *
   * @param {number} [fov=50] - The vertical field of view.
   * @param {number} [aspect=1] - The aspect ratio.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current {@link PerspectiveCamera#filmGauge}.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * @param {number} focalLength - Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = Zi * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  /**
   * Returns the focal length from the current {@link PerspectiveCamera#fov} and
   * {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The computed focal length.
   */
  getFocalLength() {
    const e = Math.tan(Hi * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  /**
   * Returns the current vertical field of view angle in degrees considering {@link PerspectiveCamera#zoom}.
   *
   * @return {number} The effective FOV.
   */
  getEffectiveFOV() {
    return Zi * 2 * Math.atan(
      Math.tan(Hi * 0.5 * this.fov) / this.zoom
    );
  }
  /**
   * Returns the width of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  /**
   * Returns the height of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets `minTarget` and `maxTarget` to the coordinates of the lower-left and upper-right corners of the view rectangle.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} minTarget - The lower-left corner of the view rectangle is written into this vector.
   * @param {Vector2} maxTarget - The upper-right corner of the view rectangle is written into this vector.
   */
  getViewBounds(e, t, n) {
    Dn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(Dn.x, Dn.y).multiplyScalar(-e / Dn.z), Dn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(Dn.x, Dn.y).multiplyScalar(-e / Dn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} target - The target vector that is used to store result where x is width and y is height.
   * @returns {Vector2} The view size.
   */
  getViewSize(e, t) {
    return this.getViewBounds(e, Ro, Co), t.subVectors(Co, Ro);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *```
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *```
   * then for each monitor you would call it like this:
   *```js
   * const w = 1920;
   * const h = 1080;
   * const fullWidth = w * 3;
   * const fullHeight = h * 2;
   *
   * // --A--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   * // --B--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   * // --C--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   * // --D--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   * // --E--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   * // --F--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   * ```
   *
   * Note there is no reason monitors have to be the same size or in a grid.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   */
  setViewOffset(e, t, n, r, s, a) {
    this.aspect = e / t, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(Hi * 0.5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, s = -0.5 * r;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth, c = a.fullHeight;
      s += a.offsetX * r / l, t -= a.offsetY * n / c, r *= a.width / l, n *= a.height / c;
    }
    const o = this.filmOffset;
    o !== 0 && (s += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
class $l extends ka {
  /**
   * Constructs a new orthographic camera.
   *
   * @param {number} [left=-1] - The left plane of the camera's frustum.
   * @param {number} [right=1] - The right plane of the camera's frustum.
   * @param {number} [top=1] - The top plane of the camera's frustum.
   * @param {number} [bottom=-1] - The bottom plane of the camera's frustum.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = -1, t = 1, n = 1, r = -1, s = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = s, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   * @see {@link PerspectiveCamera#setViewOffset}
   */
  setViewOffset(e, t, n, r, s, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = n - e, a = n + e, o = r + t, l = r - t;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += c * this.view.offsetX, a = s + c * this.view.width, o -= u * this.view.offsetY, l = o - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
const di = -90, hi = 1;
class uf extends Vt {
  /**
   * Constructs a new cube camera.
   *
   * @param {number} near - The camera's near plane.
   * @param {number} far - The camera's far plane.
   * @param {WebGLCubeRenderTarget} renderTarget - The cube render target.
   */
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new Kt(di, hi, e, t);
    r.layers = this.layers, this.add(r);
    const s = new Kt(di, hi, e, t);
    s.layers = this.layers, this.add(s);
    const a = new Kt(di, hi, e, t);
    a.layers = this.layers, this.add(a);
    const o = new Kt(di, hi, e, t);
    o.layers = this.layers, this.add(o);
    const l = new Kt(di, hi, e, t);
    l.layers = this.layers, this.add(l);
    const c = new Kt(di, hi, e, t);
    c.layers = this.layers, this.add(c);
  }
  /**
   * Must be called when the coordinate system of the cube camera is changed.
   */
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [n, r, s, a, o, l] = t;
    for (const c of t) this.remove(c);
    if (e === dn)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === zr)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const c of t)
      this.add(c), c.updateMatrixWorld();
  }
  /**
   * Calling this method will render the given scene with the given renderer
   * into the cube render target of the camera.
   *
   * @param {(Renderer|WebGLRenderer)} renderer - The renderer.
   * @param {Scene} scene - The scene to render.
   */
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, a, o, l, c, u] = this.children, d = e.getRenderTarget(), f = e.getActiveCubeFace(), p = e.getActiveMipmapLevel(), v = e.xr.enabled;
    e.xr.enabled = !1;
    const S = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1;
    let m = !1;
    e.isWebGLRenderer === !0 ? m = e.state.buffers.depth.getReversed() : m = e.reversedDepthBuffer, e.setRenderTarget(n, 0, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(n, 1, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 2, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 3, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, l), e.setRenderTarget(n, 4, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, c), n.texture.generateMipmaps = S, e.setRenderTarget(n, 5, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, u), e.setRenderTarget(d, f, p), e.xr.enabled = v, n.texture.needsPMREMUpdate = !0;
  }
}
class ff extends Kt {
  /**
   * Constructs a new array camera.
   *
   * @param {Array<PerspectiveCamera>} [array=[]] - An array of perspective sub cameras.
   */
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e;
  }
}
const Po = /* @__PURE__ */ new _t();
class df {
  /**
   * Constructs a new raycaster.
   *
   * @param {Vector3} origin - The origin vector where the ray casts from.
   * @param {Vector3} direction - The (normalized) direction vector that gives direction to the ray.
   * @param {number} [near=0] - All results returned are further away than near. Near can't be negative.
   * @param {number} [far=Infinity] - All results returned are closer than far. Far can't be lower than near.
   */
  constructor(e, t, n = 0, r = 1 / 0) {
    this.ray = new Fa(e, t), this.near = n, this.far = r, this.camera = null, this.layers = new Ua(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  /**
   * Updates the ray with a new origin and direction by copying the values from the arguments.
   *
   * @param {Vector3} origin - The origin vector where the ray casts from.
   * @param {Vector3} direction - The (normalized) direction vector that gives direction to the ray.
   */
  set(e, t) {
    this.ray.set(e, t);
  }
  /**
   * Uses the given coordinates and camera to compute a new origin and direction for the internal ray.
   *
   * @param {Vector2} coords - 2D coordinates of the mouse, in normalized device coordinates (NDC).
   * X and Y components should be between `-1` and `1`.
   * @param {Camera} camera - The camera from which the ray should originate.
   */
  setFromCamera(e, t) {
    t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(), this.camera = t) : t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, t.projectionMatrix.elements[14]).unproject(t), this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld), this.camera = t) : tt("Raycaster: Unsupported camera type: " + t.type);
  }
  /**
   * Uses the given WebXR controller to compute a new origin and direction for the internal ray.
   *
   * @param {WebXRController} controller - The controller to copy the position and direction from.
   * @return {Raycaster} A reference to this raycaster.
   */
  setFromXRController(e) {
    return Po.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Po), this;
  }
  /**
   * The intersection point of a raycaster intersection test.
   * @typedef {Object} Raycaster~Intersection
   * @property {number} distance - The distance from the ray's origin to the intersection point.
   * @property {number} distanceToRay -  Some 3D objects e.g. {@link Points} provide the distance of the
   * intersection to the nearest point on the ray. For other objects it will be `undefined`.
   * @property {Vector3} point - The intersection point, in world coordinates.
   * @property {Object} face - The face that has been intersected.
   * @property {number} faceIndex - The face index.
   * @property {Object3D} object - The 3D object that has been intersected.
   * @property {Vector2} uv - U,V coordinates at point of intersection.
   * @property {Vector2} uv1 - Second set of U,V coordinates at point of intersection.
   * @property {Vector3} normal - Interpolated normal vector at point of intersection.
   * @property {number} instanceId - The index number of the instance where the ray
   * intersects the {@link InstancedMesh}.
   */
  /**
   * Checks all intersection between the ray and the object with or without the
   * descendants. Intersections are returned sorted by distance, closest first.
   *
   * `Raycaster` delegates to the `raycast()` method of the passed 3D object, when
   * evaluating whether the ray intersects the object or not. This allows meshes to respond
   * differently to ray casting than lines or points.
   *
   * Note that for meshes, faces must be pointed towards the origin of the ray in order
   * to be detected; intersections of the ray passing through the back of a face will not
   * be detected. To raycast against both faces of an object, you'll want to set  {@link Material#side}
   * to `THREE.DoubleSide`.
   *
   * Note that a ray hitting a triangle mesh exactly along an edge shared by two faces may be
   * reported by both faces, resulting in two coincident intersections (identical point and
   * distance) in the returned array.
   *
   * @param {Object3D} object - The 3D object to check for intersection with the ray.
   * @param {boolean} [recursive=true] - If set to `true`, it also checks all descendants.
   * Otherwise it only checks intersection with the object.
   * @param {Array<Raycaster~Intersection>} [intersects=[]] The target array that holds the result of the method.
   * @return {Array<Raycaster~Intersection>} An array holding the intersection points.
   */
  intersectObject(e, t = !0, n = []) {
    return _a(e, this, n, t), n.sort(Lo), n;
  }
  /**
   * Checks all intersection between the ray and the objects with or without
   * the descendants. Intersections are returned sorted by distance, closest first.
   *
   * @param {Array<Object3D>} objects - The 3D objects to check for intersection with the ray.
   * @param {boolean} [recursive=true] - If set to `true`, it also checks all descendants.
   * Otherwise it only checks intersection with the object.
   * @param {Array<Raycaster~Intersection>} [intersects=[]] The target array that holds the result of the method.
   * @return {Array<Raycaster~Intersection>} An array holding the intersection points.
   */
  intersectObjects(e, t = !0, n = []) {
    for (let r = 0, s = e.length; r < s; r++)
      _a(e[r], this, n, t);
    return n.sort(Lo), n;
  }
}
function Lo(i, e) {
  return i.distance - e.distance;
}
function _a(i, e, t, n) {
  let r = !0;
  if (i.layers.test(e.layers) && i.raycast(e, t) === !1 && (r = !1), r === !0 && n === !0) {
    const s = i.children;
    for (let a = 0, o = s.length; a < o; a++)
      _a(s[a], e, t, !0);
  }
}
class Do {
  /**
   * Constructs a new spherical.
   *
   * @param {number} [radius=1] - The radius, or the Euclidean distance (straight-line distance) from the point to the origin.
   * @param {number} [phi=0] - The polar angle in radians from the y (up) axis.
   * @param {number} [theta=0] - The equator/azimuthal angle in radians around the y (up) axis.
   */
  constructor(e = 1, t = 0, n = 0) {
    this.radius = e, this.phi = t, this.theta = n;
  }
  /**
   * Sets the spherical components by copying the given values.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The polar angle.
   * @param {number} theta - The azimuthal angle.
   * @return {Spherical} A reference to this spherical.
   */
  set(e, t, n) {
    return this.radius = e, this.phi = t, this.theta = n, this;
  }
  /**
   * Copies the values of the given spherical to this instance.
   *
   * @param {Spherical} other - The spherical to copy.
   * @return {Spherical} A reference to this spherical.
   */
  copy(e) {
    return this.radius = e.radius, this.phi = e.phi, this.theta = e.theta, this;
  }
  /**
   * Restricts the polar angle [page:.phi phi] to be between `0.000001` and pi -
   * `0.000001`.
   *
   * @return {Spherical} A reference to this spherical.
   */
  makeSafe() {
    return this.phi = Ze(this.phi, 1e-6, Math.PI - 1e-6), this;
  }
  /**
   * Sets the spherical components from the given vector which is assumed to hold
   * Cartesian coordinates.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Spherical} A reference to this spherical.
   */
  setFromVector3(e) {
    return this.setFromCartesianCoords(e.x, e.y, e.z);
  }
  /**
   * Sets the spherical components from the given Cartesian coordinates.
   *
   * @param {number} x - The x value.
   * @param {number} y - The y value.
   * @param {number} z - The z value.
   * @return {Spherical} A reference to this spherical.
   */
  setFromCartesianCoords(e, t, n) {
    return this.radius = Math.sqrt(e * e + t * t + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(e, n), this.phi = Math.acos(Ze(t / this.radius, -1, 1))), this;
  }
  /**
   * Returns a new spherical with copied values from this instance.
   *
   * @return {Spherical} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
const Ya = class Ya {
  /**
   * Constructs a new 2x2 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   */
  constructor(e, t, n, r) {
    this.elements = [
      1,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r);
  }
  /**
   * Sets this matrix to the 2x2 identity matrix.
   *
   * @return {Matrix2} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix2} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 4; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} n11 - 1-1 matrix element.
   * @param {number} n12 - 1-2 matrix element.
   * @param {number} n21 - 2-1 matrix element.
   * @param {number} n22 - 2-2 matrix element.
   * @return {Matrix2} A reference to this matrix.
   */
  set(e, t, n, r) {
    const s = this.elements;
    return s[0] = e, s[2] = t, s[1] = n, s[3] = r, this;
  }
};
Ya.prototype.isMatrix2 = !0;
let Io = Ya;
class hf extends Fn {
  /**
   * Constructs a new controls instance.
   *
   * @param {Object3D} object - The object that is managed by the controls.
   * @param {?HTMLElement} domElement - The HTML element used for event listeners.
   */
  constructor(e, t = null) {
    super(), this.object = e, this.domElement = t, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  /**
   * Connects the controls to the DOM. This method has so called "side effects" since
   * it adds the module's event listeners to the DOM.
   *
   * @param {HTMLElement} element - The DOM element to connect to.
   */
  connect(e) {
    this.domElement !== null && this.disconnect(), this.domElement = e;
  }
  /**
   * Disconnects the controls from the DOM.
   */
  disconnect() {
  }
  /**
   * Call this method if you no longer want use to the controls. It frees all internal
   * resources and removes all event listeners.
   */
  dispose() {
  }
  /**
   * Controls should implement this method if they have to update their internal state
   * per simulation step.
   *
   * @param {number} [delta] - The time delta in seconds.
   */
  update() {
  }
}
function Uo(i, e, t, n) {
  const r = pf(n);
  switch (t) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case Fl:
      return i * e;
    case Bl:
      return i * e / r.components * r.byteLength;
    case wa:
      return i * e / r.components * r.byteLength;
    case $n:
      return i * e * 2 / r.components * r.byteLength;
    case Ra:
      return i * e * 2 / r.components * r.byteLength;
    case Ol:
      return i * e * 3 / r.components * r.byteLength;
    case Gt:
      return i * e * 4 / r.components * r.byteLength;
    case Ca:
      return i * e * 4 / r.components * r.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case Lr:
    case Dr:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Ir:
    case Ur:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case Gs:
    case Vs:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case ks:
    case Hs:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case Ws:
    case Xs:
    case qs:
    case Ks:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Ys:
    case Fr:
    case Zs:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case $s:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Js:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Qs:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case js:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case ea:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case ta:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case na:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case ia:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case ra:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case sa:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case aa:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case oa:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case la:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case ca:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case ua:
    case fa:
    case da:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case ha:
    case pa:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case Or:
    case ma:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${t} format.`
  );
}
function pf(i) {
  switch (i) {
    case Zt:
    case Dl:
      return { byteLength: 1, components: 1 };
    case qi:
    case Il:
    case mn:
      return { byteLength: 2, components: 1 };
    case Ta:
    case Aa:
      return { byteLength: 2, components: 4 };
    case pn:
    case Ea:
    case sn:
      return { byteLength: 4, components: 1 };
    case Ul:
    case Nl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: ba
} }));
typeof window < "u" && (window.__THREE__ ? Oe("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = ba);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function Jl() {
  let i = null, e = !1, t = null, n = null;
  function r(s, a) {
    n = i.requestAnimationFrame(r), t(s, a);
  }
  return {
    start: function() {
      e !== !0 && t !== null && i !== null && (n = i.requestAnimationFrame(r), e = !0);
    },
    stop: function() {
      i !== null && i.cancelAnimationFrame(n), e = !1;
    },
    setAnimationLoop: function(s) {
      t = s;
    },
    setContext: function(s) {
      i = s;
    }
  };
}
function mf(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(o, l) {
    const c = o.array, u = o.usage, d = c.byteLength, f = i.createBuffer();
    i.bindBuffer(l, f), i.bufferData(l, c, u), o.onUploadCallback();
    let p;
    if (c instanceof Float32Array)
      p = i.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array)
      p = i.HALF_FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? p = i.HALF_FLOAT : p = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      p = i.SHORT;
    else if (c instanceof Uint32Array)
      p = i.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      p = i.INT;
    else if (c instanceof Int8Array)
      p = i.BYTE;
    else if (c instanceof Uint8Array)
      p = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      p = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: f,
      type: p,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: o.version,
      size: d
    };
  }
  function n(o, l, c) {
    const u = l.array, d = l.updateRanges;
    if (i.bindBuffer(c, o), d.length === 0)
      i.bufferSubData(c, 0, u);
    else {
      d.sort((p, v) => p.start - v.start);
      let f = 0;
      for (let p = 1; p < d.length; p++) {
        const v = d[f], S = d[p];
        S.start <= v.start + v.count + 1 ? v.count = Math.max(
          v.count,
          S.start + S.count - v.start
        ) : (++f, d[f] = S);
      }
      d.length = f + 1;
      for (let p = 0, v = d.length; p < v; p++) {
        const S = d[p];
        i.bufferSubData(
          c,
          S.start * u.BYTES_PER_ELEMENT,
          u,
          S.start,
          S.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function r(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function s(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = e.get(o);
    l && (i.deleteBuffer(l.buffer), e.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      const u = e.get(o);
      (!u || u.version < o.version) && e.set(o, {
        buffer: o.buffer,
        type: o.type,
        bytesPerElement: o.elementSize,
        version: o.version
      });
      return;
    }
    const c = e.get(o);
    if (c === void 0)
      e.set(o, t(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return {
    get: r,
    remove: s,
    update: a
  };
}
var gf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, _f = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, vf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, xf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Mf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Sf = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, yf = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, bf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Ef = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, Tf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Af = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, wf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Rf = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Cf = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Pf = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Lf = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Df = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, If = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Uf = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Nf = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, Ff = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, Of = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, Bf = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, zf = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, kf = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Gf = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, Hf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Vf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Wf = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Xf = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Yf = "gl_FragColor = linearToOutputTexel( gl_FragColor );", qf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Kf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, Zf = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`, $f = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Jf = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Qf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, jf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, ed = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, td = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, nd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, id = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, rd = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, sd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, ad = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, od = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`, ld = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`, cd = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, ud = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, fd = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, dd = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, hd = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, pd = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, md = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, gd = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, _d = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, vd = `#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, xd = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Md = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Sd = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, yd = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, bd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Ed = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Td = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Ad = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, wd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Rd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Cd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Pd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Ld = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Dd = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Id = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Ud = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Nd = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Fd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Od = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Bd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, zd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, kd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Gd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Hd = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Vd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Wd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Xd = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, Yd = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, qd = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Kd = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Zd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, $d = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Jd = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Qd = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, jd = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, eh = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, th = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, nh = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, ih = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, rh = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, sh = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, ah = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, oh = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, lh = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, ch = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, uh = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, fh = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, dh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, hh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, ph = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, mh = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const gh = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, _h = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, vh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, xh = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Mh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Sh = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, yh = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, bh = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Eh = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Th = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, Ah = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, wh = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Rh = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Ch = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Ph = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Lh = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Dh = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ih = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Uh = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Nh = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Fh = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Oh = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Bh = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, zh = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, kh = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Gh = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Hh = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Vh = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Wh = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Xh = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Yh = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, qh = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Kh = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Zh = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ye = {
  alphahash_fragment: gf,
  alphahash_pars_fragment: _f,
  alphamap_fragment: vf,
  alphamap_pars_fragment: xf,
  alphatest_fragment: Mf,
  alphatest_pars_fragment: Sf,
  aomap_fragment: yf,
  aomap_pars_fragment: bf,
  batching_pars_vertex: Ef,
  batching_vertex: Tf,
  begin_vertex: Af,
  beginnormal_vertex: wf,
  bsdfs: Rf,
  iridescence_fragment: Cf,
  bumpmap_pars_fragment: Pf,
  clipping_planes_fragment: Lf,
  clipping_planes_pars_fragment: Df,
  clipping_planes_pars_vertex: If,
  clipping_planes_vertex: Uf,
  color_fragment: Nf,
  color_pars_fragment: Ff,
  color_pars_vertex: Of,
  color_vertex: Bf,
  common: zf,
  cube_uv_reflection_fragment: kf,
  defaultnormal_vertex: Gf,
  displacementmap_pars_vertex: Hf,
  displacementmap_vertex: Vf,
  emissivemap_fragment: Wf,
  emissivemap_pars_fragment: Xf,
  colorspace_fragment: Yf,
  colorspace_pars_fragment: qf,
  envmap_fragment: Kf,
  envmap_common_pars_fragment: Zf,
  envmap_pars_fragment: $f,
  envmap_pars_vertex: Jf,
  envmap_physical_pars_fragment: ld,
  envmap_vertex: Qf,
  fog_vertex: jf,
  fog_pars_vertex: ed,
  fog_fragment: td,
  fog_pars_fragment: nd,
  gradientmap_pars_fragment: id,
  lightmap_pars_fragment: rd,
  lights_lambert_fragment: sd,
  lights_lambert_pars_fragment: ad,
  lights_pars_begin: od,
  lights_toon_fragment: cd,
  lights_toon_pars_fragment: ud,
  lights_phong_fragment: fd,
  lights_phong_pars_fragment: dd,
  lights_physical_fragment: hd,
  lights_physical_pars_fragment: pd,
  lights_fragment_begin: md,
  lights_fragment_maps: gd,
  lights_fragment_end: _d,
  lightprobes_pars_fragment: vd,
  logdepthbuf_fragment: xd,
  logdepthbuf_pars_fragment: Md,
  logdepthbuf_pars_vertex: Sd,
  logdepthbuf_vertex: yd,
  map_fragment: bd,
  map_pars_fragment: Ed,
  map_particle_fragment: Td,
  map_particle_pars_fragment: Ad,
  metalnessmap_fragment: wd,
  metalnessmap_pars_fragment: Rd,
  morphinstance_vertex: Cd,
  morphcolor_vertex: Pd,
  morphnormal_vertex: Ld,
  morphtarget_pars_vertex: Dd,
  morphtarget_vertex: Id,
  normal_fragment_begin: Ud,
  normal_fragment_maps: Nd,
  normal_pars_fragment: Fd,
  normal_pars_vertex: Od,
  normal_vertex: Bd,
  normalmap_pars_fragment: zd,
  clearcoat_normal_fragment_begin: kd,
  clearcoat_normal_fragment_maps: Gd,
  clearcoat_pars_fragment: Hd,
  iridescence_pars_fragment: Vd,
  opaque_fragment: Wd,
  packing: Xd,
  premultiplied_alpha_fragment: Yd,
  project_vertex: qd,
  dithering_fragment: Kd,
  dithering_pars_fragment: Zd,
  roughnessmap_fragment: $d,
  roughnessmap_pars_fragment: Jd,
  shadowmap_pars_fragment: Qd,
  shadowmap_pars_vertex: jd,
  shadowmap_vertex: eh,
  shadowmask_pars_fragment: th,
  skinbase_vertex: nh,
  skinning_pars_vertex: ih,
  skinning_vertex: rh,
  skinnormal_vertex: sh,
  specularmap_fragment: ah,
  specularmap_pars_fragment: oh,
  tonemapping_fragment: lh,
  tonemapping_pars_fragment: ch,
  transmission_fragment: uh,
  transmission_pars_fragment: fh,
  uv_pars_fragment: dh,
  uv_pars_vertex: hh,
  uv_vertex: ph,
  worldpos_vertex: mh,
  background_vert: gh,
  background_frag: _h,
  backgroundCube_vert: vh,
  backgroundCube_frag: xh,
  cube_vert: Mh,
  cube_frag: Sh,
  depth_vert: yh,
  depth_frag: bh,
  distance_vert: Eh,
  distance_frag: Th,
  equirect_vert: Ah,
  equirect_frag: wh,
  linedashed_vert: Rh,
  linedashed_frag: Ch,
  meshbasic_vert: Ph,
  meshbasic_frag: Lh,
  meshlambert_vert: Dh,
  meshlambert_frag: Ih,
  meshmatcap_vert: Uh,
  meshmatcap_frag: Nh,
  meshnormal_vert: Fh,
  meshnormal_frag: Oh,
  meshphong_vert: Bh,
  meshphong_frag: zh,
  meshphysical_vert: kh,
  meshphysical_frag: Gh,
  meshtoon_vert: Hh,
  meshtoon_frag: Vh,
  points_vert: Wh,
  points_frag: Xh,
  shadow_vert: Yh,
  shadow_frag: qh,
  sprite_vert: Kh,
  sprite_frag: Zh
}, he = {
  common: {
    diffuse: { value: /* @__PURE__ */ new nt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new ke() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ke() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new ke() },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 },
    // basic, lambert, phong
    dfgLUT: { value: null }
    // DFG LUT for physically-based rendering
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new ke() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new ke() },
    normalScale: { value: /* @__PURE__ */ new De(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new ke() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new nt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    sunLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    sunLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    sunShadowMatrix: { value: [] },
    sunShadowCascade: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null },
    probesSH: { value: null },
    probesMin: { value: /* @__PURE__ */ new k() },
    probesMax: { value: /* @__PURE__ */ new k() },
    probesResolution: { value: /* @__PURE__ */ new k() }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new nt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ke() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new ke() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new nt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new De(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new ke() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ke() },
    alphaTest: { value: 0 }
  }
}, un = {
  basic: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.specularmap,
      he.envmap,
      he.aomap,
      he.lightmap,
      he.fog
    ]),
    vertexShader: Ye.meshbasic_vert,
    fragmentShader: Ye.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.specularmap,
      he.envmap,
      he.aomap,
      he.lightmap,
      he.emissivemap,
      he.bumpmap,
      he.normalmap,
      he.displacementmap,
      he.fog,
      he.lights,
      {
        emissive: { value: /* @__PURE__ */ new nt(0) },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ye.meshlambert_vert,
    fragmentShader: Ye.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.specularmap,
      he.envmap,
      he.aomap,
      he.lightmap,
      he.emissivemap,
      he.bumpmap,
      he.normalmap,
      he.displacementmap,
      he.fog,
      he.lights,
      {
        emissive: { value: /* @__PURE__ */ new nt(0) },
        specular: { value: /* @__PURE__ */ new nt(1118481) },
        shininess: { value: 30 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ye.meshphong_vert,
    fragmentShader: Ye.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.envmap,
      he.aomap,
      he.lightmap,
      he.emissivemap,
      he.bumpmap,
      he.normalmap,
      he.displacementmap,
      he.roughnessmap,
      he.metalnessmap,
      he.fog,
      he.lights,
      {
        emissive: { value: /* @__PURE__ */ new nt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ye.meshphysical_vert,
    fragmentShader: Ye.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.aomap,
      he.lightmap,
      he.emissivemap,
      he.bumpmap,
      he.normalmap,
      he.displacementmap,
      he.gradientmap,
      he.fog,
      he.lights,
      {
        emissive: { value: /* @__PURE__ */ new nt(0) }
      }
    ]),
    vertexShader: Ye.meshtoon_vert,
    fragmentShader: Ye.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.bumpmap,
      he.normalmap,
      he.displacementmap,
      he.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Ye.meshmatcap_vert,
    fragmentShader: Ye.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Dt([
      he.points,
      he.fog
    ]),
    vertexShader: Ye.points_vert,
    fragmentShader: Ye.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Ye.linedashed_vert,
    fragmentShader: Ye.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.displacementmap
    ]),
    vertexShader: Ye.depth_vert,
    fragmentShader: Ye.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.bumpmap,
      he.normalmap,
      he.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ye.meshnormal_vert,
    fragmentShader: Ye.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Dt([
      he.sprite,
      he.fog
    ]),
    vertexShader: Ye.sprite_vert,
    fragmentShader: Ye.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new ke() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Ye.background_vert,
    fragmentShader: Ye.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new ke() }
    },
    vertexShader: Ye.backgroundCube_vert,
    fragmentShader: Ye.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Ye.cube_vert,
    fragmentShader: Ye.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Ye.equirect_vert,
    fragmentShader: Ye.equirect_frag
  },
  distance: {
    uniforms: /* @__PURE__ */ Dt([
      he.common,
      he.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new k() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Ye.distance_vert,
    fragmentShader: Ye.distance_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Dt([
      he.lights,
      he.fog,
      {
        color: { value: /* @__PURE__ */ new nt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ye.shadow_vert,
    fragmentShader: Ye.shadow_frag
  }
};
un.physical = {
  uniforms: /* @__PURE__ */ Dt([
    un.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new ke() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new ke() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new De(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new ke() },
      dispersion: { value: 0 },
      retroreflectivity: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new ke() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new ke() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new nt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new ke() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new ke() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new ke() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new De() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new ke() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new nt(0) },
      specularColor: { value: /* @__PURE__ */ new nt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new ke() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new ke() },
      anisotropyVector: { value: /* @__PURE__ */ new De() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new ke() }
    }
  ]),
  vertexShader: Ye.meshphysical_vert,
  fragmentShader: Ye.meshphysical_frag
};
const br = { r: 0, b: 0, g: 0 }, $h = /* @__PURE__ */ new _t(), Ql = /* @__PURE__ */ new ke();
Ql.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Jh(i, e, t, n, r, s) {
  const a = new nt(0);
  let o = r === !0 ? 0 : 1, l, c, u = null, d = 0, f = null;
  function p(E) {
    let U = E.isScene === !0 ? E.background : null;
    if (U && U.isTexture) {
      const M = E.backgroundBlurriness > 0;
      U = e.get(U, M);
    }
    return U;
  }
  function v(E) {
    let U = !1;
    const M = p(E);
    M === null ? m(a, o) : M && M.isColor && (m(M, 1), U = !0);
    const y = i.xr.getEnvironmentBlendMode();
    y === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, s) : y === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, s), (i.autoClear || U) && (t.buffers.depth.setTest(!0), t.buffers.depth.setMask(!0), t.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function S(E, U) {
    const M = p(U);
    M && (M.isCubeTexture || M.mapping === Xr) ? (c === void 0 && (c = new Jt(
      new Qn(1, 1, 1),
      new Nt({
        name: "BackgroundCubeMaterial",
        uniforms: Ci(un.backgroundCube.uniforms),
        vertexShader: un.backgroundCube.vertexShader,
        fragmentShader: un.backgroundCube.fragmentShader,
        side: Bt,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(y, b, R) {
      this.matrixWorld.copyPosition(R.matrixWorld);
    }, Object.defineProperty(c.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), n.update(c)), c.material.uniforms.envMap.value = M, c.material.uniforms.backgroundBlurriness.value = U.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = U.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4($h.makeRotationFromEuler(U.backgroundRotation)).transpose(), M.isCubeTexture && M.isRenderTargetTexture === !1 && c.material.uniforms.backgroundRotation.value.premultiply(Ql), c.material.toneMapped = Qe.getTransfer(M.colorSpace) !== at, (u !== M || d !== M.version || f !== i.toneMapping) && (c.material.needsUpdate = !0, u = M, d = M.version, f = i.toneMapping), c.layers.enableAll(), E.unshift(c, c.geometry, c.material, 0, 0, null)) : M && M.isTexture && (l === void 0 && (l = new Jt(
      new Qi(2, 2),
      new Nt({
        name: "BackgroundMaterial",
        uniforms: Ci(un.background.uniforms),
        vertexShader: un.background.vertexShader,
        fragmentShader: un.background.fragmentShader,
        side: Kn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), n.update(l)), l.material.uniforms.t2D.value = M, l.material.uniforms.backgroundIntensity.value = U.backgroundIntensity, l.material.toneMapped = Qe.getTransfer(M.colorSpace) !== at, M.matrixAutoUpdate === !0 && M.updateMatrix(), l.material.uniforms.uvTransform.value.copy(M.matrix), (u !== M || d !== M.version || f !== i.toneMapping) && (l.material.needsUpdate = !0, u = M, d = M.version, f = i.toneMapping), l.layers.enableAll(), E.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function m(E, U) {
    E.getRGB(br, Zl(i)), t.buffers.color.setClear(br.r, br.g, br.b, U, s);
  }
  function h() {
    c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(E, U = 1) {
      a.set(E), o = U, m(a, o);
    },
    getClearAlpha: function() {
      return o;
    },
    setClearAlpha: function(E) {
      o = E, m(a, o);
    },
    render: v,
    addToRenderList: S,
    dispose: h
  };
}
function Qh(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, r = f(null);
  let s = r, a = !1;
  function o(C, P, N, L, z) {
    let V = !1;
    const I = d(C, L, N, P);
    s !== I && (s = I, c(s.object)), V = p(C, L, N, z), V && v(C, L, N, z), z !== null && e.update(z, i.ELEMENT_ARRAY_BUFFER), (V || a) && (a = !1, M(C, P, N, L), z !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(z).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(C) {
    return i.bindVertexArray(C);
  }
  function u(C) {
    return i.deleteVertexArray(C);
  }
  function d(C, P, N, L) {
    const z = L.wireframe === !0;
    let V = n[P.id];
    V === void 0 && (V = {}, n[P.id] = V);
    const I = C.isInstancedMesh === !0 ? C.id : 0;
    let q = V[I];
    q === void 0 && (q = {}, V[I] = q);
    let W = q[N.id];
    W === void 0 && (W = {}, q[N.id] = W);
    let G = W[z];
    return G === void 0 && (G = f(l()), W[z] = G), G;
  }
  function f(C) {
    const P = [], N = [], L = [];
    for (let z = 0; z < t; z++)
      P[z] = 0, N[z] = 0, L[z] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: P,
      enabledAttributes: N,
      attributeDivisors: L,
      object: C,
      attributes: {},
      index: null
    };
  }
  function p(C, P, N, L) {
    const z = s.attributes, V = P.attributes;
    let I = 0;
    const q = N.getAttributes();
    for (const W in q)
      if (q[W].location >= 0) {
        const Z = z[W];
        let pe = V[W];
        if (pe === void 0 && (W === "instanceMatrix" && C.instanceMatrix && (pe = C.instanceMatrix), W === "instanceColor" && C.instanceColor && (pe = C.instanceColor)), Z === void 0 || Z.attribute !== pe || pe && Z.data !== pe.data) return !0;
        I++;
      }
    return s.attributesNum !== I || s.index !== L;
  }
  function v(C, P, N, L) {
    const z = {}, V = P.attributes;
    let I = 0;
    const q = N.getAttributes();
    for (const W in q)
      if (q[W].location >= 0) {
        let Z = V[W];
        Z === void 0 && (W === "instanceMatrix" && C.instanceMatrix && (Z = C.instanceMatrix), W === "instanceColor" && C.instanceColor && (Z = C.instanceColor));
        const pe = {};
        pe.attribute = Z, Z && Z.data && (pe.data = Z.data), z[W] = pe, I++;
      }
    s.attributes = z, s.attributesNum = I, s.index = L;
  }
  function S() {
    const C = s.newAttributes;
    for (let P = 0, N = C.length; P < N; P++)
      C[P] = 0;
  }
  function m(C) {
    h(C, 0);
  }
  function h(C, P) {
    const N = s.newAttributes, L = s.enabledAttributes, z = s.attributeDivisors;
    N[C] = 1, L[C] === 0 && (i.enableVertexAttribArray(C), L[C] = 1), z[C] !== P && (i.vertexAttribDivisor(C, P), z[C] = P);
  }
  function E() {
    const C = s.newAttributes, P = s.enabledAttributes;
    for (let N = 0, L = P.length; N < L; N++)
      P[N] !== C[N] && (i.disableVertexAttribArray(N), P[N] = 0);
  }
  function U(C, P, N, L, z, V, I) {
    I === !0 ? i.vertexAttribIPointer(C, P, N, z, V) : i.vertexAttribPointer(C, P, N, L, z, V);
  }
  function M(C, P, N, L) {
    S();
    const z = L.attributes, V = N.getAttributes(), I = P.defaultAttributeValues;
    for (const q in V) {
      const W = V[q];
      if (W.location >= 0) {
        let G = z[q];
        if (G === void 0 && (q === "instanceMatrix" && C.instanceMatrix && (G = C.instanceMatrix), q === "instanceColor" && C.instanceColor && (G = C.instanceColor)), G !== void 0) {
          const Z = G.normalized, pe = G.itemSize, xe = e.get(G);
          if (xe === void 0) continue;
          const Ge = xe.buffer, ye = xe.type, Be = xe.bytesPerElement, Q = ye === i.INT || ye === i.UNSIGNED_INT || G.gpuType === Ea;
          if (G.isInterleavedBufferAttribute) {
            const J = G.data, se = J.stride, Te = G.offset;
            if (J.isInstancedInterleavedBuffer) {
              for (let oe = 0; oe < W.locationSize; oe++)
                h(W.location + oe, J.meshPerAttribute);
              C.isInstancedMesh !== !0 && L._maxInstanceCount === void 0 && (L._maxInstanceCount = J.meshPerAttribute * J.count);
            } else
              for (let oe = 0; oe < W.locationSize; oe++)
                m(W.location + oe);
            i.bindBuffer(i.ARRAY_BUFFER, Ge);
            for (let oe = 0; oe < W.locationSize; oe++)
              U(
                W.location + oe,
                pe / W.locationSize,
                ye,
                Z,
                se * Be,
                (Te + pe / W.locationSize * oe) * Be,
                Q
              );
          } else {
            if (G.isInstancedBufferAttribute) {
              for (let J = 0; J < W.locationSize; J++)
                h(W.location + J, G.meshPerAttribute);
              C.isInstancedMesh !== !0 && L._maxInstanceCount === void 0 && (L._maxInstanceCount = G.meshPerAttribute * G.count);
            } else
              for (let J = 0; J < W.locationSize; J++)
                m(W.location + J);
            i.bindBuffer(i.ARRAY_BUFFER, Ge);
            for (let J = 0; J < W.locationSize; J++)
              U(
                W.location + J,
                pe / W.locationSize,
                ye,
                Z,
                pe * Be,
                pe / W.locationSize * J * Be,
                Q
              );
          }
        } else if (I !== void 0) {
          const Z = I[q];
          if (Z !== void 0)
            switch (Z.length) {
              case 2:
                i.vertexAttrib2fv(W.location, Z);
                break;
              case 3:
                i.vertexAttrib3fv(W.location, Z);
                break;
              case 4:
                i.vertexAttrib4fv(W.location, Z);
                break;
              default:
                i.vertexAttrib1fv(W.location, Z);
            }
        }
      }
    }
    E();
  }
  function y() {
    T();
    for (const C in n) {
      const P = n[C];
      for (const N in P) {
        const L = P[N];
        for (const z in L) {
          const V = L[z];
          for (const I in V)
            u(V[I].object), delete V[I];
          delete L[z];
        }
      }
      delete n[C];
    }
  }
  function b(C) {
    if (n[C.id] === void 0) return;
    const P = n[C.id];
    for (const N in P) {
      const L = P[N];
      for (const z in L) {
        const V = L[z];
        for (const I in V)
          u(V[I].object), delete V[I];
        delete L[z];
      }
    }
    delete n[C.id];
  }
  function R(C) {
    for (const P in n) {
      const N = n[P];
      for (const L in N) {
        const z = N[L];
        if (z[C.id] === void 0) continue;
        const V = z[C.id];
        for (const I in V)
          u(V[I].object), delete V[I];
        delete z[C.id];
      }
    }
  }
  function _(C) {
    for (const P in n) {
      const N = n[P], L = C.isInstancedMesh === !0 ? C.id : 0, z = N[L];
      if (z !== void 0) {
        for (const V in z) {
          const I = z[V];
          for (const q in I)
            u(I[q].object), delete I[q];
          delete z[V];
        }
        delete N[L], Object.keys(N).length === 0 && delete n[P];
      }
    }
  }
  function T() {
    D(), a = !0, s !== r && (s = r, c(s.object));
  }
  function D() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return {
    setup: o,
    reset: T,
    resetDefaultState: D,
    dispose: y,
    releaseStatesOfGeometry: b,
    releaseStatesOfObject: _,
    releaseStatesOfProgram: R,
    initAttributes: S,
    enableAttribute: m,
    disableUnusedAttributes: E
  };
}
function jh(i, e, t) {
  let n;
  function r(l) {
    n = l;
  }
  function s(l, c) {
    i.drawArrays(n, l, c), t.update(c, n, 1);
  }
  function a(l, c, u) {
    u !== 0 && (i.drawArraysInstanced(n, l, c, u), t.update(c, n, u));
  }
  function o(l, c, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, c, 0, u);
    let f = 0;
    for (let p = 0; p < u; p++)
      f += c[p];
    t.update(f, n, 1);
  }
  this.setMode = r, this.render = s, this.renderInstances = a, this.renderMultiDraw = o;
}
function ep(i, e, t, n) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const R = e.get("EXT_texture_filter_anisotropic");
      r = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function a(R) {
    return !(R !== Gt && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    const _ = R === mn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(R !== Zt && R !== sn && !_ && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function l(R) {
    if (R === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      R = "mediump";
    }
    return R === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp";
  const u = l(c);
  u !== c && (Oe("WebGLRenderer:", c, "not supported, using", u, "instead."), c = u);
  const d = t.logarithmicDepthBuffer === !0, f = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control");
  t.reversedDepthBuffer === !0 && f === !1 && Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");
  const p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), S = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), h = i.getParameter(i.MAX_VERTEX_ATTRIBS), E = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), U = i.getParameter(i.MAX_VARYING_VECTORS), M = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), y = i.getParameter(i.MAX_SAMPLES), b = i.getParameter(i.SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: s,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: d,
    reversedDepthBuffer: f,
    maxTextures: p,
    maxVertexTextures: v,
    maxTextureSize: S,
    maxCubemapSize: m,
    maxAttributes: h,
    maxVertexUniforms: E,
    maxVaryings: U,
    maxFragmentUniforms: M,
    maxSamples: y,
    samples: b
  };
}
function tp(i) {
  const e = this;
  let t = null, n = 0, r = !1, s = !1;
  const a = new Sn(), o = new ke(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(d, f) {
    const p = d.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || r;
    return r = f, n = d.length, p;
  }, this.beginShadows = function() {
    s = !0, u(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(d, f) {
    t = u(d, f, 0);
  }, this.setState = function(d, f, p) {
    const v = d.clippingPlanes, S = d.clipIntersection, m = d.clipShadows, h = i.get(d);
    if (!r || v === null || v.length === 0 || s && !m)
      s ? u(null) : c();
    else {
      const E = s ? 0 : n, U = E * 4;
      let M = h.clippingState || null;
      l.value = M, M = u(v, f, U, p);
      for (let y = 0; y !== U; ++y)
        M[y] = t[y];
      h.clippingState = M, this.numIntersection = S ? this.numPlanes : 0, this.numPlanes += E;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function u(d, f, p, v) {
    const S = d !== null ? d.length : 0;
    let m = null;
    if (S !== 0) {
      if (m = l.value, v !== !0 || m === null) {
        const h = p + S * 4, E = f.matrixWorldInverse;
        o.getNormalMatrix(E), (m === null || m.length < h) && (m = new Float32Array(h));
        for (let U = 0, M = p; U !== S; ++U, M += 4)
          a.copy(d[U]).applyMatrix4(E, o), a.normal.toArray(m, M), m[M + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return e.numPlanes = S, e.numIntersection = 0, m;
  }
}
const Mi = 4, np = 6, ip = 20, rp = 256, Oi = /* @__PURE__ */ new $l(), No = /* @__PURE__ */ new nt();
let bs = null, Es = 0, Ts = 0, As = !1;
const sp = /* @__PURE__ */ new k(), Hn = /* @__PURE__ */ new k();
class Fo {
  /**
   * Constructs a new PMREM generator.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   */
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._sizeLods = [], this._lodMeshes = [], this._backgroundBox = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null;
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety.
   *
   * @param {Scene} scene - The scene to be captured.
   * @param {number} [sigma=0] - The blur radius in radians.
   * @param {number} [near=0.1] - The near plane distance.
   * @param {number} [far=100] - The far plane distance.
   * @param {Object} [options={}] - The configuration options.
   * @param {number} [options.size=256] - The texture size of the PMREM.
   * @param {Vector3} [options.position=origin] - The position of the internal cube camera that renders the scene.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromScene(e, t = 0, n = 0.1, r = 100, s = {}) {
    const {
      size: a = 256,
      position: o = sp
    } = s;
    bs = this._renderer.getRenderTarget(), Es = this._renderer.getActiveCubeFace(), Ts = this._renderer.getActiveMipmapLevel(), As = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(a);
    const l = this._allocateTargets();
    return l.depthBuffer = !0, this._sceneToCubeUV(e, n, r, l, o), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l), l;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512), as this matches best
   * with the 256 x 256 cubemap output. The minimum supported input image size
   * is 64 x 32.
   *
   * @param {Texture} equirectangular - The equirectangular texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256, as this matches best
   * with the 256 x 256 cubemap output. The minimum supported input cube
   * size is 16 x 16 per face.
   *
   * @param {Texture} cubemap - The cubemap texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = zo(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Bo(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._backgroundBox !== null && (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose());
  }
  // private interface
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodMeshes.length; e++)
      this._lodMeshes[e].geometry.dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(bs, Es, Ts), this._renderer.xr.enabled = As, e.scissorTest = !1, pi(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === Zn || e.mapping === Ai ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), bs = this._renderer.getRenderTarget(), Es = this._renderer.getActiveCubeFace(), Ts = this._renderer.getActiveMipmapLevel(), As = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
      magFilter: Et,
      minFilter: Et,
      generateMipmaps: !1,
      type: mn,
      format: Gt,
      colorSpace: wi,
      depthBuffer: !1
    }, r = Oo(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Oo(e, t, n);
      const { _lodMax: s } = this;
      ({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods } = ap(s)), this._blurMaterial = lp(s, e, t), this._ggxMaterial = op(s, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new Jt(new At(), e);
    this._renderer.compile(t, Oi);
  }
  _sceneToCubeUV(e, t, n, r, s) {
    const l = new Kt(90, 1, t, n), c = [1, -1, 1, 1, 1, 1], u = [1, 1, 1, -1, -1, -1], d = this._renderer, f = d.autoClear, p = d.toneMapping;
    d.getClearColor(No), d.toneMapping = hn, d.autoClear = !1, d.state.buffers.depth.getReversed() && (d.setRenderTarget(r), d.clearDepth(), d.setRenderTarget(null)), this._backgroundBox === null && (this._backgroundBox = new Jt(
      new Qn(),
      new Xl({
        name: "PMREM.Background",
        side: Bt,
        depthWrite: !1,
        depthTest: !1
      })
    ));
    const S = this._backgroundBox, m = S.material;
    let h = !1;
    const E = e.background;
    E ? E.isColor && (m.color.copy(E), e.background = null, h = !0) : (m.color.copy(No), h = !0);
    for (let U = 0; U < 6; U++) {
      const M = U % 3;
      M === 0 ? (l.up.set(0, c[U], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x + u[U], s.y, s.z)) : M === 1 ? (l.up.set(0, 0, c[U]), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y + u[U], s.z)) : (l.up.set(0, c[U], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y, s.z + u[U]));
      const y = this._cubeSize;
      pi(r, M * y, U > 2 ? y : 0, y, y), d.setRenderTarget(r), h && d.render(S, l), d.render(e, l);
    }
    d.toneMapping = p, d.autoClear = f, e.background = E;
  }
  _textureToCubeUV(e, t) {
    const n = this._renderer, r = e.mapping === Zn || e.mapping === Ai;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = zo()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Bo());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, a = this._lodMeshes[0];
    a.material = s;
    const o = s.uniforms;
    o.envMap.value = e;
    const l = this._cubeSize;
    pi(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(a, Oi);
  }
  _applyPMREM(e) {
    const t = this._renderer, n = t.autoClear;
    t.autoClear = !1;
    const r = this._lodMeshes.length;
    for (let s = 1; s < r; s++)
      this._applyGGXFilter(e, s - 1, s);
    t.autoClear = n;
  }
  /**
   * Applies GGX VNDF importance sampling filter to generate a prefiltered environment map.
   * Uses Monte Carlo integration with VNDF importance sampling to accurately represent the
   * GGX BRDF for physically-based rendering. Reads from the previous LOD level and
   * applies incremental roughness filtering to avoid over-blurring.
   *
   * @private
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn - Source LOD level to read from
   * @param {number} lodOut - Target LOD level to write to
   */
  _applyGGXFilter(e, t, n) {
    const r = this._renderer, s = this._pingPongRenderTarget, a = this._ggxMaterial, o = this._lodMeshes[n];
    o.material = a;
    const l = a.uniforms, c = n / (this._lodMeshes.length - 1), u = t / (this._lodMeshes.length - 1), d = Math.sqrt(c * c - u * u), f = c * 1.25, p = d * f, { _lodMax: v } = this, S = this._sizeLods[n], m = 3 * S * (n > v - Mi ? n - v + Mi : 0), h = 4 * (this._cubeSize - S);
    l.envMap.value = e.texture, l.roughness.value = p, l.mipInt.value = v - t, pi(s, m, h, 3 * S, 2 * S), r.setRenderTarget(s), r.render(o, Oi), l.envMap.value = s.texture, l.roughness.value = 0, l.mipInt.value = v - n, pi(e, m, h, 3 * S, 2 * S), r.setRenderTarget(e), r.render(o, Oi);
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Each pass importance-samples
   * the Gaussian along a spiral kernel (Golden Angle), which distributes samples
   * isotropically on the sphere (no pole artifacts).
   *
   * Used for initial scene blur in fromScene() method when sigma > 0.
   *
   * @private
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn
   * @param {number} lodOut
   * @param {number} sigma
   */
  _blur(e, t, n, r) {
    const s = this._pingPongRenderTarget, a = Math.min(r, Math.PI) / Math.SQRT2;
    this._blurPass(e, s, t, n, a), this._blurPass(s, e, n, n, a);
  }
  _blurPass(e, t, n, r, s) {
    const a = this._renderer, o = this._blurMaterial, l = this._lodMeshes[r];
    l.material = o;
    const c = o.uniforms;
    c.envMap.value = e.texture, c.sigma.value = s, c.mipInt.value = this._lodMax - n;
    const u = this._sizeLods[r], d = 3 * u * (r > this._lodMax - Mi ? r - this._lodMax + Mi : 0), f = 4 * (this._cubeSize - u);
    pi(t, d, f, 3 * u, 2 * u), a.setRenderTarget(t), a.render(l, Oi);
  }
}
function ap(i) {
  const e = [], t = [];
  let n = i;
  const r = i - Mi + 1 + np;
  for (let s = 0; s < r; s++) {
    const a = Math.pow(2, n);
    e.push(a);
    const o = 1 / (a - 2), l = -o, c = 1 + o, u = [l, l, c, l, c, c, l, l, c, c, l, c], d = 6, f = 6, p = 3, v = new Float32Array(p * f * d), S = new Float32Array(p * f * d);
    for (let h = 0; h < d; h++) {
      const E = h % 3 * 2 / 3 - 1, U = h > 2 ? 0 : -1, M = [
        E,
        U,
        0,
        E + 2 / 3,
        U,
        0,
        E + 2 / 3,
        U + 1,
        0,
        E,
        U,
        0,
        E + 2 / 3,
        U + 1,
        0,
        E,
        U + 1,
        0
      ];
      v.set(M, p * f * h);
      for (let y = 0; y < f; y++) {
        const b = u[y * 2] * 2 - 1, R = u[y * 2 + 1] * 2 - 1;
        h === 0 ? Hn.set(1, R, b) : h === 1 ? Hn.set(-b, 1, -R) : h === 2 ? Hn.set(-b, R, 1) : h === 3 ? Hn.set(-1, R, -b) : h === 4 ? Hn.set(-b, -1, R) : Hn.set(b, R, -1), Hn.toArray(S, (h * f + y) * p);
      }
    }
    const m = new At();
    m.setAttribute("position", new It(v, p)), m.setAttribute("outputDirection", new It(S, p)), t.push(new Jt(m, null)), n > Mi && n--;
  }
  return { lodMeshes: t, sizeLods: e };
}
function Oo(i, e, t) {
  const n = new Tt(i, e, t);
  return n.texture.mapping = Xr, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function pi(i, e, t, n, r) {
  i.viewport.set(e, t, n, r), i.scissor.set(e, t, n, r);
}
function op(i, e, t) {
  return new Nt({
    name: "PMREMGGXConvolution",
    defines: {
      GGX_SAMPLES: rp,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      roughness: { value: 0 },
      mipInt: { value: 0 }
    },
    vertexShader: qr(),
    fragmentShader: (
      /* glsl */
      `

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`
    ),
    blending: Ht,
    depthTest: !1,
    depthWrite: !1
  });
}
function lp(i, e, t) {
  return new Nt({
    name: "SphericalGaussianBlur",
    defines: {
      SAMPLES: ip,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      sigma: { value: 0 },
      mipInt: { value: 0 }
    },
    vertexShader: qr(),
    fragmentShader: (
      /* glsl */
      `

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`
    ),
    blending: Ht,
    depthTest: !1,
    depthWrite: !1
  });
}
function Bo() {
  return new Nt({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: qr(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: Ht,
    depthTest: !1,
    depthWrite: !1
  });
}
function zo() {
  return new Nt({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: qr(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: Ht,
    depthTest: !1,
    depthWrite: !1
  });
}
function qr() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
class jl extends Tt {
  /**
   * Constructs a new cube render target.
   *
   * @param {number} [size=1] - The size of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const n = { width: e, height: e, depth: 1 }, r = [n, n, n, n, n, n];
    this.texture = new ql(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  /**
   * Converts the given equirectangular texture to a cube map.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Texture} texture - The equirectangular texture.
   * @return {WebGLCubeRenderTarget} A reference to this cube render target.
   */
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, r = new Qn(5, 5, 5), s = new Nt({
      name: "CubemapFromEquirect",
      uniforms: Ci(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Bt,
      blending: Ht
    });
    s.uniforms.tEquirect.value = t;
    const a = new Jt(r, s), o = t.minFilter;
    return t.minFilter === Wn && (t.minFilter = Et), new uf(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  /**
   * Clears this cube render target.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {boolean} [color=true] - Whether the color buffer should be cleared or not.
   * @param {boolean} [depth=true] - Whether the depth buffer should be cleared or not.
   * @param {boolean} [stencil=true] - Whether the stencil buffer should be cleared or not.
   */
  clear(e, t = !0, n = !0, r = !0) {
    const s = e.getRenderTarget();
    for (let a = 0; a < 6; a++)
      e.setRenderTarget(this, a), e.clear(t, n, r);
    e.setRenderTarget(s);
  }
}
function cp(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n = null;
  function r(f, p = !1) {
    return f == null ? null : p ? a(f) : s(f);
  }
  function s(f) {
    if (f && f.isTexture) {
      const p = f.mapping;
      if (p === jr || p === es)
        if (e.has(f)) {
          const v = e.get(f).texture;
          return o(v, f.mapping);
        } else {
          const v = f.image;
          if (v && v.height > 0) {
            const S = new jl(v.height);
            return S.fromEquirectangularTexture(i, f), e.set(f, S), f.addEventListener("dispose", c), o(S.texture, f.mapping);
          } else
            return null;
        }
    }
    return f;
  }
  function a(f) {
    if (f && f.isTexture) {
      const p = f.mapping, v = p === jr || p === es, S = p === Zn || p === Ai;
      if (v || S) {
        let m = t.get(f);
        const h = m !== void 0 ? m.texture.pmremVersion : 0;
        if (f.isRenderTargetTexture && f.pmremVersion !== h)
          return n === null && (n = new Fo(i)), m = v ? n.fromEquirectangular(f, m) : n.fromCubemap(f, m), m.texture.pmremVersion = f.pmremVersion, t.set(f, m), m.texture;
        if (m !== void 0)
          return m.texture;
        {
          const E = f.image;
          return v && E && E.height > 0 || S && E && l(E) ? (n === null && (n = new Fo(i)), m = v ? n.fromEquirectangular(f) : n.fromCubemap(f), m.texture.pmremVersion = f.pmremVersion, t.set(f, m), f.addEventListener("dispose", u), m.texture) : null;
        }
      }
    }
    return f;
  }
  function o(f, p) {
    return p === jr ? f.mapping = Zn : p === es && (f.mapping = Ai), f;
  }
  function l(f) {
    let p = 0;
    const v = 6;
    for (let S = 0; S < v; S++)
      f[S] !== void 0 && p++;
    return p === v;
  }
  function c(f) {
    const p = f.target;
    p.removeEventListener("dispose", c);
    const v = e.get(p);
    v !== void 0 && (e.delete(p), v.dispose());
  }
  function u(f) {
    const p = f.target;
    p.removeEventListener("dispose", u);
    const v = t.get(p);
    v !== void 0 && (t.delete(p), v.dispose());
  }
  function d() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
  }
  return {
    get: r,
    dispose: d
  };
}
function up(i) {
  const e = {};
  function t(n) {
    if (e[n] !== void 0)
      return e[n];
    const r = i.getExtension(n);
    return e[n] = r, r;
  }
  return {
    has: function(n) {
      return t(n) !== null;
    },
    init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const r = t(n);
      return r === null && yi("WebGLRenderer: " + n + " extension not supported."), r;
    }
  };
}
function fp(i, e, t, n) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function a(d) {
    const f = d.target;
    f.index !== null && e.remove(f.index);
    for (const v in f.attributes)
      e.remove(f.attributes[v]);
    f.removeEventListener("dispose", a), delete r[f.id];
    const p = s.get(f);
    p && (e.remove(p), s.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, t.memory.geometries--;
  }
  function o(d, f) {
    return r[f.id] === !0 || (f.addEventListener("dispose", a), r[f.id] = !0, t.memory.geometries++), f;
  }
  function l(d) {
    const f = d.attributes;
    for (const p in f)
      e.update(f[p], i.ARRAY_BUFFER);
  }
  function c(d) {
    const f = [], p = d.index, v = d.attributes.position;
    let S = 0;
    if (v === void 0)
      return;
    if (p !== null) {
      const E = p.array;
      S = p.version;
      for (let U = 0, M = E.length; U < M; U += 3) {
        const y = E[U + 0], b = E[U + 1], R = E[U + 2];
        f.push(y, b, b, R, R, y);
      }
    } else {
      const E = v.array;
      S = v.version;
      for (let U = 0, M = E.length / 3 - 1; U < M; U += 3) {
        const y = U + 0, b = U + 1, R = U + 2;
        f.push(y, b, b, R, R, y);
      }
    }
    const m = new (v.count >= 65535 ? Wl : Vl)(f, 1);
    m.version = S;
    const h = s.get(d);
    h && e.remove(h), s.set(d, m);
  }
  function u(d) {
    const f = s.get(d);
    if (f) {
      const p = d.index;
      p !== null && f.version < p.version && c(d);
    } else
      c(d);
    return s.get(d);
  }
  return {
    get: o,
    update: l,
    getWireframeAttribute: u
  };
}
function dp(i, e, t) {
  let n;
  function r(d) {
    n = d;
  }
  let s, a;
  function o(d) {
    s = d.type, a = d.bytesPerElement;
  }
  function l(d, f) {
    i.drawElements(n, f, s, d * a), t.update(f, n, 1);
  }
  function c(d, f, p) {
    p !== 0 && (i.drawElementsInstanced(n, f, s, d * a, p), t.update(f, n, p));
  }
  function u(d, f, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, s, d, 0, p);
    let S = 0;
    for (let m = 0; m < p; m++)
      S += f[m];
    t.update(S, n, 1);
  }
  this.setMode = r, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = u;
}
function hp(i) {
  const e = {
    geometries: 0,
    textures: 0
  }, t = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(s, a, o) {
    switch (t.calls++, a) {
      case i.TRIANGLES:
        t.triangles += o * (s / 3);
        break;
      case i.LINES:
        t.lines += o * (s / 2);
        break;
      case i.LINE_STRIP:
        t.lines += o * (s - 1);
        break;
      case i.LINE_LOOP:
        t.lines += o * s;
        break;
      case i.POINTS:
        t.points += o * s;
        break;
      default:
        tt("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return {
    memory: e,
    render: t,
    programs: null,
    autoReset: !0,
    reset: r,
    update: n
  };
}
function pp(i, e, t) {
  const n = /* @__PURE__ */ new WeakMap(), r = new Ke();
  function s(a, o, l) {
    const c = a.morphTargetInfluences, u = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, d = u !== void 0 ? u.length : 0;
    let f = n.get(o);
    if (f === void 0 || f.count !== d) {
      let T = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", T);
      };
      f !== void 0 && f.texture.dispose();
      const p = o.morphAttributes.position !== void 0, v = o.morphAttributes.normal !== void 0, S = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], h = o.morphAttributes.normal || [], E = o.morphAttributes.color || [];
      let U = 0;
      p === !0 && (U = 1), v === !0 && (U = 2), S === !0 && (U = 3);
      let M = o.attributes.position.count * U, y = 1;
      M > e.maxTextureSize && (y = Math.ceil(M / e.maxTextureSize), M = e.maxTextureSize);
      const b = new Float32Array(M * y * 4 * d), R = new Gl(b, M, y, d);
      R.type = sn, R.needsUpdate = !0;
      const _ = U * 4;
      for (let D = 0; D < d; D++) {
        const C = m[D], P = h[D], N = E[D], L = M * y * 4 * D;
        for (let z = 0; z < C.count; z++) {
          const V = z * _;
          p === !0 && (r.fromBufferAttribute(C, z), b[L + V + 0] = r.x, b[L + V + 1] = r.y, b[L + V + 2] = r.z, b[L + V + 3] = 0), v === !0 && (r.fromBufferAttribute(P, z), b[L + V + 4] = r.x, b[L + V + 5] = r.y, b[L + V + 6] = r.z, b[L + V + 7] = 0), S === !0 && (r.fromBufferAttribute(N, z), b[L + V + 8] = r.x, b[L + V + 9] = r.y, b[L + V + 10] = r.z, b[L + V + 11] = N.itemSize === 4 ? r.w : 1);
        }
      }
      f = {
        count: d,
        texture: R,
        size: new De(M, y)
      }, n.set(o, f), o.addEventListener("dispose", T);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", a.morphTexture, t);
    else {
      let p = 0;
      for (let S = 0; S < c.length; S++)
        p += c[S];
      const v = o.morphTargetsRelative ? 1 : 1 - p;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", v), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", f.texture, t), l.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return {
    update: s
  };
}
function mp(i, e, t, n, r) {
  let s = /* @__PURE__ */ new WeakMap();
  function a(c) {
    const u = r.render.frame, d = c.geometry, f = e.get(c, d);
    if (s.get(f) !== u && (e.update(f), s.set(f, u)), c.isInstancedMesh && (c.hasEventListener("dispose", l) === !1 && c.addEventListener("dispose", l), s.get(c) !== u && (t.update(c.instanceMatrix, i.ARRAY_BUFFER), c.instanceColor !== null && t.update(c.instanceColor, i.ARRAY_BUFFER), s.set(c, u))), c.isSkinnedMesh) {
      const p = c.skeleton;
      s.get(p) !== u && (p.update(), s.set(p, u));
    }
    return f;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function l(c) {
    const u = c.target;
    u.removeEventListener("dispose", l), n.releaseStatesOfObject(u), t.remove(u.instanceMatrix), u.instanceColor !== null && t.remove(u.instanceColor);
  }
  return {
    update: a,
    dispose: o
  };
}
const gp = {
  [El]: "LINEAR_TONE_MAPPING",
  [Tl]: "REINHARD_TONE_MAPPING",
  [Al]: "CINEON_TONE_MAPPING",
  [wl]: "ACES_FILMIC_TONE_MAPPING",
  [Cl]: "AGX_TONE_MAPPING",
  [Pl]: "NEUTRAL_TONE_MAPPING",
  [Rl]: "CUSTOM_TONE_MAPPING"
};
function _p(i, e, t, n, r, s) {
  const a = new Tt(e, t, {
    type: i,
    depthBuffer: r,
    stencilBuffer: s,
    samples: n ? 4 : 0,
    storeMultisampledDepthBuffer: !1,
    storeMultisampledStencilBuffer: !1,
    resolveDepthBuffer: !1,
    resolveStencilBuffer: !1
  });
  let o = null, l = null;
  const c = new At();
  c.setAttribute("position", new pt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), c.setAttribute("uv", new pt([0, 2, 0, 0, 2, 0], 2));
  const u = new of({
    uniforms: {
      tDiffuse: { value: null }
    },
    vertexShader: (
      /* glsl */
      `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`
    ),
    fragmentShader: (
      /* glsl */
      `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`
    ),
    depthTest: !1,
    depthWrite: !1
  }), d = new Jt(c, u), f = new $l(-1, 1, 1, -1, 0, 1);
  let p = null, v = null, S = !1, m, h = null, E = [], U = !1;
  this.setSize = function(M, y) {
    a.setSize(M, y), o !== null && o.setSize(M, y), l !== null && l.setSize(M, y);
    for (let b = 0; b < E.length; b++) {
      const R = E[b];
      R.setSize && R.setSize(M, y);
    }
  }, this.setEffects = function(M) {
    E = M, U = E.length > 0 && E[0].isRenderPass === !0;
    const y = a.width, b = a.height;
    E.length > 0 && o === null && (o = new Tt(y, b, { type: mn, depthBuffer: !1, stencilBuffer: !1 }), l = new Tt(y, b, { type: mn, depthBuffer: !1, stencilBuffer: !1 }));
    for (let R = 0; R < E.length; R++) {
      const _ = E[R];
      _.setSize && _.setSize(y, b);
    }
  }, this.begin = function(M, y) {
    if (S || M.toneMapping === hn && E.length === 0) return !1;
    if (h = y, y !== null) {
      const b = y.width, R = y.height;
      (a.width !== b || a.height !== R) && this.setSize(b, R);
    }
    return U === !1 && M.setRenderTarget(a), m = M.toneMapping, M.toneMapping = hn, !0;
  }, this.hasRenderPass = function() {
    return U;
  }, this.end = function(M, y) {
    M.toneMapping = m, S = !0;
    let b = a, R = o;
    for (let _ = 0; _ < E.length; _++) {
      const T = E[_];
      T.enabled !== !1 && (T.render(M, R, b, y), T.needsSwap !== !1 && (b = R, R = R === o ? l : o));
    }
    if (p !== M.outputColorSpace || v !== M.toneMapping) {
      p = M.outputColorSpace, v = M.toneMapping, u.defines = {}, Qe.getTransfer(p) === at && (u.defines.SRGB_TRANSFER = "");
      const _ = gp[v];
      _ && (u.defines[_] = ""), u.needsUpdate = !0;
    }
    u.uniforms.tDiffuse.value = b.texture, M.setRenderTarget(h), M.render(d, f), h = null, S = !1;
  }, this.isCompositing = function() {
    return S;
  }, this.dispose = function() {
    a.dispose(), o !== null && o.dispose(), l !== null && l.dispose(), c.dispose(), u.dispose();
  };
}
const ec = /* @__PURE__ */ new Ut(), va = /* @__PURE__ */ new $i(1, 1), tc = /* @__PURE__ */ new Gl(), nc = /* @__PURE__ */ new zu(), ic = /* @__PURE__ */ new ql(), ko = [], Go = [], Ho = new Float32Array(16), Vo = new Float32Array(9), Wo = new Float32Array(4);
function Li(i, e, t) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const r = e * t;
  let s = ko[r];
  if (s === void 0 && (s = new Float32Array(r), ko[r] = s), e !== 0) {
    n.toArray(s, 0);
    for (let a = 1, o = 0; a !== e; ++a)
      o += t, i[a].toArray(s, o);
  }
  return s;
}
function St(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++)
    if (i[t] !== e[t]) return !1;
  return !0;
}
function yt(i, e) {
  for (let t = 0, n = e.length; t < n; t++)
    i[t] = e[t];
}
function Kr(i, e) {
  let t = Go[e];
  t === void 0 && (t = new Int32Array(e), Go[e] = t);
  for (let n = 0; n !== e; ++n)
    t[n] = i.allocateTextureUnit();
  return t;
}
function vp(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function xp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (St(t, e)) return;
    i.uniform2fv(this.addr, e), yt(t, e);
  }
}
function Mp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (St(t, e)) return;
    i.uniform3fv(this.addr, e), yt(t, e);
  }
}
function Sp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (St(t, e)) return;
    i.uniform4fv(this.addr, e), yt(t, e);
  }
}
function yp(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (St(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), yt(t, e);
  } else {
    if (St(t, n)) return;
    Wo.set(n), i.uniformMatrix2fv(this.addr, !1, Wo), yt(t, n);
  }
}
function bp(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (St(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), yt(t, e);
  } else {
    if (St(t, n)) return;
    Vo.set(n), i.uniformMatrix3fv(this.addr, !1, Vo), yt(t, n);
  }
}
function Ep(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (St(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), yt(t, e);
  } else {
    if (St(t, n)) return;
    Ho.set(n), i.uniformMatrix4fv(this.addr, !1, Ho), yt(t, n);
  }
}
function Tp(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function Ap(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (St(t, e)) return;
    i.uniform2iv(this.addr, e), yt(t, e);
  }
}
function wp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (St(t, e)) return;
    i.uniform3iv(this.addr, e), yt(t, e);
  }
}
function Rp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (St(t, e)) return;
    i.uniform4iv(this.addr, e), yt(t, e);
  }
}
function Cp(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function Pp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (St(t, e)) return;
    i.uniform2uiv(this.addr, e), yt(t, e);
  }
}
function Lp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (St(t, e)) return;
    i.uniform3uiv(this.addr, e), yt(t, e);
  }
}
function Dp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (St(t, e)) return;
    i.uniform4uiv(this.addr, e), yt(t, e);
  }
}
function Ip(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? (va.compareFunction = t.isReversedDepthBuffer() ? La : Pa, s = va) : s = ec, t.setTexture2D(e || s, r);
}
function Up(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture3D(e || nc, r);
}
function Np(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTextureCube(e || ic, r);
}
function Fp(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture2DArray(e || tc, r);
}
function Op(i) {
  switch (i) {
    case 5126:
      return vp;
    // FLOAT
    case 35664:
      return xp;
    // _VEC2
    case 35665:
      return Mp;
    // _VEC3
    case 35666:
      return Sp;
    // _VEC4
    case 35674:
      return yp;
    // _MAT2
    case 35675:
      return bp;
    // _MAT3
    case 35676:
      return Ep;
    // _MAT4
    case 5124:
    case 35670:
      return Tp;
    // INT, BOOL
    case 35667:
    case 35671:
      return Ap;
    // _VEC2
    case 35668:
    case 35672:
      return wp;
    // _VEC3
    case 35669:
    case 35673:
      return Rp;
    // _VEC4
    case 5125:
      return Cp;
    // UINT
    case 36294:
      return Pp;
    // _VEC2
    case 36295:
      return Lp;
    // _VEC3
    case 36296:
      return Dp;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Ip;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Up;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Np;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Fp;
  }
}
function Bp(i, e) {
  i.uniform1fv(this.addr, e);
}
function zp(i, e) {
  const t = Li(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function kp(i, e) {
  const t = Li(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function Gp(i, e) {
  const t = Li(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function Hp(i, e) {
  const t = Li(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function Vp(i, e) {
  const t = Li(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function Wp(i, e) {
  const t = Li(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function Xp(i, e) {
  i.uniform1iv(this.addr, e);
}
function Yp(i, e) {
  i.uniform2iv(this.addr, e);
}
function qp(i, e) {
  i.uniform3iv(this.addr, e);
}
function Kp(i, e) {
  i.uniform4iv(this.addr, e);
}
function Zp(i, e) {
  i.uniform1uiv(this.addr, e);
}
function $p(i, e) {
  i.uniform2uiv(this.addr, e);
}
function Jp(i, e) {
  i.uniform3uiv(this.addr, e);
}
function Qp(i, e) {
  i.uniform4uiv(this.addr, e);
}
function jp(i, e, t) {
  const n = this.cache, r = e.length, s = Kr(t, r);
  St(n, s) || (i.uniform1iv(this.addr, s), yt(n, s));
  let a;
  this.type === i.SAMPLER_2D_SHADOW ? a = va : a = ec;
  for (let o = 0; o !== r; ++o)
    t.setTexture2D(e[o] || a, s[o]);
}
function em(i, e, t) {
  const n = this.cache, r = e.length, s = Kr(t, r);
  St(n, s) || (i.uniform1iv(this.addr, s), yt(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTexture3D(e[a] || nc, s[a]);
}
function tm(i, e, t) {
  const n = this.cache, r = e.length, s = Kr(t, r);
  St(n, s) || (i.uniform1iv(this.addr, s), yt(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTextureCube(e[a] || ic, s[a]);
}
function nm(i, e, t) {
  const n = this.cache, r = e.length, s = Kr(t, r);
  St(n, s) || (i.uniform1iv(this.addr, s), yt(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTexture2DArray(e[a] || tc, s[a]);
}
function im(i) {
  switch (i) {
    case 5126:
      return Bp;
    // FLOAT
    case 35664:
      return zp;
    // _VEC2
    case 35665:
      return kp;
    // _VEC3
    case 35666:
      return Gp;
    // _VEC4
    case 35674:
      return Hp;
    // _MAT2
    case 35675:
      return Vp;
    // _MAT3
    case 35676:
      return Wp;
    // _MAT4
    case 5124:
    case 35670:
      return Xp;
    // INT, BOOL
    case 35667:
    case 35671:
      return Yp;
    // _VEC2
    case 35668:
    case 35672:
      return qp;
    // _VEC3
    case 35669:
    case 35673:
      return Kp;
    // _VEC4
    case 5125:
      return Zp;
    // UINT
    case 36294:
      return $p;
    // _VEC2
    case 36295:
      return Jp;
    // _VEC3
    case 36296:
      return Qp;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return jp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return em;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return tm;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return nm;
  }
}
class rm {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Op(t.type);
  }
}
class sm {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = im(t.type);
  }
}
class am {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const r = this.seq;
    for (let s = 0, a = r.length; s !== a; ++s) {
      const o = r[s];
      o.setValue(e, t[o.id], n);
    }
  }
}
const ws = /(\w+)(\])?(\[|\.)?/g;
function Xo(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function om(i, e, t) {
  const n = i.name, r = n.length;
  for (ws.lastIndex = 0; ; ) {
    const s = ws.exec(n), a = ws.lastIndex;
    let o = s[1];
    const l = s[2] === "]", c = s[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === r) {
      Xo(t, c === void 0 ? new rm(o, i, e) : new sm(o, i, e));
      break;
    } else {
      let d = t.map[o];
      d === void 0 && (d = new am(o), Xo(t, d)), t = d;
    }
  }
}
class Nr {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < n; ++a) {
      const o = e.getActiveUniform(t, a), l = e.getUniformLocation(t, o.name);
      om(o, l, this);
    }
    const r = [], s = [];
    for (const a of this.seq)
      a.type === e.SAMPLER_2D_SHADOW || a.type === e.SAMPLER_CUBE_SHADOW || a.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(a) : s.push(a);
    r.length > 0 && (this.seq = r.concat(s));
  }
  setValue(e, t, n, r) {
    const s = this.map[t];
    s !== void 0 && s.setValue(e, n, r);
  }
  setOptional(e, t, n) {
    const r = t[n];
    r !== void 0 && this.setValue(e, n, r);
  }
  static upload(e, t, n, r) {
    for (let s = 0, a = t.length; s !== a; ++s) {
      const o = t[s], l = n[o.id];
      l.needsUpdate !== !1 && o.setValue(e, l.value, r);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      const a = e[r];
      a.id in t && n.push(a);
    }
    return n;
  }
}
function Yo(i, e, t) {
  const n = i.createShader(e);
  return i.shaderSource(n, t), i.compileShader(n), n;
}
const lm = 37297;
let cm = 0;
function um(i, e) {
  const t = i.split(`
`), n = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let a = r; a < s; a++) {
    const o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
const qo = /* @__PURE__ */ new ke();
function fm(i) {
  Qe._getMatrix(qo, Qe.workingColorSpace, i);
  const e = `mat3( ${qo.elements.map((t) => t.toFixed(4))} )`;
  switch (Qe.getTransfer(i)) {
    case Br:
      return [e, "LinearTransferOETF"];
    case at:
      return [e, "sRGBTransferOETF"];
    default:
      return Oe("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function Ko(i, e, t) {
  const n = i.getShaderParameter(e, i.COMPILE_STATUS), s = (i.getShaderInfoLog(e) || "").trim();
  if (n && s === "") return "";
  const a = /ERROR: 0:(\d+)/.exec(s);
  if (a) {
    const o = parseInt(a[1]);
    return t.toUpperCase() + `

` + s + `

` + um(i.getShaderSource(e), o);
  } else
    return s;
}
function dm(i, e) {
  const t = fm(e);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
const hm = {
  [El]: "Linear",
  [Tl]: "Reinhard",
  [Al]: "Cineon",
  [wl]: "ACESFilmic",
  [Cl]: "AgX",
  [Pl]: "Neutral",
  [Rl]: "Custom"
};
function pm(i, e) {
  const t = hm[e];
  return t === void 0 ? (Oe("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const Er = /* @__PURE__ */ new k();
function mm() {
  Qe.getLuminanceCoefficients(Er);
  const i = Er.x.toFixed(4), e = Er.y.toFixed(4), t = Er.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function gm(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(ki).join(`
`);
}
function _m(i) {
  const e = [];
  for (const t in i) {
    const n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function vm(i, e) {
  const t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < n; r++) {
    const s = i.getActiveAttrib(e, r), a = s.name;
    let o = 1;
    s.type === i.FLOAT_MAT2 && (o = 2), s.type === i.FLOAT_MAT3 && (o = 3), s.type === i.FLOAT_MAT4 && (o = 4), t[a] = {
      type: s.type,
      location: i.getAttribLocation(e, a),
      locationSize: o
    };
  }
  return t;
}
function ki(i) {
  return i !== "";
}
function Zo(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function $o(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const xm = /^[ \t]*#include +<([\w\d./]+)>/gm;
function xa(i) {
  return i.replace(xm, Sm);
}
const Mm = /* @__PURE__ */ new Map();
function Sm(i, e) {
  let t = Ye[e];
  if (t === void 0) {
    const n = Mm.get(e);
    if (n !== void 0)
      t = Ye[n], Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else
      throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  }
  return xa(t);
}
const ym = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Jo(i) {
  return i.replace(ym, bm);
}
function bm(i, e, t, n) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++)
    r += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function Qo(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
const Em = {
  [Pr]: "SHADOWMAP_TYPE_PCF",
  [zi]: "SHADOWMAP_TYPE_VSM"
};
function Tm(i) {
  return Em[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const Am = {
  [Zn]: "ENVMAP_TYPE_CUBE",
  [Ai]: "ENVMAP_TYPE_CUBE",
  [Xr]: "ENVMAP_TYPE_CUBE_UV"
};
function wm(i) {
  return i.envMap === !1 ? "ENVMAP_TYPE_CUBE" : Am[i.envMapMode] || "ENVMAP_TYPE_CUBE";
}
const Rm = {
  [Ai]: "ENVMAP_MODE_REFRACTION"
};
function Cm(i) {
  return i.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : Rm[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const Pm = {
  [bl]: "ENVMAP_BLENDING_MULTIPLY",
  [tu]: "ENVMAP_BLENDING_MIX",
  [nu]: "ENVMAP_BLENDING_ADD"
};
function Lm(i) {
  return i.envMap === !1 ? "ENVMAP_BLENDING_NONE" : Pm[i.combine] || "ENVMAP_BLENDING_NONE";
}
function Dm(i) {
  const e = i.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function Im(i, e, t, n) {
  const r = i.getContext(), s = t.defines;
  let a = t.vertexShader, o = t.fragmentShader;
  const l = Tm(t), c = wm(t), u = Cm(t), d = Lm(t), f = Dm(t), p = gm(t), v = _m(s), S = r.createProgram();
  let m, h, E = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    v
  ].filter(ki).join(`
`), m.length > 0 && (m += `
`), h = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    v
  ].filter(ki).join(`
`), h.length > 0 && (h += `
`)) : (m = [
    Qo(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    v,
    t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    t.batching ? "#define USE_BATCHING" : "",
    t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    t.instancing ? "#define USE_INSTANCING" : "",
    t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.map ? "#define USE_MAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + u : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    t.mapUv ? "#define MAP_UV " + t.mapUv : "",
    t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
    t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
    t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
    t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
    t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
    t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
    t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
    t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
    t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
    t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
    t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
    t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
    t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
    t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
    t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
    t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
    t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
    t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
    t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
    t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
    t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
    t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
    //
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexNormals ? "#define HAS_NORMAL" : "",
    t.vertexColors ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.skinning ? "#define USE_SKINNING" : "",
    t.morphTargets ? "#define USE_MORPHTARGETS" : "",
    t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    t.morphColors ? "#define USE_MORPHCOLORS" : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(ki).join(`
`), h = [
    Qo(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    v,
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    t.map ? "#define USE_MAP" : "",
    t.matcap ? "#define USE_MATCAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + c : "",
    t.envMap ? "#define " + u : "",
    t.envMap ? "#define " + d : "",
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoat ? "#define USE_CLEARCOAT" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.dispersion ? "#define USE_DISPERSION" : "",
    t.retroreflection ? "#define USE_RETROREFLECTION" : "",
    t.iridescence ? "#define USE_IRIDESCENCE" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaTest ? "#define USE_ALPHATEST" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.sheen ? "#define USE_SHEEN" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "",
    t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.gradientMap ? "#define USE_GRADIENTMAP" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.numLightProbeGrids > 0 ? "#define USE_LIGHT_PROBES_GRID" : "",
    t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    t.toneMapping !== hn ? "#define TONE_MAPPING" : "",
    t.toneMapping !== hn ? Ye.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    t.toneMapping !== hn ? pm("toneMapping", t.toneMapping) : "",
    t.dithering ? "#define DITHERING" : "",
    t.opaque ? "#define OPAQUE" : "",
    Ye.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    dm("linearToOutputTexel", t.outputColorSpace),
    mm(),
    t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
    `
`
  ].filter(ki).join(`
`)), a = xa(a), a = Zo(a, t), a = $o(a, t), o = xa(o), o = Zo(o, t), o = $o(o, t), a = Jo(a), o = Jo(o), t.isRawShaderMaterial !== !0 && (E = `#version 300 es
`, m = [
    p,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, h = [
    "#define varying in",
    t.glslVersion === lo ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    t.glslVersion === lo ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + h);
  const U = E + m + a, M = E + h + o, y = Yo(r, r.VERTEX_SHADER, U), b = Yo(r, r.FRAGMENT_SHADER, M);
  r.attachShader(S, y), r.attachShader(S, b), t.index0AttributeName !== void 0 ? r.bindAttribLocation(S, 0, t.index0AttributeName) : t.hasPositionAttribute === !0 && r.bindAttribLocation(S, 0, "position"), r.linkProgram(S);
  function R(C) {
    if (i.debug.checkShaderErrors) {
      const P = r.getProgramInfoLog(S) || "", N = r.getShaderInfoLog(y) || "", L = r.getShaderInfoLog(b) || "", z = P.trim(), V = N.trim(), I = L.trim();
      let q = !0, W = !0;
      if (r.getProgramParameter(S, r.LINK_STATUS) === !1)
        if (q = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(r, S, y, b);
        else {
          const G = Ko(r, y, "vertex"), Z = Ko(r, b, "fragment");
          tt(
            "WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(S, r.VALIDATE_STATUS) + `

Material Name: ` + C.name + `
Material Type: ` + C.type + `

Program Info Log: ` + z + `
` + G + `
` + Z
          );
        }
      else z !== "" ? Oe("WebGLProgram: Program Info Log:", z) : (V === "" || I === "") && (W = !1);
      W && (C.diagnostics = {
        runnable: q,
        programLog: z,
        vertexShader: {
          log: V,
          prefix: m
        },
        fragmentShader: {
          log: I,
          prefix: h
        }
      });
    }
    r.deleteShader(y), r.deleteShader(b), _ = new Nr(r, S), T = vm(r, S);
  }
  let _;
  this.getUniforms = function() {
    return _ === void 0 && R(this), _;
  };
  let T;
  this.getAttributes = function() {
    return T === void 0 && R(this), T;
  };
  let D = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return D === !1 && (D = r.getProgramParameter(S, lm)), D;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), r.deleteProgram(S), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = cm++, this.cacheKey = e, this.usedTimes = 1, this.program = S, this.vertexShader = y, this.fragmentShader = b, this;
}
let Um = 0;
class Nm {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, n) {
    const r = this._getShaderCacheForMaterial(e);
    return r.has(t) === !1 && (r.add(t), t.usedTimes++), r.has(n) === !1 && (r.add(n), n.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const n of t)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let n = t.get(e);
    return n === void 0 && (n = new Fm(e), t.set(e, n)), n;
  }
}
class Fm {
  constructor(e) {
    this.id = Um++, this.code = e, this.usedTimes = 0;
  }
}
function Om(i) {
  return i === $n || i === Fr || i === Or;
}
function Bm(i, e, t, n, r, s) {
  const a = new Ua(), o = new Nm(), l = /* @__PURE__ */ new Set(), c = [], u = /* @__PURE__ */ new Map(), d = n.logarithmicDepthBuffer;
  let f = n.precision;
  const p = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distance",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function v(_) {
    return l.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function S(_, T, D, C, P, N) {
    const L = C.fog, z = P.geometry, V = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? C.environment : null, I = _.isMeshStandardMaterial || _.isMeshLambertMaterial && !_.envMap || _.isMeshPhongMaterial && !_.envMap, q = e.get(_.envMap || V, I), W = q && q.mapping === Xr ? q.image.height : null, G = p[_.type];
    _.precision !== null && (f = n.getMaxPrecision(_.precision), f !== _.precision && Oe("WebGLProgram.getParameters:", _.precision, "not supported, using", f, "instead."));
    const Z = z.morphAttributes.position || z.morphAttributes.normal || z.morphAttributes.color, pe = Z !== void 0 ? Z.length : 0;
    let xe = 0;
    z.morphAttributes.position !== void 0 && (xe = 1), z.morphAttributes.normal !== void 0 && (xe = 2), z.morphAttributes.color !== void 0 && (xe = 3);
    let Ge, ye, Be, Q;
    if (G) {
      const ut = un[G];
      Ge = ut.vertexShader, ye = ut.fragmentShader;
    } else {
      Ge = _.vertexShader, ye = _.fragmentShader;
      const ut = o.getVertexShaderStage(_), rt = o.getFragmentShaderStage(_);
      o.update(_, ut, rt), Be = ut.id, Q = rt.id;
    }
    const J = i.getRenderTarget(), se = i.state.buffers.depth.getReversed(), Te = P.isInstancedMesh === !0, oe = P.isBatchedMesh === !0, Ie = !!_.map, Je = !!_.matcap, ze = !!q, qe = !!_.aoMap, it = !!_.lightMap, We = !!_.bumpMap && _.wireframe === !1, je = !!_.normalMap, dt = !!_.displacementMap, ee = !!_.emissiveMap, ve = !!_.metalnessMap, Ne = !!_.roughnessMap, w = _.anisotropy > 0, Fe = _.clearcoat > 0, Pe = _.dispersion > 0, A = _.retroreflectivity > 0, g = _.iridescence > 0, F = _.sheen > 0, H = _.transmission > 0, j = w && !!_.anisotropyMap, re = Fe && !!_.clearcoatMap, le = Fe && !!_.clearcoatNormalMap, K = Fe && !!_.clearcoatRoughnessMap, te = g && !!_.iridescenceMap, ce = g && !!_.iridescenceThicknessMap, be = F && !!_.sheenColorMap, ue = F && !!_.sheenRoughnessMap, ae = !!_.specularMap, Ee = !!_.specularColorMap, Ue = !!_.specularIntensityMap, Ve = H && !!_.transmissionMap, B = H && !!_.thicknessMap, fe = !!_.gradientMap, ne = !!_.alphaMap, de = _.alphaTest > 0, _e = !!_.alphaHash, ie = !!_.extensions;
    let Le = hn;
    _.toneMapped && (J === null || J.isXRRenderTarget === !0) && (Le = i.toneMapping);
    const Re = {
      shaderID: G,
      shaderType: _.type,
      shaderName: _.name,
      vertexShader: Ge,
      fragmentShader: ye,
      defines: _.defines,
      customVertexShaderID: Be,
      customFragmentShaderID: Q,
      isRawShaderMaterial: _.isRawShaderMaterial === !0,
      glslVersion: _.glslVersion,
      precision: f,
      batching: oe,
      batchingColor: oe && P._colorsTexture !== null,
      instancing: Te,
      instancingColor: Te && P.instanceColor !== null,
      instancingMorph: Te && P.morphTexture !== null,
      outputColorSpace: J === null ? i.outputColorSpace : J.isXRRenderTarget === !0 ? J.texture.colorSpace : Qe.workingColorSpace,
      alphaToCoverage: !!_.alphaToCoverage,
      map: Ie,
      matcap: Je,
      envMap: ze,
      envMapMode: ze && q.mapping,
      envMapCubeUVHeight: W,
      aoMap: qe,
      lightMap: it,
      bumpMap: We,
      normalMap: je,
      displacementMap: dt,
      emissiveMap: ee,
      normalMapObjectSpace: je && _.normalMapType === su,
      normalMapTangentSpace: je && _.normalMapType === oo,
      packedNormalMap: je && _.normalMapType === oo && Om(_.normalMap.format),
      metalnessMap: ve,
      roughnessMap: Ne,
      anisotropy: w,
      anisotropyMap: j,
      clearcoat: Fe,
      clearcoatMap: re,
      clearcoatNormalMap: le,
      clearcoatRoughnessMap: K,
      dispersion: Pe,
      retroreflection: A,
      iridescence: g,
      iridescenceMap: te,
      iridescenceThicknessMap: ce,
      sheen: F,
      sheenColorMap: be,
      sheenRoughnessMap: ue,
      specularMap: ae,
      specularColorMap: Ee,
      specularIntensityMap: Ue,
      transmission: H,
      transmissionMap: Ve,
      thicknessMap: B,
      gradientMap: fe,
      opaque: _.transparent === !1 && _.blending === Gi && _.alphaToCoverage === !1,
      alphaMap: ne,
      alphaTest: de,
      alphaHash: _e,
      combine: _.combine,
      //
      mapUv: Ie && v(_.map.channel),
      aoMapUv: qe && v(_.aoMap.channel),
      lightMapUv: it && v(_.lightMap.channel),
      bumpMapUv: We && v(_.bumpMap.channel),
      normalMapUv: je && v(_.normalMap.channel),
      displacementMapUv: dt && v(_.displacementMap.channel),
      emissiveMapUv: ee && v(_.emissiveMap.channel),
      metalnessMapUv: ve && v(_.metalnessMap.channel),
      roughnessMapUv: Ne && v(_.roughnessMap.channel),
      anisotropyMapUv: j && v(_.anisotropyMap.channel),
      clearcoatMapUv: re && v(_.clearcoatMap.channel),
      clearcoatNormalMapUv: le && v(_.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: K && v(_.clearcoatRoughnessMap.channel),
      iridescenceMapUv: te && v(_.iridescenceMap.channel),
      iridescenceThicknessMapUv: ce && v(_.iridescenceThicknessMap.channel),
      sheenColorMapUv: be && v(_.sheenColorMap.channel),
      sheenRoughnessMapUv: ue && v(_.sheenRoughnessMap.channel),
      specularMapUv: ae && v(_.specularMap.channel),
      specularColorMapUv: Ee && v(_.specularColorMap.channel),
      specularIntensityMapUv: Ue && v(_.specularIntensityMap.channel),
      transmissionMapUv: Ve && v(_.transmissionMap.channel),
      thicknessMapUv: B && v(_.thicknessMap.channel),
      alphaMapUv: ne && v(_.alphaMap.channel),
      //
      vertexTangents: !!z.attributes.tangent && (je || w),
      vertexNormals: !!z.attributes.normal,
      vertexColors: _.vertexColors,
      vertexAlphas: _.vertexColors === !0 && !!z.attributes.color && z.attributes.color.itemSize === 4,
      pointsUvs: P.isPoints === !0 && !!z.attributes.uv && (Ie || ne),
      fog: !!L,
      useFog: _.fog === !0,
      fogExp2: !!L && L.isFogExp2,
      flatShading: _.wireframe === !1 && (_.flatShading === !0 || z.attributes.normal === void 0 && je === !1 && (_.isMeshLambertMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isMeshPhysicalMaterial)),
      sizeAttenuation: _.sizeAttenuation === !0,
      logarithmicDepthBuffer: d,
      reversedDepthBuffer: se,
      skinning: P.isSkinnedMesh === !0,
      hasPositionAttribute: z.attributes.position !== void 0,
      morphTargets: z.morphAttributes.position !== void 0,
      morphNormals: z.morphAttributes.normal !== void 0,
      morphColors: z.morphAttributes.color !== void 0,
      morphTargetsCount: pe,
      morphTextureStride: xe,
      numSunLights: T.sun.length,
      numDirLights: T.directional.length,
      numPointLights: T.point.length,
      numSpotLights: T.spot.length,
      numSpotLightMaps: T.spotLightMap.length,
      numRectAreaLights: T.rectArea.length,
      numHemiLights: T.hemi.length,
      numSunLightShadows: T.sunShadowMap.length,
      numDirLightShadows: T.directionalShadowMap.length,
      numPointLightShadows: T.pointShadowMap.length,
      numSpotLightShadows: T.spotShadowMap.length,
      numSpotLightShadowsWithMaps: T.numSpotLightShadowsWithMaps,
      numLightProbes: T.numLightProbes,
      numLightProbeGrids: N.length,
      numClippingPlanes: s.numPlanes,
      numClipIntersection: s.numIntersection,
      dithering: _.dithering,
      shadowMapEnabled: i.shadowMap.enabled && D.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: Le,
      decodeVideoTexture: Ie && _.map.isVideoTexture === !0 && Qe.getTransfer(_.map.colorSpace) === at,
      decodeVideoTextureEmissive: ee && _.emissiveMap.isVideoTexture === !0 && Qe.getTransfer(_.emissiveMap.colorSpace) === at,
      premultipliedAlpha: _.premultipliedAlpha,
      doubleSided: _.side === nn,
      flipSided: _.side === Bt,
      useDepthPacking: _.depthPacking >= 0,
      depthPacking: _.depthPacking || 0,
      index0AttributeName: _.index0AttributeName,
      extensionClipCullDistance: ie && _.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (ie && _.extensions.multiDraw === !0 || oe) && t.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: _.customProgramCacheKey()
    };
    return Re.vertexUv1s = l.has(1), Re.vertexUv2s = l.has(2), Re.vertexUv3s = l.has(3), l.clear(), Re;
  }
  function m(_) {
    const T = [];
    if (_.shaderID ? T.push(_.shaderID) : (T.push(_.customVertexShaderID), T.push(_.customFragmentShaderID)), _.defines !== void 0)
      for (const D in _.defines)
        T.push(D), T.push(_.defines[D]);
    return _.isRawShaderMaterial === !1 && (h(T, _), E(T, _), T.push(i.outputColorSpace)), T.push(_.customProgramCacheKey), T.join();
  }
  function h(_, T) {
    _.push(T.precision), _.push(T.outputColorSpace), _.push(T.envMapMode), _.push(T.envMapCubeUVHeight), _.push(T.mapUv), _.push(T.alphaMapUv), _.push(T.lightMapUv), _.push(T.aoMapUv), _.push(T.bumpMapUv), _.push(T.normalMapUv), _.push(T.displacementMapUv), _.push(T.emissiveMapUv), _.push(T.metalnessMapUv), _.push(T.roughnessMapUv), _.push(T.anisotropyMapUv), _.push(T.clearcoatMapUv), _.push(T.clearcoatNormalMapUv), _.push(T.clearcoatRoughnessMapUv), _.push(T.iridescenceMapUv), _.push(T.iridescenceThicknessMapUv), _.push(T.sheenColorMapUv), _.push(T.sheenRoughnessMapUv), _.push(T.specularMapUv), _.push(T.specularColorMapUv), _.push(T.specularIntensityMapUv), _.push(T.transmissionMapUv), _.push(T.thicknessMapUv), _.push(T.combine), _.push(T.fogExp2), _.push(T.sizeAttenuation), _.push(T.morphTargetsCount), _.push(T.morphAttributeCount), _.push(T.numSunLights), _.push(T.numDirLights), _.push(T.numPointLights), _.push(T.numSpotLights), _.push(T.numSpotLightMaps), _.push(T.numHemiLights), _.push(T.numRectAreaLights), _.push(T.numSunLightShadows), _.push(T.numDirLightShadows), _.push(T.numPointLightShadows), _.push(T.numSpotLightShadows), _.push(T.numSpotLightShadowsWithMaps), _.push(T.numLightProbes), _.push(T.shadowMapType), _.push(T.toneMapping), _.push(T.numClippingPlanes), _.push(T.numClipIntersection), _.push(T.depthPacking);
  }
  function E(_, T) {
    a.disableAll(), T.instancing && a.enable(0), T.instancingColor && a.enable(1), T.instancingMorph && a.enable(2), T.matcap && a.enable(3), T.envMap && a.enable(4), T.normalMapObjectSpace && a.enable(5), T.normalMapTangentSpace && a.enable(6), T.clearcoat && a.enable(7), T.iridescence && a.enable(8), T.alphaTest && a.enable(9), T.vertexColors && a.enable(10), T.vertexAlphas && a.enable(11), T.vertexUv1s && a.enable(12), T.vertexUv2s && a.enable(13), T.vertexUv3s && a.enable(14), T.vertexTangents && a.enable(15), T.anisotropy && a.enable(16), T.alphaHash && a.enable(17), T.batching && a.enable(18), T.dispersion && a.enable(19), T.retroreflection && a.enable(24), T.batchingColor && a.enable(20), T.gradientMap && a.enable(21), T.packedNormalMap && a.enable(22), T.vertexNormals && a.enable(23), _.push(a.mask), a.disableAll(), T.fog && a.enable(0), T.useFog && a.enable(1), T.flatShading && a.enable(2), T.logarithmicDepthBuffer && a.enable(3), T.reversedDepthBuffer && a.enable(4), T.skinning && a.enable(5), T.morphTargets && a.enable(6), T.morphNormals && a.enable(7), T.morphColors && a.enable(8), T.premultipliedAlpha && a.enable(9), T.shadowMapEnabled && a.enable(10), T.doubleSided && a.enable(11), T.flipSided && a.enable(12), T.useDepthPacking && a.enable(13), T.dithering && a.enable(14), T.transmission && a.enable(15), T.sheen && a.enable(16), T.opaque && a.enable(17), T.pointsUvs && a.enable(18), T.decodeVideoTexture && a.enable(19), T.decodeVideoTextureEmissive && a.enable(20), T.alphaToCoverage && a.enable(21), T.numLightProbeGrids > 0 && a.enable(22), T.hasPositionAttribute && a.enable(23), _.push(a.mask);
  }
  function U(_) {
    const T = p[_.type];
    let D;
    if (T) {
      const C = un[T];
      D = rf.clone(C.uniforms);
    } else
      D = _.uniforms;
    return D;
  }
  function M(_, T) {
    let D = u.get(T);
    return D !== void 0 ? ++D.usedTimes : (D = new Im(i, T, _, r), c.push(D), u.set(T, D)), D;
  }
  function y(_) {
    if (--_.usedTimes === 0) {
      const T = c.indexOf(_);
      c[T] = c[c.length - 1], c.pop(), u.delete(_.cacheKey), _.destroy();
    }
  }
  function b(_) {
    o.remove(_);
  }
  function R() {
    o.dispose();
  }
  return {
    getParameters: S,
    getProgramCacheKey: m,
    getUniforms: U,
    acquireProgram: M,
    releaseProgram: y,
    releaseShaderCache: b,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: c,
    dispose: R
  };
}
function zm() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return i.has(a);
  }
  function t(a) {
    let o = i.get(a);
    return o === void 0 && (o = {}, i.set(a, o)), o;
  }
  function n(a) {
    i.delete(a);
  }
  function r(a, o, l) {
    i.get(a)[o] = l;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: e,
    get: t,
    remove: n,
    update: r,
    dispose: s
  };
}
function km(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.materialVariant !== e.materialVariant ? i.materialVariant - e.materialVariant : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function jo(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function el() {
  const i = [];
  let e = 0;
  const t = [], n = [], r = [];
  function s() {
    e = 0, t.length = 0, n.length = 0, r.length = 0;
  }
  function a(f) {
    let p = 0;
    return f.isInstancedMesh && (p += 2), f.isSkinnedMesh && (p += 1), p;
  }
  function o(f, p, v, S, m, h) {
    let E = i[e];
    return E === void 0 ? (E = {
      id: f.id,
      object: f,
      geometry: p,
      material: v,
      materialVariant: a(f),
      groupOrder: S,
      renderOrder: f.renderOrder,
      z: m,
      group: h
    }, i[e] = E) : (E.id = f.id, E.object = f, E.geometry = p, E.material = v, E.materialVariant = a(f), E.groupOrder = S, E.renderOrder = f.renderOrder, E.z = m, E.group = h), e++, E;
  }
  function l(f, p, v, S, m, h, E) {
    E.reversedDepth === !0 && (m = -m);
    const U = o(f, p, v, S, m, h);
    v.transmission > 0 ? n.push(U) : v.transparent === !0 ? r.push(U) : t.push(U);
  }
  function c(f, p, v, S, m, h) {
    const E = o(f, p, v, S, m, h);
    v.transmission > 0 ? n.unshift(E) : v.transparent === !0 ? r.unshift(E) : t.unshift(E);
  }
  function u(f, p) {
    t.length > 1 && t.sort(f || km), n.length > 1 && n.sort(p || jo), r.length > 1 && r.sort(p || jo);
  }
  function d() {
    for (let f = e, p = i.length; f < p; f++) {
      const v = i[f];
      if (v.id === null) break;
      v.id = null, v.object = null, v.geometry = null, v.material = null, v.group = null;
    }
  }
  return {
    opaque: t,
    transmissive: n,
    transparent: r,
    init: s,
    push: l,
    unshift: c,
    finish: d,
    sort: u
  };
}
function Gm() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n, r) {
    const s = i.get(n);
    let a;
    return s === void 0 ? (a = new el(), i.set(n, [a])) : r >= s.length ? (a = new el(), s.push(a)) : a = s[r], a;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: t
  };
}
function Hm() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = {
            direction: new k(),
            color: new nt()
          };
          break;
        case "SpotLight":
          t = {
            position: new k(),
            direction: new k(),
            color: new nt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          t = {
            position: new k(),
            color: new nt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          t = {
            direction: new k(),
            skyColor: new nt(),
            groundColor: new nt()
          };
          break;
        case "RectAreaLight":
          t = {
            color: new nt(),
            position: new k(),
            halfWidth: new k(),
            halfHeight: new k()
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
function Vm() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new De()
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new De()
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new De(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
let Wm = 0;
function Xm(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Ym(i) {
  const e = new Hm(), t = Vm(), n = {
    version: 0,
    hash: {
      sunLength: -1,
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numSunShadows: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    sun: [],
    sunShadow: [],
    sunShadowMap: [],
    sunShadowMatrix: [],
    sunShadowCascade: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let c = 0; c < 9; c++) n.probe.push(new k());
  const r = new k(), s = new _t(), a = new _t();
  function o(c) {
    let u = 0, d = 0, f = 0;
    for (let P = 0; P < 9; P++) n.probe[P].set(0, 0, 0);
    let p = 0, v = 0, S = 0, m = 0, h = 0, E = 0, U = 0, M = 0, y = 0, b = 0, R = 0, _ = 0, T = 0, D = 0;
    c.sort(Xm);
    for (let P = 0, N = c.length; P < N; P++) {
      const L = c[P], z = L.color, V = L.intensity, I = L.distance;
      let q = null;
      if (L.shadow && L.shadow.map && (L.shadow.map.texture.format === $n ? q = L.shadow.map.texture : q = L.shadow.map.depthTexture || L.shadow.map.texture), L.isAmbientLight)
        u += z.r * V, d += z.g * V, f += z.b * V;
      else if (L.isLightProbe) {
        for (let W = 0; W < 9; W++)
          n.probe[W].addScaledVector(L.sh.coefficients[W], V);
        D++;
      } else if (L.isSunLight) {
        const W = e.get(L);
        if (W.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const G = L.shadow, Z = t.get(L);
          Z.shadowIntensity = G.intensity, Z.shadowBias = G.bias, Z.shadowNormalBias = G.normalBias, Z.shadowRadius = G.radius, Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()), n.sunShadow[v] = Z, n.sunShadowMap[v] = q;
          const pe = G.getViewportCount();
          for (let xe = 0; xe < pe; xe++)
            n.sunShadowMatrix[S + xe] = G.getMatrix(xe), n.sunShadowCascade[S + xe] = G._cascadeData[xe];
          S += pe, v++;
        }
        n.sun[p] = W, p++;
      } else if (L.isDirectionalLight) {
        const W = e.get(L);
        if (W.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const G = L.shadow, Z = t.get(L);
          Z.shadowIntensity = G.intensity, Z.shadowBias = G.bias, Z.shadowNormalBias = G.normalBias, Z.shadowRadius = G.radius, Z.shadowMapSize = G.mapSize, n.directionalShadow[m] = Z, n.directionalShadowMap[m] = q, n.directionalShadowMatrix[m] = L.shadow.matrix, y++;
        }
        n.directional[m] = W, m++;
      } else if (L.isSpotLight) {
        const W = e.get(L);
        W.position.setFromMatrixPosition(L.matrixWorld), W.color.copy(z).multiplyScalar(V), W.distance = I, W.coneCos = Math.cos(L.angle), W.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), W.decay = L.decay, n.spot[E] = W;
        const G = L.shadow;
        if (L.map && (n.spotLightMap[_] = L.map, _++, G.updateMatrices(L), L.castShadow && T++), n.spotLightMatrix[E] = G.matrix, L.castShadow) {
          const Z = t.get(L);
          Z.shadowIntensity = G.intensity, Z.shadowBias = G.bias, Z.shadowNormalBias = G.normalBias, Z.shadowRadius = G.radius, Z.shadowMapSize = G.mapSize, n.spotShadow[E] = Z, n.spotShadowMap[E] = q, R++;
        }
        E++;
      } else if (L.isRectAreaLight) {
        const W = e.get(L);
        W.color.copy(z).multiplyScalar(V), W.halfWidth.set(L.width * 0.5, 0, 0), W.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[U] = W, U++;
      } else if (L.isPointLight) {
        const W = e.get(L);
        if (W.color.copy(L.color).multiplyScalar(L.intensity), W.distance = L.distance, W.decay = L.decay, L.castShadow) {
          const G = L.shadow, Z = t.get(L);
          Z.shadowIntensity = G.intensity, Z.shadowBias = G.bias, Z.shadowNormalBias = G.normalBias, Z.shadowRadius = G.radius, Z.shadowMapSize = G.mapSize, Z.shadowCameraNear = G.camera.near, Z.shadowCameraFar = G.camera.far, n.pointShadow[h] = Z, n.pointShadowMap[h] = q, n.pointShadowMatrix[h] = L.shadow.matrix, b++;
        }
        n.point[h] = W, h++;
      } else if (L.isHemisphereLight) {
        const W = e.get(L);
        W.skyColor.copy(L.color).multiplyScalar(V), W.groundColor.copy(L.groundColor).multiplyScalar(V), n.hemi[M] = W, M++;
      }
    }
    U > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = he.LTC_FLOAT_1, n.rectAreaLTC2 = he.LTC_FLOAT_2) : (n.rectAreaLTC1 = he.LTC_HALF_1, n.rectAreaLTC2 = he.LTC_HALF_2)), n.ambient[0] = u, n.ambient[1] = d, n.ambient[2] = f;
    const C = n.hash;
    (C.sunLength !== p || C.directionalLength !== m || C.pointLength !== h || C.spotLength !== E || C.rectAreaLength !== U || C.hemiLength !== M || C.numSunShadows !== v || C.numDirectionalShadows !== y || C.numPointShadows !== b || C.numSpotShadows !== R || C.numSpotMaps !== _ || C.numLightProbes !== D) && (n.sun.length = p, n.directional.length = m, n.spot.length = E, n.rectArea.length = U, n.point.length = h, n.hemi.length = M, n.sunShadow.length = v, n.sunShadowMap.length = v, n.sunShadowMatrix.length = S, n.sunShadowCascade.length = S, n.directionalShadow.length = y, n.directionalShadowMap.length = y, n.directionalShadowMatrix.length = y, n.pointShadow.length = b, n.pointShadowMap.length = b, n.pointShadowMatrix.length = b, n.spotShadow.length = R, n.spotShadowMap.length = R, n.spotLightMatrix.length = R + _ - T, n.spotLightMap.length = _, n.numSpotLightShadowsWithMaps = T, n.numLightProbes = D, C.sunLength = p, C.directionalLength = m, C.pointLength = h, C.spotLength = E, C.rectAreaLength = U, C.hemiLength = M, C.numSunShadows = v, C.numDirectionalShadows = y, C.numPointShadows = b, C.numSpotShadows = R, C.numSpotMaps = _, C.numLightProbes = D, n.version = Wm++);
  }
  function l(c, u) {
    let d = 0, f = 0, p = 0, v = 0, S = 0, m = 0;
    const h = u.matrixWorldInverse;
    for (let E = 0, U = c.length; E < U; E++) {
      const M = c[E];
      if (M.isSunLight) {
        const y = n.sun[d];
        y.direction.setFromMatrixPosition(M.matrixWorld), y.direction.transformDirection(h), d++;
      } else if (M.isDirectionalLight) {
        const y = n.directional[f];
        y.direction.setFromMatrixPosition(M.matrixWorld), r.setFromMatrixPosition(M.target.matrixWorld), y.direction.sub(r), y.direction.transformDirection(h), f++;
      } else if (M.isSpotLight) {
        const y = n.spot[v];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(h), y.direction.setFromMatrixPosition(M.matrixWorld), r.setFromMatrixPosition(M.target.matrixWorld), y.direction.sub(r), y.direction.transformDirection(h), v++;
      } else if (M.isRectAreaLight) {
        const y = n.rectArea[S];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(h), a.identity(), s.copy(M.matrixWorld), s.premultiply(h), a.extractRotation(s), y.halfWidth.set(M.width * 0.5, 0, 0), y.halfHeight.set(0, M.height * 0.5, 0), y.halfWidth.applyMatrix4(a), y.halfHeight.applyMatrix4(a), S++;
      } else if (M.isPointLight) {
        const y = n.point[p];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(h), p++;
      } else if (M.isHemisphereLight) {
        const y = n.hemi[m];
        y.direction.setFromMatrixPosition(M.matrixWorld), y.direction.transformDirection(h), m++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function tl(i) {
  const e = new Ym(i), t = [], n = [], r = [];
  function s(f) {
    d.camera = f, t.length = 0, n.length = 0, r.length = 0;
  }
  function a(f) {
    t.push(f);
  }
  function o(f) {
    n.push(f);
  }
  function l(f) {
    r.push(f);
  }
  function c() {
    e.setup(t);
  }
  function u(f) {
    e.setupView(t, f);
  }
  const d = {
    lightsArray: t,
    shadowsArray: n,
    lightProbeGridArray: r,
    camera: null,
    lights: e,
    transmissionRenderTarget: {},
    textureUnits: 0
  };
  return {
    init: s,
    state: d,
    setupLights: c,
    setupLightsView: u,
    pushLight: a,
    pushShadow: o,
    pushLightProbeGrid: l
  };
}
function qm(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    const a = e.get(r);
    let o;
    return a === void 0 ? (o = new tl(i), e.set(r, [o])) : s >= a.length ? (o = new tl(i), a.push(o)) : o = a[s], o;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: n
  };
}
const Km = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Zm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, $m = [
  /* @__PURE__ */ new k(1, 0, 0),
  /* @__PURE__ */ new k(-1, 0, 0),
  /* @__PURE__ */ new k(0, 1, 0),
  /* @__PURE__ */ new k(0, -1, 0),
  /* @__PURE__ */ new k(0, 0, 1),
  /* @__PURE__ */ new k(0, 0, -1)
], Jm = [
  /* @__PURE__ */ new k(0, -1, 0),
  /* @__PURE__ */ new k(0, -1, 0),
  /* @__PURE__ */ new k(0, 0, 1),
  /* @__PURE__ */ new k(0, 0, -1),
  /* @__PURE__ */ new k(0, -1, 0),
  /* @__PURE__ */ new k(0, -1, 0)
], nl = /* @__PURE__ */ new _t(), Bi = /* @__PURE__ */ new k(), Rs = /* @__PURE__ */ new k();
function Qm(i, e, t) {
  let n = new Yl();
  const r = new De(), s = new De(), a = new Ke(), o = new lf(), l = new cf(), c = {}, u = t.maxTextureSize, d = { [Kn]: Bt, [Bt]: Kn, [nn]: nn }, f = new Nt({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new De() },
      radius: { value: 4 }
    },
    vertexShader: Km,
    fragmentShader: Zm
  }), p = f.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const v = new At();
  v.setAttribute(
    "position",
    new It(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const S = new Jt(v, f), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Pr;
  let h = this.type;
  this.render = function(b, R, _) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || b.length === 0) return;
    this.type === Fc && (Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = Pr);
    const T = i.getRenderTarget(), D = i.getActiveCubeFace(), C = i.getActiveMipmapLevel(), P = i.state;
    P.setBlending(Ht), P.buffers.depth.getReversed() === !0 ? P.buffers.color.setClear(0, 0, 0, 0) : P.buffers.color.setClear(1, 1, 1, 1), P.buffers.depth.setTest(!0), P.setScissorTest(!1);
    const N = h !== this.type;
    N && R.traverse(function(L) {
      L.material && (Array.isArray(L.material) ? L.material.forEach((z) => z.needsUpdate = !0) : L.material.needsUpdate = !0);
    });
    for (let L = 0, z = b.length; L < z; L++) {
      const V = b[L], I = V.shadow;
      if (I === void 0) {
        Oe("WebGLShadowMap:", V, "has no shadow.");
        continue;
      }
      if (I.autoUpdate === !1 && I.needsUpdate === !1) continue;
      r.copy(I.mapSize);
      const q = I.getFrameExtents();
      r.multiply(q), s.copy(I.mapSize), (r.x > u || r.y > u) && (r.x > u && (s.x = Math.floor(u / q.x), r.x = s.x * q.x, I.mapSize.x = s.x), r.y > u && (s.y = Math.floor(u / q.y), r.y = s.y * q.y, I.mapSize.y = s.y));
      const W = i.state.buffers.depth.getReversed();
      if (I.camera._reversedDepth = W, I.map === null || N === !0) {
        if (I.map !== null && (I.map.depthTexture !== null && (I.map.depthTexture.dispose(), I.map.depthTexture = null), I.map.dispose()), this.type === zi) {
          if (V.isPointLight) {
            Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          I.map = new Tt(r.x, r.y, {
            format: $n,
            type: mn,
            minFilter: Et,
            magFilter: Et,
            generateMipmaps: !1
          }), I.map.texture.name = V.name + ".shadowMap", I.map.depthTexture = new $i(r.x, r.y, sn), I.map.depthTexture.name = V.name + ".shadowMapDepth", I.map.depthTexture.format = En, I.map.depthTexture.compareFunction = null, I.map.depthTexture.minFilter = mt, I.map.depthTexture.magFilter = mt;
        } else
          V.isPointLight ? (I.map = new jl(r.x), I.map.depthTexture = new tf(r.x, pn)) : (I.map = new Tt(r.x, r.y), I.map.depthTexture = new $i(r.x, r.y, pn)), I.map.depthTexture.name = V.name + ".shadowMap", I.map.depthTexture.format = En, this.type === Pr ? (I.map.depthTexture.compareFunction = W ? La : Pa, I.map.depthTexture.minFilter = Et, I.map.depthTexture.magFilter = Et) : (I.map.depthTexture.compareFunction = null, I.map.depthTexture.minFilter = mt, I.map.depthTexture.magFilter = mt);
        I.camera.updateProjectionMatrix();
      }
      I.map.isWebGLCubeRenderTarget !== !0 && (I.map.width !== r.x || I.map.height !== r.y) && I.map.setSize(r.x, r.y);
      const G = I.map.isWebGLCubeRenderTarget ? 6 : I.getViewportCount();
      V.isPointLight !== !0 && I.updateMatrices(V, _);
      for (let Z = 0; Z < G; Z++) {
        const pe = I.getCamera(Z);
        if (V.isPointLight) {
          const xe = I.camera, Ge = I.matrix, ye = V.distance || xe.far;
          ye !== xe.far && (xe.far = ye, xe.updateProjectionMatrix()), Bi.setFromMatrixPosition(V.matrixWorld), xe.position.copy(Bi), Rs.copy(xe.position), Rs.add($m[Z]), xe.up.copy(Jm[Z]), xe.lookAt(Rs), xe.updateMatrixWorld(), Ge.makeTranslation(-Bi.x, -Bi.y, -Bi.z), nl.multiplyMatrices(xe.projectionMatrix, xe.matrixWorldInverse), I._frustum.setFromProjectionMatrix(nl, xe.coordinateSystem, xe.reversedDepth);
        }
        if (I.map.isWebGLCubeRenderTarget)
          i.setRenderTarget(I.map, Z), i.clear();
        else {
          Z === 0 && (i.setRenderTarget(I.map), i.clear());
          const xe = I.getViewport(Z);
          a.set(
            s.x * xe.x,
            s.y * xe.y,
            s.x * xe.z,
            s.y * xe.w
          ), P.viewport(a);
        }
        n = I.getFrustum(Z), M(R, _, pe, V, this.type);
      }
      I.isPointLightShadow !== !0 && this.type === zi && E(I, _), I.needsUpdate = !1;
    }
    h = this.type, m.needsUpdate = !1, i.setRenderTarget(T, D, C);
  };
  function E(b, R) {
    const _ = e.update(S);
    f.defines.VSM_SAMPLES !== b.blurSamples && (f.defines.VSM_SAMPLES = b.blurSamples, p.defines.VSM_SAMPLES = b.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), b.mapPass === null ? b.mapPass = new Tt(r.x, r.y, {
      format: $n,
      type: mn
    }) : (b.mapPass.width !== b.map.width || b.mapPass.height !== b.map.height) && b.mapPass.setSize(b.map.width, b.map.height), f.uniforms.shadow_pass.value = b.map.depthTexture, f.uniforms.resolution.value.set(b.map.width, b.map.height), f.uniforms.radius.value = b.radius, i.setRenderTarget(b.mapPass), i.clear(), i.renderBufferDirect(R, null, _, f, S, null), p.uniforms.shadow_pass.value = b.mapPass.texture, p.uniforms.resolution.value.set(b.map.width, b.map.height), p.uniforms.radius.value = b.radius, i.setRenderTarget(b.map), i.clear(), i.renderBufferDirect(R, null, _, p, S, null);
  }
  function U(b, R, _, T) {
    let D = null;
    const C = _.isPointLight === !0 ? b.customDistanceMaterial : b.customDepthMaterial;
    if (C !== void 0)
      D = C;
    else if (D = _.isPointLight === !0 ? l : o, i.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0 || R.alphaToCoverage === !0) {
      const P = D.uuid, N = R.uuid;
      let L = c[P];
      L === void 0 && (L = {}, c[P] = L);
      let z = L[N];
      z === void 0 && (z = D.clone(), L[N] = z, R.addEventListener("dispose", y)), D = z;
    }
    if (D.visible = R.visible, D.wireframe = R.wireframe, T === zi ? D.side = R.shadowSide !== null ? R.shadowSide : R.side : D.side = R.shadowSide !== null ? R.shadowSide : d[R.side], D.alphaMap = R.alphaMap, D.alphaTest = R.alphaToCoverage === !0 ? 0.5 : R.alphaTest, D.map = R.map, D.clipShadows = R.clipShadows, D.clippingPlanes = R.clippingPlanes, D.clipIntersection = R.clipIntersection, D.displacementMap = R.displacementMap, D.displacementScale = R.displacementScale, D.displacementBias = R.displacementBias, D.wireframeLinewidth = R.wireframeLinewidth, D.linewidth = R.linewidth, _.isPointLight === !0 && D.isMeshDistanceMaterial === !0) {
      const P = i.properties.get(D);
      P.light = _;
    }
    return D;
  }
  function M(b, R, _, T, D) {
    if (b.visible === !1) return;
    if (b.layers.test(R.layers) && (b.isMesh || b.isLine || b.isPoints) && (b.castShadow || b.receiveShadow && D === zi) && (!b.frustumCulled || b.intersectsFrustum(n))) {
      b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse, b.matrixWorld);
      const N = e.update(b), L = b.material;
      if (Array.isArray(L)) {
        const z = N.groups;
        for (let V = 0, I = z.length; V < I; V++) {
          const q = z[V], W = L[q.materialIndex];
          if (W && W.visible) {
            const G = U(b, W, T, D);
            b.onBeforeShadow(i, b, R, _, N, G, q), i.renderBufferDirect(_, null, N, G, b, q), b.onAfterShadow(i, b, R, _, N, G, q);
          }
        }
      } else if (L.visible) {
        const z = U(b, L, T, D);
        b.onBeforeShadow(i, b, R, _, N, z, null), i.renderBufferDirect(_, null, N, z, b, null), b.onAfterShadow(i, b, R, _, N, z, null);
      }
    }
    const P = b.children;
    for (let N = 0, L = P.length; N < L; N++)
      M(P[N], R, _, T, D);
  }
  function y(b) {
    b.target.removeEventListener("dispose", y);
    for (const _ in c) {
      const T = c[_], D = b.target.uuid;
      D in T && (T[D].dispose(), delete T[D]);
    }
  }
}
function jm(i, e) {
  function t() {
    let B = !1;
    const fe = new Ke();
    let ne = null;
    const de = new Ke(0, 0, 0, 0);
    return {
      setMask: function(_e) {
        ne !== _e && !B && (i.colorMask(_e, _e, _e, _e), ne = _e);
      },
      setLocked: function(_e) {
        B = _e;
      },
      setClear: function(_e, ie, Le, Re, ut) {
        ut === !0 && (_e *= Re, ie *= Re, Le *= Re), fe.set(_e, ie, Le, Re), de.equals(fe) === !1 && (i.clearColor(_e, ie, Le, Re), de.copy(fe));
      },
      reset: function() {
        B = !1, ne = null, de.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let B = !1, fe = !1, ne = null, de = null, _e = null;
    return {
      setReversed: function(ie) {
        if (fe !== ie) {
          const Le = e.get("EXT_clip_control");
          ie ? Le.clipControlEXT(Le.LOWER_LEFT_EXT, Le.ZERO_TO_ONE_EXT) : Le.clipControlEXT(Le.LOWER_LEFT_EXT, Le.NEGATIVE_ONE_TO_ONE_EXT), fe = ie;
          const Re = _e;
          _e = null, this.setClear(Re);
        }
      },
      getReversed: function() {
        return fe;
      },
      setTest: function(ie) {
        ie ? J(i.DEPTH_TEST) : se(i.DEPTH_TEST);
      },
      setMask: function(ie) {
        ne !== ie && !B && (i.depthMask(ie), ne = ie);
      },
      setFunc: function(ie) {
        if (fe && (ie = _u[ie]), de !== ie) {
          switch (ie) {
            case Ls:
              i.depthFunc(i.NEVER);
              break;
            case Ds:
              i.depthFunc(i.ALWAYS);
              break;
            case Is:
              i.depthFunc(i.LESS);
              break;
            case Yi:
              i.depthFunc(i.LEQUAL);
              break;
            case Us:
              i.depthFunc(i.EQUAL);
              break;
            case Ns:
              i.depthFunc(i.GEQUAL);
              break;
            case Fs:
              i.depthFunc(i.GREATER);
              break;
            case Os:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          de = ie;
        }
      },
      setLocked: function(ie) {
        B = ie;
      },
      setClear: function(ie) {
        _e !== ie && (_e = ie, fe && (ie = 1 - ie), i.clearDepth(ie));
      },
      reset: function() {
        B = !1, ne = null, de = null, _e = null, fe = !1;
      }
    };
  }
  function r() {
    let B = !1, fe = null, ne = null, de = null, _e = null, ie = null, Le = null, Re = null, ut = null;
    return {
      setTest: function(rt) {
        B || (rt ? J(i.STENCIL_TEST) : se(i.STENCIL_TEST));
      },
      setMask: function(rt) {
        fe !== rt && !B && (i.stencilMask(rt), fe = rt);
      },
      setFunc: function(rt, Qt, an) {
        (ne !== rt || de !== Qt || _e !== an) && (i.stencilFunc(rt, Qt, an), ne = rt, de = Qt, _e = an);
      },
      setOp: function(rt, Qt, an) {
        (ie !== rt || Le !== Qt || Re !== an) && (i.stencilOp(rt, Qt, an), ie = rt, Le = Qt, Re = an);
      },
      setLocked: function(rt) {
        B = rt;
      },
      setClear: function(rt) {
        ut !== rt && (i.clearStencil(rt), ut = rt);
      },
      reset: function() {
        B = !1, fe = null, ne = null, de = null, _e = null, ie = null, Le = null, Re = null, ut = null;
      }
    };
  }
  const s = new t(), a = new n(), o = new r(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let u = {}, d = {}, f = {}, p = /* @__PURE__ */ new WeakMap(), v = [], S = null, m = !1, h = null, E = null, U = null, M = null, y = null, b = null, R = null, _ = new nt(0, 0, 0), T = 0, D = !1, C = null, P = null, N = null, L = null, z = null;
  const V = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let I = !1, q = 0;
  const W = i.getParameter(i.VERSION);
  W.indexOf("WebGL") !== -1 ? (q = parseFloat(/^WebGL (\d)/.exec(W)[1]), I = q >= 1) : W.indexOf("OpenGL ES") !== -1 && (q = parseFloat(/^OpenGL ES (\d)/.exec(W)[1]), I = q >= 2);
  let G = null, Z = {};
  const pe = i.getParameter(i.SCISSOR_BOX), xe = i.getParameter(i.VIEWPORT), Ge = new Ke().fromArray(pe), ye = new Ke().fromArray(xe);
  function Be(B, fe, ne, de) {
    const _e = new Uint8Array(4), ie = i.createTexture();
    i.bindTexture(B, ie), i.texParameteri(B, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(B, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Le = 0; Le < ne; Le++)
      B === i.TEXTURE_3D || B === i.TEXTURE_2D_ARRAY ? i.texImage3D(fe, 0, i.RGBA, 1, 1, de, 0, i.RGBA, i.UNSIGNED_BYTE, _e) : i.texImage2D(fe + Le, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, _e);
    return ie;
  }
  const Q = {};
  Q[i.TEXTURE_2D] = Be(i.TEXTURE_2D, i.TEXTURE_2D, 1), Q[i.TEXTURE_CUBE_MAP] = Be(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Q[i.TEXTURE_2D_ARRAY] = Be(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Q[i.TEXTURE_3D] = Be(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), J(i.DEPTH_TEST), a.setFunc(Yi), We(!1), je(io), J(i.CULL_FACE), qe(Ht);
  function J(B) {
    u[B] !== !0 && (i.enable(B), u[B] = !0);
  }
  function se(B) {
    u[B] !== !1 && (i.disable(B), u[B] = !1);
  }
  function Te(B, fe) {
    return f[B] !== fe ? (i.bindFramebuffer(B, fe), f[B] = fe, B === i.DRAW_FRAMEBUFFER && (f[i.FRAMEBUFFER] = fe), B === i.FRAMEBUFFER && (f[i.DRAW_FRAMEBUFFER] = fe), !0) : !1;
  }
  function oe(B, fe) {
    let ne = v, de = !1;
    if (B) {
      ne = p.get(fe), ne === void 0 && (ne = [], p.set(fe, ne));
      const _e = B.textures;
      if (ne.length !== _e.length || ne[0] !== i.COLOR_ATTACHMENT0) {
        for (let ie = 0, Le = _e.length; ie < Le; ie++)
          ne[ie] = i.COLOR_ATTACHMENT0 + ie;
        ne.length = _e.length, de = !0;
      }
    } else
      ne[0] !== i.BACK && (ne[0] = i.BACK, de = !0);
    de && i.drawBuffers(ne);
  }
  function Ie(B) {
    return S !== B ? (i.useProgram(B), S = B, !0) : !1;
  }
  const Je = {
    [gi]: i.FUNC_ADD,
    [Bc]: i.FUNC_SUBTRACT,
    [zc]: i.FUNC_REVERSE_SUBTRACT
  };
  Je[kc] = i.MIN, Je[Gc] = i.MAX;
  const ze = {
    [Hc]: i.ZERO,
    [Vc]: i.ONE,
    [Wc]: i.SRC_COLOR,
    [Sl]: i.SRC_ALPHA,
    [$c]: i.SRC_ALPHA_SATURATE,
    [Kc]: i.DST_COLOR,
    [Yc]: i.DST_ALPHA,
    [Xc]: i.ONE_MINUS_SRC_COLOR,
    [yl]: i.ONE_MINUS_SRC_ALPHA,
    [Zc]: i.ONE_MINUS_DST_COLOR,
    [qc]: i.ONE_MINUS_DST_ALPHA,
    [Jc]: i.CONSTANT_COLOR,
    [Qc]: i.ONE_MINUS_CONSTANT_COLOR,
    [jc]: i.CONSTANT_ALPHA,
    [eu]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function qe(B, fe, ne, de, _e, ie, Le, Re, ut, rt) {
    if (B === Ht) {
      m === !0 && (se(i.BLEND), m = !1);
      return;
    }
    if (m === !1 && (J(i.BLEND), m = !0), B !== Oc) {
      if (B !== h || rt !== D) {
        if ((E !== gi || y !== gi) && (i.blendEquation(i.FUNC_ADD), E = gi, y = gi), rt)
          switch (B) {
            case Gi:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ro:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case so:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case ao:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              tt("WebGLState: Invalid blending: ", B);
              break;
          }
        else
          switch (B) {
            case Gi:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ro:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case so:
              tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case ao:
              tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              tt("WebGLState: Invalid blending: ", B);
              break;
          }
        U = null, M = null, b = null, R = null, _.set(0, 0, 0), T = 0, h = B, D = rt;
      }
      return;
    }
    _e = _e || fe, ie = ie || ne, Le = Le || de, (fe !== E || _e !== y) && (i.blendEquationSeparate(Je[fe], Je[_e]), E = fe, y = _e), (ne !== U || de !== M || ie !== b || Le !== R) && (i.blendFuncSeparate(ze[ne], ze[de], ze[ie], ze[Le]), U = ne, M = de, b = ie, R = Le), (Re.equals(_) === !1 || ut !== T) && (i.blendColor(Re.r, Re.g, Re.b, ut), _.copy(Re), T = ut), h = B, D = !1;
  }
  function it(B, fe) {
    B.side === nn ? se(i.CULL_FACE) : J(i.CULL_FACE);
    let ne = B.side === Bt;
    fe && (ne = !ne), We(ne), B.blending === Gi && B.transparent === !1 ? qe(Ht) : qe(B.blending, B.blendEquation, B.blendSrc, B.blendDst, B.blendEquationAlpha, B.blendSrcAlpha, B.blendDstAlpha, B.blendColor, B.blendAlpha, B.premultipliedAlpha), a.setFunc(B.depthFunc), a.setTest(B.depthTest), a.setMask(B.depthWrite), s.setMask(B.colorWrite);
    const de = B.stencilWrite;
    o.setTest(de), de && (o.setMask(B.stencilWriteMask), o.setFunc(B.stencilFunc, B.stencilRef, B.stencilFuncMask), o.setOp(B.stencilFail, B.stencilZFail, B.stencilZPass)), ee(B.polygonOffset, B.polygonOffsetFactor, B.polygonOffsetUnits), B.alphaToCoverage === !0 ? J(i.SAMPLE_ALPHA_TO_COVERAGE) : se(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function We(B) {
    C !== B && (B ? i.frontFace(i.CW) : i.frontFace(i.CCW), C = B);
  }
  function je(B) {
    B !== Uc ? (J(i.CULL_FACE), B !== P && (B === io ? i.cullFace(i.BACK) : B === Nc ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : se(i.CULL_FACE), P = B;
  }
  function dt(B) {
    B !== N && (I && i.lineWidth(B), N = B);
  }
  function ee(B, fe, ne) {
    B ? (J(i.POLYGON_OFFSET_FILL), (L !== fe || z !== ne) && (L = fe, z = ne, a.getReversed() && (fe = -fe), i.polygonOffset(fe, ne))) : se(i.POLYGON_OFFSET_FILL);
  }
  function ve(B) {
    B ? J(i.SCISSOR_TEST) : se(i.SCISSOR_TEST);
  }
  function Ne(B) {
    B === void 0 && (B = i.TEXTURE0 + V - 1), G !== B && (i.activeTexture(B), G = B);
  }
  function w(B, fe, ne) {
    ne === void 0 && (G === null ? ne = i.TEXTURE0 + V - 1 : ne = G);
    let de = Z[ne];
    de === void 0 && (de = { type: void 0, texture: void 0 }, Z[ne] = de), (de.type !== B || de.texture !== fe) && (G !== ne && (i.activeTexture(ne), G = ne), i.bindTexture(B, fe || Q[B]), de.type = B, de.texture = fe);
  }
  function Fe() {
    const B = Z[G];
    B !== void 0 && B.type !== void 0 && (i.bindTexture(B.type, null), B.type = void 0, B.texture = void 0);
  }
  function Pe() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function A() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function g() {
    try {
      i.texSubImage2D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function F() {
    try {
      i.texSubImage3D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function H() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function j() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function re() {
    try {
      i.texStorage2D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function le() {
    try {
      i.texStorage3D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function K() {
    try {
      i.texImage2D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function te() {
    try {
      i.texImage3D(...arguments);
    } catch (B) {
      tt("WebGLState:", B);
    }
  }
  function ce(B) {
    return d[B] !== void 0 ? d[B] : i.getParameter(B);
  }
  function be(B, fe) {
    d[B] !== fe && (i.pixelStorei(B, fe), d[B] = fe);
  }
  function ue(B) {
    Ge.equals(B) === !1 && (i.scissor(B.x, B.y, B.z, B.w), Ge.copy(B));
  }
  function ae(B) {
    ye.equals(B) === !1 && (i.viewport(B.x, B.y, B.z, B.w), ye.copy(B));
  }
  function Ee(B, fe) {
    let ne = c.get(fe);
    ne === void 0 && (ne = /* @__PURE__ */ new WeakMap(), c.set(fe, ne));
    let de = ne.get(B);
    de === void 0 && (de = i.getUniformBlockIndex(fe, B.name), ne.set(B, de));
  }
  function Ue(B, fe) {
    const de = c.get(fe).get(B);
    l.get(fe) !== de && (i.uniformBlockBinding(fe, de, B.__bindingPointIndex), l.set(fe, de));
  }
  function Ve() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), a.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), i.pixelStorei(i.PACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL), i.pixelStorei(i.PACK_ROW_LENGTH, 0), i.pixelStorei(i.PACK_SKIP_PIXELS, 0), i.pixelStorei(i.PACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_ROW_LENGTH, 0), i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0), i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0), i.pixelStorei(i.UNPACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0), u = {}, d = {}, G = null, Z = {}, f = {}, p = /* @__PURE__ */ new WeakMap(), v = [], S = null, m = !1, h = null, E = null, U = null, M = null, y = null, b = null, R = null, _ = new nt(0, 0, 0), T = 0, D = !1, C = null, P = null, N = null, L = null, z = null, Ge.set(0, 0, i.canvas.width, i.canvas.height), ye.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: s,
      depth: a,
      stencil: o
    },
    enable: J,
    disable: se,
    bindFramebuffer: Te,
    drawBuffers: oe,
    useProgram: Ie,
    setBlending: qe,
    setMaterial: it,
    setFlipSided: We,
    setCullFace: je,
    setLineWidth: dt,
    setPolygonOffset: ee,
    setScissorTest: ve,
    activeTexture: Ne,
    bindTexture: w,
    unbindTexture: Fe,
    compressedTexImage2D: Pe,
    compressedTexImage3D: A,
    texImage2D: K,
    texImage3D: te,
    pixelStorei: be,
    getParameter: ce,
    updateUBOMapping: Ee,
    uniformBlockBinding: Ue,
    texStorage2D: re,
    texStorage3D: le,
    texSubImage2D: g,
    texSubImage3D: F,
    compressedTexSubImage2D: H,
    compressedTexSubImage3D: j,
    scissor: ue,
    viewport: ae,
    reset: Ve
  };
}
function eg(i, e, t, n, r, s, a) {
  const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new De(), u = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new Set();
  let f;
  const p = /* @__PURE__ */ new WeakMap();
  let v = !1;
  try {
    v = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function S(A, g) {
    return v ? new OffscreenCanvas(A, g) : kr("canvas");
  }
  function m(A, g, F) {
    let H = 1;
    const j = Pe(A);
    if ((j.width > F || j.height > F) && (H = F / Math.max(j.width, j.height)), H < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const re = Math.floor(H * j.width), le = Math.floor(H * j.height);
        f === void 0 && (f = S(re, le));
        const K = g ? S(re, le) : f;
        return K.width = re, K.height = le, K.getContext("2d").drawImage(A, 0, 0, re, le), Oe("WebGLRenderer: Texture has been resized from (" + j.width + "x" + j.height + ") to (" + re + "x" + le + ")."), K;
      } else
        return "data" in A && Oe("WebGLRenderer: Image in DataTexture is too big (" + j.width + "x" + j.height + ")."), A;
    return A;
  }
  function h(A) {
    return A.generateMipmaps;
  }
  function E(A) {
    i.generateMipmap(A);
  }
  function U(A) {
    return A.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? i.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function M(A, g, F, H, j, re = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let le;
    H && (le = e.get("EXT_texture_norm16"), le || Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let K = g;
    if (g === i.RED && (F === i.FLOAT && (K = i.R32F), F === i.HALF_FLOAT && (K = i.R16F), F === i.UNSIGNED_BYTE && (K = i.R8), F === i.UNSIGNED_SHORT && le && (K = le.R16_EXT), F === i.SHORT && le && (K = le.R16_SNORM_EXT)), g === i.RED_INTEGER && (F === i.UNSIGNED_BYTE && (K = i.R8UI), F === i.UNSIGNED_SHORT && (K = i.R16UI), F === i.UNSIGNED_INT && (K = i.R32UI), F === i.BYTE && (K = i.R8I), F === i.SHORT && (K = i.R16I), F === i.INT && (K = i.R32I)), g === i.RG && (F === i.FLOAT && (K = i.RG32F), F === i.HALF_FLOAT && (K = i.RG16F), F === i.UNSIGNED_BYTE && (K = i.RG8), F === i.UNSIGNED_SHORT && le && (K = le.RG16_EXT), F === i.SHORT && le && (K = le.RG16_SNORM_EXT)), g === i.RG_INTEGER && (F === i.UNSIGNED_BYTE && (K = i.RG8UI), F === i.UNSIGNED_SHORT && (K = i.RG16UI), F === i.UNSIGNED_INT && (K = i.RG32UI), F === i.BYTE && (K = i.RG8I), F === i.SHORT && (K = i.RG16I), F === i.INT && (K = i.RG32I)), g === i.RGB_INTEGER && (F === i.UNSIGNED_BYTE && (K = i.RGB8UI), F === i.UNSIGNED_SHORT && (K = i.RGB16UI), F === i.UNSIGNED_INT && (K = i.RGB32UI), F === i.BYTE && (K = i.RGB8I), F === i.SHORT && (K = i.RGB16I), F === i.INT && (K = i.RGB32I)), g === i.RGBA_INTEGER && (F === i.UNSIGNED_BYTE && (K = i.RGBA8UI), F === i.UNSIGNED_SHORT && (K = i.RGBA16UI), F === i.UNSIGNED_INT && (K = i.RGBA32UI), F === i.BYTE && (K = i.RGBA8I), F === i.SHORT && (K = i.RGBA16I), F === i.INT && (K = i.RGBA32I)), g === i.RGB && (F === i.UNSIGNED_SHORT && le && (K = le.RGB16_EXT), F === i.SHORT && le && (K = le.RGB16_SNORM_EXT), F === i.UNSIGNED_INT_5_9_9_9_REV && (K = i.RGB9_E5), F === i.UNSIGNED_INT_10F_11F_11F_REV && (K = i.R11F_G11F_B10F)), g === i.RGBA) {
      const te = re ? Br : Qe.getTransfer(j);
      F === i.FLOAT && (K = i.RGBA32F), F === i.HALF_FLOAT && (K = i.RGBA16F), F === i.UNSIGNED_BYTE && (K = te === at ? i.SRGB8_ALPHA8 : i.RGBA8), F === i.UNSIGNED_SHORT && le && (K = le.RGBA16_EXT), F === i.SHORT && le && (K = le.RGBA16_SNORM_EXT), F === i.UNSIGNED_SHORT_4_4_4_4 && (K = i.RGBA4), F === i.UNSIGNED_SHORT_5_5_5_1 && (K = i.RGB5_A1);
    }
    return (K === i.R16F || K === i.R32F || K === i.RG16F || K === i.RG32F || K === i.RGBA16F || K === i.RGBA32F) && e.get("EXT_color_buffer_float"), K;
  }
  function y(A, g) {
    let F;
    return A ? g === null || g === pn || g === Ki ? F = i.DEPTH24_STENCIL8 : g === sn ? F = i.DEPTH32F_STENCIL8 : g === qi && (F = i.DEPTH24_STENCIL8, Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : g === null || g === pn || g === Ki ? F = i.DEPTH_COMPONENT24 : g === sn ? F = i.DEPTH_COMPONENT32F : g === qi && (F = i.DEPTH_COMPONENT16), F;
  }
  function b(A, g) {
    return h(A) === !0 || A.isFramebufferTexture && A.minFilter !== mt && A.minFilter !== Et ? Math.log2(Math.max(g.width, g.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? g.mipmaps.length : 1;
  }
  function R(A) {
    const g = A.target;
    g.removeEventListener("dispose", R), T(g), g.isVideoTexture && u.delete(g), g.isHTMLTexture && d.delete(g);
  }
  function _(A) {
    const g = A.target;
    g.removeEventListener("dispose", _), C(g);
  }
  function T(A) {
    const g = n.get(A);
    if (g.__webglInit === void 0) return;
    const F = A.source, H = p.get(F);
    if (H) {
      const j = H[g.__cacheKey];
      j.usedTimes--, j.usedTimes === 0 && D(A), Object.keys(H).length === 0 && p.delete(F);
    }
    n.remove(A);
  }
  function D(A) {
    const g = n.get(A);
    i.deleteTexture(g.__webglTexture);
    const F = A.source, H = p.get(F);
    delete H[g.__cacheKey], a.memory.textures--;
  }
  function C(A) {
    const g = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let H = 0; H < 6; H++) {
        if (Array.isArray(g.__webglFramebuffer[H]))
          for (let j = 0; j < g.__webglFramebuffer[H].length; j++) i.deleteFramebuffer(g.__webglFramebuffer[H][j]);
        else
          i.deleteFramebuffer(g.__webglFramebuffer[H]);
        g.__webglDepthbuffer && i.deleteRenderbuffer(g.__webglDepthbuffer[H]);
      }
    else {
      if (Array.isArray(g.__webglFramebuffer))
        for (let H = 0; H < g.__webglFramebuffer.length; H++) i.deleteFramebuffer(g.__webglFramebuffer[H]);
      else
        i.deleteFramebuffer(g.__webglFramebuffer);
      if (g.__webglDepthbuffer && i.deleteRenderbuffer(g.__webglDepthbuffer), g.__webglMultisampledFramebuffer && i.deleteFramebuffer(g.__webglMultisampledFramebuffer), g.__webglColorRenderbuffer)
        for (let H = 0; H < g.__webglColorRenderbuffer.length; H++)
          g.__webglColorRenderbuffer[H] && i.deleteRenderbuffer(g.__webglColorRenderbuffer[H]);
      g.__webglDepthRenderbuffer && i.deleteRenderbuffer(g.__webglDepthRenderbuffer);
    }
    const F = A.textures;
    for (let H = 0, j = F.length; H < j; H++) {
      const re = n.get(F[H]);
      re.__webglTexture && (i.deleteTexture(re.__webglTexture), a.memory.textures--), n.remove(F[H]);
    }
    n.remove(A);
  }
  let P = 0;
  function N() {
    P = 0;
  }
  function L() {
    return P;
  }
  function z(A) {
    P = A;
  }
  function V() {
    const A = P;
    return A >= r.maxTextures && Oe("WebGLTextures: Trying to use " + (A + 1) + " texture units while this GPU supports only " + r.maxTextures), P += 1, A;
  }
  function I(A) {
    const g = [];
    return g.push(A.wrapS), g.push(A.wrapT), g.push(A.wrapR || 0), g.push(A.magFilter), g.push(A.minFilter), g.push(A.anisotropy), g.push(A.internalFormat), g.push(A.format), g.push(A.type), g.push(A.generateMipmaps), g.push(A.premultiplyAlpha), g.push(A.flipY), g.push(A.unpackAlignment), g.push(A.colorSpace), g.join();
  }
  function q(A, g) {
    const F = n.get(A);
    if (A.isVideoTexture && w(A), A.isRenderTargetTexture === !1 && A.isExternalTexture !== !0 && A.version > 0 && F.__version !== A.version) {
      const H = A.image;
      if (H === null)
        Oe("WebGLRenderer: Texture marked for update but no image data found.");
      else if (H.complete === !1)
        Oe("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        se(F, A, g);
        return;
      }
    } else A.isExternalTexture && (F.__webglTexture = A.sourceTexture ? A.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, F.__webglTexture, i.TEXTURE0 + g);
  }
  function W(A, g) {
    const F = n.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && F.__version !== A.version) {
      se(F, A, g);
      return;
    } else A.isExternalTexture && (F.__webglTexture = A.sourceTexture ? A.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D_ARRAY, F.__webglTexture, i.TEXTURE0 + g);
  }
  function G(A, g) {
    const F = n.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && F.__version !== A.version) {
      se(F, A, g);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, F.__webglTexture, i.TEXTURE0 + g);
  }
  function Z(A, g) {
    const F = n.get(A);
    if (A.isCubeDepthTexture !== !0 && A.version > 0 && F.__version !== A.version) {
      Te(F, A, g);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, F.__webglTexture, i.TEXTURE0 + g);
  }
  const pe = {
    [Bs]: i.REPEAT,
    [yn]: i.CLAMP_TO_EDGE,
    [zs]: i.MIRRORED_REPEAT
  }, xe = {
    [mt]: i.NEAREST,
    [iu]: i.NEAREST_MIPMAP_NEAREST,
    [nr]: i.NEAREST_MIPMAP_LINEAR,
    [Et]: i.LINEAR,
    [ts]: i.LINEAR_MIPMAP_NEAREST,
    [Wn]: i.LINEAR_MIPMAP_LINEAR
  }, Ge = {
    [ou]: i.NEVER,
    [du]: i.ALWAYS,
    [lu]: i.LESS,
    [Pa]: i.LEQUAL,
    [cu]: i.EQUAL,
    [La]: i.GEQUAL,
    [uu]: i.GREATER,
    [fu]: i.NOTEQUAL
  };
  function ye(A, g) {
    if (g.type === sn && e.has("OES_texture_float_linear") === !1 && (g.magFilter === Et || g.magFilter === ts || g.magFilter === nr || g.magFilter === Wn || g.minFilter === Et || g.minFilter === ts || g.minFilter === nr || g.minFilter === Wn) && Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(A, i.TEXTURE_WRAP_S, pe[g.wrapS]), i.texParameteri(A, i.TEXTURE_WRAP_T, pe[g.wrapT]), (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) && i.texParameteri(A, i.TEXTURE_WRAP_R, pe[g.wrapR]), i.texParameteri(A, i.TEXTURE_MAG_FILTER, xe[g.magFilter]), i.texParameteri(A, i.TEXTURE_MIN_FILTER, xe[g.minFilter]), g.compareFunction && (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, Ge[g.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (g.magFilter === mt || g.minFilter !== nr && g.minFilter !== Wn || g.type === sn && e.has("OES_texture_float_linear") === !1) return;
      if (g.anisotropy > 1 || n.get(g).__currentAnisotropy) {
        const F = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(A, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(g.anisotropy, r.getMaxAnisotropy())), n.get(g).__currentAnisotropy = g.anisotropy;
      }
    }
  }
  function Be(A, g) {
    let F = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, g.addEventListener("dispose", R));
    const H = g.source;
    let j = p.get(H);
    j === void 0 && (j = {}, p.set(H, j));
    const re = I(g);
    if (re !== A.__cacheKey) {
      j[re] === void 0 && (j[re] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, F = !0), j[re].usedTimes++;
      const le = j[A.__cacheKey];
      le !== void 0 && (j[A.__cacheKey].usedTimes--, le.usedTimes === 0 && D(g)), A.__cacheKey = re, A.__webglTexture = j[re].texture;
    }
    return F;
  }
  function Q(A, g, F) {
    return Math.floor(Math.floor(A / F) / g);
  }
  function J(A, g, F, H) {
    const re = A.updateRanges;
    if (re.length === 0)
      t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, g.width, g.height, F, H, g.data);
    else {
      re.sort((be, ue) => be.start - ue.start);
      let le = 0;
      for (let be = 1; be < re.length; be++) {
        const ue = re[le], ae = re[be], Ee = ue.start + ue.count, Ue = Q(ae.start, g.width, 4), Ve = Q(ue.start, g.width, 4);
        ae.start <= Ee + 1 && Ue === Ve && Q(ae.start + ae.count - 1, g.width, 4) === Ue ? ue.count = Math.max(
          ue.count,
          ae.start + ae.count - ue.start
        ) : (++le, re[le] = ae);
      }
      re.length = le + 1;
      const K = t.getParameter(i.UNPACK_ROW_LENGTH), te = t.getParameter(i.UNPACK_SKIP_PIXELS), ce = t.getParameter(i.UNPACK_SKIP_ROWS);
      t.pixelStorei(i.UNPACK_ROW_LENGTH, g.width);
      for (let be = 0, ue = re.length; be < ue; be++) {
        const ae = re[be], Ee = Math.floor(ae.start / 4), Ue = Math.ceil(ae.count / 4), Ve = Ee % g.width, B = Math.floor(Ee / g.width), fe = Ue, ne = 1;
        t.pixelStorei(i.UNPACK_SKIP_PIXELS, Ve), t.pixelStorei(i.UNPACK_SKIP_ROWS, B), t.texSubImage2D(i.TEXTURE_2D, 0, Ve, B, fe, ne, F, H, g.data);
      }
      A.clearUpdateRanges(), t.pixelStorei(i.UNPACK_ROW_LENGTH, K), t.pixelStorei(i.UNPACK_SKIP_PIXELS, te), t.pixelStorei(i.UNPACK_SKIP_ROWS, ce);
    }
  }
  function se(A, g, F) {
    let H = i.TEXTURE_2D;
    (g.isDataArrayTexture || g.isCompressedArrayTexture) && (H = i.TEXTURE_2D_ARRAY), g.isData3DTexture && (H = i.TEXTURE_3D);
    const j = Be(A, g), re = g.source;
    t.bindTexture(H, A.__webglTexture, i.TEXTURE0 + F);
    const le = n.get(re);
    if (re.version !== le.__version || j === !0) {
      if (t.activeTexture(i.TEXTURE0 + F), (typeof ImageBitmap < "u" && g.image instanceof ImageBitmap) === !1) {
        const ne = Qe.getPrimaries(Qe.workingColorSpace), de = g.colorSpace === In ? null : Qe.getPrimaries(g.colorSpace), _e = g.colorSpace === In || ne === de ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, g.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, g.premultiplyAlpha), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, _e);
      }
      t.pixelStorei(i.UNPACK_ALIGNMENT, g.unpackAlignment);
      let te = m(g.image, !1, r.maxTextureSize);
      te = Fe(g, te);
      const ce = s.convert(g.format, g.colorSpace), be = s.convert(g.type);
      let ue = M(g.internalFormat, ce, be, g.normalized, g.colorSpace, g.isVideoTexture);
      ye(H, g);
      let ae;
      const Ee = g.mipmaps, Ue = g.isVideoTexture !== !0, Ve = le.__version === void 0 || j === !0, B = re.dataReady, fe = b(g, te);
      if (g.isDepthTexture)
        ue = y(g.format === Xn, g.type), Ve && (Ue ? t.texStorage2D(i.TEXTURE_2D, 1, ue, te.width, te.height) : t.texImage2D(i.TEXTURE_2D, 0, ue, te.width, te.height, 0, ce, be, null));
      else if (g.isDataTexture)
        if (Ee.length > 0) {
          Ue && Ve && t.texStorage2D(i.TEXTURE_2D, fe, ue, Ee[0].width, Ee[0].height);
          for (let ne = 0, de = Ee.length; ne < de; ne++)
            ae = Ee[ne], Ue ? B && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, ae.width, ae.height, ce, be, ae.data) : t.texImage2D(i.TEXTURE_2D, ne, ue, ae.width, ae.height, 0, ce, be, ae.data);
          g.generateMipmaps = !1;
        } else
          Ue ? (Ve && t.texStorage2D(i.TEXTURE_2D, fe, ue, te.width, te.height), B && J(g, te, ce, be)) : t.texImage2D(i.TEXTURE_2D, 0, ue, te.width, te.height, 0, ce, be, te.data);
      else if (g.isCompressedTexture)
        if (g.isCompressedArrayTexture) {
          Ue && Ve && t.texStorage3D(i.TEXTURE_2D_ARRAY, fe, ue, Ee[0].width, Ee[0].height, te.depth);
          for (let ne = 0, de = Ee.length; ne < de; ne++)
            if (ae = Ee[ne], g.format !== Gt)
              if (ce !== null)
                if (Ue) {
                  if (B)
                    if (g.layerUpdates.size > 0) {
                      const _e = Uo(ae.width, ae.height, g.format, g.type);
                      for (const ie of g.layerUpdates) {
                        const Le = ae.data.subarray(
                          ie * _e / ae.data.BYTES_PER_ELEMENT,
                          (ie + 1) * _e / ae.data.BYTES_PER_ELEMENT
                        );
                        t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, ie, ae.width, ae.height, 1, ce, Le);
                      }
                    } else
                      t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, 0, ae.width, ae.height, te.depth, ce, ae.data);
                } else
                  t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, ne, ue, ae.width, ae.height, te.depth, 0, ae.data, 0, 0);
              else
                Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Ue ? B && t.texSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, 0, ae.width, ae.height, te.depth, ce, be, ae.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, ne, ue, ae.width, ae.height, te.depth, 0, ce, be, ae.data);
          g.layerUpdates.size > 0 && g.clearLayerUpdates();
        } else {
          Ue && Ve && t.texStorage2D(i.TEXTURE_2D, fe, ue, Ee[0].width, Ee[0].height);
          for (let ne = 0, de = Ee.length; ne < de; ne++)
            ae = Ee[ne], g.format !== Gt ? ce !== null ? Ue ? B && t.compressedTexSubImage2D(i.TEXTURE_2D, ne, 0, 0, ae.width, ae.height, ce, ae.data) : t.compressedTexImage2D(i.TEXTURE_2D, ne, ue, ae.width, ae.height, 0, ae.data) : Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ue ? B && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, ae.width, ae.height, ce, be, ae.data) : t.texImage2D(i.TEXTURE_2D, ne, ue, ae.width, ae.height, 0, ce, be, ae.data);
        }
      else if (g.isDataArrayTexture)
        if (Ue) {
          if (Ve && t.texStorage3D(i.TEXTURE_2D_ARRAY, fe, ue, te.width, te.height, te.depth), B)
            if (g.layerUpdates.size > 0) {
              const ne = Uo(te.width, te.height, g.format, g.type);
              for (const de of g.layerUpdates) {
                const _e = te.data.subarray(
                  de * ne / te.data.BYTES_PER_ELEMENT,
                  (de + 1) * ne / te.data.BYTES_PER_ELEMENT
                );
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, de, te.width, te.height, 1, ce, be, _e);
              }
              g.clearLayerUpdates();
            } else
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, te.width, te.height, te.depth, ce, be, te.data);
        } else
          t.texImage3D(i.TEXTURE_2D_ARRAY, 0, ue, te.width, te.height, te.depth, 0, ce, be, te.data);
      else if (g.isData3DTexture)
        Ue ? (Ve && t.texStorage3D(i.TEXTURE_3D, fe, ue, te.width, te.height, te.depth), B && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, te.width, te.height, te.depth, ce, be, te.data)) : t.texImage3D(i.TEXTURE_3D, 0, ue, te.width, te.height, te.depth, 0, ce, be, te.data);
      else if (g.isFramebufferTexture) {
        if (Ve)
          if (Ue)
            t.texStorage2D(i.TEXTURE_2D, fe, ue, te.width, te.height);
          else {
            let ne = te.width, de = te.height;
            for (let _e = 0; _e < fe; _e++)
              t.texImage2D(i.TEXTURE_2D, _e, ue, ne, de, 0, ce, be, null), ne >>= 1, de >>= 1;
          }
      } else if (g.isHTMLTexture) {
        if ("texElementImage2D" in i) {
          const ne = i.canvas;
          if (ne.hasAttribute("layoutsubtree") || ne.setAttribute("layoutsubtree", "true"), te.parentNode !== ne) {
            ne.appendChild(te), d.add(g), ne.onpaint = (de) => {
              const _e = de.changedElements;
              for (const ie of d)
                _e.includes(ie.image) && (ie.needsUpdate = !0);
            }, ne.requestPaint();
            return;
          }
          if (i.texElementImage2D.length === 3)
            i.texElementImage2D(i.TEXTURE_2D, i.RGBA8, te);
          else {
            const _e = i.RGBA, ie = i.RGBA, Le = i.UNSIGNED_BYTE;
            i.texElementImage2D(i.TEXTURE_2D, 0, _e, ie, Le, te);
          }
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
        }
      } else if (Ee.length > 0) {
        if (Ue && Ve) {
          const ne = Pe(Ee[0]);
          t.texStorage2D(i.TEXTURE_2D, fe, ue, ne.width, ne.height);
        }
        for (let ne = 0, de = Ee.length; ne < de; ne++)
          ae = Ee[ne], Ue ? B && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, ce, be, ae) : t.texImage2D(i.TEXTURE_2D, ne, ue, ce, be, ae);
        g.generateMipmaps = !1;
      } else if (Ue) {
        if (Ve) {
          const ne = Pe(te);
          t.texStorage2D(i.TEXTURE_2D, fe, ue, ne.width, ne.height);
        }
        B && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ce, be, te);
      } else
        t.texImage2D(i.TEXTURE_2D, 0, ue, ce, be, te);
      h(g) && E(H), le.__version = re.version, g.onUpdate && g.onUpdate(g);
    }
    A.__version = g.version;
  }
  function Te(A, g, F) {
    if (g.image.length !== 6) return;
    const H = Be(A, g), j = g.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + F);
    const re = n.get(j);
    if (j.version !== re.__version || H === !0) {
      t.activeTexture(i.TEXTURE0 + F);
      const le = Qe.getPrimaries(Qe.workingColorSpace), K = g.colorSpace === In ? null : Qe.getPrimaries(g.colorSpace), te = g.colorSpace === In || le === K ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, g.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, g.premultiplyAlpha), t.pixelStorei(i.UNPACK_ALIGNMENT, g.unpackAlignment), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, te);
      const ce = g.isCompressedTexture || g.image[0].isCompressedTexture, be = g.image[0] && g.image[0].isDataTexture, ue = [];
      for (let ie = 0; ie < 6; ie++)
        !ce && !be ? ue[ie] = m(g.image[ie], !0, r.maxCubemapSize) : ue[ie] = be ? g.image[ie].image : g.image[ie], ue[ie] = Fe(g, ue[ie]);
      const ae = ue[0], Ee = s.convert(g.format, g.colorSpace), Ue = s.convert(g.type), Ve = M(g.internalFormat, Ee, Ue, g.normalized, g.colorSpace), B = g.isVideoTexture !== !0, fe = re.__version === void 0 || H === !0, ne = j.dataReady;
      let de = b(g, ae);
      ye(i.TEXTURE_CUBE_MAP, g);
      let _e;
      if (ce) {
        B && fe && t.texStorage2D(i.TEXTURE_CUBE_MAP, de, Ve, ae.width, ae.height);
        for (let ie = 0; ie < 6; ie++) {
          _e = ue[ie].mipmaps;
          for (let Le = 0; Le < _e.length; Le++) {
            const Re = _e[Le];
            g.format !== Gt ? Ee !== null ? B ? ne && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le, 0, 0, Re.width, Re.height, Ee, Re.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le, Ve, Re.width, Re.height, 0, Re.data) : Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : B ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le, 0, 0, Re.width, Re.height, Ee, Ue, Re.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le, Ve, Re.width, Re.height, 0, Ee, Ue, Re.data);
          }
        }
      } else {
        if (_e = g.mipmaps, B && fe) {
          _e.length > 0 && de++;
          const ie = Pe(ue[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, de, Ve, ie.width, ie.height);
        }
        for (let ie = 0; ie < 6; ie++)
          if (be) {
            B ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, 0, 0, ue[ie].width, ue[ie].height, Ee, Ue, ue[ie].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, Ve, ue[ie].width, ue[ie].height, 0, Ee, Ue, ue[ie].data);
            for (let Le = 0; Le < _e.length; Le++) {
              const ut = _e[Le].image[ie].image;
              B ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le + 1, 0, 0, ut.width, ut.height, Ee, Ue, ut.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le + 1, Ve, ut.width, ut.height, 0, Ee, Ue, ut.data);
            }
          } else {
            B ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, 0, 0, Ee, Ue, ue[ie]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, Ve, Ee, Ue, ue[ie]);
            for (let Le = 0; Le < _e.length; Le++) {
              const Re = _e[Le];
              B ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le + 1, 0, 0, Ee, Ue, Re.image[ie]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Le + 1, Ve, Ee, Ue, Re.image[ie]);
            }
          }
      }
      h(g) && E(i.TEXTURE_CUBE_MAP), re.__version = j.version, g.onUpdate && g.onUpdate(g);
    }
    A.__version = g.version;
  }
  function oe(A, g, F, H, j, re) {
    const le = s.convert(F.format, F.colorSpace), K = s.convert(F.type), te = M(F.internalFormat, le, K, F.normalized, F.colorSpace), ce = n.get(g), be = n.get(F);
    if (be.__renderTarget = g, !ce.__hasExternalTextures) {
      const ue = Math.max(1, g.width >> re), ae = Math.max(1, g.height >> re);
      j === i.TEXTURE_3D || j === i.TEXTURE_2D_ARRAY ? t.texImage3D(j, re, te, ue, ae, g.depth, 0, le, K, null) : t.texImage2D(j, re, te, ue, ae, 0, le, K, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, A), Ne(g) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, H, j, be.__webglTexture, 0, ve(g)) : (j === i.TEXTURE_2D || j >= i.TEXTURE_CUBE_MAP_POSITIVE_X && j <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, H, j, be.__webglTexture, re), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ie(A, g, F) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, A), g.depthBuffer) {
      const H = g.depthTexture, j = H && H.isDepthTexture ? H.type : null, re = y(g.stencilBuffer, j), le = g.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      Ne(g) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ve(g), re, g.width, g.height) : F ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ve(g), re, g.width, g.height) : i.renderbufferStorage(i.RENDERBUFFER, re, g.width, g.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, le, i.RENDERBUFFER, A);
    } else {
      const H = g.textures;
      for (let j = 0; j < H.length; j++) {
        const re = H[j], le = s.convert(re.format, re.colorSpace), K = s.convert(re.type), te = M(re.internalFormat, le, K, re.normalized, re.colorSpace);
        Ne(g) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ve(g), te, g.width, g.height) : F ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ve(g), te, g.width, g.height) : i.renderbufferStorage(i.RENDERBUFFER, te, g.width, g.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Je(A, g, F) {
    const H = g.isWebGLCubeRenderTarget === !0;
    if (t.bindFramebuffer(i.FRAMEBUFFER, A), !(g.depthTexture && g.depthTexture.isDepthTexture))
      throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const j = n.get(g.depthTexture);
    if (j.__renderTarget = g, (!j.__webglTexture || g.depthTexture.image.width !== g.width || g.depthTexture.image.height !== g.height) && (g.depthTexture.image.width = g.width, g.depthTexture.image.height = g.height, g.depthTexture.needsUpdate = !0), H) {
      if (j.__webglInit === void 0 && (j.__webglInit = !0, g.depthTexture.addEventListener("dispose", R)), j.__webglTexture === void 0) {
        j.__webglTexture = i.createTexture(), t.bindTexture(i.TEXTURE_CUBE_MAP, j.__webglTexture), ye(i.TEXTURE_CUBE_MAP, g.depthTexture);
        const ce = s.convert(g.depthTexture.format), be = s.convert(g.depthTexture.type);
        let ue;
        g.depthTexture.format === En ? ue = i.DEPTH_COMPONENT24 : g.depthTexture.format === Xn && (ue = i.DEPTH24_STENCIL8);
        for (let ae = 0; ae < 6; ae++)
          i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ae, 0, ue, g.width, g.height, 0, ce, be, null);
      }
    } else
      q(g.depthTexture, 0);
    const re = j.__webglTexture, le = ve(g), K = H ? i.TEXTURE_CUBE_MAP_POSITIVE_X + F : i.TEXTURE_2D, te = g.depthTexture.format === Xn ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
    if (g.depthTexture.format === En)
      Ne(g) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, te, K, re, 0, le) : i.framebufferTexture2D(i.FRAMEBUFFER, te, K, re, 0);
    else if (g.depthTexture.format === Xn)
      Ne(g) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, te, K, re, 0, le) : i.framebufferTexture2D(i.FRAMEBUFFER, te, K, re, 0);
    else
      throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function ze(A) {
    const g = n.get(A), F = A.isWebGLCubeRenderTarget === !0;
    if (g.__boundDepthTexture !== A.depthTexture) {
      const H = A.depthTexture;
      if (g.__depthDisposeCallback && g.__depthDisposeCallback(), H) {
        const j = () => {
          delete g.__boundDepthTexture, delete g.__depthDisposeCallback, H.removeEventListener("dispose", j);
        };
        H.addEventListener("dispose", j), g.__depthDisposeCallback = j;
      }
      g.__boundDepthTexture = H;
    }
    if (A.depthTexture && !g.__autoAllocateDepthBuffer)
      if (F)
        for (let H = 0; H < 6; H++)
          Je(g.__webglFramebuffer[H], A, H);
      else {
        const H = A.texture.mipmaps;
        H && H.length > 0 ? Je(g.__webglFramebuffer[0], A, 0) : Je(g.__webglFramebuffer, A, 0);
      }
    else if (F) {
      g.__webglDepthbuffer = [];
      for (let H = 0; H < 6; H++)
        if (t.bindFramebuffer(i.FRAMEBUFFER, g.__webglFramebuffer[H]), g.__webglDepthbuffer[H] === void 0)
          g.__webglDepthbuffer[H] = i.createRenderbuffer(), Ie(g.__webglDepthbuffer[H], A, !1);
        else {
          const j = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, re = g.__webglDepthbuffer[H];
          i.bindRenderbuffer(i.RENDERBUFFER, re), i.framebufferRenderbuffer(i.FRAMEBUFFER, j, i.RENDERBUFFER, re);
        }
    } else {
      const H = A.texture.mipmaps;
      if (H && H.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, g.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, g.__webglFramebuffer), g.__webglDepthbuffer === void 0)
        g.__webglDepthbuffer = i.createRenderbuffer(), Ie(g.__webglDepthbuffer, A, !1);
      else {
        const j = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, re = g.__webglDepthbuffer;
        i.bindRenderbuffer(i.RENDERBUFFER, re), i.framebufferRenderbuffer(i.FRAMEBUFFER, j, i.RENDERBUFFER, re);
      }
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function qe(A, g, F) {
    const H = n.get(A);
    g !== void 0 && oe(H.__webglFramebuffer, A, A.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), F !== void 0 && ze(A);
  }
  function it(A) {
    const g = A.texture, F = n.get(A), H = n.get(g);
    A.addEventListener("dispose", _);
    const j = A.textures, re = A.isWebGLCubeRenderTarget === !0, le = j.length > 1;
    if (le || (H.__webglTexture === void 0 && (H.__webglTexture = i.createTexture()), H.__version = g.version, a.memory.textures++), re) {
      F.__webglFramebuffer = [];
      for (let K = 0; K < 6; K++)
        if (g.mipmaps && g.mipmaps.length > 0) {
          F.__webglFramebuffer[K] = [];
          for (let te = 0; te < g.mipmaps.length; te++)
            F.__webglFramebuffer[K][te] = i.createFramebuffer();
        } else
          F.__webglFramebuffer[K] = i.createFramebuffer();
    } else {
      if (g.mipmaps && g.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let K = 0; K < g.mipmaps.length; K++)
          F.__webglFramebuffer[K] = i.createFramebuffer();
      } else
        F.__webglFramebuffer = i.createFramebuffer();
      if (le)
        for (let K = 0, te = j.length; K < te; K++) {
          const ce = n.get(j[K]);
          ce.__webglTexture === void 0 && (ce.__webglTexture = i.createTexture(), a.memory.textures++);
        }
      if (A.samples > 0 && Ne(A) === !1) {
        F.__webglMultisampledFramebuffer = i.createFramebuffer(), F.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let K = 0; K < j.length; K++) {
          const te = j[K];
          F.__webglColorRenderbuffer[K] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, F.__webglColorRenderbuffer[K]);
          const ce = s.convert(te.format, te.colorSpace), be = s.convert(te.type), ue = M(te.internalFormat, ce, be, te.normalized, te.colorSpace, A.isXRRenderTarget === !0), ae = ve(A);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, ae, ue, A.width, A.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + K, i.RENDERBUFFER, F.__webglColorRenderbuffer[K]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), A.depthBuffer && (F.__webglDepthRenderbuffer = i.createRenderbuffer(), Ie(F.__webglDepthRenderbuffer, A, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (re) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, H.__webglTexture), ye(i.TEXTURE_CUBE_MAP, g);
      for (let K = 0; K < 6; K++)
        if (g.mipmaps && g.mipmaps.length > 0)
          for (let te = 0; te < g.mipmaps.length; te++)
            oe(F.__webglFramebuffer[K][te], A, g, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + K, te);
        else
          oe(F.__webglFramebuffer[K], A, g, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0);
      h(g) && E(i.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (le) {
      for (let K = 0, te = j.length; K < te; K++) {
        const ce = j[K], be = n.get(ce);
        let ue = i.TEXTURE_2D;
        (A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (ue = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(ue, be.__webglTexture), ye(ue, ce), oe(F.__webglFramebuffer, A, ce, i.COLOR_ATTACHMENT0 + K, ue, 0), h(ce) && E(ue);
      }
      t.unbindTexture();
    } else {
      let K = i.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (K = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(K, H.__webglTexture), ye(K, g), g.mipmaps && g.mipmaps.length > 0)
        for (let te = 0; te < g.mipmaps.length; te++)
          oe(F.__webglFramebuffer[te], A, g, i.COLOR_ATTACHMENT0, K, te);
      else
        oe(F.__webglFramebuffer, A, g, i.COLOR_ATTACHMENT0, K, 0);
      h(g) && E(K), t.unbindTexture();
    }
    A.depthBuffer && ze(A);
  }
  function We(A) {
    const g = A.textures;
    for (let F = 0, H = g.length; F < H; F++) {
      const j = g[F];
      if (h(j)) {
        const re = U(A), le = n.get(j).__webglTexture;
        t.bindTexture(re, le), E(re), t.unbindTexture();
      }
    }
  }
  const je = [], dt = [];
  function ee(A) {
    if (A.samples > 0) {
      if (Ne(A) === !1) {
        const g = A.textures, F = A.width, H = A.height;
        let j = i.COLOR_BUFFER_BIT;
        const re = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, le = n.get(A), K = g.length > 1;
        if (K)
          for (let ce = 0; ce < g.length; ce++)
            t.bindFramebuffer(i.FRAMEBUFFER, le.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ce, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, le.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ce, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, le.__webglMultisampledFramebuffer);
        const te = A.texture.mipmaps;
        te && te.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, le.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, le.__webglFramebuffer);
        for (let ce = 0; ce < g.length; ce++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (j |= i.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (j |= i.STENCIL_BUFFER_BIT)), K) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, le.__webglColorRenderbuffer[ce]);
            const be = n.get(g[ce]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, be, 0);
          }
          i.blitFramebuffer(0, 0, F, H, 0, 0, F, H, j, i.NEAREST), l === !0 && (je.length = 0, dt.length = 0, je.push(i.COLOR_ATTACHMENT0 + ce), A.depthBuffer && A.storeMultisampledDepthBuffer === !1 && (je.push(re), dt.push(re), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, dt)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, je));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), K)
          for (let ce = 0; ce < g.length; ce++) {
            t.bindFramebuffer(i.FRAMEBUFFER, le.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ce, i.RENDERBUFFER, le.__webglColorRenderbuffer[ce]);
            const be = n.get(g[ce]).__webglTexture;
            t.bindFramebuffer(i.FRAMEBUFFER, le.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ce, i.TEXTURE_2D, be, 0);
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, le.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.storeMultisampledDepthBuffer === !1 && l) {
        const g = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [g]);
      }
    }
  }
  function ve(A) {
    return Math.min(r.maxSamples, A.samples);
  }
  function Ne(A) {
    const g = n.get(A);
    return A.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && g.__useRenderToTexture !== !1;
  }
  function w(A) {
    const g = a.render.frame;
    u.get(A) !== g && (u.set(A, g), A.update());
  }
  function Fe(A, g) {
    const F = A.colorSpace, H = A.format, j = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || F !== wi && F !== In && (Qe.getTransfer(F) === at ? (H !== Gt || j !== Zt) && Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : tt("WebGLTextures: Unsupported texture color space:", F)), g;
  }
  function Pe(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = V, this.resetTextureUnits = N, this.getTextureUnits = L, this.setTextureUnits = z, this.setTexture2D = q, this.setTexture2DArray = W, this.setTexture3D = G, this.setTextureCube = Z, this.rebindTextures = qe, this.setupRenderTarget = it, this.updateRenderTargetMipmap = We, this.updateMultisampleRenderTarget = ee, this.setupDepthRenderbuffer = ze, this.setupFrameBufferTexture = oe, this.useMultisampledRTT = Ne, this.isReversedDepthBuffer = function() {
    return t.buffers.depth.getReversed();
  };
}
function tg(i, e) {
  function t(n, r = In) {
    let s;
    const a = Qe.getTransfer(r);
    if (n === Zt) return i.UNSIGNED_BYTE;
    if (n === Ta) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === Aa) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === Ul) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Nl) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === Dl) return i.BYTE;
    if (n === Il) return i.SHORT;
    if (n === qi) return i.UNSIGNED_SHORT;
    if (n === Ea) return i.INT;
    if (n === pn) return i.UNSIGNED_INT;
    if (n === sn) return i.FLOAT;
    if (n === mn) return i.HALF_FLOAT;
    if (n === Fl) return i.ALPHA;
    if (n === Ol) return i.RGB;
    if (n === Gt) return i.RGBA;
    if (n === En) return i.DEPTH_COMPONENT;
    if (n === Xn) return i.DEPTH_STENCIL;
    if (n === Bl) return i.RED;
    if (n === wa) return i.RED_INTEGER;
    if (n === $n) return i.RG;
    if (n === Ra) return i.RG_INTEGER;
    if (n === Ca) return i.RGBA_INTEGER;
    if (n === Lr || n === Dr || n === Ir || n === Ur)
      if (a === at)
        if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
          if (n === Lr) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Dr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Ir) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Ur) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
        if (n === Lr) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Dr) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Ir) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Ur) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === ks || n === Gs || n === Hs || n === Vs)
      if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
        if (n === ks) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === Gs) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === Hs) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === Vs) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === Ws || n === Xs || n === Ys || n === qs || n === Ks || n === Fr || n === Zs)
      if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
        if (n === Ws || n === Xs) return a === at ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (n === Ys) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
        if (n === qs) return s.COMPRESSED_R11_EAC;
        if (n === Ks) return s.COMPRESSED_SIGNED_R11_EAC;
        if (n === Fr) return s.COMPRESSED_RG11_EAC;
        if (n === Zs) return s.COMPRESSED_SIGNED_RG11_EAC;
      } else
        return null;
    if (n === $s || n === Js || n === Qs || n === js || n === ea || n === ta || n === na || n === ia || n === ra || n === sa || n === aa || n === oa || n === la || n === ca)
      if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
        if (n === $s) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === Js) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === Qs) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === js) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === ea) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === ta) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === na) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === ia) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === ra) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === sa) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === aa) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === oa) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === la) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === ca) return a === at ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === ua || n === fa || n === da)
      if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
        if (n === ua) return a === at ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === fa) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === da) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === ha || n === pa || n === Or || n === ma)
      if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
        if (n === ha) return s.COMPRESSED_RED_RGTC1_EXT;
        if (n === pa) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === Or) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === ma) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === Ki ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
const ng = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, ig = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class rg {
  /**
   * Constructs a new depth sensing module.
   */
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  /**
   * Inits the depth sensing module
   *
   * @param {XRWebGLDepthInformation} depthData - The XR depth data.
   * @param {XRRenderState} renderState - The XR render state.
   */
  init(e, t) {
    if (this.texture === null) {
      const n = new Kl(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  /**
   * Returns a plane mesh that visualizes the depth texture.
   *
   * @param {ArrayCamera} cameraXR - The XR camera.
   * @return {?Mesh} The plane mesh.
   */
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new Nt({
        vertexShader: ng,
        fragmentShader: ig,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: t.z },
          depthHeight: { value: t.w }
        }
      });
      this.mesh = new Jt(new Qi(20, 20), n);
    }
    return this.mesh;
  }
  /**
   * Resets the module
   */
  reset() {
    this.texture = null, this.mesh = null;
  }
  /**
   * Returns a texture representing the depth of the user's environment.
   *
   * @return {?ExternalTexture} The depth texture.
   */
  getDepthTexture() {
    return this.texture;
  }
}
class sg extends Fn {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {WebGL2RenderingContext} gl - The rendering context.
   */
  constructor(e, t) {
    super();
    const n = this;
    let r = null, s = 1, a = null, o = "local-floor", l = 1, c = null, u = null, d = null, f = null, p = null, v = null;
    const S = typeof XRWebGLBinding < "u", m = new rg(), h = {}, E = t.getContextAttributes();
    let U = null, M = null;
    const y = [], b = [], R = new De();
    let _ = null, T = null;
    const D = new Kt();
    D.viewport = new Ke();
    const C = new Kt();
    C.viewport = new Ke();
    const P = [D, C], N = new ff();
    let L = null, z = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Q) {
      let J = y[Q];
      return J === void 0 && (J = new ls(), y[Q] = J), J.getTargetRaySpace();
    }, this.getControllerGrip = function(Q) {
      let J = y[Q];
      return J === void 0 && (J = new ls(), y[Q] = J), J.getGripSpace();
    }, this.getHand = function(Q) {
      let J = y[Q];
      return J === void 0 && (J = new ls(), y[Q] = J), J.getHandSpace();
    };
    function V(Q) {
      const J = b.indexOf(Q.inputSource);
      if (J === -1)
        return;
      const se = y[J];
      se !== void 0 && (se.update(Q.inputSource, Q.frame, c || a), se.dispatchEvent({ type: Q.type, data: Q.inputSource }));
    }
    function I() {
      r.removeEventListener("select", V), r.removeEventListener("selectstart", V), r.removeEventListener("selectend", V), r.removeEventListener("squeeze", V), r.removeEventListener("squeezestart", V), r.removeEventListener("squeezeend", V), r.removeEventListener("end", I), r.removeEventListener("inputsourceschange", q);
      for (let Q = 0; Q < y.length; Q++) {
        const J = b[Q];
        J !== null && (b[Q] = null, y[Q].disconnect(J));
      }
      L = null, z = null, m.reset();
      for (const Q in h)
        delete h[Q];
      if (e.setRenderTarget(U), p = null, f = null, d = null, r = null, M = null, Be.stop(), n.isPresenting = !1, e.setPixelRatio(_), e.setSize(R.width, R.height, !1), T !== null) {
        const Q = T.camera;
        Q.fov = T.fov, Q.zoom = T.zoom, Q.updateProjectionMatrix(), T = null;
      }
      n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Q) {
      s = Q, n.isPresenting === !0 && Oe("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Q) {
      o = Q, n.isPresenting === !0 && Oe("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(Q) {
      c = Q;
    }, this.getBaseLayer = function() {
      return f !== null ? f : p;
    }, this.getBinding = function() {
      return d === null && S && (d = new XRWebGLBinding(r, t)), d;
    }, this.getFrame = function() {
      return v;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(Q) {
      if (r = Q, r !== null) {
        if (U = e.getRenderTarget(), r.addEventListener("select", V), r.addEventListener("selectstart", V), r.addEventListener("selectend", V), r.addEventListener("squeeze", V), r.addEventListener("squeezestart", V), r.addEventListener("squeezeend", V), r.addEventListener("end", I), r.addEventListener("inputsourceschange", q), E.xrCompatible !== !0 && await t.makeXRCompatible(), _ = e.getPixelRatio(), e.getSize(R), S && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let se = null, Te = null, oe = null;
          E.depth && (oe = E.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, se = E.stencil ? Xn : En, Te = E.stencil ? Ki : pn);
          const Ie = {
            colorFormat: t.RGBA8,
            depthFormat: oe,
            scaleFactor: s
          };
          d = this.getBinding(), f = d.createProjectionLayer(Ie), r.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth, f.textureHeight, !1), M = new Tt(
            f.textureWidth,
            f.textureHeight,
            {
              format: Gt,
              type: Zt,
              depthTexture: new $i(f.textureWidth, f.textureHeight, Te, void 0, void 0, void 0, void 0, void 0, void 0, se),
              stencilBuffer: E.stencil,
              colorSpace: e.outputColorSpace,
              samples: E.antialias ? 4 : 0,
              resolveDepthBuffer: f.ignoreDepthValues === !1,
              resolveStencilBuffer: f.ignoreDepthValues === !1,
              storeMultisampledDepthBuffer: f.ignoreDepthValues === !1,
              storeMultisampledStencilBuffer: f.ignoreDepthValues === !1
            }
          );
        } else {
          const se = {
            antialias: E.antialias,
            alpha: !0,
            depth: E.depth,
            stencil: E.stencil,
            framebufferScaleFactor: s
          };
          p = new XRWebGLLayer(r, t, se), r.updateRenderState({ baseLayer: p }), e.setPixelRatio(1), e.setSize(p.framebufferWidth, p.framebufferHeight, !1), M = new Tt(
            p.framebufferWidth,
            p.framebufferHeight,
            {
              format: Gt,
              type: Zt,
              colorSpace: e.outputColorSpace,
              stencilBuffer: E.stencil,
              resolveDepthBuffer: p.ignoreDepthValues === !1,
              resolveStencilBuffer: p.ignoreDepthValues === !1,
              storeMultisampledDepthBuffer: p.ignoreDepthValues === !1,
              storeMultisampledStencilBuffer: p.ignoreDepthValues === !1
            }
          );
        }
        M.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await r.requestReferenceSpace(o), Be.setContext(r), Be.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function q(Q) {
      for (let J = 0; J < Q.removed.length; J++) {
        const se = Q.removed[J], Te = b.indexOf(se);
        Te >= 0 && (b[Te] = null, y[Te].disconnect(se));
      }
      for (let J = 0; J < Q.added.length; J++) {
        const se = Q.added[J];
        let Te = b.indexOf(se);
        if (Te === -1) {
          for (let Ie = 0; Ie < y.length; Ie++)
            if (Ie >= b.length) {
              b.push(se), Te = Ie;
              break;
            } else if (b[Ie] === null) {
              b[Ie] = se, Te = Ie;
              break;
            }
          if (Te === -1) break;
        }
        const oe = y[Te];
        oe && oe.connect(se);
      }
    }
    const W = new k(), G = new k();
    function Z(Q, J, se) {
      W.setFromMatrixPosition(J.matrixWorld), G.setFromMatrixPosition(se.matrixWorld);
      const Te = W.distanceTo(G), oe = J.projectionMatrix.elements, Ie = se.projectionMatrix.elements, Je = oe[14] / (oe[10] - 1), ze = oe[14] / (oe[10] + 1), qe = (oe[9] + 1) / oe[5], it = (oe[9] - 1) / oe[5], We = (oe[8] - 1) / oe[0], je = (Ie[8] + 1) / Ie[0], dt = Je * We, ee = Je * je, ve = Te / (-We + je), Ne = ve * -We;
      if (J.matrixWorld.decompose(Q.position, Q.quaternion, Q.scale), Q.translateX(Ne), Q.translateZ(ve), Q.matrixWorld.compose(Q.position, Q.quaternion, Q.scale), Q.matrixWorldInverse.copy(Q.matrixWorld).invert(), oe[10] === -1)
        Q.projectionMatrix.copy(J.projectionMatrix), Q.projectionMatrixInverse.copy(J.projectionMatrixInverse);
      else {
        const w = Je + ve, Fe = ze + ve, Pe = dt - Ne, A = ee + (Te - Ne), g = qe * ze / Fe * w, F = it * ze / Fe * w;
        Q.projectionMatrix.makePerspective(Pe, A, g, F, w, Fe), Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert();
      }
    }
    function pe(Q, J) {
      J === null ? Q.matrixWorld.copy(Q.matrix) : Q.matrixWorld.multiplyMatrices(J.matrixWorld, Q.matrix), Q.matrixWorldInverse.copy(Q.matrixWorld).invert();
    }
    this.updateCamera = function(Q) {
      if (r === null) return;
      let J = Q.near, se = Q.far;
      m.texture !== null && (m.depthNear > 0 && (J = m.depthNear), m.depthFar > 0 && (se = m.depthFar)), N.near = C.near = D.near = J, N.far = C.far = D.far = se, (L !== N.near || z !== N.far) && (r.updateRenderState({
        depthNear: N.near,
        depthFar: N.far
      }), L = N.near, z = N.far), N.layers.mask = Q.layers.mask | 6, D.layers.mask = N.layers.mask & -5, C.layers.mask = N.layers.mask & -3;
      const Te = Q.parent, oe = N.cameras;
      pe(N, Te);
      for (let Ie = 0; Ie < oe.length; Ie++)
        pe(oe[Ie], Te);
      oe.length === 2 ? Z(N, D, C) : N.projectionMatrix.copy(D.projectionMatrix), T === null && Q.isPerspectiveCamera && (T = { camera: Q, fov: Q.fov, zoom: Q.zoom }), xe(Q, N, Te);
    };
    function xe(Q, J, se) {
      se === null ? Q.matrix.copy(J.matrixWorld) : (Q.matrix.copy(se.matrixWorld), Q.matrix.invert(), Q.matrix.multiply(J.matrixWorld)), Q.matrix.decompose(Q.position, Q.quaternion, Q.scale), Q.updateMatrixWorld(!0), Q.projectionMatrix.copy(J.projectionMatrix), Q.projectionMatrixInverse.copy(J.projectionMatrixInverse), Q.isPerspectiveCamera && (Q.fov = Zi * 2 * Math.atan(1 / Q.projectionMatrix.elements[5]), Q.zoom = 1);
    }
    this.getCamera = function() {
      return N;
    }, this.getFoveation = function() {
      if (!(f === null && p === null))
        return l;
    }, this.setFoveation = function(Q) {
      l = Q, f !== null && (f.fixedFoveation = Q), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = Q);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(N);
    }, this.getCameraTexture = function(Q) {
      return h[Q];
    };
    let Ge = null;
    function ye(Q, J) {
      if (u = J.getViewerPose(c || a), v = J, u !== null) {
        const se = u.views;
        p !== null && (e.setRenderTargetFramebuffer(M, p.framebuffer), e.setRenderTarget(M));
        let Te = !1;
        se.length !== N.cameras.length && (N.cameras.length = 0, Te = !0);
        for (let ze = 0; ze < se.length; ze++) {
          const qe = se[ze];
          let it = null;
          if (p !== null)
            it = p.getViewport(qe);
          else {
            const je = d.getViewSubImage(f, qe);
            it = je.viewport, ze === 0 && (e.setRenderTargetTextures(
              M,
              je.colorTexture,
              je.depthStencilTexture
            ), e.setRenderTarget(M));
          }
          let We = P[ze];
          We === void 0 && (We = new Kt(), We.layers.enable(ze), We.viewport = new Ke(), P[ze] = We), We.matrix.fromArray(qe.transform.matrix), We.matrix.decompose(We.position, We.quaternion, We.scale), We.projectionMatrix.fromArray(qe.projectionMatrix), We.projectionMatrixInverse.copy(We.projectionMatrix).invert(), We.viewport.set(it.x, it.y, it.width, it.height), ze === 0 && (N.matrix.copy(We.matrix), N.matrix.decompose(N.position, N.quaternion, N.scale)), Te === !0 && N.cameras.push(We);
        }
        const oe = r.enabledFeatures;
        if (oe && oe.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && S) {
          d = n.getBinding();
          const ze = d.getDepthInformation(se[0]);
          ze && ze.isValid && ze.texture && m.init(ze, r.renderState);
        }
        if (oe && oe.includes("camera-access") && S) {
          e.state.unbindTexture(), d = n.getBinding();
          for (let ze = 0; ze < se.length; ze++) {
            const qe = se[ze].camera;
            if (qe) {
              let it = h[qe];
              it || (it = new Kl(), h[qe] = it);
              const We = d.getCameraImage(qe);
              it.sourceTexture = We;
            }
          }
        }
      }
      for (let se = 0; se < y.length; se++) {
        const Te = b[se], oe = y[se];
        Te !== null && oe !== void 0 && oe.update(Te, J, c || a);
      }
      Ge && Ge(Q, J), J.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: J }), v = null;
    }
    const Be = new Jl();
    Be.setAnimationLoop(ye), this.setAnimationLoop = function(Q) {
      Ge = Q;
    }, this.dispose = function() {
    };
  }
}
const ag = /* @__PURE__ */ new _t(), rc = /* @__PURE__ */ new ke();
rc.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function og(i, e) {
  function t(m, h) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), h.value.copy(m.matrix);
  }
  function n(m, h) {
    h.color.getRGB(m.fogColor.value, Zl(i)), h.isFog ? (m.fogNear.value = h.near, m.fogFar.value = h.far) : h.isFogExp2 && (m.fogDensity.value = h.density);
  }
  function r(m, h, E, U, M) {
    h.isNodeMaterial ? h.uniformsNeedUpdate = !1 : h.isMeshBasicMaterial ? s(m, h) : h.isMeshLambertMaterial ? (s(m, h), h.envMap && (m.envMapIntensity.value = h.envMapIntensity)) : h.isMeshToonMaterial ? (s(m, h), d(m, h)) : h.isMeshPhongMaterial ? (s(m, h), u(m, h), h.envMap && (m.envMapIntensity.value = h.envMapIntensity)) : h.isMeshStandardMaterial ? (s(m, h), f(m, h), h.isMeshPhysicalMaterial && p(m, h, M)) : h.isMeshMatcapMaterial ? (s(m, h), v(m, h)) : h.isMeshDepthMaterial ? s(m, h) : h.isMeshDistanceMaterial ? (s(m, h), S(m, h)) : h.isMeshNormalMaterial ? s(m, h) : h.isLineBasicMaterial ? (a(m, h), h.isLineDashedMaterial && o(m, h)) : h.isPointsMaterial ? l(m, h, E, U) : h.isSpriteMaterial ? c(m, h) : h.isShadowMaterial ? (m.color.value.copy(h.color), m.opacity.value = h.opacity) : h.isShaderMaterial && (h.uniformsNeedUpdate = !1);
  }
  function s(m, h) {
    m.opacity.value = h.opacity, h.color && m.diffuse.value.copy(h.color), h.emissive && m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity), h.map && (m.map.value = h.map, t(h.map, m.mapTransform)), h.alphaMap && (m.alphaMap.value = h.alphaMap, t(h.alphaMap, m.alphaMapTransform)), h.bumpMap && (m.bumpMap.value = h.bumpMap, t(h.bumpMap, m.bumpMapTransform), m.bumpScale.value = h.bumpScale, h.side === Bt && (m.bumpScale.value *= -1)), h.normalMap && (m.normalMap.value = h.normalMap, t(h.normalMap, m.normalMapTransform), m.normalScale.value.copy(h.normalScale), h.side === Bt && m.normalScale.value.negate()), h.displacementMap && (m.displacementMap.value = h.displacementMap, t(h.displacementMap, m.displacementMapTransform), m.displacementScale.value = h.displacementScale, m.displacementBias.value = h.displacementBias), h.emissiveMap && (m.emissiveMap.value = h.emissiveMap, t(h.emissiveMap, m.emissiveMapTransform)), h.specularMap && (m.specularMap.value = h.specularMap, t(h.specularMap, m.specularMapTransform)), h.alphaTest > 0 && (m.alphaTest.value = h.alphaTest);
    const E = e.get(h), U = E.envMap, M = E.envMapRotation;
    U && (m.envMap.value = U, m.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(M)).transpose(), U.isCubeTexture && U.isRenderTargetTexture === !1 && m.envMapRotation.value.premultiply(rc), m.reflectivity.value = h.reflectivity, m.ior.value = h.ior, m.refractionRatio.value = h.refractionRatio), h.lightMap && (m.lightMap.value = h.lightMap, m.lightMapIntensity.value = h.lightMapIntensity, t(h.lightMap, m.lightMapTransform)), h.aoMap && (m.aoMap.value = h.aoMap, m.aoMapIntensity.value = h.aoMapIntensity, t(h.aoMap, m.aoMapTransform));
  }
  function a(m, h) {
    m.diffuse.value.copy(h.color), m.opacity.value = h.opacity, h.map && (m.map.value = h.map, t(h.map, m.mapTransform));
  }
  function o(m, h) {
    m.dashSize.value = h.dashSize, m.totalSize.value = h.dashSize + h.gapSize, m.scale.value = h.scale;
  }
  function l(m, h, E, U) {
    m.diffuse.value.copy(h.color), m.opacity.value = h.opacity, m.size.value = h.size * E, m.scale.value = U * 0.5, h.map && (m.map.value = h.map, t(h.map, m.uvTransform)), h.alphaMap && (m.alphaMap.value = h.alphaMap, t(h.alphaMap, m.alphaMapTransform)), h.alphaTest > 0 && (m.alphaTest.value = h.alphaTest);
  }
  function c(m, h) {
    m.diffuse.value.copy(h.color), m.opacity.value = h.opacity, m.rotation.value = h.rotation, h.map && (m.map.value = h.map, t(h.map, m.mapTransform)), h.alphaMap && (m.alphaMap.value = h.alphaMap, t(h.alphaMap, m.alphaMapTransform)), h.alphaTest > 0 && (m.alphaTest.value = h.alphaTest);
  }
  function u(m, h) {
    m.specular.value.copy(h.specular), m.shininess.value = Math.max(h.shininess, 1e-4);
  }
  function d(m, h) {
    h.gradientMap && (m.gradientMap.value = h.gradientMap);
  }
  function f(m, h) {
    m.metalness.value = h.metalness, h.metalnessMap && (m.metalnessMap.value = h.metalnessMap, t(h.metalnessMap, m.metalnessMapTransform)), m.roughness.value = h.roughness, h.roughnessMap && (m.roughnessMap.value = h.roughnessMap, t(h.roughnessMap, m.roughnessMapTransform)), h.envMap && (m.envMapIntensity.value = h.envMapIntensity);
  }
  function p(m, h, E) {
    m.ior.value = h.ior, h.sheen > 0 && (m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen), m.sheenRoughness.value = h.sheenRoughness, h.sheenColorMap && (m.sheenColorMap.value = h.sheenColorMap, t(h.sheenColorMap, m.sheenColorMapTransform)), h.sheenRoughnessMap && (m.sheenRoughnessMap.value = h.sheenRoughnessMap, t(h.sheenRoughnessMap, m.sheenRoughnessMapTransform))), h.clearcoat > 0 && (m.clearcoat.value = h.clearcoat, m.clearcoatRoughness.value = h.clearcoatRoughness, h.clearcoatMap && (m.clearcoatMap.value = h.clearcoatMap, t(h.clearcoatMap, m.clearcoatMapTransform)), h.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = h.clearcoatRoughnessMap, t(h.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), h.clearcoatNormalMap && (m.clearcoatNormalMap.value = h.clearcoatNormalMap, t(h.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale), h.side === Bt && m.clearcoatNormalScale.value.negate())), h.dispersion > 0 && (m.dispersion.value = h.dispersion), h.retroreflectivity > 0 && (m.retroreflectivity.value = h.retroreflectivity), h.iridescence > 0 && (m.iridescence.value = h.iridescence, m.iridescenceIOR.value = h.iridescenceIOR, m.iridescenceThicknessMinimum.value = h.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = h.iridescenceThicknessRange[1], h.iridescenceMap && (m.iridescenceMap.value = h.iridescenceMap, t(h.iridescenceMap, m.iridescenceMapTransform)), h.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = h.iridescenceThicknessMap, t(h.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), h.transmission > 0 && (m.transmission.value = h.transmission, m.transmissionSamplerMap.value = E.texture, m.transmissionSamplerSize.value.set(E.width, E.height), h.transmissionMap && (m.transmissionMap.value = h.transmissionMap, t(h.transmissionMap, m.transmissionMapTransform)), m.thickness.value = h.thickness, h.thicknessMap && (m.thicknessMap.value = h.thicknessMap, t(h.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = h.attenuationDistance, m.attenuationColor.value.copy(h.attenuationColor)), h.anisotropy > 0 && (m.anisotropyVector.value.set(h.anisotropy * Math.cos(h.anisotropyRotation), h.anisotropy * Math.sin(h.anisotropyRotation)), h.anisotropyMap && (m.anisotropyMap.value = h.anisotropyMap, t(h.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = h.specularIntensity, m.specularColor.value.copy(h.specularColor), h.specularColorMap && (m.specularColorMap.value = h.specularColorMap, t(h.specularColorMap, m.specularColorMapTransform)), h.specularIntensityMap && (m.specularIntensityMap.value = h.specularIntensityMap, t(h.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function v(m, h) {
    h.matcap && (m.matcap.value = h.matcap);
  }
  function S(m, h) {
    const E = e.get(h).light;
    m.referencePosition.value.setFromMatrixPosition(E.matrixWorld), m.nearDistance.value = E.shadow.camera.near, m.farDistance.value = E.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: r
  };
}
function lg(i, e, t, n) {
  let r = {}, s = {}, a = [];
  const o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(M, y) {
    const b = y.program;
    n.uniformBlockBinding(M, b);
  }
  function c(M, y) {
    let b = r[M.id];
    b === void 0 && (m(M), b = u(M), r[M.id] = b, M.addEventListener("dispose", E));
    const R = y.program;
    n.updateUBOMapping(M, R);
    const _ = e.render.frame;
    s[M.id] !== _ && (f(M), s[M.id] = _);
  }
  function u(M) {
    const y = d();
    M.__bindingPointIndex = y;
    const b = i.createBuffer(), R = M.__size, _ = M.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, b), i.bufferData(i.UNIFORM_BUFFER, R, _), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, y, b), b;
  }
  function d() {
    for (let M = 0; M < o; M++)
      if (a.indexOf(M) === -1)
        return a.push(M), M;
    return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(M) {
    const y = r[M.id], b = M.uniforms, R = M.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, y);
    for (let _ = 0, T = b.length; _ < T; _++) {
      const D = b[_];
      if (Array.isArray(D))
        for (let C = 0, P = D.length; C < P; C++)
          p(D[C], _, C, R);
      else
        p(D, _, 0, R);
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function p(M, y, b, R) {
    if (S(M, y, b, R) === !0) {
      const _ = M.__offset, T = M.value;
      if (Array.isArray(T)) {
        let D = 0;
        for (let C = 0; C < T.length; C++) {
          const P = T[C], N = h(P);
          v(P, M.__data, D), typeof P != "number" && typeof P != "boolean" && !P.isMatrix3 && !ArrayBuffer.isView(P) && (D += N.storage / Float32Array.BYTES_PER_ELEMENT);
        }
      } else
        v(T, M.__data, 0);
      i.bufferSubData(i.UNIFORM_BUFFER, _, M.__data);
    }
  }
  function v(M, y, b) {
    typeof M == "number" || typeof M == "boolean" ? y[0] = M : M.isMatrix3 ? (y[0] = M.elements[0], y[1] = M.elements[1], y[2] = M.elements[2], y[3] = 0, y[4] = M.elements[3], y[5] = M.elements[4], y[6] = M.elements[5], y[7] = 0, y[8] = M.elements[6], y[9] = M.elements[7], y[10] = M.elements[8], y[11] = 0) : ArrayBuffer.isView(M) ? y.set(new M.constructor(M.buffer, M.byteOffset, y.length)) : M.toArray(y, b);
  }
  function S(M, y, b, R) {
    const _ = M.value, T = y + "_" + b;
    if (R[T] === void 0)
      return typeof _ == "number" || typeof _ == "boolean" ? R[T] = _ : ArrayBuffer.isView(_) ? R[T] = _.slice() : R[T] = _.clone(), !0;
    {
      const D = R[T];
      if (typeof _ == "number" || typeof _ == "boolean") {
        if (D !== _)
          return R[T] = _, !0;
      } else {
        if (ArrayBuffer.isView(_))
          return !0;
        if (D.equals(_) === !1)
          return D.copy(_), !0;
      }
    }
    return !1;
  }
  function m(M) {
    const y = M.uniforms;
    let b = 0;
    const R = 16;
    for (let T = 0, D = y.length; T < D; T++) {
      const C = Array.isArray(y[T]) ? y[T] : [y[T]];
      for (let P = 0, N = C.length; P < N; P++) {
        const L = C[P], z = Array.isArray(L.value) ? L.value : [L.value];
        for (let V = 0, I = z.length; V < I; V++) {
          const q = z[V], W = h(q), G = b % R, Z = G % W.boundary, pe = G + Z;
          b += Z, pe !== 0 && R - pe < W.storage && (b += R - pe), L.__data = new Float32Array(W.storage / Float32Array.BYTES_PER_ELEMENT), L.__offset = b, b += W.storage;
        }
      }
    }
    const _ = b % R;
    return _ > 0 && (b += R - _), M.__size = b, M.__cache = {}, this;
  }
  function h(M) {
    const y = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof M == "number" || typeof M == "boolean" ? (y.boundary = 4, y.storage = 4) : M.isVector2 ? (y.boundary = 8, y.storage = 8) : M.isVector3 || M.isColor ? (y.boundary = 16, y.storage = 12) : M.isVector4 ? (y.boundary = 16, y.storage = 16) : M.isMatrix3 ? (y.boundary = 48, y.storage = 48) : M.isMatrix4 ? (y.boundary = 64, y.storage = 64) : M.isTexture ? Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(M) ? (y.boundary = 16, y.storage = M.byteLength) : Oe("WebGLRenderer: Unsupported uniform value type.", M), y;
  }
  function E(M) {
    const y = M.target;
    y.removeEventListener("dispose", E);
    const b = a.indexOf(y.__bindingPointIndex);
    a.splice(b, 1), i.deleteBuffer(r[y.id]), delete r[y.id], delete s[y.id];
  }
  function U() {
    for (const M in r)
      i.deleteBuffer(r[M]);
    a = [], r = {}, s = {};
  }
  return {
    bind: l,
    update: c,
    dispose: U
  };
}
const cg = new Uint16Array([
  12469,
  15057,
  12620,
  14925,
  13266,
  14620,
  13807,
  14376,
  14323,
  13990,
  14545,
  13625,
  14713,
  13328,
  14840,
  12882,
  14931,
  12528,
  14996,
  12233,
  15039,
  11829,
  15066,
  11525,
  15080,
  11295,
  15085,
  10976,
  15082,
  10705,
  15073,
  10495,
  13880,
  14564,
  13898,
  14542,
  13977,
  14430,
  14158,
  14124,
  14393,
  13732,
  14556,
  13410,
  14702,
  12996,
  14814,
  12596,
  14891,
  12291,
  14937,
  11834,
  14957,
  11489,
  14958,
  11194,
  14943,
  10803,
  14921,
  10506,
  14893,
  10278,
  14858,
  9960,
  14484,
  14039,
  14487,
  14025,
  14499,
  13941,
  14524,
  13740,
  14574,
  13468,
  14654,
  13106,
  14743,
  12678,
  14818,
  12344,
  14867,
  11893,
  14889,
  11509,
  14893,
  11180,
  14881,
  10751,
  14852,
  10428,
  14812,
  10128,
  14765,
  9754,
  14712,
  9466,
  14764,
  13480,
  14764,
  13475,
  14766,
  13440,
  14766,
  13347,
  14769,
  13070,
  14786,
  12713,
  14816,
  12387,
  14844,
  11957,
  14860,
  11549,
  14868,
  11215,
  14855,
  10751,
  14825,
  10403,
  14782,
  10044,
  14729,
  9651,
  14666,
  9352,
  14599,
  9029,
  14967,
  12835,
  14966,
  12831,
  14963,
  12804,
  14954,
  12723,
  14936,
  12564,
  14917,
  12347,
  14900,
  11958,
  14886,
  11569,
  14878,
  11247,
  14859,
  10765,
  14828,
  10401,
  14784,
  10011,
  14727,
  9600,
  14660,
  9289,
  14586,
  8893,
  14508,
  8533,
  15111,
  12234,
  15110,
  12234,
  15104,
  12216,
  15092,
  12156,
  15067,
  12010,
  15028,
  11776,
  14981,
  11500,
  14942,
  11205,
  14902,
  10752,
  14861,
  10393,
  14812,
  9991,
  14752,
  9570,
  14682,
  9252,
  14603,
  8808,
  14519,
  8445,
  14431,
  8145,
  15209,
  11449,
  15208,
  11451,
  15202,
  11451,
  15190,
  11438,
  15163,
  11384,
  15117,
  11274,
  15055,
  10979,
  14994,
  10648,
  14932,
  10343,
  14871,
  9936,
  14803,
  9532,
  14729,
  9218,
  14645,
  8742,
  14556,
  8381,
  14461,
  8020,
  14365,
  7603,
  15273,
  10603,
  15272,
  10607,
  15267,
  10619,
  15256,
  10631,
  15231,
  10614,
  15182,
  10535,
  15118,
  10389,
  15042,
  10167,
  14963,
  9787,
  14883,
  9447,
  14800,
  9115,
  14710,
  8665,
  14615,
  8318,
  14514,
  7911,
  14411,
  7507,
  14279,
  7198,
  15314,
  9675,
  15313,
  9683,
  15309,
  9712,
  15298,
  9759,
  15277,
  9797,
  15229,
  9773,
  15166,
  9668,
  15084,
  9487,
  14995,
  9274,
  14898,
  8910,
  14800,
  8539,
  14697,
  8234,
  14590,
  7790,
  14479,
  7409,
  14367,
  7067,
  14178,
  6621,
  15337,
  8619,
  15337,
  8631,
  15333,
  8677,
  15325,
  8769,
  15305,
  8871,
  15264,
  8940,
  15202,
  8909,
  15119,
  8775,
  15022,
  8565,
  14916,
  8328,
  14804,
  8009,
  14688,
  7614,
  14569,
  7287,
  14448,
  6888,
  14321,
  6483,
  14088,
  6171,
  15350,
  7402,
  15350,
  7419,
  15347,
  7480,
  15340,
  7613,
  15322,
  7804,
  15287,
  7973,
  15229,
  8057,
  15148,
  8012,
  15046,
  7846,
  14933,
  7611,
  14810,
  7357,
  14682,
  7069,
  14552,
  6656,
  14421,
  6316,
  14251,
  5948,
  14007,
  5528,
  15356,
  5942,
  15356,
  5977,
  15353,
  6119,
  15348,
  6294,
  15332,
  6551,
  15302,
  6824,
  15249,
  7044,
  15171,
  7122,
  15070,
  7050,
  14949,
  6861,
  14818,
  6611,
  14679,
  6349,
  14538,
  6067,
  14398,
  5651,
  14189,
  5311,
  13935,
  4958,
  15359,
  4123,
  15359,
  4153,
  15356,
  4296,
  15353,
  4646,
  15338,
  5160,
  15311,
  5508,
  15263,
  5829,
  15188,
  6042,
  15088,
  6094,
  14966,
  6001,
  14826,
  5796,
  14678,
  5543,
  14527,
  5287,
  14377,
  4985,
  14133,
  4586,
  13869,
  4257,
  15360,
  1563,
  15360,
  1642,
  15358,
  2076,
  15354,
  2636,
  15341,
  3350,
  15317,
  4019,
  15273,
  4429,
  15203,
  4732,
  15105,
  4911,
  14981,
  4932,
  14836,
  4818,
  14679,
  4621,
  14517,
  4386,
  14359,
  4156,
  14083,
  3795,
  13808,
  3437,
  15360,
  122,
  15360,
  137,
  15358,
  285,
  15355,
  636,
  15344,
  1274,
  15322,
  2177,
  15281,
  2765,
  15215,
  3223,
  15120,
  3451,
  14995,
  3569,
  14846,
  3567,
  14681,
  3466,
  14511,
  3305,
  14344,
  3121,
  14037,
  2800,
  13753,
  2467,
  15360,
  0,
  15360,
  1,
  15359,
  21,
  15355,
  89,
  15346,
  253,
  15325,
  479,
  15287,
  796,
  15225,
  1148,
  15133,
  1492,
  15008,
  1749,
  14856,
  1882,
  14685,
  1886,
  14506,
  1783,
  14324,
  1608,
  13996,
  1398,
  13702,
  1183
]);
let cn = null;
function ug() {
  return cn === null && (cn = new Oa(cg, 16, 16, $n, mn), cn.name = "DFG_LUT", cn.minFilter = Et, cn.magFilter = Et, cn.wrapS = yn, cn.wrapT = yn, cn.generateMipmaps = !1, cn.needsUpdate = !0), cn;
}
class fg {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer~Options} [parameters] - The configuration parameter.
   */
  constructor(e = {}) {
    const {
      canvas: t = mu(),
      context: n = null,
      depth: r = !0,
      stencil: s = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: u = "default",
      failIfMajorPerformanceCaveat: d = !1,
      reversedDepthBuffer: f = !1,
      outputBufferType: p = Zt
    } = e;
    this.isWebGLRenderer = !0;
    let v;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      v = n.getContextAttributes().alpha;
    } else
      v = a;
    const S = p, m = /* @__PURE__ */ new Set([
      Ca,
      Ra,
      wa
    ]), h = /* @__PURE__ */ new Set([
      Zt,
      pn,
      qi,
      Ki,
      Ta,
      Aa
    ]), E = new Uint32Array(4), U = new Int32Array(4), M = new k();
    let y = null, b = null;
    const R = [], _ = [];
    let T = null;
    this.domElement = t, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled.
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Diagnostics configuration for the shader generation. Only relevant for TSL.
       * @type {Object}
       * @property {boolean} keywords - Whether declaration names that collide with reserved keywords of the shading language should be renamed or not.
       */
      diagnostics: {
        keywords: !1
      },
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = hn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const D = this;
    let C = !1, P = null, N = null, L = null, z = null;
    this._outputColorSpace = qt;
    let V = 0, I = 0, q = null, W = -1, G = null;
    const Z = new Ke(), pe = new Ke();
    let xe = null;
    const Ge = new nt(0);
    let ye = 0, Be = t.width, Q = t.height, J = 1, se = null, Te = null;
    const oe = new Ke(0, 0, Be, Q), Ie = new Ke(0, 0, Be, Q);
    let Je = !1;
    const ze = new Yl();
    let qe = !1, it = !1;
    const We = new _t(), je = new k(), dt = new Ke(), ee = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let ve = !1;
    function Ne() {
      return q === null ? J : 1;
    }
    let w = n;
    function Fe(x, O) {
      return t.getContext(x, O);
    }
    let Pe, A, g, F, H, j, re, le, K, te, ce, be, ue, ae, Ee, Ue, Ve, B, fe, ne, de, _e, ie;
    try {
      const x = {
        alpha: !0,
        depth: r,
        stencil: s,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: u,
        failIfMajorPerformanceCaveat: d
      };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${ba}`), t.addEventListener("webglcontextlost", ut, !1), t.addEventListener("webglcontextrestored", rt, !1), t.addEventListener("webglcontextcreationerror", Qt, !1), w === null) {
        const O = "webgl2";
        if (w = Fe(O, x), w === null)
          throw Fe(O) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      Le();
    } catch (x) {
      throw t.removeEventListener("webglcontextlost", ut, !1), t.removeEventListener("webglcontextrestored", rt, !1), t.removeEventListener("webglcontextcreationerror", Qt, !1), tt("WebGLRenderer: " + x.message), x;
    }
    function Le() {
      Pe = new up(w), Pe.init(), de = new tg(w, Pe), A = new ep(w, Pe, e, de), g = new jm(w, Pe), A.reversedDepthBuffer && f && g.buffers.depth.setReversed(!0), N = w.createFramebuffer(), L = w.createFramebuffer(), z = w.createFramebuffer(), F = new hp(w), H = new zm(), j = new eg(w, Pe, g, H, A, de, F), re = new cp(D), le = new mf(w), _e = new Qh(w, le), K = new fp(w, le, F, _e), te = new mp(w, K, le, _e, F), B = new pp(w, A, j), Ee = new tp(H), ce = new Bm(D, re, Pe, A, _e, Ee), be = new og(D, H), ue = new Gm(), ae = new qm(Pe), Ve = new Jh(D, re, g, te, v, l), Ue = new Qm(D, te, A), ie = new lg(w, F, A, g), fe = new jh(w, Pe, F), ne = new dp(w, Pe, F), F.programs = ce.programs, D.capabilities = A, D.extensions = Pe, D.properties = H, D.renderLists = ue, D.shadowMap = Ue, D.state = g, D.info = F;
    }
    S !== Zt && (T = new _p(S, t.width, t.height, o, r, s));
    const Re = new sg(D, w);
    this.xr = Re, this.getContext = function() {
      return w;
    }, this.getContextAttributes = function() {
      return w.getContextAttributes();
    }, this.forceContextLoss = function() {
      const x = Pe.get("WEBGL_lose_context");
      x && x.loseContext();
    }, this.forceContextRestore = function() {
      const x = Pe.get("WEBGL_lose_context");
      x && x.restoreContext();
    }, this.getPixelRatio = function() {
      return J;
    }, this.setPixelRatio = function(x) {
      x !== void 0 && (J = x, this.setSize(Be, Q, !1));
    }, this.getSize = function(x) {
      return x.set(Be, Q);
    }, this.setSize = function(x, O, $ = !0) {
      if (Re.isPresenting) {
        Oe("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Be = x, Q = O, t.width = Math.floor(x * J), t.height = Math.floor(O * J), $ === !0 && (t.style.width = x + "px", t.style.height = O + "px"), T !== null && T.setSize(t.width, t.height), this.setViewport(0, 0, x, O);
    }, this.getDrawingBufferSize = function(x) {
      return x.set(Be * J, Q * J).floor();
    }, this.setDrawingBufferSize = function(x, O, $) {
      Be = x, Q = O, J = $, t.width = Math.floor(x * $), t.height = Math.floor(O * $), this.setViewport(0, 0, x, O);
    }, this.setEffects = function(x) {
      if (S === Zt) {
        tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (x) {
        for (let O = 0; O < x.length; O++)
          if (x[O].isOutputPass === !0) {
            Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
            break;
          }
      }
      T.setEffects(x || []);
    }, this.getCurrentViewport = function(x) {
      return x.copy(Z);
    }, this.getViewport = function(x) {
      return x.copy(oe);
    }, this.setViewport = function(x, O, $, X) {
      x.isVector4 ? oe.set(x.x, x.y, x.z, x.w) : oe.set(x, O, $, X), g.viewport(Z.copy(oe).multiplyScalar(J).round());
    }, this.getScissor = function(x) {
      return x.copy(Ie);
    }, this.setScissor = function(x, O, $, X) {
      x.isVector4 ? Ie.set(x.x, x.y, x.z, x.w) : Ie.set(x, O, $, X), g.scissor(pe.copy(Ie).multiplyScalar(J).round());
    }, this.getScissorTest = function() {
      return Je;
    }, this.setScissorTest = function(x) {
      g.setScissorTest(Je = x);
    }, this.setOpaqueSort = function(x) {
      se = x;
    }, this.setTransparentSort = function(x) {
      Te = x;
    }, this.getClearColor = function(x) {
      return x.copy(Ve.getClearColor());
    }, this.setClearColor = function() {
      Ve.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Ve.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ve.setClearAlpha(...arguments);
    }, this.clear = function(x = !0, O = !0, $ = !0) {
      let X = 0;
      if (x) {
        let Y = !1;
        if (q !== null) {
          const ge = q.texture.format;
          Y = m.has(ge);
        }
        if (Y) {
          const ge = q.texture.type, Se = h.has(ge), me = Ve.getClearColor(), Ae = Ve.getClearAlpha(), Ce = me.r, Xe = me.g, $e = me.b;
          Se ? (E[0] = Ce, E[1] = Xe, E[2] = $e, E[3] = Ae, w.clearBufferuiv(w.COLOR, 0, E)) : (U[0] = Ce, U[1] = Xe, U[2] = $e, U[3] = Ae, w.clearBufferiv(w.COLOR, 0, U));
        } else
          X |= w.COLOR_BUFFER_BIT;
      }
      O && (X |= w.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), $ && (X |= w.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), X !== 0 && w.clear(X);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function(x) {
      x.setRenderer(this), P = x;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", ut, !1), t.removeEventListener("webglcontextrestored", rt, !1), t.removeEventListener("webglcontextcreationerror", Qt, !1), Ve.dispose(), ue.dispose(), ae.dispose(), H.dispose(), re.dispose(), te.dispose(), _e.dispose(), ie.dispose(), ce.dispose(), Re.dispose(), Re.removeEventListener("sessionstart", Ka), Re.removeEventListener("sessionend", Za), On.stop();
    };
    function ut(x) {
      x.preventDefault(), uo("WebGLRenderer: Context Lost."), C = !0;
    }
    function rt() {
      uo("WebGLRenderer: Context Restored."), C = !1;
      const x = F.autoReset, O = Ue.enabled, $ = Ue.autoUpdate, X = Ue.needsUpdate, Y = Ue.type;
      Le(), F.autoReset = x, Ue.enabled = O, Ue.autoUpdate = $, Ue.needsUpdate = X, Ue.type = Y;
    }
    function Qt(x) {
      tt("WebGLRenderer: A WebGL context could not be created. Reason: ", x.statusMessage);
    }
    function an(x) {
      const O = x.target;
      O.removeEventListener("dispose", an), yc(O);
    }
    function yc(x) {
      bc(x), H.remove(x);
    }
    function bc(x) {
      const O = H.get(x).programs;
      O !== void 0 && (O.forEach(function($) {
        ce.releaseProgram($);
      }), x.isShaderMaterial && ce.releaseShaderCache(x));
    }
    this.renderBufferDirect = function(x, O, $, X, Y, ge) {
      O === null && (O = ee);
      const Se = Y.isMesh && Y.matrixWorld.determinantAffine() < 0, me = Ac(x, O, $, X, Y);
      g.setMaterial(X, Se);
      let Ae = $.index, Ce = 1;
      if (X.wireframe === !0) {
        if (Ae = K.getWireframeAttribute($), Ae === void 0) return;
        Ce = 2;
      }
      const Xe = $.drawRange, $e = $.attributes.position;
      let we = Xe.start * Ce, st = (Xe.start + Xe.count) * Ce;
      ge !== null && (we = Math.max(we, ge.start * Ce), st = Math.min(st, (ge.start + ge.count) * Ce)), Ae !== null ? (we = Math.max(we, 0), st = Math.min(st, Ae.count)) : $e != null && (we = Math.max(we, 0), st = Math.min(st, $e.count));
      const vt = st - we;
      if (vt < 0 || vt === 1 / 0) return;
      _e.setup(Y, X, me, $, Ae);
      let ht, ct = fe;
      if (Ae !== null && (ht = le.get(Ae), ct = ne, ct.setIndex(ht)), Y.isMesh)
        X.wireframe === !0 ? (g.setLineWidth(X.wireframeLinewidth * Ne()), ct.setMode(w.LINES)) : ct.setMode(w.TRIANGLES);
      else if (Y.isLine) {
        let wt = X.linewidth;
        wt === void 0 && (wt = 1), g.setLineWidth(wt * Ne()), Y.isLineSegments ? ct.setMode(w.LINES) : Y.isLineLoop ? ct.setMode(w.LINE_LOOP) : ct.setMode(w.LINE_STRIP);
      } else Y.isPoints ? ct.setMode(w.POINTS) : Y.isSprite && ct.setMode(w.TRIANGLES);
      if (Y.isBatchedMesh)
        if (Pe.get("WEBGL_multi_draw"))
          ct.renderMultiDraw(Y._multiDrawStarts, Y._multiDrawCounts, Y._multiDrawCount);
        else {
          const wt = Y._multiDrawStarts, Me = Y._multiDrawCounts, Pt = Y._multiDrawCount, et = Ae ? le.get(Ae).bytesPerElement : 1, Wt = H.get(X).currentProgram.getUniforms();
          for (let on = 0; on < Pt; on++)
            Wt.setValue(w, "_gl_DrawID", on), ct.render(wt[on] / et, Me[on]);
        }
      else if (Y.isInstancedMesh)
        ct.renderInstances(we, vt, Y.count);
      else if ($.isInstancedBufferGeometry) {
        const wt = $._maxInstanceCount !== void 0 ? $._maxInstanceCount : 1 / 0, Me = Math.min($.instanceCount, wt);
        ct.renderInstances(we, vt, Me);
      } else
        ct.render(we, vt);
    };
    function qa(x, O, $, X) {
      P !== null && x.isNodeMaterial && P.setObject(X, x), qe === !0 && Ee.setState(x, $, !1), x.transparent === !0 && x.side === nn && x.forceSinglePass === !1 ? (x.side = Bt, x.needsUpdate = !0, er(x, O, X), x.side = Kn, x.needsUpdate = !0, er(x, O, X), x.side = nn) : er(x, O, X);
    }
    this.compile = function(x, O, $ = null) {
      $ === null && ($ = x), P !== null && P.renderStart(x, O, $), b = ae.get($), b.init(O), _.push(b), $.traverseVisible(function(Y) {
        Y.isLight && Y.layers.test(O.layers) && (b.pushLight(Y), Y.castShadow && b.pushShadow(Y));
      }), x !== $ && x.traverseVisible(function(Y) {
        Y.isLight && Y.layers.test(O.layers) && (b.pushLight(Y), Y.castShadow && b.pushShadow(Y));
      }), b.setupLights(), P !== null && P.updateLights(b.state.lightsArray), it = this.localClippingEnabled, qe = Ee.init(this.clippingPlanes, it), qe === !0 && Ee.setGlobalState(this.clippingPlanes, O), P !== null && Ue.render(b.state.shadowsArray, $, O);
      const X = /* @__PURE__ */ new Set();
      return x.traverse(function(Y) {
        if (!(Y.isMesh || Y.isPoints || Y.isLine || Y.isSprite))
          return;
        const ge = Y.material;
        if (ge)
          if (Array.isArray(ge))
            for (let Se = 0; Se < ge.length; Se++) {
              const me = ge[Se];
              qa(me, $, O, Y), X.add(me);
            }
          else
            qa(ge, $, O, Y), X.add(ge);
      }), b = _.pop(), P !== null && P.renderEnd(), X;
    }, this.compileAsync = function(x, O, $ = null) {
      const X = this.compile(x, O, $);
      return new Promise((Y) => {
        function ge() {
          if (X.forEach(function(Se) {
            const Ae = H.get(Se).currentProgram;
            (Ae === void 0 || Ae.isReady()) && X.delete(Se);
          }), X.size === 0) {
            Y(x);
            return;
          }
          setTimeout(ge, 10);
        }
        Pe.get("KHR_parallel_shader_compile") !== null ? ge() : setTimeout(ge, 10);
      });
    };
    let Zr = null;
    function Ec(x) {
      Zr && Zr(x);
    }
    function Ka() {
      On.stop();
    }
    function Za() {
      On.start();
    }
    const On = new Jl();
    On.setAnimationLoop(Ec), typeof self < "u" && On.setContext(self), this.setAnimationLoop = function(x) {
      Zr = x, Re.setAnimationLoop(x), x === null ? On.stop() : On.start();
    }, Re.addEventListener("sessionstart", Ka), Re.addEventListener("sessionend", Za), this.render = function(x, O) {
      if (O !== void 0 && O.isCamera !== !0) {
        tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (C === !0) return;
      P !== null && P.renderStart(x, O);
      const $ = Re.enabled === !0 && Re.isPresenting === !0, X = T !== null && (q === null || $) && T.begin(D, q);
      if (x.matrixWorldAutoUpdate === !0 && x.updateMatrixWorld(), O.parent === null && O.matrixWorldAutoUpdate === !0 && O.updateMatrixWorld(), Re.enabled === !0 && Re.isPresenting === !0 && (T === null || T.isCompositing() === !1) && (Re.cameraAutoUpdate === !0 && Re.updateCamera(O), O = Re.getCamera()), x.isScene === !0 && x.onBeforeRender(D, x, O, q), b = ae.get(x, _.length), b.init(O), b.state.textureUnits = j.getTextureUnits(), _.push(b), We.multiplyMatrices(O.projectionMatrix, O.matrixWorldInverse), ze.setFromProjectionMatrix(We, dn, O.reversedDepth), it = this.localClippingEnabled, qe = Ee.init(this.clippingPlanes, it), y = ue.get(x, R.length), y.init(), R.push(y), Re.enabled === !0 && Re.isPresenting === !0) {
        const Se = D.xr.getDepthSensingMesh();
        Se !== null && $r(Se, O, -1 / 0, D.sortObjects);
      }
      $r(x, O, 0, D.sortObjects), y.finish(), P !== null && P.updateLights(b.state.lightsArray), D.sortObjects === !0 && y.sort(se, Te), ve = Re.enabled === !1 || Re.isPresenting === !1 || Re.hasDepthSensing() === !1, ve && Ve.addToRenderList(y, x), this.info.render.frame++, this.info.autoReset === !0 && this.info.reset(), qe === !0 && Ee.beginShadows();
      const Y = b.state.shadowsArray;
      if (Ue.render(Y, x, O), qe === !0 && Ee.endShadows(), (X && T.hasRenderPass()) === !1) {
        const Se = y.opaque, me = y.transmissive;
        if (b.setupLights(), O.isArrayCamera) {
          const Ae = O.cameras;
          if (me.length > 0)
            for (let Ce = 0, Xe = Ae.length; Ce < Xe; Ce++) {
              const $e = Ae[Ce];
              Ja(Se, me, x, $e);
            }
          ve && Ve.render(x);
          for (let Ce = 0, Xe = Ae.length; Ce < Xe; Ce++) {
            const $e = Ae[Ce];
            $a(y, x, $e, $e.viewport);
          }
        } else
          me.length > 0 && Ja(Se, me, x, O), ve && Ve.render(x), $a(y, x, O);
      }
      q !== null && I === 0 && (j.updateMultisampleRenderTarget(q), j.updateRenderTargetMipmap(q)), X && T.end(D), x.isScene === !0 && x.onAfterRender(D, x, O), _e.resetDefaultState(), W = -1, G = null, _.pop(), _.length > 0 ? (b = _[_.length - 1], j.setTextureUnits(b.state.textureUnits), qe === !0 && Ee.setGlobalState(D.clippingPlanes, b.state.camera)) : b = null, R.pop(), R.length > 0 ? y = R[R.length - 1] : y = null, P !== null && P.renderEnd();
    };
    function $r(x, O, $, X) {
      if (x.visible === !1) return;
      if (x.layers.test(O.layers)) {
        if (x.isGroup)
          $ = x.renderOrder;
        else if (x.isLOD)
          x.autoUpdate === !0 && x.update(O);
        else if (x.isLightProbeGrid)
          b.pushLightProbeGrid(x);
        else if (x.isLight)
          b.pushLight(x), x.castShadow && b.pushShadow(x);
        else if (x.isSprite) {
          if (!x.frustumCulled || x.intersectsFrustum(ze)) {
            X && dt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(We);
            const Se = te.update(x), me = x.material;
            me.visible && y.push(x, Se, me, $, dt.z, null, O);
          }
        } else if ((x.isMesh || x.isLine || x.isPoints) && (!x.frustumCulled || x.intersectsFrustum(ze))) {
          const Se = te.update(x), me = x.material;
          if (X && (x.boundingSphere !== void 0 ? (x.boundingSphere === null && x.computeBoundingSphere(), dt.copy(x.boundingSphere.center)) : (Se.boundingSphere === null && Se.computeBoundingSphere(), dt.copy(Se.boundingSphere.center)), dt.applyMatrix4(x.matrixWorld).applyMatrix4(We)), Array.isArray(me)) {
            const Ae = Se.groups;
            for (let Ce = 0, Xe = Ae.length; Ce < Xe; Ce++) {
              const $e = Ae[Ce], we = me[$e.materialIndex];
              we && we.visible && y.push(x, Se, we, $, dt.z, $e, O);
            }
          } else me.visible && y.push(x, Se, me, $, dt.z, null, O);
        }
      }
      const ge = x.children;
      for (let Se = 0, me = ge.length; Se < me; Se++)
        $r(ge[Se], O, $, X);
    }
    function $a(x, O, $, X) {
      const { opaque: Y, transmissive: ge, transparent: Se } = x;
      b.setupLightsView($), qe === !0 && Ee.setGlobalState(D.clippingPlanes, $), X && g.viewport(Z.copy(X)), Y.length > 0 && ji(Y, O, $), ge.length > 0 && ji(ge, O, $), Se.length > 0 && ji(Se, O, $), g.buffers.depth.setTest(!0), g.buffers.depth.setMask(!0), g.buffers.color.setMask(!0), g.setPolygonOffset(!1);
    }
    function Ja(x, O, $, X) {
      if (($.isScene === !0 ? $.overrideMaterial : null) !== null)
        return;
      if (b.state.transmissionRenderTarget[X.id] === void 0) {
        const we = Pe.has("EXT_color_buffer_half_float") || Pe.has("EXT_color_buffer_float");
        b.state.transmissionRenderTarget[X.id] = new Tt(1, 1, {
          generateMipmaps: !0,
          type: we ? mn : Zt,
          minFilter: Wn,
          samples: Math.max(4, A.samples),
          // to avoid feedback loops, the transmission render target requires a resolve, see #26177
          stencilBuffer: s,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: Qe.workingColorSpace
        });
      }
      const ge = b.state.transmissionRenderTarget[X.id], Se = X.viewport || Z;
      ge.setSize(Se.z * D.transmissionResolutionScale, Se.w * D.transmissionResolutionScale);
      const me = D.getRenderTarget(), Ae = D.getActiveCubeFace(), Ce = D.getActiveMipmapLevel();
      D.setRenderTarget(ge), D.getClearColor(Ge), ye = D.getClearAlpha(), ye < 1 && D.setClearColor(16777215, 0.5), D.clear(), ve && Ve.render($);
      const Xe = D.toneMapping;
      D.toneMapping = hn;
      const $e = X.viewport;
      if (X.viewport !== void 0 && (X.viewport = void 0), b.setupLightsView(X), qe === !0 && Ee.setGlobalState(D.clippingPlanes, X), ji(x, $, X), j.updateMultisampleRenderTarget(ge), j.updateRenderTargetMipmap(ge), Pe.has("WEBGL_multisampled_render_to_texture") === !1) {
        let we = !1;
        for (let st = 0, vt = O.length; st < vt; st++) {
          const ht = O[st], { object: ct, geometry: wt, material: Me, group: Pt } = ht;
          if (Me.side === nn && ct.layers.test(X.layers)) {
            const et = Me.side;
            Me.side = Bt, Me.needsUpdate = !0, Qa(ct, $, X, wt, Me, Pt), Me.side = et, Me.needsUpdate = !0, we = !0;
          }
        }
        we === !0 && (j.updateMultisampleRenderTarget(ge), j.updateRenderTargetMipmap(ge));
      }
      D.setRenderTarget(me, Ae, Ce), D.setClearColor(Ge, ye), $e !== void 0 && (X.viewport = $e), D.toneMapping = Xe;
    }
    function ji(x, O, $) {
      const X = O.isScene === !0 ? O.overrideMaterial : null;
      for (let Y = 0, ge = x.length; Y < ge; Y++) {
        const Se = x[Y], { object: me, geometry: Ae, group: Ce } = Se;
        let Xe = Se.material;
        Xe.allowOverride === !0 && X !== null && (Xe = X), me.layers.test($.layers) && Qa(me, O, $, Ae, Xe, Ce);
      }
    }
    function Qa(x, O, $, X, Y, ge) {
      P !== null && Y.isNodeMaterial && P.setObject(x, Y), x.onBeforeRender(D, O, $, X, Y, ge), x.modelViewMatrix.multiplyMatrices($.matrixWorldInverse, x.matrixWorld), x.normalMatrix.getNormalMatrix(x.modelViewMatrix), Y.onBeforeRender(D, O, $, X, x, ge), Y.transparent === !0 && Y.side === nn && Y.forceSinglePass === !1 ? (Y.side = Bt, Y.needsUpdate = !0, D.renderBufferDirect($, O, X, Y, x, ge), Y.side = Kn, Y.needsUpdate = !0, D.renderBufferDirect($, O, X, Y, x, ge), Y.side = nn) : D.renderBufferDirect($, O, X, Y, x, ge), x.onAfterRender(D, O, $, X, Y, ge);
    }
    function er(x, O, $) {
      O.isScene !== !0 && (O = ee);
      const X = H.get(x), Y = b.state.lights, ge = b.state.shadowsArray, Se = Y.state.version, me = ce.getParameters(x, Y.state, ge, O, $, b.state.lightProbeGridArray), Ae = ce.getProgramCacheKey(me);
      let Ce = X.programs;
      X.environment = x.isMeshStandardMaterial || x.isMeshLambertMaterial || x.isMeshPhongMaterial ? O.environment : null, X.fog = O.fog;
      const Xe = x.isMeshStandardMaterial || x.isMeshLambertMaterial && !x.envMap || x.isMeshPhongMaterial && !x.envMap;
      X.envMap = re.get(x.envMap || X.environment, Xe), X.envMapRotation = X.environment !== null && x.envMap === null ? O.environmentRotation : x.envMapRotation, Ce === void 0 && (x.addEventListener("dispose", an), Ce = /* @__PURE__ */ new Map(), X.programs = Ce);
      let $e = Ce.get(Ae);
      if ($e !== void 0) {
        if (X.currentProgram === $e && X.lightsStateVersion === Se)
          return eo(x, me), $e;
      } else
        me.uniforms = ce.getUniforms(x), P !== null && x.isNodeMaterial && P.build(x, $, me), x.onBeforeCompile(me, D), $e = ce.acquireProgram(me, Ae), Ce.set(Ae, $e), X.uniforms = me.uniforms;
      const we = X.uniforms;
      return (!x.isShaderMaterial && !x.isRawShaderMaterial || x.clipping === !0) && (we.clippingPlanes = Ee.uniform), eo(x, me), X.needsLights = Rc(x), X.lightsStateVersion = Se, X.needsLights && (we.ambientLightColor.value = Y.state.ambient, we.lightProbe.value = Y.state.probe, we.sunLights.value = Y.state.sun, we.sunLightShadows.value = Y.state.sunShadow, we.directionalLights.value = Y.state.directional, we.directionalLightShadows.value = Y.state.directionalShadow, we.spotLights.value = Y.state.spot, we.spotLightShadows.value = Y.state.spotShadow, we.rectAreaLights.value = Y.state.rectArea, we.ltc_1.value = Y.state.rectAreaLTC1, we.ltc_2.value = Y.state.rectAreaLTC2, we.pointLights.value = Y.state.point, we.pointLightShadows.value = Y.state.pointShadow, we.hemisphereLights.value = Y.state.hemi, we.sunShadowMatrix.value = Y.state.sunShadowMatrix, we.sunShadowCascade.value = Y.state.sunShadowCascade, we.directionalShadowMatrix.value = Y.state.directionalShadowMatrix, we.spotLightMatrix.value = Y.state.spotLightMatrix, we.spotLightMap.value = Y.state.spotLightMap, we.pointShadowMatrix.value = Y.state.pointShadowMatrix), X.lightProbeGrid = b.state.lightProbeGridArray.length > 0, X.currentProgram = $e, X.uniformsList = null, $e;
    }
    function ja(x) {
      if (x.uniformsList === null) {
        const O = x.currentProgram.getUniforms();
        x.uniformsList = Nr.seqWithValue(O.seq, x.uniforms);
      }
      return x.uniformsList;
    }
    function eo(x, O) {
      const $ = H.get(x);
      $.outputColorSpace = O.outputColorSpace, $.batching = O.batching, $.batchingColor = O.batchingColor, $.instancing = O.instancing, $.instancingColor = O.instancingColor, $.instancingMorph = O.instancingMorph, $.skinning = O.skinning, $.morphTargets = O.morphTargets, $.morphNormals = O.morphNormals, $.morphColors = O.morphColors, $.morphTargetsCount = O.morphTargetsCount, $.numClippingPlanes = O.numClippingPlanes, $.numIntersection = O.numClipIntersection, $.vertexAlphas = O.vertexAlphas, $.vertexTangents = O.vertexTangents, $.toneMapping = O.toneMapping;
    }
    function Tc(x, O) {
      if (x.length === 0) return null;
      if (x.length === 1)
        return x[0].texture !== null ? x[0] : null;
      M.setFromMatrixPosition(O.matrixWorld);
      for (let $ = 0, X = x.length; $ < X; $++) {
        const Y = x[$];
        if (Y.texture !== null && Y.boundingBox.containsPoint(M)) return Y;
      }
      return null;
    }
    function Ac(x, O, $, X, Y) {
      O.isScene !== !0 && (O = ee), j.resetTextureUnits();
      const ge = O.fog, Se = X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial ? O.environment : null, me = q === null ? D.outputColorSpace : q.isXRRenderTarget === !0 ? q.texture.colorSpace : Qe.workingColorSpace, Ae = X.isMeshStandardMaterial || X.isMeshLambertMaterial && !X.envMap || X.isMeshPhongMaterial && !X.envMap, Ce = re.get(X.envMap || Se, Ae), Xe = X.vertexColors === !0 && !!$.attributes.color && $.attributes.color.itemSize === 4, $e = !!$.attributes.tangent && (!!X.normalMap || X.anisotropy > 0), we = !!$.morphAttributes.position, st = !!$.morphAttributes.normal, vt = !!$.morphAttributes.color;
      let ht = hn;
      X.toneMapped && (q === null || q.isXRRenderTarget === !0) && (ht = D.toneMapping);
      const ct = $.morphAttributes.position || $.morphAttributes.normal || $.morphAttributes.color, wt = ct !== void 0 ? ct.length : 0, Me = H.get(X), Pt = b.state.lights;
      if (qe === !0 && (it === !0 || x !== G)) {
        const ft = x === G && X.id === W;
        Ee.setState(X, x, ft);
      }
      let et = !1;
      X.version === Me.__version ? (Me.needsLights && Me.lightsStateVersion !== Pt.state.version || Me.outputColorSpace !== me || Y.isBatchedMesh && Me.batching === !1 || !Y.isBatchedMesh && Me.batching === !0 || Y.isBatchedMesh && Me.batchingColor === !0 && Y._colorsTexture === null || Y.isBatchedMesh && Me.batchingColor === !1 && Y._colorsTexture !== null || Y.isInstancedMesh && Me.instancing === !1 || !Y.isInstancedMesh && Me.instancing === !0 || Y.isSkinnedMesh && Me.skinning === !1 || !Y.isSkinnedMesh && Me.skinning === !0 || Y.isInstancedMesh && Me.instancingColor === !0 && Y.instanceColor === null || Y.isInstancedMesh && Me.instancingColor === !1 && Y.instanceColor !== null || Y.isInstancedMesh && Me.instancingMorph === !0 && Y.morphTexture === null || Y.isInstancedMesh && Me.instancingMorph === !1 && Y.morphTexture !== null || Me.envMap !== Ce || X.fog === !0 && Me.fog !== ge || Me.numClippingPlanes !== void 0 && (Me.numClippingPlanes !== Ee.numPlanes || Me.numIntersection !== Ee.numIntersection) || Me.vertexAlphas !== Xe || Me.vertexTangents !== $e || Me.morphTargets !== we || Me.morphNormals !== st || Me.morphColors !== vt || Me.toneMapping !== ht || Me.morphTargetsCount !== wt || !!Me.lightProbeGrid != b.state.lightProbeGridArray.length > 0) && (et = !0) : (et = !0, Me.__version = X.version);
      let Wt = Me.currentProgram;
      et === !0 && (Wt = er(X, O, Y), P && X.isNodeMaterial && P.onUpdateProgram(X, Wt, Me));
      let on = !1, Tn = !1, jn = !1;
      const lt = Wt.getUniforms(), gt = Me.uniforms;
      if (g.useProgram(Wt.program) && (on = !0, Tn = !0, jn = !0), X.id !== W && (W = X.id, Tn = !0), Me.needsLights) {
        const ft = Tc(b.state.lightProbeGridArray, Y);
        Me.lightProbeGrid !== ft && (Me.lightProbeGrid = ft, Tn = !0);
      }
      if (on || G !== x) {
        g.buffers.depth.getReversed() && x.reversedDepth !== !0 && (x._reversedDepth = !0, x.updateProjectionMatrix()), lt.setValue(w, "projectionMatrix", x.projectionMatrix), lt.setValue(w, "viewMatrix", x.matrixWorldInverse);
        const wn = lt.map.cameraPosition;
        wn !== void 0 && wn.setValue(w, je.setFromMatrixPosition(x.matrixWorld)), A.logarithmicDepthBuffer && lt.setValue(
          w,
          "logDepthBufFC",
          2 / (Math.log(x.far + 1) / Math.LN2)
        ), (X.isMeshPhongMaterial || X.isMeshToonMaterial || X.isMeshLambertMaterial || X.isMeshBasicMaterial || X.isMeshStandardMaterial || X.isShaderMaterial) && lt.setValue(w, "isOrthographic", x.isOrthographicCamera === !0), G !== x && (G = x, Tn = !0, jn = !0);
      }
      if (Me.needsLights && (Pt.state.sunShadowMap.length > 0 && lt.setValue(w, "sunShadowMap", Pt.state.sunShadowMap, j), Pt.state.directionalShadowMap.length > 0 && lt.setValue(w, "directionalShadowMap", Pt.state.directionalShadowMap, j), Pt.state.spotShadowMap.length > 0 && lt.setValue(w, "spotShadowMap", Pt.state.spotShadowMap, j), Pt.state.pointShadowMap.length > 0 && lt.setValue(w, "pointShadowMap", Pt.state.pointShadowMap, j)), Y.isSkinnedMesh) {
        lt.setOptional(w, Y, "bindMatrix"), lt.setOptional(w, Y, "bindMatrixInverse");
        const ft = Y.skeleton;
        ft && (ft.boneTexture === null && ft.computeBoneTexture(), lt.setValue(w, "boneTexture", ft.boneTexture, j));
      }
      Y.isBatchedMesh && (lt.setOptional(w, Y, "batchingTexture"), lt.setValue(w, "batchingTexture", Y._matricesTexture, j), lt.setOptional(w, Y, "batchingIdTexture"), lt.setValue(w, "batchingIdTexture", Y._indirectTexture, j), lt.setOptional(w, Y, "batchingColorTexture"), Y._colorsTexture !== null && lt.setValue(w, "batchingColorTexture", Y._colorsTexture, j));
      const An = $.morphAttributes;
      if ((An.position !== void 0 || An.normal !== void 0 || An.color !== void 0) && B.update(Y, $, Wt), (Tn || Me.receiveShadow !== Y.receiveShadow) && (Me.receiveShadow = Y.receiveShadow, lt.setValue(w, "receiveShadow", Y.receiveShadow)), (X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial) && X.envMap === null && O.environment !== null && (gt.envMapIntensity.value = O.environmentIntensity), gt.dfgLUT !== void 0 && (gt.dfgLUT.value = ug()), Tn) {
        if (lt.setValue(w, "toneMappingExposure", D.toneMappingExposure), Me.needsLights && wc(gt, jn), ge && X.fog === !0 && be.refreshFogUniforms(gt, ge), be.refreshMaterialUniforms(gt, X, J, Q, b.state.transmissionRenderTarget[x.id]), Me.needsLights && Me.lightProbeGrid) {
          const ft = Me.lightProbeGrid;
          gt.probesSH.value = ft.texture, gt.probesMin.value.copy(ft.boundingBox.min), gt.probesMax.value.copy(ft.boundingBox.max), gt.probesResolution.value.copy(ft.resolution);
        }
        Nr.upload(w, ja(Me), gt, j);
      }
      if (X.isShaderMaterial && X.uniformsNeedUpdate === !0 && (Nr.upload(w, ja(Me), gt, j), X.uniformsNeedUpdate = !1), X.isSpriteMaterial && lt.setValue(w, "center", Y.center), lt.setValue(w, "modelViewMatrix", Y.modelViewMatrix), lt.setValue(w, "normalMatrix", Y.normalMatrix), lt.setValue(w, "modelMatrix", Y.matrixWorld), X.uniformsGroups !== void 0) {
        const ft = X.uniformsGroups;
        for (let wn = 0, ei = ft.length; wn < ei; wn++) {
          const no = ft[wn];
          ie.update(no, Wt), ie.bind(no, Wt);
        }
      }
      return Wt;
    }
    function wc(x, O) {
      x.ambientLightColor.needsUpdate = O, x.lightProbe.needsUpdate = O, x.sunLights.needsUpdate = O, x.sunLightShadows.needsUpdate = O, x.directionalLights.needsUpdate = O, x.directionalLightShadows.needsUpdate = O, x.pointLights.needsUpdate = O, x.pointLightShadows.needsUpdate = O, x.spotLights.needsUpdate = O, x.spotLightShadows.needsUpdate = O, x.rectAreaLights.needsUpdate = O, x.hemisphereLights.needsUpdate = O;
    }
    function Rc(x) {
      return x.isMeshLambertMaterial || x.isMeshToonMaterial || x.isMeshPhongMaterial || x.isMeshStandardMaterial || x.isShadowMaterial || x.isShaderMaterial && x.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return V;
    }, this.getActiveMipmapLevel = function() {
      return I;
    }, this.getRenderTarget = function() {
      return q;
    }, this.setRenderTargetTextures = function(x, O, $) {
      const X = H.get(x);
      X.__autoAllocateDepthBuffer = x.resolveDepthBuffer === !1, X.__autoAllocateDepthBuffer === !1 && (X.__useRenderToTexture = !1), H.get(x.texture).__webglTexture = O, H.get(x.depthTexture).__webglTexture = X.__autoAllocateDepthBuffer ? void 0 : $, X.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(x, O) {
      const $ = H.get(x);
      $.__webglFramebuffer = O, $.__useDefaultFramebuffer = O === void 0;
    }, this.setRenderTarget = function(x, O = 0, $ = 0) {
      q = x, V = O, I = $;
      let X = null, Y = !1, ge = !1;
      if (x) {
        const me = H.get(x);
        if (me.__useDefaultFramebuffer !== void 0) {
          g.bindFramebuffer(w.FRAMEBUFFER, me.__webglFramebuffer), Z.copy(x.viewport), pe.copy(x.scissor), xe = x.scissorTest, g.viewport(Z), g.scissor(pe), g.setScissorTest(xe), W = -1;
          return;
        } else if (me.__webglFramebuffer === void 0)
          j.setupRenderTarget(x);
        else if (me.__hasExternalTextures)
          j.rebindTextures(x, H.get(x.texture).__webglTexture, H.get(x.depthTexture).__webglTexture);
        else if (x.depthBuffer) {
          const Xe = x.depthTexture;
          if (me.__boundDepthTexture !== Xe) {
            if (Xe !== null && H.has(Xe) && (x.width !== Xe.image.width || x.height !== Xe.image.height))
              throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            j.setupDepthRenderbuffer(x);
          }
        }
        const Ae = x.texture;
        (Ae.isData3DTexture || Ae.isDataArrayTexture || Ae.isCompressedArrayTexture) && (ge = !0);
        const Ce = H.get(x).__webglFramebuffer;
        x.isWebGLCubeRenderTarget ? (Array.isArray(Ce[O]) ? X = Ce[O][$] : X = Ce[O], Y = !0) : x.samples > 0 && j.useMultisampledRTT(x) === !1 ? X = H.get(x).__webglMultisampledFramebuffer : Array.isArray(Ce) ? X = Ce[$] : X = Ce, Z.copy(x.viewport), pe.copy(x.scissor), xe = x.scissorTest;
      } else
        Z.copy(oe).multiplyScalar(J).floor(), pe.copy(Ie).multiplyScalar(J).floor(), xe = Je;
      if ($ !== 0 && (X = N), g.bindFramebuffer(w.FRAMEBUFFER, X) && g.drawBuffers(x, X), g.viewport(Z), g.scissor(pe), g.setScissorTest(xe), Y) {
        const me = H.get(x.texture);
        w.framebufferTexture2D(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_CUBE_MAP_POSITIVE_X + O, me.__webglTexture, $);
      } else if (ge) {
        const me = O;
        for (let Ae = 0; Ae < x.textures.length; Ae++) {
          const Ce = H.get(x.textures[Ae]);
          w.framebufferTextureLayer(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0 + Ae, Ce.__webglTexture, $, me);
        }
      } else if (x !== null && $ !== 0) {
        const me = H.get(x.texture);
        w.framebufferTexture2D(w.FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_2D, me.__webglTexture, $);
      }
      W = -1;
    };
    function to(x) {
      const O = H.get(x);
      return (O.__readFormat !== x.format || O.__readType !== x.type) && (O.__readFormat = x.format, O.__readType = x.type, O.__formatReadable = A.textureFormatReadable(x.format), O.__typeReadable = A.textureTypeReadable(x.type)), O;
    }
    this.readRenderTargetPixels = function(x, O, $, X, Y, ge, Se, me = 0) {
      if (!(x && x.isWebGLRenderTarget)) {
        tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ae = H.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && Se !== void 0 && (Ae = Ae[Se]), Ae) {
        g.bindFramebuffer(w.FRAMEBUFFER, Ae);
        try {
          const Ce = x.textures[me], Xe = Ce.format, $e = Ce.type;
          x.textures.length > 1 && w.readBuffer(w.COLOR_ATTACHMENT0 + me);
          const we = to(Ce);
          if (we.__formatReadable === !1) {
            tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (we.__typeReadable === !1) {
            tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          O >= 0 && O <= x.width - X && $ >= 0 && $ <= x.height - Y && w.readPixels(O, $, X, Y, de.convert(Xe), de.convert($e), ge);
        } finally {
          const Ce = q !== null ? H.get(q).__webglFramebuffer : null;
          g.bindFramebuffer(w.FRAMEBUFFER, Ce);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(x, O, $, X, Y, ge, Se, me = 0) {
      if (!(x && x.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ae = H.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && Se !== void 0 && (Ae = Ae[Se]), Ae)
        if (O >= 0 && O <= x.width - X && $ >= 0 && $ <= x.height - Y) {
          g.bindFramebuffer(w.FRAMEBUFFER, Ae);
          const Ce = x.textures[me], Xe = Ce.format, $e = Ce.type;
          x.textures.length > 1 && w.readBuffer(w.COLOR_ATTACHMENT0 + me);
          const we = to(Ce);
          if (we.__formatReadable === !1)
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (we.__typeReadable === !1)
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const st = w.createBuffer();
          w.bindBuffer(w.PIXEL_PACK_BUFFER, st), w.bufferData(w.PIXEL_PACK_BUFFER, ge.byteLength, w.STREAM_READ), w.readPixels(O, $, X, Y, de.convert(Xe), de.convert($e), 0), w.bindBuffer(w.PIXEL_PACK_BUFFER, null);
          const vt = q !== null ? H.get(q).__webglFramebuffer : null;
          g.bindFramebuffer(w.FRAMEBUFFER, vt);
          const ht = w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return w.flush(), await gu(w, ht, 4), w.bindBuffer(w.PIXEL_PACK_BUFFER, st), w.getBufferSubData(w.PIXEL_PACK_BUFFER, 0, ge), w.bindBuffer(w.PIXEL_PACK_BUFFER, null), w.deleteBuffer(st), w.deleteSync(ht), ge;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(x, O = null, $ = 0) {
      const X = Math.pow(2, -$), Y = Math.floor(x.image.width * X), ge = Math.floor(x.image.height * X), Se = O !== null ? O.x : 0, me = O !== null ? O.y : 0;
      j.setTexture2D(x, 0), w.copyTexSubImage2D(w.TEXTURE_2D, $, 0, 0, Se, me, Y, ge), g.unbindTexture();
    }, this.copyTextureToTexture = function(x, O, $ = null, X = null, Y = 0, ge = 0) {
      let Se, me, Ae, Ce, Xe, $e, we, st, vt;
      const ht = x.isCompressedTexture ? x.mipmaps[ge] : x.image;
      if ($ !== null)
        Se = $.max.x - $.min.x, me = $.max.y - $.min.y, Ae = $.isBox3 ? $.max.z - $.min.z : 1, Ce = $.min.x, Xe = $.min.y, $e = $.isBox3 ? $.min.z : 0;
      else {
        const gt = Math.pow(2, -Y);
        Se = Math.floor(ht.width * gt), me = Math.floor(ht.height * gt), x.isDataArrayTexture ? Ae = ht.depth : x.isData3DTexture ? Ae = Math.floor(ht.depth * gt) : Ae = 1, Ce = 0, Xe = 0, $e = 0;
      }
      X !== null ? (we = X.x, st = X.y, vt = X.z) : (we = 0, st = 0, vt = 0);
      const ct = de.convert(O.format), wt = de.convert(O.type);
      let Me;
      O.isData3DTexture ? (j.setTexture3D(O, 0), Me = w.TEXTURE_3D) : O.isDataArrayTexture || O.isCompressedArrayTexture ? (j.setTexture2DArray(O, 0), Me = w.TEXTURE_2D_ARRAY) : (j.setTexture2D(O, 0), Me = w.TEXTURE_2D), g.activeTexture(w.TEXTURE0), g.pixelStorei(w.UNPACK_FLIP_Y_WEBGL, O.flipY), g.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL, O.premultiplyAlpha), g.pixelStorei(w.UNPACK_ALIGNMENT, O.unpackAlignment);
      const Pt = g.getParameter(w.UNPACK_ROW_LENGTH), et = g.getParameter(w.UNPACK_IMAGE_HEIGHT), Wt = g.getParameter(w.UNPACK_SKIP_PIXELS), on = g.getParameter(w.UNPACK_SKIP_ROWS), Tn = g.getParameter(w.UNPACK_SKIP_IMAGES);
      g.pixelStorei(w.UNPACK_ROW_LENGTH, ht.width), g.pixelStorei(w.UNPACK_IMAGE_HEIGHT, ht.height), g.pixelStorei(w.UNPACK_SKIP_PIXELS, Ce), g.pixelStorei(w.UNPACK_SKIP_ROWS, Xe), g.pixelStorei(w.UNPACK_SKIP_IMAGES, $e);
      const jn = x.isDataArrayTexture || x.isData3DTexture, lt = O.isDataArrayTexture || O.isData3DTexture;
      if (x.isDepthTexture) {
        const gt = H.get(x), An = H.get(O), ft = H.get(gt.__renderTarget), wn = H.get(An.__renderTarget);
        g.bindFramebuffer(w.READ_FRAMEBUFFER, ft.__webglFramebuffer), g.bindFramebuffer(w.DRAW_FRAMEBUFFER, wn.__webglFramebuffer);
        for (let ei = 0; ei < Ae; ei++)
          jn && (w.framebufferTextureLayer(w.READ_FRAMEBUFFER, w.COLOR_ATTACHMENT0, H.get(x).__webglTexture, Y, $e + ei), w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER, w.COLOR_ATTACHMENT0, H.get(O).__webglTexture, ge, vt + ei)), w.blitFramebuffer(Ce, Xe, Se, me, we, st, Se, me, w.DEPTH_BUFFER_BIT, w.NEAREST);
        g.bindFramebuffer(w.READ_FRAMEBUFFER, null), g.bindFramebuffer(w.DRAW_FRAMEBUFFER, null);
      } else if (Y !== 0 || x.isRenderTargetTexture || H.has(x)) {
        const gt = H.get(x), An = H.get(O);
        g.bindFramebuffer(w.READ_FRAMEBUFFER, L), g.bindFramebuffer(w.DRAW_FRAMEBUFFER, z);
        for (let ft = 0; ft < Ae; ft++)
          jn ? w.framebufferTextureLayer(w.READ_FRAMEBUFFER, w.COLOR_ATTACHMENT0, gt.__webglTexture, Y, $e + ft) : w.framebufferTexture2D(w.READ_FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_2D, gt.__webglTexture, Y), lt ? w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER, w.COLOR_ATTACHMENT0, An.__webglTexture, ge, vt + ft) : w.framebufferTexture2D(w.DRAW_FRAMEBUFFER, w.COLOR_ATTACHMENT0, w.TEXTURE_2D, An.__webglTexture, ge), Y !== 0 ? w.blitFramebuffer(Ce, Xe, Se, me, we, st, Se, me, w.COLOR_BUFFER_BIT, w.NEAREST) : lt ? w.copyTexSubImage3D(Me, ge, we, st, vt + ft, Ce, Xe, Se, me) : w.copyTexSubImage2D(Me, ge, we, st, Ce, Xe, Se, me);
        g.bindFramebuffer(w.READ_FRAMEBUFFER, null), g.bindFramebuffer(w.DRAW_FRAMEBUFFER, null);
      } else
        lt ? x.isDataTexture || x.isData3DTexture ? w.texSubImage3D(Me, ge, we, st, vt, Se, me, Ae, ct, wt, ht.data) : O.isCompressedArrayTexture ? w.compressedTexSubImage3D(Me, ge, we, st, vt, Se, me, Ae, ct, ht.data) : w.texSubImage3D(Me, ge, we, st, vt, Se, me, Ae, ct, wt, ht) : x.isDataTexture ? w.texSubImage2D(w.TEXTURE_2D, ge, we, st, Se, me, ct, wt, ht.data) : x.isCompressedTexture ? w.compressedTexSubImage2D(w.TEXTURE_2D, ge, we, st, ht.width, ht.height, ct, ht.data) : w.texSubImage2D(w.TEXTURE_2D, ge, we, st, Se, me, ct, wt, ht);
      g.pixelStorei(w.UNPACK_ROW_LENGTH, Pt), g.pixelStorei(w.UNPACK_IMAGE_HEIGHT, et), g.pixelStorei(w.UNPACK_SKIP_PIXELS, Wt), g.pixelStorei(w.UNPACK_SKIP_ROWS, on), g.pixelStorei(w.UNPACK_SKIP_IMAGES, Tn), ge === 0 && O.generateMipmaps && w.generateMipmap(Me), g.unbindTexture();
    }, this.initRenderTarget = function(x) {
      H.get(x).__webglFramebuffer === void 0 && j.setupRenderTarget(x);
    }, this.initTexture = function(x) {
      x.isCubeTexture ? j.setTextureCube(x, 0) : x.isData3DTexture ? j.setTexture3D(x, 0) : x.isDataArrayTexture || x.isCompressedArrayTexture ? j.setTexture2DArray(x, 0) : j.setTexture2D(x, 0), g.unbindTexture();
    }, this.resetState = function() {
      V = 0, I = 0, q = null, g.reset(), _e.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  /**
   * Defines the coordinate system of the renderer.
   *
   * In `WebGLRenderer`, the value is always `WebGLCoordinateSystem`.
   *
   * @type {WebGLCoordinateSystem|WebGPUCoordinateSystem}
   * @default WebGLCoordinateSystem
   * @readonly
   */
  get coordinateSystem() {
    return dn;
  }
  /**
   * Defines the output color space of the renderer.
   *
   * @type {SRGBColorSpace|LinearSRGBColorSpace}
   * @default SRGBColorSpace
   */
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = Qe._getDrawingBufferColorSpace(e), t.unpackColorSpace = Qe._getUnpackColorSpace();
  }
}
const il = { type: "change" }, Ga = { type: "start" }, sc = { type: "end" }, Tr = new Fa(), rl = new Sn(), dg = Math.cos(70 * kl.DEG2RAD), Mt = new k(), Ft = 2 * Math.PI, ot = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
}, Cs = 1e-6;
class hg extends hf {
  /**
   * Constructs a new controls instance.
   *
   * @param {Object3D} object - The object that is managed by the controls.
   * @param {?HTMLElement} domElement - The HTML element used for event listeners.
   */
  constructor(e, t = null) {
    super(e, t), this.state = ot.NONE, this.target = new k(), this.cursor = new k(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = 0.05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: Si.ROTATE, MIDDLE: Si.DOLLY, RIGHT: Si.PAN }, this.touches = { ONE: xi.ROTATE, TWO: xi.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "auto", this._domElementKeyEvents = null, this._lastPosition = new k(), this._lastQuaternion = new Nn(), this._lastTargetPosition = new k(), this._quat = new Nn().setFromUnitVectors(e.up, new k(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new Do(), this._sphericalDelta = new Do(), this._scale = 1, this._panOffset = new k(), this._rotateStart = new De(), this._rotateEnd = new De(), this._rotateDelta = new De(), this._panStart = new De(), this._panEnd = new De(), this._panDelta = new De(), this._dollyStart = new De(), this._dollyEnd = new De(), this._dollyDelta = new De(), this._dollyDirection = new k(), this._mouse = new De(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = mg.bind(this), this._onPointerDown = pg.bind(this), this._onPointerUp = gg.bind(this), this._onContextMenu = bg.bind(this), this._onMouseWheel = xg.bind(this), this._onKeyDown = Mg.bind(this), this._onTouchStart = Sg.bind(this), this._onTouchMove = yg.bind(this), this._onMouseDown = _g.bind(this), this._onMouseMove = vg.bind(this), this._interceptControlDown = Eg.bind(this), this._interceptControlUp = Tg.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
  }
  /**
   * Defines the visual representation of the cursor.
   *
   * @type {('auto'|'grab')}
   * @default 'auto'
   */
  set cursorStyle(e) {
    this._cursorStyle = e, e === "grab" ? this.domElement.style.cursor = "grab" : this.domElement.style.cursor = "auto";
  }
  get cursorStyle() {
    return this._cursorStyle;
  }
  connect(e) {
    super.connect(e), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: !0, capture: !0 }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.state = ot.NONE, this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents();
    const e = this.domElement.getRootNode();
    e.removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), e.removeEventListener("keyup", this._interceptControlUp, { capture: !0 }), this._controlActive = !1, this._pointers.length = 0, this._pointerPositions = {}, this.domElement.style.touchAction = "", this.domElement.style.cursor = "auto";
  }
  dispose() {
    this.disconnect();
  }
  /**
   * Get the current vertical rotation, in radians.
   *
   * @return {number} The current vertical rotation, in radians.
   */
  getPolarAngle() {
    return this._spherical.phi;
  }
  /**
   * Get the current horizontal rotation, in radians.
   *
   * @return {number} The current horizontal rotation, in radians.
   */
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  /**
   * Returns the distance from the camera to the target.
   *
   * @return {number} The distance from the camera to the target.
   */
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  /**
   * Adds key event listeners to the given DOM element.
   * `window` is a recommended argument for using this method.
   *
   * @param {HTMLElement} domElement - The DOM element
   */
  listenToKeyEvents(e) {
    e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
  }
  /**
   * Removes the key event listener previously defined with `listenToKeyEvents()`.
   */
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  /**
   * Save the current state of the controls. This can later be recovered with `reset()`.
   */
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  /**
   * Reset the controls to their state from either the last time the `saveState()`
   * was called, or the initial state.
   */
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(il), this.update(), this.state = ot.NONE;
  }
  /**
   * Programmatically pan the camera.
   *
   * @param {number} deltaX - The horizontal pan amount in pixels.
   * @param {number} deltaY - The vertical pan amount in pixels.
   */
  pan(e, t) {
    this._pan(e, t), this.update();
  }
  /**
   * Programmatically dolly in (zoom in for perspective camera).
   *
   * @param {number} dollyScale - The dolly scale factor.
   */
  dollyIn(e) {
    this._dollyIn(e), this.update();
  }
  /**
   * Programmatically dolly out (zoom out for perspective camera).
   *
   * @param {number} dollyScale - The dolly scale factor.
   */
  dollyOut(e) {
    this._dollyOut(e), this.update();
  }
  /**
   * Programmatically rotate the camera left (around the vertical axis).
   *
   * @param {number} angle - The rotation angle in radians.
   */
  rotateLeft(e) {
    this._rotateLeft(e), this.update();
  }
  /**
   * Programmatically rotate the camera up (around the horizontal axis).
   *
   * @param {number} angle - The rotation angle in radians.
   */
  rotateUp(e) {
    this._rotateUp(e), this.update();
  }
  update(e = null) {
    const t = this.object.position;
    Mt.copy(t).sub(this.target), Mt.applyQuaternion(this._quat), this._spherical.setFromVector3(Mt), this.autoRotate && this.state === ot.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let n = this.minAzimuthAngle, r = this.maxAzimuthAngle;
    isFinite(n) && isFinite(r) && (n < -Math.PI ? n += Ft : n > Math.PI && (n -= Ft), r < -Math.PI ? r += Ft : r > Math.PI && (r -= Ft), n <= r ? this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + r) / 2 ? Math.max(n, this._spherical.theta) : Math.min(r, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let s = !1;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera)
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const a = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), s = a != this._spherical.radius;
    }
    if (Mt.setFromSpherical(this._spherical), Mt.applyQuaternion(this._quatInverse), t.copy(this.target).add(Mt), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let a = null;
      if (this.object.isPerspectiveCamera) {
        const o = Mt.length();
        a = this._clampDistance(o * this._scale);
        const l = o - a;
        this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), s = !!l;
      } else if (this.object.isOrthographicCamera) {
        const o = new k(this._mouse.x, this._mouse.y, 0);
        o.unproject(this.object);
        const l = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), s = l !== this.object.zoom;
        const c = new k(this._mouse.x, this._mouse.y, 0);
        c.unproject(this.object), this.object.position.sub(c).add(o), this.object.updateMatrixWorld(), a = Mt.length();
      } else
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
      a !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position) : (Tr.origin.copy(this.object.position), Tr.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Tr.direction)) < dg ? this.object.lookAt(this.target) : (rl.setFromNormalAndCoplanarPoint(this.object.up, this.target), Tr.intersectPlane(rl, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const a = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), a !== this.object.zoom && (this.object.updateProjectionMatrix(), s = !0);
    }
    return this._scale = 1, this._performCursorZoom = !1, s || this._lastPosition.distanceToSquared(this.object.position) > Cs || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Cs || this._lastTargetPosition.distanceToSquared(this.target) > Cs ? (this.dispatchEvent(il), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
  }
  _getAutoRotationAngle(e) {
    return e !== null ? Ft / 60 * this.autoRotateSpeed * e : Ft / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(e) {
    const t = Math.abs(e * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(e) {
    this._sphericalDelta.theta -= e;
  }
  _rotateUp(e) {
    this._sphericalDelta.phi -= e;
  }
  _panLeft(e, t) {
    Mt.setFromMatrixColumn(t, 0), Mt.multiplyScalar(-e), this._panOffset.add(Mt);
  }
  _panUp(e, t) {
    this.screenSpacePanning === !0 ? Mt.setFromMatrixColumn(t, 1) : (Mt.setFromMatrixColumn(t, 0), Mt.crossVectors(this.object.up, Mt)), Mt.multiplyScalar(e), this._panOffset.add(Mt);
  }
  // deltaX and deltaY are in pixels; right and down are positive
  _pan(e, t) {
    const n = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const r = this.object.position;
      Mt.copy(r).sub(this.target);
      let s = Mt.length();
      s *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * s / n.clientHeight, this.object.matrix), this._panUp(2 * t * s / n.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
  }
  _dollyOut(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _dollyIn(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _updateZoomParameters(e, t) {
    if (!this.zoomToCursor)
      return;
    this._performCursorZoom = !0;
    const n = this.domElement.getBoundingClientRect(), r = e - n.left, s = t - n.top, a = n.width, o = n.height;
    this._mouse.x = r / a * 2 - 1, this._mouse.y = -(s / o) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(e) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, e));
  }
  //
  // event callbacks - update the object state
  //
  _handleMouseDownRotate(e) {
    this._rotateStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownDolly(e) {
    this._updateZoomParameters(e.clientX, e.clientX), this._dollyStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownPan(e) {
    this._panStart.set(e.clientX, e.clientY);
  }
  _handleMouseMoveRotate(e) {
    this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Ft * this._rotateDelta.x / t.clientHeight), this._rotateUp(Ft * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(e) {
    this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(e) {
    this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(e) {
    this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
  }
  _handleKeyDown(e) {
    let t = !1;
    switch (e.code) {
      case this.keys.UP:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(Ft * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = !0;
        break;
      case this.keys.BOTTOM:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(-Ft * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = !0;
        break;
      case this.keys.LEFT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(Ft * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = !0;
        break;
      case this.keys.RIGHT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(-Ft * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = !0;
        break;
    }
    t && (e.preventDefault(), this.update());
  }
  _handleTouchStartRotate(e) {
    if (this._pointers.length === 1)
      this._rotateStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._rotateStart.set(n, r);
    }
  }
  _handleTouchStartPan(e) {
    if (this._pointers.length === 1)
      this._panStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._panStart.set(n, r);
    }
  }
  _handleTouchStartDolly(e) {
    const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, s = Math.sqrt(n * n + r * r);
    this._dollyStart.set(0, s);
  }
  _handleTouchStartDollyPan(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
  }
  _handleTouchStartDollyRotate(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
  }
  _handleTouchMoveRotate(e) {
    if (this._pointers.length == 1)
      this._rotateEnd.set(e.pageX, e.pageY);
    else {
      const n = this._getSecondPointerPosition(e), r = 0.5 * (e.pageX + n.x), s = 0.5 * (e.pageY + n.y);
      this._rotateEnd.set(r, s);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Ft * this._rotateDelta.x / t.clientHeight), this._rotateUp(Ft * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(e) {
    if (this._pointers.length === 1)
      this._panEnd.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._panEnd.set(n, r);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(e) {
    const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, s = Math.sqrt(n * n + r * r);
    this._dollyEnd.set(0, s), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const a = (e.pageX + t.x) * 0.5, o = (e.pageY + t.y) * 0.5;
    this._updateZoomParameters(a, o);
  }
  _handleTouchMoveDollyPan(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
  }
  _handleTouchMoveDollyRotate(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
  }
  // pointers
  _addPointer(e) {
    this._pointers.push(e.pointerId);
  }
  _removePointer(e) {
    delete this._pointerPositions[e.pointerId];
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) {
        this._pointers.splice(t, 1);
        return;
      }
  }
  _isTrackingPointer(e) {
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) return !0;
    return !1;
  }
  _trackPointer(e) {
    let t = this._pointerPositions[e.pointerId];
    t === void 0 && (t = new De(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
  }
  _getSecondPointerPosition(e) {
    const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  //
  _customWheelEvent(e) {
    const t = e.deltaMode, n = {
      clientX: e.clientX,
      clientY: e.clientY,
      deltaY: e.deltaY
    };
    switch (t) {
      case 1:
        n.deltaY *= 16;
        break;
      case 2:
        n.deltaY *= 100;
        break;
    }
    return e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
  }
}
function pg(i) {
  this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(i.pointerId), this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(i) && (this._addPointer(i), i.pointerType === "touch" ? this._onTouchStart(i) : this._onMouseDown(i), this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function mg(i) {
  this.enabled !== !1 && (i.pointerType === "touch" ? this._onTouchMove(i) : this._onMouseMove(i));
}
function gg(i) {
  switch (this._removePointer(i), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(i.pointerId), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(sc), this.state = ot.NONE, this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab");
      break;
    case 1:
      const e = this._pointers[0], t = this._pointerPositions[e];
      this._onTouchStart({ pointerId: e, pageX: t.x, pageY: t.y });
      break;
  }
}
function _g(i) {
  let e;
  switch (i.button) {
    case 0:
      e = this.mouseButtons.LEFT;
      break;
    case 1:
      e = this.mouseButtons.MIDDLE;
      break;
    case 2:
      e = this.mouseButtons.RIGHT;
      break;
    default:
      e = -1;
  }
  switch (e) {
    case Si.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseDownDolly(i), this.state = ot.DOLLY;
      break;
    case Si.ROTATE:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = ot.PAN;
      } else {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = ot.ROTATE;
      }
      break;
    case Si.PAN:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = ot.ROTATE;
      } else {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = ot.PAN;
      }
      break;
    default:
      this.state = ot.NONE;
  }
  this.state !== ot.NONE && this.dispatchEvent(Ga);
}
function vg(i) {
  switch (this.state) {
    case ot.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(i);
      break;
    case ot.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(i);
      break;
    case ot.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(i);
      break;
  }
}
function xg(i) {
  this.enabled === !1 || this.enableZoom === !1 || this.state !== ot.NONE || (i.preventDefault(), this.dispatchEvent(Ga), this._handleMouseWheel(this._customWheelEvent(i)), this.dispatchEvent(sc));
}
function Mg(i) {
  this.enabled !== !1 && this._handleKeyDown(i);
}
function Sg(i) {
  switch (this._trackPointer(i), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case xi.ROTATE:
          if (this.enableRotate === !1) return;
          this._handleTouchStartRotate(i), this.state = ot.TOUCH_ROTATE;
          break;
        case xi.PAN:
          if (this.enablePan === !1) return;
          this._handleTouchStartPan(i), this.state = ot.TOUCH_PAN;
          break;
        default:
          this.state = ot.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case xi.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          this._handleTouchStartDollyPan(i), this.state = ot.TOUCH_DOLLY_PAN;
          break;
        case xi.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          this._handleTouchStartDollyRotate(i), this.state = ot.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = ot.NONE;
      }
      break;
    default:
      this.state = ot.NONE;
  }
  this.state !== ot.NONE && this.dispatchEvent(Ga);
}
function yg(i) {
  switch (this._trackPointer(i), this.state) {
    case ot.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      this._handleTouchMoveRotate(i), this.update();
      break;
    case ot.TOUCH_PAN:
      if (this.enablePan === !1) return;
      this._handleTouchMovePan(i), this.update();
      break;
    case ot.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      this._handleTouchMoveDollyPan(i), this.update();
      break;
    case ot.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      this._handleTouchMoveDollyRotate(i), this.update();
      break;
    default:
      this.state = ot.NONE;
  }
}
function bg(i) {
  this.enabled !== !1 && i.preventDefault();
}
function Eg(i) {
  i.key === "Control" && (this._controlActive = !0, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function Tg(i) {
  i.key === "Control" && (this._controlActive = !1, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function Ar(i) {
  const [e, t, n] = i.slice(0, 3).map((f) => Math.max(0, Math.min(1, f))), r = [e, t, n].map((f) => Math.round(f * 255)), s = Math.max(e, t, n), a = Math.min(e, t, n), o = s - a, l = (s + a) / 2, c = o === 0 ? 0 : 60 * (s === e ? ((t - n) / o + 6) % 6 : s === t ? (n - e) / o + 2 : (e - t) / o + 4), u = o === 0 ? 0 : o / (1 - Math.abs(2 * l - 1)), d = Math.round(i[3] * 1e3) / 1e3;
  return {
    hex: "#" + r.map((f) => f.toString(16).padStart(2, "0")).join(""),
    rgb: r,
    hsl: [Math.round(c), Math.round(u * 100), Math.round(l * 100)],
    alpha: d,
    css: `rgba(${r.join(", ")}, ${d})`
  };
}
function Ag(i, e, t, n) {
  const r = [...e];
  r[3] *= t;
  const s = r[3] + i[3] * (1 - r[3]);
  return [
    ...[0, 1, 2].map((a) => {
      const o = n === "multiply" ? i[a] * r[a] : n === "screen" ? 1 - (1 - i[a]) * (1 - r[a]) : n === "overlay" ? i[a] < 0.5 ? 2 * i[a] * r[a] : 1 - 2 * (1 - i[a]) * (1 - r[a]) : r[a];
      return s ? (r[3] * (1 - i[3]) * r[a] + r[3] * i[3] * o + (1 - r[3]) * i[3] * i[a]) / s : 0;
    }),
    s
  ];
}
const Ma = (i, e) => (i / e % 1 + 1) % 1;
function sl(i, e) {
  if (i.length < 2 || e < i[0].t || e > i.at(-1).t)
    return null;
  let t = 0, n = i.length - 1;
  for (; n - t > 1; ) {
    const o = t + n >> 1;
    i[o].t <= e ? t = o : n = o;
  }
  const r = i[t], s = i[n];
  if (!r.active || !s.active) return null;
  const a = (e - r.t) / Math.max(1e-6, s.t - r.t);
  return {
    t: e,
    x: r.x + (s.x - r.x) * a,
    y: r.y + (s.y - r.y) * a,
    pressure: r.pressure + (s.pressure - r.pressure) * a,
    active: !0
  };
}
const al = (i) => {
  const e = Math.max(0, Math.min(1, i));
  return e * e * (3 - 2 * e);
};
function wg(i, e, t) {
  const n = [], r = i.interaction.decay / 24;
  for (let s = 0; s < 24; s++) {
    const a = s * r, o = Ma(e - a, t), l = Ma(e - a - r, t), c = sl(i.gesture, l), u = sl(i.gesture, o);
    if (!c || !u || l > o) continue;
    const d = al(o / 0.08) * al((1 - o) / 0.08) * Math.exp(-a / i.interaction.decay * 3);
    n.push({
      x: u.x,
      y: u.y,
      dx: u.x - c.x,
      dy: u.y - c.y,
      pressure: u.pressure * d,
      time: e - a
    });
  }
  return n;
}
const Sa = "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}", ac = (
  /* glsl */
  `
precision highp float;
uniform sampler2D previous, glyphs, field;
uniform float fieldPass, pickMode, omitLabels, pixelWidth;
uniform vec2 pickUV, patternSettings;
const float TILES=${Vn.indexOf("tiles")}.;
const float DITHER=${Vn.indexOf("dither")}.;
const float ORGANIC=${Vn.indexOf("organic-lines")}.;
const float STRAIGHT=${Vn.indexOf("straight-lines")}.;
const float HATCHING=${Vn.indexOf("hatching")}.;
uniform vec4 tileSettings;
uniform float aspect, phase, seed, opacity, kind, blendMode, surfaceKind;
uniform vec2 startPoint,endPoint,center,radius;
uniform int pointCount,stopCount,trailCount;
uniform vec4 pointGeometry[16],pointShape[16],pointColors[16],stopColors[8],trails[32];
uniform float stopPositions[8],trailWeights[32];
uniform vec4 motionA,motionB,textureA,textureB,textureC;
uniform vec3 brush;
const float TAU=6.28318530718;
mat2 rotation(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5453);}
vec2 metric(vec2 p){return p*vec2(aspect,1.);}
vec2 unmetric(vec2 p){return p/vec2(aspect,1.);}
vec2 deform(vec2 uv){
 vec2 q=metric(uv-center);float t=phase*TAU*motionB.z;
 // Oscillation closes every cycle even at fractional artistic strength.
 q=rotation(motionA.x*TAU*sin(t))*q;
 q+=motionA.y*.16*vec2(cos(t+q.y*motionB.y),sin(t+q.x*motionB.y));
 q+=motionA.z*.1*vec2(sin(q.y*motionB.y*3.+t),cos(q.x*motionB.y*3.-t));
 float r=length(q);q+=normalize(q+vec2(.00001))*motionA.w*.055*sin(r*motionB.y*12.-t);
 float vortex=motionB.x*1.8*exp(-r*r*1.4)*sin(t+r*motionB.y*2.);q=rotation(vortex)*q;
 // Periodic, multi-scale curl-like flow. No accumulated simulation state.
 for(int j=0;j<3;j++){
   float f=1.4+float(j)*.7;
   q+=motionB.w*.23*vec2(sin(q.y*motionB.y*f+sin(t)+float(j)*2.),cos(q.x*motionB.y*f+cos(t)-float(j)));
 }
 vec2 result=center+unmetric(q);
 for(int i=0;i<32;i++){if(i>=trailCount)break;vec2 dist=metric(uv-trails[i].xy);float influence=exp(-dot(dist,dist)/max(.0001,brush.x*brush.x)*3.);result-=trails[i].zw*influence*trailWeights[i]*brush.y*2.;}
 return result;
}
vec4 premul(vec4 c){return vec4(c.rgb*c.a,c.a);}
vec4 straight(vec4 c){return vec4(c.rgb/max(c.a,.000001),c.a);}
float meshWeight(int i, vec2 uv){
 vec4 geometry=pointGeometry[i], shape=pointShape[i];
 vec2 delta=metric(uv-geometry.xy);
 // Project onto the two local axes. Positive angles turn clockwise in top-left UVs.
 vec2 axes=vec2(dot(delta,shape.yz),dot(delta,vec2(-shape.z,shape.y)));
 // Retain the original isotropic evaluation for saved circular points.
 float distanceToPoint=geometry.z==shape.x
   ? length(delta)/geometry.z : length(axes/vec2(geometry.z,shape.x));
 float kernel=exp(-min(40.,pow(distanceToPoint,geometry.w)*2.))+0.000001;
 return kernel*shape.w;
}
vec4 gradient(vec2 uv){
 if(kind>1.5){
  vec4 c=vec4(0.);float sum=0.;
  for(int i=0;i<16;i++){
   if(i>=pointCount)break;
   float weight=meshWeight(i,uv);
   c+=premul(pointColors[i])*weight;
   sum+=weight;
  }
  return sum>0.?straight(c/sum):vec4(0.);
 }
 float t;
 if(kind>.5)t=length((uv-center)/radius);
 else {vec2 axis=metric(endPoint-startPoint);t=dot(metric(uv-startPoint),axis)/max(dot(axis,axis),.000001);}
 vec4 c=premul(stopColors[0]);
 for(int i=1;i<8;i++){if(i>=stopCount)break;float f=clamp((t-stopPositions[i-1])/max(.000001,stopPositions[i]-stopPositions[i-1]),0.,1.);c=mix(c,premul(stopColors[i]),f);}
 return straight(c);
}
vec4 colorAtSource(vec2 uv,vec2 source){
 vec4 c=gradient(source);
 c.rgb+=textureA.z*c.rgb*(1.-c.rgb)*2.;
 float edge=pow(length(metric(uv-.5))/max(.5,aspect*.5),2.);c.rgb*=1.-clamp(edge*textureA.w*.5,0.,.8);
 vec2 texel=floor(metric(uv)*700.);float noise=hash(texel)-.5;c.rgb+=noise*textureA.x+noise*textureA.y/255.;
 return vec4(clamp(c.rgb,0.,1.),c.a);
}
vec4 fieldColor(vec2 uv){return colorAtSource(uv,deform(uv));}
vec4 fieldAt(vec2 m){return texture2D(field,vec2(m.x/aspect,1.-m.y));}
float brightness(vec4 c){return max(max(c.r,c.g),c.b)*c.a;}
// A bounded, stateless quadtree. All fragments in a cell take the same path.
vec3 cellAt(vec2 uv){
 vec2 p=metric(uv);float size=tileSettings.y/700.;vec2 origin=floor(p/size)*size;
 for(int level=0;level<6;level++){
  if(size*.5<tileSettings.x/700.-.000001)break;
  vec4 c=fieldAt(origin+size*.5);
  vec4 a=fieldAt(origin+size*vec2(.15,.15)), b=fieldAt(origin+size*vec2(.85,.15));
  vec4 d=fieldAt(origin+size*vec2(.15,.85)), e=fieldAt(origin+size*vec2(.85,.85));
  float variation=max(max(length(a.rgb-c.rgb),length(b.rgb-c.rgb)),max(length(d.rgb-c.rgb),length(e.rgb-c.rgb)));
  float lo=min(min(brightness(a),brightness(b)),min(brightness(d),brightness(e)));
  float hi=max(max(brightness(a),brightness(b)),max(brightness(d),brightness(e)));
  if(variation<((1.-tileSettings.z)*.4+.01) && !(lo<tileSettings.w&&hi>=tileSettings.w))break;
  size*=.5;origin+=step(origin+size,p)*size;
 }
 return vec3(origin,size);
}
vec4 tileColor(vec2 uv,vec3 cell){
 vec2 local=(metric(uv)-cell.xy)/cell.z;
 vec4 c=fieldAt(cell.xy+cell.z*.5);
 float halfGap=textureC.y/1400.;vec2 edge=min(local,1.-local)*cell.z;
 if(brightness(c)<=tileSettings.w || min(edge.x,edge.y)<halfGap)return vec4(0.);
 if(textureC.z>.5 && omitLabels<.5 && pickMode<.5 && cell.z*700.>=14.){
  float lum=dot(c.rgb,vec3(.2126,.7152,.0722));float number=floor(clamp(lum,0.,.999)*100.);
  vec2 g=(local-vec2(.23,.34))/vec2(.54,.32);
  float inside=step(0.,g.x)*step(0.,g.y)*step(g.x,1.)*step(g.y,1.);
  float digit=g.x<.5?floor(number/10.):mod(number,10.);
  vec2 letter=vec2(fract(clamp(g.x,0.,.999)*2.),clamp(g.y,0.,1.));
  float ink=texture2D(glyphs,vec2((digit+letter.x)/10.,1.-letter.y)).r*inside;
  c.rgb=mix(c.rgb,lum>.45?vec3(.035):vec3(.95),ink*.7);
 }
 return c;
}
bool usesDots(){return surfaceKind==1. && textureB.x>.5;}
vec3 gridCell(vec2 uv){
 float pitch=textureB.z/700.;
 return vec3((floor(metric(uv)/pitch)+.5)*pitch,pitch);
}
const vec3 luma=vec3(.2126,.7152,.0722);
float dotRadius(float pitch, vec4 color){
 float tone=dot(color.rgb,luma);
 return .5*pitch*textureB.y*mix(1.,mix(.3,1.,tone),textureB.w);
}
vec2 cellCenterUV(vec3 cell){return clamp(unmetric(cell.xy),0.,1.);}
vec4 dotColor(vec2 uv){
 vec3 cell=gridCell(uv);
 vec4 color=fieldColor(cellCenterUV(cell));
 float radius=dotRadius(cell.z,color);
 float inside=radius-length(metric(uv)-cell.xy);
 if(inside<=0.)return vec4(0.);
 color.rgb=mix(vec3(dot(color.rgb,luma)),color.rgb,textureC.x);
 // AA lives inside the radius. Picking always reports the fill of a hit dot.
 if(pickMode<.5)color.a*=smoothstep(0.,min(pixelWidth,radius),inside);
 return color;
}
// The 8x8 Bayer ranks decide which entire pixels carry ink.
float bayerPair(vec2 bits){return 2.*mod(bits.x+bits.y,2.)+bits.y;}
float ditherThreshold(vec2 cell){
 vec2 pair=mod(cell,2.);
 vec2 quad=mod(floor(cell*.5),2.);
 vec2 octant=mod(floor(cell*.25),2.);
 return (16.*bayerPair(pair)+4.*bayerPair(quad)+bayerPair(octant)+.5)/64.;
}
vec4 ditherInk(vec4 color,float threshold){
 float density=clamp(patternSettings.x+.86*(dot(color.rgb,luma)-.5),0.,1.);
 color.a*=step(threshold,density);
 return color;
}
// Integrate a repeating stroke across a screen pixel to keep tightly packed
// lines stable at pinches and at thumbnail resolution.
float strokeIntegral(float x,float width){
 return floor(x)*width+min(fract(x),width);
}
float lineInk(float phaseAtPoint,float width){
 float footprint=max(fwidth(phaseAtPoint),.0001);
 float x=phaseAtPoint+width*.5;
 if(pickMode>.5)return 1.-step(width,fract(x));
 return clamp((strokeIntegral(x+.5*footprint,width)-strokeIntegral(x-.5*footprint,width))/footprint,0.,1.);
}
float organicInk(vec2 p,float pitch,vec4 color){
 // Bend one continuous family of curves across the field. The folds change
 // their spacing without cutting out fixed strips of the artwork.
 float offset=mod(seed,31.)*.23;
 p.x+=.075*sin(13.*p.y+offset)+.025*cos(22.*p.y-offset);
 float spine=.11*sin(9.*p.x+offset)+.046*sin(21.*p.x-offset);
 float across=p.y-spine;
 float fold=TAU*across/.41+.9*sin(15.*p.x+offset);
 float strand=(across+.047*sin(fold)+.012*sin(2.*fold-9.*p.x))/pitch;

 // Use the tile cutoff and strongest color channel so deep blues and reds
 // can carry a full set of lines. Taper interleaved strands independently:
 // near black only every fourth line survives, then every second, then all.
 float tone=sqrt(max(0.,brightness(color)-tileSettings.w)/(1.-tileSettings.w));
 float width=min(.92,pow(patternSettings.x,.72)*mix(.74,1.06,tone));
 float base=lineInk(strand*.25,width*.25*smoothstep(0.,.18,tone));
 float middle=lineInk((strand-2.)*.25,width*.25*smoothstep(.10,.36,tone));
 float odd=lineInk((strand-1.)*.5,width*.5*smoothstep(.26,.60,tone));
 return clamp(base+middle+odd,0.,1.);
}
bool usesLines(){return surfaceKind==ORGANIC || surfaceKind==STRAIGHT || surfaceKind==HATCHING;}
vec4 lineColor(vec2 position,vec4 color){
 float pitch=textureB.z/700.;
 vec2 p=rotation(patternSettings.y)*position;
 float dark=1.-dot(color.rgb,luma);
 float width=patternSettings.x*mix(.32,.94,dark);
 float ink;
 if(surfaceKind==ORGANIC)ink=organicInk(p,pitch,color);
 else {
   ink=lineInk(p.y/pitch,width);
   if(surfaceKind==HATCHING){
     float crossWidth=width*smoothstep(.12,.82,dark);
     float crossInk=lineInk(dot(p,vec2(.92,.392))/pitch,crossWidth);
     ink+=crossInk*(1.-ink);
   }
 }
 color.a*=ink;
 return color;
}
vec4 styled(vec2 uv){
 if(surfaceKind==DITHER){
   vec3 cell=gridCell(uv);
   return ditherInk(fieldColor(cellCenterUV(cell)),ditherThreshold(floor(metric(uv)/cell.z)));
 }
 if(usesLines()){
   vec2 source=deform(uv);
   vec2 position=surfaceKind==ORGANIC ? source : uv;
   return lineColor(metric(position-.5),colorAtSource(uv,source));
 }
 if(surfaceKind==TILES)return tileColor(uv,cellAt(uv));
 if(usesDots())return dotColor(uv);
 vec4 c=fieldColor(uv);
 if(surfaceKind>.5){
  float lum=dot(c.rgb,vec3(.2126,.7152,.0722));vec2 cell=fract(metric(uv)*700./textureB.z)-.5;float dotSize=mix(.46,.14,lum*textureB.w);float mask=1.-smoothstep(dotSize-.055,dotSize+.055,length(cell));vec3 ink=mix(vec3(lum*.22),c.rgb*.35,textureC.x);c.rgb=mix(c.rgb,ink,mask*textureB.w);
 }
 return c;
}
// Store each scalar in one RGBA8 texel, including out-of-canvas source coordinates.
vec4 packFloat(float value){
 uint bits=floatBitsToUint(value);
 return vec4(uvec4(bits,bits>>8u,bits>>16u,bits>>24u)&uvec4(255u))/255.;
}
// A tile reads a linearly filtered RGBA8 texture. Reconstruct its four source texels
// for inspection so narrow fields and sharp motion agree with the displayed cell.
vec4 inspectTileSource(int column,vec2 sampleUV){
 vec2 size=vec2(textureSize(field,0));
 vec2 texel=sampleUV*size-.5, fraction=fract(texel);
 vec4 result=vec4(0.);
 for(int y=0;y<2;y++){
  for(int x=0;x<2;x++){
   vec2 offset=vec2(float(x),float(y));
   vec2 factors=mix(1.-fraction,fraction,offset);
   float fractionOfColor=factors.x*factors.y;
   vec2 centerUV=(clamp(floor(texel)+offset,vec2(0.),size-1.)+.5)/size;
   vec2 source=deform(centerUV);
   if(column==5 || column==6)result.x+=fractionOfColor*(column==5?source.x:source.y);
   else if(column==7){
    vec4 base=floor(clamp(gradient(source),0.,1.)*255.+.5)/255.;
    result+=fractionOfColor*base;
   }else{
    float visibleSum=0., pointWeight=0.;
    for(int i=0;i<16;i++){
     if(i>=pointCount)break;
     float weight=meshWeight(i,source)*pointColors[i].a;
     visibleSum+=weight;
     if(i==column-8)pointWeight=weight;
    }
    if(visibleSum>0.)result.x+=fractionOfColor*pointWeight/visibleSum;
   }
  }
 }
 return column==7?result:packFloat(result.x);
}
vec4 inspectLayer(vec2 uv){
 int column=int(gl_FragCoord.x);
 if(column==0)return styled(uv);
 bool readingBounds=column<=4;
 if(!readingBounds && (kind<1.5 || column>=8+pointCount))return vec4(0.);
 vec2 source=uv;
 if(surfaceKind==TILES || surfaceKind==DITHER || usesDots()){
  vec2 origin,extent;
  if(surfaceKind==TILES){
   vec3 cell=cellAt(uv);
   source=clamp(unmetric(cell.xy+cell.z*.5),0.,1.);
   origin=unmetric(cell.xy);
   extent=unmetric(vec2(cell.z));
  }else{
   vec3 cell=gridCell(uv);
   source=cellCenterUV(cell);
   float radius=surfaceKind==DITHER ? .5*cell.z : dotRadius(cell.z,fieldColor(source));
   origin=unmetric(cell.xy-radius);
   extent=unmetric(vec2(2.*radius));
  }
  if(column==1)return packFloat(origin.x);
  if(column==2)return packFloat(origin.y);
  if(column==3)return packFloat(extent.x);
  if(column==4)return packFloat(extent.y);
  if(surfaceKind==TILES)return inspectTileSource(column,source);
 }else if(readingBounds)return vec4(0.);
 source=deform(source);
 if(column==5)return packFloat(source.x);
 if(column==6)return packFloat(source.y);
 if(column==7)return gradient(source);
 int index=column-8;
 return packFloat(meshWeight(index,source)*pointColors[index].a);
}
vec3 blend(vec3 b,vec3 s){if(blendMode<.5)return s;if(blendMode<1.5)return b*s;if(blendMode<2.5)return 1.-(1.-b)*(1.-s);return mix(2.*b*s,1.-2.*(1.-b)*(1.-s),step(vec3(.5),b));}
vec4 compositeLayer(vec4 b,vec4 s){
 s.a*=opacity;float a=s.a+b.a*(1.-s.a);
 vec3 rgb=(s.a*(1.-b.a)*s.rgb+s.a*b.a*blend(b.rgb,s.rgb)+(1.-s.a)*b.a*b.rgb)/max(a,.000001);
 return vec4(rgb,a);
}`
), Rg = (
  /* glsl */
  `${ac}
varying vec2 vUv;
void main(){
 vec2 uv=pickMode>.5?pickUV:vec2(vUv.x,1.-vUv.y);
 if(fieldPass>.5){gl_FragColor=fieldColor(uv);return;}
 if(pickMode>.5){gl_FragColor=inspectLayer(uv);return;}
 gl_FragColor=compositeLayer(texture2D(previous,vUv),styled(uv));
}
`
);
function Cg(i, e = !1) {
  const t = i[0].index !== null, n = new Set(Object.keys(i[0].attributes)), r = new Set(Object.keys(i[0].morphAttributes)), s = {}, a = {}, o = i[0].morphTargetsRelative, l = new At();
  let c = 0;
  for (let u = 0; u < i.length; ++u) {
    const d = i[u];
    let f = 0;
    if (t !== (d.index !== null))
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const p in d.attributes) {
      if (!n.has(p))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + '. All geometries must have compatible attributes; make sure "' + p + '" attribute exists among all geometries, or in none of them.'), null;
      s[p] === void 0 && (s[p] = []), s[p].push(d.attributes[p]), f++;
    }
    if (f !== n.size)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of attributes."), null;
    if (o !== d.morphTargetsRelative)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const p in d.morphAttributes) {
      if (!r.has(p))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ".  .morphAttributes must be consistent throughout all geometries."), null;
      a[p] === void 0 && (a[p] = []), a[p].push(d.morphAttributes[p]);
    }
    if (e) {
      let p;
      if (t)
        p = d.index.count;
      else if (d.attributes.position !== void 0)
        p = d.attributes.position.count;
      else
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(c, p, u), c += p;
    }
  }
  if (t) {
    let u = 0;
    const d = [];
    for (let f = 0; f < i.length; ++f) {
      const p = i[f].index;
      for (let v = 0; v < p.count; ++v)
        d.push(p.getX(v) + u);
      u += i[f].attributes.position.count;
    }
    l.setIndex(d);
  }
  for (const u in s) {
    const d = ol(s[u]);
    if (!d)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " attribute."), null;
    l.setAttribute(u, d);
  }
  for (const u in a) {
    const d = a[u][0].length;
    if (d !== 0) {
      l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[u] = [];
      for (let f = 0; f < d; ++f) {
        const p = [];
        for (let S = 0; S < a[u].length; ++S)
          p.push(a[u][S][f]);
        const v = ol(p);
        if (!v)
          return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " morphAttribute."), null;
        l.morphAttributes[u].push(v);
      }
    }
  }
  return l;
}
function ol(i) {
  let e, t, n, r = -1, s = 0;
  for (let c = 0; c < i.length; ++c) {
    const u = i[c];
    if (e === void 0 && (e = u.array.constructor), e !== u.array.constructor)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (t === void 0 && (t = u.itemSize), t !== u.itemSize)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (n === void 0 && (n = u.normalized), n !== u.normalized)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (r === -1 && (r = u.gpuType), r !== u.gpuType)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    s += u.count * t;
  }
  const a = new e(s), o = new It(a, t, n);
  let l = 0;
  for (let c = 0; c < i.length; ++c) {
    const u = i[c];
    if (u.isInterleavedBufferAttribute) {
      const d = l / t;
      for (let f = 0, p = u.count; f < p; f++)
        for (let v = 0; v < t; v++) {
          const S = u.getComponent(f, v);
          o.setComponent(f + d, v, S);
        }
    } else
      a.set(u.array, l);
    l += u.count * t;
  }
  return r !== void 0 && (o.gpuType = r), o;
}
const oc = 2 * Math.PI, Yn = 80;
function fn(i, e) {
  const t = new Float32Array(i.getAttribute("position").count).fill(e);
  return i.setAttribute("wrapMode", new pt(t, 1)), i;
}
function ll(i, e) {
  const t = i.getAttribute("normal"), n = new Float32Array(t.count);
  for (let r = 0; r < t.count; r++)
    n[r] = Math.abs(t.getY(r)) < 0.9999 ? e : 0;
  return i.setAttribute("wrapMode", new pt(n, 1)), i;
}
function wr(i, e, t, n, r) {
  const s = [], a = [], o = Array.from({ length: i }, (v, S) => {
    const m = r + S * oc / i;
    return [Math.sin(m), Math.cos(m)];
  }), l = (v, S) => o.map(([m, h]) => new k(m * v, S, h * v)), c = l(e, -n / 2), u = l(t, n / 2), d = (v, S, m) => {
    s.push(v.x, v.y, v.z), a.push(S, m);
  };
  for (let v = 0; v < i; v++) {
    const S = (v + 1) % i;
    d(c[v], 0, 0), d(c[S], 1, 0), d(u[S], t === 0 ? 0.5 : 1, 1), t > 0 && (d(c[v], 0, 0), d(u[S], 1, 1), d(u[v], 0, 1));
  }
  function f(v, S) {
    const m = v.map((_) => _.x), h = v.map((_) => _.z), E = Math.min(...m), U = Math.max(...h), M = Math.max(...m) - E, y = U - Math.min(...h), b = new k(0, v[0].y, 0), R = (_) => {
      const T = (U - _.z) / y;
      d(_, (_.x - E) / M, S ? T : 1 - T);
    };
    for (let _ = 0; _ < i; _++) {
      const T = (_ + 1) % i;
      R(b), R(v[S ? _ : T]), R(v[S ? T : _]);
    }
  }
  f(c, !1), t > 0 && f(u, !0);
  const p = new At();
  return p.setAttribute("position", new pt(s, 3)), p.setAttribute("uv", new pt(a, 2)), p.computeVertexNormals(), fn(p, 0);
}
function Pg() {
  const n = new Ri(1.03, 1.03, 0.44, Yn, 1, !0), r = new Ri(0.53, 0.53, 0.44, Yn, 1, !0), s = r.getIndex();
  for (let d = 0; d < s.count; d += 3) {
    const f = s.getX(d + 1);
    s.setX(d + 1, s.getX(d + 2)), s.setX(d + 2, f);
  }
  const a = r.getAttribute("normal");
  for (let d = 0; d < a.count; d++)
    a.setXYZ(d, -a.getX(d), 0, -a.getZ(d));
  const o = new Gr(0.53, 1.03, Yn).rotateX(-Math.PI / 2).translate(0, 0.44 / 2, 0), l = new Gr(0.53, 1.03, Yn).rotateX(Math.PI / 2).translate(0, -0.44 / 2, 0), c = [fn(n, 1), fn(r, 1), fn(o, 0), fn(l, 0)], u = Cg(c);
  return c.forEach((d) => d.dispose()), u;
}
function Lg(i) {
  switch (i) {
    case "cube":
      return fn(new Qn(1.55, 1.55, 1.55), 0);
    case "cuboid":
      return fn(new Qn(1.96, 0.98, 1.3), 0);
    case "pyramid":
      return wr(4, 1.19, 0, 1.78, Math.PI / 4);
    case "cone":
      return ll(new Ba(0.95, 1.9, Yn), 4);
    case "cylinder":
      return ll(new Ri(0.77, 0.77, 1.78, Yn), 1);
    case "sphere":
      return fn(new Hr(1, 64, 40), 3);
    case "frustum":
      return wr(4, 1.2, 0.67, 1.32, Math.PI / 4);
    case "pentagonal-prism":
      return wr(5, 0.89, 0.89, 1.67, Math.PI / 5).rotateY(0.4).rotateX(0.26);
    case "triangular-prism":
      return wr(3, 0.97, 0.97, 1.73, Math.PI).rotateX(Math.PI / 2);
    case "torus":
      return fn(new za(0.75, 0.3, 32, Yn), 2);
    // A lower shell, open above. Its native v spans pole (0) to rim (1).
    case "hemisphere":
      return fn(new Hr(1, 64, 24, 0, oc, Math.PI / 2, Math.PI / 2).translate(0, 0.46, 0), 5);
    // Incline the washer so the default view sees through the hole.
    case "ring":
      return Pg().rotateX(0.36);
  }
}
const Ei = 0.08, lc = 0.55;
function Rr(i) {
  return Math.max(0, Math.min(1, i));
}
function cl(i) {
  const e = i / Ei;
  return i * e * (2 - e);
}
function ul(i) {
  const e = i - Math.floor(i), t = 1 - Math.abs(2 * e - 1);
  return t < Ei ? cl(t) : t > 1 - Ei ? 1 - cl(1 - t) : t;
}
function cc(i, e, t) {
  const n = Rr(e);
  if (t === 0) return { x: Rr(i), y: n };
  const r = ul(i);
  if (t === 1) return { x: r, y: n };
  if (t === 2) return { x: r, y: ul(e) };
  let s;
  switch (t) {
    case 3:
      s = Math.sin(Math.PI * n);
      break;
    case 4:
      s = 1 - n;
      break;
    case 5:
      s = Math.sin(0.5 * Math.PI * n);
      break;
    default:
      return { x: Rr(i), y: n };
  }
  const a = Rr(s / lc), o = a * a * (3 - 2 * a);
  return { x: 0.5 + (r - 0.5) * o, y: n };
}
const uc = (
  /* glsl */
  `
float roundObjectFold(float d) {
  float t = d / ${Ei};
  return d * t * (2.0 - t);
}
float wrapObjectCoordinate(float value) {
  float triangle = 1.0 - abs(2.0 * fract(value) - 1.0);
  if (triangle < ${Ei}) return roundObjectFold(triangle);
  if (triangle > 1.0 - ${Ei}) return 1.0 - roundObjectFold(1.0 - triangle);
  return triangle;
}
vec2 mapObjectUV(vec2 uv, float mode) {
  vec2 nativeUV = clamp(uv, 0.0, 1.0);
  if (mode < 0.5) return nativeUV;
  float x = wrapObjectCoordinate(uv.x);
  float y = nativeUV.y;
  if (mode < 1.5) return vec2(x, y);
  if (mode < 2.5) return vec2(x, wrapObjectCoordinate(uv.y));
  float radius;
  if (mode < 3.5) radius = sin(3.141592653589793 * y);
  else if (mode < 4.5) radius = 1.0 - y;
  else if (mode < 5.5) radius = sin(1.570796326794897 * y);
  else return nativeUV;
  float width = smoothstep(0.0, ${lc}, radius);
  return vec2(0.5 + (x - 0.5) * width, y);
}
`
);
var qn = /* @__PURE__ */ ((i) => (i[i.Primitive = 0] = "Primitive", i[i.Authored = 1] = "Authored", i[i.AroundY = 2] = "AroundY", i[i.XY = 3] = "XY", i[i.XZ = 4] = "XZ", i[i.ZY = 5] = "ZY", i))(qn || {});
function fc(i) {
  i.computeBoundingBox();
  const e = i.boundingBox, t = e.getCenter(new k()), n = e.getSize(new k()), r = (l) => l > 0 ? 2 / l : 0, s = new k(r(n.x), r(n.y), r(n.z)), a = Math.max(n.x, n.y, n.z) * 0.04;
  let o = 2;
  return Math.min(n.x, n.y, n.z) < a && (n.y <= n.x && n.y <= n.z ? o = 4 : o = n.x < n.z ? 5 : 3), { center: t, inverseHalfSize: s, projection: o };
}
function fl(i) {
  return i < 0 || i > 1 ? i - Math.floor(i) : i;
}
function dc(i, e, t) {
  if (t === 1)
    return { x: fl(e.x), y: fl(e.y) };
  const n = (c) => Math.max(0, Math.min(1, (c + 1) * 0.5)), r = n(t === 4 ? i.z : i.y);
  if (t !== 2)
    return { x: n(t === 5 ? i.z : i.x), y: r };
  const s = Math.hypot(i.x, i.z);
  if (s < 1e-6) return { x: 0.5, y: r };
  const a = Math.acos(Math.max(-1, Math.min(1, -i.x / s))) / (2 * Math.PI), o = Math.min(s, 1), l = o * o * (3 - 2 * o);
  return { x: 0.5 + (cc(a, r, 1).x - 0.5) * l, y: r };
}
const hc = (
  /* glsl */
  `
float authoredCoordinate(float v) {
  return (v < 0.0 || v > 1.0) ? fract(v) : v;
}
vec2 modelUV(vec3 p, vec2 uv, int projection) {
  if (projection == 1) {
    return vec2(authoredCoordinate(uv.x), authoredCoordinate(uv.y));
  }
  vec3 unit = clamp(0.5 + 0.5 * p, 0.0, 1.0);
  if (projection == 3) return unit.xy;
  if (projection == 4) return unit.xz;
  if (projection == 5) return unit.zy;
  float radius = length(p.xz);
  float x = 0.5;
  if (radius >= 0.000001) {
    float turn = acos(clamp(-p.x / radius, -1.0, 1.0)) / 6.283185307179586;
    x += (wrapObjectCoordinate(turn) - 0.5) * smoothstep(0.0, 1.0, radius);
  }
  return vec2(x, unit.y);
}
`
), pc = `(function(){"use strict";function Z(u,o,S){const b=Math.hypot(u,o,S);return b>0?[u/b,o/b,S/b]:[0,1,0]}const st={sphere:2,hemisphere:3,torus:4,cylinder:5,cone:6,ring:7};function P(u,o,S,b,m){return(Math.imul(u,73856093)^Math.imul(o,19349663)^Math.imul(S,83492791)^Math.imul(b,2654435761)^Math.imul(m,1597334677))>>>0}function at(u){const{positions:o,normals:S,extent:b}=u,m=o.length/9,j=Int32Array.from({length:m},(t,e)=>e),q=t=>{for(;j[t]!==t;)j[t]=j[j[t]],t=j[t];return t},x=new Float32Array(m*3),B=new Float64Array(m),E=new Int32Array(m*3),R=new Map,_=Math.max(1e-12,b*1e-6),C=new Map;for(let t=0;t<m;t++){const e=t*9,n=o[e+3]-o[e],r=o[e+4]-o[e+1],a=o[e+5]-o[e+2],M=o[e+6]-o[e],F=o[e+7]-o[e+1],f=o[e+8]-o[e+2],c=r*f-a*F,d=a*M-n*f,z=n*F-r*M;B[t]=Math.hypot(c,d,z)*.5,x.set(Z(c,d,z),t*3);for(let s=0;s<3;s++){const l=e+s*3,i=Math.round(o[l]/_)+","+Math.round(o[l+1]/_)+","+Math.round(o[l+2]/_);let g=R.get(i);g===void 0&&(g=R.size,R.set(i,g)),E[3*t+s]=g}for(let s=0;s<3;s++){const l=E[3*t+s],i=E[3*t+(s+1)%3];if(l===i)continue;const g=l<i?l+","+i:i+","+l,w=C.get(g);if(w===void 0){C.set(g,3*t+s);continue}if(w<0)continue;const h=Math.floor(w/3);E[w]===i&&x[3*h]*x[3*t]+x[3*h+1]*x[3*t+1]+x[3*h+2]*x[3*t+2]>.58&&(j[q(t)]=q(h)),C.set(g,-1)}}const I=new Map;for(let t=0;t<m;t++){const e=q(t),n=x.subarray(3*t,3*t+3);if(B[t]===0)continue;const r=I.get(e);if(!r){I.set(e,{id:I.size+1,normal:[n[0],n[1],n[2]],flat:!0});continue}r.normal[0]*n[0]+r.normal[1]*n[1]+r.normal[2]*n[2]<.999995&&(r.flat=!1)}const L=new Float32Array(m*3),G=new Float32Array(m*3),A=new Float32Array(S),N=[],H=[];let U=0;for(let t=0;t<m;t++){const e=I.get(q(t));if(!e)continue;const n=e.flat,r=n?1:st[u.shape??""]??0;for(let a=0;a<3;a++)L[t*3+a]=e.id,G[t*3+a]=r,n?A.set(e.normal,9*t+3*a):!A[9*t+3*a]&&!A[9*t+3*a+1]&&!A[9*t+3*a+2]&&A.set(x.subarray(3*t,3*t+3),9*t+3*a);r===0&&B[t]>0&&(U+=B[t],N.push(t),H.push(U))}let T=Math.max(b*2/700,Math.sqrt(U/18e4));if(!N.length)return{sheet:L,mode:G,normals:A,atlas:new Float32Array(4),hashSize:0,basePitch:T};T=Math.max(1e-9,T);let k=2492632221;const J=()=>(k^=k<<13,k^=k>>>17,k^=k<<5,(k>>>0)/4294967296),v=[],$=new Set;function tt(t,e,n=!1){const r=Math.sqrt(J()),a=J(),M=n?1/3:1-r,F=n?1/3:r*(1-a),f=1-M-F,c=t*9,d=s=>[0,1,2].map(l=>s[c+l]*M+s[c+3+l]*F+s[c+6+l]*f),z=d(A);return{point:d(o),normal:Z(...z),sheet:L[t*3],birth:e}}for(const t of N)$.has(L[t*3])||(v.push(tt(t,1e8,!0)),$.add(L[t*3]));for(let t=18;t>=0;t--){const e=T*2**(t/3),n=.84*e,r=new Map,a=f=>f.map(c=>Math.floor(c/n)),M=(f,c)=>{const[d,z,s]=a(f.point),l=P(d,z,s,f.sheet,0),i=r.get(l);i?i.push(c):r.set(l,[c])};v.forEach(M);const F=Math.max(30,Math.ceil(U/(e*e)*7));for(let f=0;f<F;f++){let c=0,d=H.length-1;const z=J()*U;for(;c<d;){const h=c+d>>>1;H[h]<z?c=h+1:d=h}const s=tt(N[c],e),[l,i,g]=a(s.point);let w=!1;for(let h=-1;h<=1&&!w;h++)for(let Q=-1;Q<=1&&!w;Q++)for(let V=-1;V<=1&&!w;V++){const nt=r.get(P(l+h,i+Q,g+V,s.sheet,0));if(nt)for(const rt of nt){const W=v[rt],X=W.point,Y=s.point;if(W.sheet===s.sheet&&W.normal[0]*s.normal[0]+W.normal[1]*s.normal[1]+W.normal[2]*s.normal[2]>.25&&(X[0]-Y[0])**2+(X[1]-Y[1])**2+(X[2]-Y[2])**2<n*n){w=!0;break}}}w||(M(s,v.length),v.push(s))}}let y=1;for(;y<v.length*1.5;)y*=2;const K=new Uint32Array(y),et=new Uint32Array(y),O=new Uint32Array(y);function ot(t){for(let e=0;e<7;e++){const n=T*2**e,r=n*2.5;for(const a of v){if(a.birth+1e-7<n)continue;const M=P(Math.floor(a.point[0]/r),Math.floor(a.point[1]/r),Math.floor(a.point[2]/r),a.sheet,e)&y-1;t(M,a)}}}ot(t=>K[t]++);let D=y;for(let t=0;t<y;t++)et[t]=D,O[t]=D,D+=K[t]*2;const p=new Float32Array(Math.ceil(D/1024)*1024*4);for(let t=0;t<y;t++)p[t*4]=et[t],p[t*4+1]=K[t];return ot((t,e)=>{const n=O[t]*4;O[t]+=2,p[n]=e.point[0],p[n+1]=e.point[1],p[n+2]=e.point[2],p[n+3]=e.sheet,p[n+4]=e.normal[0],p[n+5]=e.normal[1],p[n+6]=e.normal[2],p[n+7]=e.birth}),{sheet:L,mode:G,normals:A,atlas:p,hashSize:y,basePitch:T}}self.onmessage=u=>{try{const o=at(u.data);self.postMessage({data:o,positions:u.data.positions},{transfer:[u.data.positions.buffer,o.sheet.buffer,o.mode.buffer,o.normals.buffer,o.atlas.buffer]})}catch(o){self.postMessage({error:o instanceof Error?o.message:String(o)})}}})();
`, dl = typeof self < "u" && self.Blob && new Blob([pc], { type: "text/javascript;charset=utf-8" });
function Dg(i) {
  let e;
  try {
    if (e = dl && (self.URL || self.webkitURL).createObjectURL(dl), !e) throw "";
    const t = new Worker(e, {
      name: i == null ? void 0 : i.name
    });
    return t.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(e);
    }), t;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(pc),
      {
        name: i == null ? void 0 : i.name
      }
    );
  } finally {
    e && (self.URL || self.webkitURL).revokeObjectURL(e);
  }
}
const hl = 7, Vr = 1024, Ig = 18e4;
function pl(i, e, t) {
  const n = Math.hypot(i, e, t);
  return n > 0 ? [i / n, e / n, t / n] : [0, 1, 0];
}
const Ug = { sphere: 2, hemisphere: 3, torus: 4, cylinder: 5, cone: 6, ring: 7 };
function Ps(i, e, t, n, r) {
  return (Math.imul(i, 73856093) ^ Math.imul(e, 19349663) ^ Math.imul(t, 83492791) ^ Math.imul(n, 2654435761) ^ Math.imul(r, 1597334677)) >>> 0;
}
function Ng(i) {
  const { positions: e, normals: t, extent: n } = i, r = e.length / 9, s = Int32Array.from({ length: r }, (I, q) => q), a = (I) => {
    for (; s[I] !== I; )
      s[I] = s[s[I]], I = s[I];
    return I;
  }, o = new Float32Array(r * 3), l = new Float64Array(r), c = new Int32Array(r * 3), u = /* @__PURE__ */ new Map(), d = Math.max(1e-12, n * 1e-6), f = /* @__PURE__ */ new Map();
  for (let I = 0; I < r; I++) {
    const q = I * 9, W = e[q + 3] - e[q], G = e[q + 4] - e[q + 1], Z = e[q + 5] - e[q + 2], pe = e[q + 6] - e[q], xe = e[q + 7] - e[q + 1], Ge = e[q + 8] - e[q + 2], ye = G * Ge - Z * xe, Be = Z * pe - W * Ge, Q = W * xe - G * pe;
    l[I] = Math.hypot(ye, Be, Q) * 0.5, o.set(pl(ye, Be, Q), I * 3);
    for (let J = 0; J < 3; J++) {
      const se = q + J * 3, Te = Math.round(e[se] / d) + "," + Math.round(e[se + 1] / d) + "," + Math.round(e[se + 2] / d);
      let oe = u.get(Te);
      oe === void 0 && (oe = u.size, u.set(Te, oe)), c[3 * I + J] = oe;
    }
    for (let J = 0; J < 3; J++) {
      const se = c[3 * I + J], Te = c[3 * I + (J + 1) % 3];
      if (se === Te) continue;
      const oe = se < Te ? se + "," + Te : Te + "," + se, Ie = f.get(oe);
      if (Ie === void 0) {
        f.set(oe, 3 * I + J);
        continue;
      }
      if (Ie < 0) continue;
      const Je = Math.floor(Ie / 3);
      c[Ie] === Te && o[3 * Je] * o[3 * I] + o[3 * Je + 1] * o[3 * I + 1] + o[3 * Je + 2] * o[3 * I + 2] > 0.58 && (s[a(I)] = a(Je)), f.set(oe, -1);
    }
  }
  const p = /* @__PURE__ */ new Map();
  for (let I = 0; I < r; I++) {
    const q = a(I), W = o.subarray(3 * I, 3 * I + 3);
    if (l[I] === 0) continue;
    const G = p.get(q);
    if (!G) {
      p.set(q, { id: p.size + 1, normal: [W[0], W[1], W[2]], flat: !0 });
      continue;
    }
    G.normal[0] * W[0] + G.normal[1] * W[1] + G.normal[2] * W[2] < 0.999995 && (G.flat = !1);
  }
  const v = new Float32Array(r * 3), S = new Float32Array(r * 3), m = new Float32Array(t), h = [], E = [];
  let U = 0;
  for (let I = 0; I < r; I++) {
    const q = p.get(a(I));
    if (!q) continue;
    const W = q.flat, G = W ? 1 : Ug[i.shape ?? ""] ?? 0;
    for (let Z = 0; Z < 3; Z++)
      v[I * 3 + Z] = q.id, S[I * 3 + Z] = G, W ? m.set(q.normal, 9 * I + 3 * Z) : !m[9 * I + 3 * Z] && !m[9 * I + 3 * Z + 1] && !m[9 * I + 3 * Z + 2] && m.set(o.subarray(3 * I, 3 * I + 3), 9 * I + 3 * Z);
    G === 0 && l[I] > 0 && (U += l[I], h.push(I), E.push(U));
  }
  let M = Math.max(n * 2 / 700, Math.sqrt(U / Ig));
  if (!h.length)
    return { sheet: v, mode: S, normals: m, atlas: new Float32Array(4), hashSize: 0, basePitch: M };
  M = Math.max(1e-9, M);
  let y = 2492632221;
  const b = () => (y ^= y << 13, y ^= y >>> 17, y ^= y << 5, (y >>> 0) / 4294967296), R = [], _ = /* @__PURE__ */ new Set();
  function T(I, q, W = !1) {
    const G = Math.sqrt(b()), Z = b(), pe = W ? 1 / 3 : 1 - G, xe = W ? 1 / 3 : G * (1 - Z), Ge = 1 - pe - xe, ye = I * 9, Be = (J) => [0, 1, 2].map(
      (se) => J[ye + se] * pe + J[ye + 3 + se] * xe + J[ye + 6 + se] * Ge
    ), Q = Be(m);
    return { point: Be(e), normal: pl(...Q), sheet: v[I * 3], birth: q };
  }
  for (const I of h)
    _.has(v[I * 3]) || (R.push(T(I, 1e8, !0)), _.add(v[I * 3]));
  for (let I = (hl - 1) * 3; I >= 0; I--) {
    const q = M * 2 ** (I / 3), W = 0.84 * q, G = /* @__PURE__ */ new Map(), Z = (Ge) => Ge.map((ye) => Math.floor(ye / W)), pe = (Ge, ye) => {
      const [Be, Q, J] = Z(Ge.point), se = Ps(Be, Q, J, Ge.sheet, 0), Te = G.get(se);
      Te ? Te.push(ye) : G.set(se, [ye]);
    };
    R.forEach(pe);
    const xe = Math.max(30, Math.ceil(U / (q * q) * 7));
    for (let Ge = 0; Ge < xe; Ge++) {
      let ye = 0, Be = E.length - 1;
      const Q = b() * U;
      for (; ye < Be; ) {
        const Je = ye + Be >>> 1;
        E[Je] < Q ? ye = Je + 1 : Be = Je;
      }
      const J = T(h[ye], q), [se, Te, oe] = Z(J.point);
      let Ie = !1;
      for (let Je = -1; Je <= 1 && !Ie; Je++)
        for (let ze = -1; ze <= 1 && !Ie; ze++)
          for (let qe = -1; qe <= 1 && !Ie; qe++) {
            const it = G.get(Ps(se + Je, Te + ze, oe + qe, J.sheet, 0));
            if (it)
              for (const We of it) {
                const je = R[We], dt = je.point, ee = J.point;
                if (je.sheet === J.sheet && je.normal[0] * J.normal[0] + je.normal[1] * J.normal[1] + je.normal[2] * J.normal[2] > 0.25 && (dt[0] - ee[0]) ** 2 + (dt[1] - ee[1]) ** 2 + (dt[2] - ee[2]) ** 2 < W * W) {
                  Ie = !0;
                  break;
                }
              }
          }
      Ie || (pe(J, R.length), R.push(J));
    }
  }
  let D = 1;
  for (; D < R.length * 1.5; ) D *= 2;
  const C = new Uint32Array(D), P = new Uint32Array(D), N = new Uint32Array(D);
  function L(I) {
    for (let q = 0; q < hl; q++) {
      const W = M * 2 ** q, G = W * 2.5;
      for (const Z of R) {
        if (Z.birth + 1e-7 < W) continue;
        const pe = Ps(
          Math.floor(Z.point[0] / G),
          Math.floor(Z.point[1] / G),
          Math.floor(Z.point[2] / G),
          Z.sheet,
          q
        ) & D - 1;
        I(pe, Z);
      }
    }
  }
  L((I) => C[I]++);
  let z = D;
  for (let I = 0; I < D; I++)
    P[I] = z, N[I] = z, z += C[I] * 2;
  const V = new Float32Array(Math.ceil(z / Vr) * Vr * 4);
  for (let I = 0; I < D; I++)
    V[I * 4] = P[I], V[I * 4 + 1] = C[I];
  return L((I, q) => {
    const W = N[I] * 4;
    N[I] += 2, V[W] = q.point[0], V[W + 1] = q.point[1], V[W + 2] = q.point[2], V[W + 3] = q.sheet, V[W + 4] = q.normal[0], V[W + 5] = q.normal[1], V[W + 6] = q.normal[2], V[W + 7] = q.birth;
  }), { sheet: v, mode: S, normals: m, atlas: V, hashSize: D, basePitch: M };
}
const Fg = (
  /* glsl */
  `
uniform sampler2D surfaceSites;
uniform int surfaceHashSize;
uniform float surfaceBasePitch;

struct SurfaceMark {
  vec3 center;
  vec2 local;
  float distanceToCenter;
  float edge;
  float id;
  vec3 normal;
};
struct SurfacePair {
  vec3 a;
  vec3 b;
  vec3 normal;
  float d1;
  float d2;
};
const float surfPi=3.141592653589793;
const float surfTau=6.283185307179586;

uint surfaceHash(ivec3 k,int sheet,int level) {
  return uint(k.x)*73856093u ^ uint(k.y)*19349663u ^ uint(k.z)*83492791u ^
         uint(sheet)*2654435761u ^ uint(level)*1597334677u;
}
float surfaceKey(vec3 center,float pitch,int sheet) {
  ivec3 k=ivec3(floor(center*64./pitch+.5));
  return float(surfaceHash(k,sheet,0)&0x7fffffu)+1.;
}
vec3 surfaceAxis(vec3 n) {
  return normalize(cross(abs(n.y)<.94?vec3(0,1,0):vec3(0,0,1),n));
}
SurfaceMark planeMark(vec3 p,vec3 n,float pitch,int sheet) {
  vec3 x=surfaceAxis(n),y=cross(n,x);
  vec2 xy=vec2(dot(p,x),dot(p,y))/pitch;
  vec2 local=fract(xy)-.5;
  vec3 center=p-(local.x*x+local.y*y)*pitch;
  return SurfaceMark(center,local,length(local)*pitch,(.5-max(abs(local.x),abs(local.y)))*pitch,surfaceKey(center,pitch,sheet),n);
}
void surfaceCandidate(vec3 p,vec3 site,vec3 n,inout SurfacePair best) {
  vec3 delta=p-site;
  float d=dot(delta,delta);
  if(d<best.d1) {
    best.b=best.a;best.d2=best.d1;
    best.a=site;best.normal=n;best.d1=d;
  } else if(d<best.d2 && any(notEqual(site,best.a))) {
    best.b=site;best.d2=d;
  }
}
vec4 surfaceTexel(int index) {
  return texelFetch(surfaceSites,ivec2(index%1024,index/1024),0);
}
void surfaceBucket(vec3 p,vec3 n,int sheet,ivec3 bucket,int level,float cellSize,float threshold,inout SurfacePair best) {
  vec3 nearDelta=max(max(vec3(bucket)*cellSize-p,p-(vec3(bucket)+1.)*cellSize),0.);
  if(dot(nearDelta,nearDelta)>best.d2)return;
  uint slot=surfaceHash(bucket,sheet,level)&uint(surfaceHashSize-1);
  vec4 header=surfaceTexel(int(slot));
  int start=int(header.r), count=int(header.g);
  for(int i=0;i<count;i++){
    vec4 site=surfaceTexel(start+2*i);
    if(int(site.w)!=sheet || any(notEqual(ivec3(floor(site.xyz/cellSize)),bucket)))continue;
    vec4 orientation=surfaceTexel(start+2*i+1);
    if(orientation.w<threshold || dot(n,orientation.xyz)<.25)continue;
    surfaceCandidate(p,site.xyz,orientation.xyz,best);
  }
}
void importedCandidates(vec3 p,vec3 n,int sheet,float pitch,inout SurfacePair best) {
  float octave=clamp(log2(pitch/surfaceBasePitch),0.,6.);
  int level=int(floor(octave));
  float cellSize=2.5*surfaceBasePitch*exp2(float(level));
  float threshold=surfaceBasePitch*exp2(floor(octave*3.+.5)/3.)*(1.-.00001);
  ivec3 bucket=ivec3(floor(p/cellSize));
  surfaceBucket(p,n,sheet,bucket,level,cellSize,threshold,best);
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){
    if(x!=0||y!=0||z!=0)surfaceBucket(p,n,sheet,bucket+ivec3(x,y,z),level,cellSize,threshold,best);
  }
}
vec3 washerRotate(vec3 p,float angle){
  float s=sin(angle),c=cos(angle);
  return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);
}
// Snap a refined cell's tangent-plane sample back to its known primitive.
// An arbitrary mesh uses the surface site's measured tangent plane.
vec3 surfaceProject(vec3 candidate,vec3 parent,float kindValue) {
  int kind=int(kindValue+.5);
  if(kind<2)return candidate;
  if(kind==2||kind==3){
    vec3 origin=vec3(0,kind==3?.46:0.,0);
    vec3 direction=candidate-origin;
    if(kind==3)direction.y=min(0.,direction.y);
    return origin+normalize(direction);
  }
  if(kind==4){
    vec2 radial=normalize(candidate.xy+vec2(1.e-12,0.));
    vec3 spine=vec3(.75*radial,0.);
    return spine+.3*normalize(candidate-spine);
  }
  vec3 point=kind==7?washerRotate(candidate,-.36):candidate;
  vec2 radial=normalize(point.xz+vec2(1.e-12,0.));
  if(kind==6){
    vec2 slope=vec2(.95,-1.90);
    float t=clamp(dot(vec2(length(point.xz),point.y-.95),slope)/dot(slope,slope),0.,1.);
    return vec3(radial.x*.95*t,.95-1.90*t,radial.y*.95*t);
  }
  float radius=kind==5?.77:(length(washerRotate(parent,-.36).xz)<.78?.53:1.03);
  float height=kind==5?.89:.22;
  point=vec3(radius*radial.x,clamp(point.y,-height,height),radius*radial.y);
  return kind==7?washerRotate(point,.36):point;
}
// Revolution surfaces use rows at equal arc-length intervals. Each row owns
// as many sites as its circumference actually fits. The old UV seam and pole
// taper have no role in these coordinates.
void revolvedCandidates(vec3 inputPoint,int kind,float pitch,inout SurfacePair best) {
  vec3 p=kind==7?washerRotate(inputPoint,-.36):inputPoint;
  float longitude=kind==4?atan(p.y,p.x):atan(p.z,p.x);
  float theta=longitude/surfTau;
  float meridian=0., span=0.;
  float wallRadius=1.;
  if(kind==2||kind==3){
    float h=kind==2?p.y:p.y-.46;
    meridian=acos(clamp(-h/max(.0000001,length(vec3(p.x,h,p.z))),-1.,1.));
    span=kind==2?surfPi:surfPi*.5;
  }else if(kind==4){
    meridian=mod(atan(p.z,length(p.xy)-.75),surfTau)*.3;
    span=surfTau*.3;
  }else if(kind==6){
    span=length(vec2(.95,1.90));
    meridian=clamp((.95-p.y)/1.90,0.,1.)*span;
  }else{
    span=kind==5?1.78:.44;
    wallRadius=kind==5?.77:(length(p.xz)<.78?.53:1.03);
    meridian=p.y+span*.5;
  }
  float rows=max(1.,floor(span/(pitch*.92)+.5));
  if(kind==4)rows=max(2.,2.*floor(rows*.5+.5));
  float rowStep=span/rows;
  float closest=floor(meridian/rowStep+.5);
  for(int j=-1;j<=1;j++){
    float row=closest+float(j);
    if(kind==4)row=mod(row,rows);
    else if(row<0.||row>rows)continue;
    float s=row*rowStep;
    float radius=1.,h=0.;
    if(kind==2||kind==3){radius=max(0.,sin(s));h=-cos(s)+(kind==3?.46:0.);}
    else if(kind==4){radius=.75+.3*cos(s/.3);h=.3*sin(s/.3);}
    else if(kind==6){radius=.95*s/span;h=.95-1.90*s/span;}
    else{radius=wallRadius;h=s-span*.5;}
    float cols=max(1.,floor(surfTau*radius/pitch+.5));
    // The stagger breaks extended zip lines where two rings change site count.
    float phase=fract(row*.38196601125);
    float nearest=floor(theta*cols-phase+.5);
    for(int i=-1;i<=1;i++){
      if(cols==1. && i!=0)continue;
      float col=mod(nearest+float(i),cols);
      float a=surfTau*(col+phase)/cols;
      vec2 circle=vec2(cos(a),sin(a));
      vec3 site=vec3(radius*circle.x,h,radius*circle.y);
      vec3 sn=vec3(circle.x,0.,circle.y);
      if(kind==2||kind==3)sn=normalize(site-vec3(0,kind==3?.46:0.,0));
      if(kind==4){site=vec3(radius*circle,h);sn=vec3(cos(s/.3)*circle,sin(s/.3));}
      if(kind==6)sn=normalize(vec3(circle.x,.5,circle.y));
      if(kind==7){site=washerRotate(site,.36);sn=washerRotate((wallRadius<.78?-1.:1.)*sn,.36);}
      surfaceCandidate(inputPoint,site,sn,best);
    }
  }
}
SurfaceMark surfaceMark(vec3 p,vec3 normal,float sheet,float planar,float pitch) {
  vec3 n=normalize(normal);
  int kind=int(floor(planar+.5)), group=int(floor(sheet+.5));
  pitch=max(.000001,pitch);
  if(kind==1 || (kind==0 && surfaceHashSize==0))return planeMark(p,n,pitch,group);
  SurfacePair best=SurfacePair(vec3(0),vec3(0),n,1.e20,1.e20);
  if(kind==0)importedCandidates(p,n,group,pitch,best);
  else revolvedCandidates(p,kind,pitch,best);
  if(best.d1>1.e19)return planeMark(p,n,pitch,group);
  vec3 x=surfaceAxis(best.normal),y=cross(best.normal,x),delta=p-best.a;
  vec2 local=vec2(dot(delta,x),dot(delta,y))/pitch;
  float edge=best.d2<1.e19 ? (best.d2-best.d1)/(2.*max(.000001,length(best.a-best.b))) : pitch*.5;
  return SurfaceMark(best.a,local,sqrt(best.d1),edge,surfaceKey(best.a,pitch,group),best.normal);
}
`
), ya = /* @__PURE__ */ new WeakMap();
function mc(i) {
  i.boundingBox || i.computeBoundingBox();
  const e = i.boundingBox.getSize(new k());
  return Math.max(e.x, e.y, e.z, 1e-6);
}
function gc(i, e) {
  const t = i.index, n = (t == null ? void 0 : t.count) ?? i.getAttribute("position").count;
  function r(s) {
    const a = i.getAttribute(s);
    if (!a) return new Float32Array(n * 3);
    if (!t && a instanceof It && !a.normalized && a.itemSize === 3)
      return new Float32Array(a.array);
    const o = new Float32Array(n * 3);
    for (let l = 0; l < n; l++) {
      const c = t ? t.getX(l) : l;
      o[l * 3] = a.getX(c), o[l * 3 + 1] = a.getY(c), o[l * 3 + 2] = a.getZ(c);
    }
    return o;
  }
  return {
    positions: r("position"),
    normals: r("normal"),
    extent: mc(i),
    shape: e
  };
}
function _c(i, e) {
  const t = new At(), n = new It(e.normals, 3);
  if (t.setAttribute("position", new It(i, 3)), t.setAttribute("normal", n), t.setAttribute("printSheet", new It(e.sheet, 1)), t.setAttribute("printPlanar", new It(e.mode, 1)), t.setAttribute("printNormal", n), e.hashSize) {
    const r = new Oa(
      e.atlas,
      Vr,
      e.atlas.length / (Vr * 4),
      Gt,
      sn
    );
    r.magFilter = r.minFilter = mt, r.generateMipmaps = !1, r.needsUpdate = !0, ya.set(t, { texture: r, hashSize: e.hashSize, basePitch: e.basePitch }), t.addEventListener("dispose", () => {
      r.dispose(), ya.delete(t);
    });
  }
  return t;
}
function Og(i, e) {
  const t = gc(i, e);
  return _c(t.positions, Ng(t));
}
async function Bg(i, e) {
  e == null || e.throwIfAborted();
  const t = gc(i), n = new Dg();
  let r;
  try {
    const s = await new Promise((a, o) => {
      r = () => o(new DOMException("Surface preparation cancelled", "AbortError")), e == null || e.addEventListener("abort", r, { once: !0 }), n.onmessage = (l) => {
        "error" in l.data ? o(new Error(l.data.error)) : a(l.data);
      }, n.onerror = (l) => o(new Error(l.message || "Surface preparation failed")), n.postMessage(t, [t.positions.buffer, t.normals.buffer]);
    });
    return e == null || e.throwIfAborted(), _c(s.positions, s.data);
  } finally {
    r && (e == null || e.removeEventListener("abort", r)), n.terminate();
  }
}
function zg() {
  return { surfaceSites: { value: null }, surfaceHashSize: { value: 0 }, surfaceBasePitch: { value: 1 } };
}
function kg(i, e) {
  const t = ya.get(e);
  i.surfaceSites.value = (t == null ? void 0 : t.texture) ?? null, i.surfaceHashSize.value = (t == null ? void 0 : t.hashSize) ?? 0, i.surfaceBasePitch.value = (t == null ? void 0 : t.basePitch) ?? 1;
}
const vc = (
  /* glsl */
  `
${ac}
${uc}
${hc}
${Fg}
uniform vec3 printCenter, printScale;
uniform int printProjection;
uniform float printExtent, printReady;
uniform vec2 printViewport;
uniform vec4 selectedSite;
uniform float selectedSheet;
struct PrintFill {
 vec4 color;
 vec2 source;
 vec4 site;
 float inward;
};
vec2 fieldPosition(vec3 p) {
 vec2 uv = modelUV((p-printCenter)*printScale, vec2(0.), printProjection);
 return vec2(uv.x, 1.-uv.y);
}
vec4 fieldAtPoint(vec3 p) {
 return texture2D(field, vec2(1.,-1.) * fieldPosition(p) + vec2(0.,1.));
}
bool divideTile(vec3 p, float pitch, vec4 centerColor) {
 // Every fragment in a site makes the same decision, even where normals vary.
 vec3 step3 = vec3(.27*pitch);
 vec4 a=fieldAtPoint(p+step3), b=fieldAtPoint(p+step3*vec3(-1.,-1.,1.));
 vec4 c=fieldAtPoint(p+step3*vec3(-1.,1.,-1.)), d=fieldAtPoint(p+step3*vec3(1.,-1.,-1.));
 float variation = max(max(distance(a.rgb,centerColor.rgb),distance(b.rgb,centerColor.rgb)),
                       max(distance(c.rgb,centerColor.rgb),distance(d.rgb,centerColor.rgb)));
 float low = min(brightness(centerColor),min(min(brightness(a),brightness(b)),min(brightness(c),brightness(d))));
 float high = max(brightness(centerColor),max(max(brightness(a),brightness(b)),max(brightness(c),brightness(d))));
 return variation >= (1.-tileSettings.z)*.4+.01 || (low < tileSettings.w && high >= tileSettings.w);
}
float coverage(float inward,float pitch) {
 if(pickMode>.5) return step(0.,inward);
 float width = clamp(fwidth(inward),pitch*.0001,pitch*.5);
 return smoothstep(-.5*width,.5*width,inward);
}
PrintFill printFill(vec3 p,vec3 normalAtHit,float sheet,float planar) {
 vec3 n=normalize(normalAtHit);
 PrintFill fill;
 fill.source=fieldPosition(p);
 fill.color=fieldAtPoint(p);
 fill.site=vec4(0.);
 fill.inward=0.;
 if(usesLines()){
   // A continuous object-space section carries lines around the silhouette.
   // Use both planar axes on thin models, including an XZ or ZY sheet.
   vec3 local=(p-printCenter)/printExtent;
   vec2 pos=vec2(local.x+.48*local.z,-local.y+.36*local.z);
   if(printProjection==${qn.XY})pos=vec2(local.x,-local.y);
   if(printProjection==${qn.XZ})pos=vec2(local.x,-local.z);
   if(printProjection==${qn.ZY})pos=vec2(local.z,-local.y);
   if(surfaceKind==ORGANIC)pos+=metric(deform(fill.source)-fill.source);
   fill.color=lineColor(pos,fill.color);
   return fill;
 }
 if(surfaceKind<.5 || printReady<.5){
   if(surfaceKind==DITHER)fill.color.a=0.;
   return fill;
 }
 float unitLength=printExtent/700.;
 float pitch=(surfaceKind==TILES?tileSettings.y:textureB.z)*unitLength;
 SurfaceMark mark=surfaceMark(p,n,sheet,planar,pitch);
 vec4 centerColor=fieldAtPoint(mark.center);
 if(surfaceKind==DITHER){
   vec3 axis=surfaceAxis(mark.normal);
   vec2 cell=floor(vec2(dot(mark.center,axis),dot(mark.center,cross(mark.normal,axis)))/pitch);
   // Curved sheets have irregular cells. Rank those sites by a stable hash.
   float threshold=planar==1. ? ditherThreshold(cell) : (mod(mark.id,64.)+.5)/64.;
   fill.inward=mark.edge;
   fill.color=ditherInk(centerColor,threshold);
 } else if(surfaceKind==TILES) {
   // Subdivide this one connected surface cell. Looking up a new Voronoi
   // tessellation at each octave would cut unrelated fine cells with coarse
   // borders and leave slivers around changes of density.
   vec3 root=mark.center, axisX=surfaceAxis(mark.normal), axisY=cross(mark.normal,axisX);
   vec2 offset=vec2(0.), local=mark.local*pitch;
   float edge=mark.edge;
   for(int level=0;level<6;level++){
     float smaller=.5*pitch;
     if(smaller<tileSettings.x*unitLength-.0000001 || !divideTile(mark.center,pitch,centerColor))break;
     edge=min(edge,min(abs(local.x),abs(local.y)));
     vec2 shift=(step(vec2(0.),local)-.5)*smaller;
     offset+=shift;
     local-=shift;
     pitch=smaller;
     mark.center=surfaceProject(root+axisX*offset.x+axisY*offset.y,root,planar);
     mark.local=local/pitch;
     centerColor=fieldAtPoint(mark.center);
   }
   fill.inward=edge-.5*textureC.y*unitLength;
   fill.color=centerColor;
   float covered=textureC.y>0.?coverage(fill.inward,pitch):1.;
   fill.color.a*=brightness(centerColor)<=tileSettings.w?0.:covered;
   // A two-character bitmap needs about ten horizontal and five vertical
   // screen pixels. Suppress it as foreshortening makes a cell unreadable.
   vec2 projectedLabel=vec2(.54,.32)/max(fwidth(mark.local),vec2(.00001));
   if(textureC.z>.5 && pickMode<.5 && pitch/unitLength>=14. && all(greaterThanEqual(projectedLabel,vec2(10.,5.)))) {
     float lum=dot(centerColor.rgb,luma);
     float number=floor(clamp(lum,0.,.999)*100.);
     vec2 g=(mark.local+vec2(.27,.16))/vec2(.54,.32);
     if(all(greaterThanEqual(g,vec2(0.))) && all(lessThan(g,vec2(1.)))) {
       float digit=g.x<.5?floor(number/10.):mod(number,10.);
       float ink=texture2D(glyphs,vec2((digit+fract(g.x*2.))/10.,1.-g.y)).r;
       fill.color.rgb=mix(fill.color.rgb,lum>.45?vec3(.035):vec3(.95),ink*.7);
     }
   }
 } else if(usesDots()) {
   fill.inward=dotRadius(pitch,centerColor)-mark.distanceToCenter;
   fill.color=centerColor;
   fill.color.rgb=mix(vec3(dot(centerColor.rgb,luma)),centerColor.rgb,textureC.x);
   fill.color.a*=coverage(fill.inward,pitch);
 } else {
   float lum=dot(centerColor.rgb,luma);
   float radius=pitch*mix(.46,.14,lum*textureB.w);
   float mask=coverage(radius-mark.distanceToCenter,pitch);
   vec3 ink=mix(vec3(lum*.22),fill.color.rgb*.35,textureC.x);
   fill.color.rgb=mix(fill.color.rgb,ink,mask*textureB.w);
   return fill;
 }
 fill.source=fieldPosition(mark.center);
 fill.site=vec4(mark.center,pitch);
 return fill;
}
`
), Gg = (
  /* glsl */
  `
 attribute float printSheet,printPlanar;
 attribute vec3 printNormal;
 varying vec3 printPoint,siteNormal;
 varying float sheet,planar;
 void main(){
   printPoint=position; siteNormal=printNormal; sheet=printSheet; planar=printPlanar;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
), Hg = (
  /* glsl */
  `${vc}
 varying vec3 printPoint,siteNormal;
 varying float sheet,planar;
 void main(){
   PrintFill f=printFill(printPoint,siteNormal,sheet,planar);
   bool selected=selectedSite.w>0. && abs(sheet-selectedSheet)<.1 &&
     distance(f.site,selectedSite)<.0001*selectedSite.w;
   if(selected && f.color.a>0. && f.inward>=0. && f.inward<max(fwidth(f.inward)*1.5,.012*f.site.w))f.color.rgb=vec3(1.);
   gl_FragColor=compositeLayer(texture2D(previous,gl_FragCoord.xy/printViewport),f.color);
 }`
), Vg = Sa, Wg = (
  /* glsl */
  `${vc}
 uniform vec3 pickPoint,pickNormal;
 uniform float pickSheet,pickPlanar;
 void main(){
   PrintFill f=printFill(pickPoint,pickNormal,pickSheet,pickPlanar);
   int column=int(gl_FragCoord.x);
   if(column==0) gl_FragColor=f.color;
   else if(column<=4) gl_FragColor=packFloat(f.site[column-1]);
   else if(column==24) gl_FragColor=packFloat(f.source.x);
   else if(column==25) gl_FragColor=packFloat(f.source.y);
   else if(kind>1.5 && column<8+pointCount) gl_FragColor=inspectTileSource(column,f.source);
   else gl_FragColor=vec4(0.);
 }`
);
function Xg(i, e, t, n) {
  const r = {
    ...e,
    ...zg(),
    printCenter: { value: new k() },
    printScale: { value: new k() },
    printProjection: { value: 0 },
    printExtent: { value: 1 },
    printReady: { value: 0 },
    printViewport: { value: new De() },
    selectedSite: { value: new Ke() },
    selectedSheet: { value: -1 },
    pickPoint: { value: new k() },
    pickNormal: { value: new k() },
    pickSheet: { value: 0 },
    pickPlanar: { value: 0 }
  }, s = new Nt({
    vertexShader: Gg,
    fragmentShader: Hg,
    uniforms: r,
    side: nn,
    blending: Ht,
    toneMapped: !1
  });
  Object.assign(s.defaultAttributeValues, { printSheet: [0], printPlanar: [0], printNormal: [0, 1, 0] });
  const a = new Nt({
    vertexShader: Vg,
    fragmentShader: Wg,
    uniforms: r,
    depthTest: !1,
    depthWrite: !1,
    blending: Ht,
    toneMapped: !1
  }), o = new ga(), l = new At(), c = new Jt(l, s);
  o.add(c);
  const u = /* @__PURE__ */ new Map(), d = [new Tt(), new Tt()], f = /* @__PURE__ */ new Map();
  let p, v, S, m, h = !1, E, U = Promise.resolve(), M = null, y = null;
  function b(C) {
    c.geometry = C, kg(r, C), r.printReady.value = C.hasAttribute("printSheet") ? 1 : 0;
  }
  function R() {
    E == null || E.abort(), E = void 0, U = Promise.resolve();
  }
  function _() {
    R(), v == null || v.dispose(), v = void 0, p = void 0;
  }
  function T(C, P, N) {
    if (S === C && m === P && h === N) return;
    if (R(), S = C, m = P, h = N, y = M = null, !C.getAttribute("position")) {
      _(), b(l);
      return;
    }
    const L = fc(C);
    if (r.printScale.value.copy(L.inverseHalfSize), r.printCenter.value.copy(L.center), r.printProjection.value = L.projection, r.printExtent.value = mc(C), !N) {
      b(C);
      return;
    }
    if (P !== "custom") {
      let V = f.get(P);
      V || (V = Og(C, P), f.set(P, V)), b(V);
      return;
    }
    if (p === C && v) {
      b(v);
      return;
    }
    _(), p = C, b(C);
    const z = new AbortController();
    E = z, U = Bg(C, z.signal).then((V) => {
      if (z.signal.aborted) {
        V.dispose();
        return;
      }
      v = V, S === C && m === "custom" && (b(V), t());
    }).catch((V) => {
      z.signal.aborted || n == null || n("Could not prepare the surface print. " + String(V));
    }).finally(() => {
      E === z && (E = void 0);
    });
  }
  function D(C, P) {
    const N = /* @__PURE__ */ new Set();
    for (const L of C.layers) {
      if (!L.visible || !L.opacity) continue;
      N.add(L.id);
      let z = u.get(L.id);
      z || (z = new Tt(1, 1, { depthBuffer: !1, stencilBuffer: !1 }), u.set(L.id, z)), P(L, z);
    }
    for (const [L, z] of u)
      N.has(L) || (z.dispose(), u.delete(L));
  }
  return {
    selectGeometry: T,
    suspend() {
      R(), S = void 0, m = void 0, y = M = null, b(l), u.forEach((C) => C.dispose()), u.clear(), d.forEach((C) => C.setSize(1, 1));
    },
    /** Drop the derived layout before the borrowed input geometry is released. */
    forgetImported(C) {
      C !== p && (m === "custom" && (S = void 0, b(l)), _());
    },
    whenReady: () => m === "custom" ? U : Promise.resolve(),
    updateFields: D,
    pickMaterial: a,
    draw(C, P, N, L, z) {
      d.forEach((W) => W.setSize(N, L)), r.printViewport.value.set(N, L);
      const V = C.background, I = new nt();
      V && I.setHex(parseInt(V.slice(1), 16), wi), i.setClearColor(V ? I : 0, V ? 1 : 0);
      let q = 0;
      i.setRenderTarget(d[q]), i.clear(!0, !0, !1);
      for (const W of C.layers) {
        const G = u.get(W.id);
        !G || !W.visible || !W.opacity || (z(W), e.field.value = G.texture, e.previous.value = d[q].texture, (y == null ? void 0 : y.layerId) === W.id ? (r.selectedSite.value.copy(y.site), r.selectedSheet.value = y.sheet) : r.selectedSheet.value = -1, q = 1 - q, i.setRenderTarget(d[q]), i.clear(!0, !0, !1), i.render(o, P));
      }
      return d[q].texture;
    },
    intersect(C) {
      if (c.geometry.getAttribute("position"))
        return C.intersectObject(c)[0];
    },
    texturePosition(C) {
      const P = C.point.clone().sub(r.printCenter.value).multiply(r.printScale.value), N = dc(P, { x: 0, y: 0 }, r.printProjection.value);
      return { x: N.x, y: 1 - N.y };
    },
    beginPick(C) {
      var z, V;
      M = null;
      const P = C.face;
      if (!P || !C.barycoord) return !1;
      const N = c.geometry;
      r.pickPoint.value.copy(C.point);
      const L = N.getAttribute("printNormal") ?? N.getAttribute("normal");
      return $t.getInterpolatedAttribute(L, P.a, P.b, P.c, C.barycoord, r.pickNormal.value), r.pickSheet.value = ((z = N.getAttribute("printSheet")) == null ? void 0 : z.getX(P.a)) ?? 0, r.pickPlanar.value = ((V = N.getAttribute("printPlanar")) == null ? void 0 : V.getX(P.a)) ?? 0, !0;
    },
    bindPickField(C) {
      const P = u.get(C);
      return P ? (e.field.value = P.texture, !0) : !1;
    },
    rememberHit(C, P) {
      M = P.w > 0 ? { layerId: C, site: P, sheet: r.pickSheet.value } : null;
    },
    highlight(C) {
      y = C ? M : null;
    },
    dispose() {
      _(), f.forEach((C) => C.dispose()), u.forEach((C) => C.dispose()), d.forEach((C) => C.dispose()), c.geometry = l, l.dispose(), s.dispose(), a.dispose();
    }
  };
}
function Yg() {
  return {
    detailEnabled: { value: 0 },
    detailStrength: { value: 0.5 },
    detailAtlas: { value: null },
    detailMaterials: { value: null }
  };
}
function ml(i, e) {
  i.detailEnabled.value = e ? 1 : 0, i.detailAtlas.value = (e == null ? void 0 : e.atlas) ?? null, i.detailMaterials.value = (e == null ? void 0 : e.materials) ?? null;
}
const qg = (
  /* glsl */
  `
attribute vec4 detailCoordA;
attribute vec4 detailCoordB;
varying vec4 reliefUV;
varying vec4 reliefInfo;
varying vec3 reliefViewPosition;
varying vec3 reliefBary;
`
), Kg = (
  /* glsl */
  `
reliefUV = detailCoordA;
reliefInfo = detailCoordB;
reliefViewPosition = (modelViewMatrix * vec4(position, 1.)).xyz;
// Imported meshes are non-indexed triangle streams, including after restoration.
reliefBary = vec3(gl_VertexID % 3 == 0, gl_VertexID % 3 == 1, gl_VertexID % 3 == 2);
`
), Zg = (
  /* glsl */
  `
varying vec4 reliefUV;
varying vec4 reliefInfo;
varying vec3 reliefViewPosition;
varying vec3 reliefBary;
uniform float detailEnabled, detailStrength;
uniform sampler2D detailAtlas, detailMaterials;

float reliefWrap(float u, int wrap) {
  if (wrap == 1) return clamp(u, 0., 1.);
  if (wrap == 2) return 1. - abs(mod(u, 2.) - 1.);
  return fract(u);
}
vec4 reliefTexel(vec4 rect, vec2 uv, float wrap) {
  int w = int(wrap + .5);
  vec2 local = vec2(reliefWrap(uv.x, w % 3), reliefWrap(uv.y, w / 3));
  ivec2 pixel = ivec2(rect.xy) + min(ivec2(rect.zw) - 1, ivec2(floor(local * rect.zw)));
  return texelFetch(detailAtlas, pixel, 0);
}
float reliefLuma(vec3 srgb) {
  vec3 linear = mix(srgb / 12.92, pow((srgb + .055) / 1.055, vec3(2.4)), step(.04045, srgb));
  return dot(linear, vec3(.2126, .7152, .0722));
}
// Limit tap travel to this triangle. A screen-space footprint near the border
// of an authored chart cannot sample an unrelated island packed beside it.
float reliefTravel(vec3 change) {
  vec3 distance = max(reliefBary, vec3(0.)) / max(-change, vec3(1e-10));
  return clamp(min(min(distance.x, distance.y), distance.z), 0., 1.);
}
float filteredLuma(vec4 rect, vec2 uv, float wrap) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  vec3 bx = dFdx(reliefBary), by = dFdy(reliefBary);
  float footprint = max(length(dx * rect.zw), length(dy * rect.zw));
  float sum = 0.;
  if (footprint > 1.5) {
    // Stratified area samples (with a small fixed rotation of the sample rows)
    // integrate fine photographed detail as the model recedes.
    for (int y=0; y<4; ++y) for (int x=0; x<4; ++x) {
      vec2 off = (vec2(x,y) + .5 + .16*vec2(float((y%2)*2-1),float((x%2)*2-1))) * .25 - .5;
      float travel = reliefTravel(bx * off.x + by * off.y);
      sum += reliefLuma(reliefTexel(rect, uv + (dx*off.x + dy*off.y) * travel, wrap).rgb);
    }
    return sum / 16.;
  }
  // Bilinear reconstruction during magnification. Map each texel offset back
  // into triangle space before accepting the tap.
  float det = dx.x*dy.y - dx.y*dy.x;
  if (abs(det) < 1e-15) return reliefLuma(reliefTexel(rect,uv,wrap).rgb);
  vec2 f = fract(uv*rect.zw - .5);
  for (int y=0; y<2; ++y) for (int x=0; x<2; ++x) {
    vec2 offset = (vec2(x,y)-f)/rect.zw;
    vec2 screen = vec2(dy.y*offset.x - dy.x*offset.y, dx.x*offset.y - dx.y*offset.x)/det;
    float travel = reliefTravel(bx*screen.x + by*screen.y);
    float weight = (x==0 ? 1.-f.x : f.x) * (y==0 ? 1.-f.y : f.y);
    sum += weight * reliefLuma(reliefTexel(rect,uv + travel*offset,wrap).rgb);
  }
  return sum;
}
vec3 reliefPerturb(vec3 n, vec2 uv, vec3 directional) {
  vec3 qx = dFdx(reliefViewPosition), qy = dFdy(reliefViewPosition);
  vec2 tx = dFdx(uv), ty = dFdy(uv);
  vec3 a = cross(qy, n), b = cross(n, qx);
  vec3 t = a * tx.x + b * ty.x, bitangent = a * tx.y + b * ty.y;
  float lengths = max(dot(t,t), dot(bitangent,bitangent));
  if (lengths < 1e-14) return n;
  return normalize((t * directional.x + bitangent * directional.y) * inversesqrt(lengths) + n * directional.z);
}

// Applied to the composed artwork. Color inspection reads the unshaded ink.
vec3 shadeModelDetail(vec3 color, vec3 visibleNormal, float lit) {
  float ao = 1.;
  if (detailEnabled > .5) {
    int materialID = int(reliefInfo.z + .5);
    vec4 base = texelFetch(detailMaterials, ivec2(0, materialID), 0);
    vec4 normal = texelFetch(detailMaterials, ivec2(1, materialID), 0);
    vec4 occlusion = texelFetch(detailMaterials, ivec2(2, materialID), 0);
    vec4 wraps = texelFetch(detailMaterials, ivec2(3, materialID), 0);
    vec4 params = texelFetch(detailMaterials, ivec2(4, materialID), 0);
    if (base.z > 0. && detailStrength > 0. && reliefUV.x > -1e9) {
      float intensity = filteredLuma(base, reliefUV.xy, wraps.x);
      float stops = clamp(log2((intensity + .015) / (reliefInfo.w + .015)), -4., 2.);
      color *= exp2(stops * detailStrength * .85);
    }
    if (lit > 0. && normal.z > 0. && reliefUV.z > -1e9) {
      vec3 texel = reliefTexel(normal, reliefUV.zw, wraps.y).rgb;
      if (params.y > .5) {
        // Screen derivatives follow this fragment's actual surface and UV chart.
        float height = dot(texel, vec3(.2126,.7152,.0722));
        vec3 qx = dFdx(reliefViewPosition), qy = dFdy(reliefViewPosition);
        vec3 a = cross(qy, visibleNormal), b = cross(visibleNormal, qx);
        float det = dot(qx, a);
        if (abs(det) > 1e-12) visibleNormal = normalize(visibleNormal -
          sign(det) * (a * dFdx(height) + b * dFdy(height)) * (.012 * wraps.w / abs(det)));
      } else {
        vec3 tn = 2. * texel - 1.;
        tn.xy *= wraps.w;
        visibleNormal = reliefPerturb(visibleNormal, reliefUV.zw, tn);
      }
    }
    if (lit > 0. && occlusion.z > 0. && reliefInfo.x > -1e9) {
      ao = mix(1., reliefTexel(occlusion, reliefInfo.xy, wraps.z).r, params.x);
    }
  }
  float light = .38 * ao + .62 * max(0., dot(visibleNormal, normalize(vec3(-.5,.7,1.))));
  return color * mix(1., light, lit);
}
`
);
function Cr(i, e = 1) {
  return new Ke(
    parseInt(i.slice(1, 3), 16) / 255,
    parseInt(i.slice(3, 5), 16) / 255,
    parseInt(i.slice(5, 7), 16) / 255,
    e
  );
}
const $g = [
  "111101101101111",
  "010110010010111",
  "111001111100111",
  "111001111001111",
  "101101111001001",
  "111100111001111",
  "111100111101111",
  "111001001001001",
  "111101111101111",
  "111101111001111"
];
function Jg() {
  const t = new Uint8Array(1400);
  $g.forEach((r, s) => {
    for (let a = 0; a < 5; a++)
      for (let o = 0; o < 3; o++) {
        const l = ((6 - (a + 1)) * 50 + s * 5 + o + 1) * 4;
        for (let c = 0; c < 4; c++)
          t[l + c] = r[a * 3 + o] === "1" ? 255 : 0;
      }
  });
  const n = new Oa(t, 50, 7);
  return n.magFilter = mt, n.minFilter = mt, n.needsUpdate = !0, n;
}
function xc(i, e, t = {}) {
  let n = Un(e), r = !1, s = !1, a = 1, o = 1, l = 0, c;
  const u = new fg({
    canvas: i,
    alpha: !0,
    antialias: !1,
    premultipliedAlpha: !1,
    preserveDrawingBuffer: !0,
    powerPreference: "high-performance"
  });
  u.outputColorSpace = wi, u.autoClear = !1;
  const d = u.capabilities.maxTextureSize, f = {
    depthBuffer: !1,
    stencilBuffer: !1,
    minFilter: Et,
    magFilter: Et,
    format: Gt
  }, p = [
    new Tt(1, 1, f),
    new Tt(1, 1, f)
  ], v = new Tt(1, 1, f), S = 8 + Xi.points + 2, m = new Tt(S, 1, {
    ...f,
    minFilter: mt,
    magFilter: mt
  }), h = Jg(), E = {
    previous: { value: p[0].texture },
    field: { value: v.texture },
    fieldPass: { value: 0 },
    pickMode: { value: 0 },
    pixelWidth: { value: 1 },
    omitLabels: { value: 0 },
    pickUV: { value: new De() },
    patternSettings: { value: new De() },
    tileSettings: { value: new Ke() },
    glyphs: { value: h },
    aspect: { value: 1 },
    phase: { value: 0 },
    seed: { value: 0 },
    opacity: { value: 1 },
    kind: { value: 2 },
    blendMode: { value: 0 },
    surfaceKind: { value: 0 },
    startPoint: { value: new De() },
    endPoint: { value: new De() },
    center: { value: new De() },
    radius: { value: new De() },
    pointCount: { value: 0 },
    stopCount: { value: 0 },
    trailCount: { value: 0 },
    pointGeometry: {
      value: Array.from({ length: 16 }, () => new Ke())
    },
    pointShape: {
      value: Array.from({ length: 16 }, () => new Ke())
    },
    pointColors: {
      value: Array.from({ length: 16 }, () => new Ke())
    },
    stopColors: { value: Array.from({ length: 8 }, () => new Ke()) },
    stopPositions: { value: new Float32Array(8) },
    trails: { value: Array.from({ length: 32 }, () => new Ke()) },
    trailWeights: { value: new Float32Array(32) },
    motionA: { value: new Ke() },
    motionB: { value: new Ke() },
    textureA: { value: new Ke() },
    textureB: { value: new Ke() },
    textureC: { value: new Ke() },
    brush: { value: new k() }
  }, U = new Nt({
    vertexShader: Sa,
    fragmentShader: Rg,
    uniforms: E,
    depthTest: !1,
    depthWrite: !1,
    blending: Ht,
    toneMapped: !1
  }), M = new Nt({
    vertexShader: Sa,
    fragmentShader: "varying vec2 vUv;uniform sampler2D source;void main(){gl_FragColor=texture2D(source,vUv);}",
    uniforms: { source: { value: p[0].texture } },
    depthTest: !1,
    depthWrite: !1,
    blending: Ht,
    toneMapped: !1
  }), y = new ga(), b = new ka(), R = new Qi(2, 2), _ = new Jt(R, U);
  _.frustumCulled = !1, y.add(_);
  function T(ee, ve, Ne) {
    const w = E, Fe = ee.motion, Pe = ee.surface;
    w.phase.value = Ma(ve, n.duration) + Fe.phase, w.seed.value = n.seed % 1e4, w.aspect.value = n.aspect, w.pixelWidth.value = Math.max(n.aspect / a, 1 / o), w.opacity.value = ee.opacity, w.kind.value = ["linear", "radial", "mesh"].indexOf(ee.kind), w.blendMode.value = ["normal", "multiply", "screen", "overlay"].indexOf(
      ee.blend
    ), w.surfaceKind.value = Vn.indexOf(Pe.kind);
    for (const [F, H] of [
      ["startPoint", ee.start],
      ["endPoint", ee.end],
      ["center", ee.center],
      ["radius", ee.radius]
    ])
      w[F].value.set(H.x, H.y);
    w.pointCount.value = ee.points.length, ee.points.forEach((F, H) => {
      w.pointGeometry.value[H].set(F.x, F.y, F.radius, F.falloff);
      const j = F.rotation * Math.PI / 180;
      w.pointShape.value[H].set(
        F.radiusY,
        Math.cos(j),
        Math.sin(j),
        F.influence
      ), w.pointColors.value[H].copy(Cr(F.color, F.opacity));
    });
    const A = [...ee.stops].sort((F, H) => F.position - H.position);
    w.stopCount.value = A.length, A.forEach((F, H) => {
      w.stopColors.value[H].copy(Cr(F.color, F.opacity)), w.stopPositions.value[H] = F.position;
    }), w.motionA.value.set(Fe.spin, Fe.drift, Fe.wave, Fe.ripple), w.motionB.value.set(Fe.stir, Fe.scale, Fe.direction >= 0 ? 1 : -1, Fe.flow), w.patternSettings.value.set(Pe.ink, Pe.lineAngle * Math.PI / 180), w.textureA.value.set(Pe.grain, Pe.dither, Pe.glow, Pe.edge), w.textureB.value.set(
      Pe.halftoneMode === "dots" ? 1 : 0,
      Pe.dotSize,
      Pe.spacing,
      Pe.contrast
    ), w.tileSettings.value.set(Pe.minCell, Pe.maxCell, Pe.detail, Pe.blackCutoff), w.textureC.value.set(Pe.retention, Pe.gap, Pe.numerals ? 1 : 0, 0), w.brush.value.set(
      ee.interaction.radius,
      ee.interaction.strength,
      ee.interaction.decay
    );
    let g = wg(ee, ve, n.duration);
    if ((Ne == null ? void 0 : Ne.layerId) === ee.id) {
      const F = Ne.samples.filter((H) => Ne.time - H.time < ee.interaction.decay).slice(-16).map((H) => ({
        ...H,
        pressure: H.pressure * Math.exp(-(Ne.time - H.time) / ee.interaction.decay * 3)
      }));
      g = [...g.slice(0, 32 - F.length), ...F];
    }
    w.trailCount.value = g.length, g.forEach((F, H) => {
      w.trails.value[H].set(F.x, F.y, F.dx, F.dy), w.trailWeights.value[H] = F.pressure;
    });
  }
  let D = "2d", C = p[0];
  const P = new ga(), N = new Kt(38, 1, 0.01, 100);
  N.position.set(2.4, 1.5, 3.7), N.lookAt(0, 0, 0);
  const L = /* @__PURE__ */ new Map(), z = new At();
  let V = null, I = null, q = "smooth", W = !1, G;
  const Z = new Nt({
    uniforms: {
      ...Yg(),
      source: { value: p[0].texture },
      surfaceFrame: { value: 0 },
      viewport: { value: new De() },
      lit: { value: 0 },
      selection: { value: new Ke(-1, -1, 0, 0) },
      circle: { value: 0 },
      projection: { value: qn.Primitive },
      modelCenter: { value: new k() },
      modelScale: { value: new k() }
    },
    vertexShader: `attribute float wrapMode;
      ${qg}
      varying vec2 uvOut;
      varying vec3 norm;
      varying vec3 modelPoint;
      varying float surfaceMode;
      uniform vec3 modelCenter, modelScale;
      void main() {
        ${Kg}
        uvOut = uv;
        modelPoint = (position - modelCenter) * modelScale;
        surfaceMode = wrapMode;
        norm = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `varying vec2 uvOut;varying vec3 norm, modelPoint;varying float surfaceMode;
    uniform int projection;
    uniform float surfaceFrame; uniform vec2 viewport;
    uniform sampler2D source;uniform float lit,circle;uniform vec4 selection;
    ${uc}
    ${hc}
    ${Zg}
    void main(){
    vec2 mappedUV = projection == 0 ? mapObjectUV(uvOut, surfaceMode) : modelUV(modelPoint, uvOut, projection);
    vec4 c = texture2D(source, surfaceFrame > .5 ? gl_FragCoord.xy / viewport : mappedUV);
    vec3 visibleNormal = gl_FrontFacing ? normalize(norm) : -normalize(norm);
    c.rgb = shadeModelDetail(c.rgb, visibleNormal, lit);
    vec2 p=vec2(mappedUV.x,1.-mappedUV.y);vec2 edge=min(p-selection.xy,selection.xy+selection.zw-p);
    if(selection.z>0. && surfaceFrame<.5){
     float inward=min(edge.x,edge.y);
     if(circle>.5){
      vec2 local=2.*(p-selection.xy)/selection.zw-1.;
      inward=(1.-length(local))*.5*min(selection.z,selection.w);
     }
     if(inward>=0.&&inward<max(.0015,fwidth(inward)*1.5))c=vec4(1.);
    }
    // The print buffer already contains the front surface composite. Show its
    // transparent gaps against the same stage as the rest of the object view.
    if(surfaceFrame>.5)c=vec4(mix(vec3(.07,.08,.09),c.rgb,c.a),1.);
    gl_FragColor=c;}`,
    transparent: !0,
    side: nn,
    toneMapped: !1
  });
  Object.assign(Z.defaultAttributeValues, { detailCoordA: [0, 0, 0, 0], detailCoordB: [0, 0, 0, 0] });
  const pe = new Jt(
    z,
    Z
  );
  P.add(pe);
  function xe() {
    pe.geometry = (V == null ? void 0 : V.geometry) ?? z, !(!I || !V) && (Z.uniforms.projection.value = q === "uv" && V.hasUVs ? qn.Authored : I.projection, Z.uniforms.modelCenter.value.copy(I.center), Z.uniforms.modelScale.value.copy(I.inverseHalfSize));
  }
  const Ge = i.style.touchAction, ye = new hg(N, i);
  i.style.touchAction = Ge, ye.enabled = !1, ye.enablePan = !1, ye.enableDamping = !1, ye.minDistance = 2.1, ye.maxDistance = 8;
  const Be = new df();
  function Q() {
    return G ?? (G = Xg(u, E, se, t.onError)), G;
  }
  function J(ee) {
    T(ee, l, c);
  }
  function se() {
    if (!(r || s))
      if (u.setRenderTarget(null), D === "2d")
        _.material = M, M.uniforms.source.value = C.texture, u.render(y, b);
      else {
        N.aspect = a / o, N.zoom = Math.min(1, N.aspect), N.updateProjectionMatrix();
        const ee = Z.uniforms;
        ee.surfaceFrame.value = W ? 1 : 0, ee.viewport.value.set(a, o), ee.source.value = W ? Q().draw(n, N, a, o, J) : C.texture, u.setRenderTarget(null), u.setClearColor(new nt(0.07, 0.08, 0.09), 1), u.clear(!0, !0, !0), u.render(P, N);
      }
  }
  ye.addEventListener("change", se);
  function Te(ee = v) {
    const ve = Math.round(1024 * Math.min(1, n.aspect)), Ne = Math.round(1024 / Math.max(1, n.aspect));
    (ee.width !== ve || ee.height !== Ne) && ee.setSize(ve, Ne), E.field.value = p[0].texture, E.fieldPass.value = 1, _.material = U, u.setRenderTarget(ee), u.render(y, b), E.fieldPass.value = 0, E.field.value = ee.texture;
  }
  function oe(ee = 0, ve) {
    if (r || s) return;
    if (l = ee, c = ve ? { ...ve, samples: ve.samples.map((Fe) => ({ ...Fe })) } : void 0, E.pickMode.value = 0, W && D !== "2d") {
      const Fe = Q(), Pe = n.layers.some((A) => A.visible && A.opacity > 0 && Cc(A.surface.kind));
      Fe.selectGeometry(pe.geometry, D, Pe), Fe.updateFields(n, (A, g) => {
        J(A), Te(g);
      }), se();
      return;
    }
    let Ne = 0;
    u.setRenderTarget(p[0]);
    const w = n.background ? Cr(n.background) : new Ke(0, 0, 0, 0);
    u.setClearColor(new nt(w.x, w.y, w.z), w.w), u.clear(), _.material = U;
    for (const Fe of n.layers)
      !Fe.visible || Fe.opacity === 0 || (T(Fe, ee, ve), Fe.surface.kind === "tiles" && Te(), E.previous.value = p[Ne].texture, Ne = 1 - Ne, u.setRenderTarget(p[Ne]), u.render(y, b));
    C = p[Ne], se();
  }
  function Ie(ee, ve, Ne, w) {
    if (r || s || ![ee, ve].every(Number.isFinite) || ee < 0 || ee > 1 || ve < 0 || ve > 1)
      return null;
    const Fe = c, Pe = l;
    let g = n.background ? Cr(n.background).toArray() : [0, 0, 0, 0], F = null;
    const H = new Uint8Array(S * 4), j = new DataView(H.buffer), re = (K) => j.getFloat32(K * 4, !0), le = (K) => Array.from(H.subarray(K * 4, K * 4 + 4), (te) => te / 255);
    if (w && !(G != null && G.beginPick(w))) return null;
    try {
      for (const K of n.layers) {
        if (!K.visible || K.opacity === 0) continue;
        if (E.pickMode.value = 0, T(K, Pe, Fe), w && G) {
          if (!G.bindPickField(K.id)) continue;
          _.material = G.pickMaterial;
        } else
          K.surface.kind === "tiles" && Te(), _.material = U;
        E.pickUV.value.set(ee, ve), E.pickMode.value = 1, u.setRenderTarget(m), u.render(y, b), u.readRenderTargetPixels(m, 0, 0, S, 1, H);
        const te = le(0);
        if (g = Ag(g, te, K.opacity, K.blend), te[3] > 0 && (!Ne.layerId || Ne.layerId === K.id)) {
          const ce = Ar([
            ...te.slice(0, 3),
            te[3] * K.opacity
          ]);
          if (F = {
            layerId: K.id,
            color: Ar(g),
            layerColor: ce,
            position: w ? { x: re(24), y: re(25) } : { x: ee, y: ve }
          }, w && G) {
            const be = new Ke(re(1), re(2), re(3), re(4));
            G.rememberHit(K.id, be), be.w > 0 && (F.mark = K.surface.kind === "halftone" ? "circle" : "rectangle");
          } else re(3) > 0 && (F.bounds = {
            x: re(1),
            y: re(2),
            width: re(3),
            height: re(4)
          }, F.mark = K.surface.kind === "halftone" ? "circle" : "rectangle");
          if (K.kind === "mesh") {
            const be = K.points.map((ae, Ee) => ({
              pointId: ae.id,
              weight: re(8 + Ee)
            })), ue = be.reduce((ae, Ee) => ae + Ee.weight, 0);
            F.mesh = {
              position: { x: re(5), y: re(6) },
              color: Ar(le(7)),
              contributors: be.filter((ae) => ae.weight > 0).map((ae) => ({ pointId: ae.pointId, weight: ae.weight / ue })).sort((ae, Ee) => Ee.weight - ae.weight)
            };
          }
        }
      }
      return F && (F.color = Ar(g)), F;
    } finally {
      E.pickMode.value = 0, w ? se() : oe(Pe, Fe);
    }
  }
  function Je(ee, ve, Ne = {}) {
    return Ie(ee, ve, Ne);
  }
  function ze(ee, ve) {
    return N.updateMatrixWorld(), pe.updateMatrixWorld(), Be.setFromCamera(new De(ee * 2 - 1, 1 - ve * 2), N), Be;
  }
  function qe(ee, ve) {
    if (D === "2d") return { x: ee, y: ve };
    if (D === "custom" && !V) return null;
    const Ne = ze(ee, ve);
    if (W && G) {
      const A = G.intersect(Ne);
      return A ? G.texturePosition(A) : null;
    }
    const w = Ne.intersectObject(pe)[0];
    if (!(w != null && w.uv) || !w.face) return null;
    if (D === "custom" && I) {
      const A = pe.worldToLocal(w.point).sub(I.center).multiply(I.inverseHalfSize), g = dc(A, w.uv, Z.uniforms.projection.value);
      return { x: g.x, y: 1 - g.y };
    }
    const Fe = pe.geometry.getAttribute("wrapMode").getX(w.face.a), Pe = cc(w.uv.x, w.uv.y, Fe);
    return { x: Pe.x, y: 1 - Pe.y };
  }
  function it(ee, ve, Ne = {}) {
    if (r || s || ![ee, ve].every((Fe) => Fe >= 0 && Fe <= 1)) return null;
    if (D !== "2d" && W && G) {
      const Fe = G.intersect(ze(ee, ve));
      return Fe ? Ie(ee, ve, Ne, Fe) : null;
    }
    const w = qe(ee, ve);
    return w ? Je(w.x, w.y, Ne) : null;
  }
  function We(ee, ve) {
    a = Math.max(1, Math.min(d, Math.round(ee))), o = Math.max(1, Math.min(d, Math.round(ve))), !(i.width === a && i.height === o) && (u.setSize(a, o, !1), p.forEach((Ne) => Ne.setSize(a, o)));
  }
  const je = (ee) => {
    var ve;
    ee.preventDefault(), s = !0, (ve = t.onError) == null || ve.call(
      t,
      "Graphics were interrupted. Your project is safe; waiting for recovery."
    );
  }, dt = () => {
    var ee;
    s = !1, p.forEach((ve) => ve.setSize(a, o)), h.needsUpdate = !0, oe(l, c), (ee = t.onRestored) == null || ee.call(t);
  };
  return i.addEventListener("webglcontextlost", je), i.addEventListener("webglcontextrestored", dt), {
    canvas: i,
    maxSize: d,
    update(ee) {
      n = Un(ee);
    },
    resize: We,
    render: oe,
    sample: Je,
    sampleObject: it,
    texturePosition: qe,
    whenSurfaceReady: () => (G == null ? void 0 : G.whenReady()) ?? Promise.resolve(),
    setSurfacePrint(ee) {
      ee !== W && (G == null || G.highlight(!1), W = ee, ee || G == null || G.suspend(), D !== "2d" && oe(l, c));
    },
    setTextureDetail(ee) {
      Z.uniforms.detailStrength.value = kl.clamp(ee, 0, 1), D === "custom" && se();
    },
    /** Borrows the geometry. Its owner disposes it after replacing or detaching the model. */
    setImportedObject(ee, ve = "smooth") {
      (V == null ? void 0 : V.geometry) !== (ee == null ? void 0 : ee.geometry) && (G == null || G.forgetImported(ee == null ? void 0 : ee.geometry), I = ee ? fc(ee.geometry) : null), V = ee, q = ve, D === "custom" && (xe(), ml(Z.uniforms, ee == null ? void 0 : ee.detail), oe(l, c));
    },
    setView(ee) {
      if (D = ee, ee === "2d" ? G == null || G.suspend() : G == null || G.highlight(!1), ml(Z.uniforms, ee === "custom" ? V == null ? void 0 : V.detail : void 0), ye.enabled = ee !== "2d", i.style.touchAction = ee === "2d" ? Ge : "none", ee === "custom")
        xe();
      else if (ee !== "2d") {
        Z.uniforms.projection.value = qn.Primitive;
        let ve = L.get(ee);
        ve || (ve = Lg(ee), L.set(ee, ve)), pe.geometry = ve;
      }
      oe(l, c);
    },
    setLighting(ee) {
      Z.uniforms.lit.value = ee ? 1 : 0, se();
    },
    resetCamera() {
      N.position.set(2.4, 1.5, 3.7), N.lookAt(0, 0, 0), ye.target.set(0, 0, 0), ye.update(), se();
    },
    setHighlight(ee, ve) {
      G == null || G.highlight(!!ve), Z.uniforms.circle.value = ve === "circle" ? 1 : 0, Z.uniforms.selection.value.set(
        (ee == null ? void 0 : ee.x) ?? -1,
        (ee == null ? void 0 : ee.y) ?? -1,
        (ee == null ? void 0 : ee.width) ?? 0,
        (ee == null ? void 0 : ee.height) ?? 0
      ), se();
    },
    get lost() {
      return s;
    },
    readPixels() {
      const ee = new Uint8Array(a * o * 4);
      return u.getContext().readPixels(
        0,
        0,
        a,
        o,
        u.getContext().RGBA,
        u.getContext().UNSIGNED_BYTE,
        ee
      ), ee;
    },
    dispose() {
      r || (r = !0, i.removeEventListener("webglcontextlost", je), i.removeEventListener("webglcontextrestored", dt), p.forEach((ee) => ee.dispose()), v.dispose(), G == null || G.dispose(), m.dispose(), ye.removeEventListener("change", se), ye.dispose(), i.style.touchAction = Ge, L.forEach((ee) => ee.dispose()), pe.geometry = z, V = null, I = null, z.dispose(), Z.dispose(), h.dispose(), R.dispose(), U.dispose(), M.dispose(), u.dispose(), u.forceContextLoss());
    }
  };
}
const Qg = 3, jg = "free", e0 = "f0d55f6b-7700-4957-a0a1-e9f3fd158d50", t0 = "Chromatic code", n0 = 809, i0 = 1, r0 = 12, s0 = "#000000", a0 = [{ id: "96a04557-139d-4c99-ac7c-4598fa3ea40b", name: "Chromatic code", kind: "mesh", visible: !0, locked: !1, opacity: 1, blend: "normal", start: { x: 0.15, y: 0.8 }, end: { x: 0.85, y: 0.2 }, center: { x: 0.5, y: 0.5 }, radius: { x: 0.55, y: 0.55 }, stops: [{ id: "3906db3d-e6ab-4da3-b67f-5dff6071445e", color: "#11124b", opacity: 1, position: 0 }, { id: "c2ac9532-d69b-4a98-88fd-15826518ae04", color: "#eef2c1", opacity: 1, position: 1 }], points: [{ id: "c782b28d-7607-4165-b254-bd5cf7732b3b", x: 0.08, y: 0.1, color: "#4d22b3", radius: 0.4, radiusY: 0.4, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "8f13ef17-616a-4fb9-b71b-fe26d4a4cdcc", x: 0.4, y: 0.05, color: "#0061ff", radius: 0.3, radiusY: 0.3, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "99fb8afd-ddfd-4b7d-8ec8-f10191857f33", x: 0.7, y: 0.15, color: "#be38f3", radius: 0.32, radiusY: 0.32, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "a6daacc2-ed8b-4c1a-a910-9830f41a68ee", x: 0.95, y: 0.45, color: "#ff4013", radius: 0.3, radiusY: 0.3, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "35916021-8b3c-45c3-b14a-8dcd82fa8353", x: 0.75, y: 0.8, color: "#ffb43f", radius: 0.4, radiusY: 0.4, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "6d5e70c5-e4cc-4b26-b5ed-31099cde245f", x: 0.2, y: 0.85, color: "#9a244f", radius: 0.35, radiusY: 0.35, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "fa30c1f9-25ae-4d23-b9f7-68dd0ae5e8f7", x: 0.1, y: 0.5, color: "#000000", radius: 0.45, radiusY: 0.45, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "1ab32aa0-4e30-4aad-8714-d8ea7f2e259a", x: 0.52, y: 0.5, color: "#000000", radius: 0.5, radiusY: 0.5, influence: 1, rotation: 0, falloff: 5, opacity: 1 }, { id: "bd5f65db-ff08-47e9-a5ed-173c5d9a80dc", x: 0.95, y: 0.98, color: "#000000", radius: 0.35, radiusY: 0.35, influence: 1, rotation: 0, falloff: 5, opacity: 1 }], motion: { spin: 0, drift: 0.15, wave: 0.12, ripple: 0, stir: 0.12, flow: 0.75, scale: 4, direction: 1, phase: 0 }, interaction: { radius: 0.27, strength: 0.8, decay: 1 }, surface: { kind: "tiles", halftoneMode: "dots", dotSize: 0.84, grain: 0, dither: 1, glow: 0, edge: 0, minCell: 4, maxCell: 32, detail: 0.9, blackCutoff: 0.14, spacing: 6, contrast: 0.55, retention: 0.85, gap: 1.3, numerals: !0 }, gesture: [] }], Mc = {
  version: Qg,
  variation: jg,
  id: e0,
  name: t0,
  seed: n0,
  aspect: i0,
  duration: r0,
  background: s0,
  layers: a0
}, mi = [
  { name: "Afterglow", colors: ["#23285c", "#8a9fbb", "#f0b598", "#e36944"] },
  { name: "Tidal", colors: ["#101a32", "#297d91", "#a5d6c5", "#e9e0a3"] },
  { name: "Orchid", colors: ["#291d4a", "#8d63ac", "#e597c5", "#f3dbc3"] },
  { name: "Solar", colors: ["#341739", "#c63c3a", "#f4a34d", "#f7e4b8"] },
  { name: "Electric", colors: ["#11124b", "#5358ec", "#95e4cb", "#eef2c1"] },
  { name: "Graphite", colors: ["#111315", "#50545a", "#a3a4a1", "#f0eee5"] }
];
function o0(i, e) {
  i.points.forEach((t, n) => t.color = e[n % e.length]), i.stops.forEach(
    (t, n) => t.color = e[Math.round(n / (i.stops.length - 1) * (e.length - 1))]
  );
}
const l0 = [
  {
    name: "Afterglow",
    description: "A slow conversation in color",
    colors: mi[0].colors,
    setup: () => {
    }
  },
  {
    name: "Undertow",
    description: "Pull a current through the field",
    colors: mi[1].colors,
    setup: (i) => {
      i.motion.stir = 0.65, i.motion.wave = 0.18, i.motion.drift = 0.2;
    }
  },
  {
    name: "Orbit",
    description: "Color turning around a quiet center",
    colors: mi[2].colors,
    setup: (i) => {
      i.motion.spin = 0.7, i.motion.stir = 0, i.motion.drift = 0.18;
    }
  },
  {
    name: "Soft signal",
    description: "A field of color, printed in dots",
    colors: mi[2].colors,
    setup: (i) => {
      i.surface.kind = "halftone", i.surface.spacing = 18, i.surface.dotSize = 0.9, i.surface.contrast = 0.64, i.surface.retention = 1, i.surface.grain = 0, i.surface.edge = 0, i.motion.drift = 0.3, i.motion.stir = 0.15;
    }
  },
  {
    name: "Chromatic code",
    description: "A mosaic of little signals",
    colors: Mc.layers[0].points.map((i) => i.color),
    setup: () => {
    }
  },
  {
    name: "Daybreak",
    description: "A simple horizon, softly moving",
    colors: mi[3].colors,
    setup: (i) => {
      i.kind = "linear", i.motion = { ...i.motion, stir: 0, drift: 0, wave: 0.12 }, i.stops = [
        { ...i.stops[0], color: "#23285c" },
        { ...i.stops[1], color: "#f4b893" }
      ];
    }
  },
  {
    name: "Pulse",
    description: "Ripples from a luminous center",
    colors: mi[1].colors,
    setup: (i) => {
      i.kind = "radial", i.motion.stir = 0, i.motion.drift = 0, i.motion.ripple = 0.45;
    }
  }
];
function Yt(i, e, t, n, r, s = 0, a = 1, o = 2) {
  return { id: rn(), x: i, y: e, color: t, radius: n, radiusY: r, rotation: s, influence: a, falloff: o, opacity: 1 };
}
function c0(i) {
  const e = xl();
  e.aspect = 3 / 4, e.variation = "bounded", e.name = i ? "Ember Window" : "Spectral Window";
  const t = e.layers[0];
  t.name = e.name, t.surface = { ...t.surface, grain: 6e-3, glow: 0.025, edge: 0 }, t.motion = { ...t.motion, drift: 0, stir: 0, wave: 0.021, scale: 1.6 };
  const n = i ? {
    crown: "#516c87",
    upper: "#809bb1",
    mist: "#b5b4ad",
    center: "#ff8e43",
    lower: "#f56347",
    foot: "#f15c9c",
    left: "#def57b",
    right: "#d9eb5b",
    rim: "#322638"
  } : {
    crown: "#111734",
    upper: "#304c77",
    mist: "#38bed5",
    center: "#c0dfb7",
    lower: "#ed57cc",
    foot: "#dc277c",
    left: "#d9f575",
    right: "#dded68",
    rim: "#0a0b21"
  };
  return t.points = [
    Yt(0.48, 0.035, n.crown, 0.75, 0.14, -1, 1.4),
    Yt(0.46, 0.18, n.upper, 0.69, 0.16, -2),
    Yt(0.54, i ? 0.28 : 0.365, n.mist, 0.69, i ? 0.09 : 0.16, 2),
    Yt(0.45, i ? 0.48 : 0.57, n.center, 0.72, i ? 0.24 : 0.115, -2, 1.1),
    Yt(0.55, i ? 0.68 : 0.77, n.lower, 0.68, 0.2, 2),
    Yt(0.49, 0.95, n.foot, 0.7, 0.16, -1, 1.2),
    Yt(0.053, 0.52, n.left, 0.038, 0.62, -0.6, 3.3, 2.7),
    Yt(0.953, 0.58, n.right, 0.032, 0.59, 0.5, 3.1, 2.7),
    Yt(7e-3, 0.5, n.rim, 0.021, 0.95, 0, 6, 3),
    Yt(0.993, 0.52, n.rim, 0.018, 0.97, 0, 6, 3),
    Yt(0.47, 9e-3, n.rim, 0.66, 0.03, 0, i ? 0.85 : 3.3),
    Yt(0.51, 0.995, n.rim, 0.65, 0.026, 0, i ? 0.8 : 1.6)
  ], e;
}
const gl = [
  ...l0.map((i, e) => {
    const t = xl();
    return t.name = i.name, t.seed = 421 + e * 97, o0(t.layers[0], i.colors), i.setup(t.layers[0]), t.layers[0].name = i.name, i.name === "Soft signal" && (t.background = "#11101e"), i.name === "Chromatic code" && Object.assign(t, Un(Mc)), {
      id: i.name.toLowerCase().replace(/ /g, "-"),
      name: i.name,
      description: i.description,
      colors: i.colors,
      document: t
    };
  }),
  ...[!1, !0].map((i) => {
    const e = c0(i);
    return {
      id: i ? "ember-window" : "spectral-window",
      name: e.name,
      description: i ? "A coral field held in luminous edges" : "Cyan, lime, and magenta in a soft dark frame",
      colors: [...new Set(e.layers[0].points.map((t) => t.color))],
      document: e
    };
  })
], d0 = (i) => {
  const e = typeof i == "number" ? gl[i] : gl.find((t) => t.id === i);
  if (!e) throw Error("Unknown preset.");
  return Ml(e.document);
}, u0 = "gradient-studio-v1";
function f0() {
  return new Promise((i, e) => {
    const t = indexedDB.open(u0, 2);
    t.onupgradeneeded = () => {
      for (const n of ["projects", "presets", "meta", "handoffs", "backups"])
        t.result.objectStoreNames.contains(n) || t.result.createObjectStore(n);
    }, t.onsuccess = () => i(t.result), t.onerror = () => e(
      Error(
        "Browser storage is unavailable. Export a project file to keep your work."
      )
    );
  });
}
async function Wi(i, e, t) {
  const n = await f0();
  return new Promise((r, s) => {
    const a = n.transaction(i, e);
    let o;
    const l = t(a.objectStore(i));
    l.onsuccess = () => o = l.result, a.oncomplete = () => {
      n.close(), r(o);
    }, a.onerror = () => {
      n.close(), s(
        Error(
          "Could not save to browser storage. Export your project for backup."
        )
      );
    }, a.onabort = () => {
      n.close(), s(Error("Storage operation was interrupted."));
    };
  });
}
async function Sc(i) {
  const e = Un(i);
  if (Ic(i)) {
    const t = JSON.stringify(i), n = await Wi("backups", "readonly", (o) => o.get(e.id));
    if (n && JSON.stringify(n.original) === t) return e;
    const r = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)), s = Array.from(new Uint8Array(r), (o) => o.toString(16).padStart(2, "0")).join("");
    await Wi("backups", "readonly", (o) => o.getKey(s)) || await Wi(
      "backups",
      "readwrite",
      (o) => o.put({ id: s, name: e.name, original: Ti(i) }, s)
    );
  }
  return e;
}
async function h0(i) {
  const e = rn(), t = await Sc(i);
  return await Wi(
    "handoffs",
    "readwrite",
    (n) => n.put({ document: t, created: Date.now() }, e)
  ), e;
}
async function p0(i) {
  const e = await Wi(
    "handoffs",
    "readonly",
    (t) => t.get(i)
  );
  if (!e)
    throw Error(
      "This studio handoff is unavailable in this browser. Import a project file instead."
    );
  return Ml(await Sc(e.document));
}
async function m0(i, e, t, n) {
  let r = { document: Un(e.document) }, s = 0, a = null, o = 0, l = [], c = [], u = null;
  const d = xc(i, r.document, { onError: n }), f = () => performance.now() / 1e3;
  function p() {
    const M = i.getBoundingClientRect();
    d.resize(
      M.width * Math.min(devicePixelRatio, 1.5),
      M.height * Math.min(devicePixelRatio, 1.5)
    );
  }
  const v = new ResizeObserver(p);
  v.observe(i), i.style.touchAction = "none";
  function S(M) {
    const y = i.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (M.clientX - y.left) / y.width)),
      y: Math.min(1, Math.max(0, (M.clientY - y.top) / y.height))
    };
  }
  function m(M) {
    M.button !== 0 || !r.document.layers.length || (i.setPointerCapture(M.pointerId), a = Ti(r.document), o = f(), u = S(M), l = [{ ...u, t: 0, pressure: M.pressure || 0.5, active: !0 }]);
  }
  function h(M) {
    if (!a || !u) return;
    const y = S(M), b = Math.min(0.92, (f() - o) / r.document.duration);
    c.push({
      ...y,
      dx: y.x - u.x,
      dy: y.y - u.y,
      pressure: M.pressure || 0.5,
      time: f()
    }), c = c.slice(-24), l.length < 3600 && l.push({ ...y, t: b, pressure: M.pressure || 0.5, active: !0 }), u = y;
  }
  function E() {
    if (!a) return;
    const M = a;
    if (a = null, u = null, l.length < 2) return;
    const y = Ti(r.document);
    y.layers[0].gesture = l, r = { document: y }, d.update(y), s = 0, c = [], t(y, M);
  }
  function U() {
    a = null, u = null, l = [], c = [];
  }
  return i.addEventListener("pointerdown", m), i.addEventListener("pointermove", h), i.addEventListener("pointerup", E), i.addEventListener("pointercancel", U), p(), {
    update(M) {
      var b, R;
      const y = Un(M.document);
      ((b = y.layers[0]) == null ? void 0 : b.id) !== ((R = r.document.layers[0]) == null ? void 0 : R.id) && U(), r = { document: y }, d.update(y);
    },
    render(M, y) {
      var R;
      y && (s += M), c = c.filter((_) => f() - _.time < 3);
      const b = (R = r.document.layers[0]) == null ? void 0 : R.id;
      d.render(s, b ? { layerId: b, samples: c, time: f() } : void 0);
    },
    dispose() {
      v.disconnect(), i.removeEventListener("pointerdown", m), i.removeEventListener("pointermove", h), i.removeEventListener("pointerup", E), i.removeEventListener("pointercancel", U), d.dispose();
    }
  };
}
function g0(i, e, t = {}) {
  var C;
  let n = Un(e), r = 0, s = t.autoplay ?? !matchMedia("(prefers-reduced-motion: reduce)").matches, a = !0, o = !1, l = 0, c = 0;
  const u = window.document.createElement("canvas");
  u.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y", i.appendChild(u);
  let d;
  try {
    d = xc(u, n, { onError: t.onError });
  } catch (P) {
    throw u.remove(), P;
  }
  let f = (C = n.layers.at(-1)) == null ? void 0 : C.id, p = [], v;
  const S = () => performance.now() / 1e3;
  function m() {
    d.render(r, f ? { layerId: f, samples: p, time: S() } : void 0);
  }
  function h() {
    const P = i.getBoundingClientRect(), N = Math.min(t.pixelRatio ?? devicePixelRatio, 2);
    d.resize(P.width * N, P.height * N), m();
  }
  const E = new ResizeObserver(h);
  E.observe(i);
  const U = new IntersectionObserver((P) => {
    a = P[0].isIntersecting, l = 0;
  });
  U.observe(i);
  const M = () => {
    l = 0;
  };
  window.document.addEventListener("visibilitychange", M);
  function y(P) {
    if (o) return;
    const N = l ? Math.min((P - l) / 1e3, 0.1) : 0;
    l = P, a && !window.document.hidden && (s && (r += N), (s && n.layers.length || p.length) && (p = p.filter((L) => S() - L.time < 3), m())), c = requestAnimationFrame(y);
  }
  function b(P, N, L = 0.5, z = !0, V = f) {
    if (!(!V || !n.layers.some((I) => I.id === V) || ![P, N, L].every(Number.isFinite))) {
      if (P = Math.max(0, Math.min(1, P)), N = Math.max(0, Math.min(1, N)), L = Math.max(0, Math.min(1, L)), f = V, !z) {
        v = void 0;
        return;
      }
      v && p.push({
        x: P,
        y: N,
        dx: P - v.x,
        dy: N - v.y,
        pressure: L,
        time: S()
      }), v = { x: P, y: N }, p = p.slice(-32), m();
    }
  }
  const R = (P) => {
    if (!P.buttons) return;
    const N = u.getBoundingClientRect();
    b(
      (P.clientX - N.left) / N.width,
      (P.clientY - N.top) / N.height,
      P.pressure || 0.5
    );
  }, _ = () => {
    v = void 0;
  };
  t.pointer !== !1 && (u.addEventListener("pointermove", R), u.addEventListener("pointerup", _), u.addEventListener("pointerleave", _));
  const T = matchMedia("(prefers-reduced-motion: reduce)"), D = () => {
    T.matches && (s = !1);
  };
  return T.addEventListener("change", D), h(), c = requestAnimationFrame(y), {
    update(P) {
      var N;
      n = Un(P), d.update(n), n.layers.some((L) => L.id === f) || (f = (N = n.layers.at(-1)) == null ? void 0 : N.id, p = [], v = void 0), m();
    },
    play() {
      s = !0, l = 0;
    },
    pause() {
      s = !1, m();
    },
    seek(P) {
      if (!Number.isFinite(P)) throw Error("Seek time must be finite.");
      r = Math.max(0, P), p = [], m();
    },
    restart() {
      r = 0, p = [], m();
    },
    getDocument() {
      return Ti(n);
    },
    pointer: b,
    sample(P, N, L) {
      return d.sample(P, N, L);
    },
    renderAt(P) {
      if (!Number.isFinite(P)) throw Error("Render time must be finite.");
      r = Math.max(0, P), d.render(r);
    },
    destroy() {
      o || (o = !0, cancelAnimationFrame(c), E.disconnect(), U.disconnect(), window.document.removeEventListener("visibilitychange", M), T.removeEventListener("change", D), u.removeEventListener("pointermove", R), u.removeEventListener("pointerup", _), u.removeEventListener("pointerleave", _), d.dispose(), u.remove());
    }
  };
}
export {
  Lc as blankDocument,
  m0 as createGalleryEngine,
  g0 as createGradient,
  h0 as createHandoff,
  xc as createRenderer,
  d0 as fromPreset,
  gl as presets,
  p0 as readHandoff,
  xl as startingDocument,
  Un as validateDocument
};
