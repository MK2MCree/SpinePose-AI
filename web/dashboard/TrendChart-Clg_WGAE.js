import { i as e, n as t, t as n } from "./jsx-runtime-DmeuOqXR.js";
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/node_modules/tslib/tslib.es6.js
var r = function(e, t) {
	return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
	}, r(e, t);
};
function i(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
	r(e, t);
	function n() {
		this.constructor = e;
	}
	e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/env.js
var a = function() {
	function e() {
		this.firefox = !1, this.ie = !1, this.edge = !1, this.newEdge = !1, this.weChat = !1;
	}
	return e;
}(), o = new (function() {
	function e() {
		this.browser = new a(), this.node = !1, this.wxa = !1, this.worker = !1, this.svgSupported = !1, this.touchEventsSupported = !1, this.pointerEventsSupported = !1, this.domSupported = !1, this.transformSupported = !1, this.transform3dSupported = !1, this.hasGlobalWindow = typeof window < "u";
	}
	return e;
}())();
typeof wx == "object" && typeof wx.getSystemInfoSync == "function" ? (o.wxa = !0, o.touchEventsSupported = !0) : typeof document > "u" && typeof self < "u" ? o.worker = !0 : !o.hasGlobalWindow || "Deno" in window || typeof navigator < "u" && typeof navigator.userAgent == "string" && navigator.userAgent.indexOf("Node.js") > -1 ? (o.node = !0, o.svgSupported = !0) : s(navigator.userAgent, o);
function s(e, t) {
	var n = t.browser, r = e.match(/Firefox\/([\d.]+)/), i = e.match(/MSIE\s([\d.]+)/) || e.match(/Trident\/.+?rv:(([\d.]+))/), a = e.match(/Edge?\/([\d.]+)/), o = /micromessenger/i.test(e);
	if (r && (n.firefox = !0, n.version = r[1]), i && (n.ie = !0, n.version = i[1]), a && (n.edge = !0, n.version = a[1], n.newEdge = +a[1].split(".")[0] > 18), o && (n.weChat = !0), t.svgSupported = typeof SVGRect < "u", t.touchEventsSupported = "ontouchstart" in window && !n.ie && !n.edge, t.pointerEventsSupported = "onpointerdown" in window && (n.edge || n.ie && +n.version >= 11), t.domSupported = typeof document < "u") {
		var s = document.documentElement.style;
		t.transform3dSupported = (n.ie && "transition" in s || n.edge || "WebKitCSSMatrix" in window && "m11" in new WebKitCSSMatrix() || "MozPerspective" in s) && !("OTransition" in s), t.transformSupported = t.transform3dSupported || n.ie && +n.version >= 9;
	}
}
var c = "12px sans-serif", l = 20, u = 100, d = "007LLmW'55;N0500LLLLLLLLLL00NNNLzWW\\\\WQb\\0FWLg\\bWb\\WQ\\WrWWQ000CL5LLFLL0LL**F*gLLLL5F0LF\\FFF5.5N";
function f(e) {
	var t = {};
	if (typeof JSON > "u") return t;
	for (var n = 0; n < e.length; n++) {
		var r = String.fromCharCode(n + 32);
		t[r] = (e.charCodeAt(n) - l) / u;
	}
	return t;
}
var p = f(d), m = {
	createCanvas: function() {
		return typeof document < "u" && document.createElement("canvas");
	},
	measureText: (function() {
		var e, t;
		return function(n, r) {
			if (!e) {
				var i = m.createCanvas();
				e = i && i.getContext("2d");
			}
			if (e) return t !== r && (t = e.font = r || "12px sans-serif"), e.measureText(n);
			n ||= "", r ||= "12px sans-serif";
			var a = /((?:\d+)?\.?\d*)px/.exec(r), o = a && +a[1] || 12, s = 0;
			if (r.indexOf("mono") >= 0) s = o * n.length;
			else for (var c = 0; c < n.length; c++) {
				var l = p[n[c]];
				s += l == null ? o : l * o;
			}
			return { width: s };
		};
	})(),
	loadImage: function(e, t, n) {
		var r = new Image();
		return r.onload = t, r.onerror = n, r.src = e, r;
	},
	getTime: function() {
		return Date.now ? Date.now() : +/* @__PURE__ */ new Date();
	}
}, h = re([
	"Function",
	"RegExp",
	"Date",
	"Error",
	"CanvasGradient",
	"CanvasPattern",
	"Image",
	"Canvas"
], function(e, t) {
	return e["[object " + t + "]"] = !0, e;
}, {}), g = re([
	"Int8",
	"Uint8",
	"Uint8Clamped",
	"Int16",
	"Uint16",
	"Int32",
	"Uint32",
	"Float32",
	"Float64"
], function(e, t) {
	return e["[object " + t + "Array]"] = !0, e;
}, {}), _ = Object.prototype.toString, v = Array.prototype, y = v.forEach, b = v.filter, x = v.slice, S = v.map, C = function() {}.constructor, w = C ? C.prototype : null, T = "__proto__", E = 2311, D = 2 ** 53 - 1;
function O() {
	return E >= D && (E = 0), E++;
}
function k() {
	var e = [...arguments];
	typeof console < "u" && console.error.apply(console, e);
}
function A(e) {
	if (typeof e != "object" || !e) return e;
	var t = e, n = _.call(e);
	if (n === "[object Array]") {
		if (!Se(e)) {
			t = [];
			for (var r = 0, i = e.length; r < i; r++) t[r] = A(e[r]);
		}
	} else if (g[n]) {
		if (!Se(e)) {
			var a = e.constructor;
			if (a.from) t = a.from(e);
			else {
				t = new a(e.length);
				for (var r = 0, i = e.length; r < i; r++) t[r] = e[r];
			}
		}
	} else if (!h[n] && !Se(e) && !de(e)) for (var o in t = {}, e) e.hasOwnProperty(o) && o !== T && (t[o] = A(e[o]));
	return t;
}
function j(e, t, n) {
	if (!W(t) || !W(e)) return n ? A(t) : e;
	for (var r in t) if (t.hasOwnProperty(r) && r !== T) {
		var i = e[r], a = t[r];
		W(a) && W(i) && !V(a) && !V(i) && !de(a) && !de(i) && !le(a) && !le(i) && !Se(a) && !Se(i) ? j(i, a, n) : (n || !(r in e)) && (e[r] = A(t[r]));
	}
	return e;
}
function M(e, t) {
	if (Object.assign) Object.assign(e, t);
	else for (var n in t) t.hasOwnProperty(n) && n !== T && (e[n] = t[n]);
	return e;
}
function ee(e, t, n) {
	e ||= {};
	for (var r = 0; r < n.length; r++) {
		var i = n[r];
		e[i] = t[i];
	}
	return e;
}
function N(e, t, n) {
	for (var r = R(t), i = 0, a = r.length; i < a; i++) {
		var o = r[i];
		(n ? t[o] != null : e[o] == null) && (e[o] = t[o]);
	}
	return e;
}
m.createCanvas;
function P(e, t) {
	if (e) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
	}
	return -1;
}
function te(e, t) {
	var n = e.prototype;
	function r() {}
	for (var i in r.prototype = t.prototype, e.prototype = new r(), n) n.hasOwnProperty(i) && (e.prototype[i] = n[i]);
	e.prototype.constructor = e, e.superClass = t;
}
function F(e, t, n) {
	if (e = "prototype" in e ? e.prototype : e, t = "prototype" in t ? t.prototype : t, Object.getOwnPropertyNames) for (var r = Object.getOwnPropertyNames(t), i = 0; i < r.length; i++) {
		var a = r[i];
		a !== "constructor" && (n ? t[a] != null : e[a] == null) && (e[a] = t[a]);
	}
	else N(e, t, n);
}
function ne(e) {
	return !e || typeof e == "string" ? !1 : typeof e.length == "number";
}
function I(e, t, n) {
	if (e && t) if (e.forEach && e.forEach === y) e.forEach(t, n);
	else if (e.length === +e.length) for (var r = 0, i = e.length; r < i; r++) t.call(n, e[r], r, e);
	else for (var a in e) e.hasOwnProperty(a) && t.call(n, e[a], a, e);
}
function L(e, t, n) {
	if (!e) return [];
	if (!t) return ge(e);
	if (e.map && e.map === S) return e.map(t, n);
	for (var r = [], i = 0, a = e.length; i < a; i++) r.push(t.call(n, e[i], i, e));
	return r;
}
function re(e, t, n, r) {
	if (e && t) {
		for (var i = 0, a = e.length; i < a; i++) n = t.call(r, n, e[i], i, e);
		return n;
	}
}
function ie(e, t, n) {
	if (!e) return [];
	if (!t) return ge(e);
	if (e.filter && e.filter === b) return e.filter(t, n);
	for (var r = [], i = 0, a = e.length; i < a; i++) t.call(n, e[i], i, e) && r.push(e[i]);
	return r;
}
function ae(e, t, n) {
	if (e && t) {
		for (var r = 0, i = e.length; r < i; r++) if (t.call(n, e[r], r, e)) return e[r];
	}
}
function R(e) {
	if (!e) return [];
	if (Object.keys) return Object.keys(e);
	var t = [];
	for (var n in e) e.hasOwnProperty(n) && t.push(n);
	return t;
}
function oe(e, t) {
	var n = [...arguments].slice(2);
	return function() {
		return e.apply(t, n.concat(x.call(arguments)));
	};
}
var z = w && H(w.bind) ? w.call.bind(w.bind) : oe;
function B(e) {
	var t = [...arguments].slice(1);
	return function() {
		return e.apply(this, t.concat(x.call(arguments)));
	};
}
function V(e) {
	return Array.isArray ? Array.isArray(e) : _.call(e) === "[object Array]";
}
function H(e) {
	return typeof e == "function";
}
function U(e) {
	return typeof e == "string";
}
function se(e) {
	return _.call(e) === "[object String]";
}
function ce(e) {
	return typeof e == "number";
}
function W(e) {
	var t = typeof e;
	return t === "function" || !!e && t === "object";
}
function le(e) {
	return !!h[_.call(e)];
}
function ue(e) {
	return !!g[_.call(e)];
}
function de(e) {
	return typeof e == "object" && typeof e.nodeType == "number" && typeof e.ownerDocument == "object";
}
function fe(e) {
	return e.colorStops != null;
}
function pe(e) {
	return e !== e;
}
function me() {
	for (var e = [...arguments], t = 0, n = e.length; t < n; t++) if (e[t] != null) return e[t];
}
function G(e, t) {
	return e ?? t;
}
function he(e, t, n) {
	return e ?? t ?? n;
}
function ge(e) {
	var t = [...arguments].slice(1);
	return x.apply(e, t);
}
function _e(e) {
	if (typeof e == "number") return [
		e,
		e,
		e,
		e
	];
	var t = e.length;
	return t === 2 ? [
		e[0],
		e[1],
		e[0],
		e[1]
	] : t === 3 ? [
		e[0],
		e[1],
		e[2],
		e[1]
	] : e;
}
function ve(e, t) {
	if (!e) throw Error(t);
}
function ye(e) {
	return e == null ? null : typeof e.trim == "function" ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
}
var be = "__ec_primitive__";
function xe(e) {
	e[be] = !0;
}
function Se(e) {
	return e[be];
}
var Ce = function() {
	function e() {
		this.data = {};
	}
	return e.prototype.delete = function(e) {
		var t = this.has(e);
		return t && delete this.data[e], t;
	}, e.prototype.has = function(e) {
		return this.data.hasOwnProperty(e);
	}, e.prototype.get = function(e) {
		return this.data[e];
	}, e.prototype.set = function(e, t) {
		return this.data[e] = t, this;
	}, e.prototype.keys = function() {
		return R(this.data);
	}, e.prototype.forEach = function(e) {
		var t = this.data;
		for (var n in t) t.hasOwnProperty(n) && e(t[n], n);
	}, e;
}(), we = typeof Map == "function";
function Te() {
	return we ? /* @__PURE__ */ new Map() : new Ce();
}
var Ee = function() {
	function e(t) {
		var n = V(t);
		this.data = Te();
		var r = this;
		t instanceof e ? t.each(i) : t && I(t, i);
		function i(e, t) {
			n ? r.set(e, t) : r.set(t, e);
		}
	}
	return e.prototype.hasKey = function(e) {
		return this.data.has(e);
	}, e.prototype.get = function(e) {
		return this.data.get(e);
	}, e.prototype.set = function(e, t) {
		return this.data.set(e, t), t;
	}, e.prototype.each = function(e, t) {
		this.data.forEach(function(n, r) {
			e.call(t, n, r);
		});
	}, e.prototype.keys = function() {
		var e = this.data.keys();
		return we ? Array.from(e) : e;
	}, e.prototype.removeKey = function(e) {
		this.data.delete(e);
	}, e;
}();
function K(e) {
	return new Ee(e);
}
function De(e, t) {
	for (var n = new e.constructor(e.length + t.length), r = 0; r < e.length; r++) n[r] = e[r];
	for (var i = e.length, r = 0; r < t.length; r++) n[r + i] = t[r];
	return n;
}
function Oe(e, t) {
	var n;
	if (Object.create) n = Object.create(e);
	else {
		var r = function() {};
		r.prototype = e, n = new r();
	}
	return t && M(n, t), n;
}
function ke(e, t) {
	return e.hasOwnProperty(t);
}
function Ae() {}
var je = 180 / Math.PI, Me = function(e, t) {
	return Me = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
	}, Me(e, t);
};
function Ne(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
	Me(e, t);
	function n() {
		this.constructor = e;
	}
	e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/vector.js
function Pe(e, t) {
	return e ??= 0, t ??= 0, [e, t];
}
function Fe(e) {
	return [e[0], e[1]];
}
function Ie(e, t, n) {
	return e[0] = t, e[1] = n, e;
}
function Le(e, t, n) {
	return e[0] = t[0] + n[0], e[1] = t[1] + n[1], e;
}
function Re(e, t, n) {
	return e[0] = t[0] - n[0], e[1] = t[1] - n[1], e;
}
function ze(e) {
	return Math.sqrt(Be(e));
}
function Be(e) {
	return e[0] * e[0] + e[1] * e[1];
}
function Ve(e, t, n) {
	return e[0] = t[0] * n, e[1] = t[1] * n, e;
}
function He(e, t) {
	var n = ze(t);
	return n === 0 ? (e[0] = 0, e[1] = 0) : (e[0] = t[0] / n, e[1] = t[1] / n), e;
}
function Ue(e, t) {
	return Math.sqrt((e[0] - t[0]) * (e[0] - t[0]) + (e[1] - t[1]) * (e[1] - t[1]));
}
var We = Ue;
function Ge(e, t) {
	return (e[0] - t[0]) * (e[0] - t[0]) + (e[1] - t[1]) * (e[1] - t[1]);
}
var Ke = Ge;
function qe(e, t, n) {
	var r = t[0], i = t[1];
	return e[0] = n[0] * r + n[2] * i + n[4], e[1] = n[1] * r + n[3] * i + n[5], e;
}
function Je(e, t, n) {
	return e[0] = Math.min(t[0], n[0]), e[1] = Math.min(t[1], n[1]), e;
}
function Ye(e, t, n) {
	return e[0] = Math.max(t[0], n[0]), e[1] = Math.max(t[1], n[1]), e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/mixin/Draggable.js
var Xe = function() {
	function e(e, t) {
		this.target = e, this.topTarget = t && t.topTarget;
	}
	return e;
}(), Ze = function() {
	function e(e) {
		this.handler = e, e.on("mousedown", this._dragStart, this), e.on("mousemove", this._drag, this), e.on("mouseup", this._dragEnd, this);
	}
	return e.prototype._dragStart = function(e) {
		for (var t = e.target; t && !t.draggable;) t = t.parent || t.__hostTarget;
		t && (this._draggingTarget = t, t.dragging = !0, this._x = e.offsetX, this._y = e.offsetY, this.handler.dispatchToElement(new Xe(t, e), "dragstart", e.event));
	}, e.prototype._drag = function(e) {
		var t = this._draggingTarget;
		if (t) {
			var n = e.offsetX, r = e.offsetY, i = n - this._x, a = r - this._y;
			this._x = n, this._y = r, t.drift(i, a, e), this.handler.dispatchToElement(new Xe(t, e), "drag", e.event);
			var o = this.handler.findHover(n, r, t).target, s = this._dropTarget;
			this._dropTarget = o, t !== o && (s && o !== s && this.handler.dispatchToElement(new Xe(s, e), "dragleave", e.event), o && o !== s && this.handler.dispatchToElement(new Xe(o, e), "dragenter", e.event));
		}
	}, e.prototype._dragEnd = function(e) {
		var t = this._draggingTarget;
		t && (t.dragging = !1), this.handler.dispatchToElement(new Xe(t, e), "dragend", e.event), this._dropTarget && this.handler.dispatchToElement(new Xe(this._dropTarget, e), "drop", e.event), this._draggingTarget = null, this._dropTarget = null;
	}, e;
}(), Qe = function() {
	function e(e) {
		e && (this._$eventProcessor = e);
	}
	return e.prototype.on = function(e, t, n, r) {
		this._$handlers ||= {};
		var i = this._$handlers;
		if (typeof t == "function" && (r = n, n = t, t = null), !n || !e) return this;
		var a = this._$eventProcessor;
		t != null && a && a.normalizeQuery && (t = a.normalizeQuery(t)), i[e] || (i[e] = []);
		for (var o = 0; o < i[e].length; o++) if (i[e][o].h === n) return this;
		var s = {
			h: n,
			query: t,
			ctx: r || this,
			callAtLast: n.zrEventfulCallAtLast
		}, c = i[e].length - 1, l = i[e][c];
		return l && l.callAtLast ? i[e].splice(c, 0, s) : i[e].push(s), this;
	}, e.prototype.isSilent = function(e) {
		var t = this._$handlers;
		return !t || !t[e] || !t[e].length;
	}, e.prototype.off = function(e, t) {
		var n = this._$handlers;
		if (!n) return this;
		if (!e) return this._$handlers = {}, this;
		if (t) {
			if (n[e]) {
				for (var r = [], i = 0, a = n[e].length; i < a; i++) n[e][i].h !== t && r.push(n[e][i]);
				n[e] = r;
			}
			n[e] && n[e].length === 0 && delete n[e];
		} else delete n[e];
		return this;
	}, e.prototype.trigger = function(e) {
		var t = [...arguments].slice(1);
		if (!this._$handlers) return this;
		var n = this._$handlers[e], r = this._$eventProcessor;
		if (n) for (var i = t.length, a = n.length, o = 0; o < a; o++) {
			var s = n[o];
			if (!(r && r.filter && s.query != null && !r.filter(e, s.query))) switch (i) {
				case 0:
					s.h.call(s.ctx);
					break;
				case 1:
					s.h.call(s.ctx, t[0]);
					break;
				case 2:
					s.h.call(s.ctx, t[0], t[1]);
					break;
				default:
					s.h.apply(s.ctx, t);
					break;
			}
		}
		return r && r.afterTrigger && r.afterTrigger(e), this;
	}, e.prototype.triggerWithContext = function(e) {
		var t = [...arguments].slice(1);
		if (!this._$handlers) return this;
		var n = this._$handlers[e], r = this._$eventProcessor;
		if (n) for (var i = t.length, a = t[i - 1], o = n.length, s = 0; s < o; s++) {
			var c = n[s];
			if (!(r && r.filter && c.query != null && !r.filter(e, c.query))) switch (i) {
				case 0:
					c.h.call(a);
					break;
				case 1:
					c.h.call(a, t[0]);
					break;
				case 2:
					c.h.call(a, t[0], t[1]);
					break;
				default:
					c.h.apply(a, t.slice(1, i - 1));
					break;
			}
		}
		return r && r.afterTrigger && r.afterTrigger(e), this;
	}, e;
}(), $e = Math.log(2);
function et(e, t, n, r, i, a) {
	var o = r + "-" + i, s = e.length;
	if (a.hasOwnProperty(o)) return a[o];
	if (t === 1) {
		var c = Math.round(Math.log((1 << s) - 1 & ~i) / $e);
		return e[n][c];
	}
	for (var l = r | 1 << n, u = n + 1; r & 1 << u;) u++;
	for (var d = 0, f = 0, p = 0; f < s; f++) {
		var m = 1 << f;
		m & i || (d += (p % 2 ? -1 : 1) * e[n][f] * et(e, t - 1, u, l, i | m, a), p++);
	}
	return a[o] = d, d;
}
function tt(e, t) {
	var n = [
		[
			e[0],
			e[1],
			1,
			0,
			0,
			0,
			-t[0] * e[0],
			-t[0] * e[1]
		],
		[
			0,
			0,
			0,
			e[0],
			e[1],
			1,
			-t[1] * e[0],
			-t[1] * e[1]
		],
		[
			e[2],
			e[3],
			1,
			0,
			0,
			0,
			-t[2] * e[2],
			-t[2] * e[3]
		],
		[
			0,
			0,
			0,
			e[2],
			e[3],
			1,
			-t[3] * e[2],
			-t[3] * e[3]
		],
		[
			e[4],
			e[5],
			1,
			0,
			0,
			0,
			-t[4] * e[4],
			-t[4] * e[5]
		],
		[
			0,
			0,
			0,
			e[4],
			e[5],
			1,
			-t[5] * e[4],
			-t[5] * e[5]
		],
		[
			e[6],
			e[7],
			1,
			0,
			0,
			0,
			-t[6] * e[6],
			-t[6] * e[7]
		],
		[
			0,
			0,
			0,
			e[6],
			e[7],
			1,
			-t[7] * e[6],
			-t[7] * e[7]
		]
	], r = {}, i = et(n, 8, 0, 0, 0, r);
	if (i !== 0) {
		for (var a = [], o = 0; o < 8; o++) for (var s = 0; s < 8; s++) a[s] ?? (a[s] = 0), a[s] += ((o + s) % 2 ? -1 : 1) * et(n, 7, +(o === 0), 1 << o, 1 << s, r) / i * t[o];
		return function(e, t, n) {
			var r = t * a[6] + n * a[7] + 1;
			e[0] = (t * a[0] + n * a[1] + a[2]) / r, e[1] = (t * a[3] + n * a[4] + a[5]) / r;
		};
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/dom.js
var nt = "___zrEVENTSAVED", rt = [];
function it(e, t, n, r, i) {
	return ot(rt, t, r, i, !0) && ot(e, n, rt[0], rt[1]);
}
function at(e, t) {
	e && n(e), t && n(t);
	function n(e) {
		var t = e[nt];
		t && (t.clearMarkers && t.clearMarkers(), delete e[nt]);
	}
}
function ot(e, t, n, r, i) {
	if (t.getBoundingClientRect && o.domSupported && !lt(t)) {
		var a = t[nt] || (t[nt] = {}), s = ct(st(t, a), a, i);
		if (s) return s(e, n, r), !0;
	}
	return !1;
}
function st(e, t) {
	var n = t.markers;
	if (n) return n;
	n = t.markers = [];
	for (var r = ["left", "right"], i = ["top", "bottom"], a = 0; a < 4; a++) {
		var o = document.createElement("div"), s = o.style, c = a % 2, l = (a >> 1) % 2;
		s.cssText = [
			"position: absolute",
			"visibility: hidden",
			"padding: 0",
			"margin: 0",
			"border-width: 0",
			"user-select: none",
			"width:0",
			"height:0",
			r[c] + ":0",
			i[l] + ":0",
			r[1 - c] + ":auto",
			i[1 - l] + ":auto",
			""
		].join("!important;"), e.appendChild(o), n.push(o);
	}
	return t.clearMarkers = function() {
		I(n, function(e) {
			e.parentNode && e.parentNode.removeChild(e);
		});
	}, n;
}
function ct(e, t, n) {
	for (var r = n ? "invTrans" : "trans", i = t[r], a = t.srcCoords, o = [], s = [], c = !0, l = 0; l < 4; l++) {
		var u = e[l].getBoundingClientRect(), d = 2 * l, f = u.left, p = u.top;
		o.push(f, p), c = c && a && f === a[d] && p === a[d + 1], s.push(e[l].offsetLeft, e[l].offsetTop);
	}
	return c && i ? i : (t.srcCoords = o, t[r] = n ? tt(s, o) : tt(o, s));
}
function lt(e) {
	return e.nodeName.toUpperCase() === "CANVAS";
}
var ut = /([&<>"'])/g, dt = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function ft(e) {
	return e == null ? "" : (e + "").replace(ut, function(e, t) {
		return dt[t];
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/event.js
var pt = /^(?:mouse|pointer|contextmenu|drag|drop)|click/, mt = [], ht = o.browser.firefox && +o.browser.version.split(".")[0] < 39;
function gt(e, t, n, r) {
	return n ||= {}, r ? _t(e, t, n) : ht && t.layerX != null && t.layerX !== t.offsetX ? (n.zrX = t.layerX, n.zrY = t.layerY) : t.offsetX == null ? _t(e, t, n) : (n.zrX = t.offsetX, n.zrY = t.offsetY), n;
}
function _t(e, t, n) {
	if (o.domSupported && e.getBoundingClientRect) {
		var r = t.clientX, i = t.clientY;
		if (lt(e)) {
			var a = e.getBoundingClientRect();
			n.zrX = r - a.left, n.zrY = i - a.top;
			return;
		} else if (ot(mt, e, r, i)) {
			n.zrX = mt[0], n.zrY = mt[1];
			return;
		}
	}
	n.zrX = n.zrY = 0;
}
function vt(e) {
	return e || window.event;
}
function yt(e, t, n) {
	if (t = vt(t), t.zrX != null) return t;
	var r = t.type;
	if (r && r.indexOf("touch") >= 0) {
		var i = r === "touchend" ? t.changedTouches[0] : t.targetTouches[0];
		i && gt(e, i, t, n);
	} else {
		gt(e, t, t, n);
		var a = bt(t);
		t.zrDelta = a ? a / 120 : -(t.detail || 0) / 3;
	}
	var o = t.button;
	return t.which == null && o !== void 0 && pt.test(t.type) && (t.which = o & 1 ? 1 : o & 2 ? 3 : o & 4 ? 2 : 0), t;
}
function bt(e) {
	var t = e.wheelDelta;
	if (t) return t;
	var n = e.deltaX, r = e.deltaY;
	if (n == null || r == null) return t;
	var i = Math.abs(r === 0 ? n : r), a = r > 0 ? -1 : r < 0 ? 1 : n > 0 ? -1 : 1;
	return 3 * i * a;
}
function xt(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function St(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Ct = function(e) {
	e.preventDefault(), e.stopPropagation(), e.cancelBubble = !0;
};
function wt(e) {
	return e.which === 2 || e.which === 3;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/GestureMgr.js
var Tt = function() {
	function e() {
		this._track = [];
	}
	return e.prototype.recognize = function(e, t, n) {
		return this._doTrack(e, t, n), this._recognize(e);
	}, e.prototype.clear = function() {
		return this._track.length = 0, this;
	}, e.prototype._doTrack = function(e, t, n) {
		var r = e.touches;
		if (r) {
			for (var i = {
				points: [],
				touches: [],
				target: t,
				event: e
			}, a = 0, o = r.length; a < o; a++) {
				var s = r[a], c = gt(n, s, {});
				i.points.push([c.zrX, c.zrY]), i.touches.push(s);
			}
			this._track.push(i);
		}
	}, e.prototype._recognize = function(e) {
		for (var t in Ot) if (Ot.hasOwnProperty(t)) {
			var n = Ot[t](this._track, e);
			if (n) return n;
		}
	}, e;
}();
function Et(e) {
	var t = e[1][0] - e[0][0], n = e[1][1] - e[0][1];
	return Math.sqrt(t * t + n * n);
}
function Dt(e) {
	return [(e[0][0] + e[1][0]) / 2, (e[0][1] + e[1][1]) / 2];
}
var Ot = { pinch: function(e, t) {
	var n = e.length;
	if (n) {
		var r = (e[n - 1] || {}).points, i = (e[n - 2] || {}).points || r;
		if (i && i.length > 1 && r && r.length > 1) {
			var a = Et(r) / Et(i);
			!isFinite(a) && (a = 1), t.pinchScale = a;
			var o = Dt(r);
			return t.pinchX = o[0], t.pinchY = o[1], {
				type: "pinch",
				target: e[0].target,
				event: t
			};
		}
	}
} };
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/matrix.js
function kt() {
	return [
		1,
		0,
		0,
		1,
		0,
		0
	];
}
function At(e) {
	return e[0] = 1, e[1] = 0, e[2] = 0, e[3] = 1, e[4] = 0, e[5] = 0, e;
}
function jt(e, t) {
	return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], e[4] = t[4], e[5] = t[5], e;
}
function Mt(e, t, n) {
	var r = t[0] * n[0] + t[2] * n[1], i = t[1] * n[0] + t[3] * n[1], a = t[0] * n[2] + t[2] * n[3], o = t[1] * n[2] + t[3] * n[3], s = t[0] * n[4] + t[2] * n[5] + t[4], c = t[1] * n[4] + t[3] * n[5] + t[5];
	return e[0] = r, e[1] = i, e[2] = a, e[3] = o, e[4] = s, e[5] = c, e;
}
function Nt(e, t, n) {
	return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], e[4] = t[4] + n[0], e[5] = t[5] + n[1], e;
}
function Pt(e, t, n, r) {
	r === void 0 && (r = [0, 0]);
	var i = t[0], a = t[2], o = t[4], s = t[1], c = t[3], l = t[5], u = Math.sin(n), d = Math.cos(n);
	return e[0] = i * d + s * u, e[1] = -i * u + s * d, e[2] = a * d + c * u, e[3] = -a * u + d * c, e[4] = d * (o - r[0]) + u * (l - r[1]) + r[0], e[5] = d * (l - r[1]) - u * (o - r[0]) + r[1], e;
}
function Ft(e, t, n) {
	var r = n[0], i = n[1];
	return e[0] = t[0] * r, e[1] = t[1] * i, e[2] = t[2] * r, e[3] = t[3] * i, e[4] = t[4] * r, e[5] = t[5] * i, e;
}
function It(e, t) {
	var n = t[0], r = t[2], i = t[4], a = t[1], o = t[3], s = t[5], c = n * o - a * r;
	return c ? (c = 1 / c, e[0] = o * c, e[1] = -a * c, e[2] = -r * c, e[3] = n * c, e[4] = (r * s - o * i) * c, e[5] = (a * i - n * s) * c, e) : null;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/Point.js
var Lt = function() {
	function e(e, t) {
		this.x = e || 0, this.y = t || 0;
	}
	return e.prototype.copy = function(e) {
		return this.x = e.x, this.y = e.y, this;
	}, e.prototype.clone = function() {
		return new e(this.x, this.y);
	}, e.prototype.set = function(e, t) {
		return this.x = e, this.y = t, this;
	}, e.prototype.equal = function(e) {
		return e.x === this.x && e.y === this.y;
	}, e.prototype.add = function(e) {
		return this.x += e.x, this.y += e.y, this;
	}, e.prototype.scale = function(e) {
		this.x *= e, this.y *= e;
	}, e.prototype.scaleAndAdd = function(e, t) {
		this.x += e.x * t, this.y += e.y * t;
	}, e.prototype.sub = function(e) {
		return this.x -= e.x, this.y -= e.y, this;
	}, e.prototype.dot = function(e) {
		return this.x * e.x + this.y * e.y;
	}, e.prototype.len = function() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}, e.prototype.lenSquare = function() {
		return this.x * this.x + this.y * this.y;
	}, e.prototype.normalize = function() {
		var e = this.len();
		return this.x /= e, this.y /= e, this;
	}, e.prototype.distance = function(e) {
		var t = this.x - e.x, n = this.y - e.y;
		return Math.sqrt(t * t + n * n);
	}, e.prototype.distanceSquare = function(e) {
		var t = this.x - e.x, n = this.y - e.y;
		return t * t + n * n;
	}, e.prototype.negate = function() {
		return this.x = -this.x, this.y = -this.y, this;
	}, e.prototype.transform = function(e) {
		if (e) {
			var t = this.x, n = this.y;
			return this.x = e[0] * t + e[2] * n + e[4], this.y = e[1] * t + e[3] * n + e[5], this;
		}
	}, e.prototype.toArray = function(e) {
		return e[0] = this.x, e[1] = this.y, e;
	}, e.prototype.fromArray = function(e) {
		this.x = e[0], this.y = e[1];
	}, e.set = function(e, t, n) {
		e.x = t, e.y = n;
	}, e.copy = function(e, t) {
		e.x = t.x, e.y = t.y;
	}, e.len = function(e) {
		return Math.sqrt(e.x * e.x + e.y * e.y);
	}, e.lenSquare = function(e) {
		return e.x * e.x + e.y * e.y;
	}, e.dot = function(e, t) {
		return e.x * t.x + e.y * t.y;
	}, e.add = function(e, t, n) {
		e.x = t.x + n.x, e.y = t.y + n.y;
	}, e.sub = function(e, t, n) {
		e.x = t.x - n.x, e.y = t.y - n.y;
	}, e.scale = function(e, t, n) {
		e.x = t.x * n, e.y = t.y * n;
	}, e.scaleAndAdd = function(e, t, n, r) {
		e.x = t.x + n.x * r, e.y = t.y + n.y * r;
	}, e.lerp = function(e, t, n, r) {
		var i = 1 - r;
		e.x = i * t.x + r * n.x, e.y = i * t.y + r * n.y;
	}, e;
}(), Rt = Math.min, zt = Math.max, Bt = Math.abs, Vt = ["x", "y"], Ht = ["width", "height"], Ut = new Lt(), Wt = new Lt(), Gt = new Lt(), Kt = new Lt(), qt = an(), Jt = qt.minTv, Yt = qt.maxTv, Xt = [0, 0], q = function() {
	function e(e, t, n, r) {
		Zt(this, e, t, n, r);
	}
	return e.set = function(e, t, n, r, i) {
		return r < 0 && (t += r, r = -r), i < 0 && (n += i, i = -i), e.x = t, e.y = n, e.width = r, e.height = i, e;
	}, e.prototype.union = function(e) {
		var t = Rt(e.x, this.x), n = Rt(e.y, this.y);
		isFinite(this.x) && isFinite(this.width) ? this.width = zt(e.x + e.width, this.x + this.width) - t : this.width = e.width, isFinite(this.y) && isFinite(this.height) ? this.height = zt(e.y + e.height, this.y + this.height) - n : this.height = e.height, this.x = t, this.y = n;
	}, e.prototype.applyTransform = function(t) {
		e.applyTransform(this, this, t);
	}, e.prototype.calculateTransform = function(e) {
		return $t(kt(), this, e);
	}, e.prototype.intersect = function(t, n, r) {
		return e.intersect(this, t, n, r);
	}, e.intersect = function(t, n, r, i) {
		r && Lt.set(r, 0, 0);
		var a = i && i.outIntersectRect || null, o = i && i.clamp;
		if (a && (a.x = a.y = a.width = a.height = NaN), !t || !n) return !1;
		t instanceof e || (t = Zt(en, t.x, t.y, t.width, t.height)), n instanceof e || (n = Zt(tn, n.x, n.y, n.width, n.height));
		var s = !!r;
		qt.reset(i, s);
		var c = qt.touchThreshold, l = t.x + c, u = t.x + t.width - c, d = t.y + c, f = t.y + t.height - c, p = n.x + c, m = n.x + n.width - c, h = n.y + c, g = n.y + n.height - c;
		if (l > u || d > f || p > m || h > g) return !1;
		var _ = !(u < p || m < l || f < h || g < d);
		return (s || a) && (Xt[0] = Infinity, Xt[1] = 0, rn(l, u, p, m, 0, s, a, o), rn(d, f, h, g, 1, s, a, o), s && Lt.copy(r, _ ? qt.useDir ? qt.dirMinTv : Jt : Yt)), _;
	}, e.contain = function(e, t, n) {
		return t >= e.x && t <= e.x + e.width && n >= e.y && n <= e.y + e.height;
	}, e.prototype.contain = function(t, n) {
		return e.contain(this, t, n);
	}, e.prototype.clone = function() {
		return new e(this.x, this.y, this.width, this.height);
	}, e.prototype.copy = function(e) {
		Qt(this, e);
	}, e.prototype.plain = function() {
		return {
			x: this.x,
			y: this.y,
			width: this.width,
			height: this.height
		};
	}, e.prototype.isFinite = function() {
		return isFinite(this.x) && isFinite(this.y) && isFinite(this.width) && isFinite(this.height);
	}, e.prototype.isZero = function() {
		return this.width === 0 || this.height === 0;
	}, e.create = function(t) {
		return new e(t ? t.x : 0, t ? t.y : 0, t ? t.width : 0, t ? t.height : 0);
	}, e.copy = function(e, t) {
		return e.x = t.x, e.y = t.y, e.width = t.width, e.height = t.height, e;
	}, e.applyTransform = function(e, t, n) {
		if (!n) {
			e !== t && Qt(e, t);
			return;
		}
		if (n[1] < 1e-5 && n[1] > -1e-5 && n[2] < 1e-5 && n[2] > -1e-5) {
			var r = n[0], i = n[3], a = n[4], o = n[5];
			e.x = t.x * r + a, e.y = t.y * i + o, e.width = t.width * r, e.height = t.height * i, e.width < 0 && (e.x += e.width, e.width = -e.width), e.height < 0 && (e.y += e.height, e.height = -e.height);
			return;
		}
		Ut.x = Gt.x = t.x, Ut.y = Kt.y = t.y, Wt.x = Kt.x = t.x + t.width, Wt.y = Gt.y = t.y + t.height, Ut.transform(n), Kt.transform(n), Wt.transform(n), Gt.transform(n), e.x = Rt(Ut.x, Wt.x, Gt.x, Kt.x), e.y = Rt(Ut.y, Wt.y, Gt.y, Kt.y);
		var s = zt(Ut.x, Wt.x, Gt.x, Kt.x), c = zt(Ut.y, Wt.y, Gt.y, Kt.y);
		e.width = s - e.x, e.height = c - e.y;
	}, e.calculateTransform = function(e, t, n) {
		var r = n.width / t.width, i = n.height / t.height;
		return e = At(e || []), Nt(e, e, Ie(nn, -t.x, -t.y)), Ft(e, e, Ie(nn, r, i)), Nt(e, e, Ie(nn, n.x, n.y)), e;
	}, e;
}();
q.create;
var Zt = q.set, Qt = q.copy, $t = q.calculateTransform;
q.applyTransform, q.contain;
var en = new q(0, 0, 0, 0), tn = new q(0, 0, 0, 0), nn = [];
function rn(e, t, n, r, i, a, o, s) {
	var c = Bt(t - n), l = Bt(r - e), u = Rt(c, l), d = Vt[i], f = Vt[1 - i], p = Ht[i];
	t < n || r < e ? c < l ? (a && (Yt[d] = -c), s && (o[d] = t, o[p] = 0)) : (a && (Yt[d] = l), s && (o[d] = e, o[p] = 0)) : (o && (o[d] = zt(e, n), o[p] = Rt(t, r) - o[d]), a && (u < Xt[0] || qt.useDir) && (Xt[0] = Rt(u, Xt[0]), (c < l || !qt.bidirectional) && (Jt[d] = c, Jt[f] = 0, qt.useDir && qt.calcDirMTV()), (c >= l || !qt.bidirectional) && (Jt[d] = -l, Jt[f] = 0, qt.useDir && qt.calcDirMTV())));
}
function an() {
	var e = 0, t = new Lt(), n = new Lt(), r = {
		minTv: new Lt(),
		maxTv: new Lt(),
		useDir: !1,
		dirMinTv: new Lt(),
		touchThreshold: 0,
		bidirectional: !0,
		negativeSize: !1,
		reset: function(i, a) {
			r.touchThreshold = 0, i && i.touchThreshold != null && (r.touchThreshold = zt(0, i.touchThreshold)), r.negativeSize = !1, a && (r.minTv.set(Infinity, Infinity), r.maxTv.set(0, 0), r.useDir = !1, i && i.direction != null && (r.useDir = !0, r.dirMinTv.copy(r.minTv), n.copy(r.minTv), e = i.direction, r.bidirectional = i.bidirectional == null || !!i.bidirectional, r.bidirectional || t.set(Math.cos(e), Math.sin(e))));
		},
		calcDirMTV: function() {
			var a = r.minTv, o = r.dirMinTv, s = a.y * a.y + a.x * a.x, c = Math.sin(e), l = Math.cos(e), u = c * a.y + l * a.x;
			if (i(u)) {
				i(a.x) && i(a.y) && o.set(0, 0);
				return;
			}
			if (n.x = s * l / u, n.y = s * c / u, i(n.x) && i(n.y)) {
				o.set(0, 0);
				return;
			}
			(r.bidirectional || t.dot(n) > 0) && n.len() < o.len() && o.copy(n);
		}
	};
	function i(e) {
		return Bt(e) < 1e-10;
	}
	return r;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/Handler.js
var on = "silent";
function sn(e, t, n) {
	return {
		type: e,
		event: n,
		target: t.target,
		topTarget: t.topTarget,
		cancelBubble: !1,
		offsetX: n.zrX,
		offsetY: n.zrY,
		gestureEvent: n.gestureEvent,
		pinchX: n.pinchX,
		pinchY: n.pinchY,
		pinchScale: n.pinchScale,
		wheelDelta: n.zrDelta,
		zrByTouch: n.zrByTouch,
		which: n.which,
		stop: cn
	};
}
function cn() {
	Ct(this.event);
}
var ln = function(e) {
	Ne(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.handler = null, t;
	}
	return t.prototype.dispose = function() {}, t.prototype.setCursor = function() {}, t;
}(Qe), un = function() {
	function e(e, t) {
		this.x = e, this.y = t;
	}
	return e;
}(), dn = [
	"click",
	"dblclick",
	"mousewheel",
	"mouseout",
	"mouseup",
	"mousedown",
	"mousemove",
	"contextmenu"
], fn = new q(0, 0, 0, 0), pn = function(e) {
	Ne(t, e);
	function t(t, n, r, i, a) {
		var o = e.call(this) || this;
		return o._hovered = new un(0, 0), o.storage = t, o.painter = n, o.painterRoot = i, o._pointerSize = a, r ||= new ln(), o.proxy = null, o.setHandlerProxy(r), o._draggingMgr = new Ze(o), o;
	}
	return t.prototype.setHandlerProxy = function(e) {
		this.proxy && this.proxy.dispose(), e && (I(dn, function(t) {
			e.on && e.on(t, this[t], this);
		}, this), e.handler = this), this.proxy = e;
	}, t.prototype.mousemove = function(e) {
		var t = e.zrX, n = e.zrY, r = gn(this, t, n), i = this._hovered, a = i.target;
		a && !a.__zr && (i = this.findHover(i.x, i.y), a = i.target);
		var o = this._hovered = r ? new un(t, n) : this.findHover(t, n), s = o.target, c = this.proxy;
		c.setCursor && c.setCursor(s ? s.cursor : "default"), a && s !== a && this.dispatchToElement(i, "mouseout", e), this.dispatchToElement(o, "mousemove", e), s && s !== a && this.dispatchToElement(o, "mouseover", e);
	}, t.prototype.mouseout = function(e) {
		var t = e.zrEventControl;
		t !== "only_globalout" && this.dispatchToElement(this._hovered, "mouseout", e), t !== "no_globalout" && this.trigger("globalout", {
			type: "globalout",
			event: e
		});
	}, t.prototype.resize = function() {
		this._hovered = new un(0, 0);
	}, t.prototype.dispatch = function(e, t) {
		var n = this[e];
		n && n.call(this, t);
	}, t.prototype.dispose = function() {
		this.proxy.dispose(), this.storage = null, this.proxy = null, this.painter = null;
	}, t.prototype.setCursorStyle = function(e) {
		var t = this.proxy;
		t.setCursor && t.setCursor(e);
	}, t.prototype.dispatchToElement = function(e, t, n) {
		e ||= {};
		var r = e.target;
		if (!(r && r.silent)) {
			for (var i = "on" + t, a = sn(t, e, n); r && (r[i] && (a.cancelBubble = !!r[i].call(r, a)), r.trigger(t, a), r = r.__hostTarget ? r.__hostTarget : r.parent, !a.cancelBubble););
			a.cancelBubble || (this.trigger(t, a), this.painter && this.painter.eachOtherLayer && this.painter.eachOtherLayer(function(e) {
				typeof e[i] == "function" && e[i].call(e, a), e.trigger && e.trigger(t, a);
			}));
		}
	}, t.prototype.findHover = function(e, t, n) {
		var r = this.storage.getDisplayList(), i = new un(e, t);
		if (hn(r, i, e, t, n), this._pointerSize && !i.target) {
			for (var a = [], o = this._pointerSize, s = o / 2, c = new q(e - s, t - s, o, o), l = r.length - 1; l >= 0; l--) {
				var u = r[l];
				u !== n && !u.ignore && !u.ignoreCoarsePointer && (!u.parent || !u.parent.ignoreCoarsePointer) && (fn.copy(u.getBoundingRect()), u.transform && fn.applyTransform(u.transform), fn.intersect(c) && a.push(u));
			}
			if (a.length) {
				for (var d = 4, f = Math.PI / 12, p = Math.PI * 2, m = 0; m < s; m += d) for (var h = 0; h < p; h += f) if (hn(a, i, e + m * Math.cos(h), t + m * Math.sin(h), n), i.target) return i;
			}
		}
		return i;
	}, t.prototype.processGesture = function(e, t) {
		this._gestureMgr ||= new Tt();
		var n = this._gestureMgr;
		t === "start" && n.clear();
		var r = n.recognize(e, this.findHover(e.zrX, e.zrY, null).target, this.proxy.dom);
		if (t === "end" && n.clear(), r) {
			var i = r.type;
			e.gestureEvent = i;
			var a = new un();
			a.target = r.target, this.dispatchToElement(a, i, r.event);
		}
	}, t;
}(Qe);
I([
	"click",
	"mousedown",
	"mouseup",
	"mousewheel",
	"dblclick",
	"contextmenu"
], function(e) {
	pn.prototype[e] = function(t) {
		var n = t.zrX, r = t.zrY, i = gn(this, n, r), a, o;
		if ((e !== "mouseup" || !i) && (a = this.findHover(n, r), o = a.target), e === "mousedown") this._downEl = o, this._downPoint = [t.zrX, t.zrY], this._upEl = o;
		else if (e === "mouseup") this._upEl = o;
		else if (e === "click") {
			if (this._downEl !== this._upEl || !this._downPoint || We(this._downPoint, [t.zrX, t.zrY]) > 4) return;
			this._downPoint = null;
		}
		this.dispatchToElement(a, e, t);
	};
});
function mn(e, t, n) {
	if (e[e.rectHover ? "rectContain" : "contain"](t, n)) {
		for (var r = e, i = void 0, a = !1; r;) {
			if (r.ignoreClip && (a = !0), !a) {
				var o = r.getClipPath();
				if (o && !o.contain(t, n)) return !1;
			}
			r.silent && (i = !0);
			var s = r.__hostTarget;
			r = s ? r.ignoreHostSilent ? null : s : r.parent;
		}
		return i ? on : !0;
	}
	return !1;
}
function hn(e, t, n, r, i) {
	for (var a = e.length - 1; a >= 0; a--) {
		var o = e[a], s = void 0;
		if (o !== i && !o.ignore && (s = mn(o, n, r)) && (!t.topTarget && (t.topTarget = o), s !== on)) {
			t.target = o;
			break;
		}
	}
}
function gn(e, t, n) {
	var r = e.painter;
	return t < 0 || t > r.getWidth() || n < 0 || n > r.getHeight();
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/timsort.js
var _n = 32, vn = 7;
function yn(e) {
	for (var t = 0; e >= _n;) t |= e & 1, e >>= 1;
	return e + t;
}
function bn(e, t, n, r) {
	var i = t + 1;
	if (i === n) return 1;
	if (r(e[i++], e[t]) < 0) {
		for (; i < n && r(e[i], e[i - 1]) < 0;) i++;
		xn(e, t, i);
	} else for (; i < n && r(e[i], e[i - 1]) >= 0;) i++;
	return i - t;
}
function xn(e, t, n) {
	for (n--; t < n;) {
		var r = e[t];
		e[t++] = e[n], e[n--] = r;
	}
}
function Sn(e, t, n, r, i) {
	for (r === t && r++; r < n; r++) {
		for (var a = e[r], o = t, s = r, c; o < s;) c = o + s >>> 1, i(a, e[c]) < 0 ? s = c : o = c + 1;
		var l = r - o;
		switch (l) {
			case 3: e[o + 3] = e[o + 2];
			case 2: e[o + 2] = e[o + 1];
			case 1:
				e[o + 1] = e[o];
				break;
			default: for (; l > 0;) e[o + l] = e[o + l - 1], l--;
		}
		e[o] = a;
	}
}
function Cn(e, t, n, r, i, a) {
	var o = 0, s = 0, c = 1;
	if (a(e, t[n + i]) > 0) {
		for (s = r - i; c < s && a(e, t[n + i + c]) > 0;) o = c, c = (c << 1) + 1, c <= 0 && (c = s);
		c > s && (c = s), o += i, c += i;
	} else {
		for (s = i + 1; c < s && a(e, t[n + i - c]) <= 0;) o = c, c = (c << 1) + 1, c <= 0 && (c = s);
		c > s && (c = s);
		var l = o;
		o = i - c, c = i - l;
	}
	for (o++; o < c;) {
		var u = o + (c - o >>> 1);
		a(e, t[n + u]) > 0 ? o = u + 1 : c = u;
	}
	return c;
}
function wn(e, t, n, r, i, a) {
	var o = 0, s = 0, c = 1;
	if (a(e, t[n + i]) < 0) {
		for (s = i + 1; c < s && a(e, t[n + i - c]) < 0;) o = c, c = (c << 1) + 1, c <= 0 && (c = s);
		c > s && (c = s);
		var l = o;
		o = i - c, c = i - l;
	} else {
		for (s = r - i; c < s && a(e, t[n + i + c]) >= 0;) o = c, c = (c << 1) + 1, c <= 0 && (c = s);
		c > s && (c = s), o += i, c += i;
	}
	for (o++; o < c;) {
		var u = o + (c - o >>> 1);
		a(e, t[n + u]) < 0 ? c = u : o = u + 1;
	}
	return c;
}
function Tn(e, t) {
	var n = vn, r, i, a = 0, o = [];
	r = [], i = [];
	function s(e, t) {
		r[a] = e, i[a] = t, a += 1;
	}
	function c() {
		for (; a > 1;) {
			var e = a - 2;
			if (e >= 1 && i[e - 1] <= i[e] + i[e + 1] || e >= 2 && i[e - 2] <= i[e] + i[e - 1]) i[e - 1] < i[e + 1] && e--;
			else if (i[e] > i[e + 1]) break;
			u(e);
		}
	}
	function l() {
		for (; a > 1;) {
			var e = a - 2;
			e > 0 && i[e - 1] < i[e + 1] && e--, u(e);
		}
	}
	function u(n) {
		var o = r[n], s = i[n], c = r[n + 1], l = i[n + 1];
		i[n] = s + l, n === a - 3 && (r[n + 1] = r[n + 2], i[n + 1] = i[n + 2]), a--;
		var u = wn(e[c], e, o, s, 0, t);
		o += u, s -= u, s !== 0 && (l = Cn(e[o + s - 1], e, c, l, l - 1, t), l !== 0 && (s <= l ? d(o, s, c, l) : f(o, s, c, l)));
	}
	function d(r, i, a, s) {
		var c = 0;
		for (c = 0; c < i; c++) o[c] = e[r + c];
		var l = 0, u = a, d = r;
		if (e[d++] = e[u++], --s === 0) {
			for (c = 0; c < i; c++) e[d + c] = o[l + c];
			return;
		}
		if (i === 1) {
			for (c = 0; c < s; c++) e[d + c] = e[u + c];
			e[d + s] = o[l];
			return;
		}
		for (var f = n, p, m, h;;) {
			p = 0, m = 0, h = !1;
			do
				if (t(e[u], o[l]) < 0) {
					if (e[d++] = e[u++], m++, p = 0, --s === 0) {
						h = !0;
						break;
					}
				} else if (e[d++] = o[l++], p++, m = 0, --i === 1) {
					h = !0;
					break;
				}
			while ((p | m) < f);
			if (h) break;
			do {
				if (p = wn(e[u], o, l, i, 0, t), p !== 0) {
					for (c = 0; c < p; c++) e[d + c] = o[l + c];
					if (d += p, l += p, i -= p, i <= 1) {
						h = !0;
						break;
					}
				}
				if (e[d++] = e[u++], --s === 0) {
					h = !0;
					break;
				}
				if (m = Cn(o[l], e, u, s, 0, t), m !== 0) {
					for (c = 0; c < m; c++) e[d + c] = e[u + c];
					if (d += m, u += m, s -= m, s === 0) {
						h = !0;
						break;
					}
				}
				if (e[d++] = o[l++], --i === 1) {
					h = !0;
					break;
				}
				f--;
			} while (p >= vn || m >= vn);
			if (h) break;
			f < 0 && (f = 0), f += 2;
		}
		if (n = f, n < 1 && (n = 1), i === 1) {
			for (c = 0; c < s; c++) e[d + c] = e[u + c];
			e[d + s] = o[l];
		} else if (i === 0) throw Error();
		else for (c = 0; c < i; c++) e[d + c] = o[l + c];
	}
	function f(r, i, a, s) {
		var c = 0;
		for (c = 0; c < s; c++) o[c] = e[a + c];
		var l = r + i - 1, u = s - 1, d = a + s - 1, f = 0, p = 0;
		if (e[d--] = e[l--], --i === 0) {
			for (f = d - (s - 1), c = 0; c < s; c++) e[f + c] = o[c];
			return;
		}
		if (s === 1) {
			for (d -= i, l -= i, p = d + 1, f = l + 1, c = i - 1; c >= 0; c--) e[p + c] = e[f + c];
			e[d] = o[u];
			return;
		}
		for (var m = n;;) {
			var h = 0, g = 0, _ = !1;
			do
				if (t(o[u], e[l]) < 0) {
					if (e[d--] = e[l--], h++, g = 0, --i === 0) {
						_ = !0;
						break;
					}
				} else if (e[d--] = o[u--], g++, h = 0, --s === 1) {
					_ = !0;
					break;
				}
			while ((h | g) < m);
			if (_) break;
			do {
				if (h = i - wn(o[u], e, r, i, i - 1, t), h !== 0) {
					for (d -= h, l -= h, i -= h, p = d + 1, f = l + 1, c = h - 1; c >= 0; c--) e[p + c] = e[f + c];
					if (i === 0) {
						_ = !0;
						break;
					}
				}
				if (e[d--] = o[u--], --s === 1) {
					_ = !0;
					break;
				}
				if (g = s - Cn(e[l], o, 0, s, s - 1, t), g !== 0) {
					for (d -= g, u -= g, s -= g, p = d + 1, f = u + 1, c = 0; c < g; c++) e[p + c] = o[f + c];
					if (s <= 1) {
						_ = !0;
						break;
					}
				}
				if (e[d--] = e[l--], --i === 0) {
					_ = !0;
					break;
				}
				m--;
			} while (h >= vn || g >= vn);
			if (_) break;
			m < 0 && (m = 0), m += 2;
		}
		if (n = m, n < 1 && (n = 1), s === 1) {
			for (d -= i, l -= i, p = d + 1, f = l + 1, c = i - 1; c >= 0; c--) e[p + c] = e[f + c];
			e[d] = o[u];
		} else if (s === 0) throw Error();
		else for (f = d - (s - 1), c = 0; c < s; c++) e[f + c] = o[c];
	}
	return {
		mergeRuns: c,
		forceMergeRuns: l,
		pushRun: s
	};
}
function En(e, t, n, r) {
	n ||= 0, r ||= e.length;
	var i = r - n;
	if (!(i < 2)) {
		var a = 0;
		if (i < _n) {
			a = bn(e, n, r, t), Sn(e, n, r, n + a, t);
			return;
		}
		var o = Tn(e, t), s = yn(i);
		do {
			if (a = bn(e, n, r, t), a < s) {
				var c = i;
				c > s && (c = s), Sn(e, n, n + c, n + a, t), a = c;
			}
			o.pushRun(n, a), o.mergeRuns(), i -= a, n += a;
		} while (i !== 0);
		o.forceMergeRuns();
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/Storage.js
var Dn = !1;
function On() {
	Dn || (Dn = !0, console.warn("z / z2 / zlevel of displayable is invalid, which may cause unexpected errors"));
}
function kn(e, t) {
	return e.zlevel === t.zlevel ? e.z === t.z ? e.z2 - t.z2 : e.z - t.z : e.zlevel - t.zlevel;
}
var An = function() {
	function e() {
		this._roots = [], this._displayList = [], this._displayListLen = 0, this.displayableSortFunc = kn;
	}
	return e.prototype.traverse = function(e, t) {
		for (var n = 0; n < this._roots.length; n++) this._roots[n].traverse(e, t);
	}, e.prototype.getDisplayList = function(e, t) {
		t ||= !1;
		var n = this._displayList;
		return (e || !n.length) && this.updateDisplayList(t), n;
	}, e.prototype.updateDisplayList = function(e) {
		this._displayListLen = 0;
		for (var t = this._roots, n = this._displayList, r = 0, i = t.length; r < i; r++) this._updateAndAddDisplayable(t[r], null, e);
		n.length = this._displayListLen, En(n, kn);
	}, e.prototype._updateAndAddDisplayable = function(e, t, n) {
		if (!(e.ignore && !n)) {
			e.beforeUpdate(), e.update(), e.afterUpdate();
			var r = e.getClipPath(), i = t && t.length, a = 0, o = e.__clipPaths;
			if (!e.ignoreClip && (i || r)) {
				if (o ||= e.__clipPaths = [], i) for (var s = 0; s < t.length; s++) o[a++] = t[s];
				for (var c = r, l = e; c;) c.parent = l, c.updateTransform(), o[a++] = c, l = c, c = c.getClipPath();
			}
			if (o && (o.length = a), e.childrenRef) {
				for (var u = e.childrenRef(), d = 0; d < u.length; d++) {
					var f = u[d];
					e.__dirty && (f.__dirty |= 1), this._updateAndAddDisplayable(f, o, n);
				}
				e.__dirty = 0;
			} else {
				var p = e;
				isNaN(p.z) && (On(), p.z = 0), isNaN(p.z2) && (On(), p.z2 = 0), isNaN(p.zlevel) && (On(), p.zlevel = 0), this._displayList[this._displayListLen++] = p;
			}
			var m = e.getDecalElement && e.getDecalElement();
			m && this._updateAndAddDisplayable(m, o, n);
			var h = e.getTextGuideLine();
			h && this._updateAndAddDisplayable(h, o, n);
			var g = e.getTextContent();
			g && this._updateAndAddDisplayable(g, o, n);
		}
	}, e.prototype.addRoot = function(e) {
		e.__zr && e.__zr.storage === this || this._roots.push(e);
	}, e.prototype.delRoot = function(e) {
		if (e instanceof Array) {
			for (var t = 0, n = e.length; t < n; t++) this.delRoot(e[t]);
			return;
		}
		var r = P(this._roots, e);
		r >= 0 && this._roots.splice(r, 1);
	}, e.prototype.delAllRoots = function() {
		this._roots = [], this._displayList = [], this._displayListLen = 0;
	}, e.prototype.getRoots = function() {
		return this._roots;
	}, e.prototype.dispose = function() {
		this._displayList = null, this._roots = null;
	}, e;
}(), jn = o.hasGlobalWindow && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function(e) {
	return setTimeout(e, 16);
}, Mn = {
	linear: function(e) {
		return e;
	},
	quadraticIn: function(e) {
		return e * e;
	},
	quadraticOut: function(e) {
		return e * (2 - e);
	},
	quadraticInOut: function(e) {
		return (e *= 2) < 1 ? .5 * e * e : -.5 * (--e * (e - 2) - 1);
	},
	cubicIn: function(e) {
		return e * e * e;
	},
	cubicOut: function(e) {
		return --e * e * e + 1;
	},
	cubicInOut: function(e) {
		return (e *= 2) < 1 ? .5 * e * e * e : .5 * ((e -= 2) * e * e + 2);
	},
	quarticIn: function(e) {
		return e * e * e * e;
	},
	quarticOut: function(e) {
		return 1 - --e * e * e * e;
	},
	quarticInOut: function(e) {
		return (e *= 2) < 1 ? .5 * e * e * e * e : -.5 * ((e -= 2) * e * e * e - 2);
	},
	quinticIn: function(e) {
		return e * e * e * e * e;
	},
	quinticOut: function(e) {
		return --e * e * e * e * e + 1;
	},
	quinticInOut: function(e) {
		return (e *= 2) < 1 ? .5 * e * e * e * e * e : .5 * ((e -= 2) * e * e * e * e + 2);
	},
	sinusoidalIn: function(e) {
		return 1 - Math.cos(e * Math.PI / 2);
	},
	sinusoidalOut: function(e) {
		return Math.sin(e * Math.PI / 2);
	},
	sinusoidalInOut: function(e) {
		return .5 * (1 - Math.cos(Math.PI * e));
	},
	exponentialIn: function(e) {
		return e === 0 ? 0 : 1024 ** (e - 1);
	},
	exponentialOut: function(e) {
		return e === 1 ? 1 : 1 - 2 ** (-10 * e);
	},
	exponentialInOut: function(e) {
		return e === 0 ? 0 : e === 1 ? 1 : (e *= 2) < 1 ? .5 * 1024 ** (e - 1) : .5 * (-(2 ** (-10 * (e - 1))) + 2);
	},
	circularIn: function(e) {
		return 1 - Math.sqrt(1 - e * e);
	},
	circularOut: function(e) {
		return Math.sqrt(1 - --e * e);
	},
	circularInOut: function(e) {
		return (e *= 2) < 1 ? -.5 * (Math.sqrt(1 - e * e) - 1) : .5 * (Math.sqrt(1 - (e -= 2) * e) + 1);
	},
	elasticIn: function(e) {
		var t, n = .1, r = .4;
		return e === 0 ? 0 : e === 1 ? 1 : (!n || n < 1 ? (n = 1, t = r / 4) : t = r * Math.asin(1 / n) / (2 * Math.PI), -(n * 2 ** (10 * --e) * Math.sin((e - t) * (2 * Math.PI) / r)));
	},
	elasticOut: function(e) {
		var t, n = .1, r = .4;
		return e === 0 ? 0 : e === 1 ? 1 : (!n || n < 1 ? (n = 1, t = r / 4) : t = r * Math.asin(1 / n) / (2 * Math.PI), n * 2 ** (-10 * e) * Math.sin((e - t) * (2 * Math.PI) / r) + 1);
	},
	elasticInOut: function(e) {
		var t, n = .1, r = .4;
		return e === 0 ? 0 : e === 1 ? 1 : (!n || n < 1 ? (n = 1, t = r / 4) : t = r * Math.asin(1 / n) / (2 * Math.PI), (e *= 2) < 1 ? -.5 * (n * 2 ** (10 * --e) * Math.sin((e - t) * (2 * Math.PI) / r)) : n * 2 ** (-10 * --e) * Math.sin((e - t) * (2 * Math.PI) / r) * .5 + 1);
	},
	backIn: function(e) {
		var t = 1.70158;
		return e * e * ((t + 1) * e - t);
	},
	backOut: function(e) {
		var t = 1.70158;
		return --e * e * ((t + 1) * e + t) + 1;
	},
	backInOut: function(e) {
		var t = 1.70158 * 1.525;
		return (e *= 2) < 1 ? .5 * (e * e * ((t + 1) * e - t)) : .5 * ((e -= 2) * e * ((t + 1) * e + t) + 2);
	},
	bounceIn: function(e) {
		return 1 - Mn.bounceOut(1 - e);
	},
	bounceOut: function(e) {
		return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
	},
	bounceInOut: function(e) {
		return e < .5 ? Mn.bounceIn(e * 2) * .5 : Mn.bounceOut(e * 2 - 1) * .5 + .5;
	}
}, Nn = Math.pow, Pn = Math.sqrt, Fn = 1e-8, In = 1e-4, Ln = Pn(3), Rn = 1 / 3, zn = Pe(), Bn = Pe(), Vn = Pe();
function Hn(e) {
	return e > -Fn && e < Fn;
}
function Un(e) {
	return e > Fn || e < -Fn;
}
function Wn(e, t, n, r, i) {
	var a = 1 - i;
	return a * a * (a * e + 3 * i * t) + i * i * (i * r + 3 * a * n);
}
function Gn(e, t, n, r, i) {
	var a = 1 - i;
	return 3 * (((t - e) * a + 2 * (n - t) * i) * a + (r - n) * i * i);
}
function Kn(e, t, n, r, i, a) {
	var o = r + 3 * (t - n) - e, s = 3 * (n - t * 2 + e), c = 3 * (t - e), l = e - i, u = s * s - 3 * o * c, d = s * c - 9 * o * l, f = c * c - 3 * s * l, p = 0;
	if (Hn(u) && Hn(d)) if (Hn(s)) a[0] = 0;
	else {
		var m = -c / s;
		m >= 0 && m <= 1 && (a[p++] = m);
	}
	else {
		var h = d * d - 4 * u * f;
		if (Hn(h)) {
			var g = d / u, m = -s / o + g, _ = -g / 2;
			m >= 0 && m <= 1 && (a[p++] = m), _ >= 0 && _ <= 1 && (a[p++] = _);
		} else if (h > 0) {
			var v = Pn(h), y = u * s + 1.5 * o * (-d + v), b = u * s + 1.5 * o * (-d - v);
			y = y < 0 ? -Nn(-y, Rn) : Nn(y, Rn), b = b < 0 ? -Nn(-b, Rn) : Nn(b, Rn);
			var m = (-s - (y + b)) / (3 * o);
			m >= 0 && m <= 1 && (a[p++] = m);
		} else {
			var x = (2 * u * s - 3 * o * d) / (2 * Pn(u * u * u)), S = Math.acos(x) / 3, C = Pn(u), w = Math.cos(S), m = (-s - 2 * C * w) / (3 * o), _ = (-s + C * (w + Ln * Math.sin(S))) / (3 * o), T = (-s + C * (w - Ln * Math.sin(S))) / (3 * o);
			m >= 0 && m <= 1 && (a[p++] = m), _ >= 0 && _ <= 1 && (a[p++] = _), T >= 0 && T <= 1 && (a[p++] = T);
		}
	}
	return p;
}
function qn(e, t, n, r, i) {
	var a = 6 * n - 12 * t + 6 * e, o = 9 * t + 3 * r - 3 * e - 9 * n, s = 3 * t - 3 * e, c = 0;
	if (Hn(o)) {
		if (Un(a)) {
			var l = -s / a;
			l >= 0 && l <= 1 && (i[c++] = l);
		}
	} else {
		var u = a * a - 4 * o * s;
		if (Hn(u)) i[0] = -a / (2 * o);
		else if (u > 0) {
			var d = Pn(u), l = (-a + d) / (2 * o), f = (-a - d) / (2 * o);
			l >= 0 && l <= 1 && (i[c++] = l), f >= 0 && f <= 1 && (i[c++] = f);
		}
	}
	return c;
}
function Jn(e, t, n, r, i, a) {
	var o = (t - e) * i + e, s = (n - t) * i + t, c = (r - n) * i + n, l = (s - o) * i + o, u = (c - s) * i + s, d = (u - l) * i + l;
	a[0] = e, a[1] = o, a[2] = l, a[3] = d, a[4] = d, a[5] = u, a[6] = c, a[7] = r;
}
function Yn(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f = .005, p = Infinity, m, h, g, _;
	zn[0] = c, zn[1] = l;
	for (var v = 0; v < 1; v += .05) Bn[0] = Wn(e, n, i, o, v), Bn[1] = Wn(t, r, a, s, v), g = Ke(zn, Bn), g < p && (d = v, p = g);
	p = Infinity;
	for (var y = 0; y < 32 && !(f < In); y++) m = d - f, h = d + f, Bn[0] = Wn(e, n, i, o, m), Bn[1] = Wn(t, r, a, s, m), g = Ke(Bn, zn), m >= 0 && g < p ? (d = m, p = g) : (Vn[0] = Wn(e, n, i, o, h), Vn[1] = Wn(t, r, a, s, h), _ = Ke(Vn, zn), h <= 1 && _ < p ? (d = h, p = _) : f *= .5);
	return u && (u[0] = Wn(e, n, i, o, d), u[1] = Wn(t, r, a, s, d)), Pn(p);
}
function Xn(e, t, n, r, i, a, o, s, c) {
	for (var l = e, u = t, d = 0, f = 1 / c, p = 1; p <= c; p++) {
		var m = p * f, h = Wn(e, n, i, o, m), g = Wn(t, r, a, s, m), _ = h - l, v = g - u;
		d += Math.sqrt(_ * _ + v * v), l = h, u = g;
	}
	return d;
}
function Zn(e, t, n, r) {
	var i = 1 - r;
	return i * (i * e + 2 * r * t) + r * r * n;
}
function Qn(e, t, n, r) {
	return 2 * ((1 - r) * (t - e) + r * (n - t));
}
function $n(e, t, n, r, i) {
	var a = e - 2 * t + n, o = 2 * (t - e), s = e - r, c = 0;
	if (Hn(a)) {
		if (Un(o)) {
			var l = -s / o;
			l >= 0 && l <= 1 && (i[c++] = l);
		}
	} else {
		var u = o * o - 4 * a * s;
		if (Hn(u)) {
			var l = -o / (2 * a);
			l >= 0 && l <= 1 && (i[c++] = l);
		} else if (u > 0) {
			var d = Pn(u), l = (-o + d) / (2 * a), f = (-o - d) / (2 * a);
			l >= 0 && l <= 1 && (i[c++] = l), f >= 0 && f <= 1 && (i[c++] = f);
		}
	}
	return c;
}
function er(e, t, n) {
	var r = e + n - 2 * t;
	return r === 0 ? .5 : (e - t) / r;
}
function tr(e, t, n, r, i) {
	var a = (t - e) * r + e, o = (n - t) * r + t, s = (o - a) * r + a;
	i[0] = e, i[1] = a, i[2] = s, i[3] = s, i[4] = o, i[5] = n;
}
function nr(e, t, n, r, i, a, o, s, c) {
	var l, u = .005, d = Infinity;
	zn[0] = o, zn[1] = s;
	for (var f = 0; f < 1; f += .05) {
		Bn[0] = Zn(e, n, i, f), Bn[1] = Zn(t, r, a, f);
		var p = Ke(zn, Bn);
		p < d && (l = f, d = p);
	}
	d = Infinity;
	for (var m = 0; m < 32 && !(u < In); m++) {
		var h = l - u, g = l + u;
		Bn[0] = Zn(e, n, i, h), Bn[1] = Zn(t, r, a, h);
		var p = Ke(Bn, zn);
		if (h >= 0 && p < d) l = h, d = p;
		else {
			Vn[0] = Zn(e, n, i, g), Vn[1] = Zn(t, r, a, g);
			var _ = Ke(Vn, zn);
			g <= 1 && _ < d ? (l = g, d = _) : u *= .5;
		}
	}
	return c && (c[0] = Zn(e, n, i, l), c[1] = Zn(t, r, a, l)), Pn(d);
}
function rr(e, t, n, r, i, a, o) {
	for (var s = e, c = t, l = 0, u = 1 / o, d = 1; d <= o; d++) {
		var f = d * u, p = Zn(e, n, i, f), m = Zn(t, r, a, f), h = p - s, g = m - c;
		l += Math.sqrt(h * h + g * g), s = p, c = m;
	}
	return l;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/animation/cubicEasing.js
var ir = /cubic-bezier\(([0-9,\.e ]+)\)/;
function ar(e) {
	var t = e && ir.exec(e);
	if (t) {
		var n = t[1].split(","), r = +ye(n[0]), i = +ye(n[1]), a = +ye(n[2]), o = +ye(n[3]);
		if (isNaN(r + i + a + o)) return;
		var s = [];
		return function(e) {
			return e <= 0 ? 0 : e >= 1 ? 1 : Kn(0, r, a, 1, e, s) && Wn(0, i, o, 1, s[0]);
		};
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/animation/Clip.js
var or = function() {
	function e(e) {
		this._inited = !1, this._startTime = 0, this._pausedTime = 0, this._paused = !1, this._life = e.life || 1e3, this._delay = e.delay || 0, this.loop = e.loop || !1, this.onframe = e.onframe || Ae, this.ondestroy = e.ondestroy || Ae, this.onrestart = e.onrestart || Ae, e.easing && this.setEasing(e.easing);
	}
	return e.prototype.step = function(e, t) {
		if (this._inited ||= (this._startTime = e + this._delay, !0), this._paused) {
			this._pausedTime += t;
			return;
		}
		var n = this._life, r = e - this._startTime - this._pausedTime, i = r / n;
		i < 0 && (i = 0), i = Math.min(i, 1);
		var a = this.easingFunc, o = a ? a(i) : i;
		if (this.onframe(o), i === 1) if (this.loop) {
			var s = r % n;
			this._startTime = e - s, this._pausedTime = 0, this.onrestart();
		} else return !0;
		return !1;
	}, e.prototype.pause = function() {
		this._paused = !0;
	}, e.prototype.resume = function() {
		this._paused = !1;
	}, e.prototype.setEasing = function(e) {
		this.easing = e, this.easingFunc = H(e) ? e : Mn[e] || ar(e);
	}, e;
}(), sr = function() {
	function e(e) {
		this.value = e;
	}
	return e;
}(), cr = function() {
	function e() {
		this._len = 0;
	}
	return e.prototype.insert = function(e) {
		var t = new sr(e);
		return this.insertEntry(t), t;
	}, e.prototype.insertEntry = function(e) {
		this.head ? (this.tail.next = e, e.prev = this.tail, e.next = null, this.tail = e) : this.head = this.tail = e, this._len++;
	}, e.prototype.remove = function(e) {
		var t = e.prev, n = e.next;
		t ? t.next = n : this.head = n, n ? n.prev = t : this.tail = t, e.next = e.prev = null, this._len--;
	}, e.prototype.len = function() {
		return this._len;
	}, e.prototype.clear = function() {
		this.head = this.tail = null, this._len = 0;
	}, e;
}(), lr = function() {
	function e(e) {
		this._list = new cr(), this._maxSize = 10, this._map = {}, this._maxSize = e;
	}
	return e.prototype.put = function(e, t) {
		var n = this._list, r = this._map, i = null;
		if (r[e] == null) {
			var a = n.len(), o = this._lastRemovedEntry;
			if (a >= this._maxSize && a > 0) {
				var s = n.head;
				n.remove(s), delete r[s.key], i = s.value, this._lastRemovedEntry = s;
			}
			o ? o.value = t : o = new sr(t), o.key = e, n.insertEntry(o), r[e] = o;
		}
		return i;
	}, e.prototype.get = function(e) {
		var t = this._map[e], n = this._list;
		if (t != null) return t !== n.tail && (n.remove(t), n.insertEntry(t)), t.value;
	}, e.prototype.clear = function() {
		this._list.clear(), this._map = {};
	}, e.prototype.len = function() {
		return this._list.len();
	}, e;
}(), ur = {
	transparent: [
		0,
		0,
		0,
		0
	],
	aliceblue: [
		240,
		248,
		255,
		1
	],
	antiquewhite: [
		250,
		235,
		215,
		1
	],
	aqua: [
		0,
		255,
		255,
		1
	],
	aquamarine: [
		127,
		255,
		212,
		1
	],
	azure: [
		240,
		255,
		255,
		1
	],
	beige: [
		245,
		245,
		220,
		1
	],
	bisque: [
		255,
		228,
		196,
		1
	],
	black: [
		0,
		0,
		0,
		1
	],
	blanchedalmond: [
		255,
		235,
		205,
		1
	],
	blue: [
		0,
		0,
		255,
		1
	],
	blueviolet: [
		138,
		43,
		226,
		1
	],
	brown: [
		165,
		42,
		42,
		1
	],
	burlywood: [
		222,
		184,
		135,
		1
	],
	cadetblue: [
		95,
		158,
		160,
		1
	],
	chartreuse: [
		127,
		255,
		0,
		1
	],
	chocolate: [
		210,
		105,
		30,
		1
	],
	coral: [
		255,
		127,
		80,
		1
	],
	cornflowerblue: [
		100,
		149,
		237,
		1
	],
	cornsilk: [
		255,
		248,
		220,
		1
	],
	crimson: [
		220,
		20,
		60,
		1
	],
	cyan: [
		0,
		255,
		255,
		1
	],
	darkblue: [
		0,
		0,
		139,
		1
	],
	darkcyan: [
		0,
		139,
		139,
		1
	],
	darkgoldenrod: [
		184,
		134,
		11,
		1
	],
	darkgray: [
		169,
		169,
		169,
		1
	],
	darkgreen: [
		0,
		100,
		0,
		1
	],
	darkgrey: [
		169,
		169,
		169,
		1
	],
	darkkhaki: [
		189,
		183,
		107,
		1
	],
	darkmagenta: [
		139,
		0,
		139,
		1
	],
	darkolivegreen: [
		85,
		107,
		47,
		1
	],
	darkorange: [
		255,
		140,
		0,
		1
	],
	darkorchid: [
		153,
		50,
		204,
		1
	],
	darkred: [
		139,
		0,
		0,
		1
	],
	darksalmon: [
		233,
		150,
		122,
		1
	],
	darkseagreen: [
		143,
		188,
		143,
		1
	],
	darkslateblue: [
		72,
		61,
		139,
		1
	],
	darkslategray: [
		47,
		79,
		79,
		1
	],
	darkslategrey: [
		47,
		79,
		79,
		1
	],
	darkturquoise: [
		0,
		206,
		209,
		1
	],
	darkviolet: [
		148,
		0,
		211,
		1
	],
	deeppink: [
		255,
		20,
		147,
		1
	],
	deepskyblue: [
		0,
		191,
		255,
		1
	],
	dimgray: [
		105,
		105,
		105,
		1
	],
	dimgrey: [
		105,
		105,
		105,
		1
	],
	dodgerblue: [
		30,
		144,
		255,
		1
	],
	firebrick: [
		178,
		34,
		34,
		1
	],
	floralwhite: [
		255,
		250,
		240,
		1
	],
	forestgreen: [
		34,
		139,
		34,
		1
	],
	fuchsia: [
		255,
		0,
		255,
		1
	],
	gainsboro: [
		220,
		220,
		220,
		1
	],
	ghostwhite: [
		248,
		248,
		255,
		1
	],
	gold: [
		255,
		215,
		0,
		1
	],
	goldenrod: [
		218,
		165,
		32,
		1
	],
	gray: [
		128,
		128,
		128,
		1
	],
	green: [
		0,
		128,
		0,
		1
	],
	greenyellow: [
		173,
		255,
		47,
		1
	],
	grey: [
		128,
		128,
		128,
		1
	],
	honeydew: [
		240,
		255,
		240,
		1
	],
	hotpink: [
		255,
		105,
		180,
		1
	],
	indianred: [
		205,
		92,
		92,
		1
	],
	indigo: [
		75,
		0,
		130,
		1
	],
	ivory: [
		255,
		255,
		240,
		1
	],
	khaki: [
		240,
		230,
		140,
		1
	],
	lavender: [
		230,
		230,
		250,
		1
	],
	lavenderblush: [
		255,
		240,
		245,
		1
	],
	lawngreen: [
		124,
		252,
		0,
		1
	],
	lemonchiffon: [
		255,
		250,
		205,
		1
	],
	lightblue: [
		173,
		216,
		230,
		1
	],
	lightcoral: [
		240,
		128,
		128,
		1
	],
	lightcyan: [
		224,
		255,
		255,
		1
	],
	lightgoldenrodyellow: [
		250,
		250,
		210,
		1
	],
	lightgray: [
		211,
		211,
		211,
		1
	],
	lightgreen: [
		144,
		238,
		144,
		1
	],
	lightgrey: [
		211,
		211,
		211,
		1
	],
	lightpink: [
		255,
		182,
		193,
		1
	],
	lightsalmon: [
		255,
		160,
		122,
		1
	],
	lightseagreen: [
		32,
		178,
		170,
		1
	],
	lightskyblue: [
		135,
		206,
		250,
		1
	],
	lightslategray: [
		119,
		136,
		153,
		1
	],
	lightslategrey: [
		119,
		136,
		153,
		1
	],
	lightsteelblue: [
		176,
		196,
		222,
		1
	],
	lightyellow: [
		255,
		255,
		224,
		1
	],
	lime: [
		0,
		255,
		0,
		1
	],
	limegreen: [
		50,
		205,
		50,
		1
	],
	linen: [
		250,
		240,
		230,
		1
	],
	magenta: [
		255,
		0,
		255,
		1
	],
	maroon: [
		128,
		0,
		0,
		1
	],
	mediumaquamarine: [
		102,
		205,
		170,
		1
	],
	mediumblue: [
		0,
		0,
		205,
		1
	],
	mediumorchid: [
		186,
		85,
		211,
		1
	],
	mediumpurple: [
		147,
		112,
		219,
		1
	],
	mediumseagreen: [
		60,
		179,
		113,
		1
	],
	mediumslateblue: [
		123,
		104,
		238,
		1
	],
	mediumspringgreen: [
		0,
		250,
		154,
		1
	],
	mediumturquoise: [
		72,
		209,
		204,
		1
	],
	mediumvioletred: [
		199,
		21,
		133,
		1
	],
	midnightblue: [
		25,
		25,
		112,
		1
	],
	mintcream: [
		245,
		255,
		250,
		1
	],
	mistyrose: [
		255,
		228,
		225,
		1
	],
	moccasin: [
		255,
		228,
		181,
		1
	],
	navajowhite: [
		255,
		222,
		173,
		1
	],
	navy: [
		0,
		0,
		128,
		1
	],
	oldlace: [
		253,
		245,
		230,
		1
	],
	olive: [
		128,
		128,
		0,
		1
	],
	olivedrab: [
		107,
		142,
		35,
		1
	],
	orange: [
		255,
		165,
		0,
		1
	],
	orangered: [
		255,
		69,
		0,
		1
	],
	orchid: [
		218,
		112,
		214,
		1
	],
	palegoldenrod: [
		238,
		232,
		170,
		1
	],
	palegreen: [
		152,
		251,
		152,
		1
	],
	paleturquoise: [
		175,
		238,
		238,
		1
	],
	palevioletred: [
		219,
		112,
		147,
		1
	],
	papayawhip: [
		255,
		239,
		213,
		1
	],
	peachpuff: [
		255,
		218,
		185,
		1
	],
	peru: [
		205,
		133,
		63,
		1
	],
	pink: [
		255,
		192,
		203,
		1
	],
	plum: [
		221,
		160,
		221,
		1
	],
	powderblue: [
		176,
		224,
		230,
		1
	],
	purple: [
		128,
		0,
		128,
		1
	],
	red: [
		255,
		0,
		0,
		1
	],
	rosybrown: [
		188,
		143,
		143,
		1
	],
	royalblue: [
		65,
		105,
		225,
		1
	],
	saddlebrown: [
		139,
		69,
		19,
		1
	],
	salmon: [
		250,
		128,
		114,
		1
	],
	sandybrown: [
		244,
		164,
		96,
		1
	],
	seagreen: [
		46,
		139,
		87,
		1
	],
	seashell: [
		255,
		245,
		238,
		1
	],
	sienna: [
		160,
		82,
		45,
		1
	],
	silver: [
		192,
		192,
		192,
		1
	],
	skyblue: [
		135,
		206,
		235,
		1
	],
	slateblue: [
		106,
		90,
		205,
		1
	],
	slategray: [
		112,
		128,
		144,
		1
	],
	slategrey: [
		112,
		128,
		144,
		1
	],
	snow: [
		255,
		250,
		250,
		1
	],
	springgreen: [
		0,
		255,
		127,
		1
	],
	steelblue: [
		70,
		130,
		180,
		1
	],
	tan: [
		210,
		180,
		140,
		1
	],
	teal: [
		0,
		128,
		128,
		1
	],
	thistle: [
		216,
		191,
		216,
		1
	],
	tomato: [
		255,
		99,
		71,
		1
	],
	turquoise: [
		64,
		224,
		208,
		1
	],
	violet: [
		238,
		130,
		238,
		1
	],
	wheat: [
		245,
		222,
		179,
		1
	],
	white: [
		255,
		255,
		255,
		1
	],
	whitesmoke: [
		245,
		245,
		245,
		1
	],
	yellow: [
		255,
		255,
		0,
		1
	],
	yellowgreen: [
		154,
		205,
		50,
		1
	]
};
function dr(e) {
	return e = Math.round(e), e < 0 ? 0 : e > 255 ? 255 : e;
}
function fr(e) {
	return e = Math.round(e), e < 0 ? 0 : e > 360 ? 360 : e;
}
function pr(e) {
	return e < 0 ? 0 : e > 1 ? 1 : e;
}
function mr(e) {
	var t = e;
	return t.length && t.charAt(t.length - 1) === "%" ? dr(parseFloat(t) / 100 * 255) : dr(parseInt(t, 10));
}
function hr(e) {
	var t = e;
	return t.length && t.charAt(t.length - 1) === "%" ? pr(parseFloat(t) / 100) : pr(parseFloat(t));
}
function gr(e, t, n) {
	return n < 0 ? n += 1 : n > 1 && --n, n * 6 < 1 ? e + (t - e) * n * 6 : n * 2 < 1 ? t : n * 3 < 2 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function _r(e, t, n) {
	return e + (t - e) * n;
}
function vr(e, t, n, r, i) {
	return e[0] = t, e[1] = n, e[2] = r, e[3] = i, e;
}
function yr(e, t) {
	return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], e;
}
var br = new lr(20), xr = null;
function Sr(e, t) {
	xr && yr(xr, t), xr = br.put(e, xr || t.slice());
}
function Cr(e, t) {
	if (e) {
		t ||= [];
		var n = br.get(e);
		if (n) return yr(t, n);
		e += "";
		var r = e.replace(/ /g, "").toLowerCase();
		if (r in ur) return yr(t, ur[r]), Sr(e, t), t;
		var i = r.length;
		if (r.charAt(0) === "#") {
			if (i === 4 || i === 5) {
				var a = parseInt(r.slice(1, 4), 16);
				if (!(a >= 0 && a <= 4095)) {
					vr(t, 0, 0, 0, 1);
					return;
				}
				return vr(t, (a & 3840) >> 4 | (a & 3840) >> 8, a & 240 | (a & 240) >> 4, a & 15 | (a & 15) << 4, i === 5 ? parseInt(r.slice(4), 16) / 15 : 1), Sr(e, t), t;
			} else if (i === 7 || i === 9) {
				var a = parseInt(r.slice(1, 7), 16);
				if (!(a >= 0 && a <= 16777215)) {
					vr(t, 0, 0, 0, 1);
					return;
				}
				return vr(t, (a & 16711680) >> 16, (a & 65280) >> 8, a & 255, i === 9 ? parseInt(r.slice(7), 16) / 255 : 1), Sr(e, t), t;
			}
			return;
		}
		var o = r.indexOf("("), s = r.indexOf(")");
		if (o !== -1 && s + 1 === i) {
			var c = r.substr(0, o), l = r.substr(o + 1, s - (o + 1)).split(","), u = 1;
			switch (c) {
				case "rgba":
					if (l.length !== 4) return l.length === 3 ? vr(t, +l[0], +l[1], +l[2], 1) : vr(t, 0, 0, 0, 1);
					u = hr(l.pop());
				case "rgb":
					if (l.length >= 3) return vr(t, mr(l[0]), mr(l[1]), mr(l[2]), l.length === 3 ? u : hr(l[3])), Sr(e, t), t;
					vr(t, 0, 0, 0, 1);
					return;
				case "hsla":
					if (l.length !== 4) {
						vr(t, 0, 0, 0, 1);
						return;
					}
					return l[3] = hr(l[3]), wr(l, t), Sr(e, t), t;
				case "hsl":
					if (l.length !== 3) {
						vr(t, 0, 0, 0, 1);
						return;
					}
					return wr(l, t), Sr(e, t), t;
				default: return;
			}
		}
		vr(t, 0, 0, 0, 1);
	}
}
function wr(e, t) {
	var n = (parseFloat(e[0]) % 360 + 360) % 360 / 360, r = hr(e[1]), i = hr(e[2]), a = i <= .5 ? i * (r + 1) : i + r - i * r, o = i * 2 - a;
	return t ||= [], vr(t, dr(gr(o, a, n + 1 / 3) * 255), dr(gr(o, a, n) * 255), dr(gr(o, a, n - 1 / 3) * 255), 1), e.length === 4 && (t[3] = e[3]), t;
}
function Tr(e) {
	if (e) {
		var t = e[0] / 255, n = e[1] / 255, r = e[2] / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = a - i, s = (a + i) / 2, c, l;
		if (o === 0) c = 0, l = 0;
		else {
			l = s < .5 ? o / (a + i) : o / (2 - a - i);
			var u = ((a - t) / 6 + o / 2) / o, d = ((a - n) / 6 + o / 2) / o, f = ((a - r) / 6 + o / 2) / o;
			t === a ? c = f - d : n === a ? c = 1 / 3 + u - f : r === a && (c = 2 / 3 + d - u), c < 0 && (c += 1), c > 1 && --c;
		}
		var p = [
			c * 360,
			l,
			s
		];
		return e[3] != null && p.push(e[3]), p;
	}
}
function Er(e, t) {
	var n = Cr(e);
	if (n) {
		for (var r = 0; r < 3; r++) t < 0 ? n[r] = n[r] * (1 - t) | 0 : n[r] = (255 - n[r]) * t + n[r] | 0, n[r] > 255 ? n[r] = 255 : n[r] < 0 && (n[r] = 0);
		return kr(n, n.length === 4 ? "rgba" : "rgb");
	}
}
function Dr(e, t, n) {
	if (!(!(t && t.length) || !(e >= 0 && e <= 1))) {
		var r = e * (t.length - 1), i = Math.floor(r), a = Math.ceil(r), o = Cr(t[i]), s = Cr(t[a]), c = r - i, l = kr([
			dr(_r(o[0], s[0], c)),
			dr(_r(o[1], s[1], c)),
			dr(_r(o[2], s[2], c)),
			pr(_r(o[3], s[3], c))
		], "rgba");
		return n ? {
			color: l,
			leftIndex: i,
			rightIndex: a,
			value: r
		} : l;
	}
}
function Or(e, t, n, r) {
	var i = Cr(e);
	if (e) return i = Tr(i), t != null && (i[0] = fr(H(t) ? t(i[0]) : t)), n != null && (i[1] = hr(H(n) ? n(i[1]) : n)), r != null && (i[2] = hr(H(r) ? r(i[2]) : r)), kr(wr(i), "rgba");
}
function kr(e, t) {
	if (!(!e || !e.length)) {
		var n = e[0] + "," + e[1] + "," + e[2];
		return (t === "rgba" || t === "hsva" || t === "hsla") && (n += "," + e[3]), t + "(" + n + ")";
	}
}
function Ar(e, t) {
	var n = Cr(e);
	return n ? (.299 * n[0] + .587 * n[1] + .114 * n[2]) * n[3] / 255 + (1 - n[3]) * t : 0;
}
var jr = new lr(100);
function Mr(e) {
	if (U(e)) {
		var t = jr.get(e);
		return t || (t = Er(e, -.1), jr.put(e, t)), t;
	} else if (fe(e)) {
		var n = M({}, e);
		return n.colorStops = L(e.colorStops, function(e) {
			return {
				offset: e.offset,
				color: Er(e.color, -.1)
			};
		}), n;
	}
	return e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/helper.js
var Nr = Math.round;
function Pr(e) {
	var t;
	if (!e || e === "transparent") e = "none";
	else if (typeof e == "string" && e.indexOf("rgba") > -1) {
		var n = Cr(e);
		n && (e = "rgb(" + n[0] + "," + n[1] + "," + n[2] + ")", t = n[3]);
	}
	return {
		color: e,
		opacity: t ?? 1
	};
}
var Fr = 1e-4;
function Ir(e) {
	return e < Fr && e > -Fr;
}
function Lr(e) {
	return Nr(e * 1e3) / 1e3;
}
function Rr(e) {
	return Nr(e * 1e4) / 1e4;
}
function zr(e) {
	return "matrix(" + Lr(e[0]) + "," + Lr(e[1]) + "," + Lr(e[2]) + "," + Lr(e[3]) + "," + Rr(e[4]) + "," + Rr(e[5]) + ")";
}
var Br = {
	left: "start",
	right: "end",
	center: "middle",
	middle: "middle"
};
function Vr(e, t, n) {
	return n === "top" ? e += t / 2 : n === "bottom" && (e -= t / 2), e;
}
function Hr(e) {
	return e && (e.shadowBlur || e.shadowOffsetX || e.shadowOffsetY);
}
function Ur(e) {
	var t = e.style, n = e.getGlobalScale();
	return [
		t.shadowColor,
		(t.shadowBlur || 0).toFixed(2),
		(t.shadowOffsetX || 0).toFixed(2),
		(t.shadowOffsetY || 0).toFixed(2),
		n[0],
		n[1]
	].join(",");
}
function Wr(e) {
	return e && !!e.image;
}
function Gr(e) {
	return e && !!e.svgElement;
}
function Kr(e) {
	return Wr(e) || Gr(e);
}
function qr(e) {
	return e.type === "linear";
}
function Jr(e) {
	return e.type === "radial";
}
function Yr(e) {
	return e && (e.type === "linear" || e.type === "radial");
}
function Xr(e) {
	return "url(#" + e + ")";
}
function Zr(e) {
	var t = e.getGlobalScale(), n = Math.max(t[0], t[1]);
	return Math.max(Math.ceil(Math.log(n) / Math.log(10)), 1);
}
function Qr(e) {
	var t = e.x || 0, n = e.y || 0, r = (e.rotation || 0) * je, i = G(e.scaleX, 1), a = G(e.scaleY, 1), o = e.skewX || 0, s = e.skewY || 0, c = [];
	return (t || n) && c.push("translate(" + t + "px," + n + "px)"), r && c.push("rotate(" + r + ")"), (i !== 1 || a !== 1) && c.push("scale(" + i + "," + a + ")"), (o || s) && c.push("skew(" + Nr(o * je) + "deg, " + Nr(s * je) + "deg)"), c.join(" ");
}
var $r = (function() {
	return typeof Buffer < "u" && typeof Buffer.from == "function" ? function(e) {
		return Buffer.from(e).toString("base64");
	} : typeof btoa == "function" && typeof unescape == "function" && typeof encodeURIComponent == "function" ? function(e) {
		return btoa(unescape(encodeURIComponent(e)));
	} : function(e) {
		return null;
	};
})(), ei = Array.prototype.slice;
function ti(e, t, n) {
	return (t - e) * n + e;
}
function ni(e, t, n, r) {
	for (var i = t.length, a = 0; a < i; a++) e[a] = ti(t[a], n[a], r);
	return e;
}
function ri(e, t, n, r) {
	for (var i = t.length, a = i && t[0].length, o = 0; o < i; o++) {
		e[o] || (e[o] = []);
		for (var s = 0; s < a; s++) e[o][s] = ti(t[o][s], n[o][s], r);
	}
	return e;
}
function ii(e, t, n, r) {
	for (var i = t.length, a = 0; a < i; a++) e[a] = t[a] + n[a] * r;
	return e;
}
function ai(e, t, n, r) {
	for (var i = t.length, a = i && t[0].length, o = 0; o < i; o++) {
		e[o] || (e[o] = []);
		for (var s = 0; s < a; s++) e[o][s] = t[o][s] + n[o][s] * r;
	}
	return e;
}
function oi(e, t) {
	for (var n = e.length, r = t.length, i = n > r ? t : e, a = Math.min(n, r), o = i[a - 1] || {
		color: [
			0,
			0,
			0,
			0
		],
		offset: 0
	}, s = a; s < Math.max(n, r); s++) i.push({
		offset: o.offset,
		color: o.color.slice()
	});
}
function si(e, t, n) {
	var r = e, i = t;
	if (!(!r.push || !i.push)) {
		var a = r.length, o = i.length;
		if (a !== o) if (a > o) r.length = o;
		else for (var s = a; s < o; s++) r.push(n === 1 ? i[s] : ei.call(i[s]));
		for (var c = r[0] && r[0].length, s = 0; s < r.length; s++) if (n === 1) isNaN(r[s]) && (r[s] = i[s]);
		else for (var l = 0; l < c; l++) isNaN(r[s][l]) && (r[s][l] = i[s][l]);
	}
}
function ci(e) {
	if (ne(e)) {
		var t = e.length;
		if (ne(e[0])) {
			for (var n = [], r = 0; r < t; r++) n.push(ei.call(e[r]));
			return n;
		}
		return ei.call(e);
	}
	return e;
}
function li(e) {
	return e[0] = Math.floor(e[0]) || 0, e[1] = Math.floor(e[1]) || 0, e[2] = Math.floor(e[2]) || 0, e[3] = e[3] == null ? 1 : e[3], "rgba(" + e.join(",") + ")";
}
function ui(e) {
	return ne(e && e[0]) ? 2 : 1;
}
var di = 0, fi = 1, pi = 2, mi = 3, hi = 4, gi = 5, _i = 6;
function vi(e) {
	return e === hi || e === gi;
}
function yi(e) {
	return e === fi || e === pi;
}
var bi = [
	0,
	0,
	0,
	0
], xi = function() {
	function e(e) {
		this.keyframes = [], this.discrete = !1, this._invalid = !1, this._needsSort = !1, this._lastFr = 0, this._lastFrP = 0, this.propName = e;
	}
	return e.prototype.isFinished = function() {
		return this._finished;
	}, e.prototype.setFinished = function() {
		this._finished = !0, this._additiveTrack && this._additiveTrack.setFinished();
	}, e.prototype.needsAnimate = function() {
		return this.keyframes.length >= 1;
	}, e.prototype.getAdditiveTrack = function() {
		return this._additiveTrack;
	}, e.prototype.addKeyframe = function(e, t, n) {
		this._needsSort = !0;
		var r = this.keyframes, i = r.length, a = !1, o = _i, s = t;
		if (ne(t)) {
			var c = ui(t);
			o = c, (c === 1 && !ce(t[0]) || c === 2 && !ce(t[0][0])) && (a = !0);
		} else if (ce(t) && !pe(t)) o = di;
		else if (U(t)) if (!isNaN(+t)) o = di;
		else {
			var l = Cr(t);
			l && (s = l, o = mi);
		}
		else if (fe(t)) {
			var u = M({}, s);
			u.colorStops = L(t.colorStops, function(e) {
				return {
					offset: e.offset,
					color: Cr(e.color)
				};
			}), qr(t) ? o = hi : Jr(t) && (o = gi), s = u;
		}
		i === 0 ? this.valType = o : (o !== this.valType || o === _i) && (a = !0), this.discrete = this.discrete || a;
		var d = {
			time: e,
			value: s,
			rawValue: t,
			percent: 0
		};
		return n && (d.easing = n, d.easingFunc = H(n) ? n : Mn[n] || ar(n)), r.push(d), d;
	}, e.prototype.prepare = function(e, t) {
		var n = this.keyframes;
		this._needsSort && n.sort(function(e, t) {
			return e.time - t.time;
		});
		for (var r = this.valType, i = n.length, a = n[i - 1], o = this.discrete, s = yi(r), c = vi(r), l = 0; l < i; l++) {
			var u = n[l], d = u.value, f = a.value;
			u.percent = u.time / e, o || (s && l !== i - 1 ? si(d, f, r) : c && oi(d.colorStops, f.colorStops));
		}
		if (!o && r !== gi && t && this.needsAnimate() && t.needsAnimate() && r === t.valType && !t._finished) {
			this._additiveTrack = t;
			for (var p = n[0].value, l = 0; l < i; l++) r === di ? n[l].additiveValue = n[l].value - p : r === mi ? n[l].additiveValue = ii([], n[l].value, p, -1) : yi(r) && (n[l].additiveValue = r === fi ? ii([], n[l].value, p, -1) : ai([], n[l].value, p, -1));
		}
	}, e.prototype.step = function(e, t) {
		if (!this._finished) {
			this._additiveTrack && this._additiveTrack._finished && (this._additiveTrack = null);
			var n = this._additiveTrack != null, r = n ? "additiveValue" : "value", i = this.valType, a = this.keyframes, o = a.length, s = this.propName, c = i === mi, l, u = this._lastFr, d = Math.min, f, p;
			if (o === 1) f = p = a[0];
			else {
				if (t < 0) l = 0;
				else if (t < this._lastFrP) {
					for (l = d(u + 1, o - 1); l >= 0 && !(a[l].percent <= t); l--);
					l = d(l, o - 2);
				} else {
					for (l = u; l < o && !(a[l].percent > t); l++);
					l = d(l - 1, o - 2);
				}
				p = a[l + 1], f = a[l];
			}
			if (f && p) {
				this._lastFr = l, this._lastFrP = t;
				var m = p.percent - f.percent, h = m === 0 ? 1 : d((t - f.percent) / m, 1);
				p.easingFunc && (h = p.easingFunc(h));
				var g = n ? this._additiveValue : c ? bi : e[s];
				if ((yi(i) || c) && !g && (g = this._additiveValue = []), this.discrete) e[s] = h < 1 ? f.rawValue : p.rawValue;
				else if (yi(i)) i === fi ? ni(g, f[r], p[r], h) : ri(g, f[r], p[r], h);
				else if (vi(i)) {
					var _ = f[r], v = p[r], y = i === hi;
					e[s] = {
						type: y ? "linear" : "radial",
						x: ti(_.x, v.x, h),
						y: ti(_.y, v.y, h),
						colorStops: L(_.colorStops, function(e, t) {
							var n = v.colorStops[t];
							return {
								offset: ti(e.offset, n.offset, h),
								color: li(ni([], e.color, n.color, h))
							};
						}),
						global: v.global
					}, y ? (e[s].x2 = ti(_.x2, v.x2, h), e[s].y2 = ti(_.y2, v.y2, h)) : e[s].r = ti(_.r, v.r, h);
				} else if (c) ni(g, f[r], p[r], h), n || (e[s] = li(g));
				else {
					var b = ti(f[r], p[r], h);
					n ? this._additiveValue = b : e[s] = b;
				}
				n && this._addToTarget(e);
			}
		}
	}, e.prototype._addToTarget = function(e) {
		var t = this.valType, n = this.propName, r = this._additiveValue;
		t === di ? e[n] = e[n] + r : t === mi ? (Cr(e[n], bi), ii(bi, bi, r, 1), e[n] = li(bi)) : t === fi ? ii(e[n], e[n], r, 1) : t === pi && ai(e[n], e[n], r, 1);
	}, e;
}(), Si = function() {
	function e(e, t, n, r) {
		if (this._tracks = {}, this._trackKeys = [], this._maxTime = 0, this._started = 0, this._clip = null, this._target = e, this._loop = t, t && r) {
			k("Can' use additive animation on looped animation.");
			return;
		}
		this._additiveAnimators = r, this._allowDiscrete = n;
	}
	return e.prototype.getMaxTime = function() {
		return this._maxTime;
	}, e.prototype.getDelay = function() {
		return this._delay;
	}, e.prototype.getLoop = function() {
		return this._loop;
	}, e.prototype.getTarget = function() {
		return this._target;
	}, e.prototype.changeTarget = function(e) {
		this._target = e;
	}, e.prototype.when = function(e, t, n) {
		return this.whenWithKeys(e, t, R(t), n);
	}, e.prototype.whenWithKeys = function(e, t, n, r) {
		for (var i = this._tracks, a = 0; a < n.length; a++) {
			var o = n[a], s = i[o];
			if (!s) {
				s = i[o] = new xi(o);
				var c = void 0, l = this._getAdditiveTrack(o);
				if (l) {
					var u = l.keyframes, d = u[u.length - 1];
					c = d && d.value, l.valType === mi && c && (c = li(c));
				} else c = this._target[o];
				if (c == null) continue;
				e > 0 && s.addKeyframe(0, ci(c), r), this._trackKeys.push(o);
			}
			s.addKeyframe(e, ci(t[o]), r);
		}
		return this._maxTime = Math.max(this._maxTime, e), this;
	}, e.prototype.pause = function() {
		this._clip.pause(), this._paused = !0;
	}, e.prototype.resume = function() {
		this._clip.resume(), this._paused = !1;
	}, e.prototype.isPaused = function() {
		return !!this._paused;
	}, e.prototype.duration = function(e) {
		return this._maxTime = e, this._force = !0, this;
	}, e.prototype._doneCallback = function() {
		this._setTracksFinished(), this._clip = null;
		var e = this._doneCbs;
		if (e) for (var t = e.length, n = 0; n < t; n++) e[n].call(this);
	}, e.prototype._abortedCallback = function() {
		this._setTracksFinished();
		var e = this.animation, t = this._abortedCbs;
		if (e && e.removeClip(this._clip), this._clip = null, t) for (var n = 0; n < t.length; n++) t[n].call(this);
	}, e.prototype._setTracksFinished = function() {
		for (var e = this._tracks, t = this._trackKeys, n = 0; n < t.length; n++) e[t[n]].setFinished();
	}, e.prototype._getAdditiveTrack = function(e) {
		var t, n = this._additiveAnimators;
		if (n) for (var r = 0; r < n.length; r++) {
			var i = n[r].getTrack(e);
			i && (t = i);
		}
		return t;
	}, e.prototype.start = function(e) {
		if (!(this._started > 0)) {
			this._started = 1;
			for (var t = this, n = [], r = this._maxTime || 0, i = 0; i < this._trackKeys.length; i++) {
				var a = this._trackKeys[i], o = this._tracks[a], s = this._getAdditiveTrack(a), c = o.keyframes, l = c.length;
				if (o.prepare(r, s), o.needsAnimate()) if (!this._allowDiscrete && o.discrete) {
					var u = c[l - 1];
					u && (t._target[o.propName] = u.rawValue), o.setFinished();
				} else n.push(o);
			}
			if (n.length || this._force) {
				var d = new or({
					life: r,
					loop: this._loop,
					delay: this._delay || 0,
					onframe: function(e) {
						t._started = 2;
						var r = t._additiveAnimators;
						if (r) {
							for (var i = !1, a = 0; a < r.length; a++) if (r[a]._clip) {
								i = !0;
								break;
							}
							i || (t._additiveAnimators = null);
						}
						for (var a = 0; a < n.length; a++) n[a].step(t._target, e);
						var o = t._onframeCbs;
						if (o) for (var a = 0; a < o.length; a++) o[a](t._target, e);
					},
					ondestroy: function() {
						t._doneCallback();
					}
				});
				this._clip = d, this.animation && this.animation.addClip(d), e && d.setEasing(e);
			} else this._doneCallback();
			return this;
		}
	}, e.prototype.stop = function(e) {
		if (this._clip) {
			var t = this._clip;
			e && t.onframe(1), this._abortedCallback();
		}
	}, e.prototype.delay = function(e) {
		return this._delay = e, this;
	}, e.prototype.during = function(e) {
		return e && (this._onframeCbs ||= [], this._onframeCbs.push(e)), this;
	}, e.prototype.done = function(e) {
		return e && (this._doneCbs ||= [], this._doneCbs.push(e)), this;
	}, e.prototype.aborted = function(e) {
		return e && (this._abortedCbs ||= [], this._abortedCbs.push(e)), this;
	}, e.prototype.getClip = function() {
		return this._clip;
	}, e.prototype.getTrack = function(e) {
		return this._tracks[e];
	}, e.prototype.getTracks = function() {
		var e = this;
		return L(this._trackKeys, function(t) {
			return e._tracks[t];
		});
	}, e.prototype.stopTracks = function(e, t) {
		if (!e.length || !this._clip) return !0;
		for (var n = this._tracks, r = this._trackKeys, i = 0; i < e.length; i++) {
			var a = n[e[i]];
			a && !a.isFinished() && (t ? a.step(this._target, 1) : this._started === 1 && a.step(this._target, 0), a.setFinished());
		}
		for (var o = !0, i = 0; i < r.length; i++) if (!n[r[i]].isFinished()) {
			o = !1;
			break;
		}
		return o && this._abortedCallback(), o;
	}, e.prototype.saveTo = function(e, t, n) {
		if (e) {
			t ||= this._trackKeys;
			for (var r = 0; r < t.length; r++) {
				var i = t[r], a = this._tracks[i];
				if (!(!a || a.isFinished())) {
					var o = a.keyframes, s = o[n ? 0 : o.length - 1];
					s && (e[i] = ci(s.rawValue));
				}
			}
		}
	}, e.prototype.__changeFinalValue = function(e, t) {
		t ||= R(e);
		for (var n = 0; n < t.length; n++) {
			var r = t[n], i = this._tracks[r];
			if (i) {
				var a = i.keyframes;
				if (a.length > 1) {
					var o = a.pop();
					i.addKeyframe(o.time, e[r]), i.prepare(this._maxTime, i.getAdditiveTrack());
				}
			}
		}
	}, e;
}();
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/animation/Animation.js
function Ci() {
	return (/* @__PURE__ */ new Date()).getTime();
}
var wi = function(e) {
	Ne(t, e);
	function t(t) {
		var n = e.call(this) || this;
		return n._running = !1, n._time = 0, n._pausedTime = 0, n._pauseStart = 0, n._paused = !1, t ||= {}, n.stage = t.stage || {}, n;
	}
	return t.prototype.addClip = function(e) {
		e.animation && this.removeClip(e), this._head ? (this._tail.next = e, e.prev = this._tail, e.next = null, this._tail = e) : this._head = this._tail = e, e.animation = this;
	}, t.prototype.addAnimator = function(e) {
		e.animation = this;
		var t = e.getClip();
		t && this.addClip(t);
	}, t.prototype.removeClip = function(e) {
		if (e.animation) {
			var t = e.prev, n = e.next;
			t ? t.next = n : this._head = n, n ? n.prev = t : this._tail = t, e.next = e.prev = e.animation = null;
		}
	}, t.prototype.removeAnimator = function(e) {
		var t = e.getClip();
		t && this.removeClip(t), e.animation = null;
	}, t.prototype.update = function(e) {
		for (var t = Ci() - this._pausedTime, n = t - this._time, r = this._head; r;) {
			var i = r.next;
			r.step(t, n) ? (r.ondestroy(), this.removeClip(r), r = i) : r = i;
		}
		this._time = t, e || (this.trigger("frame", n), this.stage.update && this.stage.update());
	}, t.prototype._startLoop = function() {
		var e = this;
		this._running = !0;
		function t() {
			e._running && (jn(t), !e._paused && e.update());
		}
		jn(t);
	}, t.prototype.start = function() {
		this._running || (this._time = Ci(), this._pausedTime = 0, this._startLoop());
	}, t.prototype.stop = function() {
		this._running = !1;
	}, t.prototype.pause = function() {
		this._paused ||= (this._pauseStart = Ci(), !0);
	}, t.prototype.resume = function() {
		this._paused &&= (this._pausedTime += Ci() - this._pauseStart, !1);
	}, t.prototype.clear = function() {
		for (var e = this._head; e;) {
			var t = e.next;
			e.prev = e.next = e.animation = null, e = t;
		}
		this._head = this._tail = null;
	}, t.prototype.isFinished = function() {
		return this._head == null;
	}, t.prototype.animate = function(e, t) {
		t ||= {}, this.start();
		var n = new Si(e, t.loop);
		return this.addAnimator(n), n;
	}, t;
}(Qe), Ti = 300, Ei = o.domSupported, Di = (function() {
	var e = [
		"click",
		"dblclick",
		"mousewheel",
		"wheel",
		"mouseout",
		"mouseup",
		"mousedown",
		"mousemove",
		"contextmenu"
	], t = [
		"touchstart",
		"touchend",
		"touchmove"
	], n = {
		pointerdown: 1,
		pointerup: 1,
		pointermove: 1,
		pointerout: 1
	};
	return {
		mouse: e,
		touch: t,
		pointer: L(e, function(e) {
			var t = e.replace("mouse", "pointer");
			return n.hasOwnProperty(t) ? t : e;
		})
	};
})(), Oi = {
	mouse: ["mousemove", "mouseup"],
	pointer: ["pointermove", "pointerup"]
}, ki = !1;
function Ai(e) {
	var t = e.pointerType;
	return t === "pen" || t === "touch";
}
function ji(e) {
	e.touching = !0, e.touchTimer != null && (clearTimeout(e.touchTimer), e.touchTimer = null), e.touchTimer = setTimeout(function() {
		e.touching = !1, e.touchTimer = null;
	}, 700);
}
function Mi(e) {
	e && (e.zrByTouch = !0);
}
function Ni(e, t) {
	return yt(e.dom, new Fi(e, t), !0);
}
function Pi(e, t) {
	for (var n = t, r = !1; n && n.nodeType !== 9 && !(r = n.domBelongToZr || n !== t && n === e.painterRoot);) n = n.parentNode;
	return r;
}
var Fi = function() {
	function e(e, t) {
		this.stopPropagation = Ae, this.stopImmediatePropagation = Ae, this.preventDefault = Ae, this.type = t.type, this.target = this.currentTarget = e.dom, this.pointerType = t.pointerType, this.clientX = t.clientX, this.clientY = t.clientY;
	}
	return e;
}(), Ii = {
	mousedown: function(e) {
		e = yt(this.dom, e), this.__mayPointerCapture = [e.zrX, e.zrY], this.trigger("mousedown", e);
	},
	mousemove: function(e) {
		e = yt(this.dom, e);
		var t = this.__mayPointerCapture;
		t && (e.zrX !== t[0] || e.zrY !== t[1]) && this.__togglePointerCapture(!0), this.trigger("mousemove", e);
	},
	mouseup: function(e) {
		e = yt(this.dom, e), this.__togglePointerCapture(!1), this.trigger("mouseup", e);
	},
	mouseout: function(e) {
		e = yt(this.dom, e);
		var t = e.toElement || e.relatedTarget;
		Pi(this, t) || (this.__pointerCapturing && (e.zrEventControl = "no_globalout"), this.trigger("mouseout", e));
	},
	wheel: function(e) {
		ki = !0, e = yt(this.dom, e), this.trigger("mousewheel", e);
	},
	mousewheel: function(e) {
		ki || (e = yt(this.dom, e), this.trigger("mousewheel", e));
	},
	touchstart: function(e) {
		e = yt(this.dom, e), Mi(e), this.__lastTouchMoment = /* @__PURE__ */ new Date(), this.handler.processGesture(e, "start"), Ii.mousemove.call(this, e), Ii.mousedown.call(this, e);
	},
	touchmove: function(e) {
		e = yt(this.dom, e), Mi(e), this.handler.processGesture(e, "change"), Ii.mousemove.call(this, e);
	},
	touchend: function(e) {
		e = yt(this.dom, e), Mi(e), this.handler.processGesture(e, "end"), Ii.mouseup.call(this, e), /* @__PURE__ */ new Date() - +this.__lastTouchMoment < Ti && Ii.click.call(this, e);
	},
	pointerdown: function(e) {
		Ii.mousedown.call(this, e);
	},
	pointermove: function(e) {
		Ai(e) || Ii.mousemove.call(this, e);
	},
	pointerup: function(e) {
		Ii.mouseup.call(this, e);
	},
	pointerout: function(e) {
		Ai(e) || Ii.mouseout.call(this, e);
	}
};
I([
	"click",
	"dblclick",
	"contextmenu"
], function(e) {
	Ii[e] = function(t) {
		t = yt(this.dom, t), this.trigger(e, t);
	};
});
var Li = {
	pointermove: function(e) {
		Ai(e) || Li.mousemove.call(this, e);
	},
	pointerup: function(e) {
		Li.mouseup.call(this, e);
	},
	mousemove: function(e) {
		this.trigger("mousemove", e);
	},
	mouseup: function(e) {
		var t = this.__pointerCapturing;
		this.__togglePointerCapture(!1), this.trigger("mouseup", e), t && (e.zrEventControl = "only_globalout", this.trigger("mouseout", e));
	}
};
function Ri(e, t) {
	var n = t.domHandlers;
	o.pointerEventsSupported ? I(Di.pointer, function(r) {
		Bi(t, r, function(t) {
			n[r].call(e, t);
		});
	}) : (o.touchEventsSupported && I(Di.touch, function(r) {
		Bi(t, r, function(i) {
			n[r].call(e, i), ji(t);
		});
	}), I(Di.mouse, function(r) {
		Bi(t, r, function(i) {
			i = vt(i), t.touching || n[r].call(e, i);
		});
	}));
}
function zi(e, t) {
	o.pointerEventsSupported ? I(Oi.pointer, n) : o.touchEventsSupported || I(Oi.mouse, n);
	function n(n) {
		function r(r) {
			r = vt(r), Pi(e, r.target) || (r = Ni(e, r), t.domHandlers[n].call(e, r));
		}
		Bi(t, n, r, { capture: !0 });
	}
}
function Bi(e, t, n, r) {
	e.mounted[t] = n, e.listenerOpts[t] = r, xt(e.domTarget, t, n, r);
}
function Vi(e) {
	var t = e.mounted;
	for (var n in t) t.hasOwnProperty(n) && St(e.domTarget, n, t[n], e.listenerOpts[n]);
	e.mounted = {};
}
var Hi = function() {
	function e(e, t) {
		this.mounted = {}, this.listenerOpts = {}, this.touching = !1, this.domTarget = e, this.domHandlers = t;
	}
	return e;
}(), Ui = function(e) {
	Ne(t, e);
	function t(t, n) {
		var r = e.call(this) || this;
		return r.__pointerCapturing = !1, r.dom = t, r.painterRoot = n, r._localHandlerScope = new Hi(t, Ii), Ei && (r._globalHandlerScope = new Hi(document, Li)), Ri(r, r._localHandlerScope), r;
	}
	return t.prototype.dispose = function() {
		Vi(this._localHandlerScope), Ei && Vi(this._globalHandlerScope);
	}, t.prototype.setCursor = function(e) {
		this.dom.style && (this.dom.style.cursor = e || "default");
	}, t.prototype.__togglePointerCapture = function(e) {
		if (this.__mayPointerCapture = null, Ei && this.__pointerCapturing ^ +e) {
			this.__pointerCapturing = e;
			var t = this._globalHandlerScope;
			e ? zi(this, t) : Vi(t);
		}
	}, t;
}(Qe), Wi = 1;
o.hasGlobalWindow && (Wi = Math.max(window.devicePixelRatio || window.screen && window.screen.deviceXDPI / window.screen.logicalXDPI || 1, 1));
var Gi = Wi, Ki = .4, qi = "#333", Ji = "#ccc", Yi = "#eee", Xi = At, Zi = 5e-5;
function Qi(e) {
	return e > Zi || e < -Zi;
}
var $i = [], ea = [], ta = kt(), na = Math.abs, ra = function() {
	function e() {}
	return e.prototype.getLocalTransform = function(e) {
		return ia(this, e);
	}, e.prototype.setPosition = function(e) {
		this.x = e[0], this.y = e[1];
	}, e.prototype.setScale = function(e) {
		this.scaleX = e[0], this.scaleY = e[1];
	}, e.prototype.setSkew = function(e) {
		this.skewX = e[0], this.skewY = e[1];
	}, e.prototype.setOrigin = function(e) {
		this.originX = e[0], this.originY = e[1];
	}, e.prototype.needLocalTransform = function() {
		return Qi(this.rotation) || Qi(this.x) || Qi(this.y) || Qi(this.scaleX - 1) || Qi(this.scaleY - 1) || Qi(this.skewX) || Qi(this.skewY);
	}, e.prototype.updateTransform = function() {
		var e = this.parent && this.parent.transform, t = this.needLocalTransform(), n = this.transform;
		if (!(t || e)) {
			n && (Xi(n), this.invTransform = null);
			return;
		}
		n ||= kt(), t ? this.getLocalTransform(n) : Xi(n), e && (t ? Mt(n, e, n) : jt(n, e)), this.transform = n, this._resolveGlobalScaleRatio(n), this.invTransform = this.invTransform || kt(), It(this.invTransform, n);
	}, e.prototype._resolveGlobalScaleRatio = function(e) {
		var t = this.globalScaleRatio;
		if (t != null && t !== 1) {
			this.getGlobalScale($i);
			var n = $i[0] < 0 ? -1 : 1, r = $i[1] < 0 ? -1 : 1, i = (($i[0] - n) * t + n) / $i[0] || 0, a = (($i[1] - r) * t + r) / $i[1] || 0;
			e[0] *= i, e[1] *= i, e[2] *= a, e[3] *= a;
		}
	}, e.prototype.getComputedTransform = function() {
		for (var e = this, t = []; e;) t.push(e), e = e.parent;
		for (; e = t.pop();) e.updateTransform();
		return this.transform;
	}, e.prototype.setLocalTransform = function(e) {
		if (e) {
			var t = e[0] * e[0] + e[1] * e[1], n = e[2] * e[2] + e[3] * e[3], r = Math.atan2(e[1], e[0]), i = Math.PI / 2 + r - Math.atan2(e[3], e[2]);
			n = Math.sqrt(n) * Math.cos(i), t = Math.sqrt(t), this.skewX = i, this.skewY = 0, this.rotation = -r, this.x = +e[4], this.y = +e[5], this.scaleX = t, this.scaleY = n, this.originX = 0, this.originY = 0;
		}
	}, e.prototype.decomposeTransform = function() {
		if (this.transform) {
			var e = this.parent, t = this.transform;
			e && e.transform && (e.invTransform = e.invTransform || kt(), Mt(ea, e.invTransform, t), t = ea);
			var n = this.originX, r = this.originY;
			(n || r) && (ta[4] = n, ta[5] = r, Mt(ea, t, ta), ea[4] -= n, ea[5] -= r, t = ea), this.setLocalTransform(t);
		}
	}, e.prototype.getGlobalScale = function(e) {
		var t = this.transform;
		return e ||= [], t ? (e[0] = Math.sqrt(t[0] * t[0] + t[1] * t[1]), e[1] = Math.sqrt(t[2] * t[2] + t[3] * t[3]), t[0] < 0 && (e[0] = -e[0]), t[3] < 0 && (e[1] = -e[1]), e) : (e[0] = 1, e[1] = 1, e);
	}, e.prototype.transformCoordToLocal = function(e, t) {
		var n = [e, t], r = this.invTransform;
		return r && qe(n, n, r), n;
	}, e.prototype.transformCoordToGlobal = function(e, t) {
		var n = [e, t], r = this.transform;
		return r && qe(n, n, r), n;
	}, e.prototype.getLineScale = function() {
		var e = this.transform;
		return e && na(e[0] - 1) > 1e-10 && na(e[3] - 1) > 1e-10 ? Math.sqrt(na(e[0] * e[3] - e[2] * e[1])) : 1;
	}, e.prototype.copyTransform = function(e) {
		oa(this, e);
	}, e.getLocalTransform = function(e, t) {
		t ||= [];
		var n = e.originX || 0, r = e.originY || 0, i = e.scaleX, a = e.scaleY, o = e.anchorX, s = e.anchorY, c = e.rotation || 0, l = e.x, u = e.y, d = e.skewX ? Math.tan(e.skewX) : 0, f = e.skewY ? Math.tan(-e.skewY) : 0;
		if (n || r || o || s) {
			var p = n + o, m = r + s;
			t[4] = -p * i - d * m * a, t[5] = -m * a - f * p * i;
		} else t[4] = t[5] = 0;
		return t[0] = i, t[3] = a, t[1] = f * i, t[2] = d * a, c && Pt(t, t, c), t[4] += n + l, t[5] += r + u, t;
	}, e.initDefaultProps = (function() {
		var t = e.prototype;
		t.scaleX = t.scaleY = t.globalScaleRatio = 1, t.x = t.y = t.originX = t.originY = t.skewX = t.skewY = t.rotation = t.anchorX = t.anchorY = 0;
	})(), e;
}(), ia = ra.getLocalTransform, aa = [
	"x",
	"y",
	"originX",
	"originY",
	"anchorX",
	"anchorY",
	"rotation",
	"scaleX",
	"scaleY",
	"skewX",
	"skewY"
];
function oa(e, t) {
	return ee(e, t, aa);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/text.js
function sa(e) {
	ca ||= new lr(100), e ||= "12px sans-serif";
	var t = ca.get(e);
	return t || (t = {
		font: e,
		strWidthCache: new lr(500),
		asciiWidthMap: null,
		asciiWidthMapTried: !1,
		stWideCharWidth: m.measureText("国", e).width,
		asciiCharWidth: m.measureText("a", e).width
	}, ca.put(e, t)), t;
}
var ca;
function la(e) {
	if (!(ua >= da)) {
		e ||= "12px sans-serif";
		for (var t = [], n = +/* @__PURE__ */ new Date(), r = 0; r <= 127; r++) t[r] = m.measureText(String.fromCharCode(r), e).width;
		var i = +/* @__PURE__ */ new Date() - n;
		return i > 16 ? ua = da : i > 2 && ua++, t;
	}
}
var ua = 0, da = 5;
function fa(e, t) {
	return e.asciiWidthMapTried ||= (e.asciiWidthMap = la(e.font), !0), 0 <= t && t <= 127 ? e.asciiWidthMap == null ? e.asciiCharWidth : e.asciiWidthMap[t] : e.stWideCharWidth;
}
function pa(e, t) {
	var n = e.strWidthCache, r = n.get(t);
	return r ?? (r = m.measureText(t, e.font).width, n.put(t, r)), r;
}
function ma(e, t, n, r) {
	var i = pa(sa(t), e), a = va(t);
	return new q(ga(0, i, n), _a(0, a, r), i, a);
}
function ha(e, t, n, r) {
	var i = ((e || "") + "").split("\n");
	if (i.length === 1) return ma(i[0], t, n, r);
	for (var a = new q(0, 0, 0, 0), o = 0; o < i.length; o++) {
		var s = ma(i[o], t, n, r);
		o === 0 ? a.copy(s) : a.union(s);
	}
	return a;
}
function ga(e, t, n, r) {
	return n === "right" ? r ? e += t : e -= t : n === "center" && (r ? e += t / 2 : e -= t / 2), e;
}
function _a(e, t, n, r) {
	return n === "middle" ? r ? e += t / 2 : e -= t / 2 : n === "bottom" && (r ? e += t : e -= t), e;
}
function va(e) {
	return sa(e).stWideCharWidth;
}
function ya(e, t) {
	return typeof e == "string" ? e.lastIndexOf("%") >= 0 ? parseFloat(e) / 100 * t : parseFloat(e) : e;
}
function ba(e, t, n) {
	var r = t.position || "inside", i = t.distance == null ? 5 : t.distance, a = n.height, o = n.width, s = a / 2, c = n.x, l = n.y, u = "left", d = "top";
	if (r instanceof Array) c += ya(r[0], n.width), l += ya(r[1], n.height), u = null, d = null;
	else switch (r) {
		case "left":
			c -= i, l += s, u = "right", d = "middle";
			break;
		case "right":
			c += i + o, l += s, d = "middle";
			break;
		case "top":
			c += o / 2, l -= i, u = "center", d = "bottom";
			break;
		case "bottom":
			c += o / 2, l += a + i, u = "center";
			break;
		case "inside":
			c += o / 2, l += s, u = "center", d = "middle";
			break;
		case "insideLeft":
			c += i, l += s, d = "middle";
			break;
		case "insideRight":
			c += o - i, l += s, u = "right", d = "middle";
			break;
		case "insideTop":
			c += o / 2, l += i, u = "center";
			break;
		case "insideBottom":
			c += o / 2, l += a - i, u = "center", d = "bottom";
			break;
		case "insideTopLeft":
			c += i, l += i;
			break;
		case "insideTopRight":
			c += o - i, l += i, u = "right";
			break;
		case "insideBottomLeft":
			c += i, l += a - i, d = "bottom";
			break;
		case "insideBottomRight":
			c += o - i, l += a - i, u = "right", d = "bottom";
			break;
	}
	return e ||= {}, e.x = c, e.y = l, e.align = u, e.verticalAlign = d, e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/Element.js
var xa = "__zr_normal__", Sa = aa.concat(["ignore"]), Ca = re(aa, function(e, t) {
	return e[t] = !0, e;
}, { ignore: !1 }), wa = {}, Ta = new q(0, 0, 0, 0), Ea = [], Da = function() {
	function e(e) {
		this.id = O(), this.animators = [], this.currentStates = [], this.states = {}, this._init(e);
	}
	return e.prototype._init = function(e) {
		this.attr(e);
	}, e.prototype.drift = function(e, t, n) {
		switch (this.draggable) {
			case "horizontal":
				t = 0;
				break;
			case "vertical":
				e = 0;
				break;
		}
		var r = this.transform;
		r ||= this.transform = [
			1,
			0,
			0,
			1,
			0,
			0
		], r[4] += e, r[5] += t, this.decomposeTransform(), this.markRedraw();
	}, e.prototype.beforeUpdate = function() {}, e.prototype.afterUpdate = function() {}, e.prototype.update = function() {
		this.updateTransform(), this.__dirty && this.updateInnerText();
	}, e.prototype.updateInnerText = function(e) {
		var t = this._textContent;
		if (t && (!t.ignore || e)) {
			this.textConfig ||= {};
			var n = this.textConfig, r = n.local, i = t.innerTransformable, a = void 0, o = void 0, s = !1;
			i.parent = r ? this : null;
			var c = !1;
			i.copyTransform(t);
			var l = n.position != null, u = n.autoOverflowArea, d = void 0;
			if ((u || l) && (d = Ta, n.layoutRect ? d.copy(n.layoutRect) : d.copy(this.getBoundingRect()), r || d.applyTransform(this.transform)), l) {
				this.calculateTextPosition ? this.calculateTextPosition(wa, n, d) : ba(wa, n, d), i.x = wa.x, i.y = wa.y, a = wa.align, o = wa.verticalAlign;
				var f = n.origin;
				if (f && n.rotation != null) {
					var p = void 0, m = void 0;
					f === "center" ? (p = d.width * .5, m = d.height * .5) : (p = ya(f[0], d.width), m = ya(f[1], d.height)), c = !0, i.originX = -i.x + p + (r ? 0 : d.x), i.originY = -i.y + m + (r ? 0 : d.y);
				}
			}
			n.rotation != null && (i.rotation = n.rotation);
			var h = n.offset;
			h && (i.x += h[0], i.y += h[1], c || (i.originX = -h[0], i.originY = -h[1]));
			var g = this._innerTextDefaultStyle ||= {};
			if (u) {
				var _ = g.overflowRect = g.overflowRect || new q(0, 0, 0, 0);
				i.getLocalTransform(Ea), It(Ea, Ea), q.copy(_, d), _.applyTransform(Ea);
			} else g.overflowRect = null;
			var v = n.inside == null ? typeof n.position == "string" && n.position.indexOf("inside") >= 0 : n.inside, y = void 0, b = void 0, x = void 0;
			v && this.canBeInsideText() ? (y = n.insideFill, b = n.insideStroke, (y == null || y === "auto") && (y = this.getInsideTextFill()), (b == null || b === "auto") && (b = this.getInsideTextStroke(y), x = !0)) : (y = n.outsideFill, b = n.outsideStroke, (y == null || y === "auto") && (y = this.getOutsideFill()), (b == null || b === "auto") && (b = this.getOutsideStroke(y), x = !0)), y ||= "#000", (y !== g.fill || b !== g.stroke || x !== g.autoStroke || a !== g.align || o !== g.verticalAlign) && (s = !0, g.fill = y, g.stroke = b, g.autoStroke = x, g.align = a, g.verticalAlign = o, t.setDefaultTextStyle(g)), t.__dirty |= 1, s && t.dirtyStyle(!0);
		}
	}, e.prototype.canBeInsideText = function() {
		return !0;
	}, e.prototype.getInsideTextFill = function() {
		return "#fff";
	}, e.prototype.getInsideTextStroke = function(e) {
		return "#000";
	}, e.prototype.getOutsideFill = function() {
		return this.__zr && this.__zr.isDarkMode() ? Ji : qi;
	}, e.prototype.getOutsideStroke = function(e) {
		var t = this.__zr && this.__zr.getBackgroundColor(), n = typeof t == "string" && Cr(t);
		n ||= [
			255,
			255,
			255,
			1
		];
		for (var r = n[3], i = this.__zr.isDarkMode(), a = 0; a < 3; a++) n[a] = n[a] * r + (i ? 0 : 255) * (1 - r);
		return n[3] = 1, kr(n, "rgba");
	}, e.prototype.traverse = function(e, t) {}, e.prototype.attrKV = function(e, t) {
		e === "textConfig" ? this.setTextConfig(t) : e === "textContent" ? this.setTextContent(t) : e === "clipPath" ? this.setClipPath(t) : e === "extra" ? (this.extra = this.extra || {}, M(this.extra, t)) : this[e] = t;
	}, e.prototype.hide = function() {
		this.ignore = !0, this.markRedraw();
	}, e.prototype.show = function() {
		this.ignore = !1, this.markRedraw();
	}, e.prototype.attr = function(e, t) {
		if (typeof e == "string") this.attrKV(e, t);
		else if (W(e)) for (var n = R(e), r = 0; r < n.length; r++) {
			var i = n[r];
			this.attrKV(i, e[i]);
		}
		return this.markRedraw(), this;
	}, e.prototype.saveCurrentToNormalState = function(e) {
		this._innerSaveToNormal(e);
		for (var t = this._normalState, n = 0; n < this.animators.length; n++) {
			var r = this.animators[n], i = r.__fromStateTransition;
			if (!(r.getLoop() || i && i !== "__zr_normal__")) {
				var a = r.targetName, o = a ? t[a] : t;
				r.saveTo(o);
			}
		}
	}, e.prototype._innerSaveToNormal = function(e) {
		var t = this._normalState;
		t ||= this._normalState = {}, e.textConfig && !t.textConfig && (t.textConfig = this.textConfig), this._savePrimaryToNormal(e, t, Sa);
	}, e.prototype._savePrimaryToNormal = function(e, t, n) {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e[i] != null && !(i in t) && (t[i] = this[i]);
		}
	}, e.prototype.hasState = function() {
		return this.currentStates.length > 0;
	}, e.prototype.getState = function(e) {
		return this.states[e];
	}, e.prototype.ensureState = function(e) {
		var t = this.states;
		return t[e] || (t[e] = {}), t[e];
	}, e.prototype.clearStates = function(e) {
		this.useState(xa, !1, e);
	}, e.prototype.useState = function(e, t, n, r) {
		var i = e === xa;
		if (!(!this.hasState() && i)) {
			var a = this.currentStates, o = this.stateTransition;
			if (!(P(a, e) >= 0 && (t || a.length === 1))) {
				var s;
				if (this.stateProxy && !i && (s = this.stateProxy(e)), s ||= this.states && this.states[e], !s && !i) {
					k("State " + e + " not exists.");
					return;
				}
				i || this.saveCurrentToNormalState(s);
				var c = this._textContent, l = Fa(this, c, s, r);
				l && !this.__inHover && (this.__inHover = l), this._applyStateObj(e, s, this._normalState, t, La(this, n, o), o);
				var u = this._textGuide;
				return c && c.useState(e, t, n, !!l), u && u.useState(e, t, n, !!l), i ? (this.currentStates = [], this._normalState = {}) : t ? this.currentStates.push(e) : this.currentStates = [e], this._updateAnimationTargets(), this.markRedraw(), !l && this.__inHover && (this.__inHover = 0, this.__dirty &= -2), s;
			}
		}
	}, e.prototype.useStates = function(e, t, n) {
		if (!e.length) this.clearStates();
		else {
			var r = [], i = this.currentStates, a = e.length, o = a === i.length;
			if (o) {
				for (var s = 0; s < a; s++) if (e[s] !== i[s]) {
					o = !1;
					break;
				}
			}
			if (o) return;
			for (var s = 0; s < a; s++) {
				var c = e[s], l = void 0;
				this.stateProxy && (l = this.stateProxy(c, e)), l ||= this.states[c], l && r.push(l);
			}
			var u = r[a - 1], d = this._textContent, f = Fa(this, d, u, n);
			f && !this.__inHover && (this.__inHover = f);
			var p = this._mergeStates(r), m = this.stateTransition;
			this.saveCurrentToNormalState(p), this._applyStateObj(e.join(","), p, this._normalState, !1, La(this, t, m), m);
			var h = this._textGuide;
			d && d.useStates(e, t, !!f), h && h.useStates(e, t, !!f), this._updateAnimationTargets(), this.currentStates = e.slice(), this.markRedraw(), !f && this.__inHover && (this.__inHover = 0, this.__dirty &= -2);
		}
	}, e.prototype.isSilent = function() {
		for (var e = this; e;) {
			if (e.silent) return !0;
			var t = e.__hostTarget;
			e = t ? e.ignoreHostSilent ? null : t : e.parent;
		}
		return !1;
	}, e.prototype._updateAnimationTargets = function() {
		for (var e = 0; e < this.animators.length; e++) {
			var t = this.animators[e];
			t.targetName && t.changeTarget(this[t.targetName]);
		}
	}, e.prototype.removeState = function(e) {
		var t = P(this.currentStates, e);
		if (t >= 0) {
			var n = this.currentStates.slice();
			n.splice(t, 1), this.useStates(n);
		}
	}, e.prototype.replaceState = function(e, t, n) {
		var r = this.currentStates.slice(), i = P(r, e), a = P(r, t) >= 0;
		i >= 0 ? a ? r.splice(i, 1) : r[i] = t : n && !a && r.push(t), this.useStates(r);
	}, e.prototype.toggleState = function(e, t) {
		t ? this.useState(e, !0) : this.removeState(e);
	}, e.prototype._mergeStates = function(e) {
		for (var t = {}, n, r = 0; r < e.length; r++) {
			var i = e[r];
			M(t, i), i.textConfig && (n ||= {}, M(n, i.textConfig));
		}
		return n && (t.textConfig = n), t;
	}, e.prototype._applyStateObj = function(e, t, n, r, i, a) {
		if (this.__inHover !== 1) {
			var o = !(t && r);
			t && t.textConfig ? (this.textConfig = M({}, r ? this.textConfig : n.textConfig), M(this.textConfig, t.textConfig)) : o && n.textConfig && (this.textConfig = n.textConfig);
			for (var s = {}, c = !1, l = 0; l < Sa.length; l++) {
				var u = Sa[l], d = i && Ca[u];
				t && t[u] != null ? d ? (c = !0, s[u] = t[u]) : this[u] = t[u] : o && n[u] != null && (d ? (c = !0, s[u] = n[u]) : this[u] = n[u]);
			}
			if (!i) for (var l = 0; l < this.animators.length; l++) {
				var f = this.animators[l], p = f.targetName;
				f.getLoop() || f.__changeFinalValue(p ? (t || n)[p] : t || n);
			}
			c && this._transitionState(e, s, a);
		}
	}, e.prototype._attachComponent = function(e) {
		if (!(e.__zr && !e.__hostTarget) && e !== this) {
			var t = this.__zr;
			t && e.addSelfToZr(t), e.__zr = t, e.__hostTarget = this;
		}
	}, e.prototype._detachComponent = function(e) {
		e.__zr && e.removeSelfFromZr(e.__zr), e.__zr = null, e.__hostTarget = null;
	}, e.prototype.getClipPath = function() {
		return this._clipPath;
	}, e.prototype.setClipPath = function(e) {
		this._clipPath && this._clipPath !== e && this.removeClipPath(), this._attachComponent(e), this._clipPath = e, this.markRedraw();
	}, e.prototype.removeClipPath = function() {
		var e = this._clipPath;
		e && (this._detachComponent(e), this._clipPath = null, this.markRedraw());
	}, e.prototype.getTextContent = function() {
		return this._textContent;
	}, e.prototype.setTextContent = function(e) {
		var t = this._textContent;
		t !== e && (t && t !== e && this.removeTextContent(), e.innerTransformable = new ra(), this._attachComponent(e), this._textContent = e, this.markRedraw());
	}, e.prototype.setTextConfig = function(e) {
		this.textConfig ||= {}, M(this.textConfig, e), this.markRedraw();
	}, e.prototype.removeTextConfig = function() {
		this.textConfig = null, this.markRedraw();
	}, e.prototype.removeTextContent = function() {
		var e = this._textContent;
		e && (e.innerTransformable = null, this._detachComponent(e), this._textContent = null, this._innerTextDefaultStyle = null, this.markRedraw());
	}, e.prototype.getTextGuideLine = function() {
		return this._textGuide;
	}, e.prototype.setTextGuideLine = function(e) {
		this._textGuide && this._textGuide !== e && this.removeTextGuideLine(), this._attachComponent(e), this._textGuide = e, this.markRedraw();
	}, e.prototype.removeTextGuideLine = function() {
		var e = this._textGuide;
		e && (this._detachComponent(e), this._textGuide = null, this.markRedraw());
	}, e.prototype.markRedraw = function() {
		this.__dirty |= 1;
		var e = this.__zr;
		e && (this.__inHover ? e.refreshHover() : e.refresh()), this.__hostTarget && this.__hostTarget.markRedraw();
	}, e.prototype.dirty = function() {
		this.markRedraw();
	}, e.prototype.addSelfToZr = function(e) {
		if (this.__zr !== e) {
			this.__zr = e;
			var t = this.animators;
			if (t) for (var n = 0; n < t.length; n++) e.animation.addAnimator(t[n]);
			this._clipPath && this._clipPath.addSelfToZr(e), this._textContent && this._textContent.addSelfToZr(e), this._textGuide && this._textGuide.addSelfToZr(e);
		}
	}, e.prototype.removeSelfFromZr = function(e) {
		if (this.__zr) {
			this.__zr = null;
			var t = this.animators;
			if (t) for (var n = 0; n < t.length; n++) e.animation.removeAnimator(t[n]);
			this._clipPath && this._clipPath.removeSelfFromZr(e), this._textContent && this._textContent.removeSelfFromZr(e), this._textGuide && this._textGuide.removeSelfFromZr(e);
		}
	}, e.prototype.animate = function(e, t, n) {
		var r = new Si(e ? this[e] : this, t, n);
		return e && (r.targetName = e), this.addAnimator(r, e), r;
	}, e.prototype.addAnimator = function(e, t) {
		var n = this.__zr, r = this;
		e.during(function() {
			r.updateDuringAnimation(t);
		}).done(function() {
			var t = r.animators, n = P(t, e);
			n >= 0 && t.splice(n, 1);
		}), this.animators.push(e), n && n.animation.addAnimator(e), n && n.wakeUp();
	}, e.prototype.updateDuringAnimation = function(e) {
		this.markRedraw();
	}, e.prototype.stopAnimation = function(e, t) {
		for (var n = this.animators, r = n.length, i = [], a = 0; a < r; a++) {
			var o = n[a];
			!e || e === o.scope ? o.stop(t) : i.push(o);
		}
		return this.animators = i, this;
	}, e.prototype.animateTo = function(e, t, n) {
		Oa(this, e, t, n);
	}, e.prototype.animateFrom = function(e, t, n) {
		Oa(this, e, t, n, !0);
	}, e.prototype._transitionState = function(e, t, n, r) {
		for (var i = Oa(this, t, n, r), a = 0; a < i.length; a++) i[a].__fromStateTransition = e;
	}, e.prototype.getBoundingRect = function() {
		return null;
	}, e.prototype.getPaintRect = function() {
		return null;
	}, e.initDefaultProps = (function() {
		var t = e.prototype;
		t.type = "element", t.name = "", t.ignore = t.silent = t.ignoreHostSilent = t.isGroup = t.draggable = t.dragging = t.ignoreClip = !1, t.__inHover = 0, t.__dirty = 1;
		function n(e, n, r, i) {
			Object.defineProperty(t, e, {
				get: function() {
					if (!this[n]) {
						var e = this[n] = [];
						a(this, e);
					}
					return this[n];
				},
				set: function(e) {
					this[r] = e[0], this[i] = e[1], this[n] = e, a(this, e);
				}
			});
			function a(e, t) {
				Object.defineProperty(t, 0, {
					get: function() {
						return e[r];
					},
					set: function(t) {
						e[r] = t;
					}
				}), Object.defineProperty(t, 1, {
					get: function() {
						return e[i];
					},
					set: function(t) {
						e[i] = t;
					}
				});
			}
		}
		Object.defineProperty && (n("position", "_legacyPos", "x", "y"), n("scale", "_legacyScale", "scaleX", "scaleY"), n("origin", "_legacyOrigin", "originX", "originY"));
	})(), e;
}();
F(Da, Qe), F(Da, ra);
function Oa(e, t, n, r, i) {
	n ||= {};
	var a = [];
	Pa(e, "", e, t, n, r, a, i);
	var o = a.length, s = !1, c = n.done, l = n.aborted, u = function() {
		s = !0, o--, o <= 0 && (s ? c && c() : l && l());
	}, d = function() {
		o--, o <= 0 && (s ? c && c() : l && l());
	};
	o || c && c(), a.length > 0 && n.during && a[0].during(function(e, t) {
		n.during(t);
	});
	for (var f = 0; f < a.length; f++) {
		var p = a[f];
		u && p.done(u), d && p.aborted(d), n.force && p.duration(n.duration), p.start(n.easing);
	}
	return a;
}
function ka(e, t, n) {
	for (var r = 0; r < n; r++) e[r] = t[r];
}
function Aa(e) {
	return ne(e[0]);
}
function ja(e, t, n) {
	if (ne(t[n])) if (ne(e[n]) || (e[n] = []), ue(t[n])) {
		var r = t[n].length;
		e[n].length !== r && (e[n] = new t[n].constructor(r), ka(e[n], t[n], r));
	} else {
		var i = t[n], a = e[n], o = i.length;
		if (Aa(i)) for (var s = i[0].length, c = 0; c < o; c++) a[c] ? ka(a[c], i[c], s) : a[c] = Array.prototype.slice.call(i[c]);
		else ka(a, i, o);
		a.length = i.length;
	}
	else e[n] = t[n];
}
function Ma(e, t) {
	return e === t || ne(e) && ne(t) && Na(e, t);
}
function Na(e, t) {
	var n = e.length;
	if (n !== t.length) return !1;
	for (var r = 0; r < n; r++) if (e[r] !== t[r]) return !1;
	return !0;
}
function Pa(e, t, n, r, i, a, o, s) {
	for (var c = R(r), l = i.duration, u = i.delay, d = i.additive, f = i.setToFinal, p = !W(a), m = e.animators, h = [], g = 0; g < c.length; g++) {
		var _ = c[g], v = r[_];
		if (v != null && n[_] != null && (p || a[_])) if (W(v) && !ne(v) && !fe(v)) {
			if (t) {
				s || (n[_] = v, e.updateDuringAnimation(t));
				continue;
			}
			Pa(e, _, n[_], v, i, a && a[_], o, s);
		} else h.push(_);
		else s || (n[_] = v, e.updateDuringAnimation(t), h.push(_));
	}
	var y = h.length;
	if (!d && y) for (var b = 0; b < m.length; b++) {
		var x = m[b];
		if (x.targetName === t && x.stopTracks(h)) {
			var S = P(m, x);
			m.splice(S, 1);
		}
	}
	if (i.force || (h = ie(h, function(e) {
		return !Ma(r[e], n[e]);
	}), y = h.length), y > 0 || i.force && !o.length) {
		var C = void 0, w = void 0, T = void 0;
		if (s) {
			w = {}, f && (C = {});
			for (var b = 0; b < y; b++) {
				var _ = h[b];
				w[_] = n[_], f ? C[_] = r[_] : n[_] = r[_];
			}
		} else if (f) {
			T = {};
			for (var b = 0; b < y; b++) {
				var _ = h[b];
				T[_] = ci(n[_]), ja(n, r, _);
			}
		}
		var x = new Si(n, !1, !1, d ? ie(m, function(e) {
			return e.targetName === t;
		}) : null);
		x.targetName = t, i.scope && (x.scope = i.scope), f && C && x.whenWithKeys(0, C, h), T && x.whenWithKeys(0, T, h), x.whenWithKeys(l ?? 500, s ? w : r, h).delay(u || 0), e.addAnimator(x, t), o.push(x);
	}
}
function Fa(e, t, n, r) {
	return !(n && n.hoverLayer || r) || Ia(e) || t && Ia(t) ? 0 : 1;
}
function Ia(e) {
	return e.type === "text" || e.type === "tspan";
}
function La(e, t, n) {
	return !t && !e.__inHover && n && n.duration > 0;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/Group.js
var Ra = function(e) {
	Ne(t, e);
	function t(t) {
		var n = e.call(this) || this;
		return n.isGroup = !0, n._children = [], n.attr(t), n;
	}
	return t.prototype.childrenRef = function() {
		return this._children;
	}, t.prototype.children = function() {
		return this._children.slice();
	}, t.prototype.childAt = function(e) {
		return this._children[e];
	}, t.prototype.childOfName = function(e) {
		for (var t = this._children, n = 0; n < t.length; n++) if (t[n].name === e) return t[n];
	}, t.prototype.childCount = function() {
		return this._children.length;
	}, t.prototype.add = function(e) {
		return e && e !== this && e.parent !== this && (this._children.push(e), this._doAdd(e)), this;
	}, t.prototype.addBefore = function(e, t) {
		if (e && e !== this && e.parent !== this && t && t.parent === this) {
			var n = this._children, r = n.indexOf(t);
			r >= 0 && (n.splice(r, 0, e), this._doAdd(e));
		}
		return this;
	}, t.prototype.replace = function(e, t) {
		var n = P(this._children, e);
		return n >= 0 && this.replaceAt(t, n), this;
	}, t.prototype.replaceAt = function(e, t) {
		var n = this._children, r = n[t];
		if (e && e !== this && e.parent !== this && e !== r) {
			n[t] = e, r.parent = null;
			var i = this.__zr;
			i && r.removeSelfFromZr(i), this._doAdd(e);
		}
		return this;
	}, t.prototype._doAdd = function(e) {
		e.parent && e.parent.remove(e), e.parent = this;
		var t = this.__zr;
		t && t !== e.__zr && e.addSelfToZr(t), t && t.refresh();
	}, t.prototype.remove = function(e) {
		var t = this.__zr, n = this._children, r = P(n, e);
		return r < 0 ? this : (n.splice(r, 1), e.parent = null, t && e.removeSelfFromZr(t), t && t.refresh(), this);
	}, t.prototype.removeAll = function() {
		for (var e = this._children, t = this.__zr, n = 0; n < e.length; n++) {
			var r = e[n];
			t && r.removeSelfFromZr(t), r.parent = null;
		}
		return e.length = 0, this;
	}, t.prototype.eachChild = function(e, t) {
		for (var n = this._children, r = 0; r < n.length; r++) {
			var i = n[r];
			e.call(t, i, r);
		}
		return this;
	}, t.prototype.traverse = function(e, t) {
		for (var n = 0; n < this._children.length; n++) {
			var r = this._children[n], i = e.call(t, r);
			r.isGroup && !i && r.traverse(e, t);
		}
		return this;
	}, t.prototype.addSelfToZr = function(t) {
		e.prototype.addSelfToZr.call(this, t);
		for (var n = 0; n < this._children.length; n++) this._children[n].addSelfToZr(t);
	}, t.prototype.removeSelfFromZr = function(t) {
		e.prototype.removeSelfFromZr.call(this, t);
		for (var n = 0; n < this._children.length; n++) this._children[n].removeSelfFromZr(t);
	}, t.prototype.getBoundingRect = function(e) {
		for (var t = new q(0, 0, 0, 0), n = e || this._children, r = [], i = null, a = 0; a < n.length; a++) {
			var o = n[a];
			if (!(o.ignore || o.invisible)) {
				var s = o.getBoundingRect(), c = o.getLocalTransform(r);
				c ? (q.applyTransform(t, s, c), i ||= t.clone(), i.union(t)) : (i ||= s.clone(), i.union(s));
			}
		}
		return i || t;
	}, t;
}(Da);
Ra.prototype.type = "group";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/zrender.js
var za = {}, Ba = {};
function Va(e) {
	delete Ba[e];
}
function Ha(e) {
	if (!e) return !1;
	if (typeof e == "string") return Ar(e, 1) < Ki;
	if (e.colorStops) {
		for (var t = e.colorStops, n = 0, r = t.length, i = 0; i < r; i++) n += Ar(t[i].color, 1);
		return n /= r, n < Ki;
	}
	return !1;
}
var Ua = function() {
	function e(e, t, n) {
		var r = this;
		this._sleepAfterStill = 10, this._stillFrameAccum = 0, this._needsRefresh = !0, this._needsRefreshHover = !1, this._darkMode = !1, n ||= {}, this.dom = t, this.id = e;
		var i = new An(), a = n.renderer || "canvas";
		za[a] || (a = R(za)[0]), n.useDirtyRect = n.useDirtyRect == null ? !1 : n.useDirtyRect;
		var s = new za[a](t, i, n, e), c = n.ssr || s.ssrOnly;
		this.storage = i, this.painter = s;
		var l = !o.node && !o.worker && !c ? new Ui(s.getViewportRoot(), s.root) : null, u = n.useCoarsePointer, d = u == null || u === "auto" ? o.touchEventsSupported : !!u, f = 44, p;
		d && (p = G(n.pointerSize, f)), this.handler = new pn(i, s, l, s.root, p), this.animation = new wi({ stage: { update: c ? null : function() {
			return r._flush(!1);
		} } }), c || this.animation.start();
	}
	return e.prototype.add = function(e) {
		this._disposed || !e || (this.storage.addRoot(e), e.addSelfToZr(this), this.refresh());
	}, e.prototype.remove = function(e) {
		this._disposed || !e || (this.storage.delRoot(e), e.removeSelfFromZr(this), this.refresh());
	}, e.prototype.configLayer = function(e, t) {
		this._disposed || (this.painter.configLayer && this.painter.configLayer(e, t), this.refresh());
	}, e.prototype.setBackgroundColor = function(e) {
		this._disposed || (this.painter.setBackgroundColor && this.painter.setBackgroundColor(e), this.refresh(), this._backgroundColor = e, this._darkMode = Ha(e));
	}, e.prototype.getBackgroundColor = function() {
		return this._backgroundColor;
	}, e.prototype.setDarkMode = function(e) {
		this._darkMode = e;
	}, e.prototype.isDarkMode = function() {
		return this._darkMode;
	}, e.prototype.refreshImmediately = function(e) {
		this._disposed || this._refresh({
			animUpdate: !e,
			refresh: !0,
			refreshHover: !1
		});
	}, e.prototype._refresh = function(e) {
		e.animUpdate && this.animation.update(!0), this._needsRefresh = this._needsRefreshHover = !1, this.painter.refresh({
			refresh: e.refresh,
			refreshHover: e.refreshHover
		}), this._needsRefresh = this._needsRefreshHover = !1;
	}, e.prototype.refresh = function() {
		this._disposed || (this._needsRefresh = !0, this.animation.start());
	}, e.prototype.flush = function() {
		this._disposed || this._flush(!0);
	}, e.prototype._flush = function(e) {
		var t, n = Ci(), r = this._needsRefresh, i = this._needsRefreshHover;
		(r || i) && (t = !0, this._refresh({
			animUpdate: e,
			refresh: r,
			refreshHover: i
		}));
		var a = Ci();
		t ? (this._stillFrameAccum = 0, this.trigger("rendered", { elapsedTime: a - n })) : this._sleepAfterStill > 0 && (this._stillFrameAccum++, this._stillFrameAccum > this._sleepAfterStill && this.animation.stop());
	}, e.prototype.setSleepAfterStill = function(e) {
		this._sleepAfterStill = e;
	}, e.prototype.wakeUp = function() {
		this._disposed || (this.animation.start(), this._stillFrameAccum = 0);
	}, e.prototype.refreshHover = function() {
		this._needsRefreshHover = !0;
	}, e.prototype.refreshHoverImmediately = function() {
		this._disposed || this._refresh({
			animUpdate: !1,
			refresh: !1,
			refreshHover: !0
		});
	}, e.prototype.resize = function(e) {
		this._disposed || (e ||= {}, this.painter.resize(e.width, e.height), this.handler.resize());
	}, e.prototype.clearAnimation = function() {
		this._disposed || this.animation.clear();
	}, e.prototype.getWidth = function() {
		if (!this._disposed) return this.painter.getWidth();
	}, e.prototype.getHeight = function() {
		if (!this._disposed) return this.painter.getHeight();
	}, e.prototype.setCursorStyle = function(e) {
		this._disposed || this.handler.setCursorStyle(e);
	}, e.prototype.findHover = function(e, t) {
		if (!this._disposed) return this.handler.findHover(e, t);
	}, e.prototype.on = function(e, t, n) {
		return this._disposed || this.handler.on(e, t, n), this;
	}, e.prototype.off = function(e, t) {
		this._disposed || this.handler.off(e, t);
	}, e.prototype.trigger = function(e, t) {
		this._disposed || this.handler.trigger(e, t);
	}, e.prototype.clear = function() {
		if (!this._disposed) {
			for (var e = this.storage.getRoots(), t = 0; t < e.length; t++) e[t] instanceof Ra && e[t].removeSelfFromZr(this);
			this.storage.delAllRoots(), this.painter.clear();
		}
	}, e.prototype.dispose = function() {
		this._disposed || (this.animation.stop(), this.clear(), this.storage.dispose(), this.painter.dispose(), this.handler.dispose(), this.animation = this.storage = this.painter = this.handler = null, this._disposed = !0, Va(this.id));
	}, e;
}();
function Wa(e, t) {
	var n = new Ua(O(), e, t);
	return Ba[n.id] = n, n;
}
function Ga(e, t) {
	za[e] = t;
}
var Ka;
function qa(e) {
	if (typeof Ka == "function") return Ka(e);
}
function Ja(e) {
	Ka = e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/number.js
var Ya = 1e-4, Xa = 20;
function Za(e) {
	return e.replace(/^\s+|\s+$/g, "");
}
var Qa = Math.min, J = Math.max, $a = Math.abs, eo = Math.round, to = Math.floor, no = Math.ceil, ro = Math.pow, io = Math.log, ao = Math.LN10, oo = Math.PI, so = Math.random;
function co(e, t, n, r) {
	var i = t[0], a = t[1], o = n[0], s = n[1], c = a - i, l = s - o;
	if (c === 0) return l === 0 ? o : (o + s) / 2;
	if (r) {
		if (c > 0) {
			if (e <= i) return o;
			if (e >= a) return s;
		} else if (e >= i) return o;
		else if (e <= a) return s;
	} else {
		if (e === i) return o;
		if (e === a) return s;
	}
	return (e - i) / c * l + o;
}
var lo = uo;
function uo(e, t, n) {
	switch (e) {
		case "center":
		case "middle":
			e = "50%";
			break;
		case "left":
		case "top":
			e = "0%";
			break;
		case "right":
		case "bottom":
			e = "100%";
			break;
	}
	return fo(e, t, n);
}
function fo(e, t, n) {
	return U(e) ? po(e) ? parseFloat(e) / 100 * t + (n || 0) : parseFloat(e) : e == null ? NaN : +e;
}
function po(e) {
	return !!Za(e).match(/%$/);
}
function Y(e, t, n) {
	return isNaN(t) ? n ? "" + e : +e : (t = Qa(J(0, t), Xa), e = (+e).toFixed(t), n ? e : +e);
}
function mo(e) {
	return e.sort(function(e, t) {
		return e - t;
	}), e;
}
function ho(e) {
	if (e = +e, isNaN(e)) return 0;
	if (e > 1e-14) {
		for (var t = 1, n = 0; n < 15; n++, t *= 10) if (eo(e * t) / t === e) return n;
	}
	return go(e);
}
function go(e) {
	var t = e.toString().toLowerCase(), n = t.indexOf("e"), r = n > 0 ? +t.slice(n + 1) : 0, i = n > 0 ? n : t.length, a = t.indexOf(".");
	return J(0, (a < 0 ? 0 : i - 1 - a) - r);
}
function _o(e, t, n) {
	var r = $a(e[1] - e[0]);
	if (!isFinite(r) || r === 0) return NaN;
	var i = io(2 * $a(n || 1) * $a(r)) / ao, a = io($a(t)) / ao, o = J(0, no(-i + a));
	return isFinite(o) || (o = NaN), o;
}
function vo(e, t) {
	var n = J(ho(e), ho(t)), r = e + t;
	return n > Xa ? r : Y(r, n);
}
var yo = ro(2, 53) - 1;
function bo(e) {
	var t = oo * 2;
	return (e % t + t) % t;
}
function xo(e) {
	return e > -Ya && e < Ya;
}
var So = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d{1,2})(?::(\d{1,2})(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;
function Co(e) {
	if (e instanceof Date) return e;
	if (U(e)) {
		var t = So.exec(e);
		if (!t) return /* @__PURE__ */ new Date(NaN);
		if (t[8]) {
			var n = +t[4] || 0;
			return t[8].toUpperCase() !== "Z" && (n -= +t[8].slice(0, 3)), new Date(Date.UTC(+t[1], (t[2] || 1) - 1, +t[3] || 1, n, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0));
		} else return new Date(+t[1], (t[2] || 1) - 1, +t[3] || 1, +t[4] || 0, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0);
	} else if (e == null) return /* @__PURE__ */ new Date(NaN);
	return new Date(eo(e));
}
function wo(e) {
	return ro(10, To(e));
}
function To(e) {
	if (e === 0) return 0;
	var t = to(io(e) / ao);
	return e / ro(10, t) >= 10 && t++, t;
}
function Eo(e, t) {
	var n = To(e), r = ro(10, n), i = e / r;
	return e = (t === 2 ? 1 : t ? i < 1.5 ? 1 : i < 2.5 ? 2 : i < 4 ? 3 : i < 7 ? 5 : 10 : i < 1 ? 1 : i < 2 ? 2 : i < 3 ? 3 : i < 5 ? 5 : 10) * r, Y(e, -n);
}
function Do(e) {
	var t = parseFloat(e);
	return t == e && (t !== 0 || !U(e) || e.indexOf("x") <= 0) ? t : NaN;
}
function Oo(e) {
	return !isNaN(Do(e));
}
function ko() {
	return eo(so() * 9);
}
function Ao(e, t) {
	return t === 0 ? e : Ao(t, e % t);
}
function jo(e, t) {
	return e == null ? t : t == null ? e : e * t / Ao(e, t);
}
function Mo(e) {
	return e != null && isFinite(e);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/log.js
var No = "[ECharts] ", Po = {}, Fo = typeof console < "u" && console.warn && console.log;
function Io(e, t, n) {
	if (Fo) {
		if (n) {
			if (Po[t]) return;
			Po[t] = !0;
		}
		console[e](No + t);
	}
}
function Lo(e, t) {
	Io("error", e, t);
}
function Ro(e) {
	throw Error(e);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/model.js
function zo(e, t, n) {
	return (t - e) * n + e;
}
var Bo = "series\0", Vo = "\0_ec_\0";
function Ho(e) {
	return e instanceof Array ? e : e == null ? [] : [e];
}
function Uo(e, t, n) {
	if (e) {
		e[t] = e[t] || {}, e.emphasis = e.emphasis || {}, e.emphasis[t] = e.emphasis[t] || {};
		for (var r = 0, i = n.length; r < i; r++) {
			var a = n[r];
			!e.emphasis[t].hasOwnProperty(a) && e[t].hasOwnProperty(a) && (e.emphasis[t][a] = e[t][a]);
		}
	}
}
var Wo = /* @__PURE__ */ "fontStyle.fontWeight.fontSize.fontFamily.rich.tag.color.textBorderColor.textBorderWidth.width.height.lineHeight.align.verticalAlign.baseline.shadowColor.shadowBlur.shadowOffsetX.shadowOffsetY.textShadowColor.textShadowBlur.textShadowOffsetX.textShadowOffsetY.backgroundColor.borderColor.borderWidth.borderRadius.padding".split(".");
function Go(e) {
	return W(e) && !V(e) && !(e instanceof Date) ? e.value : e;
}
function Ko(e) {
	return W(e) && !(e instanceof Array);
}
function qo(e, t, n) {
	var r = n === "normalMerge", i = n === "replaceMerge", a = n === "replaceAll";
	e ||= [], t = (t || []).slice();
	var o = K();
	I(t, function(e, n) {
		if (!W(e)) {
			t[n] = null;
			return;
		}
	});
	var s = Jo(e, o, n);
	return (r || i) && Yo(s, e, o, t), r && Xo(s, t), r || i ? Zo(s, t, i) : a && Qo(s, t), $o(s), s;
}
function Jo(e, t, n) {
	var r = [];
	if (n === "replaceAll") return r;
	for (var i = 0; i < e.length; i++) {
		var a = e[i];
		a && a.id != null && t.set(a.id, i), r.push({
			existing: n === "replaceMerge" || is(a) ? null : a,
			newOption: null,
			keyInfo: null,
			brandNew: null
		});
	}
	return r;
}
function Yo(e, t, n, r) {
	I(r, function(i, a) {
		if (!(!i || i.id == null)) {
			var o = ts(i.id), s = n.get(o);
			if (s != null) {
				var c = e[s];
				ve(!c.newOption, "Duplicated option on id \"" + o + "\"."), c.newOption = i, c.existing = t[s], r[a] = null;
			}
		}
	});
}
function Xo(e, t) {
	I(t, function(n, r) {
		if (!(!n || n.name == null)) for (var i = 0; i < e.length; i++) {
			var a = e[i].existing;
			if (!e[i].newOption && a && (a.id == null || n.id == null) && !is(n) && !is(a) && es("name", a, n)) {
				e[i].newOption = n, t[r] = null;
				return;
			}
		}
	});
}
function Zo(e, t, n) {
	I(t, function(t) {
		if (t) {
			for (var r, i = 0; (r = e[i]) && (r.newOption || is(r.existing) || r.existing && t.id != null && !es("id", t, r.existing));) i++;
			r ? (r.newOption = t, r.brandNew = n) : e.push({
				newOption: t,
				brandNew: n,
				existing: null,
				keyInfo: null
			}), i++;
		}
	});
}
function Qo(e, t) {
	I(t, function(t) {
		e.push({
			newOption: t,
			brandNew: !0,
			existing: null,
			keyInfo: null
		});
	});
}
function $o(e) {
	var t = K();
	I(e, function(e) {
		var n = e.existing;
		n && t.set(n.id, e);
	}), I(e, function(e) {
		var n = e.newOption;
		ve(!n || n.id == null || !t.get(n.id) || t.get(n.id) === e, "id duplicates: " + (n && n.id)), n && n.id != null && t.set(n.id, e), !e.keyInfo && (e.keyInfo = {});
	}), I(e, function(e, n) {
		var r = e.existing, i = e.newOption, a = e.keyInfo;
		if (W(i)) {
			if (a.name = i.name == null ? r ? r.name : Bo + n : ts(i.name), r) a.id = ts(r.id);
			else if (i.id != null) a.id = ts(i.id);
			else {
				var o = 0;
				do
					a.id = "\0" + a.name + "\0" + o++;
				while (t.get(a.id));
			}
			t.set(a.id, e);
		}
	});
}
function es(e, t, n) {
	var r = ns(t[e], null), i = ns(n[e], null);
	return r != null && i != null && r === i;
}
function ts(e) {
	return ns(e, "");
}
function ns(e, t) {
	return e == null ? t : U(e) ? e : ce(e) || se(e) ? e + "" : t;
}
function rs(e) {
	var t = e.name;
	return !!(t && t.indexOf(Bo));
}
function is(e) {
	return e && e.id != null && ts(e.id).indexOf(Vo) === 0;
}
function as(e, t, n) {
	I(e, function(e) {
		var r = e.newOption;
		W(r) && (e.keyInfo.mainType = t, e.keyInfo.subType = os(t, r, e.existing, n));
	});
}
function os(e, t, n, r) {
	return t.type ? t.type : n ? n.subType : r.determineSubType(e, t);
}
function ss(e, t) {
	if (t.dataIndexInside != null) return t.dataIndexInside;
	if (t.dataIndex != null) return V(t.dataIndex) ? L(t.dataIndex, function(t) {
		return e.indexOfRawIndex(t);
	}) : e.indexOfRawIndex(t.dataIndex);
	if (t.name != null) return V(t.name) ? L(t.name, function(t) {
		return e.indexOfName(t);
	}) : e.indexOfName(t.name);
}
function X() {
	var e = "__ec_inner_" + cs++;
	return function(t) {
		return t[e] || (t[e] = {});
	};
}
var cs = ko();
function ls(e, t, n) {
	var r = us(t, n), i = r.mainTypeSpecified, a = r.queryOptionMap, o = r.others, s = n ? n.defaultMainType : null;
	return !i && s && a.set(s, {}), a.each(function(t, r) {
		var i = ps(e, r, t, {
			useDefault: s === r,
			enableAll: n && n.enableAll != null ? n.enableAll : !0,
			enableNone: n && n.enableNone != null ? n.enableNone : !0
		});
		o[r + "Models"] = i.models, o[r + "Model"] = i.models[0];
	}), o;
}
function us(e, t) {
	var n;
	if (U(e)) {
		var r = {};
		r[e + "Index"] = 0, n = r;
	} else n = e;
	var i = K(), a = {}, o = !1;
	return I(n, function(e, n) {
		if (n === "dataIndex" || n === "dataIndexInside") {
			a[n] = e;
			return;
		}
		var r = n.match(/^(\w+)(Index|Id|Name)$/) || [], s = r[1], c = (r[2] || "").toLowerCase();
		if (!(!s || !c || t && t.includeMainTypes && P(t.includeMainTypes, s) < 0)) {
			o ||= !!s;
			var l = i.get(s) || i.set(s, {});
			l[c] = e;
		}
	}), {
		mainTypeSpecified: o,
		queryOptionMap: i,
		others: a
	};
}
var ds = {
	useDefault: !0,
	enableAll: !1,
	enableNone: !1
}, fs = {
	useDefault: !1,
	enableAll: !0,
	enableNone: !0
};
function ps(e, t, n, r) {
	r ||= ds;
	var i = n.index, a = n.id, o = n.name, s = {
		models: null,
		specified: i != null || a != null || o != null
	};
	if (!s.specified) {
		var c = void 0;
		return s.models = r.useDefault && (c = e.getComponent(t)) ? [c] : [], s;
	}
	if (i === "none" || i === !1) {
		if (r.enableNone) return s.models = [], s;
		i = -1;
	}
	return i === "all" && (i = r.enableAll ? a = o = null : -1), s.models = e.queryComponents({
		mainType: t,
		index: i,
		id: a,
		name: o
	}), s;
}
function ms(e, t, n) {
	var r = {};
	r[t + "Id"] = e[t + "Id"], r[t + "Index"] = e[t + "Index"], r[t + "Name"] = e[t + "Name"];
	var i = {
		mainType: t,
		query: r
	};
	return n && (i.subType = n), i;
}
function hs(e, t, n) {
	e.setAttribute ? e.setAttribute(t, n) : e[t] = n;
}
function gs(e, t) {
	return e.getAttribute ? e.getAttribute(t) : e[t];
}
function _s(e) {
	return e === "auto" ? o.domSupported ? "html" : "richText" : e || "html";
}
function vs(e, t, n, r, i) {
	var a = t == null || t === "auto";
	if (r == null) return r;
	if (ce(r)) {
		var o = zo(n || 0, r, i);
		return Y(o, a ? Math.max(ho(n || 0), ho(r)) : t);
	} else if (U(r)) return i < 1 ? n : r;
	else {
		for (var s = [], c = n, l = r, u = Math.max(c ? c.length : 0, l.length), d = 0; d < u; ++d) {
			var f = e.getDimensionInfo(d);
			if (f && f.type === "ordinal") s[d] = (i < 1 && c ? c : l)[d];
			else {
				var p = c && c[d] ? c[d] : 0, m = l[d], o = zo(p, m, i);
				s[d] = Y(o, a ? Math.max(ho(p), ho(m)) : t);
			}
		}
		return s;
	}
}
(function() {
	function e() {}
	return e.prototype.reset = function(e, t, n, r) {
		return this._list = e, this._step = r ||= 1, this._idx = t, this._end = n ?? (r > 0 ? e.length : 0), this.item = null, this.key = NaN, this;
	}, e.prototype.next = function() {
		return (this._step > 0 ? this._idx < this._end : this._idx >= this._end) ? (this.item = this._list[this._idx], this.key = this._idx += this._step, !0) : !1;
	}, e;
})();
function ys() {
	return [Infinity, -Infinity];
}
function bs(e, t) {
	ws(t) && (t < e[0] && (e[0] = t), t > e[1] && (e[1] = t));
}
function xs(e, t) {
	ws(t) && t < e[0] && (e[0] = t);
}
function Ss(e, t) {
	ws(t) && t > e[1] && (e[1] = t);
}
function Cs(e, t) {
	Ts(t[0], t[1]) && (t[0] < e[0] && (e[0] = t[0]), t[1] > e[1] && (e[1] = t[1]));
}
function ws(e) {
	return e != null && isFinite(e);
}
function Ts(e, t) {
	return ws(e) && ws(t) && e <= t;
}
function Es(e) {
	var t = e[1] - e[0];
	return isFinite(t) && t >= 0;
}
function Ds(e) {
	Ts(e[0], e[1]) && e[0] > e[1] && (e[0] = e[1]);
}
function Os() {
	var e = "__ec_once_" + ks++;
	return function(t, n) {
		ke(t, e) || (t[e] = 1, n());
	};
}
var ks = ko();
function As(e, t, n) {
	var r = K(), i = 0;
	I(e, function(a) {
		var o = t(a), s = r.get(o) || 0;
		n && n(a, s), !s && !n && (e[i++] = a), r.set(o, s + 1);
	}), n || (e.length = i);
}
function js(e) {
	return e.value + "";
}
function Ms(e) {
	return e + "";
}
function Ns(e, t) {
	return G(t, !0) ? e.seriesIndex + 2 : 0;
}
function Ps(e, t, n) {
	var r = e.getData().count();
	return {
		progressiveRender: n.progressiveEnabled && t.incrementalPrepareRender && r >= n.threshold,
		large: e.get("large") && r >= e.get("largeThreshold"),
		modDataCount: e.get("progressiveChunkMode") === "mod" ? e.getData().count() : null
	};
}
function Fs(e) {
	return { overallReset: e };
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/clazz.js
var Is = ".", Ls = "___EC__COMPONENT__CONTAINER___", Rs = "___EC__EXTENDED_CLASS___";
function zs(e) {
	var t = {
		main: "",
		sub: ""
	};
	if (e) {
		var n = e.split(Is);
		t.main = n[0] || "", t.sub = n[1] || "";
	}
	return t;
}
function Bs(e) {
	ve(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(e), "componentType \"" + e + "\" illegal");
}
function Vs(e) {
	return !!(e && e[Rs]);
}
function Hs(e, t) {
	e.$constructor = e, e.extend = function(e) {
		var t = this, n;
		return Us(t) ? n = function(e) {
			i(t, e);
			function t() {
				return e.apply(this, arguments) || this;
			}
			return t;
		}(t) : (n = function() {
			(e.$constructor || t).apply(this, arguments);
		}, te(n, this)), M(n.prototype, e), n[Rs] = !0, n.extend = this.extend, n.superCall = qs, n.superApply = Js, n.superClass = t, n;
	};
}
function Us(e) {
	return H(e) && /^class\s/.test(Function.prototype.toString.call(e));
}
function Ws(e, t) {
	e.extend = t.extend;
}
var Gs = Math.round(Math.random() * 10);
function Ks(e) {
	var t = ["__\0is_clz", Gs++].join("_");
	e.prototype[t] = !0, e.isInstance = function(e) {
		return !!(e && e[t]);
	};
}
function qs(e, t) {
	var n = [...arguments].slice(2);
	return this.superClass.prototype[t].apply(e, n);
}
function Js(e, t, n) {
	return this.superClass.prototype[t].apply(e, n);
}
function Ys(e) {
	var t = {};
	e.registerClass = function(e) {
		var r = e.type || e.prototype.type;
		if (r) {
			Bs(r), e.prototype.type = r;
			var i = zs(r);
			if (!i.sub) t[i.main] = e;
			else if (i.sub !== Ls) {
				var a = n(i);
				a[i.sub] = e;
			}
		}
		return e;
	}, e.getClass = function(e, n, r) {
		var i = t[e];
		if (i && i[Ls] && (i = n ? i[n] : null), r && !i) throw Error(n ? "Component " + e + "." + (n || "") + " is used but not imported." : e + ".type should be specified.");
		return i;
	}, e.getClassesByMainType = function(e) {
		var n = zs(e), r = [], i = t[n.main];
		return i && i[Ls] ? I(i, function(e, t) {
			t !== Ls && r.push(e);
		}) : r.push(i), r;
	}, e.hasClass = function(e) {
		return !!t[zs(e).main];
	}, e.getAllClassMainTypes = function() {
		var e = [];
		return I(t, function(t, n) {
			e.push(n);
		}), e;
	}, e.hasSubTypes = function(e) {
		var n = t[zs(e).main];
		return n && n[Ls];
	};
	function n(e) {
		var n = t[e.main];
		return (!n || !n[Ls]) && (n = t[e.main] = {}, n[Ls] = !0), n;
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/mixin/makeStyleMapper.js
function Xs(e, t) {
	for (var n = 0; n < e.length; n++) e[n][1] || (e[n][1] = e[n][0]);
	return t ||= !1, function(n, r, i) {
		for (var a = {}, o = 0; o < e.length; o++) {
			var s = e[o][1];
			if (!(r && P(r, s) >= 0 || i && P(i, s) < 0)) {
				var c = n.getShallow(s, t);
				c != null && (a[e[o][0]] = c);
			}
		}
		return a;
	};
}
var Zs = Xs([
	["fill", "color"],
	["shadowBlur"],
	["shadowOffsetX"],
	["shadowOffsetY"],
	["opacity"],
	["shadowColor"]
]), Qs = function() {
	function e() {}
	return e.prototype.getAreaStyle = function(e, t) {
		return Zs(this, e, t);
	}, e;
}(), $s = new lr(50);
function ec(e) {
	if (typeof e == "string") {
		var t = $s.get(e);
		return t && t.image;
	} else return e;
}
function tc(e, t, n, r, i) {
	if (!e) return t;
	if (typeof e == "string") {
		if (t && t.__zrImageSrc === e || !n) return t;
		var a = $s.get(e), o = {
			hostEl: n,
			cb: r,
			cbPayload: i
		};
		return a ? (t = a.image, !rc(t) && a.pending.push(o)) : (t = m.loadImage(e, nc, nc), t.__zrImageSrc = e, $s.put(e, t.__cachedImgObj = {
			image: t,
			pending: [o]
		})), t;
	} else return e;
}
function nc() {
	var e = this.__cachedImgObj;
	this.onload = this.onerror = this.__cachedImgObj = null;
	for (var t = 0; t < e.pending.length; t++) {
		var n = e.pending[t], r = n.cb;
		r && r(this, n.cbPayload), n.hostEl.dirty();
	}
	e.pending.length = 0;
}
function rc(e) {
	return e && e.width && e.height;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/helper/parseText.js
var ic = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g;
function ac(e, t, n, r, i, a) {
	if (!n) {
		e.text = "", e.isTruncated = !1;
		return;
	}
	var o = (t + "").split("\n");
	a = oc(n, r, i, a);
	for (var s = !1, c = {}, l = 0, u = o.length; l < u; l++) sc(c, o[l], a), o[l] = c.textLine, s ||= c.isTruncated;
	e.text = o.join("\n"), e.isTruncated = s;
}
function oc(e, t, n, r) {
	r ||= {};
	var i = M({}, r);
	n = G(n, "..."), i.maxIterations = G(r.maxIterations, 2);
	var a = i.minChar = G(r.minChar, 0), o = i.fontMeasureInfo = sa(t), s = o.asciiCharWidth;
	i.placeholder = G(r.placeholder, "");
	for (var c = e = Math.max(0, e - 1), l = 0; l < a && c >= s; l++) c -= s;
	var u = pa(o, n);
	return u > c && (n = "", u = 0), c = e - u, i.ellipsis = n, i.ellipsisWidth = u, i.contentWidth = c, i.containerWidth = e, i;
}
function sc(e, t, n) {
	var r = n.containerWidth, i = n.contentWidth, a = n.fontMeasureInfo;
	if (!r) {
		e.textLine = "", e.isTruncated = !1;
		return;
	}
	var o = pa(a, t);
	if (o <= r) {
		e.textLine = t, e.isTruncated = !1;
		return;
	}
	for (var s = 0;; s++) {
		if (o <= i || s >= n.maxIterations) {
			t += n.ellipsis;
			break;
		}
		var c = s === 0 ? cc(t, i, a) : o > 0 ? Math.floor(t.length * i / o) : 0;
		t = t.substr(0, c), o = pa(a, t);
	}
	t === "" && (t = n.placeholder), e.textLine = t, e.isTruncated = !0;
}
function cc(e, t, n) {
	for (var r = 0, i = 0, a = e.length; i < a && r < t; i++) r += fa(n, e.charCodeAt(i));
	return i;
}
function lc(e, t, n, r) {
	var i = Sc(e), a = t.overflow, o = t.padding, s = o ? o[1] + o[3] : 0, c = o ? o[0] + o[2] : 0, l = t.font, u = a === "truncate", d = va(l), f = G(t.lineHeight, d), p = t.lineOverflow === "truncate", m = !1, h = t.width;
	h == null && n != null && (h = n - s);
	var g = t.height;
	g == null && r != null && (g = r - c);
	var _ = h != null && (a === "break" || a === "breakAll") ? i ? vc(i, t.font, h, a === "breakAll", 0).lines : [] : i ? i.split("\n") : [], v = _.length * f;
	if (g ??= v, v > g && p) {
		var y = Math.floor(g / f);
		m ||= _.length > y, _ = _.slice(0, y), v = _.length * f;
	}
	if (i && u && h != null) for (var b = oc(h, l, t.ellipsis, {
		minChar: t.truncateMinChar,
		placeholder: t.placeholder
	}), x = {}, S = 0; S < _.length; S++) sc(x, _[S], b), _[S] = x.textLine, m ||= x.isTruncated;
	for (var C = g, w = 0, T = sa(l), S = 0; S < _.length; S++) w = Math.max(pa(T, _[S]), w);
	h ??= w;
	var E = h;
	return C += c, E += s, {
		lines: _,
		height: g,
		outerWidth: E,
		outerHeight: C,
		lineHeight: f,
		calculatedLineHeight: d,
		contentWidth: w,
		contentHeight: v,
		width: h,
		isTruncated: m
	};
}
var uc = function() {
	function e() {}
	return e;
}(), dc = function() {
	function e(e) {
		this.tokens = [], e && (this.tokens = e);
	}
	return e;
}(), fc = function() {
	function e() {
		this.width = 0, this.height = 0, this.contentWidth = 0, this.contentHeight = 0, this.outerWidth = 0, this.outerHeight = 0, this.lines = [], this.isTruncated = !1;
	}
	return e;
}();
function pc(e, t, n, r, i) {
	var a = new fc(), o = Sc(e);
	if (!o) return a;
	var s = t.padding, c = s ? s[1] + s[3] : 0, l = s ? s[0] + s[2] : 0, u = t.width;
	u == null && n != null && (u = n - c);
	var d = t.height;
	d == null && r != null && (d = r - l);
	for (var f = t.overflow, p = (f === "break" || f === "breakAll") && u != null ? {
		width: u,
		accumWidth: 0,
		breakAll: f === "breakAll"
	} : null, m = ic.lastIndex = 0, h; (h = ic.exec(o)) != null;) {
		var g = h.index;
		g > m && mc(a, o.substring(m, g), t, p), mc(a, h[2], t, p, h[1]), m = ic.lastIndex;
	}
	m < o.length && mc(a, o.substring(m, o.length), t, p);
	var _ = [], v = 0, y = 0, b = f === "truncate", x = t.lineOverflow === "truncate", S = {};
	function C(e, t, n) {
		e.width = t, e.lineHeight = n, v += n, y = Math.max(y, t);
	}
	outer: for (var w = 0; w < a.lines.length; w++) {
		for (var T = a.lines[w], E = 0, D = 0, O = 0; O < T.tokens.length; O++) {
			var k = T.tokens[O], A = k.styleName && t.rich[k.styleName] || {}, j = k.textPadding = A.padding, M = j ? j[1] + j[3] : 0, ee = k.font = A.font || t.font;
			k.contentHeight = va(ee);
			var N = G(A.height, k.contentHeight);
			if (k.innerHeight = N, j && (N += j[0] + j[2]), k.height = N, k.lineHeight = he(A.lineHeight, t.lineHeight, N), k.align = A && A.align || i, k.verticalAlign = A && A.verticalAlign || "middle", x && d != null && v + k.lineHeight > d) {
				var P = a.lines.length;
				O > 0 ? (T.tokens = T.tokens.slice(0, O), C(T, D, E), a.lines = a.lines.slice(0, w + 1)) : a.lines = a.lines.slice(0, w), a.isTruncated = a.isTruncated || a.lines.length < P;
				break outer;
			}
			var te = A.width, F = te == null || te === "auto";
			if (typeof te == "string" && te.charAt(te.length - 1) === "%") k.percentWidth = te, _.push(k), k.contentWidth = pa(sa(ee), k.text);
			else {
				if (F) {
					var ne = A.backgroundColor, I = ne && ne.image;
					I && (I = ec(I), rc(I) && (k.width = Math.max(k.width, I.width * N / I.height)));
				}
				var L = b && u != null ? u - D : null;
				L != null && L < k.width ? !F || L < M ? (k.text = "", k.width = k.contentWidth = 0) : (ac(S, k.text, L - M, ee, t.ellipsis, { minChar: t.truncateMinChar }), k.text = S.text, a.isTruncated = a.isTruncated || S.isTruncated, k.width = k.contentWidth = pa(sa(ee), k.text)) : k.contentWidth = pa(sa(ee), k.text);
			}
			k.width += M, D += k.width, A && (E = Math.max(E, k.lineHeight));
		}
		C(T, D, E);
	}
	a.outerWidth = a.width = G(u, y), a.outerHeight = a.height = G(d, v), a.contentHeight = v, a.contentWidth = y, a.outerWidth += c, a.outerHeight += l;
	for (var w = 0; w < _.length; w++) {
		var k = _[w], re = k.percentWidth;
		k.width = parseInt(re, 10) / 100 * a.width;
	}
	return a;
}
function mc(e, t, n, r, i) {
	var a = t === "", o = i && n.rich[i] || {}, s = e.lines, c = o.font || n.font, l = !1, u, d;
	if (r) {
		var f = o.padding, p = f ? f[1] + f[3] : 0;
		if (o.width != null && o.width !== "auto") {
			var m = ya(o.width, r.width) + p;
			s.length > 0 && m + r.accumWidth > r.width && (u = t.split("\n"), l = !0), r.accumWidth = m;
		} else {
			var h = vc(t, c, r.width, r.breakAll, r.accumWidth);
			r.accumWidth = h.accumWidth + p, d = h.linesWidths, u = h.lines;
		}
	}
	u ||= t.split("\n");
	for (var g = sa(c), _ = 0; _ < u.length; _++) {
		var v = u[_], y = new uc();
		if (y.styleName = i, y.text = v, y.isLineHolder = !v && !a, typeof o.width == "number" ? y.width = o.width : y.width = d ? d[_] : pa(g, v), !_ && !l) {
			var b = (s[s.length - 1] || (s[0] = new dc())).tokens, x = b.length;
			x === 1 && b[0].isLineHolder ? b[0] = y : (v || !x || a) && b.push(y);
		} else s.push(new dc([y]));
	}
}
function hc(e) {
	var t = e.charCodeAt(0);
	return t >= 32 && t <= 591 || t >= 880 && t <= 4351 || t >= 4608 && t <= 5119 || t >= 7680 && t <= 8303;
}
var gc = re(",&?/;] ".split(""), function(e, t) {
	return e[t] = !0, e;
}, {});
function _c(e) {
	return hc(e) ? !!gc[e] : !0;
}
function vc(e, t, n, r, i) {
	for (var a = [], o = [], s = "", c = "", l = 0, u = 0, d = sa(t), f = 0; f < e.length; f++) {
		var p = e.charAt(f);
		if (p === "\n") {
			c && (s += c, u += l), a.push(s), o.push(u), s = "", c = "", l = 0, u = 0;
			continue;
		}
		var m = fa(d, p.charCodeAt(0)), h = r ? !1 : !_c(p);
		if (a.length ? u + m > n : i + u + m > n) {
			u ? (s || c) && (h ? (s || (s = c, c = "", l = 0, u = l), a.push(s), o.push(u - l), c += p, l += m, s = "", u = l) : (c && (s += c, c = "", l = 0), a.push(s), o.push(u), s = p, u = m)) : h ? (a.push(c), o.push(l), c = p, l = m) : (a.push(p), o.push(m));
			continue;
		}
		u += m, h ? (c += p, l += m) : (c && (s += c, c = "", l = 0), s += p);
	}
	return c && (s += c), s && (a.push(s), o.push(u)), a.length === 1 && (u += i), {
		accumWidth: u,
		lines: a,
		linesWidths: o
	};
}
function yc(e, t, n, r, i, a) {
	if (e.baseX = n, e.baseY = r, e.outerWidth = e.outerHeight = null, t) {
		var o = t.width * 2, s = t.height * 2;
		q.set(bc, ga(n, o, i), _a(r, s, a), o, s), q.intersect(t, bc, null, xc);
		var c = xc.outIntersectRect;
		e.outerWidth = c.width, e.outerHeight = c.height, e.baseX = ga(c.x, c.width, i, !0), e.baseY = _a(c.y, c.height, a, !0);
	}
}
var bc = new q(0, 0, 0, 0), xc = {
	outIntersectRect: {},
	clamp: !0
};
function Sc(e) {
	return e == null ? e = "" : e += "";
}
function Cc(e) {
	var t = Sc(e.text), n = e.font;
	return wc(e, pa(sa(n), t), va(n), null);
}
function wc(e, t, n, r) {
	var i = new q(ga(e.x || 0, t, e.textAlign), _a(e.y || 0, n, e.textBaseline), t, n), a = r ?? (Tc(e) ? e.lineWidth : 0);
	return a > 0 && (i.x -= a / 2, i.y -= a / 2, i.width += a, i.height += a), i;
}
function Tc(e) {
	var t = e.stroke;
	return t != null && t !== "none" && e.lineWidth > 0;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/Displayable.js
var Ec = "__zr_style_" + Math.round(Math.random() * 10), Dc = {
	shadowBlur: 0,
	shadowOffsetX: 0,
	shadowOffsetY: 0,
	shadowColor: "#000",
	opacity: 1,
	blend: "source-over"
}, Oc = { style: {
	shadowBlur: !0,
	shadowOffsetX: !0,
	shadowOffsetY: !0,
	shadowColor: !0,
	opacity: !0
} };
Dc[Ec] = !0;
var kc = [
	"z",
	"z2",
	"invisible"
], Ac = ["invisible"], jc = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype._init = function(t) {
		for (var n = R(t), r = 0; r < n.length; r++) {
			var i = n[r];
			i === "style" ? this.useStyle(t[i]) : e.prototype.attrKV.call(this, i, t[i]);
		}
		this.style || this.useStyle({});
	}, t.prototype.beforeBrush = function(e) {}, t.prototype.afterBrush = function() {}, t.prototype.innerBeforeBrush = function() {}, t.prototype.innerAfterBrush = function() {}, t.prototype.shouldBePainted = function(e, t, n, r) {
		var i = this.transform;
		if (this.ignore || this.invisible || this.style.opacity === 0 || this.culling && Pc(this, e, t) || i && !i[0] && !i[3]) return !1;
		if (n && this.__clipPaths && this.__clipPaths.length) {
			for (var a = 0; a < this.__clipPaths.length; ++a) if (this.__clipPaths[a].isZeroArea()) return !1;
		}
		if (r && this.parent) for (var o = this.parent; o;) {
			if (o.ignore) return !1;
			o = o.parent;
		}
		return !0;
	}, t.prototype.contain = function(e, t) {
		return this.rectContain(e, t);
	}, t.prototype.traverse = function(e, t) {
		e.call(t, this);
	}, t.prototype.rectContain = function(e, t) {
		var n = this.transformCoordToLocal(e, t);
		return this.getBoundingRect().contain(n[0], n[1]);
	}, t.prototype.getPaintRect = function() {
		var e = this._paintRect;
		if (!this._paintRect || this.__dirty) {
			var t = this.transform, n = this.getBoundingRect(), r = this.style, i = r.shadowBlur || 0, a = r.shadowOffsetX || 0, o = r.shadowOffsetY || 0;
			e = this._paintRect ||= new q(0, 0, 0, 0), t ? q.applyTransform(e, n, t) : e.copy(n), (i || a || o) && (e.width += i * 2 + Math.abs(a), e.height += i * 2 + Math.abs(o), e.x = Math.min(e.x, e.x + a - i), e.y = Math.min(e.y, e.y + o - i));
			var s = this.dirtyRectTolerance;
			e.isZero() || (e.x = Math.floor(e.x - s), e.y = Math.floor(e.y - s), e.width = Math.ceil(e.width + 1 + s * 2), e.height = Math.ceil(e.height + 1 + s * 2));
		}
		return e;
	}, t.prototype.setPrevPaintRect = function(e) {
		e ? (this._prevPaintRect = this._prevPaintRect || new q(0, 0, 0, 0), this._prevPaintRect.copy(e)) : this._prevPaintRect = null;
	}, t.prototype.getPrevPaintRect = function() {
		return this._prevPaintRect;
	}, t.prototype.animateStyle = function(e) {
		return this.animate("style", e);
	}, t.prototype.updateDuringAnimation = function(e) {
		e === "style" ? this.dirtyStyle() : this.markRedraw();
	}, t.prototype.attrKV = function(t, n) {
		t === "style" ? this.style ? this.setStyle(n) : this.useStyle(n) : e.prototype.attrKV.call(this, t, n);
	}, t.prototype.setStyle = function(e, t) {
		return typeof e == "string" ? this.style[e] = t : M(this.style, e), this.dirtyStyle(), this;
	}, t.prototype.dirtyStyle = function(e) {
		e || this.markRedraw(), this.__dirty |= 2, this._rect &&= null;
	}, t.prototype.dirty = function() {
		this.dirtyStyle();
	}, t.prototype.styleChanged = function() {
		return !!(this.__dirty & 2);
	}, t.prototype.styleUpdated = function() {
		this.__dirty &= -3;
	}, t.prototype.createStyle = function(e) {
		return Oe(Dc, e);
	}, t.prototype.useStyle = function(e) {
		e[Ec] || (e = this.createStyle(e)), this.style = e, this.dirtyStyle();
	}, t.prototype._useHoverStyle = function(e) {
		this.__hoverStyle = e;
	}, t.prototype.isStyleObject = function(e) {
		return e[Ec];
	}, t.prototype._innerSaveToNormal = function(t) {
		e.prototype._innerSaveToNormal.call(this, t);
		var n = this._normalState;
		t.style && !n.style && (n.style = this._mergeStyle(this.createStyle(), this.style)), this._savePrimaryToNormal(t, n, kc);
	}, t.prototype._applyStateObj = function(t, n, r, i, a, o) {
		e.prototype._applyStateObj.call(this, t, n, r, i, a, o);
		var s = !(n && i), c = this.__inHover === 1, l;
		if (n && n.style ? a ? i ? l = n.style : (l = this._mergeStyle(this.createStyle(), r.style), this._mergeStyle(l, n.style)) : (l = this._mergeStyle(this.createStyle(), i ? this.style : r.style), this._mergeStyle(l, n.style)) : s && (l = r.style), l) if (a) {
			var u = this.style;
			if (this.style = this.createStyle(s ? {} : u), s) for (var d = R(u), f = 0; f < d.length; f++) {
				var p = d[f];
				p in l && (l[p] = l[p], this.style[p] = u[p]);
			}
			for (var m = R(l), f = 0; f < m.length; f++) {
				var p = m[f];
				this.style[p] = this.style[p];
			}
			this._transitionState(t, { style: l }, o, this.getAnimationStyleProps());
		} else c ? this._useHoverStyle(l) : this.useStyle(l);
		if (!c) for (var h = this.__inHover ? Ac : kc, f = 0; f < h.length; f++) {
			var p = h[f];
			n && n[p] != null ? this[p] = n[p] : s && r[p] != null && (this[p] = r[p]);
		}
	}, t.prototype._mergeStates = function(t) {
		for (var n = e.prototype._mergeStates.call(this, t), r, i = 0; i < t.length; i++) {
			var a = t[i];
			a.style && (r ||= {}, this._mergeStyle(r, a.style));
		}
		return r && (n.style = r), n;
	}, t.prototype._mergeStyle = function(e, t) {
		return M(e, t), e;
	}, t.prototype.getAnimationStyleProps = function() {
		return Oc;
	}, t.initDefaultProps = (function() {
		var e = t.prototype;
		e.type = "displayable", e.invisible = !1, e.z = 0, e.z2 = 0, e.zlevel = 0, e.culling = !1, e.cursor = "pointer", e.rectHover = !1, e.incremental = 0, e._rect = null, e.dirtyRectTolerance = 0, e.__dirty = 3;
	})(), t;
}(Da), Mc = new q(0, 0, 0, 0), Nc = new q(0, 0, 0, 0);
function Pc(e, t, n) {
	return Mc.copy(e.getBoundingRect()), e.transform && Mc.applyTransform(e.transform), Nc.width = t, Nc.height = n, !Mc.intersect(Nc);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/bbox.js
var Fc = Math.min, Ic = Math.max, Lc = Math.sin, Rc = Math.cos, zc = Math.PI * 2, Bc = Pe(), Vc = Pe(), Hc = Pe();
function Uc(e, t, n, r, i, a) {
	i[0] = Fc(e, n), i[1] = Fc(t, r), a[0] = Ic(e, n), a[1] = Ic(t, r);
}
var Wc = [], Gc = [];
function Kc(e, t, n, r, i, a, o, s, c, l) {
	var u = qn, d = Wn, f = u(e, n, i, o, Wc);
	c[0] = Infinity, c[1] = Infinity, l[0] = -Infinity, l[1] = -Infinity;
	for (var p = 0; p < f; p++) {
		var m = d(e, n, i, o, Wc[p]);
		c[0] = Fc(m, c[0]), l[0] = Ic(m, l[0]);
	}
	f = u(t, r, a, s, Gc);
	for (var p = 0; p < f; p++) {
		var h = d(t, r, a, s, Gc[p]);
		c[1] = Fc(h, c[1]), l[1] = Ic(h, l[1]);
	}
	c[0] = Fc(e, c[0]), l[0] = Ic(e, l[0]), c[0] = Fc(o, c[0]), l[0] = Ic(o, l[0]), c[1] = Fc(t, c[1]), l[1] = Ic(t, l[1]), c[1] = Fc(s, c[1]), l[1] = Ic(s, l[1]);
}
function qc(e, t, n, r, i, a, o, s) {
	var c = er, l = Zn, u = Ic(Fc(c(e, n, i), 1), 0), d = Ic(Fc(c(t, r, a), 1), 0), f = l(e, n, i, u), p = l(t, r, a, d);
	o[0] = Fc(e, i, f), o[1] = Fc(t, a, p), s[0] = Ic(e, i, f), s[1] = Ic(t, a, p);
}
function Jc(e, t, n, r, i, a, o, s, c) {
	var l = Je, u = Ye, d = Math.abs(i - a);
	if (d % zc < 1e-4 && d > 1e-4) {
		s[0] = e - n, s[1] = t - r, c[0] = e + n, c[1] = t + r;
		return;
	}
	if (Bc[0] = Rc(i) * n + e, Bc[1] = Lc(i) * r + t, Vc[0] = Rc(a) * n + e, Vc[1] = Lc(a) * r + t, l(s, Bc, Vc), u(c, Bc, Vc), i %= zc, i < 0 && (i += zc), a %= zc, a < 0 && (a += zc), i > a && !o ? a += zc : i < a && o && (i += zc), o) {
		var f = a;
		a = i, i = f;
	}
	for (var p = 0; p < a; p += Math.PI / 2) p > i && (Hc[0] = Rc(p) * n + e, Hc[1] = Lc(p) * r + t, l(s, Hc, s), u(c, Hc, c));
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/PathProxy.js
var Z = {
	M: 1,
	L: 2,
	C: 3,
	Q: 4,
	A: 5,
	Z: 6,
	R: 7
}, Yc = [], Xc = [], Zc = [], Qc = [], $c = [], el = [], tl = Math.min, nl = Math.max, rl = Math.cos, il = Math.sin, al = Math.abs, ol = Math.PI, sl = ol * 2, cl = typeof Float32Array < "u", ll = [];
function ul(e) {
	return Math.round(e / ol * 1e8) / 1e8 % 2 * ol;
}
function dl(e, t) {
	var n = ul(e[0]);
	n < 0 && (n += sl);
	var r = n - e[0], i = e[1];
	i += r, !t && i - n >= sl ? i = n + sl : t && n - i >= sl ? i = n - sl : !t && n > i ? i = n + (sl - ul(n - i)) : t && n < i && (i = n - (sl - ul(i - n))), e[0] = n, e[1] = i;
}
var fl = function() {
	function e(e) {
		this.dpr = 1, this._xi = 0, this._yi = 0, this._x0 = 0, this._y0 = 0, this._len = 0, e && (this._saveData = !1), this._saveData && (this.data = []);
	}
	return e.prototype.increaseVersion = function() {
		this._version++;
	}, e.prototype.getVersion = function() {
		return this._version;
	}, e.prototype.setScale = function(e, t, n) {
		n ||= 0, n > 0 && (this._ux = al(n / Gi / e) || 0, this._uy = al(n / Gi / t) || 0);
	}, e.prototype.setDPR = function(e) {
		this.dpr = e;
	}, e.prototype.setContext = function(e) {
		this._ctx = e;
	}, e.prototype.getContext = function() {
		return this._ctx;
	}, e.prototype.beginPath = function() {
		return this._ctx && this._ctx.beginPath(), this.reset(), this;
	}, e.prototype.reset = function() {
		this._saveData && (this._len = 0), this._pathSegLen && (this._pathSegLen = null, this._pathLen = 0), this._version++;
	}, e.prototype.moveTo = function(e, t) {
		return this._drawPendingPt(), this.addData(Z.M, e, t), this._ctx && this._ctx.moveTo(e, t), this._x0 = e, this._y0 = t, this._xi = e, this._yi = t, this;
	}, e.prototype.lineTo = function(e, t) {
		var n = al(e - this._xi), r = al(t - this._yi), i = n > this._ux || r > this._uy;
		if (this.addData(Z.L, e, t), this._ctx && i && this._ctx.lineTo(e, t), i) this._xi = e, this._yi = t, this._pendingPtDist = 0;
		else {
			var a = n * n + r * r;
			a > this._pendingPtDist && (this._pendingPtX = e, this._pendingPtY = t, this._pendingPtDist = a);
		}
		return this;
	}, e.prototype.bezierCurveTo = function(e, t, n, r, i, a) {
		return this._drawPendingPt(), this.addData(Z.C, e, t, n, r, i, a), this._ctx && this._ctx.bezierCurveTo(e, t, n, r, i, a), this._xi = i, this._yi = a, this;
	}, e.prototype.quadraticCurveTo = function(e, t, n, r) {
		return this._drawPendingPt(), this.addData(Z.Q, e, t, n, r), this._ctx && this._ctx.quadraticCurveTo(e, t, n, r), this._xi = n, this._yi = r, this;
	}, e.prototype.arc = function(e, t, n, r, i, a) {
		this._drawPendingPt(), ll[0] = r, ll[1] = i, dl(ll, a), r = ll[0], i = ll[1];
		var o = i - r;
		return this.addData(Z.A, e, t, n, n, r, o, 0, +!a), this._ctx && this._ctx.arc(e, t, n, r, i, a), this._xi = rl(i) * n + e, this._yi = il(i) * n + t, this;
	}, e.prototype.arcTo = function(e, t, n, r, i) {
		return this._drawPendingPt(), this._ctx && this._ctx.arcTo(e, t, n, r, i), this;
	}, e.prototype.rect = function(e, t, n, r) {
		return this._drawPendingPt(), this._ctx && this._ctx.rect(e, t, n, r), this.addData(Z.R, e, t, n, r), this;
	}, e.prototype.closePath = function() {
		this._drawPendingPt(), this.addData(Z.Z);
		var e = this._ctx, t = this._x0, n = this._y0;
		return e && e.closePath(), this._xi = t, this._yi = n, this;
	}, e.prototype.fill = function(e) {
		e && e.fill(), this.toStatic();
	}, e.prototype.stroke = function(e) {
		e && e.stroke(), this.toStatic();
	}, e.prototype.len = function() {
		return this._len;
	}, e.prototype.setData = function(e) {
		if (this._saveData) {
			var t = e.length;
			!(this.data && this.data.length === t) && cl && (this.data = new Float32Array(t));
			for (var n = 0; n < t; n++) this.data[n] = e[n];
			this._len = t;
		}
	}, e.prototype.appendPath = function(e) {
		if (this._saveData) {
			e instanceof Array || (e = [e]);
			for (var t = e.length, n = 0, r = this._len, i = 0; i < t; i++) n += e[i].len();
			var a = this.data;
			if (cl && (a instanceof Float32Array || !a) && (this.data = new Float32Array(r + n), r > 0 && a)) for (var o = 0; o < r; o++) this.data[o] = a[o];
			for (var i = 0; i < t; i++) for (var s = e[i].data, o = 0; o < s.length; o++) this.data[r++] = s[o];
			this._len = r;
		}
	}, e.prototype.addData = function(e, t, n, r, i, a, o, s, c) {
		if (this._saveData) {
			var l = this.data;
			this._len + arguments.length > l.length && (this._expandData(), l = this.data);
			for (var u = 0; u < arguments.length; u++) l[this._len++] = arguments[u];
		}
	}, e.prototype._drawPendingPt = function() {
		this._pendingPtDist > 0 && (this._ctx && this._ctx.lineTo(this._pendingPtX, this._pendingPtY), this._pendingPtDist = 0);
	}, e.prototype._expandData = function() {
		if (!(this.data instanceof Array)) {
			for (var e = [], t = 0; t < this._len; t++) e[t] = this.data[t];
			this.data = e;
		}
	}, e.prototype.toStatic = function() {
		if (this._saveData) {
			this._drawPendingPt();
			var e = this.data;
			e instanceof Array && (e.length = this._len, cl && this._len > 11 && (this.data = new Float32Array(e)));
		}
	}, e.prototype.getBoundingRect = function() {
		Zc[0] = Zc[1] = $c[0] = $c[1] = Number.MAX_VALUE, Qc[0] = Qc[1] = el[0] = el[1] = -Number.MAX_VALUE;
		var e = this.data, t = 0, n = 0, r = 0, i = 0, a;
		for (a = 0; a < this._len;) {
			var o = e[a++], s = a === 1;
			switch (s && (t = e[a], n = e[a + 1], r = t, i = n), o) {
				case Z.M:
					t = r = e[a++], n = i = e[a++], $c[0] = r, $c[1] = i, el[0] = r, el[1] = i;
					break;
				case Z.L:
					Uc(t, n, e[a], e[a + 1], $c, el), t = e[a++], n = e[a++];
					break;
				case Z.C:
					Kc(t, n, e[a++], e[a++], e[a++], e[a++], e[a], e[a + 1], $c, el), t = e[a++], n = e[a++];
					break;
				case Z.Q:
					qc(t, n, e[a++], e[a++], e[a], e[a + 1], $c, el), t = e[a++], n = e[a++];
					break;
				case Z.A:
					var c = e[a++], l = e[a++], u = e[a++], d = e[a++], f = e[a++], p = e[a++] + f;
					a += 1;
					var m = !e[a++];
					s && (r = rl(f) * u + c, i = il(f) * d + l), Jc(c, l, u, d, f, p, m, $c, el), t = rl(p) * u + c, n = il(p) * d + l;
					break;
				case Z.R:
					r = t = e[a++], i = n = e[a++];
					var h = e[a++], g = e[a++];
					Uc(r, i, r + h, i + g, $c, el);
					break;
				case Z.Z:
					t = r, n = i;
					break;
			}
			Je(Zc, Zc, $c), Ye(Qc, Qc, el);
		}
		return a === 0 && (Zc[0] = Zc[1] = Qc[0] = Qc[1] = 0), new q(Zc[0], Zc[1], Qc[0] - Zc[0], Qc[1] - Zc[1]);
	}, e.prototype._calculateLength = function() {
		var e = this.data, t = this._len, n = this._ux, r = this._uy, i = 0, a = 0, o = 0, s = 0;
		this._pathSegLen ||= [];
		for (var c = this._pathSegLen, l = 0, u = 0, d = 0; d < t;) {
			var f = e[d++], p = d === 1;
			p && (i = e[d], a = e[d + 1], o = i, s = a);
			var m = -1;
			switch (f) {
				case Z.M:
					i = o = e[d++], a = s = e[d++];
					break;
				case Z.L:
					var h = e[d++], g = e[d++], _ = h - i, v = g - a;
					(al(_) > n || al(v) > r || d === t - 1) && (m = Math.sqrt(_ * _ + v * v), i = h, a = g);
					break;
				case Z.C:
					var y = e[d++], b = e[d++], h = e[d++], g = e[d++], x = e[d++], S = e[d++];
					m = Xn(i, a, y, b, h, g, x, S, 10), i = x, a = S;
					break;
				case Z.Q:
					var y = e[d++], b = e[d++], h = e[d++], g = e[d++];
					m = rr(i, a, y, b, h, g, 10), i = h, a = g;
					break;
				case Z.A:
					var C = e[d++], w = e[d++], T = e[d++], E = e[d++], D = e[d++], O = e[d++], k = O + D;
					d += 1, p && (o = rl(D) * T + C, s = il(D) * E + w), m = nl(T, E) * tl(sl, Math.abs(O)), i = rl(k) * T + C, a = il(k) * E + w;
					break;
				case Z.R:
					o = i = e[d++], s = a = e[d++];
					var A = e[d++], j = e[d++];
					m = A * 2 + j * 2;
					break;
				case Z.Z:
					var _ = o - i, v = s - a;
					m = Math.sqrt(_ * _ + v * v), i = o, a = s;
					break;
			}
			m >= 0 && (c[u++] = m, l += m);
		}
		return this._pathLen = l, l;
	}, e.prototype.rebuildPath = function(e, t) {
		var n = this.data, r = this._ux, i = this._uy, a = this._len, o, s, c, l, u, d, f = t < 1, p, m, h = 0, g = 0, _, v = 0, y, b;
		if (!(f && (this._pathSegLen || this._calculateLength(), p = this._pathSegLen, m = this._pathLen, _ = t * m, !_))) lo: for (var x = 0; x < a;) {
			var S = n[x++], C = x === 1;
			switch (C && (c = n[x], l = n[x + 1], o = c, s = l), S !== Z.L && v > 0 && (e.lineTo(y, b), v = 0), S) {
				case Z.M:
					o = c = n[x++], s = l = n[x++], e.moveTo(c, l);
					break;
				case Z.L:
					u = n[x++], d = n[x++];
					var w = al(u - c), T = al(d - l);
					if (w > r || T > i) {
						if (f) {
							var E = p[g++];
							if (h + E > _) {
								var D = (_ - h) / E;
								e.lineTo(c * (1 - D) + u * D, l * (1 - D) + d * D);
								break lo;
							}
							h += E;
						}
						e.lineTo(u, d), c = u, l = d, v = 0;
					} else {
						var O = w * w + T * T;
						O > v && (y = u, b = d, v = O);
					}
					break;
				case Z.C:
					var k = n[x++], A = n[x++], j = n[x++], M = n[x++], ee = n[x++], N = n[x++];
					if (f) {
						var E = p[g++];
						if (h + E > _) {
							var D = (_ - h) / E;
							Jn(c, k, j, ee, D, Yc), Jn(l, A, M, N, D, Xc), e.bezierCurveTo(Yc[1], Xc[1], Yc[2], Xc[2], Yc[3], Xc[3]);
							break lo;
						}
						h += E;
					}
					e.bezierCurveTo(k, A, j, M, ee, N), c = ee, l = N;
					break;
				case Z.Q:
					var k = n[x++], A = n[x++], j = n[x++], M = n[x++];
					if (f) {
						var E = p[g++];
						if (h + E > _) {
							var D = (_ - h) / E;
							tr(c, k, j, D, Yc), tr(l, A, M, D, Xc), e.quadraticCurveTo(Yc[1], Xc[1], Yc[2], Xc[2]);
							break lo;
						}
						h += E;
					}
					e.quadraticCurveTo(k, A, j, M), c = j, l = M;
					break;
				case Z.A:
					var P = n[x++], te = n[x++], F = n[x++], ne = n[x++], I = n[x++], L = n[x++], re = n[x++], ie = !n[x++], ae = F > ne ? F : ne, R = al(F - ne) > .001, oe = I + L, z = !1;
					if (f) {
						var E = p[g++];
						h + E > _ && (oe = I + L * (_ - h) / E, z = !0), h += E;
					}
					if (R && e.ellipse ? e.ellipse(P, te, F, ne, re, I, oe, ie) : e.arc(P, te, ae, I, oe, ie), z) break lo;
					C && (o = rl(I) * F + P, s = il(I) * ne + te), c = rl(oe) * F + P, l = il(oe) * ne + te;
					break;
				case Z.R:
					o = c = n[x], s = l = n[x + 1], u = n[x++], d = n[x++];
					var B = n[x++], V = n[x++];
					if (f) {
						var E = p[g++];
						if (h + E > _) {
							var H = _ - h;
							e.moveTo(u, d), e.lineTo(u + tl(H, B), d), H -= B, H > 0 && e.lineTo(u + B, d + tl(H, V)), H -= V, H > 0 && e.lineTo(u + nl(B - H, 0), d + V), H -= B, H > 0 && e.lineTo(u, d + nl(V - H, 0));
							break lo;
						}
						h += E;
					}
					e.rect(u, d, B, V);
					break;
				case Z.Z:
					if (f) {
						var E = p[g++];
						if (h + E > _) {
							var D = (_ - h) / E;
							e.lineTo(c * (1 - D) + o * D, l * (1 - D) + s * D);
							break lo;
						}
						h += E;
					}
					e.closePath(), c = o, l = s;
			}
		}
	}, e.prototype.clone = function() {
		var t = new e(), n = this.data;
		return t.data = n.slice ? n.slice() : Array.prototype.slice.call(n), t._len = this._len, t;
	}, e.prototype.canSave = function() {
		return !!this._saveData;
	}, e.CMD = Z, e.initDefaultProps = (function() {
		var t = e.prototype;
		t._saveData = !0, t._ux = 0, t._uy = 0, t._pendingPtDist = 0, t._version = 0;
	})(), e;
}();
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/line.js
function pl(e, t, n, r, i, a, o) {
	if (i === 0) return !1;
	var s = i, c = 0, l = e;
	if (o > t + s && o > r + s || o < t - s && o < r - s || a > e + s && a > n + s || a < e - s && a < n - s) return !1;
	if (e !== n) c = (t - r) / (e - n), l = (e * r - n * t) / (e - n);
	else return Math.abs(a - e) <= s / 2;
	var u = c * a - o + l;
	return u * u / (c * c + 1) <= s / 2 * s / 2;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/cubic.js
function ml(e, t, n, r, i, a, o, s, c, l, u) {
	if (c === 0) return !1;
	var d = c;
	return u > t + d && u > r + d && u > a + d && u > s + d || u < t - d && u < r - d && u < a - d && u < s - d || l > e + d && l > n + d && l > i + d && l > o + d || l < e - d && l < n - d && l < i - d && l < o - d ? !1 : Yn(e, t, n, r, i, a, o, s, l, u, null) <= d / 2;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/quadratic.js
function hl(e, t, n, r, i, a, o, s, c) {
	if (o === 0) return !1;
	var l = o;
	return c > t + l && c > r + l && c > a + l || c < t - l && c < r - l && c < a - l || s > e + l && s > n + l && s > i + l || s < e - l && s < n - l && s < i - l ? !1 : nr(e, t, n, r, i, a, s, c, null) <= l / 2;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/util.js
var gl = Math.PI * 2;
function _l(e) {
	return e %= gl, e < 0 && (e += gl), e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/arc.js
var vl = Math.PI * 2;
function yl(e, t, n, r, i, a, o, s, c) {
	if (o === 0) return !1;
	var l = o;
	s -= e, c -= t;
	var u = Math.sqrt(s * s + c * c);
	if (u - l > n || u + l < n) return !1;
	if (Math.abs(r - i) % vl < 1e-4) return !0;
	if (a) {
		var d = r;
		r = _l(i), i = _l(d);
	} else r = _l(r), i = _l(i);
	r > i && (i += vl);
	var f = Math.atan2(c, s);
	return f < 0 && (f += vl), f >= r && f <= i || f + vl >= r && f + vl <= i;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/windingLine.js
function bl(e, t, n, r, i, a) {
	if (a > t && a > r || a < t && a < r || r === t) return 0;
	var o = (a - t) / (r - t), s = r < t ? 1 : -1;
	(o === 1 || o === 0) && (s = r < t ? .5 : -.5);
	var c = o * (n - e) + e;
	return c === i ? Infinity : c > i ? s : 0;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/contain/path.js
var xl = fl.CMD, Sl = Math.PI * 2, Cl = 1e-4;
function wl(e, t) {
	return Math.abs(e - t) < Cl;
}
var Tl = [
	-1,
	-1,
	-1
], El = [-1, -1];
function Dl() {
	var e = El[0];
	El[0] = El[1], El[1] = e;
}
function Ol(e, t, n, r, i, a, o, s, c, l) {
	if (l > t && l > r && l > a && l > s || l < t && l < r && l < a && l < s) return 0;
	var u = Kn(t, r, a, s, l, Tl);
	if (u === 0) return 0;
	for (var d = 0, f = -1, p = void 0, m = void 0, h = 0; h < u; h++) {
		var g = Tl[h], _ = g === 0 || g === 1 ? .5 : 1;
		Wn(e, n, i, o, g) < c || (f < 0 && (f = qn(t, r, a, s, El), El[1] < El[0] && f > 1 && Dl(), p = Wn(t, r, a, s, El[0]), f > 1 && (m = Wn(t, r, a, s, El[1]))), f === 2 ? g < El[0] ? d += p < t ? _ : -_ : g < El[1] ? d += m < p ? _ : -_ : d += s < m ? _ : -_ : g < El[0] ? d += p < t ? _ : -_ : d += s < p ? _ : -_);
	}
	return d;
}
function kl(e, t, n, r, i, a, o, s) {
	if (s > t && s > r && s > a || s < t && s < r && s < a) return 0;
	var c = $n(t, r, a, s, Tl);
	if (c === 0) return 0;
	var l = er(t, r, a);
	if (l >= 0 && l <= 1) {
		for (var u = 0, d = Zn(t, r, a, l), f = 0; f < c; f++) {
			var p = Tl[f] === 0 || Tl[f] === 1 ? .5 : 1, m = Zn(e, n, i, Tl[f]);
			m < o || (Tl[f] < l ? u += d < t ? p : -p : u += a < d ? p : -p);
		}
		return u;
	} else {
		var p = Tl[0] === 0 || Tl[0] === 1 ? .5 : 1, m = Zn(e, n, i, Tl[0]);
		return m < o ? 0 : a < t ? p : -p;
	}
}
function Al(e, t, n, r, i, a, o, s) {
	if (s -= t, s > n || s < -n) return 0;
	var c = Math.sqrt(n * n - s * s);
	Tl[0] = -c, Tl[1] = c;
	var l = Math.abs(r - i);
	if (l < 1e-4) return 0;
	if (l >= Sl - 1e-4) {
		r = 0, i = Sl;
		var u = a ? 1 : -1;
		return o >= Tl[0] + e && o <= Tl[1] + e ? u : 0;
	}
	if (r > i) {
		var d = r;
		r = i, i = d;
	}
	r < 0 && (r += Sl, i += Sl);
	for (var f = 0, p = 0; p < 2; p++) {
		var m = Tl[p];
		if (m + e > o) {
			var h = Math.atan2(s, m), u = a ? 1 : -1;
			h < 0 && (h = Sl + h), (h >= r && h <= i || h + Sl >= r && h + Sl <= i) && (h > Math.PI / 2 && h < Math.PI * 1.5 && (u = -u), f += u);
		}
	}
	return f;
}
function jl(e, t, n, r, i) {
	for (var a = e.data, o = e.len(), s = 0, c = 0, l = 0, u = 0, d = 0, f, p, m = 0; m < o;) {
		var h = a[m++], g = m === 1;
		switch (h === xl.M && m > 1 && (n || (s += bl(c, l, u, d, r, i))), g && (c = a[m], l = a[m + 1], u = c, d = l), h) {
			case xl.M:
				u = a[m++], d = a[m++], c = u, l = d;
				break;
			case xl.L:
				if (n) {
					if (pl(c, l, a[m], a[m + 1], t, r, i)) return !0;
				} else s += bl(c, l, a[m], a[m + 1], r, i) || 0;
				c = a[m++], l = a[m++];
				break;
			case xl.C:
				if (n) {
					if (ml(c, l, a[m++], a[m++], a[m++], a[m++], a[m], a[m + 1], t, r, i)) return !0;
				} else s += Ol(c, l, a[m++], a[m++], a[m++], a[m++], a[m], a[m + 1], r, i) || 0;
				c = a[m++], l = a[m++];
				break;
			case xl.Q:
				if (n) {
					if (hl(c, l, a[m++], a[m++], a[m], a[m + 1], t, r, i)) return !0;
				} else s += kl(c, l, a[m++], a[m++], a[m], a[m + 1], r, i) || 0;
				c = a[m++], l = a[m++];
				break;
			case xl.A:
				var _ = a[m++], v = a[m++], y = a[m++], b = a[m++], x = a[m++], S = a[m++];
				m += 1;
				var C = !!(1 - a[m++]);
				f = Math.cos(x) * y + _, p = Math.sin(x) * b + v, g ? (u = f, d = p) : s += bl(c, l, f, p, r, i);
				var w = (r - _) * b / y + _;
				if (n) {
					if (yl(_, v, b, x, x + S, C, t, w, i)) return !0;
				} else s += Al(_, v, b, x, x + S, C, w, i);
				c = Math.cos(x + S) * y + _, l = Math.sin(x + S) * b + v;
				break;
			case xl.R:
				u = c = a[m++], d = l = a[m++];
				var T = a[m++], E = a[m++];
				if (f = u + T, p = d + E, n) {
					if (pl(u, d, f, d, t, r, i) || pl(f, d, f, p, t, r, i) || pl(f, p, u, p, t, r, i) || pl(u, p, u, d, t, r, i)) return !0;
				} else s += bl(f, d, f, p, r, i), s += bl(u, p, u, d, r, i);
				break;
			case xl.Z:
				if (n) {
					if (pl(c, l, u, d, t, r, i)) return !0;
				} else s += bl(c, l, u, d, r, i);
				c = u, l = d;
				break;
		}
	}
	return !n && !wl(l, d) && (s += bl(c, l, u, d, r, i) || 0), s !== 0;
}
function Ml(e, t, n) {
	return jl(e, 0, !1, t, n);
}
function Nl(e, t, n, r) {
	return jl(e, t, !0, n, r);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/Path.js
var Pl = N({
	fill: "#000",
	stroke: null,
	strokePercent: 1,
	fillOpacity: 1,
	strokeOpacity: 1,
	lineDashOffset: 0,
	lineWidth: 1,
	lineCap: "butt",
	miterLimit: 10,
	strokeNoScale: !1,
	strokeFirst: !1
}, Dc), Fl = { style: N({
	fill: !0,
	stroke: !0,
	strokePercent: !0,
	fillOpacity: !0,
	strokeOpacity: !0,
	lineDashOffset: !0,
	lineWidth: !0,
	miterLimit: !0
}, Oc.style) }, Il = aa.concat([
	"invisible",
	"culling",
	"z",
	"z2",
	"zlevel",
	"parent"
]), Ll = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.update = function() {
		var n = this;
		e.prototype.update.call(this);
		var r = this.style;
		if (r.decal) {
			var i = this._decalEl = this._decalEl || new t();
			i.buildPath === t.prototype.buildPath && (i.buildPath = function(e) {
				n.buildPath(e, n.shape);
			}), i.silent = !0;
			var a = i.style;
			for (var o in r) a[o] !== r[o] && (a[o] = r[o]);
			a.fill = r.fill ? r.decal : null, a.decal = null, a.shadowColor = null, r.strokeFirst && (a.stroke = null);
			for (var s = 0; s < Il.length; ++s) i[Il[s]] = this[Il[s]];
			i.__dirty |= 1;
		} else this._decalEl &&= null;
	}, t.prototype.getDecalElement = function() {
		return this._decalEl;
	}, t.prototype._init = function(t) {
		var n = R(t);
		this.shape = this.getDefaultShape();
		var r = this.getDefaultStyle();
		r && this.useStyle(r);
		for (var i = 0; i < n.length; i++) {
			var a = n[i], o = t[a];
			a === "style" ? this.style ? M(this.style, o) : this.useStyle(o) : a === "shape" ? M(this.shape, o) : e.prototype.attrKV.call(this, a, o);
		}
		this.style || this.useStyle({});
	}, t.prototype.getDefaultStyle = function() {
		return null;
	}, t.prototype.getDefaultShape = function() {
		return {};
	}, t.prototype.canBeInsideText = function() {
		return this.hasFill();
	}, t.prototype.getInsideTextFill = function() {
		var e = this.style.fill;
		if (e !== "none") {
			if (U(e)) {
				var t = Ar(e, 0);
				return t > .5 ? qi : t > .2 ? Yi : Ji;
			} else if (e) return Ji;
		}
		return qi;
	}, t.prototype.getInsideTextStroke = function(e) {
		var t = this.style.fill;
		if (U(t)) {
			var n = this.__zr;
			if (!!(n && n.isDarkMode()) == Ar(e, 0) < .4) return t;
		}
	}, t.prototype.buildPath = function(e, t, n) {}, t.prototype.pathUpdated = function() {
		this.__dirty &= -5;
	}, t.prototype.getUpdatedPathProxy = function(e) {
		return !this.path && this.createPathProxy(), this.path.beginPath(), this.buildPath(this.path, this.shape, e), this.path;
	}, t.prototype.createPathProxy = function() {
		this.path = new fl(!1);
	}, t.prototype.hasStroke = function() {
		var e = this.style, t = e.stroke;
		return !(t == null || t === "none" || !(e.lineWidth > 0));
	}, t.prototype.hasFill = function() {
		var e = this.style.fill;
		return e != null && e !== "none";
	}, t.prototype.getBoundingRect = function() {
		var e = this._rect, t = this.style, n = !e;
		if (n) {
			var r = !1;
			this.path || (r = !0, this.createPathProxy());
			var i = this.path;
			(r || this.__dirty & 4) && (i.beginPath(), this.buildPath(i, this.shape, !1), this.pathUpdated()), e = i.getBoundingRect();
		}
		if (this._rect = e, this.hasStroke() && this.path && this.path.len() > 0) {
			var a = this._rectStroke ||= e.clone();
			if (this.__dirty || n) {
				a.copy(e);
				var o = t.strokeNoScale ? this.getLineScale() : 1, s = t.lineWidth;
				if (!this.hasFill()) {
					var c = this.strokeContainThreshold;
					s = Math.max(s, c ?? 4);
				}
				o > 1e-10 && (a.width += s / o, a.height += s / o, a.x -= s / o / 2, a.y -= s / o / 2);
			}
			return a;
		}
		return e;
	}, t.prototype.contain = function(e, t) {
		var n = this.transformCoordToLocal(e, t), r = this.getBoundingRect(), i = this.style;
		if (e = n[0], t = n[1], r.contain(e, t)) {
			var a = this.path;
			if (this.hasStroke()) {
				var o = i.lineWidth, s = i.strokeNoScale ? this.getLineScale() : 1;
				if (s > 1e-10 && (this.hasFill() || (o = Math.max(o, this.strokeContainThreshold)), Nl(a, o / s, e, t))) return !0;
			}
			if (this.hasFill()) return Ml(a, e, t);
		}
		return !1;
	}, t.prototype.dirtyShape = function() {
		this.__dirty |= 4, this._rect &&= null, this._decalEl && this._decalEl.dirtyShape(), this.markRedraw();
	}, t.prototype.dirty = function() {
		this.dirtyStyle(), this.dirtyShape();
	}, t.prototype.animateShape = function(e) {
		return this.animate("shape", e);
	}, t.prototype.updateDuringAnimation = function(e) {
		e === "style" ? this.dirtyStyle() : e === "shape" ? this.dirtyShape() : this.markRedraw();
	}, t.prototype.attrKV = function(t, n) {
		t === "shape" ? this.setShape(n) : e.prototype.attrKV.call(this, t, n);
	}, t.prototype.setShape = function(e, t) {
		var n = this.shape;
		return n ||= this.shape = {}, typeof e == "string" ? n[e] = t : M(n, e), this.dirtyShape(), this;
	}, t.prototype.shapeChanged = function() {
		return !!(this.__dirty & 4);
	}, t.prototype.createStyle = function(e) {
		return Oe(Pl, e);
	}, t.prototype._innerSaveToNormal = function(t) {
		e.prototype._innerSaveToNormal.call(this, t);
		var n = this._normalState;
		t.shape && !n.shape && (n.shape = M({}, this.shape));
	}, t.prototype._applyStateObj = function(t, n, r, i, a, o) {
		if (e.prototype._applyStateObj.call(this, t, n, r, i, a, o), this.__inHover !== 1) {
			var s = !(n && i), c;
			if (n && n.shape ? a ? i ? c = n.shape : (c = M({}, r.shape), M(c, n.shape)) : (c = M({}, i ? this.shape : r.shape), M(c, n.shape)) : s && (c = r.shape), c) if (a) {
				this.shape = M({}, this.shape);
				for (var l = {}, u = R(c), d = 0; d < u.length; d++) {
					var f = u[d];
					typeof c[f] == "object" ? this.shape[f] = c[f] : l[f] = c[f];
				}
				this._transitionState(t, { shape: l }, o);
			} else this.shape = c, this.dirtyShape();
		}
	}, t.prototype._mergeStates = function(t) {
		for (var n = e.prototype._mergeStates.call(this, t), r, i = 0; i < t.length; i++) {
			var a = t[i];
			a.shape && (r ||= {}, this._mergeStyle(r, a.shape));
		}
		return r && (n.shape = r), n;
	}, t.prototype.getAnimationStyleProps = function() {
		return Fl;
	}, t.prototype.isZeroArea = function() {
		return !1;
	}, t.extend = function(e) {
		var n = function(t) {
			Ne(n, t);
			function n(n) {
				var r = t.call(this, n) || this;
				return e.init && e.init.call(r, n), r;
			}
			return n.prototype.getDefaultStyle = function() {
				return A(e.style);
			}, n.prototype.getDefaultShape = function() {
				return A(e.shape);
			}, n;
		}(t);
		for (var r in e) typeof e[r] == "function" && (n.prototype[r] = e[r]);
		return n;
	}, t.initDefaultProps = (function() {
		var e = t.prototype;
		e.type = "path", e.strokeContainThreshold = 5, e.segmentIgnoreThreshold = 0, e.subPixelOptimize = !1, e.autoBatch = !1, e.__dirty = 7;
	})(), t;
}(jc), Rl = N({
	strokeFirst: !0,
	font: c,
	x: 0,
	y: 0,
	textAlign: "left",
	textBaseline: "top",
	miterLimit: 2
}, Pl), zl = function(e) {
	Ne(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.hasStroke = function() {
		return Tc(this.style);
	}, t.prototype.hasFill = function() {
		var e = this.style.fill;
		return e != null && e !== "none";
	}, t.prototype.createStyle = function(e) {
		return Oe(Rl, e);
	}, t.prototype.setBoundingRect = function(e) {
		this._rect = e;
	}, t.prototype.getBoundingRect = function() {
		return this._rect ||= Cc(this.style), this._rect;
	}, t.initDefaultProps = (function() {
		var e = t.prototype;
		e.dirtyRectTolerance = 10;
	})(), t;
}(jc);
zl.prototype.type = "tspan";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/Image.js
var Bl = N({
	x: 0,
	y: 0
}, Dc), Vl = { style: N({
	x: !0,
	y: !0,
	width: !0,
	height: !0,
	sx: !0,
	sy: !0,
	sWidth: !0,
	sHeight: !0
}, Oc.style) };
function Hl(e) {
	return !!(e && typeof e != "string" && e.width && e.height);
}
var Ul = function(e) {
	Ne(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.createStyle = function(e) {
		return Oe(Bl, e);
	}, t.prototype._getSize = function(e) {
		var t = this.style, n = t[e];
		if (n != null) return n;
		var r = Hl(t.image) ? t.image : this.__image;
		if (!r) return 0;
		var i = e === "width" ? "height" : "width", a = t[i];
		return a == null ? r[e] : r[e] / r[i] * a;
	}, t.prototype.getWidth = function() {
		return this._getSize("width");
	}, t.prototype.getHeight = function() {
		return this._getSize("height");
	}, t.prototype.getAnimationStyleProps = function() {
		return Vl;
	}, t.prototype.getBoundingRect = function() {
		var e = this.style;
		return this._rect ||= new q(e.x || 0, e.y || 0, this.getWidth(), this.getHeight()), this._rect;
	}, t;
}(jc);
Ul.prototype.type = "image";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/helper/roundRect.js
function Wl(e, t) {
	var n = t.x, r = t.y, i = t.width, a = t.height, o = t.r, s, c, l, u;
	i < 0 && (n += i, i = -i), a < 0 && (r += a, a = -a), typeof o == "number" ? s = c = l = u = o : o instanceof Array ? o.length === 1 ? s = c = l = u = o[0] : o.length === 2 ? (s = l = o[0], c = u = o[1]) : o.length === 3 ? (s = o[0], c = u = o[1], l = o[2]) : (s = o[0], c = o[1], l = o[2], u = o[3]) : s = c = l = u = 0;
	var d;
	s + c > i && (d = s + c, s *= i / d, c *= i / d), l + u > i && (d = l + u, l *= i / d, u *= i / d), c + l > a && (d = c + l, c *= a / d, l *= a / d), s + u > a && (d = s + u, s *= a / d, u *= a / d), e.moveTo(n + s, r), e.lineTo(n + i - c, r), c !== 0 && e.arc(n + i - c, r + c, c, -Math.PI / 2, 0), e.lineTo(n + i, r + a - l), l !== 0 && e.arc(n + i - l, r + a - l, l, 0, Math.PI / 2), e.lineTo(n + u, r + a), u !== 0 && e.arc(n + u, r + a - u, u, Math.PI / 2, Math.PI), e.lineTo(n, r + s), s !== 0 && e.arc(n + s, r + s, s, Math.PI, Math.PI * 1.5), e.closePath();
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/helper/subPixelOptimize.js
var Gl = Math.round;
function Kl(e, t, n) {
	if (t) {
		var r = t.x1, i = t.x2, a = t.y1, o = t.y2;
		e.x1 = r, e.x2 = i, e.y1 = a, e.y2 = o;
		var s = n && n.lineWidth;
		return s ? (Gl(r * 2) === Gl(i * 2) && (e.x1 = e.x2 = Jl(r, s, !0)), Gl(a * 2) === Gl(o * 2) && (e.y1 = e.y2 = Jl(a, s, !0)), e) : e;
	}
}
function ql(e, t, n) {
	if (t) {
		var r = t.x, i = t.y, a = t.width, o = t.height;
		e.x = r, e.y = i, e.width = a, e.height = o;
		var s = n && n.lineWidth;
		return s ? (e.x = Jl(r, s, !0), e.y = Jl(i, s, !0), e.width = Math.max(Jl(r + a, s, !1) - e.x, a === 0 ? 0 : 1), e.height = Math.max(Jl(i + o, s, !1) - e.y, o === 0 ? 0 : 1), e) : e;
	}
}
function Jl(e, t, n) {
	if (!t) return e;
	var r = Gl(e * 2);
	return (r + Gl(t)) % 2 == 0 ? r / 2 : (r + (n ? 1 : -1)) / 2;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Rect.js
var Yl = function() {
	function e() {
		this.x = 0, this.y = 0, this.width = 0, this.height = 0;
	}
	return e;
}(), Xl = {}, Zl = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultShape = function() {
		return new Yl();
	}, t.prototype.buildPath = function(e, t) {
		var n, r, i, a;
		if (this.subPixelOptimize) {
			var o = ql(Xl, t, this.style);
			n = o.x, r = o.y, i = o.width, a = o.height, o.r = t.r, t = o;
		} else n = t.x, r = t.y, i = t.width, a = t.height;
		t.r ? Wl(e, t) : e.rect(n, r, i, a);
	}, t.prototype.isZeroArea = function() {
		return !this.shape.width || !this.shape.height;
	}, t;
}(Ll);
Zl.prototype.type = "rect";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/Text.js
var Ql = { fill: "#000" }, $l = 2, eu = {}, tu = { style: N({
	fill: !0,
	stroke: !0,
	fillOpacity: !0,
	strokeOpacity: !0,
	lineWidth: !0,
	fontSize: !0,
	lineHeight: !0,
	width: !0,
	height: !0,
	textShadowColor: !0,
	textShadowBlur: !0,
	textShadowOffsetX: !0,
	textShadowOffsetY: !0,
	backgroundColor: !0,
	padding: !0,
	borderColor: !0,
	borderWidth: !0,
	borderRadius: !0
}, Oc.style) }, nu = function(e) {
	Ne(t, e);
	function t(t) {
		var n = e.call(this) || this;
		return n.type = "text", n._children = [], n._defaultStyle = Ql, n.attr(t), n;
	}
	return t.prototype.childrenRef = function() {
		return this._children;
	}, t.prototype.update = function() {
		e.prototype.update.call(this), this.styleChanged() && this._updateSubTexts();
		for (var t = 0; t < this._children.length; t++) {
			var n = this._children[t];
			n.zlevel = this.zlevel, n.z = this.z, n.z2 = this.z2, n.culling = this.culling, n.cursor = this.cursor, n.invisible = this.invisible;
		}
	}, t.prototype.updateTransform = function() {
		var t = this.innerTransformable;
		t ? (t.updateTransform(), t.transform && (this.transform = t.transform)) : e.prototype.updateTransform.call(this);
	}, t.prototype.getLocalTransform = function(t) {
		var n = this.innerTransformable;
		return n ? n.getLocalTransform(t) : e.prototype.getLocalTransform.call(this, t);
	}, t.prototype.getComputedTransform = function() {
		return this.__hostTarget && (this.__hostTarget.getComputedTransform(), this.__hostTarget.updateInnerText(!0)), e.prototype.getComputedTransform.call(this);
	}, t.prototype._updateSubTexts = function() {
		this._childCursor = 0, lu(this.style), this.style.rich ? this._updateRichTexts() : this._updatePlainTexts(), this._children.length = this._childCursor, this.styleUpdated();
	}, t.prototype.addSelfToZr = function(t) {
		e.prototype.addSelfToZr.call(this, t);
		for (var n = 0; n < this._children.length; n++) this._children[n].__zr = t;
	}, t.prototype.removeSelfFromZr = function(t) {
		e.prototype.removeSelfFromZr.call(this, t);
		for (var n = 0; n < this._children.length; n++) this._children[n].__zr = null;
	}, t.prototype.getBoundingRect = function() {
		if (this.styleChanged() && this._updateSubTexts(), !this._rect) {
			for (var e = new q(0, 0, 0, 0), t = this._children, n = [], r = null, i = 0; i < t.length; i++) {
				var a = t[i], o = a.getBoundingRect(), s = a.getLocalTransform(n);
				s ? (e.copy(o), e.applyTransform(s), r ||= e.clone(), r.union(e)) : (r ||= o.clone(), r.union(o));
			}
			this._rect = r || e;
		}
		return this._rect;
	}, t.prototype.setDefaultTextStyle = function(e) {
		this._defaultStyle = e || Ql;
	}, t.prototype.setTextContent = function(e) {}, t.prototype._mergeStyle = function(e, t) {
		if (!t) return e;
		var n = t.rich, r = e.rich || n && {};
		return M(e, t), n && r ? (this._mergeRich(r, n), e.rich = r) : r && (e.rich = r), e;
	}, t.prototype._mergeRich = function(e, t) {
		for (var n = R(t), r = 0; r < n.length; r++) {
			var i = n[r];
			e[i] = e[i] || {}, M(e[i], t[i]);
		}
	}, t.prototype.getAnimationStyleProps = function() {
		return tu;
	}, t.prototype._getOrCreateChild = function(e) {
		var t = this._children[this._childCursor];
		return (!t || !(t instanceof e)) && (t = new e()), this._children[this._childCursor++] = t, t.__zr = this.__zr, t.parent = this, t;
	}, t.prototype._updatePlainTexts = function() {
		var e = this.style, t = e.font || "12px sans-serif", n = e.padding, r = this._defaultStyle, i = e.x || 0, a = e.y || 0, o = e.align || r.align || "left", s = e.verticalAlign || r.verticalAlign || "top";
		yc(eu, r.overflowRect, i, a, o, s), i = eu.baseX, a = eu.baseY;
		var c = lc(mu(e), e, eu.outerWidth, eu.outerHeight), l = hu(e), u = !!e.backgroundColor, d = c.outerHeight, f = c.outerWidth, p = c.lines, m = c.lineHeight;
		this.isTruncated = !!c.isTruncated;
		var h = i, g = _a(a, c.contentHeight, s);
		if (l || n) {
			var _ = ga(i, f, o), v = _a(a, d, s);
			l && this._renderBackground(e, e, _, v, f, d);
		}
		g += m / 2, n && (h = pu(i, o, n), s === "top" ? g += n[0] : s === "bottom" && (g -= n[2]));
		for (var y = 0, b = !1, x = !1, S = fu("fill" in e ? e.fill : (x = !0, r.fill)), C = du("stroke" in e ? e.stroke : !u && (!r.autoStroke || x) ? (y = $l, b = !0, r.stroke) : null), w = e.textShadowBlur > 0, T = 0; T < p.length; T++) {
			var E = this._getOrCreateChild(zl), D = E.createStyle();
			E.useStyle(D), D.text = p[T], D.x = h, D.y = g, o && (D.textAlign = o), D.textBaseline = "middle", D.opacity = e.opacity, D.strokeFirst = !0, w && (D.shadowBlur = e.textShadowBlur || 0, D.shadowColor = e.textShadowColor || "transparent", D.shadowOffsetX = e.textShadowOffsetX || 0, D.shadowOffsetY = e.textShadowOffsetY || 0), D.stroke = C, D.fill = S, C && (D.lineWidth = e.lineWidth || y, D.lineDash = e.lineDash, D.lineDashOffset = e.lineDashOffset || 0), D.font = t, su(D, e), g += m, E.setBoundingRect(wc(D, c.contentWidth, c.calculatedLineHeight, b ? 0 : null));
		}
	}, t.prototype._updateRichTexts = function() {
		var e = this.style, t = this._defaultStyle, n = e.align || t.align, r = e.verticalAlign || t.verticalAlign, i = e.x || 0, a = e.y || 0;
		yc(eu, t.overflowRect, i, a, n, r), i = eu.baseX, a = eu.baseY;
		var o = pc(mu(e), e, eu.outerWidth, eu.outerHeight, n), s = o.width, c = o.outerWidth, l = o.outerHeight, u = e.padding;
		this.isTruncated = !!o.isTruncated;
		var d = ga(i, c, n), f = _a(a, l, r), p = d, m = f;
		u && (p += u[3], m += u[0]);
		var h = p + s;
		hu(e) && this._renderBackground(e, e, d, f, c, l);
		for (var g = !!e.backgroundColor, _ = 0; _ < o.lines.length; _++) {
			for (var v = o.lines[_], y = v.tokens, b = y.length, x = v.lineHeight, S = v.width, C = 0, w = p, T = h, E = b - 1, D = void 0; C < b && (D = y[C], !D.align || D.align === "left");) this._placeToken(D, e, x, m, w, "left", g), S -= D.width, w += D.width, C++;
			for (; E >= 0 && (D = y[E], D.align === "right");) this._placeToken(D, e, x, m, T, "right", g), S -= D.width, T -= D.width, E--;
			for (w += (s - (w - p) - (h - T) - S) / 2; C <= E;) D = y[C], this._placeToken(D, e, x, m, w + D.width / 2, "center", g), w += D.width, C++;
			m += x;
		}
	}, t.prototype._placeToken = function(e, t, n, r, i, a, o) {
		var s = t.rich[e.styleName] || {};
		s.text = e.text;
		var c = e.verticalAlign, l = r + n / 2;
		c === "top" ? l = r + e.height / 2 : c === "bottom" && (l = r + n - e.height / 2), !e.isLineHolder && hu(s) && this._renderBackground(s, t, a === "right" ? i - e.width : a === "center" ? i - e.width / 2 : i, l - e.height / 2, e.width, e.height);
		var u = !!s.backgroundColor, d = e.textPadding;
		d && (i = pu(i, a, d), l -= e.height / 2 - d[0] - e.innerHeight / 2);
		var f = this._getOrCreateChild(zl), p = f.createStyle();
		f.useStyle(p);
		var m = this._defaultStyle, h = !1, g = 0, _ = !1, v = fu("fill" in s ? s.fill : "fill" in t ? t.fill : (h = !0, m.fill)), y = du("stroke" in s ? s.stroke : "stroke" in t ? t.stroke : !u && !o && (!m.autoStroke || h) ? (g = $l, _ = !0, m.stroke) : null), b = s.textShadowBlur > 0 || t.textShadowBlur > 0;
		p.text = e.text, p.x = i, p.y = l, b && (p.shadowBlur = s.textShadowBlur || t.textShadowBlur || 0, p.shadowColor = s.textShadowColor || t.textShadowColor || "transparent", p.shadowOffsetX = s.textShadowOffsetX || t.textShadowOffsetX || 0, p.shadowOffsetY = s.textShadowOffsetY || t.textShadowOffsetY || 0), p.textAlign = a, p.textBaseline = "middle", p.font = e.font || "12px sans-serif", p.opacity = he(s.opacity, t.opacity, 1), su(p, s), y && (p.lineWidth = he(s.lineWidth, t.lineWidth, g), p.lineDash = G(s.lineDash, t.lineDash), p.lineDashOffset = t.lineDashOffset || 0, p.stroke = y), v && (p.fill = v), f.setBoundingRect(wc(p, e.contentWidth, e.contentHeight, _ ? 0 : null));
	}, t.prototype._renderBackground = function(e, t, n, r, i, a) {
		var o = e.backgroundColor, s = e.borderWidth, c = e.borderColor, l = o && o.image, u = o && !l, d = e.borderRadius, f = this, p, m;
		if (u || e.lineHeight || s && c) {
			p = this._getOrCreateChild(Zl), p.useStyle(p.createStyle()), p.style.fill = null;
			var h = p.shape;
			h.x = n, h.y = r, h.width = i, h.height = a, h.r = d, p.dirtyShape();
		}
		if (u) {
			var g = p.style;
			g.fill = o || null, g.fillOpacity = G(e.fillOpacity, 1);
		} else if (l) {
			m = this._getOrCreateChild(Ul), m.onload = function() {
				f.dirtyStyle();
			};
			var _ = m.style;
			_.image = o.image, _.x = n, _.y = r, _.width = i, _.height = a;
		}
		if (s && c) {
			var g = p.style;
			g.lineWidth = s, g.stroke = c, g.strokeOpacity = G(e.strokeOpacity, 1), g.lineDash = e.borderDash, g.lineDashOffset = e.borderDashOffset || 0, p.strokeContainThreshold = 0, p.hasFill() && p.hasStroke() && (g.strokeFirst = !0, g.lineWidth *= 2);
		}
		var v = (p || m).style;
		v.shadowBlur = e.shadowBlur || 0, v.shadowColor = e.shadowColor || "transparent", v.shadowOffsetX = e.shadowOffsetX || 0, v.shadowOffsetY = e.shadowOffsetY || 0, v.opacity = he(e.opacity, t.opacity, 1);
	}, t.makeFont = function(e) {
		var t = "";
		return cu(e) && (t = [
			e.fontStyle,
			e.fontWeight,
			ou(e.fontSize),
			e.fontFamily || "sans-serif"
		].join(" ")), t && ye(t) || e.textFont || e.font;
	}, t;
}(jc), ru = {
	left: !0,
	right: 1,
	center: 1
}, iu = {
	top: 1,
	bottom: 1,
	middle: 1
}, au = [
	"fontStyle",
	"fontWeight",
	"fontSize",
	"fontFamily"
];
function ou(e) {
	return typeof e == "string" && (e.indexOf("px") !== -1 || e.indexOf("rem") !== -1 || e.indexOf("em") !== -1) ? e : isNaN(+e) ? "12px" : e + "px";
}
function su(e, t) {
	for (var n = 0; n < au.length; n++) {
		var r = au[n], i = t[r];
		i != null && (e[r] = i);
	}
}
function cu(e) {
	return e.fontSize != null || e.fontFamily || e.fontWeight;
}
function lu(e) {
	return uu(e), I(e.rich, uu), e;
}
function uu(e) {
	if (e) {
		e.font = nu.makeFont(e);
		var t = e.align;
		t === "middle" && (t = "center"), e.align = t == null || ru[t] ? t : "left";
		var n = e.verticalAlign;
		n === "center" && (n = "middle"), e.verticalAlign = n == null || iu[n] ? n : "top", e.padding &&= _e(e.padding);
	}
}
function du(e, t) {
	return e == null || t <= 0 || e === "transparent" || e === "none" ? null : e.image || e.colorStops ? "#000" : e;
}
function fu(e) {
	return e == null || e === "none" ? null : e.image || e.colorStops ? "#000" : e;
}
function pu(e, t, n) {
	return t === "right" ? e - n[1] : t === "center" ? e + n[3] / 2 - n[1] / 2 : e + n[3];
}
function mu(e) {
	var t = e.text;
	return t != null && (t += ""), t;
}
function hu(e) {
	return !!(e.backgroundColor || e.lineHeight || e.borderWidth && e.borderColor);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/innerStore.js
var gu = X(), _u = function(e, t, n, r) {
	if (r) {
		var i = gu(r);
		i.dataIndex = n, i.dataType = t, i.seriesIndex = e, i.ssrType = "chart", r.type === "group" && r.traverse(function(r) {
			var i = gu(r);
			i.seriesIndex = e, i.dataIndex = n, i.dataType = t, i.ssrType = "chart";
		});
	}
}, vu = K([
	"tooltip",
	"label",
	"itemName",
	"itemId",
	"itemGroupId",
	"itemChildGroupId",
	"seriesName"
]), yu = "original", bu = "arrayRows", xu = "objectRows", Su = "keyedColumns", Cu = "typedArray", wu = "unknown", Tu = "column", Eu = [
	"getDom",
	"getZr",
	"getWidth",
	"getHeight",
	"getDevicePixelRatio",
	"dispatchAction",
	"isSSR",
	"isDisposed",
	"on",
	"off",
	"getDataURL",
	"getConnectedDataURL",
	"getOption",
	"getId",
	"updateLabelLayout"
], Du = function() {
	function e(e) {
		I(Eu, function(t) {
			this[t] = z(e[t], e);
		}, this);
	}
	return e;
}();
function Ou(e, t) {
	return t.mainType === "series" ? e.getViewOfSeriesModel(t) : e.getViewOfComponentModel(t);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/states.js
var ku = 1, Au = {}, ju = X(), Mu = X(), Nu = [
	"emphasis",
	"blur",
	"select"
], Pu = [
	"normal",
	"emphasis",
	"blur",
	"select"
], Fu = "highlight", Iu = "downplay", Lu = "select", Ru = "unselect", zu = "toggleSelect", Bu = "selectchanged";
function Vu(e) {
	return e != null && e !== "none";
}
function Hu(e, t, n) {
	e.onHoverStateChange && (e.hoverState || 0) !== n && e.onHoverStateChange(t), e.hoverState = n;
}
function Uu(e) {
	Hu(e, "emphasis", 2);
}
function Wu(e) {
	e.hoverState === 2 && Hu(e, "normal", 0);
}
function Gu(e) {
	Hu(e, "blur", 1);
}
function Ku(e) {
	e.hoverState === 1 && Hu(e, "normal", 0);
}
function qu(e) {
	e.selected = !0;
}
function Ju(e) {
	e.selected = !1;
}
function Yu(e, t, n) {
	t(e, n);
}
function Xu(e, t, n) {
	Yu(e, t, n), e.isGroup && e.traverse(function(e) {
		Yu(e, t, n);
	});
}
function Zu(e, t) {
	switch (t) {
		case "emphasis":
			e.hoverState = 2;
			break;
		case "normal":
			e.hoverState = 0;
			break;
		case "blur":
			e.hoverState = 1;
			break;
		case "select": e.selected = !0;
	}
}
function Qu(e, t, n, r) {
	for (var i = e.style, a = {}, o = 0; o < t.length; o++) {
		var s = t[o];
		a[s] = i[s] ?? (r && r[s]);
	}
	for (var o = 0; o < e.animators.length; o++) {
		var c = e.animators[o];
		c.__fromStateTransition && c.__fromStateTransition.indexOf(n) < 0 && c.targetName === "style" && c.saveTo(a, t);
	}
	return a;
}
function $u(e, t, n, r) {
	var i = n && P(n, "select") >= 0, a = !1;
	if (e instanceof Ll) {
		var o = ju(e), s = i && o.selectFill || o.normalFill, c = i && o.selectStroke || o.normalStroke;
		if (Vu(s) || Vu(c)) {
			r ||= {};
			var l = r.style || {};
			l.fill === "inherit" ? (a = !0, r = M({}, r), l = M({}, l), l.fill = s) : !Vu(l.fill) && Vu(s) ? (a = !0, r = M({}, r), l = M({}, l), l.fill = Mr(s)) : !Vu(l.stroke) && Vu(c) && (a || (r = M({}, r), l = M({}, l)), l.stroke = Mr(c)), r.style = l;
		}
	}
	if (r && r.z2 == null) {
		a || (r = M({}, r));
		var u = e.z2EmphasisLift;
		r.z2 = e.z2 + (u ?? 10);
	}
	return r;
}
function ed(e, t, n) {
	if (n && n.z2 == null) {
		n = M({}, n);
		var r = e.z2SelectLift;
		n.z2 = e.z2 + (r ?? 9);
	}
	return n;
}
function td(e, t, n) {
	var r = P(e.currentStates, t) >= 0, i = e.style.opacity, a = r ? null : Qu(e, ["opacity"], t, { opacity: 1 });
	n ||= {};
	var o = n.style || {};
	return o.opacity ?? (n = M({}, n), o = M({ opacity: r ? i : a.opacity * .1 }, o), n.style = o), n;
}
function nd(e, t) {
	var n = this.states[e];
	if (this.style) {
		if (e === "emphasis") return $u(this, e, t, n);
		if (e === "blur") return td(this, e, n);
		if (e === "select") return ed(this, e, n);
	}
	return n;
}
function rd(e) {
	e.stateProxy = nd;
	var t = e.getTextContent(), n = e.getTextGuideLine();
	t && (t.stateProxy = nd), n && (n.stateProxy = nd);
}
function id(e, t) {
	!fd(e, t) && !e.__highByOuter && Xu(e, Uu);
}
function ad(e, t) {
	!fd(e, t) && !e.__highByOuter && Xu(e, Wu);
}
function od(e, t) {
	e.__highByOuter |= 1 << (t || 0), Xu(e, Uu);
}
function sd(e, t) {
	!(e.__highByOuter &= ~(1 << (t || 0))) && Xu(e, Wu);
}
function cd(e) {
	Xu(e, Gu);
}
function ld(e) {
	Xu(e, Ku);
}
function ud(e) {
	Xu(e, qu);
}
function dd(e) {
	Xu(e, Ju);
}
function fd(e, t) {
	return e.__highDownSilentOnTouch && t.zrByTouch;
}
function pd(e) {
	var t = e.getModel(), n = [], r = [];
	t.eachComponent(function(t, i) {
		var a = Mu(i), o = Ou(e, i), s = t === "series";
		!s && r.push(o), a.isBlured && (o.group.traverse(function(e) {
			Ku(e);
		}), s && n.push(i)), a.isBlured = !1;
	}), I(r, function(e) {
		e && e.toggleBlurSeries && e.toggleBlurSeries(n, !1, t);
	});
}
function md(e, t, n, r) {
	var i = r.getModel();
	n ||= "coordinateSystem";
	function a(e, t) {
		for (var n = 0; n < t.length; n++) {
			var r = e.getItemGraphicEl(t[n]);
			r && ld(r);
		}
	}
	if (e != null && !(!t || t === "none")) {
		var o = i.getSeriesByIndex(e), s = o.coordinateSystem;
		s && s.master && (s = s.master);
		var c = [];
		i.eachSeries(function(e) {
			var i = o === e, l = e.coordinateSystem;
			if (l && l.master && (l = l.master), !(n === "series" && !i || n === "coordinateSystem" && !(l && s ? l === s : i) || t === "series" && i)) {
				if (r.getViewOfSeriesModel(e).group.traverse(function(e) {
					e.__highByOuter && i && t === "self" || Gu(e);
				}), ne(t)) a(e.getData(), t);
				else if (W(t)) for (var u = R(t), d = 0; d < u.length; d++) a(e.getData(u[d]), t[u[d]]);
				c.push(e), Mu(e).isBlured = !0;
			}
		}), i.eachComponent(function(e, t) {
			if (e !== "series") {
				var n = r.getViewOfComponentModel(t);
				n && n.toggleBlurSeries && n.toggleBlurSeries(c, !0, i);
			}
		});
	}
}
function hd(e, t, n) {
	if (!(e == null || t == null)) {
		var r = n.getModel().getComponent(e, t);
		if (r) {
			Mu(r).isBlured = !0;
			var i = n.getViewOfComponentModel(r);
			!i || !i.focusBlurEnabled || i.group.traverse(function(e) {
				Gu(e);
			});
		}
	}
}
function gd(e, t, n) {
	var r = e.seriesIndex, i = e.getData(t.dataType);
	if (i) {
		var a = ss(i, t);
		a = (V(a) ? a[0] : a) || 0;
		var o = i.getItemGraphicEl(a);
		if (!o) for (var s = i.count(), c = 0; !o && c < s;) o = i.getItemGraphicEl(c++);
		if (o) {
			var l = gu(o);
			md(r, l.focus, l.blurScope, n);
		} else {
			var u = e.get(["emphasis", "focus"]), d = e.get(["emphasis", "blurScope"]);
			u != null && md(r, u, d, n);
		}
	}
}
function _d(e, t, n, r) {
	var i = {
		focusSelf: !1,
		dispatchers: null
	};
	if (e == null || e === "series" || t == null || n == null) return i;
	var a = r.getModel().getComponent(e, t);
	if (!a) return i;
	var o = r.getViewOfComponentModel(a);
	if (!o || !o.findHighDownDispatchers) return i;
	for (var s = o.findHighDownDispatchers(n), c, l = 0; l < s.length; l++) if (gu(s[l]).focus === "self") {
		c = !0;
		break;
	}
	return {
		focusSelf: c,
		dispatchers: s
	};
}
function vd(e, t, n) {
	var r = gu(e), i = _d(r.componentMainType, r.componentIndex, r.componentHighDownName, n), a = i.dispatchers, o = i.focusSelf;
	a ? (o && hd(r.componentMainType, r.componentIndex, n), I(a, function(e) {
		return id(e, t);
	})) : (md(r.seriesIndex, r.focus, r.blurScope, n), r.focus === "self" && hd(r.componentMainType, r.componentIndex, n), id(e, t));
}
function yd(e, t, n) {
	pd(n);
	var r = gu(e), i = _d(r.componentMainType, r.componentIndex, r.componentHighDownName, n).dispatchers;
	i ? I(i, function(e) {
		return ad(e, t);
	}) : ad(e, t);
}
function bd(e, t, n) {
	if (Nd(t)) {
		var r = t.dataType, i = ss(e.getData(r), t);
		V(i) || (i = [i]), e[t.type === "toggleSelect" ? "toggleSelect" : t.type === "select" ? "select" : "unselect"](i, r);
	}
}
function xd(e) {
	I(e.getAllData(), function(t) {
		var n = t.data, r = t.type;
		n.eachItemGraphicEl(function(t, n) {
			e.isSelected(n, r) ? ud(t) : dd(t);
		});
	});
}
function Sd(e) {
	var t = [];
	return e.eachSeries(function(e) {
		I(e.getAllData(), function(n) {
			n.data;
			var r = n.type, i = e.getSelectedDataIndices();
			if (i.length > 0) {
				var a = {
					dataIndex: i,
					seriesIndex: e.seriesIndex
				};
				r != null && (a.dataType = r), t.push(a);
			}
		});
	}), t;
}
function Cd(e, t, n) {
	Ad(e, !0), Xu(e, rd), Ed(e, t, n);
}
function wd(e) {
	Ad(e, !1);
}
function Td(e, t, n, r) {
	r ? wd(e) : Cd(e, t, n);
}
function Ed(e, t, n) {
	var r = gu(e);
	t == null ? r.focus &&= null : (r.focus = t, r.blurScope = n);
}
var Dd = [
	"emphasis",
	"blur",
	"select"
], Od = {
	itemStyle: "getItemStyle",
	lineStyle: "getLineStyle",
	areaStyle: "getAreaStyle"
};
function kd(e, t, n, r) {
	n ||= "itemStyle";
	for (var i = 0; i < Dd.length; i++) {
		var a = Dd[i], o = t.getModel([a, n]), s = e.ensureState(a);
		s.style = r ? r(o) : o[Od[n]]();
	}
}
function Ad(e, t) {
	var n = t === !1, r = e;
	e.highDownSilentOnTouch && (r.__highDownSilentOnTouch = e.highDownSilentOnTouch), (!n || r.__highDownDispatcher) && (r.__highByOuter = r.__highByOuter || 0, r.__highDownDispatcher = !n);
}
function jd(e) {
	return !!(e && e.__highDownDispatcher);
}
function Md(e) {
	var t = Au[e];
	return t == null && ku <= 32 && (t = Au[e] = ku++), t;
}
function Nd(e) {
	var t = e.type;
	return t === "select" || t === "unselect" || t === "toggleSelect";
}
function Pd(e) {
	var t = e.type;
	return t === "highlight" || t === "downplay";
}
function Fd(e) {
	var t = ju(e);
	t.normalFill = e.style.fill, t.normalStroke = e.style.stroke;
	var n = e.states.select || {};
	t.selectFill = n.style && n.style.fill || null, t.selectStroke = n.style && n.style.stroke || null;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/tool/transformPath.js
var Id = fl.CMD, Ld = [
	[],
	[],
	[]
], Rd = Math.sqrt, zd = Math.atan2;
function Bd(e, t) {
	if (t) {
		var n = e.data, r = e.len(), i, a, o, s, c, l, u = Id.M, d = Id.C, f = Id.L, p = Id.R, m = Id.A, h = Id.Q;
		for (o = 0, s = 0; o < r;) {
			switch (i = n[o++], s = o, a = 0, i) {
				case u:
					a = 1;
					break;
				case f:
					a = 1;
					break;
				case d:
					a = 3;
					break;
				case h:
					a = 2;
					break;
				case m:
					var g = t[4], _ = t[5], v = Rd(t[0] * t[0] + t[1] * t[1]), y = Rd(t[2] * t[2] + t[3] * t[3]), b = zd(-t[1] / y, t[0] / v);
					n[o] *= v, n[o++] += g, n[o] *= y, n[o++] += _, n[o++] *= v, n[o++] *= y, n[o++] += b, n[o++] += b, o += 2, s = o;
					break;
				case p: l[0] = n[o++], l[1] = n[o++], qe(l, l, t), n[s++] = l[0], n[s++] = l[1], l[0] += n[o++], l[1] += n[o++], qe(l, l, t), n[s++] = l[0], n[s++] = l[1];
			}
			for (c = 0; c < a; c++) {
				var x = Ld[c];
				x[0] = n[o++], x[1] = n[o++], qe(x, x, t), n[s++] = x[0], n[s++] = x[1];
			}
		}
		e.increaseVersion();
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/tool/path.js
var Vd = Math.sqrt, Hd = Math.sin, Ud = Math.cos, Wd = Math.PI;
function Gd(e) {
	return Math.sqrt(e[0] * e[0] + e[1] * e[1]);
}
function Kd(e, t) {
	return (e[0] * t[0] + e[1] * t[1]) / (Gd(e) * Gd(t));
}
function qd(e, t) {
	return (e[0] * t[1] < e[1] * t[0] ? -1 : 1) * Math.acos(Kd(e, t));
}
function Jd(e, t, n, r, i, a, o, s, c, l, u) {
	var d = Wd / 180 * c, f = Ud(d) * (e - n) / 2 + Hd(d) * (t - r) / 2, p = -1 * Hd(d) * (e - n) / 2 + Ud(d) * (t - r) / 2, m = f * f / (o * o) + p * p / (s * s);
	m > 1 && (o *= Vd(m), s *= Vd(m));
	var h = (i === a ? -1 : 1) * Vd((o * o * (s * s) - o * o * (p * p) - s * s * (f * f)) / (o * o * (p * p) + s * s * (f * f))) || 0, g = h * o * p / s, _ = h * -s * f / o, v = (e + n) / 2 + Ud(d) * g - Hd(d) * _, y = (t + r) / 2 + Hd(d) * g + Ud(d) * _, b = qd([1, 0], [(f - g) / o, (p - _) / s]), x = [(f - g) / o, (p - _) / s], S = [(-1 * f - g) / o, (-1 * p - _) / s], C = qd(x, S);
	if (Kd(x, S) <= -1 && (C = Wd), Kd(x, S) >= 1 && (C = 0), C < 0) {
		var w = Math.round(C / Wd * 1e6) / 1e6;
		C = Wd * 2 + w % 2 * Wd;
	}
	u.addData(l, v, y, o, s, b, C, d, a);
}
var Yd = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/gi, Xd = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
function Zd(e) {
	var t = new fl();
	if (!e) return t;
	var n = 0, r = 0, i = n, a = r, o, s = fl.CMD, c = e.match(Yd);
	if (!c) return t;
	for (var l = 0; l < c.length; l++) {
		for (var u = c[l], d = u.charAt(0), f = void 0, p = u.match(Xd) || [], m = p.length, h = 0; h < m; h++) p[h] = parseFloat(p[h]);
		for (var g = 0; g < m;) {
			var _ = void 0, v = void 0, y = void 0, b = void 0, x = void 0, S = void 0, C = void 0, w = n, T = r, E = void 0, D = void 0;
			switch (d) {
				case "l":
					n += p[g++], r += p[g++], f = s.L, t.addData(f, n, r);
					break;
				case "L":
					n = p[g++], r = p[g++], f = s.L, t.addData(f, n, r);
					break;
				case "m":
					n += p[g++], r += p[g++], f = s.M, t.addData(f, n, r), i = n, a = r, d = "l";
					break;
				case "M":
					n = p[g++], r = p[g++], f = s.M, t.addData(f, n, r), i = n, a = r, d = "L";
					break;
				case "h":
					n += p[g++], f = s.L, t.addData(f, n, r);
					break;
				case "H":
					n = p[g++], f = s.L, t.addData(f, n, r);
					break;
				case "v":
					r += p[g++], f = s.L, t.addData(f, n, r);
					break;
				case "V":
					r = p[g++], f = s.L, t.addData(f, n, r);
					break;
				case "C":
					f = s.C, t.addData(f, p[g++], p[g++], p[g++], p[g++], p[g++], p[g++]), n = p[g - 2], r = p[g - 1];
					break;
				case "c":
					f = s.C, t.addData(f, p[g++] + n, p[g++] + r, p[g++] + n, p[g++] + r, p[g++] + n, p[g++] + r), n += p[g - 2], r += p[g - 1];
					break;
				case "S":
					_ = n, v = r, E = t.len(), D = t.data, o === s.C && (_ += n - D[E - 4], v += r - D[E - 3]), f = s.C, w = p[g++], T = p[g++], n = p[g++], r = p[g++], t.addData(f, _, v, w, T, n, r);
					break;
				case "s":
					_ = n, v = r, E = t.len(), D = t.data, o === s.C && (_ += n - D[E - 4], v += r - D[E - 3]), f = s.C, w = n + p[g++], T = r + p[g++], n += p[g++], r += p[g++], t.addData(f, _, v, w, T, n, r);
					break;
				case "Q":
					w = p[g++], T = p[g++], n = p[g++], r = p[g++], f = s.Q, t.addData(f, w, T, n, r);
					break;
				case "q":
					w = p[g++] + n, T = p[g++] + r, n += p[g++], r += p[g++], f = s.Q, t.addData(f, w, T, n, r);
					break;
				case "T":
					_ = n, v = r, E = t.len(), D = t.data, o === s.Q && (_ += n - D[E - 4], v += r - D[E - 3]), n = p[g++], r = p[g++], f = s.Q, t.addData(f, _, v, n, r);
					break;
				case "t":
					_ = n, v = r, E = t.len(), D = t.data, o === s.Q && (_ += n - D[E - 4], v += r - D[E - 3]), n += p[g++], r += p[g++], f = s.Q, t.addData(f, _, v, n, r);
					break;
				case "A":
					y = p[g++], b = p[g++], x = p[g++], S = p[g++], C = p[g++], w = n, T = r, n = p[g++], r = p[g++], f = s.A, Jd(w, T, n, r, S, C, y, b, x, f, t);
					break;
				case "a":
					y = p[g++], b = p[g++], x = p[g++], S = p[g++], C = p[g++], w = n, T = r, n += p[g++], r += p[g++], f = s.A, Jd(w, T, n, r, S, C, y, b, x, f, t);
					break;
			}
		}
		(d === "z" || d === "Z") && (f = s.Z, t.addData(f), n = i, r = a), o = f;
	}
	return t.toStatic(), t;
}
var Qd = function(e) {
	Ne(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.applyTransform = function(e) {}, t;
}(Ll);
function $d(e) {
	return e.setData != null;
}
function ef(e, t) {
	var n = Zd(e), r = M({}, t);
	return r.buildPath = function(e) {
		var t = $d(e);
		if (t && e.canSave()) {
			e.appendPath(n);
			var r = e.getContext();
			r && e.rebuildPath(r, 1);
		} else {
			var r = t ? e.getContext() : e;
			r && n.rebuildPath(r, 1);
		}
	}, r.applyTransform = function(e) {
		Bd(n, e), this.dirtyShape();
	}, r;
}
function tf(e, t) {
	return new Qd(ef(e, t));
}
function nf(e, t) {
	var n = ef(e, t);
	return function(e) {
		Ne(t, e);
		function t(t) {
			var r = e.call(this, t) || this;
			return r.applyTransform = n.applyTransform, r.buildPath = n.buildPath, r;
		}
		return t;
	}(Qd);
}
function rf(e, t) {
	for (var n = [], r = e.length, i = 0; i < r; i++) {
		var a = e[i];
		n.push(a.getUpdatedPathProxy(!0));
	}
	var o = new Ll(t);
	return o.createPathProxy(), o.buildPath = function(e) {
		if ($d(e)) {
			e.appendPath(n);
			var t = e.getContext();
			t && e.rebuildPath(t, 1);
		}
	}, o;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Circle.js
var af = function() {
	function e() {
		this.cx = 0, this.cy = 0, this.r = 0;
	}
	return e;
}(), of = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultShape = function() {
		return new af();
	}, t.prototype.buildPath = function(e, t) {
		e.moveTo(t.cx + t.r, t.cy), e.arc(t.cx, t.cy, t.r, 0, Math.PI * 2);
	}, t;
}(Ll);
of.prototype.type = "circle";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Ellipse.js
var sf = function() {
	function e() {
		this.cx = 0, this.cy = 0, this.rx = 0, this.ry = 0;
	}
	return e;
}(), cf = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultShape = function() {
		return new sf();
	}, t.prototype.buildPath = function(e, t) {
		var n = .5522848, r = t.cx, i = t.cy, a = t.rx, o = t.ry, s = a * n, c = o * n;
		e.moveTo(r - a, i), e.bezierCurveTo(r - a, i - c, r - s, i - o, r, i - o), e.bezierCurveTo(r + s, i - o, r + a, i - c, r + a, i), e.bezierCurveTo(r + a, i + c, r + s, i + o, r, i + o), e.bezierCurveTo(r - s, i + o, r - a, i + c, r - a, i), e.closePath();
	}, t;
}(Ll);
cf.prototype.type = "ellipse";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/helper/roundSector.js
var lf = Math.PI, uf = lf * 2, df = Math.sin, ff = Math.cos, pf = Math.acos, mf = Math.atan2, hf = Math.abs, gf = Math.sqrt, _f = Math.max, vf = Math.min, yf = 1e-4;
function bf(e, t, n, r, i, a, o, s) {
	var c = n - e, l = r - t, u = o - i, d = s - a, f = d * c - u * l;
	if (!(f * f < yf)) return f = (u * (t - a) - d * (e - i)) / f, [e + f * c, t + f * l];
}
function xf(e, t, n, r, i, a, o) {
	var s = e - n, c = t - r, l = (o ? a : -a) / gf(s * s + c * c), u = l * c, d = -l * s, f = e + u, p = t + d, m = n + u, h = r + d, g = (f + m) / 2, _ = (p + h) / 2, v = m - f, y = h - p, b = v * v + y * y, x = i - a, S = f * h - m * p, C = (y < 0 ? -1 : 1) * gf(_f(0, x * x * b - S * S)), w = (S * y - v * C) / b, T = (-S * v - y * C) / b, E = (S * y + v * C) / b, D = (-S * v + y * C) / b, O = w - g, k = T - _, A = E - g, j = D - _;
	return O * O + k * k > A * A + j * j && (w = E, T = D), {
		cx: w,
		cy: T,
		x0: -u,
		y0: -d,
		x1: w * (i / x - 1),
		y1: T * (i / x - 1)
	};
}
function Sf(e) {
	var t;
	if (V(e)) {
		var n = e.length;
		if (!n) return e;
		t = n === 1 ? [
			e[0],
			e[0],
			0,
			0
		] : n === 2 ? [
			e[0],
			e[0],
			e[1],
			e[1]
		] : n === 3 ? e.concat(e[2]) : e;
	} else t = [
		e,
		e,
		e,
		e
	];
	return t;
}
function Cf(e, t) {
	var n, r = _f(t.r, 0), i = _f(t.r0 || 0, 0), a = r > 0;
	if (!(!a && !(i > 0))) {
		if (a || (r = i, i = 0), i > r) {
			var o = r;
			r = i, i = o;
		}
		var s = t.startAngle, c = t.endAngle;
		if (!(isNaN(s) || isNaN(c))) {
			var l = t.cx, u = t.cy, d = !!t.clockwise, f = hf(c - s), p = f > uf && f % uf;
			if (p > yf && (f = p), !(r > yf)) e.moveTo(l, u);
			else if (f > uf - yf) e.moveTo(l + r * ff(s), u + r * df(s)), e.arc(l, u, r, s, c, !d), i > yf && (e.moveTo(l + i * ff(c), u + i * df(c)), e.arc(l, u, i, c, s, d));
			else {
				var m = void 0, h = void 0, g = void 0, _ = void 0, v = void 0, y = void 0, b = void 0, x = void 0, S = void 0, C = void 0, w = void 0, T = void 0, E = void 0, D = void 0, O = void 0, k = void 0, A = r * ff(s), j = r * df(s), M = i * ff(c), ee = i * df(c), N = f > yf;
				if (N) {
					var P = t.cornerRadius;
					P && (n = Sf(P), m = n[0], h = n[1], g = n[2], _ = n[3]);
					var te = hf(r - i) / 2;
					if (v = vf(te, g), y = vf(te, _), b = vf(te, m), x = vf(te, h), w = S = _f(v, y), T = C = _f(b, x), (S > yf || C > yf) && (E = r * ff(c), D = r * df(c), O = i * ff(s), k = i * df(s), f < lf)) {
						var F = bf(A, j, O, k, E, D, M, ee);
						if (F) {
							var ne = A - F[0], I = j - F[1], L = E - F[0], re = D - F[1], ie = 1 / df(pf((ne * L + I * re) / (gf(ne * ne + I * I) * gf(L * L + re * re))) / 2), ae = gf(F[0] * F[0] + F[1] * F[1]);
							w = vf(S, (r - ae) / (ie + 1)), T = vf(C, (i - ae) / (ie - 1));
						}
					}
				}
				if (!N) e.moveTo(l + A, u + j);
				else if (w > yf) {
					var R = vf(g, w), oe = vf(_, w), z = xf(O, k, A, j, r, R, d), B = xf(E, D, M, ee, r, oe, d);
					e.moveTo(l + z.cx + z.x0, u + z.cy + z.y0), w < S && R === oe ? e.arc(l + z.cx, u + z.cy, w, mf(z.y0, z.x0), mf(B.y0, B.x0), !d) : (R > 0 && e.arc(l + z.cx, u + z.cy, R, mf(z.y0, z.x0), mf(z.y1, z.x1), !d), e.arc(l, u, r, mf(z.cy + z.y1, z.cx + z.x1), mf(B.cy + B.y1, B.cx + B.x1), !d), oe > 0 && e.arc(l + B.cx, u + B.cy, oe, mf(B.y1, B.x1), mf(B.y0, B.x0), !d));
				} else e.moveTo(l + A, u + j), e.arc(l, u, r, s, c, !d);
				if (!(i > yf) || !N) e.lineTo(l + M, u + ee);
				else if (T > yf) {
					var R = vf(m, T), oe = vf(h, T), z = xf(M, ee, E, D, i, -oe, d), B = xf(A, j, O, k, i, -R, d);
					e.lineTo(l + z.cx + z.x0, u + z.cy + z.y0), T < C && R === oe ? e.arc(l + z.cx, u + z.cy, T, mf(z.y0, z.x0), mf(B.y0, B.x0), !d) : (oe > 0 && e.arc(l + z.cx, u + z.cy, oe, mf(z.y0, z.x0), mf(z.y1, z.x1), !d), e.arc(l, u, i, mf(z.cy + z.y1, z.cx + z.x1), mf(B.cy + B.y1, B.cx + B.x1), d), R > 0 && e.arc(l + B.cx, u + B.cy, R, mf(B.y1, B.x1), mf(B.y0, B.x0), !d));
				} else e.lineTo(l + M, u + ee), e.arc(l, u, i, c, s, d);
			}
			e.closePath();
		}
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Sector.js
var wf = function() {
	function e() {
		this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0, this.cornerRadius = 0;
	}
	return e;
}(), Tf = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultShape = function() {
		return new wf();
	}, t.prototype.buildPath = function(e, t) {
		Cf(e, t);
	}, t.prototype.isZeroArea = function() {
		return this.shape.startAngle === this.shape.endAngle || this.shape.r === this.shape.r0;
	}, t;
}(Ll);
Tf.prototype.type = "sector";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Ring.js
var Ef = function() {
	function e() {
		this.cx = 0, this.cy = 0, this.r = 0, this.r0 = 0;
	}
	return e;
}(), Df = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultShape = function() {
		return new Ef();
	}, t.prototype.buildPath = function(e, t) {
		var n = t.cx, r = t.cy, i = Math.PI * 2;
		e.moveTo(n + t.r, r), e.arc(n, r, t.r, 0, i, !1), e.moveTo(n + t.r0, r), e.arc(n, r, t.r0, 0, i, !0);
	}, t;
}(Ll);
Df.prototype.type = "ring";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/helper/smoothBezier.js
function Of(e, t, n, r) {
	var i = [], a = [], o = [], s = [], c, l, u, d;
	if (r) {
		u = [Infinity, Infinity], d = [-Infinity, -Infinity];
		for (var f = 0, p = e.length; f < p; f++) Je(u, u, e[f]), Ye(d, d, e[f]);
		Je(u, u, r[0]), Ye(d, d, r[1]);
	}
	for (var f = 0, p = e.length; f < p; f++) {
		var m = e[f];
		if (n) c = e[f ? f - 1 : p - 1], l = e[(f + 1) % p];
		else if (f === 0 || f === p - 1) {
			i.push(Fe(e[f]));
			continue;
		} else c = e[f - 1], l = e[f + 1];
		Re(a, l, c), Ve(a, a, t);
		var h = Ue(m, c), g = Ue(m, l), _ = h + g;
		_ !== 0 && (h /= _, g /= _), Ve(o, a, -h), Ve(s, a, g);
		var v = Le([], m, o), y = Le([], m, s);
		r && (Ye(v, v, u), Je(v, v, d), Ye(y, y, u), Je(y, y, d)), i.push(v), i.push(y);
	}
	return n && i.push(i.shift()), i;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/helper/poly.js
function kf(e, t, n) {
	var r = t.smooth, i = t.points;
	if (i && i.length >= 2) {
		if (r) {
			var a = Of(i, r, n, t.smoothConstraint);
			e.moveTo(i[0][0], i[0][1]);
			for (var o = i.length, s = 0; s < (n ? o : o - 1); s++) {
				var c = a[s * 2], l = a[s * 2 + 1], u = i[(s + 1) % o];
				e.bezierCurveTo(c[0], c[1], l[0], l[1], u[0], u[1]);
			}
		} else {
			e.moveTo(i[0][0], i[0][1]);
			for (var s = 1, d = i.length; s < d; s++) e.lineTo(i[s][0], i[s][1]);
		}
		n && e.closePath();
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Polygon.js
var Af = function() {
	function e() {
		this.points = null, this.smooth = 0, this.smoothConstraint = null;
	}
	return e;
}(), jf = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultShape = function() {
		return new Af();
	}, t.prototype.buildPath = function(e, t) {
		kf(e, t, !0);
	}, t;
}(Ll);
jf.prototype.type = "polygon";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Polyline.js
var Mf = function() {
	function e() {
		this.points = null, this.percent = 1, this.smooth = 0, this.smoothConstraint = null;
	}
	return e;
}(), Nf = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultStyle = function() {
		return {
			stroke: "#000",
			fill: null
		};
	}, t.prototype.getDefaultShape = function() {
		return new Mf();
	}, t.prototype.buildPath = function(e, t) {
		kf(e, t, !1);
	}, t;
}(Ll);
Nf.prototype.type = "polyline";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Line.js
var Pf = {}, Ff = function() {
	function e() {
		this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.percent = 1;
	}
	return e;
}(), If = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultStyle = function() {
		return {
			stroke: "#000",
			fill: null
		};
	}, t.prototype.getDefaultShape = function() {
		return new Ff();
	}, t.prototype.buildPath = function(e, t) {
		var n, r, i, a;
		if (this.subPixelOptimize) {
			var o = Kl(Pf, t, this.style);
			n = o.x1, r = o.y1, i = o.x2, a = o.y2;
		} else n = t.x1, r = t.y1, i = t.x2, a = t.y2;
		var s = t.percent;
		s !== 0 && (e.moveTo(n, r), s < 1 && (i = n * (1 - s) + i * s, a = r * (1 - s) + a * s), e.lineTo(i, a));
	}, t.prototype.pointAt = function(e) {
		var t = this.shape;
		return [t.x1 * (1 - e) + t.x2 * e, t.y1 * (1 - e) + t.y2 * e];
	}, t;
}(Ll);
If.prototype.type = "line";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/BezierCurve.js
var Lf = [], Rf = function() {
	function e() {
		this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.cpx1 = 0, this.cpy1 = 0, this.percent = 1;
	}
	return e;
}();
function zf(e, t, n) {
	var r = e.cpx2, i = e.cpy2;
	return r != null || i != null ? [(n ? Gn : Wn)(e.x1, e.cpx1, e.cpx2, e.x2, t), (n ? Gn : Wn)(e.y1, e.cpy1, e.cpy2, e.y2, t)] : [(n ? Qn : Zn)(e.x1, e.cpx1, e.x2, t), (n ? Qn : Zn)(e.y1, e.cpy1, e.y2, t)];
}
var Bf = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultStyle = function() {
		return {
			stroke: "#000",
			fill: null
		};
	}, t.prototype.getDefaultShape = function() {
		return new Rf();
	}, t.prototype.buildPath = function(e, t) {
		var n = t.x1, r = t.y1, i = t.x2, a = t.y2, o = t.cpx1, s = t.cpy1, c = t.cpx2, l = t.cpy2, u = t.percent;
		u !== 0 && (e.moveTo(n, r), c == null || l == null ? (u < 1 && (tr(n, o, i, u, Lf), o = Lf[1], i = Lf[2], tr(r, s, a, u, Lf), s = Lf[1], a = Lf[2]), e.quadraticCurveTo(o, s, i, a)) : (u < 1 && (Jn(n, o, c, i, u, Lf), o = Lf[1], c = Lf[2], i = Lf[3], Jn(r, s, l, a, u, Lf), s = Lf[1], l = Lf[2], a = Lf[3]), e.bezierCurveTo(o, s, c, l, i, a)));
	}, t.prototype.pointAt = function(e) {
		return zf(this.shape, e, !1);
	}, t.prototype.tangentAt = function(e) {
		var t = zf(this.shape, e, !0);
		return He(t, t);
	}, t;
}(Ll);
Bf.prototype.type = "bezier-curve";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/shape/Arc.js
var Vf = function() {
	function e() {
		this.cx = 0, this.cy = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
	}
	return e;
}(), Hf = function(e) {
	Ne(t, e);
	function t(t) {
		return e.call(this, t) || this;
	}
	return t.prototype.getDefaultStyle = function() {
		return {
			stroke: "#000",
			fill: null
		};
	}, t.prototype.getDefaultShape = function() {
		return new Vf();
	}, t.prototype.buildPath = function(e, t) {
		var n = t.cx, r = t.cy, i = Math.max(t.r, 0), a = t.startAngle, o = t.endAngle, s = t.clockwise, c = Math.cos(a), l = Math.sin(a);
		e.moveTo(c * i + n, l * i + r), e.arc(n, r, i, a, o, !s);
	}, t;
}(Ll);
Hf.prototype.type = "arc";
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/graphic/CompoundPath.js
var Uf = function(e) {
	Ne(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.type = "compound", t;
	}
	return t.prototype._updatePathDirty = function() {
		for (var e = this.shape.paths, t = this.shapeChanged(), n = 0; n < e.length; n++) t ||= e[n].shapeChanged();
		t && this.dirtyShape();
	}, t.prototype.beforeBrush = function() {
		this._updatePathDirty();
		for (var e = this.shape.paths || [], t = this.getGlobalScale(), n = 0; n < e.length; n++) e[n].path || e[n].createPathProxy(), e[n].path.setScale(t[0], t[1], e[n].segmentIgnoreThreshold);
	}, t.prototype.buildPath = function(e, t) {
		for (var n = t.paths || [], r = 0; r < n.length; r++) n[r].buildPath(e, n[r].shape, !0);
	}, t.prototype.afterBrush = function() {
		for (var e = this.shape.paths || [], t = 0; t < e.length; t++) e[t].pathUpdated();
	}, t.prototype.getBoundingRect = function() {
		return this._updatePathDirty.call(this), Ll.prototype.getBoundingRect.call(this);
	}, t;
}(Ll), Wf = function() {
	function e(e) {
		this.colorStops = e || [];
	}
	return e.prototype.addColorStop = function(e, t) {
		this.colorStops.push({
			offset: e,
			color: t
		});
	}, e;
}(), Gf = function(e) {
	Ne(t, e);
	function t(t, n, r, i, a, o) {
		var s = e.call(this, a) || this;
		return s.x = t ?? 0, s.y = n ?? 0, s.x2 = r ?? 1, s.y2 = i ?? 0, s.type = "linear", s.global = o || !1, s;
	}
	return t;
}(Wf), Kf = function(e) {
	Ne(t, e);
	function t(t, n, r, i, a) {
		var o = e.call(this, i) || this;
		return o.x = t ?? .5, o.y = n ?? .5, o.r = r ?? .5, o.type = "radial", o.global = a || !1, o;
	}
	return t;
}(Wf), qf = Math.min, Jf = Math.max, Yf = Math.abs, Xf = [0, 0], Zf = [0, 0], Qf = an(), $f = Qf.minTv, ep = Qf.maxTv, tp = function() {
	function e(e, t) {
		this._corners = [], this._axes = [], this._origin = [0, 0];
		for (var n = 0; n < 4; n++) this._corners[n] = new Lt();
		for (var n = 0; n < 2; n++) this._axes[n] = new Lt();
		e && this.fromBoundingRect(e, t);
	}
	return e.prototype.fromBoundingRect = function(e, t) {
		var n = this._corners, r = this._axes, i = e.x, a = e.y, o = i + e.width, s = a + e.height;
		if (n[0].set(i, a), n[1].set(o, a), n[2].set(o, s), n[3].set(i, s), t) for (var c = 0; c < 4; c++) n[c].transform(t);
		Lt.sub(r[0], n[1], n[0]), Lt.sub(r[1], n[3], n[0]), r[0].normalize(), r[1].normalize();
		for (var c = 0; c < 2; c++) this._origin[c] = r[c].dot(n[0]);
	}, e.prototype.intersect = function(e, t, n) {
		var r = !0, i = !t;
		return t && Lt.set(t, 0, 0), Qf.reset(n, !i), !this._intersectCheckOneSide(this, e, i, 1) && (r = !1, i) || !this._intersectCheckOneSide(e, this, i, -1) && (r = !1, i) || !i && !Qf.negativeSize && Lt.copy(t, r ? Qf.useDir ? Qf.dirMinTv : $f : ep), r;
	}, e.prototype._intersectCheckOneSide = function(e, t, n, r) {
		for (var i = !0, a = 0; a < 2; a++) {
			var o = e._axes[a];
			if (e._getProjMinMaxOnAxis(a, e._corners, Xf), e._getProjMinMaxOnAxis(a, t._corners, Zf), Qf.negativeSize || Xf[1] < Zf[0] || Xf[0] > Zf[1]) {
				if (i = !1, Qf.negativeSize || n) return i;
				var s = Yf(Zf[0] - Xf[1]), c = Yf(Xf[0] - Zf[1]);
				qf(s, c) > ep.len() && (s < c ? Lt.scale(ep, o, -s * r) : Lt.scale(ep, o, c * r));
			} else if (!n) {
				var s = Yf(Zf[0] - Xf[1]), c = Yf(Xf[0] - Zf[1]);
				(Qf.useDir || qf(s, c) < $f.len()) && ((s < c || !Qf.bidirectional) && (Lt.scale($f, o, s * r), Qf.useDir && Qf.calcDirMTV()), (s >= c || !Qf.bidirectional) && (Lt.scale($f, o, -c * r), Qf.useDir && Qf.calcDirMTV()));
			}
		}
		return i;
	}, e.prototype._getProjMinMaxOnAxis = function(e, t, n) {
		for (var r = this._axes[e], i = this._origin, a = t[0].dot(r) + i[e], o = a, s = a, c = 1; c < t.length; c++) {
			var l = t[c].dot(r) + i[e];
			o = qf(l, o), s = Jf(l, s);
		}
		n[0] = o + Qf.touchThreshold, n[1] = s - Qf.touchThreshold, Qf.negativeSize = n[1] < n[0];
	}, e;
}(), np = [], rp = function(e) {
	Ne(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.notClear = !0, t.incremental = 1, t._displayables = [], t._temporaryDisplayables = [], t._cursor = 0, t;
	}
	return t.prototype.traverse = function(e, t) {
		e.call(t, this);
	}, t.prototype.useStyle = function() {
		this.style = {};
	}, t.prototype._useHoverStyle = function() {
		this.__hoverStyle = null;
	}, t.prototype.getCursor = function() {
		return this._cursor;
	}, t.prototype.innerAfterBrush = function() {
		this._cursor = this._displayables.length;
	}, t.prototype.clearDisplaybles = function() {
		this._displayables = [], this._temporaryDisplayables = [], this._cursor = 0, this.markRedraw(), this.notClear = !1;
	}, t.prototype.clearTemporalDisplayables = function() {
		this._temporaryDisplayables = [];
	}, t.prototype.addDisplayable = function(e, t) {
		t ? this._temporaryDisplayables.push(e) : this._displayables.push(e), this.markRedraw();
	}, t.prototype.addDisplayables = function(e, t) {
		t ||= !1;
		for (var n = 0; n < e.length; n++) this.addDisplayable(e[n], t);
	}, t.prototype.getDisplayables = function() {
		return this._displayables;
	}, t.prototype.getTemporalDisplayables = function() {
		return this._temporaryDisplayables;
	}, t.prototype.eachPendingDisplayable = function(e) {
		for (var t = this._cursor; t < this._displayables.length; t++) e && e(this._displayables[t]);
		for (var t = 0; t < this._temporaryDisplayables.length; t++) e && e(this._temporaryDisplayables[t]);
	}, t.prototype.update = function() {
		this.updateTransform();
		for (var e = this._cursor; e < this._displayables.length; e++) {
			var t = this._displayables[e];
			t.parent = this, t.update(), t.parent = null;
		}
		for (var e = 0; e < this._temporaryDisplayables.length; e++) {
			var t = this._temporaryDisplayables[e];
			t.parent = this, t.update(), t.parent = null;
		}
	}, t.prototype.getBoundingRect = function() {
		if (!this._rect) {
			for (var e = new q(Infinity, Infinity, -Infinity, -Infinity), t = 0; t < this._displayables.length; t++) {
				var n = this._displayables[t], r = n.getBoundingRect().clone();
				n.needLocalTransform() && r.applyTransform(n.getLocalTransform(np)), e.union(r);
			}
			this._rect = e;
		}
		return this._rect;
	}, t.prototype.contain = function(e, t) {
		var n = this.transformCoordToLocal(e, t);
		if (this.getBoundingRect().contain(n[0], n[1])) {
			for (var r = 0; r < this._displayables.length; r++) if (this._displayables[r].contain(e, t)) return !0;
		}
		return !1;
	}, t;
}(jc), ip = X();
function ap(e, t, n, r, i) {
	var a;
	if (t && t.ecModel) {
		var o = t.ecModel.getUpdatePayload();
		a = o && o.animation;
	}
	var s = t && t.isAnimationEnabled(), c = e === "update";
	if (s) {
		var l = void 0, u = void 0, d = void 0;
		return r ? (l = G(r.duration, 200), u = G(r.easing, "cubicOut"), d = 0) : (l = t.getShallow(c ? "animationDurationUpdate" : "animationDuration"), u = t.getShallow(c ? "animationEasingUpdate" : "animationEasing"), d = t.getShallow(c ? "animationDelayUpdate" : "animationDelay")), a && (a.duration != null && (l = a.duration), a.easing != null && (u = a.easing), a.delay != null && (d = a.delay)), H(d) && (d = d(n, i)), H(l) && (l = l(n)), {
			duration: l || 0,
			delay: d,
			easing: u
		};
	} else return null;
}
function op(e, t, n, r, i, a, o) {
	var s = !1, c;
	H(i) ? (o = a, a = i, i = null) : W(i) && (a = i.cb, o = i.during, s = i.isFrom, c = i.removeOpt, i = i.dataIndex);
	var l = e === "leave";
	l || t.stopAnimation("leave");
	var u = ap(e, r, i, l ? c || {} : null, r && r.getAnimationDelayParams ? r.getAnimationDelayParams(t, i) : null);
	if (u && u.duration > 0) {
		var d = u.duration, f = u.delay, p = u.easing, m = {
			duration: d,
			delay: f || 0,
			easing: p,
			done: a,
			force: !!a || !!o,
			setToFinal: !l,
			scope: e,
			during: o
		};
		s ? t.animateFrom(n, m) : t.animateTo(n, m);
	} else t.stopAnimation(), !s && t.attr(n), o && o(1), a && a();
}
function sp(e, t, n, r, i, a) {
	op("update", e, t, n, r, i, a);
}
function cp(e, t, n, r, i, a) {
	op("enter", e, t, n, r, i, a);
}
function lp(e) {
	if (!e.__zr) return !0;
	for (var t = 0; t < e.animators.length; t++) if (e.animators[t].scope === "leave") return !0;
	return !1;
}
function up(e, t, n, r, i, a) {
	lp(e) || op("leave", e, t, n, r, i, a);
}
function dp(e, t, n, r) {
	e.removeTextContent(), e.removeTextGuideLine(), up(e, { style: { opacity: 0 } }, t, n, r);
}
function fp(e, t, n) {
	function r() {
		e.parent && e.parent.remove(e);
	}
	e.isGroup ? e.traverse(function(e) {
		e.isGroup || dp(e, t, n, r);
	}) : dp(e, t, n, r);
}
function pp(e) {
	ip(e).oldStyle = e.style;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/graphic.js
var mp = /* @__PURE__ */ e({
	Arc: () => Hf,
	BezierCurve: () => Bf,
	BoundingRect: () => q,
	Circle: () => of,
	CompoundPath: () => Uf,
	Ellipse: () => cf,
	Group: () => Ra,
	HOVER_LAYER_FOR_INCREMENTAL: () => 2,
	HOVER_LAYER_FROM_THRESHOLD: () => 1,
	HOVER_LAYER_NO: () => 0,
	Image: () => Ul,
	IncrementalDisplayable: () => rp,
	Line: () => If,
	LinearGradient: () => Gf,
	OrientedBoundingRect: () => tp,
	Path: () => Ll,
	Point: () => Lt,
	Polygon: () => jf,
	Polyline: () => Nf,
	RadialGradient: () => Kf,
	Rect: () => Zl,
	Ring: () => Df,
	Sector: () => Tf,
	Text: () => nu,
	WH: () => _p,
	XY: () => gp,
	applyTransform: () => Mp,
	calcZ2Range: () => tm,
	clipPointsByRect: () => Lp,
	clipRectByRect: () => Rp,
	createIcon: () => zp,
	decomposeTransform: () => am,
	ensureCopyRect: () => Qp,
	ensureCopyTransform: () => $p,
	expandOrShrinkRect: () => Wp,
	extendPath: () => bp,
	extendShape: () => vp,
	getCurrentCanvasPainter: () => sm,
	getShapeClass: () => Sp,
	getTransform: () => jp,
	groupTransition: () => Ip,
	initProps: () => cp,
	isBoundingRectAxisAligned: () => Xp,
	isElementRemoved: () => lp,
	lineLineIntersect: () => Vp,
	linePolygonIntersect: () => Bp,
	makeImage: () => wp,
	makePath: () => Cp,
	mergePath: () => Ep,
	payloadDisableAnimation: () => im,
	registerShape: () => xp,
	removeElement: () => up,
	removeElementWithFadeOut: () => fp,
	resizePath: () => Dp,
	retrieveZInfo: () => em,
	setTooltipConfig: () => qp,
	subPixelOptimize: () => Ap,
	subPixelOptimizeLine: () => Op,
	subPixelOptimizeRect: () => kp,
	transformDirection: () => Np,
	traverseElements: () => Yp,
	traverseUpdateZ: () => nm,
	updateProps: () => sp
}), hp = {}, gp = ["x", "y"], _p = ["width", "height"];
function vp(e) {
	return Ll.extend(e);
}
var yp = nf;
function bp(e, t) {
	return yp(e, t);
}
function xp(e, t) {
	hp[e] = t;
}
function Sp(e) {
	if (hp.hasOwnProperty(e)) return hp[e];
}
function Cp(e, t, n, r) {
	var i = tf(e, t);
	return n && (r === "center" && (n = Tp(n, i.getBoundingRect())), Dp(i, n)), i;
}
function wp(e, t, n) {
	var r = new Ul({
		style: {
			image: e,
			x: t.x,
			y: t.y,
			width: t.width,
			height: t.height
		},
		onload: function(e) {
			if (n === "center") {
				var i = {
					width: e.width,
					height: e.height
				};
				r.setStyle(Tp(t, i));
			}
		}
	});
	return r;
}
function Tp(e, t) {
	var n = t.width / t.height, r = e.height * n, i;
	r <= e.width ? i = e.height : (r = e.width, i = r / n);
	var a = e.x + e.width / 2, o = e.y + e.height / 2;
	return {
		x: a - r / 2,
		y: o - i / 2,
		width: r,
		height: i
	};
}
var Ep = rf;
function Dp(e, t) {
	if (e.applyTransform) {
		var n = e.getBoundingRect().calculateTransform(t);
		e.applyTransform(n);
	}
}
function Op(e, t) {
	return Kl(e, e, { lineWidth: t }), e;
}
function kp(e, t) {
	return ql(e, e, t), e;
}
var Ap = Jl;
function jp(e, t) {
	for (var n = At([]); e && e !== t;) Mt(n, e.getLocalTransform(), n), e = e.parent;
	return n;
}
function Mp(e, t, n) {
	return t && !ne(t) && (t = ra.getLocalTransform(t)), n && (t = It([], t)), qe([], e, t);
}
function Np(e, t, n) {
	var r = t[4] === 0 || t[5] === 0 || t[0] === 0 ? 1 : $a(2 * t[4] / t[0]), i = t[4] === 0 || t[5] === 0 || t[2] === 0 ? 1 : $a(2 * t[4] / t[2]), a = [e === "left" ? -r : e === "right" ? r : 0, e === "top" ? -i : e === "bottom" ? i : 0];
	return a = Mp(a, t, n), $a(a[0]) > $a(a[1]) ? a[0] > 0 ? "right" : "left" : a[1] > 0 ? "bottom" : "top";
}
function Pp(e) {
	return !e.isGroup;
}
function Fp(e) {
	return e.shape != null;
}
function Ip(e, t, n) {
	if (!e || !t) return;
	function r(e) {
		var t = {};
		return e.traverse(function(e) {
			Pp(e) && e.anid && (t[e.anid] = e);
		}), t;
	}
	function i(e) {
		var t = {
			x: e.x,
			y: e.y,
			rotation: e.rotation
		};
		return Fp(e) && (t.shape = A(e.shape)), t;
	}
	var a = r(e);
	t.traverse(function(e) {
		if (Pp(e) && e.anid) {
			var t = a[e.anid];
			if (t) {
				var r = i(e);
				e.attr(i(t)), sp(e, r, n, gu(e).dataIndex);
			}
		}
	});
}
function Lp(e, t) {
	return L(e, function(e) {
		var n = e[0];
		n = J(n, t.x), n = Qa(n, t.x + t.width);
		var r = e[1];
		return r = J(r, t.y), r = Qa(r, t.y + t.height), [n, r];
	});
}
function Rp(e, t) {
	var n = J(e.x, t.x), r = Qa(e.x + e.width, t.x + t.width), i = J(e.y, t.y), a = Qa(e.y + e.height, t.y + t.height);
	if (r >= n && a >= i) return {
		x: n,
		y: i,
		width: r - n,
		height: a - i
	};
}
function zp(e, t, n) {
	var r = M({ rectHover: !0 }, t), i = r.style = { strokeNoScale: !0 };
	if (n ||= {
		x: -1,
		y: -1,
		width: 2,
		height: 2
	}, e) return e.indexOf("image://") === 0 ? (i.image = e.slice(8), N(i, n), new Ul(r)) : Cp(e.replace("path://", ""), r, n, "center");
}
function Bp(e, t, n, r, i) {
	for (var a = 0, o = i[i.length - 1]; a < i.length; a++) {
		var s = i[a];
		if (Vp(e, t, n, r, s[0], s[1], o[0], o[1])) return !0;
		o = s;
	}
}
function Vp(e, t, n, r, i, a, o, s) {
	var c = n - e, l = r - t, u = o - i, d = s - a, f = Hp(u, d, c, l);
	if (Up(f)) return !1;
	var p = e - i, m = t - a, h = Hp(p, m, c, l) / f;
	if (h < 0 || h > 1) return !1;
	var g = Hp(p, m, u, d) / f;
	return !(g < 0 || g > 1);
}
function Hp(e, t, n, r) {
	return e * r - n * t;
}
function Up(e) {
	return e <= 1e-6 && e >= -1e-6;
}
function Wp(e, t, n, r, i) {
	return t == null ? e : (ce(t) ? Gp[0] = Gp[1] = Gp[2] = Gp[3] = t : (Gp[0] = t[0], Gp[1] = t[1], Gp[2] = t[2], Gp[3] = t[3]), r && (Gp[0] = J(0, Gp[0]), Gp[1] = J(0, Gp[1]), Gp[2] = J(0, Gp[2]), Gp[3] = J(0, Gp[3])), n && (Gp[0] = -Gp[0], Gp[1] = -Gp[1], Gp[2] = -Gp[2], Gp[3] = -Gp[3]), Kp(e, Gp, "x", "width", 3, 1, i && i[0] || 0), Kp(e, Gp, "y", "height", 0, 2, i && i[1] || 0), e);
}
var Gp = [
	0,
	0,
	0,
	0
];
function Kp(e, t, n, r, i, a, o) {
	var s = t[a] + t[i], c = e[r];
	e[r] += s, o = J(0, Qa(o, c)), e[r] < o ? (e[r] = o, e[n] += t[i] >= 0 ? -t[i] : t[a] >= 0 ? c + t[a] : $a(s) > 1e-8 ? (c - o) * t[i] / s : 0) : e[n] -= t[i];
}
function qp(e) {
	var t = e.itemTooltipOption, n = e.componentModel, r = e.itemName, i = U(t) ? { formatter: t } : t, a = n.mainType, o = n.componentIndex, s = {
		componentType: a,
		name: r,
		$vars: ["name"]
	};
	s[a + "Index"] = o;
	var c = e.formatterParamsExtra;
	c && I(R(c), function(e) {
		ke(s, e) || (s[e] = c[e], s.$vars.push(e));
	});
	var l = gu(e.el);
	l.componentMainType = a, l.componentIndex = o, l.tooltipConfig = {
		name: r,
		option: N({
			content: r,
			encodeHTMLContent: !0,
			formatterParams: s
		}, i)
	};
}
function Jp(e, t) {
	var n;
	e.isGroup && (n = t(e)), n || e.traverse(t);
}
function Yp(e, t) {
	if (e) if (V(e)) for (var n = 0; n < e.length; n++) Jp(e[n], t);
	else Jp(e, t);
}
function Xp(e) {
	return !e || $a(e[1]) < Zp && $a(e[2]) < Zp || $a(e[0]) < Zp && $a(e[3]) < Zp;
}
var Zp = 1e-5;
function Qp(e, t) {
	return e ? q.copy(e, t) : t.clone();
}
function $p(e, t) {
	return t ? jt(e || kt(), t) : void 0;
}
function em(e) {
	return {
		z: e.get("z") || 0,
		zlevel: e.get("zlevel") || 0
	};
}
function tm(e) {
	var t = -Infinity, n = Infinity;
	Jp(e, function(e) {
		r(e), r(e.getTextContent()), r(e.getTextGuideLine());
	});
	function r(e) {
		if (!(!e || e.isGroup)) {
			var t = e.currentStates;
			if (t.length) for (var n = 0; n < t.length; n++) i(e.states[t[n]]);
			i(e);
		}
	}
	function i(e) {
		if (e) {
			var r = e.z2;
			r > t && (t = r), r < n && (n = r);
		}
	}
	return n > t && (n = t = 0), {
		min: n,
		max: t
	};
}
function nm(e, t, n) {
	rm(e, t, n, -Infinity);
}
function rm(e, t, n, r) {
	if (e.ignoreModelZ) return r;
	var i = e.getTextContent(), a = e.getTextGuideLine();
	if (e.isGroup) for (var o = e.childrenRef(), s = 0; s < o.length; s++) r = J(rm(o[s], t, n, r), r);
	else e.z = t, e.zlevel = n, r = J(e.z2 || 0, r);
	if (i && (i.z = t, i.zlevel = n, isFinite(r) && (i.z2 = r + 2)), a) {
		var c = e.textGuideLineConfig;
		a.z = t, a.zlevel = n, isFinite(r) && (a.z2 = r + (c && c.showAbove ? 1 : -1));
	}
	return r;
}
function im(e) {
	return e.animation = { duration: 0 }, e;
}
function am(e, t) {
	return t ? jt(om.transform, t) : At(om.transform), om.decomposeTransform(), oa(e, om), e;
}
var om = new ra();
om.transform = kt();
function sm(e) {
	var t = e.getZr().painter;
	return t.getType() === "canvas" ? t : null;
}
xp("circle", of), xp("ellipse", cf), xp("sector", Tf), xp("ring", Df), xp("polygon", jf), xp("polyline", Nf), xp("rect", Zl), xp("line", If), xp("bezierCurve", Bf), xp("arc", Hf);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/label/labelStyle.js
var cm = {};
function lm(e, t) {
	for (var n = 0; n < Nu.length; n++) {
		var r = Nu[n], i = t[r], a = e.ensureState(r);
		a.style = a.style || {}, a.style.text = i;
	}
	var o = e.currentStates.slice();
	e.clearStates(!0), e.setStyle({ text: t.normal }), e.useStates(o, !0);
}
function um(e, t, n) {
	var r = e.labelFetcher, i = e.labelDataIndex, a = e.labelDimIndex, o = t.normal, s;
	r && (s = r.getFormattedLabel(i, "normal", null, a, o && o.get("formatter"), n == null ? null : { interpolatedValue: n })), s ??= H(e.defaultText) ? e.defaultText(i, e, n) : e.defaultText;
	for (var c = { normal: s }, l = 0; l < Nu.length; l++) {
		var u = Nu[l], d = t[u];
		c[u] = G(r ? r.getFormattedLabel(i, u, null, a, d && d.get("formatter")) : null, s);
	}
	return c;
}
function dm(e, t, n, r) {
	n ||= cm;
	for (var i = e instanceof nu, a = !1, o = 0; o < Pu.length; o++) {
		var s = t[Pu[o]];
		if (s && s.getShallow("show")) {
			a = !0;
			break;
		}
	}
	var c = i ? e : e.getTextContent();
	if (a) {
		i || (c || (c = new nu(), e.setTextContent(c)), e.stateProxy && (c.stateProxy = e.stateProxy));
		var l = um(n, t), u = t.normal, d = !!u.getShallow("show"), f = pm(u, r && r.normal, n, !1, !i);
		f.text = l.normal, i || e.setTextConfig(mm(u, n, !1));
		for (var o = 0; o < Nu.length; o++) {
			var p = Nu[o], s = t[p];
			if (s) {
				var m = c.ensureState(p), h = !!G(s.getShallow("show"), d);
				if (h !== d && (m.ignore = !h), m.style = pm(s, r && r[p], n, !0, !i), m.style.text = l[p], !i) {
					var g = e.ensureState(p);
					g.textConfig = mm(s, n, !0);
				}
			}
		}
		c.silent = !!u.getShallow("silent"), c.style.x != null && (f.x = c.style.x), c.style.y != null && (f.y = c.style.y), c.ignore = !d, c.useStyle(f), c.dirty(), n.enableTextSetter && (Sm(c).setLabelText = function(e) {
			var r = um(n, t, e);
			lm(c, r);
		});
	} else c && (c.ignore = !0);
	e.dirty();
}
function fm(e, t) {
	t ||= "label";
	for (var n = { normal: e.getModel(t) }, r = 0; r < Nu.length; r++) {
		var i = Nu[r];
		n[i] = e.getModel([i, t]);
	}
	return n;
}
function pm(e, t, n, r, i) {
	var a = {};
	return hm(a, e, n, r, i), t && M(a, t), a;
}
function mm(e, t, n) {
	t ||= {};
	var r = {}, i, a = e.getShallow("rotate"), o = G(e.getShallow("distance"), n ? null : 5), s = e.getShallow("offset");
	return i = e.getShallow("position") || (n ? null : "inside"), i === "outside" && (i = t.defaultOutsidePosition || "top"), i != null && (r.position = i), s != null && (r.offset = s), a != null && (a *= Math.PI / 180, r.rotation = a), o != null && (r.distance = o), r.outsideFill = e.get("color") === "inherit" ? t.inheritColor || null : "auto", t.autoOverflowArea != null && (r.autoOverflowArea = t.autoOverflowArea), t.layoutRect != null && (r.layoutRect = t.layoutRect), r;
}
function hm(e, t, n, r, i) {
	n ||= cm;
	var a = t.ecModel, o = a && a.option.textStyle, s = gm(t), c;
	if (s) {
		c = {};
		var l = "richInheritPlainLabel", u = G(t.get(l), a ? a.get(l) : void 0);
		for (var d in s) if (s.hasOwnProperty(d)) {
			var f = t.getModel(["rich", d]);
			bm(c[d] = {}, f, o, t, u, n, r, i, !1, !0);
		}
	}
	c && (e.rich = c);
	var p = t.get("overflow");
	p && (e.overflow = p);
	var m = t.get("lineOverflow");
	m && (e.lineOverflow = m);
	var h = e, g = t.get("minMargin");
	if (g != null) g = ce(g) ? g / 2 : 0, h.margin = [
		g,
		g,
		g,
		g
	], h.__marginType = Cm.minMargin;
	else {
		var _ = t.get("textMargin");
		_ != null && (h.margin = _e(_), h.__marginType = Cm.textMargin);
	}
	bm(e, t, o, null, null, n, r, i, !0, !1);
}
function gm(e) {
	for (var t; e && e !== e.ecModel;) {
		var n = (e.option || cm).rich;
		if (n) {
			t ||= {};
			for (var r = R(n), i = 0; i < r.length; i++) {
				var a = r[i];
				t[a] = 1;
			}
		}
		e = e.parentModel;
	}
	return t;
}
var _m = [
	"fontStyle",
	"fontWeight",
	"fontSize",
	"fontFamily",
	"textShadowColor",
	"textShadowBlur",
	"textShadowOffsetX",
	"textShadowOffsetY"
], vm = [
	"align",
	"lineHeight",
	"width",
	"height",
	"tag",
	"verticalAlign",
	"ellipsis"
], ym = [
	"padding",
	"borderWidth",
	"borderRadius",
	"borderDashOffset",
	"backgroundColor",
	"borderColor",
	"shadowColor",
	"shadowBlur",
	"shadowOffsetX",
	"shadowOffsetY"
];
function bm(e, t, n, r, i, a, o, s, c, l) {
	n = !o && n || cm;
	var u = a && a.inheritColor, d = t.getShallow("color"), f = t.getShallow("textBorderColor"), p = G(t.getShallow("opacity"), n.opacity);
	(d === "inherit" || d === "auto") && (d = u || null), (f === "inherit" || f === "auto") && (f = u || null), s || (d ||= n.color, f ||= n.textBorderColor), d != null && (e.fill = d), f != null && (e.stroke = f);
	var m = G(t.getShallow("textBorderWidth"), n.textBorderWidth);
	m != null && (e.lineWidth = m);
	var h = G(t.getShallow("textBorderType"), n.textBorderType);
	h != null && (e.lineDash = h);
	var g = G(t.getShallow("textBorderDashOffset"), n.textBorderDashOffset);
	g != null && (e.lineDashOffset = g), !o && p == null && !l && (p = a && a.defaultOpacity), p != null && (e.opacity = p), !o && !s && e.fill == null && a.inheritColor && (e.fill = a.inheritColor);
	for (var _ = 0; _ < _m.length; _++) {
		var v = _m[_], y = i !== !1 && r ? he(t.getShallow(v), r.getShallow(v), n[v]) : G(t.getShallow(v), n[v]);
		y != null && (e[v] = y);
	}
	for (var _ = 0; _ < vm.length; _++) {
		var v = vm[_], y = t.getShallow(v);
		y != null && (e[v] = y);
	}
	if (e.verticalAlign == null) {
		var b = t.getShallow("baseline");
		b != null && (e.verticalAlign = b);
	}
	if (!c || !a.disableBox) {
		for (var _ = 0; _ < ym.length; _++) {
			var v = ym[_], y = t.getShallow(v);
			y != null && (e[v] = y);
		}
		var x = t.getShallow("borderType");
		x != null && (e.borderDash = x), (e.backgroundColor === "auto" || e.backgroundColor === "inherit") && u && (e.backgroundColor = u), (e.borderColor === "auto" || e.borderColor === "inherit") && u && (e.borderColor = u);
	}
}
function xm(e, t) {
	var n = t && t.getModel("textStyle");
	return ye([
		e.fontStyle || n && n.getShallow("fontStyle") || "",
		e.fontWeight || n && n.getShallow("fontWeight") || "",
		(e.fontSize || n && n.getShallow("fontSize") || 12) + "px",
		e.fontFamily || n && n.getShallow("fontFamily") || "sans-serif"
	].join(" "));
}
var Sm = X(), Cm = {
	minMargin: 1,
	textMargin: 2
}, wm = ["textStyle", "color"], Tm = [
	"fontStyle",
	"fontWeight",
	"fontSize",
	"fontFamily",
	"padding",
	"lineHeight",
	"rich",
	"width",
	"height",
	"overflow"
], Em = new nu(), Dm = function() {
	function e() {}
	return e.prototype.getTextColor = function(e) {
		var t = this.ecModel;
		return this.getShallow("color") || (!e && t ? t.get(wm) : null);
	}, e.prototype.getFont = function() {
		return xm({
			fontStyle: this.getShallow("fontStyle"),
			fontWeight: this.getShallow("fontWeight"),
			fontSize: this.getShallow("fontSize"),
			fontFamily: this.getShallow("fontFamily")
		}, this.ecModel);
	}, e.prototype.getTextRect = function(e) {
		for (var t = {
			text: e,
			verticalAlign: this.getShallow("verticalAlign") || this.getShallow("baseline")
		}, n = 0; n < Tm.length; n++) t[Tm[n]] = this.getShallow(Tm[n]);
		return Em.useStyle(t), Em.update(), Em.getBoundingRect();
	}, e;
}(), Om = [
	["lineWidth", "width"],
	["stroke", "color"],
	["opacity"],
	["shadowBlur"],
	["shadowOffsetX"],
	["shadowOffsetY"],
	["shadowColor"],
	["lineDash", "type"],
	["lineDashOffset", "dashOffset"],
	["lineCap", "cap"],
	["lineJoin", "join"],
	["miterLimit"]
], km = Xs(Om), Am = function() {
	function e() {}
	return e.prototype.getLineStyle = function(e) {
		return km(this, e);
	}, e;
}(), jm = [
	["fill", "color"],
	["stroke", "borderColor"],
	["lineWidth", "borderWidth"],
	["opacity"],
	["shadowBlur"],
	["shadowOffsetX"],
	["shadowOffsetY"],
	["shadowColor"],
	["lineDash", "borderType"],
	["lineDashOffset", "borderDashOffset"],
	["lineCap", "borderCap"],
	["lineJoin", "borderJoin"],
	["miterLimit", "borderMiterLimit"]
], Mm = Xs(jm), Nm = function() {
	function e() {}
	return e.prototype.getItemStyle = function(e, t) {
		return Mm(this, e, t);
	}, e;
}(), Pm = function() {
	function e(e, t, n) {
		this.parentModel = t, this.ecModel = n, this.option = e;
	}
	return e.prototype.init = function(e, t, n) {}, e.prototype.mergeOption = function(e, t) {
		j(this.option, e, !0);
	}, e.prototype.get = function(e, t) {
		return e == null ? this.option : this._doGet(this.parsePath(e), !t && this.parentModel);
	}, e.prototype.getShallow = function(e, t) {
		var n = this.option, r = n == null ? n : n[e];
		if (r == null && !t) {
			var i = this.parentModel;
			i && (r = i.getShallow(e));
		}
		return r;
	}, e.prototype.getModel = function(t, n) {
		var r = t != null, i = r ? this.parsePath(t) : null, a = r ? this._doGet(i) : this.option;
		return n ||= this.parentModel && this.parentModel.getModel(this.resolveParentPath(i)), new e(a, n, this.ecModel);
	}, e.prototype.isEmpty = function() {
		return this.option == null;
	}, e.prototype.restoreData = function() {}, e.prototype.clone = function() {
		var e = this.constructor;
		return new e(A(this.option));
	}, e.prototype.parsePath = function(e) {
		return typeof e == "string" ? e.split(".") : e;
	}, e.prototype.resolveParentPath = function(e) {
		return e;
	}, e.prototype.isAnimationEnabled = function() {
		if (!o.node && this.option) {
			if (this.option.animation != null) return !!this.option.animation;
			if (this.parentModel) return this.parentModel.isAnimationEnabled();
		}
	}, e.prototype._doGet = function(e, t) {
		var n = this.option;
		if (!e) return n;
		for (var r = 0; r < e.length && !(e[r] && (n = n && typeof n == "object" ? n[e[r]] : null, n == null)); r++);
		return n == null && t && (n = t._doGet(this.resolveParentPath(e), t.parentModel)), n;
	}, e;
}();
Hs(Pm), Ks(Pm), F(Pm, Am), F(Pm, Nm), F(Pm, Qs), F(Pm, Dm);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/component.js
var Fm = Math.round(Math.random() * 10);
function Im(e) {
	return [e || "", Fm++].join("_");
}
function Lm(e) {
	var t = {};
	e.registerSubTypeDefaulter = function(e, n) {
		var r = zs(e);
		t[r.main] = n;
	}, e.determineSubType = function(n, r) {
		var i = r.type;
		if (!i) {
			var a = zs(n).main;
			e.hasSubTypes(n) && t[a] && (i = t[a](r));
		}
		return i;
	};
}
function Rm(e, t) {
	e.topologicalTravel = function(e, t, r, i) {
		if (!e.length) return;
		var a = n(t), o = a.graph, s = a.noEntryList, c = {};
		for (I(e, function(e) {
			c[e] = !0;
		}); s.length;) {
			var l = s.pop(), u = o[l], d = !!c[l];
			d && (r.call(i, l, u.originalDeps.slice()), delete c[l]), I(u.successor, d ? p : f);
		}
		I(c, function() {
			throw Error("");
		});
		function f(e) {
			o[e].entryCount--, o[e].entryCount === 0 && s.push(e);
		}
		function p(e) {
			c[e] = !0, f(e);
		}
	};
	function n(e) {
		var n = {}, a = [];
		return I(e, function(o) {
			var s = r(n, o), c = i(s.originalDeps = t(o), e);
			s.entryCount = c.length, s.entryCount === 0 && a.push(o), I(c, function(e) {
				P(s.predecessor, e) < 0 && s.predecessor.push(e);
				var t = r(n, e);
				P(t.successor, e) < 0 && t.successor.push(o);
			});
		}), {
			graph: n,
			noEntryList: a
		};
	}
	function r(e, t) {
		return e[t] || (e[t] = {
			predecessor: [],
			successor: []
		}), e[t];
	}
	function i(e, t) {
		var n = [];
		return I(e, function(e) {
			P(t, e) >= 0 && n.push(e);
		}), n;
	}
}
function zm(e, t) {
	return j(j({}, e, !0), t, !0);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/i18n/langEN.js
var Bm = {
	time: {
		month: [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		],
		monthAbbr: [
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec"
		],
		dayOfWeek: [
			"Sunday",
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday"
		],
		dayOfWeekAbbr: [
			"Sun",
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat"
		]
	},
	legend: { selector: {
		all: "All",
		inverse: "Inv"
	} },
	toolbox: {
		brush: { title: {
			rect: "Box Select",
			polygon: "Lasso Select",
			lineX: "Horizontally Select",
			lineY: "Vertically Select",
			keep: "Keep Selections",
			clear: "Clear Selections"
		} },
		dataView: {
			title: "Data View",
			lang: [
				"Data View",
				"Close",
				"Refresh"
			]
		},
		dataZoom: { title: {
			zoom: "Zoom",
			back: "Zoom Reset"
		} },
		magicType: { title: {
			line: "Switch to Line Chart",
			bar: "Switch to Bar Chart",
			stack: "Stack",
			tiled: "Tile"
		} },
		restore: { title: "Restore" },
		saveAsImage: {
			title: "Save as Image",
			lang: ["Right Click to Save Image"]
		}
	},
	series: { typeNames: {
		pie: "Pie chart",
		bar: "Bar chart",
		line: "Line chart",
		scatter: "Scatter plot",
		effectScatter: "Ripple scatter plot",
		radar: "Radar chart",
		tree: "Tree",
		treemap: "Treemap",
		boxplot: "Boxplot",
		candlestick: "Candlestick",
		k: "K line chart",
		heatmap: "Heat map",
		map: "Map",
		parallel: "Parallel coordinate map",
		lines: "Line graph",
		graph: "Relationship graph",
		sankey: "Sankey diagram",
		funnel: "Funnel chart",
		gauge: "Gauge",
		pictorialBar: "Pictorial bar",
		themeRiver: "Theme River Map",
		sunburst: "Sunburst",
		custom: "Custom chart",
		chart: "Chart"
	} },
	aria: {
		general: {
			withTitle: "This is a chart about \"{title}\"",
			withoutTitle: "This is a chart"
		},
		series: {
			single: {
				prefix: "",
				withName: " with type {seriesType} named {seriesName}.",
				withoutName: " with type {seriesType}."
			},
			multiple: {
				prefix: ". It consists of {seriesCount} series count.",
				withName: " The {seriesId} series is a {seriesType} representing {seriesName}.",
				withoutName: " The {seriesId} series is a {seriesType}.",
				separator: {
					middle: "",
					end: ""
				}
			}
		},
		data: {
			allData: "The data is as follows: ",
			partialData: "The first {displayCnt} items are: ",
			withName: "the data for {name} is {value}",
			withoutName: "{value}",
			separator: {
				middle: ", ",
				end: ". "
			}
		}
	}
}, Vm = {
	time: {
		month: [
			"一月",
			"二月",
			"三月",
			"四月",
			"五月",
			"六月",
			"七月",
			"八月",
			"九月",
			"十月",
			"十一月",
			"十二月"
		],
		monthAbbr: [
			"1月",
			"2月",
			"3月",
			"4月",
			"5月",
			"6月",
			"7月",
			"8月",
			"9月",
			"10月",
			"11月",
			"12月"
		],
		dayOfWeek: [
			"星期日",
			"星期一",
			"星期二",
			"星期三",
			"星期四",
			"星期五",
			"星期六"
		],
		dayOfWeekAbbr: [
			"日",
			"一",
			"二",
			"三",
			"四",
			"五",
			"六"
		]
	},
	legend: { selector: {
		all: "全选",
		inverse: "反选"
	} },
	toolbox: {
		brush: { title: {
			rect: "矩形选择",
			polygon: "圈选",
			lineX: "横向选择",
			lineY: "纵向选择",
			keep: "保持选择",
			clear: "清除选择"
		} },
		dataView: {
			title: "数据视图",
			lang: [
				"数据视图",
				"关闭",
				"刷新"
			]
		},
		dataZoom: { title: {
			zoom: "区域缩放",
			back: "区域缩放还原"
		} },
		magicType: { title: {
			line: "切换为折线图",
			bar: "切换为柱状图",
			stack: "切换为堆叠",
			tiled: "切换为平铺"
		} },
		restore: { title: "还原" },
		saveAsImage: {
			title: "保存为图片",
			lang: ["右键另存为图片"]
		}
	},
	series: { typeNames: {
		pie: "饼图",
		bar: "柱状图",
		line: "折线图",
		scatter: "散点图",
		effectScatter: "涟漪散点图",
		radar: "雷达图",
		tree: "树图",
		treemap: "矩形树图",
		boxplot: "箱型图",
		candlestick: "K线图",
		k: "K线图",
		heatmap: "热力图",
		map: "地图",
		parallel: "平行坐标图",
		lines: "线图",
		graph: "关系图",
		sankey: "桑基图",
		funnel: "漏斗图",
		gauge: "仪表盘图",
		pictorialBar: "象形柱图",
		themeRiver: "主题河流图",
		sunburst: "旭日图",
		custom: "自定义图表",
		chart: "图表"
	} },
	aria: {
		general: {
			withTitle: "这是一个关于“{title}”的图表。",
			withoutTitle: "这是一个图表，"
		},
		series: {
			single: {
				prefix: "",
				withName: "图表类型是{seriesType}，表示{seriesName}。",
				withoutName: "图表类型是{seriesType}。"
			},
			multiple: {
				prefix: "它由{seriesCount}个图表系列组成。",
				withName: "第{seriesId}个系列是一个表示{seriesName}的{seriesType}，",
				withoutName: "第{seriesId}个系列是一个{seriesType}，",
				separator: {
					middle: "；",
					end: "。"
				}
			}
		},
		data: {
			allData: "其数据是——",
			partialData: "其中，前{displayCnt}项是——",
			withName: "{name}的数据是{value}",
			withoutName: "{value}",
			separator: {
				middle: "，",
				end: ""
			}
		}
	}
}, Hm = "ZH", Um = "EN", Wm = Um, Gm = {}, Km = {}, qm = o.domSupported ? function() {
	return (document.documentElement.lang || navigator.language || navigator.browserLanguage || Wm).toUpperCase().indexOf(Hm) > -1 ? Hm : Wm;
}() : Wm;
function Jm(e, t) {
	e = e.toUpperCase(), Km[e] = new Pm(t), Gm[e] = t;
}
function Ym(e) {
	if (U(e)) {
		var t = Gm[e.toUpperCase()] || {};
		return e === Hm || e === Um ? A(t) : j(A(t), A(Gm[Wm]), !1);
	} else return j(A(e), A(Gm[Wm]), !1);
}
function Xm(e) {
	return Km[e];
}
function Zm() {
	return Km[Wm];
}
Jm(Um, Bm), Jm(Hm, Vm);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/break.js
var Qm = null;
function $m() {
	return Qm;
}
function eh(e, t) {
	var n = $m(), r = t.breakOption, i = t.breakParsed;
	return !i && n && (i = n.parseAxisBreakOption(r, e)), i;
}
function th(e) {
	var t = e.brk;
	return t ? t.breaks : [];
}
function nh(e) {
	var t = e.brk;
	return t ? t.hasBreaks() : !1;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/time.js
var rh = 1e3, ih = rh * 60, ah = ih * 60, oh = ah * 24, sh = oh * 365, ch = {
	year: /({yyyy}|{yy})/,
	month: /({MMMM}|{MMM}|{MM}|{M})/,
	day: /({dd}|{d})/,
	hour: /({HH}|{H}|{hh}|{h})/,
	minute: /({mm}|{m})/,
	second: /({ss}|{s})/,
	millisecond: /({SSS}|{S})/
}, lh = {
	year: "{yyyy}",
	month: "{MMM}",
	day: "{d}",
	hour: "{HH}:{mm}",
	minute: "{HH}:{mm}",
	second: "{HH}:{mm}:{ss}",
	millisecond: "{HH}:{mm}:{ss} {SSS}"
}, uh = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss} {SSS}", dh = "{yyyy}-{MM}-{dd}", fh = {
	year: "{yyyy}",
	month: "{yyyy}-{MM}",
	day: dh,
	hour: dh + " " + lh.hour,
	minute: dh + " " + lh.minute,
	second: dh + " " + lh.second,
	millisecond: uh
}, ph = [
	"year",
	"month",
	"day",
	"hour",
	"minute",
	"second",
	"millisecond"
], mh = [
	"year",
	"half-year",
	"quarter",
	"month",
	"week",
	"half-week",
	"day",
	"half-day",
	"quarter-day",
	"hour",
	"minute",
	"second",
	"millisecond"
];
function hh(e) {
	return !U(e) && !H(e) ? gh(e) : e;
}
function gh(e) {
	e ||= {};
	var t = {}, n = !0;
	return I(ph, function(t) {
		n &&= e[t] == null;
	}), I(ph, function(r, i) {
		var a = e[r];
		t[r] = {};
		for (var o = null, s = i; s >= 0; s--) {
			var c = ph[s], l = W(a) && !V(a) ? a[c] : a, u = void 0;
			V(l) ? (u = l.slice(), o = u[0] || "") : U(l) ? (o = l, u = [o]) : (o == null ? o = lh[r] : ch[c].test(o) || (o = t[c][c][0] + " " + o), u = [o], n && (u[1] = "{primary|" + o + "}")), t[r][c] = u;
		}
	}), t;
}
function _h(e, t) {
	return e += "", "0000".substr(0, t - e.length) + e;
}
function vh(e) {
	switch (e) {
		case "half-year":
		case "quarter": return "month";
		case "week":
		case "half-week": return "day";
		case "half-day":
		case "quarter-day": return "hour";
		default: return e;
	}
}
function yh(e) {
	return e === vh(e);
}
function bh(e) {
	switch (e) {
		case "year":
		case "month": return "day";
		case "millisecond": return "millisecond";
		default: return "second";
	}
}
function xh(e, t, n, r) {
	var i = Co(e), a = i[Th(n)](), o = i[Eh(n)]() + 1, s = Math.floor((o - 1) / 3) + 1, c = i[Dh(n)](), l = i["get" + (n ? "UTC" : "") + "Day"](), u = i[Oh(n)](), d = (u - 1) % 12 + 1, f = i[kh(n)](), p = i[Ah(n)](), m = i[jh(n)](), h = u >= 12 ? "pm" : "am", g = h.toUpperCase(), _ = (r instanceof Pm ? r : Xm(r || qm) || Zm()).getModel("time"), v = _.get("month"), y = _.get("monthAbbr"), b = _.get("dayOfWeek"), x = _.get("dayOfWeekAbbr");
	return (t || "").replace(/{a}/g, h + "").replace(/{A}/g, g + "").replace(/{yyyy}/g, a + "").replace(/{yy}/g, _h(a % 100 + "", 2)).replace(/{Q}/g, s + "").replace(/{MMMM}/g, v[o - 1]).replace(/{MMM}/g, y[o - 1]).replace(/{MM}/g, _h(o, 2)).replace(/{M}/g, o + "").replace(/{dd}/g, _h(c, 2)).replace(/{d}/g, c + "").replace(/{eeee}/g, b[l]).replace(/{ee}/g, x[l]).replace(/{e}/g, l + "").replace(/{HH}/g, _h(u, 2)).replace(/{H}/g, u + "").replace(/{hh}/g, _h(d + "", 2)).replace(/{h}/g, d + "").replace(/{mm}/g, _h(f, 2)).replace(/{m}/g, f + "").replace(/{ss}/g, _h(p, 2)).replace(/{s}/g, p + "").replace(/{SSS}/g, _h(m, 3)).replace(/{S}/g, m + "");
}
function Sh(e, t, n, r, i) {
	var a = null;
	if (U(n)) a = n;
	else if (H(n)) {
		var o = {
			time: e.time,
			level: e.time ? e.time.level : 0
		}, s = $m();
		s && s.makeAxisLabelFormatterParamBreak(o, e.break), a = n(e.value, t, o);
	} else {
		var c = e.time;
		if (c) {
			var l = n[c.lowerTimeUnit][c.upperTimeUnit];
			a = l[Math.min(c.level, l.length - 1)] || "";
		} else {
			var u = Ch(e.value, i);
			a = n[u][u][0];
		}
	}
	return xh(new Date(e.value), a, i, r);
}
function Ch(e, t) {
	var n = Co(e), r = n[Eh(t)]() + 1, i = n[Dh(t)](), a = n[Oh(t)](), o = n[kh(t)](), s = n[Ah(t)](), c = n[jh(t)]() === 0, l = c && s === 0, u = l && o === 0, d = u && a === 0, f = d && i === 1;
	return f && r === 1 ? "year" : f ? "month" : d ? "day" : u ? "hour" : l ? "minute" : c ? "second" : "millisecond";
}
function wh(e, t, n) {
	switch (t) {
		case "year": e[Nh(n)](0);
		case "month": e[Ph(n)](1);
		case "day": e[Fh(n)](0);
		case "hour": e[Ih(n)](0);
		case "minute": e[Lh(n)](0);
		case "second": e[Rh(n)](0);
	}
	return e;
}
function Th(e) {
	return e ? "getUTCFullYear" : "getFullYear";
}
function Eh(e) {
	return e ? "getUTCMonth" : "getMonth";
}
function Dh(e) {
	return e ? "getUTCDate" : "getDate";
}
function Oh(e) {
	return e ? "getUTCHours" : "getHours";
}
function kh(e) {
	return e ? "getUTCMinutes" : "getMinutes";
}
function Ah(e) {
	return e ? "getUTCSeconds" : "getSeconds";
}
function jh(e) {
	return e ? "getUTCMilliseconds" : "getMilliseconds";
}
function Mh(e) {
	return e ? "setUTCFullYear" : "setFullYear";
}
function Nh(e) {
	return e ? "setUTCMonth" : "setMonth";
}
function Ph(e) {
	return e ? "setUTCDate" : "setDate";
}
function Fh(e) {
	return e ? "setUTCHours" : "setHours";
}
function Ih(e) {
	return e ? "setUTCMinutes" : "setMinutes";
}
function Lh(e) {
	return e ? "setUTCSeconds" : "setSeconds";
}
function Rh(e) {
	return e ? "setUTCMilliseconds" : "setMilliseconds";
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/format.js
function zh(e) {
	if (!Oo(e)) return U(e) ? e : "-";
	var t = (e + "").split(".");
	return t[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, "$1,") + (t.length > 1 ? "." + t[1] : "");
}
function Bh(e, t) {
	return e = (e || "").toLowerCase().replace(/-(.)/g, function(e, t) {
		return t.toUpperCase();
	}), t && e && (e = e.charAt(0).toUpperCase() + e.slice(1)), e;
}
var Vh = _e;
function Hh(e, t, n) {
	var r = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss}";
	function i(e) {
		return e && ye(e) ? e : "-";
	}
	function a(e) {
		return Mo(e);
	}
	var o = t === "time", s = e instanceof Date;
	if (o || s) {
		var c = o ? Co(e) : e;
		if (!isNaN(+c)) return xh(c, r, n);
		if (s) return "-";
	}
	if (t === "ordinal") return se(e) ? i(e) : ce(e) && a(e) ? e + "" : "-";
	var l = Do(e);
	return a(l) ? zh(l) : se(e) ? i(e) : typeof e == "boolean" ? e + "" : "-";
}
var Uh = [
	"a",
	"b",
	"c",
	"d",
	"e",
	"f",
	"g"
], Wh = function(e, t) {
	return "{" + e + (t ?? "") + "}";
};
function Gh(e, t, n) {
	V(t) || (t = [t]);
	var r = t.length;
	if (!r) return "";
	for (var i = t[0].$vars || [], a = 0; a < i.length; a++) {
		var o = Uh[a];
		e = e.replace(Wh(o), Wh(o, 0));
	}
	for (var s = 0; s < r; s++) for (var c = 0; c < i.length; c++) {
		var l = t[s][i[c]];
		e = e.replace(Wh(Uh[c], s), n ? ft(l) : l);
	}
	return e;
}
function Kh(e, t) {
	var n = U(e) ? {
		color: e,
		extraCssText: t
	} : e || {}, r = n.color, i = n.type;
	t = n.extraCssText;
	var a = n.renderMode || "html";
	return r ? a === "html" ? i === "subItem" ? "<span style=\"display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:" + ft(r) + ";" + (t || "") + "\"></span>" : "<span style=\"display:inline-block;margin-right:4px;border-radius:10px;width:10px;height:10px;background-color:" + ft(r) + ";" + (t || "") + "\"></span>" : {
		renderMode: a,
		content: "{" + (n.markerId || "markerX") + "|}  ",
		style: i === "subItem" ? {
			width: 4,
			height: 4,
			borderRadius: 2,
			backgroundColor: r
		} : {
			width: 10,
			height: 10,
			borderRadius: 5,
			backgroundColor: r
		}
	} : "";
}
function qh(e, t) {
	return t ||= "transparent", U(e) ? e : W(e) && e.colorStops && (e.colorStops[0] || {}).color || t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/core/CoordinateSystem.js
var Jh = {}, Yh = {}, Xh = function() {
	function e() {
		this._normalMasterList = [], this._nonSeriesBoxMasterList = [];
	}
	return e.prototype.create = function(e, t) {
		this._nonSeriesBoxMasterList = n(Jh, !0), this._normalMasterList = n(Yh, !1);
		function n(n, r) {
			var i = [];
			return I(n, function(n, r) {
				var a = n.create(e, t);
				i = i.concat(a || []);
			}), i;
		}
	}, e.prototype.update = function(e, t) {
		I(this._normalMasterList, function(n) {
			n.update && n.update(e, t);
		});
	}, e.prototype.getCoordinateSystems = function() {
		return this._normalMasterList.concat(this._nonSeriesBoxMasterList);
	}, e.register = function(e, t) {
		if (e === "matrix" || e === "calendar") {
			Jh[e] = t;
			return;
		}
		Yh[e] = t;
	}, e.get = function(e) {
		return Yh[e] || Jh[e];
	}, e;
}();
function Zh(e) {
	return !!Jh[e];
}
var Qh = K();
function $h(e) {
	var t = e.getShallow("coord", !0), n = 1;
	if (t == null) {
		var r = Qh.get(e.type);
		r && r.getCoord2 && (n = 2, t = r.getCoord2(e));
	}
	return {
		coord: t,
		from: n
	};
}
function eg(e, t) {
	var n = e.getShallow("coordinateSystem"), r = e.getShallow("coordinateSystemUsage", !0), i = 0;
	if (n) {
		var a = e.mainType === "series";
		r ??= a ? "data" : "box", r === "data" ? (i = 1, a || (i = 0)) : r === "box" && (i = 2, !a && !Zh(n) && (i = 0));
	}
	return {
		coordSysType: n,
		kind: i
	};
}
function tg(e) {
	var t = e.targetModel, n = e.coordSysType, r = e.coordSysProvider, i = e.isDefaultDataCoordSys;
	e.allowNotFound;
	var a = eg(t, !0), o = a.kind, s = a.coordSysType;
	if (i && o !== 1 && (o = 1, s = n), o === 0 || s !== n) return 0;
	var c = r(n, t);
	return c ? (o === 1 ? t.coordinateSystem = c : t.boxCoordinateSystem = c, o) : 0;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/layout.js
var ng = I, rg = [
	"left",
	"right",
	"top",
	"bottom",
	"width",
	"height"
], ig = [[
	"width",
	"left",
	"right"
], [
	"height",
	"top",
	"bottom"
]];
function ag(e, t, n, r, i) {
	var a = 0, o = 0;
	r ??= Infinity, i ??= Infinity;
	var s = 0;
	t.eachChild(function(c, l) {
		var u = c.getBoundingRect(), d = t.childAt(l + 1), f = d && d.getBoundingRect(), p, m;
		if (e === "horizontal") {
			var h = u.width + (f ? -f.x + u.x : 0);
			p = a + h, p > r || c.newline ? (a = 0, p = h, o += s + n, s = u.height) : s = Math.max(s, u.height);
		} else {
			var g = u.height + (f ? -f.y + u.y : 0);
			m = o + g, m > i || c.newline ? (a += s + n, o = 0, m = g, s = u.width) : s = Math.max(s, u.width);
		}
		c.newline || (c.x = a, c.y = o, c.markRedraw(), e === "horizontal" ? a = p + n : o = m + n);
	});
}
B(ag, "vertical"), B(ag, "horizontal");
function og(e, t) {
	return {
		left: e.getShallow("left", t),
		top: e.getShallow("top", t),
		right: e.getShallow("right", t),
		bottom: e.getShallow("bottom", t),
		width: e.getShallow("width", t),
		height: e.getShallow("height", t)
	};
}
function sg(e, t, n) {
	n = Vh(n || 0);
	var r = t.width, i = t.height, a = lo(e.left, r), o = lo(e.top, i), s = lo(e.right, r), c = lo(e.bottom, i), l = lo(e.width, r), u = lo(e.height, i), d = n[2] + n[0], f = n[1] + n[3], p = e.aspect;
	switch (isNaN(l) && (l = r - s - f - a), isNaN(u) && (u = i - c - d - o), p != null && (isNaN(l) && isNaN(u) && (p > r / i ? l = r * .8 : u = i * .8), isNaN(l) && (l = p * u), isNaN(u) && (u = l / p)), isNaN(a) && (a = r - s - l - f), isNaN(o) && (o = i - c - u - d), e.left || e.right) {
		case "center":
			a = r / 2 - l / 2 - n[3];
			break;
		case "right":
			a = r - l - f;
			break;
	}
	switch (e.top || e.bottom) {
		case "middle":
		case "center":
			o = i / 2 - u / 2 - n[0];
			break;
		case "bottom":
			o = i - u - d;
			break;
	}
	a ||= 0, o ||= 0, isNaN(l) && (l = r - f - a - (s || 0)), isNaN(u) && (u = i - d - o - (c || 0));
	var m = new q((t.x || 0) + a + n[3], (t.y || 0) + o + n[0], l, u);
	return m.margin = n, m;
}
var cg = {
	rect: 1,
	point: 2
};
function lg(e, t, n) {
	var r, i, a, o = e.boxCoordinateSystem, s;
	if (o) {
		var c = $h(e), l = c.coord, u = c.from;
		if (o.dataToLayout) {
			a = cg.rect, s = u;
			var d = o.dataToLayout(l);
			r = d.contentRect || d.rect;
		} else n && n.enableLayoutOnlyByCenter && o.dataToPoint && (a = cg.point, s = u, i = o.dataToPoint(l));
	}
	return a ??= cg.rect, a === cg.rect && (r ||= {
		x: 0,
		y: 0,
		width: t.getWidth(),
		height: t.getHeight()
	}, i = [r.x + r.width / 2, r.y + r.height / 2]), {
		type: a,
		refContainer: r,
		refPoint: i,
		boxCoordFrom: s
	};
}
function ug(e) {
	var t = e.layoutMode || e.constructor.layoutMode;
	return W(t) ? t : t ? { type: t } : null;
}
function dg(e, t, n) {
	var r = n && n.ignoreSize;
	!V(r) && (r = [r, r]);
	var i = o(ig[0], 0), a = o(ig[1], 1);
	c(ig[0], e, i), c(ig[1], e, a);
	function o(n, i) {
		var a = {}, o = 0, c = {}, l = 0, u = 2;
		if (ng(n, function(t) {
			c[t] = e[t];
		}), ng(n, function(e) {
			ke(t, e) && (a[e] = c[e] = t[e]), s(a, e) && o++, s(c, e) && l++;
		}), r[i]) return s(t, n[1]) ? c[n[2]] = null : s(t, n[2]) && (c[n[1]] = null), c;
		if (l === u || !o) return c;
		if (o >= u) return a;
		for (var d = 0; d < n.length; d++) {
			var f = n[d];
			if (!ke(a, f) && ke(e, f)) {
				a[f] = e[f];
				break;
			}
		}
		return a;
	}
	function s(e, t) {
		return e[t] != null && e[t] !== "auto";
	}
	function c(e, t, n) {
		ng(e, function(e) {
			t[e] = n[e];
		});
	}
}
function fg(e) {
	return pg({}, e);
}
function pg(e, t) {
	return t && e && ng(rg, function(n) {
		ke(t, n) && (e[n] = t[n]);
	}), e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/Component.js
var mg = X(), hg = function(e) {
	i(t, e);
	function t(t, n, r) {
		var i = e.call(this, t, n, r) || this;
		return i.uid = Im("ec_cpt_model"), i;
	}
	return t.prototype.init = function(e, t, n) {
		this.mergeDefaultAndTheme(e, n);
	}, t.prototype.mergeDefaultAndTheme = function(e, t) {
		var n = ug(this), r = n ? fg(e) : {};
		j(e, t.getTheme().get(this.mainType)), j(e, this.getDefaultOption()), n && dg(e, r, n);
	}, t.prototype.mergeOption = function(e, t) {
		j(this.option, e, !0);
		var n = ug(this);
		n && dg(this.option, e, n);
	}, t.prototype.optionUpdated = function(e, t) {}, t.prototype.getDefaultOption = function() {
		var e = this.constructor;
		if (!Vs(e)) return e.defaultOption;
		var t = mg(this);
		if (!t.defaultOption) {
			for (var n = [], r = e; r;) {
				var i = r.prototype.defaultOption;
				i && n.push(i), r = r.superClass;
			}
			for (var a = {}, o = n.length - 1; o >= 0; o--) a = j(a, n[o], !0);
			t.defaultOption = a;
		}
		return t.defaultOption;
	}, t.prototype.getReferringComponents = function(e, t) {
		var n = e + "Index", r = e + "Id";
		return ps(this.ecModel, e, {
			index: this.get(n, !0),
			id: this.get(r, !0)
		}, t);
	}, t.prototype.getBoxLayoutParams = function() {
		return og(this, !1);
	}, t.prototype.getZLevelKey = function() {
		return "";
	}, t.prototype.setZLevel = function(e) {
		this.option.zlevel = e;
	}, t.protoInitialize = function() {
		var e = t.prototype;
		e.type = "component", e.id = "", e.name = "", e.mainType = "", e.subType = "", e.componentIndex = 0;
	}(), t;
}(Pm);
Ws(hg, Pm), Ys(hg), Lm(hg), Rm(hg, gg);
function gg(e) {
	var t = [];
	return I(hg.getClassesByMainType(e), function(e) {
		t = t.concat(e.dependencies || e.prototype.dependencies || []);
	}), t = L(t, function(e) {
		return zs(e).main;
	}), e !== "dataset" && P(t, "dataset") <= 0 && t.unshift("dataset"), t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/visual/tokens.js
var Q = {
	color: {},
	darkColor: {},
	size: {}
}, _g = Q.color = {
	theme: [
		"#5070dd",
		"#b6d634",
		"#505372",
		"#ff994d",
		"#0ca8df",
		"#ffd10a",
		"#fb628b",
		"#785db0",
		"#3fbe95"
	],
	neutral00: "#fff",
	neutral05: "#f4f7fd",
	neutral10: "#e8ebf0",
	neutral15: "#dbdee4",
	neutral20: "#cfd2d7",
	neutral25: "#c3c5cb",
	neutral30: "#b7b9be",
	neutral35: "#aaacb2",
	neutral40: "#9ea0a5",
	neutral45: "#929399",
	neutral50: "#86878c",
	neutral55: "#797b7f",
	neutral60: "#6d6e73",
	neutral65: "#616266",
	neutral70: "#54555a",
	neutral75: "#48494d",
	neutral80: "#3c3c41",
	neutral85: "#303034",
	neutral90: "#232328",
	neutral95: "#17171b",
	neutral99: "#000",
	accent05: "#eff1f9",
	accent10: "#e0e4f2",
	accent15: "#d0d6ec",
	accent20: "#c0c9e6",
	accent25: "#b1bbdf",
	accent30: "#a1aed9",
	accent35: "#91a0d3",
	accent40: "#8292cc",
	accent45: "#7285c6",
	accent50: "#6578ba",
	accent55: "#5c6da9",
	accent60: "#536298",
	accent65: "#4a5787",
	accent70: "#404c76",
	accent75: "#374165",
	accent80: "#2e3654",
	accent85: "#252b43",
	accent90: "#1b2032",
	accent95: "#121521",
	transparent: "rgba(0,0,0,0)",
	highlight: "rgba(255,231,130,0.8)"
};
for (var vg in M(_g, {
	primary: _g.neutral80,
	secondary: _g.neutral70,
	tertiary: _g.neutral60,
	quaternary: _g.neutral50,
	disabled: _g.neutral20,
	border: _g.neutral30,
	borderTint: _g.neutral20,
	borderShade: _g.neutral40,
	background: _g.neutral05,
	backgroundTint: "rgba(234,237,245,0.5)",
	backgroundTransparent: "rgba(255,255,255,0)",
	backgroundShade: _g.neutral10,
	shadow: "rgba(0,0,0,0.2)",
	shadowTint: "rgba(129,130,136,0.2)",
	axisLine: _g.neutral70,
	axisLineTint: _g.neutral40,
	axisTick: _g.neutral70,
	axisTickMinor: _g.neutral60,
	axisLabel: _g.neutral70,
	axisSplitLine: _g.neutral15,
	axisMinorSplitLine: _g.neutral05
}), _g) if (_g.hasOwnProperty(vg)) {
	var yg = _g[vg];
	vg === "theme" ? Q.darkColor.theme = _g.theme.slice() : vg === "highlight" ? Q.darkColor.highlight = "rgba(255,231,130,0.4)" : vg.indexOf("accent") === 0 ? Q.darkColor[vg] = Or(yg, null, function(e) {
		return e * .5;
	}, function(e) {
		return Math.min(1, 1.3 - e);
	}) : Q.darkColor[vg] = Or(yg, null, function(e) {
		return e * .9;
	}, function(e) {
		return 1 - e ** 1.5;
	});
}
Q.size = {
	xxs: 2,
	xs: 5,
	s: 10,
	m: 15,
	l: 20,
	xl: 30,
	xxl: 40,
	xxxl: 50
};
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/globalDefault.js
var bg = "";
typeof navigator < "u" && (bg = navigator.platform || "");
var xg = "rgba(0, 0, 0, 0.2)", Sg = Q.color.theme[0], Cg = Or(Sg, null, null, .9), wg = {
	darkMode: "auto",
	colorBy: "series",
	color: Q.color.theme,
	gradientColor: [Cg, Sg],
	aria: { decal: { decals: [
		{
			color: xg,
			dashArrayX: [1, 0],
			dashArrayY: [2, 5],
			symbolSize: 1,
			rotation: Math.PI / 6
		},
		{
			color: xg,
			symbol: "circle",
			dashArrayX: [[8, 8], [
				0,
				8,
				8,
				0
			]],
			dashArrayY: [6, 0],
			symbolSize: .8
		},
		{
			color: xg,
			dashArrayX: [1, 0],
			dashArrayY: [4, 3],
			rotation: -Math.PI / 4
		},
		{
			color: xg,
			dashArrayX: [[6, 6], [
				0,
				6,
				6,
				0
			]],
			dashArrayY: [6, 0]
		},
		{
			color: xg,
			dashArrayX: [[1, 0], [1, 6]],
			dashArrayY: [
				1,
				0,
				6,
				0
			],
			rotation: Math.PI / 4
		},
		{
			color: xg,
			symbol: "triangle",
			dashArrayX: [[9, 9], [
				0,
				9,
				9,
				0
			]],
			dashArrayY: [7, 2],
			symbolSize: .75
		}
	] } },
	textStyle: {
		fontFamily: bg.match(/^Win/) ? "Microsoft YaHei" : "sans-serif",
		fontSize: 12,
		fontStyle: "normal",
		fontWeight: "normal"
	},
	blendMode: null,
	stateAnimation: {
		duration: 300,
		easing: "cubicOut"
	},
	animation: "auto",
	animationDuration: 1e3,
	animationDurationUpdate: 500,
	animationEasing: "cubicInOut",
	animationEasingUpdate: "cubicInOut",
	animationThreshold: 2e3,
	progressiveThreshold: 3e3,
	progressive: 400,
	hoverLayerThreshold: 3e3,
	useUTC: !1
}, Tg = {
	Must: 1,
	Might: 2,
	Not: 3
}, Eg = X();
function Dg(e) {
	Eg(e).datasetMap = K();
}
function Og(e, t, n) {
	var r = {}, i = kg(t);
	if (!i || !e) return r;
	var a = [], o = [], s = t.ecModel, c = Eg(s).datasetMap, l = i.uid + "_" + n.seriesLayoutBy, u, d;
	e = e.slice(), I(e, function(t, n) {
		var i = W(t) ? t : e[n] = { name: t };
		i.type === "ordinal" && u == null && (u = n, d = m(i)), r[i.name] = [];
	});
	var f = c.get(l) || c.set(l, {
		categoryWayDim: d,
		valueWayDim: 0
	});
	I(e, function(e, t) {
		var n = e.name, i = m(e);
		if (u == null) {
			var s = f.valueWayDim;
			p(r[n], s, i), p(o, s, i), f.valueWayDim += i;
		} else if (u === t) p(r[n], 0, i), p(a, 0, i);
		else {
			var s = f.categoryWayDim;
			p(r[n], s, i), p(o, s, i), f.categoryWayDim += i;
		}
	});
	function p(e, t, n) {
		for (var r = 0; r < n; r++) e.push(t + r);
	}
	function m(e) {
		var t = e.dimsDef;
		return t ? t.length : 1;
	}
	return a.length && (r.itemName = a), o.length && (r.seriesName = o), r;
}
function kg(e) {
	if (!e.get("data", !0)) return ps(e.ecModel, "dataset", {
		index: e.get("datasetIndex", !0),
		id: e.get("datasetId", !0)
	}, ds).models[0];
}
function Ag(e) {
	return !e.get("transform", !0) && !e.get("fromTransformResult", !0) ? [] : ps(e.ecModel, "dataset", {
		index: e.get("fromDatasetIndex", !0),
		id: e.get("fromDatasetId", !0)
	}, ds).models;
}
function jg(e, t) {
	return Mg(e.data, e.sourceFormat, e.seriesLayoutBy, e.dimensionsDefine, e.startIndex, t);
}
function Mg(e, t, n, r, i, a) {
	var o, s = 5;
	if (ue(e)) return Tg.Not;
	var c, l;
	if (r) {
		var u = r[a];
		W(u) ? (c = u.name, l = u.type) : U(u) && (c = u);
	}
	if (l != null) return l === "ordinal" ? Tg.Must : Tg.Not;
	if (t === "arrayRows") {
		var d = e;
		if (n === "row") {
			for (var f = d[a], p = 0; p < (f || []).length && p < s; p++) if ((o = b(f[i + p])) != null) return o;
		} else for (var p = 0; p < d.length && p < s; p++) {
			var m = d[i + p];
			if (m && (o = b(m[a])) != null) return o;
		}
	} else if (t === "objectRows") {
		var h = e;
		if (!c) return Tg.Not;
		for (var p = 0; p < h.length && p < s; p++) {
			var g = h[p];
			if (g && (o = b(g[c])) != null) return o;
		}
	} else if (t === "keyedColumns") {
		var _ = e;
		if (!c) return Tg.Not;
		var f = _[c];
		if (!f || ue(f)) return Tg.Not;
		for (var p = 0; p < f.length && p < s; p++) if ((o = b(f[p])) != null) return o;
	} else if (t === "original") for (var v = e, p = 0; p < v.length && p < s; p++) {
		var g = v[p], y = Go(g);
		if (!V(y)) return Tg.Not;
		if ((o = b(y[a])) != null) return o;
	}
	function b(e) {
		var t = U(e);
		if (e != null && isFinite(Number(e)) && e !== "") return t ? Tg.Might : Tg.Not;
		if (t && e !== "-") return Tg.Must;
	}
	return Tg.Not;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/internalComponentCreator.js
var Ng = K();
function Pg(e, t, n) {
	var r = Ng.get(t);
	if (!r) return n;
	var i = r(e);
	return i ? n.concat(i) : n;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/mixin/palette.js
var Fg = X(), Ig = X(), Lg = function() {
	function e() {}
	return e.prototype.getColorFromPalette = function(e, t, n) {
		var r = Ho(this.get("color", !0)), i = this.get("colorLayer", !0);
		return Bg(this, Fg, r, i, e, t, n);
	}, e.prototype.clearColorPalette = function() {
		Vg(this, Fg);
	}, e;
}();
function Rg(e, t, n, r) {
	return Bg(e, Ig, Ho(e.get([
		"aria",
		"decal",
		"decals"
	])), null, t, n, r);
}
function zg(e, t) {
	for (var n = e.length, r = 0; r < n; r++) if (e[r].length > t) return e[r];
	return e[n - 1];
}
function Bg(e, t, n, r, i, a, o) {
	a ||= e;
	var s = t(a), c = s.paletteIdx || 0, l = s.paletteNameMap = s.paletteNameMap || {};
	if (l.hasOwnProperty(i)) return l[i];
	var u = o == null || !r ? n : zg(r, o);
	if (u ||= n, !(!u || !u.length)) {
		var d = u[c];
		return i && (l[i] = d), s.paletteIdx = (c + 1) % u.length, d;
	}
}
function Vg(e, t) {
	t(e).paletteIdx = 0, t(e).paletteNameMap = {};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/Global.js
var Hg, Ug, Wg, Gg = "\0_ec_inner", Kg = 1, qg = function(e) {
	i(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.init = function(e, t, n, r, i, a) {
		r ||= {}, this.option = null, this._theme = new Pm(r), this._locale = new Pm(i), this._optionManager = a;
	}, t.prototype.setOption = function(e, t, n) {
		var r = Qg(t);
		this._optionManager.setOption(e, n, r), this._resetOption(null, r);
	}, t.prototype.resetOption = function(e, t) {
		return this._resetOption(e, Qg(t));
	}, t.prototype._resetOption = function(e, t) {
		var n = !1, r = this._optionManager;
		if (!e || e === "recreate") {
			var i = r.mountOption(e === "recreate");
			!this.option || e === "recreate" ? Wg(this, i) : (this.restoreData(), this._mergeOption(i, t)), n = !0;
		}
		if ((e === "timeline" || e === "media") && this.restoreData(), !e || e === "recreate" || e === "timeline") {
			var a = r.getTimelineOption(this);
			a && (n = !0, this._mergeOption(a, t));
		}
		if (!e || e === "recreate" || e === "media") {
			var o = r.getMediaOption(this);
			o.length && I(o, function(e) {
				n = !0, this._mergeOption(e, t);
			}, this);
		}
		return n;
	}, t.prototype.mergeOption = function(e) {
		this._mergeOption(e, null);
	}, t.prototype._mergeOption = function(e, t) {
		var n = this.option, r = this._componentsMap, i = this._componentsCount, a = [], o = K(), s = t && t.replaceMergeMainTypeMap;
		Dg(this), I(e, function(e, t) {
			e != null && (hg.hasClass(t) ? t && (a.push(t), o.set(t, !0)) : n[t] = n[t] == null ? A(e) : j(n[t], e, !0));
		}), s && s.each(function(e, t) {
			hg.hasClass(t) && !o.get(t) && (a.push(t), o.set(t, !0));
		}), hg.topologicalTravel(a, hg.getAllClassMainTypes(), c, this);
		function c(t) {
			var a = Pg(this, t, Ho(e[t])), o = r.get(t), c = qo(o, a, o ? s && s.get(t) ? "replaceMerge" : "normalMerge" : "replaceAll");
			as(c, t, hg), n[t] = null, r.set(t, null), i.set(t, 0);
			var l = [], u = [], d = 0, f;
			I(c, function(e, n) {
				var r = e.existing, i = e.newOption;
				if (!i) r && (r.mergeOption({}, this), r.optionUpdated({}, !1));
				else {
					var a = t === "series", o = hg.getClass(t, e.keyInfo.subType, !a);
					if (!o) return;
					if (t === "tooltip") {
						if (f) return;
						f = !0;
					}
					if (r && r.constructor === o) r.name = e.keyInfo.name, r.mergeOption(i, this), r.optionUpdated(i, !1);
					else {
						var s = M({ componentIndex: n }, e.keyInfo);
						r = new o(i, this, this, s), M(r, s), e.brandNew && (r.__requireNewView = !0), r.init(i, this, this), r.optionUpdated(null, !0);
					}
				}
				r ? (l.push(r.option), u.push(r), d++) : (l.push(void 0), u.push(void 0));
			}, this), n[t] = l, r.set(t, u), i.set(t, d), t === "series" && Hg(this);
		}
		this._seriesIndices || Hg(this);
	}, t.prototype.getOption = function() {
		var e = A(this.option);
		return I(e, function(t, n) {
			if (hg.hasClass(n)) {
				for (var r = Ho(t), i = r.length, a = !1, o = i - 1; o >= 0; o--) r[o] && !is(r[o]) ? a = !0 : (r[o] = null, !a && i--);
				r.length = i, e[n] = r;
			}
		}), delete e[Gg], e;
	}, t.prototype.setTheme = function(e) {
		this._theme = new Pm(e), this._resetOption("recreate", null);
	}, t.prototype.getTheme = function() {
		return this._theme;
	}, t.prototype.getLocaleModel = function() {
		return this._locale;
	}, t.prototype.setUpdatePayload = function(e) {
		this._payload = e;
	}, t.prototype.getUpdatePayload = function() {
		return this._payload;
	}, t.prototype.getComponent = function(e, t) {
		var n = this._componentsMap.get(e);
		if (n) {
			var r = n[t || 0];
			if (r) return r;
			if (t == null) {
				for (var i = 0; i < n.length; i++) if (n[i]) return n[i];
			}
		}
	}, t.prototype.queryComponents = function(e) {
		var t = e.mainType;
		if (!t) return [];
		var n = e.index, r = e.id, i = e.name, a = this._componentsMap.get(t);
		if (!a || !a.length) return [];
		var o;
		return n == null ? o = r == null ? i == null ? ie(a, function(e) {
			return !!e;
		}) : Xg("name", i, a) : Xg("id", r, a) : (o = [], I(Ho(n), function(e) {
			a[e] && o.push(a[e]);
		})), Zg(o, e);
	}, t.prototype.findComponents = function(e) {
		var t = e.query, n = e.mainType, r = i(t);
		return a(Zg(r ? this.queryComponents(r) : ie(this._componentsMap.get(n), function(e) {
			return !!e;
		}), e));
		function i(e) {
			var t = n + "Index", r = n + "Id", i = n + "Name";
			return e && (e[t] != null || e[r] != null || e[i] != null) ? {
				mainType: n,
				index: e[t],
				id: e[r],
				name: e[i]
			} : null;
		}
		function a(t) {
			return e.filter ? ie(t, e.filter) : t;
		}
	}, t.prototype.eachComponent = function(e, t, n) {
		var r = this._componentsMap;
		if (H(e)) {
			var i = t, a = e;
			r.each(function(e, t) {
				for (var n = 0; e && n < e.length; n++) {
					var r = e[n];
					r && a.call(i, t, r, r.componentIndex);
				}
			});
		} else for (var o = U(e) ? r.get(e) : W(e) ? this.findComponents(e) : null, s = 0; o && s < o.length; s++) {
			var c = o[s];
			c && t.call(n, c, c.componentIndex);
		}
	}, t.prototype.getSeriesByName = function(e) {
		var t = ns(e, null);
		return ie(this._componentsMap.get("series"), function(e) {
			return !!e && t != null && e.name === t;
		});
	}, t.prototype.getSeriesByIndex = function(e) {
		return this._componentsMap.get("series")[e];
	}, t.prototype.getSeriesByType = function(e) {
		return ie(this._componentsMap.get("series"), function(t) {
			return !!t && t.subType === e;
		});
	}, t.prototype.getSeries = function() {
		return ie(this._componentsMap.get("series"), function(e) {
			return !!e;
		});
	}, t.prototype.getSeriesCount = function() {
		return this._componentsCount.get("series");
	}, t.prototype.eachSeries = function(e, t) {
		Ug(this), I(this._seriesIndices, function(n) {
			var r = this._componentsMap.get("series")[n];
			e.call(t, r, n);
		}, this);
	}, t.prototype.eachRawSeries = function(e, t) {
		I(this._componentsMap.get("series"), function(n) {
			n && e.call(t, n, n.componentIndex);
		});
	}, t.prototype.eachSeriesByType = function(e, t, n) {
		Ug(this), I(this._seriesIndices, function(r) {
			var i = this._componentsMap.get("series")[r];
			i.subType === e && t.call(n, i, r);
		}, this);
	}, t.prototype.eachRawSeriesByType = function(e, t, n) {
		return I(this.getSeriesByType(e), t, n);
	}, t.prototype.isSeriesFiltered = function(e) {
		return Ug(this), this._seriesIndicesMap.get(e.componentIndex) == null;
	}, t.prototype.getCurrentSeriesIndices = function() {
		return (this._seriesIndices || []).slice();
	}, t.prototype.filterSeries = function(e, t) {
		Ug(this);
		var n = [];
		I(this._seriesIndices, function(r) {
			var i = this._componentsMap.get("series")[r];
			e.call(t, i, r) && n.push(r);
		}, this), this._seriesIndices = n, this._seriesIndicesMap = K(n);
	}, t.prototype.restoreData = function(e) {
		Hg(this);
		var t = this._componentsMap, n = [];
		t.each(function(e, t) {
			hg.hasClass(t) && n.push(t);
		}), hg.topologicalTravel(n, hg.getAllClassMainTypes(), function(n) {
			I(t.get(n), function(t) {
				t && (n !== "series" || !Jg(t, e)) && t.restoreData();
			});
		});
	}, t.internalField = function() {
		Hg = function(e) {
			var t = e._seriesIndices = [];
			I(e._componentsMap.get("series"), function(e) {
				e && t.push(e.componentIndex);
			}), e._seriesIndicesMap = K(t);
		}, Ug = function(e) {}, Wg = function(e, t) {
			e.option = {}, e.option[Gg] = Kg, e._componentsMap = K({ series: [] }), e._componentsCount = K();
			var n = t.aria;
			W(n) && n.enabled == null && (n.enabled = !0), Yg(t, e._theme.option), j(t, wg, !1), e._mergeOption(t, null);
		};
	}(), t;
}(Pm);
function Jg(e, t) {
	if (t) {
		var n = t.seriesIndex, r = t.seriesId, i = t.seriesName;
		return n != null && e.componentIndex !== n || r != null && e.id !== r || i != null && e.name !== i;
	}
}
function Yg(e, t) {
	var n = e.color && !e.colorLayer;
	I(t, function(t, r) {
		r === "colorLayer" && n || r === "color" && e.color || hg.hasClass(r) || (typeof t == "object" ? e[r] = e[r] ? j(e[r], t, !1) : A(t) : e[r] ?? (e[r] = t));
	});
}
function Xg(e, t, n) {
	if (V(t)) {
		var r = K();
		return I(t, function(e) {
			e != null && ns(e, null) != null && r.set(e, !0);
		}), ie(n, function(t) {
			return t && r.get(t[e]);
		});
	} else {
		var i = ns(t, null);
		return ie(n, function(t) {
			return t && i != null && t[e] === i;
		});
	}
}
function Zg(e, t) {
	return t.hasOwnProperty("subType") ? ie(e, function(e) {
		return e && e.subType === t.subType;
	}) : e;
}
function Qg(e) {
	var t = K();
	return e && I(Ho(e.replaceMerge), function(e) {
		t.set(e, !0);
	}), { replaceMergeMainTypeMap: t };
}
F(qg, Lg);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/OptionManager.js
var $g = /^(min|max)?(.+)$/, e_ = function() {
	function e(e) {
		this._timelineOptions = [], this._mediaList = [], this._currentMediaIndices = [], this._api = e;
	}
	return e.prototype.setOption = function(e, t, n) {
		e && (I(Ho(e.series), function(e) {
			e && e.data && ue(e.data) && xe(e.data);
		}), I(Ho(e.dataset), function(e) {
			e && e.source && ue(e.source) && xe(e.source);
		})), e = A(e);
		var r = this._optionBackup, i = t_(e, t, !r);
		this._newBaseOption = i.baseOption, r ? (i.timelineOptions.length && (r.timelineOptions = i.timelineOptions), i.mediaList.length && (r.mediaList = i.mediaList), i.mediaDefault && (r.mediaDefault = i.mediaDefault)) : this._optionBackup = i;
	}, e.prototype.mountOption = function(e) {
		var t = this._optionBackup;
		return this._timelineOptions = t.timelineOptions, this._mediaList = t.mediaList, this._mediaDefault = t.mediaDefault, this._currentMediaIndices = [], A(e ? t.baseOption : this._newBaseOption);
	}, e.prototype.getTimelineOption = function(e) {
		var t, n = this._timelineOptions;
		if (n.length) {
			var r = e.getComponent("timeline");
			r && (t = A(n[r.getCurrentIndex()]));
		}
		return t;
	}, e.prototype.getMediaOption = function(e) {
		var t = this._api.getWidth(), n = this._api.getHeight(), r = this._mediaList, i = this._mediaDefault, a = [], o = [];
		if (!r.length && !i) return o;
		for (var s = 0, c = r.length; s < c; s++) n_(r[s].query, t, n) && a.push(s);
		return !a.length && i && (a = [-1]), a.length && !i_(a, this._currentMediaIndices) && (o = L(a, function(e) {
			return A(e === -1 ? i.option : r[e].option);
		})), this._currentMediaIndices = a, o;
	}, e;
}();
function t_(e, t, n) {
	var r = [], i, a, o = e.baseOption, s = e.timeline, c = e.options, l = e.media, u = !!e.media, d = !!(c || s || o && o.timeline);
	o ? (a = o, a.timeline ||= s) : ((d || u) && (e.options = e.media = null), a = e), u && V(l) && I(l, function(e) {
		e && e.option && (e.query ? r.push(e) : i ||= e);
	}), f(a), I(c, function(e) {
		return f(e);
	}), I(r, function(e) {
		return f(e.option);
	});
	function f(e) {
		I(t, function(t) {
			t(e, n);
		});
	}
	return {
		baseOption: a,
		timelineOptions: c || [],
		mediaDefault: i,
		mediaList: r
	};
}
function n_(e, t, n) {
	var r = {
		width: t,
		height: n,
		aspectratio: t / n
	}, i = !0;
	return I(e, function(e, t) {
		var n = t.match($g);
		if (!(!n || !n[1] || !n[2])) {
			var a = n[1];
			r_(r[n[2].toLowerCase()], e, a) || (i = !1);
		}
	}), i;
}
function r_(e, t, n) {
	return n === "min" ? e >= t : n === "max" ? e <= t : e === t;
}
function i_(e, t) {
	return e.join(",") === t.join(",");
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/preprocessor/helper/compatStyle.js
var a_ = I, o_ = W, s_ = [
	"areaStyle",
	"lineStyle",
	"nodeStyle",
	"linkStyle",
	"chordStyle",
	"label",
	"labelLine"
];
function c_(e) {
	var t = e && e.itemStyle;
	if (t) for (var n = 0, r = s_.length; n < r; n++) {
		var i = s_[n], a = t.normal, o = t.emphasis;
		a && a[i] && (e[i] = e[i] || {}, e[i].normal ? j(e[i].normal, a[i]) : e[i].normal = a[i], a[i] = null), o && o[i] && (e[i] = e[i] || {}, e[i].emphasis ? j(e[i].emphasis, o[i]) : e[i].emphasis = o[i], o[i] = null);
	}
}
function l_(e, t, n) {
	if (e && e[t] && (e[t].normal || e[t].emphasis)) {
		var r = e[t].normal, i = e[t].emphasis;
		r && (n ? (e[t].normal = e[t].emphasis = null, N(e[t], r)) : e[t] = r), i && (e.emphasis = e.emphasis || {}, e.emphasis[t] = i, i.focus && (e.emphasis.focus = i.focus), i.blurScope && (e.emphasis.blurScope = i.blurScope));
	}
}
function u_(e) {
	l_(e, "itemStyle"), l_(e, "lineStyle"), l_(e, "areaStyle"), l_(e, "label"), l_(e, "labelLine"), l_(e, "upperLabel"), l_(e, "edgeLabel");
}
function d_(e, t) {
	var n = o_(e) && e[t], r = o_(n) && n.textStyle;
	if (r) for (var i = 0, a = Wo.length; i < a; i++) {
		var o = Wo[i];
		r.hasOwnProperty(o) && (n[o] = r[o]);
	}
}
function f_(e) {
	e && (u_(e), d_(e, "label"), e.emphasis && d_(e.emphasis, "label"));
}
function p_(e) {
	if (o_(e)) {
		c_(e), u_(e), d_(e, "label"), d_(e, "upperLabel"), d_(e, "edgeLabel"), e.emphasis && (d_(e.emphasis, "label"), d_(e.emphasis, "upperLabel"), d_(e.emphasis, "edgeLabel"));
		var t = e.markPoint;
		t && (c_(t), f_(t));
		var n = e.markLine;
		n && (c_(n), f_(n));
		var r = e.markArea;
		r && f_(r);
		var i = e.data;
		if (e.type === "graph") {
			i ||= e.nodes;
			var a = e.links || e.edges;
			if (a && !ue(a)) for (var o = 0; o < a.length; o++) f_(a[o]);
			I(e.categories, function(e) {
				u_(e);
			});
		}
		if (i && !ue(i)) for (var o = 0; o < i.length; o++) f_(i[o]);
		if (t = e.markPoint, t && t.data) for (var s = t.data, o = 0; o < s.length; o++) f_(s[o]);
		if (n = e.markLine, n && n.data) for (var c = n.data, o = 0; o < c.length; o++) V(c[o]) ? (f_(c[o][0]), f_(c[o][1])) : f_(c[o]);
		e.type === "gauge" ? (d_(e, "axisLabel"), d_(e, "title"), d_(e, "detail")) : e.type === "treemap" ? (l_(e.breadcrumb, "itemStyle"), I(e.levels, function(e) {
			u_(e);
		})) : e.type === "tree" && u_(e.leaves);
	}
}
function m_(e) {
	return V(e) ? e : e ? [e] : [];
}
function h_(e) {
	return (V(e) ? e[0] : e) || {};
}
function g_(e, t) {
	a_(m_(e.series), function(e) {
		o_(e) && p_(e);
	});
	var n = [
		"xAxis",
		"yAxis",
		"radiusAxis",
		"angleAxis",
		"singleAxis",
		"parallelAxis",
		"radar"
	];
	t && n.push("valueAxis", "categoryAxis", "logAxis", "timeAxis"), a_(n, function(t) {
		a_(m_(e[t]), function(e) {
			e && (d_(e, "axisLabel"), d_(e.axisPointer, "label"));
		});
	}), a_(m_(e.parallel), function(e) {
		var t = e && e.parallelAxisDefault;
		d_(t, "axisLabel"), d_(t && t.axisPointer, "label");
	}), a_(m_(e.calendar), function(e) {
		l_(e, "itemStyle"), d_(e, "dayLabel"), d_(e, "monthLabel"), d_(e, "yearLabel");
	}), a_(m_(e.radar), function(e) {
		d_(e, "name"), e.name && e.axisName == null && (e.axisName = e.name, delete e.name), e.nameGap != null && e.axisNameGap == null && (e.axisNameGap = e.nameGap, delete e.nameGap);
	}), a_(m_(e.geo), function(e) {
		o_(e) && (f_(e), a_(m_(e.regions), function(e) {
			f_(e);
		}));
	}), a_(m_(e.timeline), function(e) {
		f_(e), l_(e, "label"), l_(e, "itemStyle"), l_(e, "controlStyle", !0);
		var t = e.data;
		V(t) && I(t, function(e) {
			W(e) && (l_(e, "label"), l_(e, "itemStyle"));
		});
	}), a_(m_(e.toolbox), function(e) {
		l_(e, "iconStyle"), a_(e.feature, function(e) {
			l_(e, "iconStyle");
		});
	}), d_(h_(e.axisPointer), "label"), d_(h_(e.tooltip).axisPointer, "label");
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/preprocessor/backwardCompat.js
function __(e, t) {
	for (var n = t.split(","), r = e, i = 0; i < n.length && (r &&= r[n[i]], r != null); i++);
	return r;
}
function v_(e, t, n, r) {
	for (var i = t.split(","), a = e, o, s = 0; s < i.length - 1; s++) o = i[s], a[o] ?? (a[o] = {}), a = a[o];
	(r || a[i[s]] == null) && (a[i[s]] = n);
}
function y_(e) {
	e && I(b_, function(t) {
		t[0] in e && !(t[1] in e) && (e[t[1]] = e[t[0]]);
	});
}
var b_ = [
	["x", "left"],
	["y", "top"],
	["x2", "right"],
	["y2", "bottom"]
], x_ = [
	"grid",
	"geo",
	"parallel",
	"legend",
	"toolbox",
	"title",
	"visualMap",
	"dataZoom",
	"timeline"
], S_ = [
	["borderRadius", "barBorderRadius"],
	["borderColor", "barBorderColor"],
	["borderWidth", "barBorderWidth"]
];
function C_(e) {
	var t = e && e.itemStyle;
	if (t) for (var n = 0; n < S_.length; n++) {
		var r = S_[n][1], i = S_[n][0];
		t[r] != null && (t[i] = t[r]);
	}
}
function w_(e) {
	e && e.alignTo === "edge" && e.margin != null && e.edgeDistance == null && (e.edgeDistance = e.margin);
}
function T_(e) {
	e && e.downplay && !e.blur && (e.blur = e.downplay);
}
function E_(e) {
	e && e.focusNodeAdjacency != null && (e.emphasis = e.emphasis || {}, e.emphasis.focus ?? (e.emphasis.focus = "adjacency"));
}
function D_(e, t) {
	if (e) for (var n = 0; n < e.length; n++) t(e[n]), e[n] && D_(e[n].children, t);
}
function O_(e, t) {
	g_(e, t), e.series = Ho(e.series), I(e.series, function(e) {
		if (W(e)) {
			var t = e.type;
			if (t === "line") e.clipOverflow != null && (e.clip = e.clipOverflow);
			else if (t === "pie" || t === "gauge") {
				e.clockWise != null && (e.clockwise = e.clockWise), w_(e.label);
				var n = e.data;
				if (n && !ue(n)) for (var r = 0; r < n.length; r++) w_(n[r]);
				e.hoverOffset != null && (e.emphasis = e.emphasis || {}, (e.emphasis.scaleSize = null) && (e.emphasis.scaleSize = e.hoverOffset));
			} else if (t === "gauge") {
				var i = __(e, "pointer.color");
				i != null && v_(e, "itemStyle.color", i);
			} else if (t === "bar") {
				C_(e), C_(e.backgroundStyle), C_(e.emphasis);
				var n = e.data;
				if (n && !ue(n)) for (var r = 0; r < n.length; r++) typeof n[r] == "object" && (C_(n[r]), C_(n[r] && n[r].emphasis));
			} else if (t === "sunburst") {
				var a = e.highlightPolicy;
				a && (e.emphasis = e.emphasis || {}, e.emphasis.focus || (e.emphasis.focus = a)), T_(e), D_(e.data, T_);
			} else t === "graph" || t === "sankey" ? E_(e) : t === "map" && (e.mapType && !e.map && (e.map = e.mapType), e.mapLocation && N(e, e.mapLocation));
			e.hoverAnimation != null && (e.emphasis = e.emphasis || {}, e.emphasis && e.emphasis.scale == null && (e.emphasis.scale = e.hoverAnimation)), y_(e);
		}
	}), e.dataRange && (e.visualMap = e.dataRange), I(x_, function(t) {
		var n = e[t];
		n && (V(n) || (n = [n]), I(n, function(e) {
			y_(e);
		}));
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/processor/dataStack.js
var k_ = Fs(A_);
function A_(e) {
	var t = K();
	e.eachSeries(function(e) {
		var n = e.get("stack");
		if (n) {
			var r = t.get(n) || t.set(n, []), i = e.getData(), a = {
				stackResultDimension: i.getCalculationInfo("stackResultDimension"),
				stackedOverDimension: i.getCalculationInfo("stackedOverDimension"),
				stackedDimension: i.getCalculationInfo("stackedDimension"),
				stackedByDimension: i.getCalculationInfo("stackedByDimension"),
				isStackedByIndex: i.getCalculationInfo("isStackedByIndex"),
				data: i,
				seriesModel: e
			};
			if (!a.stackedDimension || !(a.isStackedByIndex || a.stackedByDimension)) return;
			r.push(a);
		}
	}), t.each(function(e) {
		e.length !== 0 && ((e[0].seriesModel.get("stackOrder") || "seriesAsc") === "seriesDesc" && e.reverse(), I(e, function(t, n) {
			t.data.setCalculationInfo("stackedOnSeries", n > 0 ? e[n - 1].seriesModel : null);
		}), j_(e));
	});
}
function j_(e) {
	I(e, function(t, n) {
		var r = [], i = [NaN, NaN], a = [t.stackResultDimension, t.stackedOverDimension], o = t.data, s = t.isStackedByIndex, c = t.seriesModel.get("stackStrategy") || "samesign";
		o.modify(a, function(a, l, u) {
			var d = o.get(t.stackedDimension, u);
			if (isNaN(d)) return i;
			var f, p;
			s ? p = o.getRawIndex(u) : f = o.get(t.stackedByDimension, u);
			for (var m = NaN, h = n - 1; h >= 0; h--) {
				var g = e[h];
				if (s || (p = g.data.rawIndexOf(g.stackedByDimension, f)), p >= 0) {
					var _ = g.data.getByRawIndex(g.stackResultDimension, p);
					if (c === "all" || c === "positive" && _ > 0 || c === "negative" && _ < 0 || c === "samesign" && d >= 0 && _ > 0 || c === "samesign" && d <= 0 && _ < 0) {
						d = vo(d, _), m = _;
						break;
					}
				}
			}
			return r[0] = d, r[1] = m, r;
		});
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/Source.js
var M_ = function() {
	function e(e) {
		this.data = e.data || (e.sourceFormat === "keyedColumns" ? {} : []), this.sourceFormat = e.sourceFormat || "unknown", this.seriesLayoutBy = e.seriesLayoutBy || "column", this.startIndex = e.startIndex || 0, this.dimensionsDetectedCount = e.dimensionsDetectedCount, this.metaRawOption = e.metaRawOption;
		var t = this.dimensionsDefine = e.dimensionsDefine;
		if (t) for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r.type == null && jg(this, n) === Tg.Must && (r.type = "ordinal");
		}
	}
	return e;
}();
function N_(e) {
	return e instanceof M_;
}
function P_(e, t, n) {
	n ||= L_(e);
	var r = t.seriesLayoutBy, i = R_(e, n, r, t.sourceHeader, t.dimensions);
	return new M_({
		data: e,
		sourceFormat: n,
		seriesLayoutBy: r,
		dimensionsDefine: i.dimensionsDefine,
		startIndex: i.startIndex,
		dimensionsDetectedCount: i.dimensionsDetectedCount,
		metaRawOption: A(t)
	});
}
function F_(e) {
	return new M_({
		data: e,
		sourceFormat: ue(e) ? Cu : yu
	});
}
function I_(e) {
	return new M_({
		data: e.data,
		sourceFormat: e.sourceFormat,
		seriesLayoutBy: e.seriesLayoutBy,
		dimensionsDefine: A(e.dimensionsDefine),
		startIndex: e.startIndex,
		dimensionsDetectedCount: e.dimensionsDetectedCount
	});
}
function L_(e) {
	var t = wu;
	if (ue(e)) t = Cu;
	else if (V(e)) {
		e.length === 0 && (t = bu);
		for (var n = 0, r = e.length; n < r; n++) {
			var i = e[n];
			if (i != null) {
				if (V(i) || ue(i)) {
					t = bu;
					break;
				} else if (W(i)) {
					t = xu;
					break;
				}
			}
		}
	} else if (W(e)) {
		for (var a in e) if (ke(e, a) && ne(e[a])) {
			t = Su;
			break;
		}
	}
	return t;
}
function R_(e, t, n, r, i) {
	var a, o;
	if (!e) return {
		dimensionsDefine: B_(i),
		startIndex: o,
		dimensionsDetectedCount: a
	};
	if (t === "arrayRows") {
		var s = e;
		r === "auto" || r == null ? V_(function(e) {
			e != null && e !== "-" && (U(e) ? o ??= 1 : o = 0);
		}, n, s, 10) : o = ce(r) ? r : +!!r, !i && o === 1 && (i = [], V_(function(e, t) {
			i[t] = e == null ? "" : e + "";
		}, n, s, Infinity)), a = i ? i.length : n === "row" ? s.length : s[0] ? s[0].length : null;
	} else if (t === "objectRows") i ||= z_(e);
	else if (t === "keyedColumns") i || (i = [], I(e, function(e, t) {
		i.push(t);
	}));
	else if (t === "original") {
		var c = Go(e[0]);
		a = V(c) && c.length || 1;
	}
	return {
		startIndex: o,
		dimensionsDefine: B_(i),
		dimensionsDetectedCount: a
	};
}
function z_(e) {
	for (var t = 0, n; t < e.length && !(n = e[t++]););
	if (n) return R(n);
}
function B_(e) {
	if (e) {
		var t = K();
		return L(e, function(e, n) {
			e = W(e) ? e : { name: e };
			var r = {
				name: e.name,
				displayName: e.displayName,
				type: e.type
			};
			if (r.name == null) return r;
			r.name += "", r.displayName ??= r.name;
			var i = t.get(r.name);
			return i ? r.name += "-" + i.count++ : t.set(r.name, { count: 1 }), r;
		});
	}
}
function V_(e, t, n, r) {
	if (t === "row") for (var i = 0; i < n.length && i < r; i++) e(n[i] ? n[i][0] : null, i);
	else for (var a = n[0] || [], i = 0; i < a.length && i < r; i++) e(a[i], i);
}
function H_(e) {
	var t = e.sourceFormat;
	return t === "objectRows" || t === "keyedColumns";
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/helper/dataProvider.js
var U_, W_, G_, K_, q_, J_, Y_ = function() {
	function e(e, t) {
		var n = N_(e) ? e : F_(e);
		this._source = n;
		var r = this._data = n.data, i = n.sourceFormat;
		n.seriesLayoutBy, i === "typedArray" && (this._offset = 0, this._dimSize = t, this._data = r), J_(this, r, n);
	}
	return e.prototype.getSource = function() {
		return this._source;
	}, e.prototype.count = function() {
		return 0;
	}, e.prototype.getItem = function(e, t) {}, e.prototype.appendData = function(e) {}, e.prototype.clean = function() {}, e.protoInitialize = function() {
		var t = e.prototype;
		t.pure = !1, t.persistent = !0;
	}(), e.internalField = function() {
		var e;
		J_ = function(e, i, a) {
			var o = a.sourceFormat, s = a.seriesLayoutBy, c = a.startIndex, l = a.dimensionsDefine, u = q_[ov(o, s)];
			M(e, u), o === "typedArray" ? (e.getItem = t, e.count = r, e.fillStorage = n) : (e.getItem = z($_(o, s), null, i, c, l), e.count = z(nv(o, s), null, i, c, l));
		};
		var t = function(e, t) {
			e -= this._offset, t ||= [];
			for (var n = this._data, r = this._dimSize, i = r * e, a = 0; a < r; a++) t[a] = n[i + a];
			return t;
		}, n = function(e, t, n, r) {
			for (var i = this._data, a = this._dimSize, o = 0; o < a; o++) {
				for (var s = r[o], c = s[0] == null ? Infinity : s[0], l = s[1] == null ? -Infinity : s[1], u = t - e, d = n[o], f = 0; f < u; f++) {
					var p = i[f * a + o];
					d[e + f] = p, p < c && (c = p), p > l && (l = p);
				}
				s[0] = c, s[1] = l;
			}
		}, r = function() {
			return this._data ? this._data.length / this._dimSize : 0;
		};
		q_ = (e = {}, e[bu + "_" + Tu] = {
			pure: !0,
			appendData: i
		}, e[bu + "_row"] = {
			pure: !0,
			appendData: function() {
				throw Error("Do not support appendData when set seriesLayoutBy: \"row\".");
			}
		}, e[xu] = {
			pure: !0,
			appendData: i
		}, e[Su] = {
			pure: !0,
			appendData: function(e) {
				var t = this._data;
				I(e, function(e, n) {
					for (var r = t[n] || (t[n] = []), i = 0; i < (e || []).length; i++) r.push(e[i]);
				});
			}
		}, e[yu] = { appendData: i }, e[Cu] = {
			persistent: !1,
			pure: !0,
			appendData: function(e) {
				this._data = e;
			},
			clean: function() {
				this._offset += this.count(), this._data = null;
			}
		}, e);
		function i(e) {
			for (var t = 0; t < e.length; t++) this._data.push(e[t]);
		}
	}(), e;
}(), X_ = function(e) {
	V(e) || Lo("series.data or dataset.source must be an array.");
};
U_ = {}, U_[bu + "_" + Tu] = X_, U_[bu + "_row"] = X_, U_[xu] = X_, U_[Su] = function(e, t) {
	for (var n = 0; n < t.length; n++) t[n].name ?? Lo("dimension name must not be null/undefined.");
}, U_[yu] = X_;
var Z_ = function(e, t, n, r) {
	return e[r];
}, Q_ = (W_ = {}, W_[bu + "_" + Tu] = function(e, t, n, r) {
	return e[r + t];
}, W_[bu + "_row"] = function(e, t, n, r, i) {
	r += t;
	for (var a = i || [], o = e, s = 0; s < o.length; s++) {
		var c = o[s];
		a[s] = c ? c[r] : null;
	}
	return a;
}, W_[xu] = Z_, W_[Su] = function(e, t, n, r, i) {
	for (var a = i || [], o = 0; o < n.length; o++) {
		var s = n[o].name, c = s == null ? null : e[s];
		a[o] = c ? c[r] : null;
	}
	return a;
}, W_[yu] = Z_, W_);
function $_(e, t) {
	return Q_[ov(e, t)];
}
var ev = function(e, t, n) {
	return e.length;
}, tv = (G_ = {}, G_[bu + "_" + Tu] = function(e, t, n) {
	return Math.max(0, e.length - t);
}, G_[bu + "_row"] = function(e, t, n) {
	var r = e[0];
	return r ? Math.max(0, r.length - t) : 0;
}, G_[xu] = ev, G_[Su] = function(e, t, n) {
	var r = n[0].name, i = r == null ? null : e[r];
	return i ? i.length : 0;
}, G_[yu] = ev, G_);
function nv(e, t) {
	return tv[ov(e, t)];
}
var rv = function(e, t, n) {
	return e[t];
}, iv = (K_ = {}, K_[bu] = rv, K_[xu] = function(e, t, n) {
	return e[n];
}, K_[Su] = rv, K_[yu] = function(e, t, n) {
	var r = Go(e);
	return r instanceof Array ? r[t] : r;
}, K_[Cu] = rv, K_);
function av(e) {
	return iv[e];
}
function ov(e, t) {
	return e === "arrayRows" ? e + "_" + t : e;
}
function sv(e, t, n) {
	if (e) {
		var r = e.getRawDataItem(t);
		if (r != null) {
			var i = e.getStore(), a = i.getSource().sourceFormat;
			if (n != null) {
				var o = e.getDimensionIndex(n), s = i.getDimensionProperty(o);
				return av(a)(r, o, s);
			} else {
				var c = r;
				return a === "original" && (c = Go(r)), c;
			}
		}
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/mixin/dataFormat.js
var cv = /\{@(.+?)\}/g, lv = function() {
	function e() {}
	return e.prototype.getDataParams = function(e, t) {
		var n = this.getData(t), r = this.getRawValue(e, t), i = n.getRawIndex(e), a = n.getName(e), o = n.getRawDataItem(e), s = n.getItemVisual(e, "style"), c = s && s[n.getItemVisual(e, "drawType") || "fill"], l = s && s.stroke, u = this.mainType, d = u === "series", f = n.userOutput && n.userOutput.get();
		return {
			componentType: u,
			componentSubType: this.subType,
			componentIndex: this.componentIndex,
			seriesType: d ? this.subType : null,
			seriesIndex: this.seriesIndex,
			seriesId: d ? this.id : null,
			seriesName: d ? this.name : null,
			name: a,
			dataIndex: i,
			data: o,
			dataType: t,
			value: r,
			color: c,
			borderColor: l,
			dimensionNames: f ? f.fullDimensions : null,
			encode: f ? f.encode : null,
			$vars: [
				"seriesName",
				"name",
				"value"
			]
		};
	}, e.prototype.getFormattedLabel = function(e, t, n, r, i, a) {
		t ||= "normal";
		var o = this.getData(n), s = this.getDataParams(e, n);
		if (a && (s.value = a.interpolatedValue), r != null && V(s.value) && (s.value = s.value[r]), i ||= o.getItemModel(e).get(t === "normal" ? ["label", "formatter"] : [
			t,
			"label",
			"formatter"
		]), H(i)) return s.status = t, s.dimensionIndex = r, i(s);
		if (U(i)) return Gh(i, s).replace(cv, function(t, n) {
			var r = n.length, i = n;
			i.charAt(0) === "[" && i.charAt(r - 1) === "]" && (i = +i.slice(1, r - 1));
			var s = sv(o, e, i);
			if (a && V(a.interpolatedValue)) {
				var c = o.getDimensionIndex(i);
				c >= 0 && (s = a.interpolatedValue[c]);
			}
			return s == null ? "" : s + "";
		});
	}, e.prototype.getRawValue = function(e, t) {
		return sv(this.getData(t), e);
	}, e.prototype.formatTooltip = function(e, t, n) {}, e;
}();
function uv(e) {
	var t, n;
	return W(e) ? e.type && (n = e) : t = e, {
		text: t,
		frag: n
	};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/core/task.js
function dv(e) {
	return new fv(e);
}
var fv = function() {
	function e(e) {
		e ||= {}, this._reset = e.reset, this._plan = e.plan, this._count = e.count, this._onDirty = e.onDirty, this._dirty = !0;
	}
	return e.prototype.perform = function(e) {
		var t = this._upstream, n = e && e.skip;
		if (this._dirty && t) {
			var r = this.context;
			r.data = r.outputData = t.context.outputData;
		}
		this.__pipeline && (this.__pipeline.currentTask = this);
		var i;
		this._plan && !n && (i = this._plan(this.context));
		var a = l(this._modBy), o = this._modDataCount || 0, s = l(e && e.modBy), c = e && e.modDataCount || 0;
		(a !== s || o !== c) && (i = "reset");
		function l(e) {
			return !(e >= 1) && (e = 1), e;
		}
		var u;
		(this._dirty || i === "reset") && (this._dirty = !1, u = this._doReset(n)), this._modBy = s, this._modDataCount = c;
		var d = e && e.step;
		if (t ? this._dueEnd = t._outputDueEnd : this._dueEnd = this._count ? this._count(this.context) : Infinity, this._progress) {
			var f = this._dueIndex, p = Math.min(d == null ? Infinity : this._dueIndex + d, this._dueEnd);
			if (!n && (u || f < p)) {
				var m = this._progress;
				if (V(m)) for (var h = 0; h < m.length; h++) this._doProgress(m[h], f, p, s, c);
				else this._doProgress(m, f, p, s, c);
			}
			this._dueIndex = p;
			var g = this._settedOutputEnd == null ? p : this._settedOutputEnd;
			this._outputDueEnd = g;
		} else this._dueIndex = this._outputDueEnd = this._settedOutputEnd == null ? this._dueEnd : this._settedOutputEnd;
		return this.unfinished();
	}, e.prototype.dirty = function() {
		this._dirty = !0, this._onDirty && this._onDirty(this.context);
	}, e.prototype._doProgress = function(e, t, n, r, i) {
		pv.reset(t, n, r, i), this._callingProgress = e, this._callingProgress({
			start: t,
			end: n,
			count: n - t,
			next: pv.next
		}, this.context);
	}, e.prototype._doReset = function(e) {
		this._dueIndex = this._outputDueEnd = this._dueEnd = 0, this._settedOutputEnd = null;
		var t, n;
		!e && this._reset && (t = this._reset(this.context), t && t.progress && (n = t.forceFirstProgress, t = t.progress), V(t) && !t.length && (t = null)), this._progress = t, this._modBy = this._modDataCount = null;
		var r = this._downstream;
		return r && r.dirty(), n;
	}, e.prototype.unfinished = function() {
		return this._progress && this._dueIndex < this._dueEnd;
	}, e.prototype.pipe = function(e) {
		(this._downstream !== e || this._dirty) && (this._downstream = e, e._upstream = this, e.dirty());
	}, e.prototype.dispose = function() {
		this._disposed ||= (this._upstream && (this._upstream._downstream = null), this._downstream && (this._downstream._upstream = null), this._dirty = !1, !0);
	}, e.prototype.getUpstream = function() {
		return this._upstream;
	}, e.prototype.getDownstream = function() {
		return this._downstream;
	}, e.prototype.setOutputEnd = function(e) {
		this._outputDueEnd = this._settedOutputEnd = e;
	}, e;
}(), pv = function() {
	var e, t, n, r, i, a = { reset: function(c, l, u, d) {
		t = c, e = l, n = u, r = d, i = Math.ceil(r / n), a.next = n > 1 && r > 0 ? s : o;
	} };
	return a;
	function o() {
		return t < e ? t++ : null;
	}
	function s() {
		var a = t % i * n + Math.ceil(t / i), o = t >= e ? null : a < r ? a : t;
		return t++, o;
	}
}();
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/helper/dataValueHelper.js
function mv(e, t) {
	var n = t && t.type;
	return n === "ordinal" ? e : (n === "time" && !ce(e) && e != null && e !== "-" && (e = +Co(e)), e == null || e === "" ? NaN : Number(e));
}
K({
	number: function(e) {
		return parseFloat(e);
	},
	time: function(e) {
		return +Co(e);
	},
	trim: function(e) {
		return U(e) ? ye(e) : e;
	}
});
var hv = {
	lt: function(e, t) {
		return e < t;
	},
	lte: function(e, t) {
		return e <= t;
	},
	gt: function(e, t) {
		return e > t;
	},
	gte: function(e, t) {
		return e >= t;
	}
};
(function() {
	function e(e, t) {
		ce(t) || Ro(""), this._opFn = hv[e], this._rvalFloat = Do(t);
	}
	return e.prototype.evaluate = function(e) {
		return ce(e) ? this._opFn(e, this._rvalFloat) : this._opFn(Do(e), this._rvalFloat);
	}, e;
})();
var gv = function() {
	function e(e, t) {
		var n = e === "desc";
		this._resultLT = n ? 1 : -1, t ??= n ? "min" : "max", this._incomparable = t === "min" ? -Infinity : Infinity;
	}
	return e.prototype.evaluate = function(e, t) {
		var n = ce(e) ? e : Do(e), r = ce(t) ? t : Do(t), i = isNaN(n), a = isNaN(r);
		if (i && (n = this._incomparable), a && (r = this._incomparable), i && a) {
			var o = U(e), s = U(t);
			o && (n = s ? e : 0), s && (r = o ? t : 0);
		}
		return n < r ? this._resultLT : n > r ? -this._resultLT : 0;
	}, e;
}();
(function() {
	function e(e, t) {
		this._rval = t, this._isEQ = e, this._rvalTypeof = typeof t, this._rvalFloat = Do(t);
	}
	return e.prototype.evaluate = function(e) {
		var t = e === this._rval;
		if (!t) {
			var n = typeof e;
			n !== this._rvalTypeof && (n === "number" || this._rvalTypeof === "number") && (t = Do(e) === this._rvalFloat);
		}
		return this._isEQ ? t : !t;
	}, e;
})();
function _v(e) {
	var t = "", n = -Infinity, r = -Infinity, i = Infinity, a = Infinity;
	return e && (e.g != null && (t += "G" + e.g, n = e.g), e.ge != null && (t += "GE" + e.ge, r = e.ge), e.l != null && (t += "L" + e.l, i = e.l), e.le != null && (t += "LE" + e.le, a = e.le)), {
		key: t,
		g: n,
		ge: r,
		l: i,
		le: a
	};
}
function vv(e, t) {
	return t > e.g && t >= e.ge && t < e.l && t <= e.le;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/helper/transform.js
var yv = function() {
	function e() {}
	return e.prototype.getRawData = function() {
		throw Error("not supported");
	}, e.prototype.getRawDataItem = function(e) {
		throw Error("not supported");
	}, e.prototype.cloneRawData = function() {}, e.prototype.getDimensionInfo = function(e) {}, e.prototype.cloneAllDimensionInfo = function() {}, e.prototype.count = function() {}, e.prototype.retrieveValue = function(e, t) {}, e.prototype.retrieveValueFromItem = function(e, t) {}, e.prototype.convertValue = function(e, t) {
		return mv(e, t);
	}, e;
}();
function bv(e, t) {
	var n = new yv(), r = e.data, i = n.sourceFormat = e.sourceFormat, a = e.startIndex;
	e.seriesLayoutBy !== "column" && Ro("");
	var o = [], s = {}, c = e.dimensionsDefine;
	if (c) I(c, function(e, t) {
		var n = e.name, r = {
			index: t,
			name: n,
			displayName: e.displayName
		};
		o.push(r), n != null && (ke(s, n) && Ro(""), s[n] = r);
	});
	else for (var l = 0; l < e.dimensionsDetectedCount; l++) o.push({ index: l });
	var u = $_(i, Tu);
	t.__isBuiltIn && (n.getRawDataItem = function(e) {
		return u(r, a, o, e);
	}, n.getRawData = z(xv, null, e)), n.cloneRawData = z(Sv, null, e), n.count = z(nv(i, Tu), null, r, a, o);
	var d = av(i);
	n.retrieveValue = function(e, t) {
		return f(u(r, a, o, e), t);
	};
	var f = n.retrieveValueFromItem = function(e, t) {
		if (e != null) {
			var n = o[t];
			if (n) return d(e, t, n.name);
		}
	};
	return n.getDimensionInfo = z(Cv, null, o, s), n.cloneAllDimensionInfo = z(wv, null, o), n;
}
function xv(e) {
	var t = e.sourceFormat;
	return kv(t) || Ro(""), e.data;
}
function Sv(e) {
	var t = e.sourceFormat, n = e.data;
	if (kv(t) || Ro(""), t === "arrayRows") {
		for (var r = [], i = 0, a = n.length; i < a; i++) r.push(n[i].slice());
		return r;
	} else if (t === "objectRows") {
		for (var r = [], i = 0, a = n.length; i < a; i++) r.push(M({}, n[i]));
		return r;
	}
}
function Cv(e, t, n) {
	if (n != null) {
		if (ce(n) || !isNaN(n) && !ke(t, n)) return e[n];
		if (ke(t, n)) return t[n];
	}
}
function wv(e) {
	return A(e);
}
var Tv = K();
function Ev(e) {
	e = A(e);
	var t = e.type, n = "";
	t || Ro(n);
	var r = t.split(":");
	r.length !== 2 && Ro(n);
	var i = !1;
	r[0] === "echarts" && (t = r[1], i = !0), e.__isBuiltIn = i, Tv.set(t, e);
}
function Dv(e, t, n) {
	var r = Ho(e), i = r.length;
	i || Ro("");
	for (var a = 0, o = i; a < o; a++) {
		var s = r[a];
		t = Ov(s, t, n, i === 1 ? null : a), a !== o - 1 && (t.length = Math.max(t.length, 1));
	}
	return t;
}
function Ov(e, t, n, r) {
	var i = "";
	t.length || Ro(i), W(e) || Ro(i);
	var a = e.type, o = Tv.get(a);
	o || Ro(i);
	var s = L(t, function(e) {
		return bv(e, o);
	});
	return L(Ho(o.transform({
		upstream: s[0],
		upstreamList: s,
		config: A(e.config)
	})), function(e, n) {
		var r = "";
		W(e) || Ro(r), e.data || Ro(r), kv(L_(e.data)) || Ro(r);
		var i, a = t[0];
		if (a && n === 0 && !e.dimensions) {
			var o = a.startIndex;
			o && (e.data = a.data.slice(0, o).concat(e.data)), i = {
				seriesLayoutBy: Tu,
				sourceHeader: o,
				dimensions: a.metaRawOption.dimensions
			};
		} else i = {
			seriesLayoutBy: Tu,
			sourceHeader: 0,
			dimensions: e.dimensions
		};
		return P_(e.data, i, null);
	});
}
function kv(e) {
	return e === "arrayRows" || e === "objectRows";
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/DataStore.js
var Av = typeof Uint32Array > "u" ? Array : Uint32Array, jv = typeof Uint16Array > "u" ? Array : Uint16Array, Mv = typeof Int32Array > "u" ? Array : Int32Array, Nv = typeof Float64Array > "u" ? Array : Float64Array, Pv = {
	float: Nv,
	int: Mv,
	ordinal: Array,
	number: Array,
	time: Nv
}, Fv;
function Iv(e) {
	return e > 65535 ? Av : jv;
}
function Lv(e) {
	var t = e.constructor;
	return t === Array ? e.slice() : new t(e);
}
function Rv(e, t, n, r, i) {
	var a = Pv[n || "float"];
	if (i) {
		var o = e[t], s = o && o.length;
		if (s !== r) {
			for (var c = new a(r), l = 0; l < s; l++) c[l] = o[l];
			e[t] = c;
		}
	} else e[t] = new a(r);
}
var zv = function() {
	function e() {
		this._chunks = [], this._rawExtent = [], this._extent = [], this._count = 0, this._rawCount = 0, this._calcDimNameToIdx = K();
	}
	return e.prototype.initData = function(e, t, n) {
		this._provider = e, this._chunks = [], this._indices = null, this.getRawIndex = this._getRawIdxIdentity;
		var r = e.getSource(), i = this.defaultDimValueGetter = Fv[r.sourceFormat];
		this._dimValueGetter = n || i, this._rawExtent = [], H_(r), this._dimensions = L(t, function(e) {
			return {
				type: e.type,
				property: e.property
			};
		}), this._initDataFromProvider(0, e.count());
	}, e.prototype.getProvider = function() {
		return this._provider;
	}, e.prototype.getSource = function() {
		return this._provider.getSource();
	}, e.prototype.ensureCalculationDimension = function(e, t) {
		var n = this._calcDimNameToIdx, r = this._dimensions, i = n.get(e);
		if (i != null) {
			if (r[i].type === t) return i;
		} else i = r.length;
		return r[i] = { type: t }, n.set(e, i), this._chunks[i] = new Pv[t || "float"](this._rawCount), this._rawExtent[i] = ys(), i;
	}, e.prototype.collectOrdinalMeta = function(e, t) {
		var n = this._chunks[e], r = this._dimensions[e], i = this._rawExtent, a = r.ordinalOffset || 0, o = n.length;
		a === 0 && (i[e] = ys());
		for (var s = i[e], c = a; c < o; c++) {
			var l = n[c] = t.parseAndCollect(n[c]);
			isNaN(l) || (s[0] = Math.min(l, s[0]), s[1] = Math.max(l, s[1]));
		}
		r.ordinalMeta = t, r.ordinalOffset = o, r.type = "ordinal";
	}, e.prototype.getOrdinalMeta = function(e) {
		return this._dimensions[e].ordinalMeta;
	}, e.prototype.getDimensionProperty = function(e) {
		var t = this._dimensions[e];
		return t && t.property;
	}, e.prototype.appendData = function(e) {
		var t = this._provider, n = this.count();
		t.appendData(e);
		var r = t.count();
		return t.persistent || (r += n), n < r && this._initDataFromProvider(n, r, !0), [n, r];
	}, e.prototype.appendValues = function(e, t) {
		for (var n = this._chunks, r = this._dimensions, i = r.length, a = this._rawExtent, o = this.count(), s = o + Math.max(e.length, t || 0), c = 0; c < i; c++) {
			var l = r[c];
			Rv(n, c, l.type, s, !0);
		}
		for (var u = [], d = o; d < s; d++) for (var f = d - o, p = 0; p < i; p++) {
			var l = r[p], m = Fv.arrayRows.call(this, e[f] || u, l.property, f, p);
			n[p][d] = m;
			var h = a[p];
			m < h[0] && (h[0] = m), m > h[1] && (h[1] = m);
		}
		return this._rawCount = this._count = s, {
			start: o,
			end: s
		};
	}, e.prototype._initDataFromProvider = function(e, t, n) {
		for (var r = this._provider, i = this._chunks, a = this._dimensions, o = a.length, s = this._rawExtent, c = L(a, function(e) {
			return e.property;
		}), l = 0; l < o; l++) {
			var u = a[l];
			s[l] || (s[l] = ys()), Rv(i, l, u.type, t, n);
		}
		if (r.fillStorage) r.fillStorage(e, t, i, s);
		else for (var d = [], f = e; f < t; f++) {
			d = r.getItem(f, d);
			for (var p = 0; p < o; p++) {
				var m = i[p], h = this._dimValueGetter(d, c[p], f, p);
				m[f] = h;
				var g = s[p];
				h < g[0] && (g[0] = h), h > g[1] && (g[1] = h);
			}
		}
		!r.persistent && r.clean && r.clean(), this._rawCount = this._count = t, this._extent = [];
	}, e.prototype.count = function() {
		return this._count;
	}, e.prototype.get = function(e, t) {
		if (!(t >= 0 && t < this._count)) return NaN;
		var n = this._chunks[e];
		return n ? n[this.getRawIndex(t)] : NaN;
	}, e.prototype.getValues = function(e, t) {
		var n = [], r = [];
		if (t == null) {
			t = e, e = [];
			for (var i = 0; i < this._dimensions.length; i++) r.push(i);
		} else r = e;
		for (var i = 0, a = r.length; i < a; i++) n.push(this.get(r[i], t));
		return n;
	}, e.prototype.getByRawIndex = function(e, t) {
		if (!(t >= 0 && t < this._rawCount)) return NaN;
		var n = this._chunks[e];
		return n ? n[t] : NaN;
	}, e.prototype.getSum = function(e) {
		var t = this._chunks[e], n = 0;
		if (t) for (var r = 0, i = this.count(); r < i; r++) {
			var a = this.get(e, r);
			isNaN(a) || (n += a);
		}
		return n;
	}, e.prototype.getMedian = function(e) {
		var t = [];
		this.each([e], function(e) {
			isNaN(e) || t.push(e);
		}), mo(t);
		var n = this.count();
		return n === 0 ? 0 : n % 2 == 1 ? t[(n - 1) / 2] : (t[n / 2] + t[n / 2 - 1]) / 2;
	}, e.prototype.indexOfRawIndex = function(e) {
		if (e >= this._rawCount || e < 0) return -1;
		if (!this._indices) return e;
		var t = this._indices, n = t[e];
		if (n != null && n < this._count && n === e) return e;
		for (var r = 0, i = this._count - 1; r <= i;) {
			var a = (r + i) / 2 | 0;
			if (t[a] < e) r = a + 1;
			else if (t[a] > e) i = a - 1;
			else return a;
		}
		return -1;
	}, e.prototype.getIndices = function() {
		var e, t = this._indices;
		if (t) {
			var n = t.constructor, r = this._count;
			if (n === Array) {
				e = new n(r);
				for (var i = 0; i < r; i++) e[i] = t[i];
			} else e = new n(t.buffer, 0, r);
		} else {
			var n = Iv(this._rawCount);
			e = new n(this.count());
			for (var i = 0; i < e.length; i++) e[i] = i;
		}
		return e;
	}, e.prototype.filter = function(e, t) {
		if (!this._count) return this;
		for (var n = this.clone(), r = n.count(), i = new (Iv(n._rawCount))(r), a = [], o = e.length, s = 0, c = e[0], l = n._chunks, u = 0; u < r; u++) {
			var d = void 0, f = n.getRawIndex(u);
			if (o === 0) d = t(u);
			else if (o === 1) {
				var p = l[c][f];
				d = t(p, u);
			} else {
				for (var m = 0; m < o; m++) a[m] = l[e[m]][f];
				a[m] = u, d = t.apply(null, a);
			}
			d && (i[s++] = f);
		}
		return s < r && (n._indices = i), n._count = s, n._extent = [], n._updateGetRawIdx(), n;
	}, e.prototype.selectRange = function(e) {
		var t = this.clone(), n = t._count;
		if (!n) return this;
		var r = R(e), i = r.length;
		if (!i) return this;
		var a = t.count(), o = new (Iv(t._rawCount))(a), s = 0, c = r[0], l = e[c][0], u = e[c][1], d = t._chunks, f = !1;
		if (!t._indices) {
			var p = 0;
			if (i === 1) {
				for (var m = d[r[0]], h = 0; h < n; h++) {
					var g = m[h];
					(g >= l && g <= u || isNaN(g)) && (o[s++] = p), p++;
				}
				f = !0;
			} else if (i === 2) {
				for (var m = d[r[0]], _ = d[r[1]], v = e[r[1]][0], y = e[r[1]][1], h = 0; h < n; h++) {
					var g = m[h], b = _[h];
					(g >= l && g <= u || isNaN(g)) && (b >= v && b <= y || isNaN(b)) && (o[s++] = p), p++;
				}
				f = !0;
			}
		}
		if (!f) if (i === 1) for (var h = 0; h < a; h++) {
			var x = t.getRawIndex(h), g = d[r[0]][x];
			(g >= l && g <= u || isNaN(g)) && (o[s++] = x);
		}
		else for (var h = 0; h < a; h++) {
			for (var S = !0, x = t.getRawIndex(h), C = 0; C < i; C++) {
				var w = r[C], g = d[w][x];
				(g < e[w][0] || g > e[w][1]) && (S = !1);
			}
			S && (o[s++] = t.getRawIndex(h));
		}
		return s < a && (t._indices = o), t._count = s, t._extent = [], t._updateGetRawIdx(), t;
	}, e.prototype.map = function(e, t) {
		var n = this.clone(e);
		return this._updateDims(n, e, t), n;
	}, e.prototype.modify = function(e, t) {
		this._updateDims(this, e, t);
	}, e.prototype._updateDims = function(e, t, n) {
		for (var r = e._chunks, i = [], a = t.length, o = e.count(), s = [], c = e._rawExtent, l = 0; l < t.length; l++) c[t[l]] = ys();
		for (var u = 0; u < o; u++) {
			for (var d = e.getRawIndex(u), f = 0; f < a; f++) s[f] = r[t[f]][d];
			s[a] = u;
			var p = n && n.apply(null, s);
			if (p != null) {
				typeof p != "object" && (i[0] = p, p = i);
				for (var l = 0; l < p.length; l++) {
					var m = t[l], h = p[l], g = c[m], _ = r[m];
					_ && (_[d] = h), h < g[0] && (g[0] = h), h > g[1] && (g[1] = h);
				}
			}
		}
	}, e.prototype.lttbDownSample = function(e, t) {
		var n = this.clone([e], !0), r = n._chunks[e], i = this.count(), a = 0, o = Math.floor(1 / t), s = this.getRawIndex(0), c, l, u, d = new (Iv(this._rawCount))(Math.min((Math.ceil(i / o) + 2) * 2, i));
		d[a++] = s;
		for (var f = 1; f < i - 1; f += o) {
			for (var p = Math.min(f + o, i - 1), m = Math.min(f + o * 2, i), h = (m + p) / 2, g = 0, _ = p; _ < m; _++) {
				var v = this.getRawIndex(_), y = r[v];
				isNaN(y) || (g += y);
			}
			g /= m - p;
			var b = f, x = Math.min(f + o, i), S = f - 1, C = r[s];
			c = -1, u = b;
			for (var w = -1, T = 0, _ = b; _ < x; _++) {
				var v = this.getRawIndex(_), y = r[v];
				if (isNaN(y)) {
					T++, w < 0 && (w = v);
					continue;
				}
				l = Math.abs((S - h) * (y - C) - (S - _) * (g - C)), l > c && (c = l, u = v);
			}
			T > 0 && T < x - b && (d[a++] = Math.min(w, u), u = Math.max(w, u)), d[a++] = u, s = u;
		}
		return d[a++] = this.getRawIndex(i - 1), n._count = a, n._indices = d, n.getRawIndex = this._getRawIdx, n;
	}, e.prototype.minmaxDownSample = function(e, t) {
		for (var n = this.clone([e], !0), r = n._chunks, i = Math.floor(1 / t), a = r[e], o = this.count(), s = new (Iv(this._rawCount))(Math.ceil(o / i) * 2), c = 0, l = 0; l < o; l += i) {
			var u = l, d = a[this.getRawIndex(u)], f = l, p = a[this.getRawIndex(f)], m = i;
			l + i > o && (m = o - l);
			for (var h = 0; h < m; h++) {
				var g = a[this.getRawIndex(l + h)];
				g < d && (d = g, u = l + h), g > p && (p = g, f = l + h);
			}
			var _ = this.getRawIndex(u), v = this.getRawIndex(f);
			u < f ? (s[c++] = _, s[c++] = v) : (s[c++] = v, s[c++] = _);
		}
		return n._count = c, n._indices = s, n._updateGetRawIdx(), n;
	}, e.prototype.downSample = function(e, t, n, r) {
		for (var i = this.clone([e], !0), a = i._chunks, o = [], s = Math.floor(1 / t), c = a[e], l = this.count(), u = i._rawExtent[e] = ys(), d = new (Iv(this._rawCount))(Math.ceil(l / s)), f = 0, p = 0; p < l; p += s) {
			s > l - p && (s = l - p, o.length = s);
			for (var m = 0; m < s; m++) o[m] = c[this.getRawIndex(p + m)];
			var h = n(o), g = this.getRawIndex(Math.min(p + r(o, h) || 0, l - 1));
			c[g] = h, h < u[0] && (u[0] = h), h > u[1] && (u[1] = h), d[f++] = g;
		}
		return i._count = f, i._indices = d, i._updateGetRawIdx(), i;
	}, e.prototype.each = function(e, t) {
		if (this._count) for (var n = e.length, r = this._chunks, i = 0, a = this.count(); i < a; i++) {
			var o = this.getRawIndex(i);
			switch (n) {
				case 0:
					t(i);
					break;
				case 1:
					t(r[e[0]][o], i);
					break;
				case 2:
					t(r[e[0]][o], r[e[1]][o], i);
					break;
				default:
					for (var s = 0, c = []; s < n; s++) c[s] = r[e[s]][o];
					c[s] = i, t.apply(null, c);
			}
		}
	}, e.prototype.getDataExtent = function(e, t) {
		var n = this._chunks[e], r = ys();
		if (!n) return r;
		var i = this.count();
		if (!this._indices && !t) return this._rawExtent[e].slice();
		var a = this._extent, o = a[e] || (a[e] = {}), s = _v(t), c = s.key, l = o[c];
		if (l) return l.slice();
		for (var u = r[0], d = r[1], f = 0; f < i; f++) {
			var p = n[this.getRawIndex(f)];
			(!t || vv(s, p)) && (p < u && (u = p), p > d && (d = p));
		}
		return o[c] = [u, d];
	}, e.prototype.getRawDataItem = function(e) {
		var t = this.getRawIndex(e);
		if (this._provider.persistent) return this._provider.getItem(t);
		for (var n = [], r = this._chunks, i = 0; i < r.length; i++) n.push(r[i][t]);
		return n;
	}, e.prototype.clone = function(t, n) {
		var r = new e(), i = this._chunks, a = t && re(t, function(e, t) {
			return e[t] = !0, e;
		}, {});
		if (a) for (var o = 0; o < i.length; o++) r._chunks[o] = a[o] ? Lv(i[o]) : i[o];
		else r._chunks = i;
		return this._copyCommonProps(r), n || (r._indices = this._cloneIndices()), r._updateGetRawIdx(), r;
	}, e.prototype._copyCommonProps = function(e) {
		e._count = this._count, e._rawCount = this._rawCount, e._provider = this._provider, e._dimensions = this._dimensions, e._extent = A(this._extent), e._rawExtent = A(this._rawExtent);
	}, e.prototype._cloneIndices = function() {
		if (this._indices) {
			var e = this._indices.constructor, t = void 0;
			if (e === Array) {
				var n = this._indices.length;
				t = new e(n);
				for (var r = 0; r < n; r++) t[r] = this._indices[r];
			} else t = new e(this._indices);
			return t;
		}
		return null;
	}, e.prototype._getRawIdxIdentity = function(e) {
		return e;
	}, e.prototype._getRawIdx = function(e) {
		return e < this._count && e >= 0 ? this._indices[e] : -1;
	}, e.prototype._updateGetRawIdx = function() {
		this.getRawIndex = this._indices ? this._getRawIdx : this._getRawIdxIdentity;
	}, e.internalField = function() {
		function e(e, t, n, r) {
			return mv(e[r], this._dimensions[r]);
		}
		Fv = {
			arrayRows: e,
			objectRows: function(e, t, n, r) {
				return mv(e[t], this._dimensions[r]);
			},
			keyedColumns: e,
			original: function(e, t, n, r) {
				var i = e && (e.value == null ? e : e.value);
				return mv(i instanceof Array ? i[r] : i, this._dimensions[r]);
			},
			typedArray: function(e, t, n, r) {
				return e[r];
			}
		};
	}(), e;
}(), Bv = function() {
	function e(e) {
		this._sourceList = [], this._storeList = [], this._upstreamSignList = [], this._versionSignBase = 0, this._dirty = !0, this._sourceHost = e;
	}
	return e.prototype.dirty = function() {
		this._setLocalSource([], []), this._storeList = [], this._dirty = !0;
	}, e.prototype._setLocalSource = function(e, t) {
		this._sourceList = e, this._upstreamSignList = t, this._versionSignBase++, this._versionSignBase > 9e10 && (this._versionSignBase = 0);
	}, e.prototype._getVersionSign = function() {
		return this._sourceHost.uid + "_" + this._versionSignBase;
	}, e.prototype.prepareSource = function() {
		this._isDirty() && (this._createSource(), this._dirty = !1);
	}, e.prototype._createSource = function() {
		this._setLocalSource([], []);
		var e = this._sourceHost, t = this._getUpstreamSourceManagers(), n = !!t.length, r, i;
		if (Vv(e)) {
			var a = e, o = void 0, s = void 0, c = void 0;
			if (n) {
				var l = t[0];
				l.prepareSource(), c = l.getSource(), o = c.data, s = c.sourceFormat, i = [l._getVersionSign()];
			} else o = a.get("data", !0), s = ue(o) ? Cu : yu, i = [];
			var u = this._getSourceMetaRawOption() || {}, d = c && c.metaRawOption || {}, f = G(u.seriesLayoutBy, d.seriesLayoutBy) || null, p = G(u.sourceHeader, d.sourceHeader), m = G(u.dimensions, d.dimensions);
			r = f !== d.seriesLayoutBy || !!p != !!d.sourceHeader || m ? [P_(o, {
				seriesLayoutBy: f,
				sourceHeader: p,
				dimensions: m
			}, s)] : [];
		} else {
			var h = e;
			if (n) {
				var g = this._applyTransform(t);
				r = g.sourceList, i = g.upstreamSignList;
			} else r = [P_(h.get("source", !0), this._getSourceMetaRawOption(), null)], i = [];
		}
		this._setLocalSource(r, i);
	}, e.prototype._applyTransform = function(e) {
		var t = this._sourceHost, n = t.get("transform", !0), r = t.get("fromTransformResult", !0);
		r != null && e.length !== 1 && Hv("");
		var i, a = [], o = [];
		return I(e, function(e) {
			e.prepareSource();
			var t = e.getSource(r || 0);
			r != null && !t && Hv(""), a.push(t), o.push(e._getVersionSign());
		}), n ? i = Dv(n, a, { datasetIndex: t.componentIndex }) : r != null && (i = [I_(a[0])]), {
			sourceList: i,
			upstreamSignList: o
		};
	}, e.prototype._isDirty = function() {
		if (this._dirty) return !0;
		for (var e = this._getUpstreamSourceManagers(), t = 0; t < e.length; t++) {
			var n = e[t];
			if (n._isDirty() || this._upstreamSignList[t] !== n._getVersionSign()) return !0;
		}
	}, e.prototype.getSource = function(e) {
		e ||= 0;
		var t = this._sourceList[e];
		if (!t) {
			var n = this._getUpstreamSourceManagers();
			return n[0] && n[0].getSource(e);
		}
		return t;
	}, e.prototype.getSharedDataStore = function(e) {
		var t = e.makeStoreSchema();
		return this._innerGetDataStore(t.dimensions, e.source, t.hash);
	}, e.prototype._innerGetDataStore = function(e, t, n) {
		var r = 0, i = this._storeList, a = i[r];
		a ||= i[r] = {};
		var o = a[n];
		if (!o) {
			var s = this._getUpstreamSourceManagers()[0];
			Vv(this._sourceHost) && s ? o = s._innerGetDataStore(e, t, n) : (o = new zv(), o.initData(new Y_(t, e.length), e)), a[n] = o;
		}
		return o;
	}, e.prototype._getUpstreamSourceManagers = function() {
		var e = this._sourceHost;
		if (Vv(e)) {
			var t = kg(e);
			return t ? [t.getSourceManager()] : [];
		} else return L(Ag(e), function(e) {
			return e.getSourceManager();
		});
	}, e.prototype._getSourceMetaRawOption = function() {
		var e = this._sourceHost, t, n, r;
		if (Vv(e)) t = e.get("seriesLayoutBy", !0), n = e.get("sourceHeader", !0), r = e.get("dimensions", !0);
		else if (!this._getUpstreamSourceManagers().length) {
			var i = e;
			t = i.get("seriesLayoutBy", !0), n = i.get("sourceHeader", !0), r = i.get("dimensions", !0);
		}
		return {
			seriesLayoutBy: t,
			sourceHeader: n,
			dimensions: r
		};
	}, e;
}();
function Vv(e) {
	return e.mainType === "series";
}
function Hv(e) {
	throw Error(e);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/tooltip/tooltipMarkup.js
var Uv = "line-height:1";
function Wv(e) {
	var t = e.lineHeight;
	return t == null ? Uv : "line-height:" + ft(t + "") + "px";
}
function Gv(e, t) {
	var n = e.color || Q.color.tertiary, r = e.fontSize || 12, i = e.fontWeight || "400", a = e.color || Q.color.secondary, o = e.fontSize || 14, s = e.fontWeight || "900";
	return t === "html" ? {
		nameStyle: "font-size:" + ft(r + "") + "px;color:" + ft(n) + ";font-weight:" + ft(i + ""),
		valueStyle: "font-size:" + ft(o + "") + "px;color:" + ft(a) + ";font-weight:" + ft(s + "")
	} : {
		nameStyle: {
			fontSize: r,
			fill: n,
			fontWeight: i
		},
		valueStyle: {
			fontSize: o,
			fill: a,
			fontWeight: s
		}
	};
}
var Kv = [
	0,
	10,
	20,
	30
], qv = [
	"",
	"\n",
	"\n\n",
	"\n\n\n"
];
function Jv(e, t) {
	return t.type = e, t;
}
function Yv(e) {
	return e.type === "section";
}
function Xv(e) {
	return Yv(e) ? Qv : $v;
}
function Zv(e) {
	if (Yv(e)) {
		var t = 0, n = e.blocks.length, r = n > 1 || n > 0 && !e.noHeader;
		return I(e.blocks, function(e) {
			var n = Zv(e);
			n >= t && (t = n + +(r && (!n || Yv(e) && !e.noHeader)));
		}), t;
	}
	return 0;
}
function Qv(e, t, n, r) {
	var i = t.noHeader, a = ty(Zv(t)), o = [], s = t.blocks || [];
	ve(!s || V(s)), s ||= [];
	var c = e.orderMode;
	if (t.sortBlocks && c) {
		s = s.slice();
		var l = {
			valueAsc: "asc",
			valueDesc: "desc"
		};
		if (ke(l, c)) {
			var u = new gv(l[c], null);
			s.sort(function(e, t) {
				return u.evaluate(e.sortParam, t.sortParam);
			});
		} else c === "seriesDesc" && s.reverse();
	}
	I(s, function(n, i) {
		var s = t.valueFormatter, c = Xv(n)(s ? M(M({}, e), { valueFormatter: s }) : e, n, i > 0 ? a.html : 0, r);
		c != null && o.push(c);
	});
	var d = e.renderMode === "richText" ? o.join(a.richText) : ny(r, o.join(""), i ? n : a.html);
	if (i) return d;
	var f = Hh(t.header, "ordinal", e.useUTC), p = Gv(r, e.renderMode).nameStyle, m = Wv(r);
	return e.renderMode === "richText" ? ay(e, f, p) + a.richText + d : ny(r, "<div style=\"" + p + ";" + m + ";\">" + ft(f) + "</div>" + d, n);
}
function $v(e, t, n, r) {
	var i = e.renderMode, a = t.noName, o = t.noValue, s = !t.markerType, c = t.name, l = e.useUTC, u = t.valueFormatter || e.valueFormatter || function(e) {
		return e = V(e) ? e : [e], L(e, function(e, t) {
			return Hh(e, V(p) ? p[t] : p, l);
		});
	};
	if (!(a && o)) {
		var d = s ? "" : e.markupStyleCreator.makeTooltipMarker(t.markerType, t.markerColor || Q.color.secondary, i), f = a ? "" : Hh(c, "ordinal", l), p = t.valueType, m = o ? [] : u(t.value, t.rawDataIndex), h = !s || !a, g = !s && a, _ = Gv(r, i), v = _.nameStyle, y = _.valueStyle;
		return i === "richText" ? (s ? "" : d) + (a ? "" : ay(e, f, v)) + (o ? "" : oy(e, m, h, g, y)) : ny(r, (s ? "" : d) + (a ? "" : ry(f, !s, v)) + (o ? "" : iy(m, h, g, y)), n);
	}
}
function ey(e, t, n, r, i, a) {
	if (e) return Xv(e)({
		useUTC: i,
		renderMode: n,
		orderMode: r,
		markupStyleCreator: t,
		valueFormatter: e.valueFormatter
	}, e, 0, a);
}
function ty(e) {
	return {
		html: Kv[e],
		richText: qv[e]
	};
}
function ny(e, t, n) {
	var r = "<div style=\"clear:both\"></div>", i = "margin: " + n + "px 0 0", a = Wv(e);
	return "<div style=\"" + i + ";" + a + ";\">" + t + r + "</div>";
}
function ry(e, t, n) {
	var r = t ? "margin-left:2px" : "";
	return "<span style=\"" + n + ";" + r + "\">" + ft(e) + "</span>";
}
function iy(e, t, n, r) {
	var i = t ? "float:right;margin-left:" + (n ? "10px" : "20px") : "";
	return e = V(e) ? e : [e], "<span style=\"" + i + ";" + r + "\">" + L(e, function(e) {
		return ft(e);
	}).join("&nbsp;&nbsp;") + "</span>";
}
function ay(e, t, n) {
	return e.markupStyleCreator.wrapRichTextStyle(t, n);
}
function oy(e, t, n, r, i) {
	var a = [i], o = r ? 10 : 20;
	return n && a.push({
		padding: [
			0,
			0,
			0,
			o
		],
		align: "right"
	}), e.markupStyleCreator.wrapRichTextStyle(V(t) ? t.join("  ") : t, a);
}
function sy(e, t) {
	var n = e.getData().getItemVisual(t, "style")[e.visualDrawType];
	return qh(n);
}
function cy(e, t) {
	return e.get("padding") ?? (t === "richText" ? [8, 10] : 10);
}
var ly = function() {
	function e() {
		this.richTextStyles = {}, this._nextStyleNameId = ko();
	}
	return e.prototype._generateStyleName = function() {
		return "__EC_aUTo_" + this._nextStyleNameId++;
	}, e.prototype.makeTooltipMarker = function(e, t, n) {
		var r = n === "richText" ? this._generateStyleName() : null, i = Kh({
			color: t,
			type: e,
			renderMode: n,
			markerId: r
		});
		return U(i) ? i : (this.richTextStyles[r] = i.style, i.content);
	}, e.prototype.wrapRichTextStyle = function(e, t) {
		var n = {};
		V(t) ? I(t, function(e) {
			return M(n, e);
		}) : M(n, t);
		var r = this._generateStyleName();
		return this.richTextStyles[r] = n, "{" + r + "|" + e + "}";
	}, e;
}();
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/tooltip/seriesFormatTooltip.js
function uy(e) {
	var t = e.series, n = e.dataIndex, r = e.multipleSeries, i = t.getData(), a = i.mapDimensionsAll("defaultedTooltip"), o = a.length, s = t.getRawValue(n), c = V(s), l = sy(t, n), u, d, f, p;
	if (o > 1 || c && !o) {
		var m = dy(s, t, n, a, l);
		u = m.inlineValues, d = m.inlineValueTypes, f = m.blocks, p = m.inlineValues[0];
	} else if (o) {
		var h = i.getDimensionInfo(a[0]);
		p = u = sv(i, n, a[0]), d = h.type;
	} else p = u = c ? s[0] : s;
	var g = rs(t), _ = g && t.name || "", v = i.getName(n), y = r ? _ : v;
	return Jv("section", {
		header: _,
		noHeader: r || !g,
		sortParam: p,
		blocks: [Jv("nameValue", {
			markerType: "item",
			markerColor: l,
			name: y,
			noName: !ye(y),
			value: u,
			valueType: d,
			rawDataIndex: i.getRawIndex(n)
		})].concat(f || [])
	});
}
function dy(e, t, n, r, i) {
	var a = t.getData(), o = re(e, function(e, t, n) {
		var r = a.getDimensionInfo(n);
		return e ||= r && r.tooltip !== !1 && r.displayName != null;
	}, !1), s = [], c = [], l = [];
	r.length ? I(r, function(e) {
		u(sv(a, n, e), e);
	}) : I(e, u);
	function u(e, t) {
		var n = a.getDimensionInfo(t);
		!n || n.otherDims.tooltip === !1 || (o ? l.push(Jv("nameValue", {
			markerType: "subItem",
			markerColor: i,
			name: n.displayName,
			value: e,
			valueType: n.type
		})) : (s.push(e), c.push(n.type)));
	}
	return {
		inlineValues: s,
		inlineValueTypes: c,
		blocks: l
	};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/Series.js
var fy = X();
function py(e, t) {
	return e.getName(t) || e.getId(t);
}
var my = function(e) {
	i(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t._selectedDataIndicesMap = {}, t;
	}
	return t.prototype.init = function(e, t, n) {
		this.seriesIndex = this.componentIndex, this.dataTask = dv({
			count: _y,
			reset: vy
		}), this.dataTask.context = { model: this }, this.mergeDefaultAndTheme(e, n), (fy(this).sourceManager = new Bv(this)).prepareSource();
		var r = this.getInitialData(e, n);
		by(r, this), this.dataTask.context.data = r, fy(this).dataBeforeProcessed = r, hy(this), this._initSelectedMapFromData(r);
	}, t.prototype.mergeDefaultAndTheme = function(e, t) {
		var n = ug(this), r = n ? fg(e) : {}, i = this.subType;
		hg.hasClass(i) && (i += "Series"), j(e, t.getTheme().get(this.subType)), j(e, this.getDefaultOption()), Uo(e, "label", ["show"]), this.fillDataTextStyle(e.data), n && dg(e, r, n);
	}, t.prototype.mergeOption = function(e, t) {
		e = j(this.option, e, !0), this.fillDataTextStyle(e.data);
		var n = ug(this);
		n && dg(this.option, e, n);
		var r = fy(this).sourceManager;
		r.dirty(), r.prepareSource();
		var i = this.getInitialData(e, t);
		by(i, this), this.dataTask.dirty(), this.dataTask.context.data = i, fy(this).dataBeforeProcessed = i, hy(this), this._initSelectedMapFromData(i);
	}, t.prototype.fillDataTextStyle = function(e) {
		if (e && !ue(e)) for (var t = ["show"], n = 0; n < e.length; n++) e[n] && e[n].label && Uo(e[n], "label", t);
	}, t.prototype.getInitialData = function(e, t) {}, t.prototype.appendData = function(e) {
		this.getRawData().appendData(e.data);
	}, t.prototype.getData = function(e) {
		var t = Sy(this);
		if (t) {
			var n = t.context.data;
			return e == null || !n.getLinkedData ? n : n.getLinkedData(e);
		} else return fy(this).data;
	}, t.prototype.getAllData = function() {
		var e = this.getData();
		return e && e.getLinkedDataAll ? e.getLinkedDataAll() : [{ data: e }];
	}, t.prototype.setData = function(e) {
		var t = Sy(this);
		if (t) {
			var n = t.context;
			n.outputData = e, t !== this.dataTask && (n.data = e);
		}
		fy(this).data = e;
	}, t.prototype.getEncode = function() {
		var e = this.get("encode", !0);
		if (e) return K(e);
	}, t.prototype.getSourceManager = function() {
		return fy(this).sourceManager;
	}, t.prototype.getSource = function() {
		return this.getSourceManager().getSource();
	}, t.prototype.getRawData = function() {
		return fy(this).dataBeforeProcessed;
	}, t.prototype.getColorBy = function() {
		return this.get("colorBy") || "series";
	}, t.prototype.isColorBySeries = function() {
		return this.getColorBy() === "series";
	}, t.prototype.getBaseAxis = function() {
		var e = this.coordinateSystem;
		return e && e.getBaseAxis && e.getBaseAxis();
	}, t.prototype.indicesOfNearest = function(e, t, n, r) {
		var i = this.getData(), a = this.coordinateSystem, o = a && a.getAxis(e);
		if (!a || !o) return [];
		var s = o.dataToCoord(n);
		r ??= Infinity;
		for (var c = [], l = Infinity, u = -1, d = 0, f = i.getDimensionIndex(t), p = i.getStore(), m = 0, h = p.count(); m < h; m++) {
			var g = p.get(f, m), _ = s - o.dataToCoord(g), v = Math.abs(_);
			v <= r && ((v < l || v === l && _ >= 0 && u < 0) && (l = v, u = _, d = 0), _ === u && (c[d++] = m));
		}
		return c.length = d, c;
	}, t.prototype.formatTooltip = function(e, t, n) {
		return uy({
			series: this,
			dataIndex: e,
			multipleSeries: t
		});
	}, t.prototype.isAnimationEnabled = function() {
		var e = this.ecModel;
		if (o.node && !(e && e.ssr)) return !1;
		var t = this.getShallow("animation");
		return t && this.getData().count() > this.getShallow("animationThreshold") && (t = !1), !!t;
	}, t.prototype.restoreData = function() {
		this.dataTask.dirty();
	}, t.prototype.getColorFromPalette = function(e, t, n) {
		var r = this.ecModel, i = Lg.prototype.getColorFromPalette.call(this, e, t, n);
		return i ||= r.getColorFromPalette(e, t, n), i;
	}, t.prototype.coordDimToDataDim = function(e) {
		return this.getRawData().mapDimensionsAll(e);
	}, t.prototype.getProgressive = function() {
		return this.get("progressive");
	}, t.prototype.getProgressiveThreshold = function() {
		return this.get("progressiveThreshold");
	}, t.prototype.select = function(e, t) {
		this._innerSelect(this.getData(t), e);
	}, t.prototype.unselect = function(e, t) {
		var n = this.option.selectedMap;
		if (n) {
			var r = this.option.selectedMode, i = this.getData(t);
			if (r === "series" || n === "all") {
				this.option.selectedMap = {}, this._selectedDataIndicesMap = {};
				return;
			}
			for (var a = 0; a < e.length; a++) {
				var o = e[a], s = py(i, o);
				n[s] = !1, this._selectedDataIndicesMap[s] = -1;
			}
		}
	}, t.prototype.toggleSelect = function(e, t) {
		for (var n = [], r = 0; r < e.length; r++) n[0] = e[r], this.isSelected(e[r], t) ? this.unselect(n, t) : this.select(n, t);
	}, t.prototype.getSelectedDataIndices = function() {
		if (this.option.selectedMap === "all") return [].slice.call(this.getData().getIndices());
		for (var e = this._selectedDataIndicesMap, t = R(e), n = [], r = 0; r < t.length; r++) {
			var i = e[t[r]];
			i >= 0 && n.push(i);
		}
		return n;
	}, t.prototype.isSelected = function(e, t) {
		var n = this.option.selectedMap;
		if (!n) return !1;
		var r = this.getData(t);
		return (n === "all" || n[py(r, e)]) && !r.getItemModel(e).get(["select", "disabled"]);
	}, t.prototype.isUniversalTransitionEnabled = function() {
		if (this.__universalTransitionEnabled) return !0;
		var e = this.option.universalTransition;
		return e ? e === !0 ? !0 : e && e.enabled : !1;
	}, t.prototype._innerSelect = function(e, t) {
		var n, r, i = this.option, a = i.selectedMode, o = t.length;
		if (!(!a || !o)) {
			if (a === "series") i.selectedMap = "all";
			else if (a === "multiple") {
				W(i.selectedMap) || (i.selectedMap = {});
				for (var s = i.selectedMap, c = 0; c < o; c++) {
					var l = t[c], u = py(e, l);
					s[u] = !0, this._selectedDataIndicesMap[u] = e.getRawIndex(l);
				}
			} else if (a === "single" || a === !0) {
				var d = t[o - 1], u = py(e, d);
				i.selectedMap = (n = {}, n[u] = !0, n), this._selectedDataIndicesMap = (r = {}, r[u] = e.getRawIndex(d), r);
			}
		}
	}, t.prototype._initSelectedMapFromData = function(e) {
		if (!this.option.selectedMap) {
			var t = [];
			e.hasItemOption && e.each(function(n) {
				var r = e.getRawDataItem(n);
				r && r.selected && t.push(n);
			}), t.length > 0 && this._innerSelect(e, t);
		}
	}, t.registerClass = function(e) {
		return hg.registerClass(e);
	}, t.protoInitialize = function() {
		var e = t.prototype;
		e.type = "series.__base__", e.seriesIndex = 0, e.ignoreStyleOnData = !1, e.hasSymbolVisual = !1, e.defaultSymbol = "circle", e.visualStyleAccessPath = "itemStyle", e.visualDrawType = "fill";
	}(), t;
}(hg);
F(my, lv), F(my, Lg), Ws(my, hg);
function hy(e) {
	var t = e.name;
	rs(e) || (e.name = gy(e) || t);
}
function gy(e) {
	var t = e.getRawData(), n = t.mapDimensionsAll("seriesName"), r = [];
	return I(n, function(e) {
		var n = t.getDimensionInfo(e);
		n.displayName && r.push(n.displayName);
	}), r.join(" ");
}
function _y(e) {
	return e.model.getRawData().count();
}
function vy(e) {
	var t = e.model;
	return t.setData(t.getRawData().cloneShallow()), yy;
}
function yy(e, t) {
	t.outputData && e.end > t.outputData.count() && t.model.getRawData().cloneShallow(t.outputData);
}
function by(e, t) {
	I(De(e.CHANGABLE_METHODS, e.DOWNSAMPLE_METHODS), function(n) {
		e.wrapMethod(n, B(xy, t));
	});
}
function xy(e, t) {
	var n = Sy(e);
	return n && n.setOutputEnd((t || this).count()), t;
}
function Sy(e) {
	var t = (e.ecModel || {}).scheduler, n = t && t.getPipeline(e.uid);
	if (n) {
		var r = n.currentTask;
		if (r) {
			var i = r.agentStubMap;
			i && (r = i.get(e.uid));
		}
		return r;
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/view/Component.js
var Cy = function() {
	function e() {
		this.group = new Ra(), this.uid = Im("viewComponent");
	}
	return e.prototype.init = function(e, t) {}, e.prototype.render = function(e, t, n, r) {}, e.prototype.dispose = function(e, t) {}, e.prototype.updateView = function(e, t, n, r) {}, e.prototype.updateLayout = function(e, t, n, r) {}, e.prototype.updateVisual = function(e, t, n, r) {}, e.prototype.toggleBlurSeries = function(e, t, n) {}, e.prototype.eachRendered = function(e) {
		var t = this.group;
		t && t.traverse(e);
	}, e;
}();
Hs(Cy), Ys(Cy);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/helper/createRenderPlanner.js
function wy() {
	var e = X();
	return function(t) {
		var n = e(t), r = t.pipelineContext, i = !!n.large, a = !!n.progressiveRender, o = n.large = !!(r && r.large), s = n.progressiveRender = !!(r && r.progressiveRender);
		return (i !== o || a !== s) && "reset";
	};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/view/Chart.js
var Ty = X(), Ey = wy(), Dy = function() {
	function e() {
		this.group = new Ra(), this.uid = Im("viewChart"), this.renderTask = dv({
			plan: Ay,
			reset: jy
		}), this.renderTask.context = { view: this };
	}
	return e.prototype.init = function(e, t) {}, e.prototype.render = function(e, t, n, r) {}, e.prototype.highlight = function(e, t, n, r) {
		var i = e.getData(r && r.dataType);
		i && ky(i, r, "emphasis");
	}, e.prototype.downplay = function(e, t, n, r) {
		var i = e.getData(r && r.dataType);
		i && ky(i, r, "normal");
	}, e.prototype.remove = function(e, t) {
		this.group.removeAll();
	}, e.prototype.dispose = function(e, t) {}, e.prototype.updateView = function(e, t, n, r) {
		this.render(e, t, n, r);
	}, e.prototype.updateVisual = function(e, t, n, r) {
		this.render(e, t, n, r);
	}, e.prototype.eachRendered = function(e) {
		Yp(this.group, e);
	}, e.markUpdateMethod = function(e, t) {
		Ty(e).updateMethod = t;
	}, e.protoInitialize = function() {
		var t = e.prototype;
		t.type = "chart";
	}(), e;
}();
function Oy(e, t, n) {
	e && jd(e) && (t === "emphasis" ? od : sd)(e, n);
}
function ky(e, t, n) {
	var r = ss(e, t), i = t && t.highlightKey != null ? Md(t.highlightKey) : null;
	r == null ? e.eachItemGraphicEl(function(e) {
		Oy(e, n, i);
	}) : I(Ho(r), function(t) {
		Oy(e.getItemGraphicEl(t), n, i);
	});
}
Hs(Dy, ["dispose"]), Ys(Dy);
function Ay(e) {
	return Ey(e.model);
}
function jy(e) {
	var t = e.model, n = e.ecModel, r = e.api, i = e.payload, a = t.pipelineContext.progressiveRender, o = e.view, s = i && Ty(i).updateMethod, c = a ? "incrementalPrepareRender" : s && o[s] ? s : "render";
	return c !== "render" && o[c](t, n, r, i), My[c];
}
var My = {
	incrementalPrepareRender: { progress: function(e, t) {
		t.view.incrementalRender(e, t.model, t.ecModel, t.api, t.payload);
	} },
	render: {
		forceFirstProgress: !0,
		progress: function(e, t) {
			t.view.render(t.model, t.ecModel, t.api, t.payload);
		}
	}
}, Ny = "\0__throttleOriginMethod", Py = "\0__throttleRate", Fy = "\0__throttleType";
function Iy(e, t, n) {
	var r, i = 0, a = 0, o = null, s, c, l, u;
	t ||= 0;
	function d() {
		a = (/* @__PURE__ */ new Date()).getTime(), o = null, e.apply(c, l || []);
	}
	var f = function() {
		var e = [...arguments];
		r = (/* @__PURE__ */ new Date()).getTime(), c = this, l = e;
		var f = u || t, p = u || n;
		u = null, s = r - (p ? i : a) - f, clearTimeout(o), p ? o = setTimeout(d, f) : s >= 0 ? d() : o = setTimeout(d, -s), i = r;
	};
	return f.clear = function() {
		o &&= (clearTimeout(o), null);
	}, f.debounceNextCall = function(e) {
		u = e;
	}, f;
}
function Ly(e, t, n, r) {
	var i = e[t];
	if (i) {
		var a = i[Ny] || i, o = i[Fy];
		if (i[Py] !== n || o !== r) {
			if (n == null || !r) return e[t] = a;
			i = e[t] = Iy(a, n, r === "debounce"), i[Ny] = a, i[Fy] = r, i[Py] = n;
		}
		return i;
	}
}
function Ry(e, t) {
	var n = e[t];
	n && n[Ny] && (n.clear && n.clear(), e[t] = n[Ny]);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/visual/style.js
var zy = X(), By = {
	itemStyle: Xs(jm, !0),
	lineStyle: Xs(Om, !0)
}, Vy = {
	lineStyle: "stroke",
	itemStyle: "fill"
};
function Hy(e, t) {
	return e.visualStyleMapper || By[t] || (console.warn("Unknown style type '" + t + "'."), By.itemStyle);
}
function Uy(e, t) {
	return e.visualDrawType || Vy[t] || (console.warn("Unknown style type '" + t + "'."), "fill");
}
var Wy = {
	createOnAllSeries: !0,
	performRawSeries: !0,
	reset: function(e, t) {
		var n = e.getData(), r = e.visualStyleAccessPath || "itemStyle", i = e.getModel(r), a = Hy(e, r)(i), o = i.getShallow("decal");
		o && (n.setVisual("decal", o), o.dirty = !0);
		var s = Uy(e, r), c = a[s], l = H(c) ? c : null, u = a.fill === "auto" || a.stroke === "auto";
		if (!a[s] || l || u) {
			var d = e.getColorFromPalette(e.name, null, t.getSeriesCount());
			a[s] || (a[s] = d, n.setVisual("colorFromPalette", !0)), a.fill = a.fill === "auto" || H(a.fill) ? d : a.fill, a.stroke = a.stroke === "auto" || H(a.stroke) ? d : a.stroke;
		}
		if (n.setVisual("style", a), n.setVisual("drawType", s), !t.isSeriesFiltered(e) && l) return n.setVisual("colorFromPalette", !1), { dataEach: function(t, n) {
			var r = e.getDataParams(n), i = M({}, a);
			i[s] = l(r), t.setItemVisual(n, "style", i);
		} };
	}
}, Gy = new Pm(), Ky = {
	createOnAllSeries: !0,
	reset: function(e, t) {
		if (!e.ignoreStyleOnData) {
			var n = e.getData(), r = e.visualStyleAccessPath || "itemStyle", i = Hy(e, r), a = n.getVisual("drawType");
			return { dataEach: n.hasItemOption ? function(e, t) {
				var n = e.getRawDataItem(t);
				if (n && n[r]) {
					Gy.option = n[r];
					var o = i(Gy);
					M(e.ensureUniqueItemVisual(t, "style"), o), Gy.option.decal && (e.setItemVisual(t, "decal", Gy.option.decal), Gy.option.decal.dirty = !0), a in o && e.setItemVisual(t, "colorFromPalette", !1);
				}
			} : null };
		}
	}
}, qy = {
	performRawSeries: !0,
	overallReset: function(e) {
		var t = K();
		e.eachSeries(function(e) {
			if (!e.isColorBySeries()) {
				var n = e.type + "-" + e.getColorBy();
				zy(e).scope = t.get(n) || t.set(n, {});
			}
		}), e.eachSeries(function(e) {
			if (!e.isColorBySeries()) {
				var t = e.getRawData(), n = {}, r = e.getData(), i = zy(e).scope, a = Uy(e, e.visualStyleAccessPath || "itemStyle");
				r.each(function(e) {
					var t = r.getRawIndex(e);
					n[t] = e;
				}), t.each(function(o) {
					var s = n[o];
					if (r.getItemVisual(s, "colorFromPalette")) {
						var c = r.ensureUniqueItemVisual(s, "style"), l = t.getName(o) || o + "", u = t.count();
						c[a] = e.getColorFromPalette(l, i, u);
					}
				});
			}
		});
	}
}, Jy = Math.PI;
function Yy(e, t) {
	t ||= {}, N(t, {
		text: "loading",
		textColor: Q.color.primary,
		fontSize: 12,
		fontWeight: "normal",
		fontStyle: "normal",
		fontFamily: "sans-serif",
		maskColor: "rgba(255,255,255,0.8)",
		showSpinner: !0,
		color: Q.color.theme[0],
		spinnerRadius: 10,
		lineWidth: 5,
		zlevel: 0
	});
	var n = new Ra(), r = new Zl({
		style: { fill: t.maskColor },
		zlevel: t.zlevel,
		z: 1e4
	});
	n.add(r);
	var i = new nu({
		style: {
			text: t.text,
			fill: t.textColor,
			fontSize: t.fontSize,
			fontWeight: t.fontWeight,
			fontStyle: t.fontStyle,
			fontFamily: t.fontFamily
		},
		zlevel: t.zlevel,
		z: 10001
	}), a = new Zl({
		style: { fill: "none" },
		textContent: i,
		textConfig: {
			position: "right",
			distance: 10
		},
		zlevel: t.zlevel,
		z: 10001
	});
	n.add(a);
	var o;
	return t.showSpinner && (o = new Hf({
		shape: {
			startAngle: -Jy / 2,
			endAngle: -Jy / 2 + .1,
			r: t.spinnerRadius
		},
		style: {
			stroke: t.color,
			lineCap: "round",
			lineWidth: t.lineWidth
		},
		zlevel: t.zlevel,
		z: 10001
	}), o.animateShape(!0).when(1e3, { endAngle: Jy * 3 / 2 }).start("circularInOut"), o.animateShape(!0).when(1e3, { startAngle: Jy * 3 / 2 }).delay(300).start("circularInOut"), n.add(o)), n.resize = function() {
		var n = i.getBoundingRect().width, s = t.showSpinner ? t.spinnerRadius : 0, c = (e.getWidth() - s * 2 - (t.showSpinner && n ? 10 : 0) - n) / 2 - (t.showSpinner && n ? 0 : 5 + n / 2) + (t.showSpinner ? 0 : n / 2) + (n ? 0 : s), l = e.getHeight() / 2;
		t.showSpinner && o.setShape({
			cx: c,
			cy: l
		}), a.setShape({
			x: c - s,
			y: l - s,
			width: s * 2,
			height: s * 2
		}), r.setShape({
			x: 0,
			y: 0,
			width: e.getWidth(),
			height: e.getHeight()
		});
	}, n.resize(), n;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/core/Scheduler.js
var Xy = function() {
	function e(e, t, n, r) {
		this._stageTaskMap = K(), this.ecInstance = e, this.api = t, n = this._dataProcessorHandlers = n.slice(), r = this._visualHandlers = r.slice(), this._allHandlers = n.concat(r);
	}
	return e.prototype.restoreData = function(e, t) {
		e.restoreData(t), this._stageTaskMap.each(function(e) {
			var t = e.overallTask;
			t && t.dirty();
		});
	}, e.prototype.getPerformArgs = function(e, t) {
		if (e.__pipeline) {
			var n = this._pipelineMap.get(e.__pipeline.id), r = n.context, i = !t && n.progressiveEnabled && (!r || r.progressiveRender) && e.__idxInPipeline > n.blockIndex ? n.step : null, a = r && r.modDataCount;
			return {
				step: i,
				modBy: a == null ? null : Math.ceil(a / i),
				modDataCount: a
			};
		}
	}, e.prototype.getPipeline = function(e) {
		return this._pipelineMap.get(e);
	}, e.prototype.updateStreamModes = function(e, t) {
		var n = this._pipelineMap.get(e.uid);
		e.pipelineContext = n.context = e.__preparePipelineContext ? e.__preparePipelineContext(t, n) : Ps(e, t, n);
	}, e.prototype.restorePipelines = function(e, t) {
		var n = this, r = n._pipelineMap = K();
		t.eachSeries(function(t) {
			var i = e.painter.type === "canvas" && t.getProgressive(), a = t.uid;
			r.set(a, {
				id: a,
				head: null,
				tail: null,
				threshold: t.getProgressiveThreshold(),
				progressiveEnabled: i && !(t.preventIncremental && t.preventIncremental()),
				blockIndex: -1,
				step: Math.round(i || 700),
				count: 0
			}), n._pipe(t, t.dataTask);
		});
	}, e.prototype.prepareStageTasks = function() {
		var e = this._stageTaskMap, t = this.api.getModel(), n = this.api;
		I(this._allHandlers, function(r) {
			var i = e.get(r.uid) || e.set(r.uid, {});
			ve(!(r.reset && r.overallReset), ""), r.reset && this._createSeriesStageTask(r, i, t, n), r.overallReset && this._createOverallStageTask(r, i, t, n);
		}, this);
	}, e.prototype.prepareView = function(e, t, n, r) {
		var i = e.renderTask, a = i.context;
		a.model = t, a.ecModel = n, a.api = r, i.__block = !e.incrementalPrepareRender, this._pipe(t, i);
	}, e.prototype.performDataProcessorTasks = function(e, t) {
		this._performStageTasks(this._dataProcessorHandlers, e, t, { block: !0 });
	}, e.prototype.performVisualTasks = function(e, t, n) {
		this._performStageTasks(this._visualHandlers, e, t, n);
	}, e.prototype._performStageTasks = function(e, t, n, r) {
		r ||= {};
		var i = !1, a = this;
		I(e, function(e, s) {
			if (!(r.visualType && r.visualType !== e.visualType)) {
				var c = a._stageTaskMap.get(e.uid), l = c.seriesTaskMap, u = c.overallTask;
				if (u) {
					var d, f = u.agentStubMap;
					f.each(function(e) {
						o(r, e) && (e.dirty(), d = !0);
					}), d && u.dirty(), a.updatePayload(u, n);
					var p = a.getPerformArgs(u, r.block);
					f.each(function(e) {
						e.perform(p);
					}), u.perform(p) && (i = !0);
				} else l && l.each(function(s, c) {
					o(r, s) && s.dirty();
					var l = a.getPerformArgs(s, r.block);
					l.skip = !e.performRawSeries && t.isSeriesFiltered(s.context.model), a.updatePayload(s, n), s.perform(l) && (i = !0);
				});
			}
		});
		function o(e, t) {
			return e.setDirty && (!e.dirtyMap || e.dirtyMap.get(t.__pipeline.id));
		}
		this.unfinished = i || this.unfinished;
	}, e.prototype.performSeriesTasks = function(e) {
		var t;
		e.eachSeries(function(e) {
			t = e.dataTask.perform() || t;
		}), this.unfinished = t || this.unfinished;
	}, e.prototype.plan = function() {
		this._pipelineMap.each(function(e) {
			var t = e.tail;
			do {
				if (t.__block) {
					e.blockIndex = t.__idxInPipeline;
					break;
				}
				t = t.getUpstream();
			} while (t);
		});
	}, e.prototype.updatePayload = function(e, t) {
		t !== "remain" && (e.context.payload = t);
	}, e.prototype._createSeriesStageTask = function(e, t, n, r) {
		var i = this, a = t.seriesTaskMap, o = t.seriesTaskMap = K(), s = e.seriesType, c = e.getTargetSeries;
		e.createOnAllSeries ? n.eachRawSeries(l) : s ? n.eachRawSeriesByType(s, l) : c && c(n, r).each(l);
		function l(t) {
			var s = t.uid, c = o.set(s, a && a.get(s) || dv({
				plan: tb,
				reset: nb,
				count: ab
			}));
			c.context = {
				model: t,
				ecModel: n,
				api: r,
				useClearVisual: e.isVisual && !e.isLayout,
				plan: e.plan,
				reset: e.reset,
				scheduler: i
			}, i._pipe(t, c);
		}
	}, e.prototype._createOverallStageTask = function(e, t, n, r) {
		var i = this, a = t.overallTask = t.overallTask || dv({ reset: Zy });
		a.context = {
			ecModel: n,
			api: r,
			overallReset: e.overallReset,
			scheduler: i
		};
		var o = a.agentStubMap, s = a.agentStubMap = K(), c = e.seriesType, l = e.getTargetSeries, u = e.dirtyOnOverallProgress, d = !1;
		ve(!e.createOnAllSeries, ""), c ? n.eachRawSeriesByType(c, f) : l ? l(n, r).each(f) : I(n.getSeries(), f);
		function f(e) {
			var t = e.uid, n = s.set(t, o && o.get(t) || (d = !0, dv({
				reset: Qy,
				onDirty: eb
			})));
			n.context = {
				model: e,
				dirtyOnOverallProgress: u
			}, n.agent = a, n.__block = u, i._pipe(e, n);
		}
		d && a.dirty();
	}, e.prototype._pipe = function(e, t) {
		var n = e.uid, r = this._pipelineMap.get(n);
		!r.head && (r.head = t), r.tail && r.tail.pipe(t), r.tail = t, t.__idxInPipeline = r.count++, t.__pipeline = r;
	}, e.wrapStageHandler = function(e, t) {
		return H(e) && (e = {
			overallReset: e,
			seriesType: ob(e)
		}), e.uid = Im("stageHandler"), t && (e.visualType = t), e;
	}, e;
}();
function Zy(e) {
	e.overallReset(e.ecModel, e.api, e.payload);
}
function Qy(e) {
	return e.dirtyOnOverallProgress && $y;
}
function $y() {
	this.agent.dirty(), this.getDownstream().dirty();
}
function eb() {
	this.agent && this.agent.dirty();
}
function tb(e) {
	return e.plan ? e.plan(e.model, e.ecModel, e.api, e.payload) : null;
}
function nb(e) {
	e.useClearVisual && e.data.clearAllVisual();
	var t = e.resetDefines = Ho(e.reset(e.model, e.ecModel, e.api, e.payload));
	return t.length > 1 ? L(t, function(e, t) {
		return ib(t);
	}) : rb;
}
var rb = ib(0);
function ib(e) {
	return function(t, n) {
		var r = n.data, i = n.resetDefines[e];
		if (i && i.dataEach) for (var a = t.start; a < t.end; a++) i.dataEach(r, a);
		else i && i.progress && i.progress(t, r);
	};
}
function ab(e) {
	return e.data.count();
}
function ob(e) {
	lb = null;
	try {
		e(sb, cb);
	} catch {}
	return lb;
}
var sb = {}, cb = {}, lb;
ub(sb, qg), ub(cb, Du), sb.eachSeriesByType = sb.eachRawSeriesByType = function(e) {
	lb = e;
}, sb.eachComponent = function(e) {
	e.mainType === "series" && e.subType && (lb = e.subType);
};
function ub(e, t) {
	for (var n in t.prototype) e[n] = Ae;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/theme/dark.js
var $ = Q.darkColor, db = $.background, fb = function() {
	return {
		axisLine: { lineStyle: { color: $.axisLine } },
		splitLine: { lineStyle: { color: $.axisSplitLine } },
		splitArea: { areaStyle: { color: [$.backgroundTint, $.backgroundTransparent] } },
		minorSplitLine: { lineStyle: { color: $.axisMinorSplitLine } },
		axisLabel: { color: $.axisLabel },
		axisName: {}
	};
}, pb = {
	label: { color: $.secondary },
	itemStyle: { borderColor: $.borderTint },
	dividerLineStyle: { color: $.border }
}, mb = {
	darkMode: !0,
	color: $.theme,
	backgroundColor: db,
	axisPointer: {
		lineStyle: { color: $.border },
		crossStyle: { color: $.borderShade },
		label: { color: $.tertiary }
	},
	legend: {
		textStyle: { color: $.secondary },
		pageTextStyle: { color: $.tertiary }
	},
	textStyle: { color: $.secondary },
	title: {
		textStyle: { color: $.primary },
		subtextStyle: { color: $.quaternary }
	},
	toolbox: {
		iconStyle: { borderColor: $.accent50 },
		feature: { dataView: {
			backgroundColor: db,
			textColor: $.primary,
			textareaColor: $.background,
			textareaBorderColor: $.border,
			buttonColor: $.accent50,
			buttonTextColor: $.neutral00
		} }
	},
	tooltip: {
		backgroundColor: $.neutral20,
		defaultBorderColor: $.border,
		textStyle: { color: $.tertiary }
	},
	dataZoom: {
		borderColor: $.accent10,
		textStyle: { color: $.tertiary },
		brushStyle: { color: $.backgroundTint },
		handleStyle: {
			color: $.neutral00,
			borderColor: $.accent20
		},
		moveHandleStyle: { color: $.accent40 },
		emphasis: { handleStyle: { borderColor: $.accent50 } },
		dataBackground: {
			lineStyle: { color: $.accent30 },
			areaStyle: { color: $.accent20 }
		},
		selectedDataBackground: {
			lineStyle: { color: $.accent50 },
			areaStyle: { color: $.accent30 }
		}
	},
	visualMap: {
		textStyle: { color: $.secondary },
		handleStyle: { borderColor: $.neutral30 }
	},
	timeline: {
		lineStyle: { color: $.accent10 },
		label: { color: $.tertiary },
		controlStyle: {
			color: $.accent30,
			borderColor: $.accent30
		}
	},
	calendar: {
		itemStyle: {
			color: $.neutral00,
			borderColor: $.neutral20
		},
		dayLabel: { color: $.tertiary },
		monthLabel: { color: $.secondary },
		yearLabel: { color: $.secondary }
	},
	matrix: {
		x: pb,
		y: pb,
		backgroundColor: { borderColor: $.axisLine },
		body: { itemStyle: { borderColor: $.borderTint } }
	},
	timeAxis: fb(),
	logAxis: fb(),
	valueAxis: fb(),
	categoryAxis: fb(),
	line: { symbol: "circle" },
	graph: { color: $.theme },
	gauge: {
		title: { color: $.secondary },
		axisLine: { lineStyle: { color: [[1, $.neutral05]] } },
		axisLabel: { color: $.axisLabel },
		detail: { color: $.primary }
	},
	candlestick: { itemStyle: {
		color: "#f64e56",
		color0: "#54ea92",
		borderColor: "#f64e56",
		borderColor0: "#54ea92"
	} },
	funnel: { itemStyle: { borderColor: $.background } },
	radar: function() {
		var e = fb();
		return e.axisName = { color: $.axisLabel }, e.axisLine.lineStyle.color = $.neutral20, e;
	}(),
	treemap: { breadcrumb: {
		itemStyle: {
			color: $.neutral20,
			textStyle: { color: $.secondary }
		},
		emphasis: { itemStyle: { color: $.neutral30 } }
	} },
	sunburst: { itemStyle: { borderColor: $.background } },
	map: {
		itemStyle: {
			borderColor: $.border,
			areaColor: $.neutral10
		},
		label: { color: $.tertiary },
		emphasis: {
			label: { color: $.primary },
			itemStyle: { areaColor: $.highlight }
		},
		select: {
			label: { color: $.primary },
			itemStyle: { areaColor: $.highlight }
		}
	},
	geo: {
		itemStyle: {
			borderColor: $.border,
			areaColor: $.neutral10
		},
		emphasis: {
			label: { color: $.primary },
			itemStyle: { areaColor: $.highlight }
		},
		select: {
			label: { color: $.primary },
			itemStyle: { color: $.highlight }
		}
	}
};
mb.categoryAxis.splitLine.show = !1;
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/ECEventProcessor.js
var hb = function() {
	function e() {}
	return e.prototype.normalizeQuery = function(e) {
		var t = {}, n = {}, r = {};
		if (U(e)) {
			var i = zs(e);
			t.mainType = i.main || null, t.subType = i.sub || null;
		} else {
			var a = [
				"Index",
				"Name",
				"Id"
			], o = {
				name: 1,
				dataIndex: 1,
				dataType: 1
			};
			I(e, function(e, i) {
				for (var s = !1, c = 0; c < a.length; c++) {
					var l = a[c], u = i.lastIndexOf(l);
					if (u > 0 && u === i.length - l.length) {
						var d = i.slice(0, u);
						d !== "data" && (t.mainType = d, t[l.toLowerCase()] = e, s = !0);
					}
				}
				o.hasOwnProperty(i) && (n[i] = e, s = !0), s || (r[i] = e);
			});
		}
		return {
			cptQuery: t,
			dataQuery: n,
			otherQuery: r
		};
	}, e.prototype.filter = function(e, t) {
		var n = this.eventInfo;
		if (!n) return !0;
		var r = n.targetEl, i = n.packedEvent, a = n.model, o = n.view;
		if (!a || !o) return !0;
		var s = t.cptQuery, c = t.dataQuery;
		return l(s, a, "mainType") && l(s, a, "subType") && l(s, a, "index", "componentIndex") && l(s, a, "name") && l(s, a, "id") && l(c, i, "name") && l(c, i, "dataIndex") && l(c, i, "dataType") && (!o.filterForExposedEvent || o.filterForExposedEvent(e, t.otherQuery, r, i));
		function l(e, t, n, r) {
			return e[n] == null || t[r || n] === e[n];
		}
	}, e.prototype.afterTrigger = function() {
		this.eventInfo = null;
	}, e;
}(), gb = [
	"symbol",
	"symbolSize",
	"symbolRotate",
	"symbolOffset"
], _b = gb.concat(["symbolKeepAspect"]), vb = {
	createOnAllSeries: !0,
	performRawSeries: !0,
	reset: function(e, t) {
		var n = e.getData();
		if (e.legendIcon && n.setVisual("legendIcon", e.legendIcon), !e.hasSymbolVisual) return;
		for (var r = {}, i = {}, a = !1, o = 0; o < gb.length; o++) {
			var s = gb[o], c = e.get(s);
			H(c) ? (a = !0, i[s] = c) : r[s] = c;
		}
		if (r.symbol = r.symbol || e.defaultSymbol, n.setVisual(M({
			legendIcon: e.legendIcon || r.symbol,
			symbolKeepAspect: e.get("symbolKeepAspect")
		}, r)), t.isSeriesFiltered(e)) return;
		var l = R(i);
		function u(t, n) {
			for (var r = e.getRawValue(n), a = e.getDataParams(n), o = 0; o < l.length; o++) {
				var s = l[o];
				t.setItemVisual(n, s, i[s](r, a));
			}
		}
		return { dataEach: a ? u : null };
	}
}, yb = {
	createOnAllSeries: !0,
	performRawSeries: !0,
	reset: function(e, t) {
		if (!e.hasSymbolVisual || t.isSeriesFiltered(e)) return;
		var n = e.getData();
		function r(e, t) {
			for (var n = e.getItemModel(t), r = 0; r < _b.length; r++) {
				var i = _b[r], a = n.getShallow(i, !0);
				a != null && e.setItemVisual(t, i, a);
			}
		}
		return { dataEach: n.hasItemOption ? r : null };
	}
};
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/visual/helper.js
function bb(e, t, n) {
	switch (n) {
		case "color": return e.getItemVisual(t, "style")[e.getVisual("drawType")];
		case "opacity": return e.getItemVisual(t, "style").opacity;
		case "symbol":
		case "symbolSize":
		case "liftZ": return e.getItemVisual(t, n);
		default:
	}
}
function xb(e, t) {
	switch (t) {
		case "color": return e.getVisual("style")[e.getVisual("drawType")];
		case "opacity": return e.getVisual("style").opacity;
		case "symbol":
		case "symbolSize":
		case "liftZ": return e.getVisual(t);
		default:
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/legacy/dataSelectAction.js
function Sb(e, t, n, r, i) {
	var a = e + t;
	n.isSilent(a) || r.eachComponent({
		mainType: "series",
		subType: "pie"
	}, function(e) {
		for (var t = e.seriesIndex, r = e.option.selectedMap, o = i.selected, s = 0; s < o.length; s++) if (o[s].seriesIndex === t) {
			var c = e.getData(), l = ss(c, i.fromActionPayload);
			n.trigger(a, {
				type: a,
				seriesId: e.id,
				name: V(l) ? c.getName(l[0]) : c.getName(l),
				selected: U(r) ? r : M({}, r)
			});
		}
	});
}
function Cb(e, t, n) {
	e.on("selectchanged", function(e) {
		var r = n.getModel();
		e.isFromClick ? (Sb("map", "selectchanged", t, r, e), Sb("pie", "selectchanged", t, r, e)) : e.fromAction === "select" ? (Sb("map", "selected", t, r, e), Sb("pie", "selected", t, r, e)) : e.fromAction === "unselect" && (Sb("map", "unselected", t, r, e), Sb("pie", "unselected", t, r, e));
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/event.js
function wb(e, t, n) {
	for (var r; e && !(t(e) && (r = e, n));) e = e.__hostTarget || e.parent;
	return r;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/core/lifecycle.js
var Tb = new Qe(), Eb = {};
function Db(e, t) {
	Eb[e] = t;
}
function Ob(e) {
	return Eb[e];
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/custom/customSeriesRegister.js
var kb = {};
function Ab(e, t) {
	kb[e] = t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/cycleCache.js
var jb = X();
function Mb(e) {
	jb(e).prepare = {};
}
function Nb(e) {
	jb(e).fullUpdate = {};
}
function Pb(e) {
	return jb(e).prepare;
}
function Fb(e) {
	return jb(e).fullUpdate;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/core/WeakMap.js
var Ib = Math.round(Math.random() * 9), Lb = typeof Object.defineProperty == "function", Rb = function() {
	function e() {
		this._id = "__ec_inner_" + Ib++;
	}
	return e.prototype.get = function(e) {
		return this._guard(e)[this._id];
	}, e.prototype.set = function(e, t) {
		var n = this._guard(e);
		return Lb ? Object.defineProperty(n, this._id, {
			value: t,
			enumerable: !1,
			configurable: !0
		}) : n[this._id] = t, this;
	}, e.prototype.delete = function(e) {
		return this.has(e) ? (delete this._guard(e)[this._id], !0) : !1;
	}, e.prototype.has = function(e) {
		return !!this._guard(e)[this._id];
	}, e.prototype._guard = function(e) {
		if (e !== Object(e)) throw TypeError("Value of WeakMap is not a non-null object.");
		return e;
	}, e;
}(), zb = Ll.extend({
	type: "triangle",
	shape: {
		cx: 0,
		cy: 0,
		width: 0,
		height: 0
	},
	buildPath: function(e, t) {
		var n = t.cx, r = t.cy, i = t.width / 2, a = t.height / 2;
		e.moveTo(n, r - a), e.lineTo(n + i, r + a), e.lineTo(n - i, r + a), e.closePath();
	}
}), Bb = {
	line: If,
	rect: Zl,
	roundRect: Zl,
	square: Zl,
	circle: of,
	diamond: Ll.extend({
		type: "diamond",
		shape: {
			cx: 0,
			cy: 0,
			width: 0,
			height: 0
		},
		buildPath: function(e, t) {
			var n = t.cx, r = t.cy, i = t.width / 2, a = t.height / 2;
			e.moveTo(n, r - a), e.lineTo(n + i, r), e.lineTo(n, r + a), e.lineTo(n - i, r), e.closePath();
		}
	}),
	pin: Ll.extend({
		type: "pin",
		shape: {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		},
		buildPath: function(e, t) {
			var n = t.x, r = t.y, i = t.width / 5 * 3, a = Math.max(i, t.height), o = i / 2, s = o * o / (a - o), c = r - a + o + s, l = Math.asin(s / o), u = Math.cos(l) * o, d = Math.sin(l), f = Math.cos(l), p = o * .6, m = o * .7;
			e.moveTo(n - u, c + s), e.arc(n, c, o, Math.PI - l, Math.PI * 2 + l), e.bezierCurveTo(n + u - d * p, c + s + f * p, n, r - m, n, r), e.bezierCurveTo(n, r - m, n - u + d * p, c + s + f * p, n - u, c + s), e.closePath();
		}
	}),
	arrow: Ll.extend({
		type: "arrow",
		shape: {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		},
		buildPath: function(e, t) {
			var n = t.height, r = t.width, i = t.x, a = t.y, o = r / 3 * 2;
			e.moveTo(i, a), e.lineTo(i + o, a + n), e.lineTo(i, a + n / 4 * 3), e.lineTo(i - o, a + n), e.lineTo(i, a), e.closePath();
		}
	}),
	triangle: zb
}, Vb = {
	line: function(e, t, n, r, i) {
		i.x1 = e, i.y1 = t + r / 2, i.x2 = e + n, i.y2 = t + r / 2;
	},
	rect: function(e, t, n, r, i) {
		i.x = e, i.y = t, i.width = n, i.height = r;
	},
	roundRect: function(e, t, n, r, i) {
		i.x = e, i.y = t, i.width = n, i.height = r, i.r = Math.min(n, r) / 4;
	},
	square: function(e, t, n, r, i) {
		var a = Math.min(n, r);
		i.x = e, i.y = t, i.width = a, i.height = a;
	},
	circle: function(e, t, n, r, i) {
		i.cx = e + n / 2, i.cy = t + r / 2, i.r = Math.min(n, r) / 2;
	},
	diamond: function(e, t, n, r, i) {
		i.cx = e + n / 2, i.cy = t + r / 2, i.width = n, i.height = r;
	},
	pin: function(e, t, n, r, i) {
		i.x = e + n / 2, i.y = t + r / 2, i.width = n, i.height = r;
	},
	arrow: function(e, t, n, r, i) {
		i.x = e + n / 2, i.y = t + r / 2, i.width = n, i.height = r;
	},
	triangle: function(e, t, n, r, i) {
		i.cx = e + n / 2, i.cy = t + r / 2, i.width = n, i.height = r;
	}
}, Hb = {};
I(Bb, function(e, t) {
	Hb[t] = new e();
});
var Ub = Ll.extend({
	type: "symbol",
	shape: {
		symbolType: "",
		x: 0,
		y: 0,
		width: 0,
		height: 0
	},
	calculateTextPosition: function(e, t, n) {
		var r = ba(e, t, n), i = this.shape;
		return i && i.symbolType === "pin" && t.position === "inside" && (r.y = n.y + n.height * .4), r;
	},
	buildPath: function(e, t, n) {
		var r = t.symbolType;
		if (r !== "none") {
			var i = Hb[r];
			i ||= (r = "rect", Hb[r]), Vb[r](t.x, t.y, t.width, t.height, i.shape), i.buildPath(e, i.shape, n);
		}
	}
});
function Wb(e, t) {
	if (this.type !== "image") {
		var n = this.style;
		this.__isEmptyBrush ? (n.stroke = e, n.fill = t || Q.color.neutral00, n.lineWidth = 2) : this.shape.symbolType === "line" ? n.stroke = e : n.fill = e, this.markRedraw();
	}
}
function Gb(e, t, n, r, i, a, o) {
	var s = e.indexOf("empty") === 0;
	s && (e = e.substr(5, 1).toLowerCase() + e.substr(6));
	var c = e.indexOf("image://") === 0 ? wp(e.slice(8), new q(t, n, r, i), o ? "center" : "cover") : e.indexOf("path://") === 0 ? Cp(e.slice(7), {}, new q(t, n, r, i), o ? "center" : "cover") : new Ub({ shape: {
		symbolType: e,
		x: t,
		y: n,
		width: r,
		height: i
	} });
	return c.__isEmptyBrush = s, c.setColor = Wb, a && c.setColor(a), c;
}
function Kb(e) {
	return V(e) || (e = [+e, +e]), [e[0] || 0, e[1] || 0];
}
function qb(e, t) {
	if (e != null) return V(e) || (e = [e, e]), [lo(e[0], t[0]) || 0, lo(G(e[1], e[0]), t[1]) || 0];
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/canvas/helper.js
function Jb(e) {
	return isFinite(e);
}
function Yb(e, t, n) {
	var r = t.x == null ? 0 : t.x, i = t.x2 == null ? 1 : t.x2, a = t.y == null ? 0 : t.y, o = t.y2 == null ? 0 : t.y2;
	return t.global || (r = r * n.width + n.x, i = i * n.width + n.x, a = a * n.height + n.y, o = o * n.height + n.y), r = Jb(r) ? r : 0, i = Jb(i) ? i : 1, a = Jb(a) ? a : 0, o = Jb(o) ? o : 0, e.createLinearGradient(r, a, i, o);
}
function Xb(e, t, n) {
	var r = n.width, i = n.height, a = Math.min(r, i), o = t.x == null ? .5 : t.x, s = t.y == null ? .5 : t.y, c = t.r == null ? .5 : t.r;
	return t.global || (o = o * r + n.x, s = s * i + n.y, c *= a), o = Jb(o) ? o : .5, s = Jb(s) ? s : .5, c = c >= 0 && Jb(c) ? c : .5, e.createRadialGradient(o, s, 0, o, s, c);
}
function Zb(e, t, n) {
	for (var r = t.type === "radial" ? Xb(e, t, n) : Yb(e, t, n), i = t.colorStops, a = 0; a < i.length; a++) r.addColorStop(i[a].offset, i[a].color);
	return r;
}
function Qb(e, t) {
	if (e === t || !e && !t) return !1;
	if (!e || !t || e.length !== t.length) return !0;
	for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !0;
	return !1;
}
function $b(e) {
	return parseInt(e, 10);
}
function ex(e, t, n) {
	var r = ["width", "height"][t], i = ["clientWidth", "clientHeight"][t], a = ["paddingLeft", "paddingTop"][t], o = ["paddingRight", "paddingBottom"][t];
	if (n[r] != null && n[r] !== "auto") return parseFloat(n[r]);
	var s = document.defaultView.getComputedStyle(e);
	return (e[i] || $b(s[r]) || $b(e.style[r])) - ($b(s[a]) || 0) - ($b(s[o]) || 0) || 0;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/canvas/dashStyle.js
function tx(e, t) {
	return !e || e === "solid" || !(t > 0) ? null : e === "dashed" ? [4 * t, 2 * t] : e === "dotted" ? [t] : ce(e) ? [e] : V(e) ? e : null;
}
function nx(e) {
	var t = e.style, n = t.lineDash && t.lineWidth > 0 && tx(t.lineDash, t.lineWidth), r = t.lineDashOffset;
	if (n) {
		var i = t.strokeNoScale && e.getLineScale ? e.getLineScale() : 1;
		i && i !== 1 && (n = L(n, function(e) {
			return e / i;
		}), r /= i);
	}
	return [n, r];
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/canvas/graphic.js
var rx = new fl(!0);
function ix(e) {
	var t = e.stroke;
	return !(t == null || t === "none" || !(e.lineWidth > 0));
}
function ax(e) {
	return typeof e == "string" && e !== "none";
}
function ox(e) {
	var t = e.fill;
	return t != null && t !== "none";
}
function sx(e, t) {
	if (t.fillOpacity != null && t.fillOpacity !== 1) {
		var n = e.globalAlpha;
		e.globalAlpha = t.fillOpacity * t.opacity, e.fill(), e.globalAlpha = n;
	} else e.fill();
}
function cx(e, t) {
	if (t.strokeOpacity != null && t.strokeOpacity !== 1) {
		var n = e.globalAlpha;
		e.globalAlpha = t.strokeOpacity * t.opacity, e.stroke(), e.globalAlpha = n;
	} else e.stroke();
}
function lx(e, t, n) {
	var r = tc(t.image, t.__image, n);
	if (rc(r)) {
		var i = e.createPattern(r, t.repeat || "repeat");
		if (typeof DOMMatrix == "function" && i && i.setTransform) {
			var a = new DOMMatrix();
			a.translateSelf(t.x || 0, t.y || 0), a.rotateSelf(0, 0, (t.rotation || 0) * je), a.scaleSelf(t.scaleX || 1, t.scaleY || 1), i.setTransform(a);
		}
		return i;
	}
}
function ux(e, t, n, r, i) {
	var a, o = ix(n), s = ox(n), c = n.strokePercent, l = c < 1, u = !t.path;
	(!t.silent || l) && u && t.createPathProxy();
	var d = t.path || rx, f = t.__dirty;
	if (!r) {
		var p = n.fill, m = n.stroke, h = s && !!p.colorStops, g = o && !!m.colorStops, _ = s && !!p.image, v = o && !!m.image, y = void 0, b = void 0, x = void 0, S = void 0, C = void 0;
		(h || g) && (C = t.getBoundingRect()), h && (y = f ? Zb(e, p, C) : t.__canvasFillGradient, t.__canvasFillGradient = y), g && (b = f ? Zb(e, m, C) : t.__canvasStrokeGradient, t.__canvasStrokeGradient = b), _ && (x = f || !t.__canvasFillPattern ? lx(e, p, t) : t.__canvasFillPattern, t.__canvasFillPattern = x), v && (S = f || !t.__canvasStrokePattern ? lx(e, m, t) : t.__canvasStrokePattern, t.__canvasStrokePattern = S), h ? e.fillStyle = y : _ && (x ? e.fillStyle = x : s = !1), g ? e.strokeStyle = b : v && (S ? e.strokeStyle = S : o = !1);
	}
	var w = t.getGlobalScale();
	d.setScale(w[0], w[1], t.segmentIgnoreThreshold);
	var T, E;
	e.setLineDash && n.lineDash && (a = nx(t), T = a[0], E = a[1]);
	var D = !0;
	(u || f & 4) && (d.setDPR(e.dpr), l ? d.setContext(null) : (d.setContext(e), D = !1), d.reset(), t.buildPath(d, t.shape, r), d.toStatic(), t.pathUpdated()), D && d.rebuildPath(e, l ? c : 1), T && (e.setLineDash(T), e.lineDashOffset = E), r ? (i.batchFill = s, i.batchStroke = o) : n.strokeFirst ? (o && cx(e, n), s && sx(e, n)) : (s && sx(e, n), o && cx(e, n)), T && e.setLineDash([]);
}
function dx(e, t, n) {
	var r = t.__image = tc(n.image, t.__image, t, t.onload);
	if (!(!r || !rc(r))) {
		var i = n.x || 0, a = n.y || 0, o = t.getWidth(), s = t.getHeight(), c = r.width / r.height;
		if (o == null && s != null ? o = s * c : s == null && o != null ? s = o / c : o == null && s == null && (o = r.width, s = r.height), n.sWidth && n.sHeight) {
			var l = n.sx || 0, u = n.sy || 0;
			e.drawImage(r, l, u, n.sWidth, n.sHeight, i, a, o, s);
		} else if (n.sx && n.sy) {
			var l = n.sx, u = n.sy, d = o - l, f = s - u;
			e.drawImage(r, l, u, d, f, i, a, o, s);
		} else e.drawImage(r, i, a, o, s);
	}
}
function fx(e, t, n) {
	var r, i = n.text;
	if (i != null && (i += ""), i) {
		e.font = n.font || "12px sans-serif", e.textAlign = n.textAlign, e.textBaseline = n.textBaseline;
		var a = void 0, o = void 0;
		e.setLineDash && n.lineDash && (r = nx(t), a = r[0], o = r[1]), a && (e.setLineDash(a), e.lineDashOffset = o), n.strokeFirst ? (ix(n) && e.strokeText(i, n.x, n.y), ox(n) && e.fillText(i, n.x, n.y)) : (ox(n) && e.fillText(i, n.x, n.y), ix(n) && e.strokeText(i, n.x, n.y)), a && e.setLineDash([]);
	}
}
var px = [
	"shadowBlur",
	"shadowOffsetX",
	"shadowOffsetY"
], mx = [
	["lineCap", "butt"],
	["lineJoin", "miter"],
	["miterLimit", 10]
];
function hx(e, t, n, r, i) {
	var a = !1;
	if (!r && (n ||= {}, t === n)) return !1;
	if (r || t.opacity !== n.opacity) {
		Dx(e, i), a = !0;
		var o = Math.max(Math.min(t.opacity, 1), 0);
		e.globalAlpha = isNaN(o) ? Dc.opacity : o;
	}
	(r || t.blend !== n.blend) && (a ||= (Dx(e, i), !0), e.globalCompositeOperation = t.blend || Dc.blend);
	for (var s = 0; s < px.length; s++) {
		var c = px[s];
		(r || t[c] !== n[c]) && (a ||= (Dx(e, i), !0), e[c] = e.dpr * (t[c] || 0));
	}
	return (r || t.shadowColor !== n.shadowColor) && (a ||= (Dx(e, i), !0), e.shadowColor = t.shadowColor || Dc.shadowColor), a;
}
function gx(e, t, n, r, i) {
	var a = t.style, o = r ? null : n && n.style || {};
	if (a === o) return !1;
	var s = hx(e, a, o, r, i);
	if ((r || a.fill !== o.fill) && (s ||= (Dx(e, i), !0), ax(a.fill) && (e.fillStyle = a.fill)), (r || a.stroke !== o.stroke) && (s ||= (Dx(e, i), !0), ax(a.stroke) && (e.strokeStyle = a.stroke)), (r || a.opacity !== o.opacity) && (s ||= (Dx(e, i), !0), e.globalAlpha = a.opacity == null ? 1 : a.opacity), t.hasStroke()) {
		var c = a.lineWidth / (a.strokeNoScale && t.getLineScale ? t.getLineScale() : 1);
		e.lineWidth !== c && (s ||= (Dx(e, i), !0), e.lineWidth = c);
	}
	for (var l = 0; l < mx.length; l++) {
		var u = mx[l], d = u[0];
		(r || a[d] !== o[d]) && (s ||= (Dx(e, i), !0), e[d] = a[d] || u[1]);
	}
	return s;
}
function _x(e, t, n, r, i) {
	return hx(e, t.style, n && n.style, r, i);
}
function vx(e, t) {
	var n = t.transform, r = e.dpr || 1;
	n ? e.setTransform(r * n[0], r * n[1], r * n[2], r * n[3], r * n[4], r * n[5]) : e.setTransform(r, 0, 0, r, 0, 0);
}
function yx(e, t, n) {
	for (var r = !1, i = 0; i < e.length; i++) {
		var a = e[i];
		r ||= a.isZeroArea(), vx(t, a), t.beginPath(), a.buildPath(t, a.shape), t.clip();
	}
	n.allClipped = r;
}
function bx(e, t) {
	return e && t ? e[0] !== t[0] || e[1] !== t[1] || e[2] !== t[2] || e[3] !== t[3] || e[4] !== t[4] || e[5] !== t[5] : !(!e && !t);
}
var xx = 1, Sx = 2, Cx = 3, Tx = 4;
function Ex(e) {
	var t = ox(e), n = ix(e);
	return !(e.lineDash || !(t ^ +n) || t && typeof e.fill != "string" || n && typeof e.stroke != "string" || e.strokePercent < 1 || e.strokeOpacity < 1 || e.fillOpacity < 1);
}
function Dx(e, t) {
	t.batchFill && (t.batchFill = !1, e.fill()), t.batchStroke && (t.batchStroke = !1, e.stroke());
}
function Ox(e, t) {
	var n = {
		inHover: !1,
		viewWidth: 0,
		viewHeight: 0,
		beforeBrushParam: {}
	};
	kx(e, t, n), Ax(e, n);
}
function kx(e, t, n) {
	var r = t.transform;
	if (!t.shouldBePainted(n.viewWidth, n.viewHeight, !1, !1)) {
		t.__dirty &= -2, t.__isRendered = !1;
		return;
	}
	var i = t.__clipPaths, a = n.prevElClipPaths, o = t.style, s = !1, c = !1;
	if ((!a || Qb(i, a)) && (a && (Dx(e, n), e.restore(), c = s = !0, n.prevElClipPaths = null, n.allClipped = !1, n.prevEl = null), i && i.length && (Dx(e, n), e.save(), yx(i, e, n), s = !0, n.prevElClipPaths = i)), n.allClipped) {
		t.__dirty &= -2, t.__isRendered = !1;
		return;
	}
	t.beforeBrush && t.beforeBrush(n.beforeBrushParam), t.innerBeforeBrush();
	var l = n.prevEl;
	l || (c = s = !0);
	var u = t instanceof Ll && t.autoBatch && Ex(o);
	s || bx(r, l.transform) ? (Dx(e, n), vx(e, t)) : u || Dx(e, n), t instanceof Ll ? (n.lastDrawType !== xx && (c = !0, n.lastDrawType = xx), gx(e, t, l, c, n), (!u || !n.batchFill && !n.batchStroke) && e.beginPath(), ux(e, t, o, u, n)) : t instanceof zl ? (n.lastDrawType !== Cx && (c = !0, n.lastDrawType = Cx), gx(e, t, l, c, n), fx(e, t, o)) : t instanceof Ul ? (n.lastDrawType !== Sx && (c = !0, n.lastDrawType = Sx), _x(e, t, l, c, n), dx(e, t, o)) : t.getTemporalDisplayables && (n.lastDrawType !== Tx && (c = !0, n.lastDrawType = Tx), jx(e, t, n)), t.innerAfterBrush(), t.afterBrush && (u && Dx(e, n), t.afterBrush()), n.prevEl = t, t.__dirty = 0, t.__isRendered = !0;
}
function Ax(e, t) {
	Dx(e, t), t.prevElClipPaths && e.restore();
}
function jx(e, t, n) {
	var r = t.getDisplayables(), i = t.getTemporalDisplayables();
	e.save();
	var a = {
		prevElClipPaths: null,
		prevEl: null,
		allClipped: !1,
		viewWidth: n.viewWidth,
		viewHeight: n.viewHeight,
		inHover: n.inHover,
		beforeBrushParam: {}
	}, o, s;
	for (o = t.getCursor(), s = r.length; o < s; o++) {
		var c = r[o];
		c.beforeBrush && c.beforeBrush(n.beforeBrushParam), c.innerBeforeBrush(), kx(e, c, a), c.innerAfterBrush(), c.afterBrush && c.afterBrush(), a.prevEl = c;
	}
	Ax(e, a);
	for (var l = 0, u = i.length; l < u; l++) {
		var c = i[l];
		c.beforeBrush && c.beforeBrush(n.beforeBrushParam), c.innerBeforeBrush(), kx(e, c, a), c.innerAfterBrush(), c.afterBrush && c.afterBrush(), a.prevEl = c;
	}
	Ax(e, a), t.clearTemporalDisplayables(), t.notClear = !0, e.restore();
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/decal.js
var Mx = new Rb(), Nx = new lr(100), Px = [
	"symbol",
	"symbolSize",
	"symbolKeepAspect",
	"color",
	"backgroundColor",
	"dashArrayX",
	"dashArrayY",
	"maxTileWidth",
	"maxTileHeight"
];
function Fx(e, t) {
	if (e === "none") return null;
	var n = t.getDevicePixelRatio(), r = t.getZr(), i = r.painter.type === "svg";
	e.dirty && Mx.delete(e);
	var a = Mx.get(e);
	if (a) return a;
	var o = N(e, {
		symbol: "rect",
		symbolSize: 1,
		symbolKeepAspect: !0,
		color: "rgba(0, 0, 0, 0.2)",
		backgroundColor: null,
		dashArrayX: 5,
		dashArrayY: 5,
		rotation: 0,
		maxTileWidth: 512,
		maxTileHeight: 512
	});
	o.backgroundColor === "none" && (o.backgroundColor = null);
	var s = { repeat: "repeat" };
	return c(s), s.rotation = o.rotation, s.scaleX = s.scaleY = i ? 1 : 1 / n, Mx.set(e, s), e.dirty = !1, s;
	function c(e) {
		for (var t = [n], a = !0, s = 0; s < Px.length; ++s) {
			var c = o[Px[s]];
			if (c != null && !V(c) && !U(c) && !ce(c) && typeof c != "boolean") {
				a = !1;
				break;
			}
			t.push(c);
		}
		var l;
		if (a) {
			l = t.join(",") + (i ? "-svg" : "");
			var u = Nx.get(l);
			u && (i ? e.svgElement = u : e.image = u);
		}
		var d = Lx(o.dashArrayX), f = Rx(o.dashArrayY), p = Ix(o.symbol), h = zx(d), g = Bx(f), _ = !i && m.createCanvas(), v = i && {
			tag: "g",
			attrs: {},
			key: "dcl",
			children: []
		}, y = x(), b;
		_ && (_.width = y.width * n, _.height = y.height * n, b = _.getContext("2d")), S(), a && Nx.put(l, _ || v), e.image = _, e.svgElement = v, e.svgWidth = y.width, e.svgHeight = y.height;
		function x() {
			for (var e = 1, t = 0, n = h.length; t < n; ++t) e = jo(e, h[t]);
			for (var r = 1, t = 0, n = p.length; t < n; ++t) r = jo(r, p[t].length);
			e *= r;
			var i = g * h.length * p.length;
			return {
				width: Math.max(1, Math.min(e, o.maxTileWidth)),
				height: Math.max(1, Math.min(i, o.maxTileHeight))
			};
		}
		function S() {
			b && (b.clearRect(0, 0, _.width, _.height), o.backgroundColor && (b.fillStyle = o.backgroundColor, b.fillRect(0, 0, _.width, _.height)));
			for (var e = 0, t = 0; t < f.length; ++t) e += f[t];
			if (e <= 0) return;
			for (var a = -g, s = 0, c = 0, l = 0; a < y.height;) {
				if (s % 2 == 0) {
					for (var u = c / 2 % p.length, m = 0, h = 0, x = 0; m < y.width * 2;) {
						for (var S = 0, t = 0; t < d[l].length; ++t) S += d[l][t];
						if (S <= 0) break;
						if (h % 2 == 0) {
							var C = (1 - o.symbolSize) * .5, w = m + d[l][h] * C, T = a + f[s] * C, E = d[l][h] * o.symbolSize, D = f[s] * o.symbolSize, O = x / 2 % p[u].length;
							k(w, T, E, D, p[u][O]);
						}
						m += d[l][h], ++x, ++h, h === d[l].length && (h = 0);
					}
					++l, l === d.length && (l = 0);
				}
				a += f[s], ++c, ++s, s === f.length && (s = 0);
			}
			function k(e, t, a, s, c) {
				var l = i ? 1 : n, u = Gb(c, e * l, t * l, a * l, s * l, o.color, o.symbolKeepAspect);
				if (i) {
					var d = r.painter.renderOneToVNode(u);
					d && v.children.push(d);
				} else Ox(b, u);
			}
		}
	}
}
function Ix(e) {
	if (!e || e.length === 0) return [["rect"]];
	if (U(e)) return [[e]];
	for (var t = !0, n = 0; n < e.length; ++n) if (!U(e[n])) {
		t = !1;
		break;
	}
	if (t) return Ix([e]);
	for (var r = [], n = 0; n < e.length; ++n) U(e[n]) ? r.push([e[n]]) : r.push(e[n]);
	return r;
}
function Lx(e) {
	if (!e || e.length === 0) return [[0, 0]];
	if (ce(e)) {
		var t = Math.ceil(e);
		return [[t, t]];
	}
	for (var n = !0, r = 0; r < e.length; ++r) if (!ce(e[r])) {
		n = !1;
		break;
	}
	if (n) return Lx([e]);
	for (var i = [], r = 0; r < e.length; ++r) if (ce(e[r])) {
		var t = Math.ceil(e[r]);
		i.push([t, t]);
	} else {
		var t = L(e[r], function(e) {
			return Math.ceil(e);
		});
		t.length % 2 == 1 ? i.push(t.concat(t)) : i.push(t);
	}
	return i;
}
function Rx(e) {
	if (!e || typeof e == "object" && e.length === 0) return [0, 0];
	if (ce(e)) {
		var t = Math.ceil(e);
		return [t, t];
	}
	var n = L(e, function(e) {
		return Math.ceil(e);
	});
	return e.length % 2 ? n.concat(n) : n;
}
function zx(e) {
	return L(e, function(e) {
		return Bx(e);
	});
}
function Bx(e) {
	for (var t = 0, n = 0; n < e.length; ++n) t += e[n];
	return e.length % 2 == 1 ? t * 2 : t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/visual/decal.js
var Vx = Fs(Hx);
function Hx(e, t) {
	e.eachRawSeries(function(n) {
		if (!e.isSeriesFiltered(n)) {
			var r = n.getData();
			r.hasItemVisual() && r.each(function(e) {
				var n = r.getItemVisual(e, "decal");
				if (n) {
					var i = r.ensureUniqueItemVisual(e, "style");
					i.decal = Fx(n, t);
				}
			});
			var i = r.getVisual("decal");
			if (i) {
				var a = r.getVisual("style");
				a.decal = Fx(i, t);
			}
		}
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/core/echarts.js
var Ux = 1, Wx = 800, Gx = 900, Kx = 920, qx = 1e3, Jx = 2e3, Yx = 5e3, Xx = 1e3, Zx = 1100, Qx = 2e3, $x = 3e3, eS = 4e3, tS = 4500, nS = 4600, rS = 5e3, iS = 6e3, aS = 7e3, oS = {
	PROCESSOR: {
		SERIES_FILTER: Wx,
		AXIS_STATISTICS: Kx,
		FILTER: qx,
		STATISTIC: Yx,
		STATISTICS: Yx
	},
	VISUAL: {
		LAYOUT: Xx,
		PROGRESSIVE_LAYOUT: Zx,
		GLOBAL: Qx,
		CHART: $x,
		POST_CHART_LAYOUT: nS,
		COMPONENT: eS,
		BRUSH: rS,
		CHART_ITEM: tS,
		ARIA: iS,
		DECAL: aS
	}
}, sS = "__flagInMainProcess", cS = "__mainProcessVersion", lS = "__pendingUpdate", uS = "__needsUpdateStatus", dS = /^[a-zA-Z0-9_]+$/, fS = "__connectUpdateStatus", pS = 0, mS = 1, hS = 2;
function gS(e) {
	return function() {
		var t = [...arguments];
		if (this.isDisposed()) {
			this.id;
			return;
		}
		return vS(this, e, t);
	};
}
function _S(e) {
	return function() {
		var t = [...arguments];
		return vS(this, e, t);
	};
}
function vS(e, t, n) {
	return n[0] = n[0] && n[0].toLowerCase(), Qe.prototype[t].apply(e, n);
}
var yS = function(e) {
	i(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t;
}(Qe), bS = yS.prototype;
bS.on = _S("on"), bS.off = _S("off");
var xS, SS, CS, wS, TS, ES, DS, OS, kS, AS, jS, MS, NS, PS, FS, IS, LS, RS, zS, BS = function(e) {
	i(t, e);
	function t(t, n, r) {
		var i = e.call(this, new hb()) || this;
		i._chartsViews = [], i._chartsMap = {}, i._componentsViews = [], i._componentsMap = {}, i._pendingActions = [], r ||= {}, i.__v_skip = !0, i._dom = t;
		var a = "canvas", o = "auto", s = !1;
		i[cS] = 1, r.ssr && Ja(function(e) {
			var t = gu(e), n = t.dataIndex;
			if (n != null) {
				var r = K();
				return r.set("series_index", t.seriesIndex), r.set("data_index", n), t.ssrType && r.set("ssr_type", t.ssrType), r;
			}
		});
		var c = i._zr = Wa(t, {
			renderer: r.renderer || a,
			devicePixelRatio: r.devicePixelRatio,
			width: r.width,
			height: r.height,
			ssr: r.ssr,
			useDirtyRect: G(r.useDirtyRect, s),
			useCoarsePointer: G(r.useCoarsePointer, o),
			pointerSize: r.pointerSize
		});
		i._ssr = r.ssr, i._throttledZrFlush = Iy(z(c.flush, c), 17), i._updateTheme(n), i._locale = Ym(r.locale || qm), i._coordSysMgr = new Xh();
		var l = i._api = FS(i);
		function u(e, t) {
			return e.__prio - t.__prio;
		}
		return En(JS, u), En(KS, u), i._scheduler = new Xy(i, l, KS, JS), i._messageCenter = new yS(), i._initEvents(), i.resize = z(i.resize, i), c.animation.on("frame", i._onframe, i), AS(c, i), jS(c, i), xe(i), i;
	}
	return t.prototype._onframe = function() {
		if (!this._disposed) {
			var e = this._scheduler, t = this._model, n = this._api;
			if (RS(this), this[lS]) {
				var r = this[lS].silent;
				this[sS] = !0, zS(this);
				try {
					xS(this), wS.update.call(this, null, this[lS].updateParams);
				} catch (e) {
					throw this[sS] = !1, this[lS] = null, e;
				}
				this._zr.flush(), this[sS] = !1, this[lS] = null, OS.call(this, r), kS.call(this, r);
			} else if (e.unfinished) {
				var i = Ux;
				do {
					e.unfinished = !1;
					var a = m.getTime();
					e.performSeriesTasks(t), e.performDataProcessorTasks(t), ES(this, t), e.performVisualTasks(t), PS(this, this._model, n, "remain", {}), i -= m.getTime() - a;
				} while (i > 0 && e.unfinished);
				e.unfinished || this._zr.flush();
			}
		}
	}, t.prototype.getDom = function() {
		return this._dom;
	}, t.prototype.getId = function() {
		return this.id;
	}, t.prototype.getZr = function() {
		return this._zr;
	}, t.prototype.isSSR = function() {
		return this._ssr;
	}, t.prototype.setOption = function(e, t, n) {
		if (!this[sS]) {
			if (this._disposed) {
				this.id;
				return;
			}
			var r, i, a;
			if (W(t) && (n = t.lazyUpdate, r = t.silent, i = t.replaceMerge, a = t.transition, t = t.notMerge), this[sS] = !0, zS(this), !this._model || t) {
				var o = new e_(this._api), s = this._theme, c = this._model = new qg();
				c.scheduler = this._scheduler, c.ssr = this._ssr, c.init(null, null, null, s, this._locale, o);
			}
			this._model.setOption(e, { replaceMerge: i }, qS);
			var l = {
				seriesTransition: a,
				optionChanged: !0
			};
			if (n) this[lS] = {
				silent: r,
				updateParams: l
			}, this[sS] = !1, this.getZr().wakeUp();
			else {
				try {
					xS(this), wS.update.call(this, null, l);
				} catch (e) {
					throw this[lS] = null, this[sS] = !1, e;
				}
				this._ssr || this._zr.flush(), this[lS] = null, this[sS] = !1, OS.call(this, r), kS.call(this, r);
			}
		}
	}, t.prototype.setTheme = function(e, t) {
		if (!this[sS]) {
			if (this._disposed) {
				this.id;
				return;
			}
			var n = this._model;
			if (n) {
				var r = t && t.silent, i = null;
				this[lS] && (r ??= this[lS].silent, i = this[lS].updateParams, this[lS] = null), this[sS] = !0, zS(this);
				try {
					this._updateTheme(e), n.setTheme(this._theme), xS(this), wS.update.call(this, { type: "setTheme" }, i);
				} catch (e) {
					throw this[sS] = !1, e;
				}
				this[sS] = !1, OS.call(this, r), kS.call(this, r);
			}
		}
	}, t.prototype._updateTheme = function(e) {
		U(e) && (e = YS[e]), e && (e = A(e), e && O_(e, !0), this._theme = e);
	}, t.prototype.getModel = function() {
		return this._model;
	}, t.prototype.getOption = function() {
		return this._model && this._model.getOption();
	}, t.prototype.getWidth = function() {
		return this._zr.getWidth();
	}, t.prototype.getHeight = function() {
		return this._zr.getHeight();
	}, t.prototype.getDevicePixelRatio = function() {
		return this._zr.painter.dpr || o.hasGlobalWindow && window.devicePixelRatio || 1;
	}, t.prototype.getRenderedCanvas = function(e) {
		return this.renderToCanvas(e);
	}, t.prototype.renderToCanvas = function(e) {
		return e ||= {}, this._zr.painter.getRenderedCanvas({
			backgroundColor: e.backgroundColor || this._model.get("backgroundColor"),
			pixelRatio: e.pixelRatio || this.getDevicePixelRatio()
		});
	}, t.prototype.renderToSVGString = function(e) {
		return e ||= {}, this._zr.painter.renderToString({ useViewBox: e.useViewBox });
	}, t.prototype.getSvgDataURL = function() {
		var e = this._zr;
		return I(e.storage.getDisplayList(), function(e) {
			e.stopAnimation(null, !0);
		}), e.painter.toDataURL();
	}, t.prototype.getDataURL = function(e) {
		if (this._disposed) {
			this.id;
			return;
		}
		e ||= {};
		var t = e.excludeComponents, n = this._model, r = [], i = this;
		I(t, function(e) {
			n.eachComponent({ mainType: e }, function(e) {
				var t = i._componentsMap[e.__viewId];
				t.group.ignore || (r.push(t), t.group.ignore = !0);
			});
		});
		var a = this._zr.painter.getType() === "svg" ? this.getSvgDataURL() : this.renderToCanvas(e).toDataURL("image/" + (e && e.type || "png"));
		return I(r, function(e) {
			e.group.ignore = !1;
		}), a;
	}, t.prototype.getConnectedDataURL = function(e) {
		if (this._disposed) {
			this.id;
			return;
		}
		var t = e.type === "svg", n = this.group, r = Math.min, i = Math.max, a = Infinity;
		if (QS[n]) {
			var o = a, s = a, c = -a, l = -a, u = [], d = e && e.pixelRatio || this.getDevicePixelRatio();
			I(ZS, function(a, d) {
				if (a.group === n) {
					var f = t ? a.getZr().painter.getSvgDom().innerHTML : a.renderToCanvas(A(e)), p = a.getDom().getBoundingClientRect();
					o = r(p.left, o), s = r(p.top, s), c = i(p.right, c), l = i(p.bottom, l), u.push({
						dom: f,
						left: p.left,
						top: p.top
					});
				}
			}), o *= d, s *= d, c *= d, l *= d;
			var f = c - o, p = l - s, h = m.createCanvas(), g = Wa(h, { renderer: t ? "svg" : "canvas" });
			if (g.resize({
				width: f,
				height: p
			}), t) {
				var _ = "";
				return I(u, function(e) {
					var t = e.left - o, n = e.top - s;
					_ += "<g transform=\"translate(" + t + "," + n + ")\">" + e.dom + "</g>";
				}), g.painter.getSvgRoot().innerHTML = _, e.connectedBackgroundColor && g.painter.setBackgroundColor(e.connectedBackgroundColor), g.refreshImmediately(), g.painter.toDataURL();
			} else return e.connectedBackgroundColor && g.add(new Zl({
				shape: {
					x: 0,
					y: 0,
					width: f,
					height: p
				},
				style: { fill: e.connectedBackgroundColor }
			})), I(u, function(e) {
				var t = new Ul({ style: {
					x: e.left * d - o,
					y: e.top * d - s,
					image: e.dom
				} });
				g.add(t);
			}), g.refreshImmediately(), h.toDataURL("image/" + (e && e.type || "png"));
		} else return this.getDataURL(e);
	}, t.prototype.convertToPixel = function(e, t, n) {
		return TS(this, "convertToPixel", e, t, n);
	}, t.prototype.convertToLayout = function(e, t, n) {
		return TS(this, "convertToLayout", e, t, n);
	}, t.prototype.convertFromPixel = function(e, t, n) {
		return TS(this, "convertFromPixel", e, t, n);
	}, t.prototype.containPixel = function(e, t) {
		if (this._disposed) {
			this.id;
			return;
		}
		var n = this._model, r;
		return I(ls(n, e), function(e, n) {
			n.indexOf("Models") >= 0 && I(e, function(e) {
				var i = e.coordinateSystem;
				if (i && i.containPoint) r ||= !!i.containPoint(t);
				else if (n === "seriesModels") {
					var a = this._chartsMap[e.__viewId];
					a && a.containPoint && (r ||= a.containPoint(t, e));
				}
			}, this);
		}, this), !!r;
	}, t.prototype.getVisual = function(e, t) {
		var n = this._model, r = ls(n, e, { defaultMainType: "series" }), i = r.seriesModel.getData(), a = r.hasOwnProperty("dataIndexInside") ? r.dataIndexInside : r.hasOwnProperty("dataIndex") ? i.indexOfRawIndex(r.dataIndex) : null;
		return a == null ? xb(i, t) : bb(i, a, t);
	}, t.prototype.getViewOfComponentModel = function(e) {
		return this._componentsMap[e.__viewId];
	}, t.prototype.getViewOfSeriesModel = function(e) {
		return this._chartsMap[e.__viewId];
	}, t.prototype._initEvents = function() {
		var e = this;
		I(HS, function(t) {
			var n = function(n) {
				var r = e.getModel(), i = n.target, a;
				if (t === "globalout" ? a = {} : i && wb(i, function(e) {
					var t = gu(e);
					if (t && t.dataIndex != null) {
						var n = t.dataModel || r.getSeriesByIndex(t.seriesIndex);
						return a = n && n.getDataParams(t.dataIndex, t.dataType, i) || {}, !0;
					} else if (t.eventData) return a = M({}, t.eventData), !0;
				}, !0), a) {
					var o = a.componentType, s = a.componentIndex;
					(o === "markLine" || o === "markPoint" || o === "markArea") && (o = "series", s = a.seriesIndex);
					var c = o && s != null && r.getComponent(o, s), l = c && e[c.mainType === "series" ? "_chartsMap" : "_componentsMap"][c.__viewId];
					a.event = n, a.type = t, e._$eventProcessor.eventInfo = {
						targetEl: i,
						packedEvent: a,
						model: c,
						view: l
					}, e.trigger(t, a);
				}
			};
			n.zrEventfulCallAtLast = !0, e._zr.on(t, n, e);
		});
		var t = this._messageCenter;
		I(GS, function(n, r) {
			t.on(r, function(t) {
				e.trigger(r, t);
			});
		}), Cb(t, this, this._api);
	}, t.prototype.isDisposed = function() {
		return this._disposed;
	}, t.prototype.clear = function() {
		if (this._disposed) {
			this.id;
			return;
		}
		this.setOption({ series: [] }, !0);
	}, t.prototype.dispose = function() {
		if (this._disposed) {
			this.id;
			return;
		}
		this._disposed = !0, this.getDom() && hs(this.getDom(), eC, "");
		var e = this, t = e._api, n = e._model;
		I(e._componentsViews, function(e) {
			e.dispose(n, t);
		}), I(e._chartsViews, function(e) {
			e.dispose(n, t);
		}), e._zr.dispose(), e._dom = e._model = e._chartsMap = e._componentsMap = e._chartsViews = e._componentsViews = e._scheduler = e._api = e._zr = e._throttledZrFlush = e._theme = e._coordSysMgr = e._messageCenter = null, delete ZS[e.id];
	}, t.prototype.resize = function(e) {
		if (!this[sS]) {
			if (this._disposed) {
				this.id;
				return;
			}
			this._zr.resize(e);
			var t = this._model;
			if (this._loadingFX && this._loadingFX.resize(), t) {
				var n = t.resetOption("media"), r = e && e.silent;
				this[lS] && (r ??= this[lS].silent, n = !0, this[lS] = null), this[sS] = !0, zS(this);
				try {
					n && xS(this), wS.update.call(this, {
						type: "resize",
						animation: M({ duration: 0 }, e && e.animation)
					});
				} catch (e) {
					throw this[sS] = !1, e;
				}
				this[sS] = !1, OS.call(this, r), kS.call(this, r);
			}
		}
	}, t.prototype.showLoading = function(e, t) {
		if (this._disposed) {
			this.id;
			return;
		}
		if (W(e) && (t = e, e = ""), e ||= "default", this.hideLoading(), XS[e]) {
			var n = XS[e](this._api, t), r = this._zr;
			this._loadingFX = n, r.add(n);
		}
	}, t.prototype.hideLoading = function() {
		if (this._disposed) {
			this.id;
			return;
		}
		this._loadingFX && this._zr.remove(this._loadingFX), this._loadingFX = null;
	}, t.prototype.makeActionFromEvent = function(e) {
		var t = M({}, e);
		return t.type = WS[e.type], t;
	}, t.prototype.dispatchAction = function(e, t) {
		if (this._disposed) {
			this.id;
			return;
		}
		if (W(t) || (t = { silent: !!t }), US[e.type] && this._model) {
			if (this[sS]) {
				this._pendingActions.push(e);
				return;
			}
			var n = t.silent;
			DS.call(this, e, n);
			var r = t.flush;
			r ? this._zr.flush() : r !== !1 && o.browser.weChat && this._throttledZrFlush(), OS.call(this, n), kS.call(this, n);
		}
	}, t.prototype.updateLabelLayout = function() {
		Tb.trigger("series:layoutlabels", this._model, this._api, { updatedSeries: [] });
	}, t.prototype.appendData = function(e) {
		if (this._disposed) {
			this.id;
			return;
		}
		var t = e.seriesIndex;
		this.getModel().getSeriesByIndex(t).appendData(e), this._scheduler.unfinished = !0, this.getZr().wakeUp();
	}, t.internalField = function() {
		xS = function(e) {
			Mb(e._model);
			var t = e._scheduler;
			t.restorePipelines(e._zr, e._model), t.prepareStageTasks(), SS(e, !0), SS(e, !1), t.plan();
		}, SS = function(e, t) {
			for (var n = e._model, r = e._scheduler, i = t ? e._componentsViews : e._chartsViews, a = t ? e._componentsMap : e._chartsMap, o = e._zr, s = e._api, c = 0; c < i.length; c++) i[c].__alive = !1;
			t ? n.eachComponent(function(e, t) {
				e !== "series" && l(t);
			}) : n.eachSeries(l);
			function l(e) {
				var c = e.__requireNewView;
				e.__requireNewView = !1;
				var l = "_ec_" + e.id + "_" + e.type, u = !c && a[l];
				if (!u) {
					var d = zs(e.type);
					u = new (t ? Cy.getClass(d.main, d.sub) : Dy.getClass(d.sub))(), u.init(n, s), a[l] = u, i.push(u), o.add(u.group);
				}
				e.__viewId = u.__id = l, u.__alive = !0, u.__model = e, u.group.__ecComponentInfo = {
					mainType: e.mainType,
					index: e.componentIndex
				}, !t && r.prepareView(u, e, n, s);
			}
			for (var c = 0; c < i.length;) {
				var u = i[c];
				u.__alive ? c++ : (!t && u.renderTask.dispose(), o.remove(u.group), u.dispose(n, s), i.splice(c, 1), a[u.__id] === u && delete a[u.__id], u.__id = u.group.__ecComponentInfo = null);
			}
		}, CS = function(e, t, n, r, i) {
			var a = e._model;
			if (a.setUpdatePayload(n), !r) {
				I([].concat(e._componentsViews, e._chartsViews), l);
				return;
			}
			var o = ms(n, r, i), s = n.excludeSeriesId, c;
			s != null && (c = K(), I(Ho(s), function(e) {
				var t = ns(e, null);
				t != null && c.set(t, !0);
			})), a && a.eachComponent(o, function(t) {
				if (!(c && c.get(t.id) != null)) if (Pd(n)) if (t instanceof my) n.type === "highlight" && !n.notBlur && !t.get(["emphasis", "disabled"]) && gd(t, n, e._api);
				else {
					var r = _d(t.mainType, t.componentIndex, n.name, e._api), i = r.focusSelf, a = r.dispatchers;
					n.type === "highlight" && i && !n.notBlur && hd(t.mainType, t.componentIndex, e._api), a && I(a, function(e) {
						n.type === "highlight" ? od(e) : sd(e);
					});
				}
				else Nd(n) && t instanceof my && (bd(t, n, e._api), xd(t), LS(e));
			}, e), a && a.eachComponent(o, function(t) {
				c && c.get(t.id) != null || l(e[r === "series" ? "_chartsMap" : "_componentsMap"][t.__viewId]);
			}, e);
			function l(r) {
				r && r.__alive && r[t] && r[t](r.__model, a, e._api, n);
			}
		}, wS = {
			prepareAndUpdate: function(e) {
				xS(this), wS.update.call(this, e, e && { optionChanged: e.newOption != null });
			},
			update: function(e, n) {
				var r = this._model, i = this._api, a = this._zr, o = this._coordSysMgr, s = this._scheduler;
				if (r) {
					Nb(r), r.setUpdatePayload(e), s.restoreData(r, e), s.performSeriesTasks(r), o.create(r, i), Tb.trigger("coordsys:aftercreate", r, i), s.performDataProcessorTasks(r, e), ES(this, r), o.update(r, i), t(r), s.performVisualTasks(r, e);
					var c = r.get("backgroundColor") || "transparent";
					a.setBackgroundColor(c);
					var l = r.get("darkMode");
					l != null && l !== "auto" && a.setDarkMode(l), MS(this, r, i, e, n), Tb.trigger("afterupdate", r, i);
				}
			},
			updateTransform: function(e) {
				var t = this, n = t._model, r = t._api;
				if (n) {
					n.setUpdatePayload(e);
					var i = [];
					n.eachComponent(function(a, o) {
						if (a !== "series") {
							var s = t.getViewOfComponentModel(o);
							if (s && s.__alive) if (s.updateTransform) {
								var c = s.updateTransform(o, n, r, e);
								c && c.update && i.push(s);
							} else i.push(s);
						}
					});
					var a = K();
					n.eachSeries(function(i) {
						var o = t._chartsMap[i.__viewId], s = i.pipelineContext;
						if (o.updateTransform && !s.progressiveRender) {
							var c = o.updateTransform(i, n, r, e);
							c && c.update && a.set(i.uid, 1);
						} else a.set(i.uid, 1);
					}), t._scheduler.performVisualTasks(n, e, {
						setDirty: !0,
						dirtyMap: a
					}), PS(t, n, r, e, {}, a), Tb.trigger("afterupdate", n, r);
				}
			},
			updateView: function(e) {
				var n = this._model;
				n && (n.setUpdatePayload(e), Dy.markUpdateMethod(e, "updateView"), t(n), this._scheduler.performVisualTasks(n, e, { setDirty: !0 }), MS(this, n, this._api, e, {}), Tb.trigger("afterupdate", n, this._api));
			},
			updateVisual: function(e) {
				var n = this, r = this._model;
				r && (r.setUpdatePayload(e), r.eachSeries(function(e) {
					e.getData().clearAllVisual();
				}), Dy.markUpdateMethod(e, "updateVisual"), t(r), this._scheduler.performVisualTasks(r, e, {
					visualType: "visual",
					setDirty: !0
				}), r.eachComponent(function(t, i) {
					if (t !== "series") {
						var a = n.getViewOfComponentModel(i);
						a && a.__alive && a.updateVisual(i, r, n._api, e);
					}
				}), r.eachSeries(function(t) {
					n._chartsMap[t.__viewId].updateVisual(t, r, n._api, e);
				}), Tb.trigger("afterupdate", r, this._api));
			},
			updateLayout: function(e) {
				wS.update.call(this, e);
			}
		};
		function e(e, t, n, r, i) {
			if (e._disposed) {
				e.id;
				return;
			}
			for (var a = e._model, o = e._coordSysMgr.getCoordinateSystems(), s, c = ls(a, n), l = 0; l < o.length; l++) {
				var u = o[l];
				if (u[t] && (s = u[t](a, c, r, i)) != null) return s;
			}
		}
		TS = e, ES = function(e, t) {
			var n = e._chartsMap, r = e._scheduler;
			t.eachSeries(function(e) {
				r.updateStreamModes(e, n[e.__viewId]);
			});
		}, DS = function(e, t) {
			var n = this, r = this.getModel(), i = e.type, a = e.escapeConnect, o = US[i], s = (o.update || "update").split(":"), c = s.pop(), l = s[0] != null && zs(s[0]);
			this[sS] = !0, zS(this);
			var u = [e], d = !1;
			e.batch && (d = !0, u = L(e.batch, function(t) {
				return t = N(M({}, t), e), t.batch = null, t;
			}));
			var f = [], p, m = [], h = o.nonRefinedEventType, g = Nd(e), _ = Pd(e);
			if (_ && pd(this._api), I(u, function(t) {
				var i = o.action(t, r, n._api);
				if (o.refineEvent ? m.push(i) : p = i, p ||= M({}, t), p.type = h, f.push(p), _) {
					var a = us(e), s = a.queryOptionMap, u = a.mainTypeSpecified ? s.keys()[0] : "series";
					CS(n, c, t, u), LS(n);
				} else g ? (CS(n, c, t, "series"), LS(n)) : l && CS(n, c, t, l.main, l.sub);
			}), c !== "none" && !_ && !g && !l) try {
				this[lS] ? (xS(this), wS.update.call(this, e), this[lS] = null) : wS[c].call(this, e);
			} catch (e) {
				throw this[sS] = !1, e;
			}
			if (p = d ? {
				type: h,
				escapeConnect: a,
				batch: f
			} : f[0], this[sS] = !1, !t) {
				var v = void 0;
				if (o.refineEvent) {
					var y = o.refineEvent(m, e, r, this._api).eventContent;
					ve(W(y)), v = N({ type: o.refinedEventType }, y), v.fromAction = e.type, v.fromActionPayload = e, v.escapeConnect = !0;
				}
				var b = this._messageCenter;
				b.trigger(p.type, p), v && b.trigger(v.type, v);
			}
		}, OS = function(e) {
			for (var t = this._pendingActions; t.length;) {
				var n = t.shift();
				DS.call(this, n, e);
			}
		}, kS = function(e) {
			!e && this.trigger("updated");
		}, AS = function(e, t) {
			e.on("rendered", function(n) {
				t.trigger("rendered", n), e.animation.isFinished() && !t[lS] && !t._scheduler.unfinished && !t._pendingActions.length ? t.trigger("finished") : e.refresh();
			});
		}, jS = function(e, t) {
			e.on("mouseover", function(e) {
				var n = e.target, r = wb(n, jd);
				r && (vd(r, e, t._api), LS(t));
			}).on("mouseout", function(e) {
				var n = e.target, r = wb(n, jd);
				r && (yd(r, e, t._api), LS(t));
			}).on("click", function(e) {
				var n = e.target, r = wb(n, function(e) {
					return gu(e).dataIndex != null;
				}, !0);
				if (r) {
					var i = r.selected ? "unselect" : "select", a = gu(r);
					t._api.dispatchAction({
						type: i,
						dataType: a.dataType,
						dataIndexInside: a.dataIndex,
						seriesIndex: a.seriesIndex,
						isFromClick: !0
					});
				}
			});
		};
		function t(e) {
			e.clearColorPalette(), e.eachSeries(function(e) {
				e.clearColorPalette();
			});
		}
		function n(e) {
			var t = [], n = [], r = !1;
			if (e.eachComponent(function(e, i) {
				var a = i.get("zlevel") || 0, o = i.get("z") || 0, s = i.getZLevelKey();
				r ||= !!s, (e === "series" ? n : t).push({
					zlevel: a,
					z: o,
					idx: i.componentIndex,
					type: e,
					key: s
				});
			}), r) {
				var i = t.concat(n), a, o;
				En(i, function(e, t) {
					return e.zlevel === t.zlevel ? e.z - t.z : e.zlevel - t.zlevel;
				}), I(i, function(t) {
					var n = e.getComponent(t.type, t.idx), r = t.zlevel, i = t.key;
					a != null && (r = Math.max(a, r)), i ? (r === a && i !== o && r++, o = i) : o &&= (r === a && r++, ""), a = r, n.setZLevel(r);
				});
			}
		}
		MS = function(e, t, r, i, a) {
			n(t), NS(e, t, r, i, a), I(e._chartsViews, function(e) {
				e.__alive = !1;
			}), PS(e, t, r, i, a), I(e._chartsViews, function(e) {
				e.__alive || e.remove(t, r);
			});
		}, NS = function(e, t, n, r, i, a) {
			I(a || e._componentsViews, function(e) {
				var i = e.__model;
				l(i, e), e.render(i, t, n, r), c(i, e), u(i, e);
			});
		}, PS = function(e, t, n, r, i, o) {
			var d = e._scheduler;
			i = M(i || {}, { updatedSeries: t.getSeries() }), Tb.trigger("series:beforeupdate", t, n, i);
			var f = !1;
			t.eachSeries(function(t) {
				var n = e._chartsMap[t.__viewId];
				n.__alive = !0;
				var i = n.renderTask;
				d.updatePayload(i, r), l(t, n), o && o.get(t.uid) && i.dirty(), i.perform(d.getPerformArgs(i)) && (f = !0), n.group.silent = !!t.get("silent"), s(t, n), xd(t);
			}), d.unfinished = f || d.unfinished, Tb.trigger("series:layoutlabels", t, n, i), Tb.trigger("series:transition", t, n, i), t.eachSeries(function(t) {
				var n = e._chartsMap[t.__viewId];
				c(t, n), u(t, n);
			}), a(e, t), Tb.trigger("series:afterupdate", t, n, i);
		}, LS = function(e) {
			e[uS] = !0, e.getZr().wakeUp();
		}, zS = function(e) {
			e[cS] = (e[cS] + 1) % 1e6;
		}, RS = function(e) {
			e[uS] && (e.getZr().storage.traverse(function(e) {
				lp(e) || r(e);
			}), e[uS] = !1);
		};
		function r(e) {
			for (var t = [], n = e.currentStates, r = 0; r < n.length; r++) {
				var i = n[r];
				i === "emphasis" || i === "blur" || i === "select" || t.push(i);
			}
			e.selected && e.states.select && t.push("select"), e.hoverState === 2 && e.states.emphasis ? t.push("emphasis") : e.hoverState === 1 && e.states.blur && t.push("blur"), e.useStates(t);
		}
		function a(e, t) {
			var n = e._zr;
			if (n.painter.type === "canvas") {
				var r = n.storage, i = 0;
				r.traverse(function(e) {
					e.isGroup || i++;
				});
				var a = i > G(t.get("hoverLayerThreshold"), wg.hoverLayerThreshold) && !o.node && !o.worker;
				(e._usingTHL || a) && (t.eachSeries(function(t) {
					if (!t.preventUsingHoverLayer) {
						var n = e._chartsMap[t.__viewId];
						n.__alive && n.eachRendered(function(e) {
							var t = e.states.emphasis;
							t && t.hoverLayer !== 2 && (t.hoverLayer = +!!a);
						});
					}
				}), e._usingTHL = a);
			}
		}
		function s(e, t) {
			var n = e.get("blendMode") || null;
			t.eachRendered(function(e) {
				e.isGroup || (e.style.blend = n);
			});
		}
		function c(e, t) {
			if (!e.preventAutoZ) {
				var n = em(e);
				t.eachRendered(function(e) {
					return nm(e, n.z, n.zlevel), !0;
				});
			}
		}
		function l(e, t) {
			t.eachRendered(function(e) {
				if (!lp(e)) {
					var t = e.getTextContent(), n = e.getTextGuideLine();
					e.stateTransition &&= null, t && t.stateTransition && (t.stateTransition = null), n && n.stateTransition && (n.stateTransition = null), e.hasState() ? (e.prevStates = e.currentStates, e.clearStates()) : e.prevStates &&= null;
				}
			});
		}
		function u(e, t) {
			var n = e.getModel("stateAnimation"), i = e.isAnimationEnabled(), a = n.get("duration"), o = a > 0 ? {
				duration: a,
				delay: n.get("delay"),
				easing: n.get("easing")
			} : null;
			t.eachRendered(function(e) {
				if (e.states && e.states.emphasis) {
					if (lp(e)) return;
					if (e instanceof Ll && Fd(e), e.__dirty) {
						var t = e.prevStates;
						t && e.useStates(t);
					}
					if (i) {
						e.stateTransition = o;
						var n = e.getTextContent(), a = e.getTextGuideLine();
						n && (n.stateTransition = o), a && (a.stateTransition = o);
					}
					e.__dirty && r(e);
				}
			});
		}
		FS = function(e) {
			return new (function(t) {
				i(n, t);
				function n() {
					return t !== null && t.apply(this, arguments) || this;
				}
				return n.prototype.getCoordinateSystems = function() {
					return e._coordSysMgr.getCoordinateSystems();
				}, n.prototype.getComponentByElement = function(t) {
					for (; t;) {
						var n = t.__ecComponentInfo;
						if (n != null) return e._model.getComponent(n.mainType, n.index);
						t = t.parent;
					}
				}, n.prototype.enterEmphasis = function(t, n) {
					od(t, n), LS(e);
				}, n.prototype.leaveEmphasis = function(t, n) {
					sd(t, n), LS(e);
				}, n.prototype.enterBlur = function(t) {
					cd(t), LS(e);
				}, n.prototype.leaveBlur = function(t) {
					ld(t), LS(e);
				}, n.prototype.enterSelect = function(t) {
					ud(t), LS(e);
				}, n.prototype.leaveSelect = function(t) {
					dd(t), LS(e);
				}, n.prototype.getModel = function() {
					return e.getModel();
				}, n.prototype.getViewOfComponentModel = function(t) {
					return e.getViewOfComponentModel(t);
				}, n.prototype.getViewOfSeriesModel = function(t) {
					return e.getViewOfSeriesModel(t);
				}, n.prototype.getECUpdateCycleVersion = function() {
					return e[cS];
				}, n.prototype.usingTHL = function() {
					return e._usingTHL;
				}, n;
			}(Du))(e);
		}, IS = function(e) {
			function t(e, t) {
				for (var n = 0; n < e.length; n++) {
					var r = e[n];
					r[fS] = t;
				}
			}
			I(WS, function(n, r) {
				e._messageCenter.on(r, function(n) {
					if (QS[e.group] && e[fS] !== pS) {
						if (n && n.escapeConnect) return;
						var r = e.makeActionFromEvent(n), i = [];
						I(ZS, function(t) {
							t !== e && t.group === e.group && i.push(t);
						}), t(i, pS), I(i, function(e) {
							e[fS] !== mS && e.dispatchAction(r);
						}), t(i, hS);
					}
				});
			});
		};
	}(), t;
}(Qe), VS = BS.prototype;
VS.on = gS("on"), VS.off = gS("off"), VS.one = function(e, t, n) {
	var r = this;
	function i() {
		var n = [...arguments];
		t && t.apply && t.apply(this, n), r.off(e, i);
	}
	this.on.call(this, e, i, n);
};
var HS = [
	"click",
	"dblclick",
	"mouseover",
	"mouseout",
	"mousemove",
	"mousedown",
	"mouseup",
	"globalout",
	"contextmenu"
], US = {}, WS = {}, GS = {}, KS = [], qS = [], JS = [], YS = {}, XS = {}, ZS = {}, QS = {}, $S = /* @__PURE__ */ new Date() - 0;
/* @__PURE__ */ new Date() - 0;
var eC = "_echarts_instance_";
function tC(e, t, n) {
	var r = !(n && n.ssr);
	if (r) {
		var i = nC(e);
		if (i) return i;
	}
	var a = new BS(e, t, n);
	return a.id = "ec_" + $S++, ZS[a.id] = a, r && hs(e, eC, a.id), IS(a), Tb.trigger("afterinit", a), a;
}
function nC(e) {
	return ZS[gs(e, eC)];
}
function rC(e, t) {
	YS[e] = t;
}
function iC(e) {
	P(qS, e) < 0 && qS.push(e);
}
function aC(e, t) {
	mC(KS, e, t, Jx);
}
function oC(e) {
	cC("afterinit", e);
}
function sC(e) {
	cC("afterupdate", e);
}
function cC(e, t) {
	Tb.on(e, t);
}
function lC(e, t, n) {
	var r, i, a, o, s;
	H(t) && (n = t, t = ""), W(e) ? (r = e.type, i = e.event, o = e.update, s = e.publishNonRefinedEvent, n ||= e.action, a = e.refineEvent) : (r = e, i = t);
	function c(e) {
		return e.toLowerCase();
	}
	i = c(i || r);
	var l = a ? c(r) : i;
	US[r] || (ve(dS.test(r) && dS.test(i)), a && ve(i !== r), US[r] = {
		actionType: r,
		refinedEventType: i,
		nonRefinedEventType: l,
		update: o,
		action: n,
		refineEvent: a
	}, GS[i] = 1, a && s && (GS[l] = 1), WS[l] = r);
}
function uC(e, t) {
	Xh.register(e, t);
}
function dC(e, t) {
	mC(JS, e, t, Xx, "layout", !0);
}
function fC(e, t) {
	mC(JS, e, t, $x, "visual", !0);
}
var pC = [];
function mC(e, t, n, r, i, a) {
	if ((H(t) || W(t)) && (n = t, t = r), !(P(pC, n) >= 0)) {
		pC.push(n);
		var o = Xy.wrapStageHandler(n, i);
		o.__prio = t, o.__raw = n, e.push(o);
	}
}
function hC(e, t) {
	XS[e] = t;
}
function gC(e, t, n) {
	var r = Ob("registerMap");
	r && r(e, t, n);
}
var _C = Ev;
fC(Qx, Wy), fC(tS, Ky), fC(tS, qy), fC(Qx, vb), fC(tS, yb), fC(aS, Vx), iC(O_), aC(Gx, k_), hC("default", Yy), lC({
	type: Fu,
	event: Fu,
	update: Fu
}, Ae), lC({
	type: Iu,
	event: Iu,
	update: Iu
}, Ae), lC({
	type: Lu,
	event: Bu,
	update: Lu,
	action: Ae,
	refineEvent: vC,
	publishNonRefinedEvent: !0
}), lC({
	type: Ru,
	event: Bu,
	update: Ru,
	action: Ae,
	refineEvent: vC,
	publishNonRefinedEvent: !0
}), lC({
	type: zu,
	event: Bu,
	update: zu,
	action: Ae,
	refineEvent: vC,
	publishNonRefinedEvent: !0
});
function vC(e, t, n, r) {
	return { eventContent: {
		selected: Sd(n),
		isFromClick: t.isFromClick || !1
	} };
}
rC("default", {}), rC("dark", mb);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/DataDiffer.js
function yC(e) {
	return e == null ? 0 : e.length || 1;
}
function bC(e) {
	return e;
}
var xC = function() {
	function e(e, t, n, r, i, a) {
		this._old = e, this._new = t, this._oldKeyGetter = n || bC, this._newKeyGetter = r || bC, this.context = i, this._diffModeMultiple = a === "multiple";
	}
	return e.prototype.add = function(e) {
		return this._add = e, this;
	}, e.prototype.update = function(e) {
		return this._update = e, this;
	}, e.prototype.updateManyToOne = function(e) {
		return this._updateManyToOne = e, this;
	}, e.prototype.updateOneToMany = function(e) {
		return this._updateOneToMany = e, this;
	}, e.prototype.updateManyToMany = function(e) {
		return this._updateManyToMany = e, this;
	}, e.prototype.remove = function(e) {
		return this._remove = e, this;
	}, e.prototype.execute = function() {
		this[this._diffModeMultiple ? "_executeMultiple" : "_executeOneToOne"]();
	}, e.prototype._executeOneToOne = function() {
		var e = this._old, t = this._new, n = {}, r = Array(e.length), i = Array(t.length);
		this._initIndexMap(e, null, r, "_oldKeyGetter"), this._initIndexMap(t, n, i, "_newKeyGetter");
		for (var a = 0; a < e.length; a++) {
			var o = r[a], s = n[o], c = yC(s);
			if (c > 1) {
				var l = s.shift();
				s.length === 1 && (n[o] = s[0]), this._update && this._update(l, a);
			} else c === 1 ? (n[o] = null, this._update && this._update(s, a)) : this._remove && this._remove(a);
		}
		this._performRestAdd(i, n);
	}, e.prototype._executeMultiple = function() {
		var e = this._old, t = this._new, n = {}, r = {}, i = [], a = [];
		this._initIndexMap(e, n, i, "_oldKeyGetter"), this._initIndexMap(t, r, a, "_newKeyGetter");
		for (var o = 0; o < i.length; o++) {
			var s = i[o], c = n[s], l = r[s], u = yC(c), d = yC(l);
			if (u > 1 && d === 1) this._updateManyToOne && this._updateManyToOne(l, c), r[s] = null;
			else if (u === 1 && d > 1) this._updateOneToMany && this._updateOneToMany(l, c), r[s] = null;
			else if (u === 1 && d === 1) this._update && this._update(l, c), r[s] = null;
			else if (u > 1 && d > 1) this._updateManyToMany && this._updateManyToMany(l, c), r[s] = null;
			else if (u > 1) for (var f = 0; f < u; f++) this._remove && this._remove(c[f]);
			else this._remove && this._remove(c);
		}
		this._performRestAdd(a, r);
	}, e.prototype._performRestAdd = function(e, t) {
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = t[r], a = yC(i);
			if (a > 1) for (var o = 0; o < a; o++) this._add && this._add(i[o]);
			else a === 1 && this._add && this._add(i);
			t[r] = null;
		}
	}, e.prototype._initIndexMap = function(e, t, n, r) {
		for (var i = this._diffModeMultiple, a = 0; a < e.length; a++) {
			var o = "_ec_" + this[r](e[a], a);
			if (i || (n[a] = o), t) {
				var s = t[o], c = yC(s);
				c === 0 ? (t[o] = a, i && n.push(o)) : c === 1 ? t[o] = [s, a] : s.push(a);
			}
		}
	}, e;
}(), SC = function() {
	function e(e, t) {
		this._encode = e, this._schema = t;
	}
	return e.prototype.get = function() {
		return {
			fullDimensions: this._getFullDimensionNames(),
			encode: this._encode
		};
	}, e.prototype._getFullDimensionNames = function() {
		return this._cachedDimNames ||= this._schema ? this._schema.makeOutputDimensionNames() : [], this._cachedDimNames;
	}, e;
}();
function CC(e, t) {
	var n = {}, r = n.encode = {}, i = K(), a = [], o = [], s = {};
	I(e.dimensions, function(t) {
		var n = e.getDimensionInfo(t), c = n.coordDim;
		if (c) {
			var l = n.coordDimIndex;
			wC(r, c)[l] = t, n.isExtraCoord || (i.set(c, 1), EC(n.type) && (a[0] = t), wC(s, c)[l] = e.getDimensionIndex(n.name)), n.defaultTooltip && o.push(t);
		}
		vu.each(function(e, t) {
			var i = wC(r, t), a = n.otherDims[t];
			a != null && a !== !1 && (i[a] = n.name);
		});
	});
	var c = [], l = {};
	i.each(function(e, t) {
		var n = r[t];
		l[t] = n[0], c = c.concat(n);
	}), n.dataDimsOnCoord = c, n.dataDimIndicesOnCoord = L(c, function(t) {
		return e.getDimensionInfo(t).storeDimIndex;
	}), n.encodeFirstDimNotExtra = l;
	var u = r.label;
	u && u.length && (a = u.slice());
	var d = r.tooltip;
	return d && d.length ? o = d.slice() : o.length || (o = a.slice()), r.defaultedLabel = a, r.defaultedTooltip = o, n.userOutput = new SC(s, t), n;
}
function wC(e, t) {
	return e.hasOwnProperty(t) || (e[t] = []), e[t];
}
function TC(e) {
	return e === "category" ? "ordinal" : e === "time" ? "time" : "float";
}
function EC(e) {
	return !(e === "ordinal" || e === "time");
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/SeriesDimensionDefine.js
var DC = function() {
	function e(e) {
		this.otherDims = {}, e != null && M(this, e);
	}
	return e;
}(), OC = X(), kC = {
	float: "f",
	int: "i",
	ordinal: "o",
	number: "n",
	time: "t"
}, AC = function() {
	function e(e) {
		this.dimensions = e.dimensions, this._dimOmitted = e.dimensionOmitted, this.source = e.source, this._fullDimCount = e.fullDimensionCount, this._updateDimOmitted(e.dimensionOmitted);
	}
	return e.prototype.isDimensionOmitted = function() {
		return this._dimOmitted;
	}, e.prototype._updateDimOmitted = function(e) {
		this._dimOmitted = e, e && (this._dimNameMap ||= NC(this.source));
	}, e.prototype.getSourceDimensionIndex = function(e) {
		return G(this._dimNameMap.get(e), -1);
	}, e.prototype.getSourceDimension = function(e) {
		var t = this.source.dimensionsDefine;
		if (t) return t[e];
	}, e.prototype.makeStoreSchema = function() {
		for (var e = this._fullDimCount, t = H_(this.source), n = !PC(e), r = "", i = [], a = 0, o = 0; a < e; a++) {
			var s = void 0, c = void 0, l = void 0, u = this.dimensions[o];
			if (u && u.storeDimIndex === a) s = t ? u.name : null, c = u.type, l = u.ordinalMeta, o++;
			else {
				var d = this.getSourceDimension(a);
				d && (s = t ? d.name : null, c = d.type);
			}
			i.push({
				property: s,
				type: c,
				ordinalMeta: l
			}), t && s != null && (!u || !u.isCalculationCoord) && (r += n ? s.replace(/\`/g, "`1").replace(/\$/g, "`2") : s), r += "$", r += kC[c] || "f", l && (r += l.uid), r += "$";
		}
		var f = this.source;
		return {
			dimensions: i,
			hash: [
				f.seriesLayoutBy,
				f.startIndex,
				r
			].join("$$")
		};
	}, e.prototype.makeOutputDimensionNames = function() {
		for (var e = [], t = 0, n = 0; t < this._fullDimCount; t++) {
			var r = void 0, i = this.dimensions[n];
			if (i && i.storeDimIndex === t) i.isCalculationCoord || (r = i.name), n++;
			else {
				var a = this.getSourceDimension(t);
				a && (r = a.name);
			}
			e.push(r);
		}
		return e;
	}, e.prototype.appendCalculationDimension = function(e) {
		this.dimensions.push(e), e.isCalculationCoord = !0, this._fullDimCount++, this._updateDimOmitted(!0);
	}, e;
}();
function jC(e) {
	return e instanceof AC;
}
function MC(e) {
	for (var t = K(), n = 0; n < (e || []).length; n++) {
		var r = e[n], i = W(r) ? r.name : r;
		i != null && t.get(i) == null && t.set(i, n);
	}
	return t;
}
function NC(e) {
	var t = OC(e);
	return t.dimNameMap ||= MC(e.dimensionsDefine);
}
function PC(e) {
	return e > 30;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/SeriesData.js
var FC = W, IC = L, LC = typeof Int32Array > "u" ? Array : Int32Array, RC = "e\0\0", zC = -1, BC = [
	"hasItemOption",
	"_nameList",
	"_idList",
	"_invertedIndicesMap",
	"_dimSummary",
	"userOutput",
	"_rawData",
	"_dimValueGetter",
	"_nameDimIdx",
	"_idDimIdx",
	"_nameRepeatCount"
], VC = ["_approximateExtent"], HC, UC, WC, GC, KC, qC, JC, YC = function() {
	function e(e, t) {
		this.type = "list", this._dimOmitted = !1, this._nameList = [], this._idList = [], this._visual = {}, this._layout = {}, this._itemVisuals = [], this._itemLayouts = [], this._graphicEls = [], this._approximateExtent = {}, this._calculationInfo = {}, this.hasItemOption = !1, this.TRANSFERABLE_METHODS = [
			"cloneShallow",
			"downSample",
			"minmaxDownSample",
			"lttbDownSample",
			"map"
		], this.CHANGABLE_METHODS = ["filterSelf", "selectRange"], this.DOWNSAMPLE_METHODS = [
			"downSample",
			"minmaxDownSample",
			"lttbDownSample"
		];
		var n, r = !1;
		jC(e) ? (n = e.dimensions, this._dimOmitted = e.isDimensionOmitted(), this._schema = e) : (r = !0, n = e), n ||= ["x", "y"];
		for (var i = {}, a = [], o = {}, s = !1, c = {}, l = 0; l < n.length; l++) {
			var u = n[l], d = U(u) ? new DC({ name: u }) : u instanceof DC ? u : new DC(u), f = d.name;
			d.type = d.type || "float", d.coordDim || (d.coordDim = f, d.coordDimIndex = 0);
			var p = d.otherDims = d.otherDims || {};
			a.push(f), i[f] = d, c[f] != null && (s = !0), d.createInvertedIndices && (o[f] = []), r && (d.storeDimIndex = l), p.itemName === 0 && (this._nameDimIdx = d.storeDimIndex), p.itemId === 0 && (this._idDimIdx = d.storeDimIndex);
		}
		if (this.dimensions = a, this._dimInfos = i, this._initGetDimensionInfo(s), this.hostModel = t, this._invertedIndicesMap = o, this._dimOmitted) {
			var m = this._dimIdxToName = K();
			I(a, function(e) {
				m.set(i[e].storeDimIndex, e);
			});
		}
	}
	return e.prototype.getDimension = function(e) {
		var t = this._recognizeDimIndex(e);
		if (t == null) return e;
		if (t = e, !this._dimOmitted) return this.dimensions[t];
		var n = this._dimIdxToName.get(t);
		if (n != null) return n;
		var r = this._schema.getSourceDimension(t);
		if (r) return r.name;
	}, e.prototype.getDimensionIndex = function(e) {
		var t = this._recognizeDimIndex(e);
		if (t != null) return t;
		if (e == null) return -1;
		var n = this._getDimInfo(e);
		return n ? n.storeDimIndex : this._dimOmitted ? this._schema.getSourceDimensionIndex(e) : -1;
	}, e.prototype._recognizeDimIndex = function(e) {
		if (ce(e) || e != null && !isNaN(e) && !this._getDimInfo(e) && (!this._dimOmitted || this._schema.getSourceDimensionIndex(e) < 0)) return +e;
	}, e.prototype._getStoreDimIndex = function(e) {
		return this.getDimensionIndex(e);
	}, e.prototype.getDimensionInfo = function(e) {
		return this._getDimInfo(this.getDimension(e));
	}, e.prototype._initGetDimensionInfo = function(e) {
		var t = this._dimInfos;
		this._getDimInfo = e ? function(e) {
			return t.hasOwnProperty(e) ? t[e] : void 0;
		} : function(e) {
			return t[e];
		};
	}, e.prototype.getDimensionsOnCoord = function() {
		return this._dimSummary.dataDimsOnCoord.slice();
	}, e.prototype.mapDimension = function(e, t) {
		var n = this._dimSummary;
		if (t == null) return n.encodeFirstDimNotExtra[e];
		var r = n.encode[e];
		return r ? r[t] : null;
	}, e.prototype.mapDimensionsAll = function(e) {
		return (this._dimSummary.encode[e] || []).slice();
	}, e.prototype.getStore = function() {
		return this._store;
	}, e.prototype.initData = function(e, t, n) {
		var r = this, i;
		if (e instanceof zv && (i = e), !i) {
			var a = this.dimensions, o = N_(e) || ne(e) ? new Y_(e, a.length) : e;
			i = new zv();
			var s = IC(a, function(e) {
				return {
					type: r._dimInfos[e].type,
					property: e
				};
			});
			i.initData(o, s, n);
		}
		this._store = i, this._nameList = (t || []).slice(), this._idList = [], this._nameRepeatCount = {}, this._doInit(0, i.count()), this._dimSummary = CC(this, this._schema), this.userOutput = this._dimSummary.userOutput;
	}, e.prototype.appendData = function(e) {
		var t = this._store.appendData(e);
		this._doInit(t[0], t[1]);
	}, e.prototype.appendValues = function(e, t) {
		var n = this._store.appendValues(e, t && t.length), r = n.start, i = n.end, a = this._shouldMakeIdFromName();
		if (this._updateOrdinalMeta(), t) for (var o = r; o < i; o++) {
			var s = o - r;
			this._nameList[o] = t[s], a && JC(this, o);
		}
	}, e.prototype._updateOrdinalMeta = function() {
		for (var e = this._store, t = this.dimensions, n = 0; n < t.length; n++) {
			var r = this._dimInfos[t[n]];
			r.ordinalMeta && e.collectOrdinalMeta(r.storeDimIndex, r.ordinalMeta);
		}
	}, e.prototype._shouldMakeIdFromName = function() {
		var e = this._store.getProvider();
		return this._idDimIdx == null && e.getSource().sourceFormat !== "typedArray" && !e.fillStorage;
	}, e.prototype._doInit = function(e, t) {
		if (!(e >= t)) {
			var n = this._store.getProvider();
			this._updateOrdinalMeta();
			var r = this._nameList, i = this._idList;
			if (n.getSource().sourceFormat === "original" && !n.pure) for (var a = [], o = e; o < t; o++) {
				var s = n.getItem(o, a);
				if (!this.hasItemOption && Ko(s) && (this.hasItemOption = !0), s) {
					var c = s.name;
					r[o] == null && c != null && (r[o] = ns(c, null));
					var l = s.id;
					i[o] == null && l != null && (i[o] = ns(l, null));
				}
			}
			if (this._shouldMakeIdFromName()) for (var o = e; o < t; o++) JC(this, o);
			HC(this);
		}
	}, e.prototype.getApproximateExtent = function(e, t) {
		return this._approximateExtent[e] || this._store.getDataExtent(this._getStoreDimIndex(e), t);
	}, e.prototype.setApproximateExtent = function(e, t) {
		t = this.getDimension(t), this._approximateExtent[t] = e.slice();
	}, e.prototype.getCalculationInfo = function(e) {
		return this._calculationInfo[e];
	}, e.prototype.setCalculationInfo = function(e, t) {
		FC(e) ? M(this._calculationInfo, e) : this._calculationInfo[e] = t;
	}, e.prototype.getName = function(e) {
		var t = this.getRawIndex(e), n = this._nameList[t];
		return n == null && this._nameDimIdx != null && (n = WC(this, this._nameDimIdx, t)), n ??= "", n;
	}, e.prototype._getCategory = function(e, t) {
		var n = this._store.get(e, t), r = this._store.getOrdinalMeta(e);
		return r ? r.categories[n] : n;
	}, e.prototype.getId = function(e) {
		return UC(this, this.getRawIndex(e));
	}, e.prototype.count = function() {
		return this._store.count();
	}, e.prototype.get = function(e, t) {
		var n = this._store, r = this._dimInfos[e];
		if (r) return n.get(r.storeDimIndex, t);
	}, e.prototype.getByRawIndex = function(e, t) {
		var n = this._store, r = this._dimInfos[e];
		if (r) return n.getByRawIndex(r.storeDimIndex, t);
	}, e.prototype.getIndices = function() {
		return this._store.getIndices();
	}, e.prototype.getDataExtent = function(e) {
		return this._store.getDataExtent(this._getStoreDimIndex(e), null);
	}, e.prototype.getSum = function(e) {
		return this._store.getSum(this._getStoreDimIndex(e));
	}, e.prototype.getMedian = function(e) {
		return this._store.getMedian(this._getStoreDimIndex(e));
	}, e.prototype.getValues = function(e, t) {
		var n = this, r = this._store;
		return V(e) ? r.getValues(IC(e, function(e) {
			return n._getStoreDimIndex(e);
		}), t) : r.getValues(e);
	}, e.prototype.hasValue = function(e) {
		for (var t = this._dimSummary.dataDimIndicesOnCoord, n = 0, r = t.length; n < r; n++) if (isNaN(this._store.get(t[n], e))) return !1;
		return !0;
	}, e.prototype.indexOfName = function(e) {
		for (var t = 0, n = this._store.count(); t < n; t++) if (this.getName(t) === e) return t;
		return -1;
	}, e.prototype.getRawIndex = function(e) {
		return this._store.getRawIndex(e);
	}, e.prototype.indexOfRawIndex = function(e) {
		return this._store.indexOfRawIndex(e);
	}, e.prototype.rawIndexOf = function(e, t) {
		var n = e && this._invertedIndicesMap[e], r = n && n[t];
		return r == null || isNaN(r) ? zC : r;
	}, e.prototype.each = function(e, t, n) {
		H(e) && (n = t, t = e, e = []);
		var r = n || this, i = IC(GC(e), this._getStoreDimIndex, this);
		this._store.each(i, r ? z(t, r) : t);
	}, e.prototype.filterSelf = function(e, t, n) {
		H(e) && (n = t, t = e, e = []);
		var r = n || this, i = IC(GC(e), this._getStoreDimIndex, this);
		return this._store = this._store.filter(i, r ? z(t, r) : t), this;
	}, e.prototype.selectRange = function(e) {
		var t = this, n = {}, r = R(e), i = [];
		return I(r, function(r) {
			var a = t._getStoreDimIndex(r);
			n[a] = e[r], i.push(a);
		}), this._store = this._store.selectRange(n), this;
	}, e.prototype.mapArray = function(e, t, n) {
		H(e) && (n = t, t = e, e = []), n ||= this;
		var r = [];
		return this.each(e, function() {
			r.push(t && t.apply(this, arguments));
		}, n), r;
	}, e.prototype.map = function(e, t, n, r) {
		var i = n || r || this, a = IC(GC(e), this._getStoreDimIndex, this), o = qC(this);
		return o._store = this._store.map(a, i ? z(t, i) : t), o;
	}, e.prototype.modify = function(e, t, n, r) {
		var i = n || r || this, a = IC(GC(e), this._getStoreDimIndex, this);
		this._store.modify(a, i ? z(t, i) : t);
	}, e.prototype.downSample = function(e, t, n, r) {
		var i = qC(this);
		return i._store = this._store.downSample(this._getStoreDimIndex(e), t, n, r), i;
	}, e.prototype.minmaxDownSample = function(e, t) {
		var n = qC(this);
		return n._store = this._store.minmaxDownSample(this._getStoreDimIndex(e), t), n;
	}, e.prototype.lttbDownSample = function(e, t) {
		var n = qC(this);
		return n._store = this._store.lttbDownSample(this._getStoreDimIndex(e), t), n;
	}, e.prototype.getRawDataItem = function(e) {
		return this._store.getRawDataItem(e);
	}, e.prototype.getItemModel = function(e) {
		var t = this.hostModel;
		return new Pm(this.getRawDataItem(e), t, t && t.ecModel);
	}, e.prototype.diff = function(e) {
		var t = this;
		return new xC(e ? e.getStore().getIndices() : [], this.getStore().getIndices(), function(t) {
			return UC(e, t);
		}, function(e) {
			return UC(t, e);
		});
	}, e.prototype.getVisual = function(e) {
		var t = this._visual;
		return t && t[e];
	}, e.prototype.setVisual = function(e, t) {
		this._visual = this._visual || {}, FC(e) ? M(this._visual, e) : this._visual[e] = t;
	}, e.prototype.getItemVisual = function(e, t) {
		var n = this._itemVisuals[e];
		return (n && n[t]) ?? this.getVisual(t);
	}, e.prototype.hasItemVisual = function() {
		return this._itemVisuals.length > 0;
	}, e.prototype.ensureUniqueItemVisual = function(e, t) {
		var n = this._itemVisuals, r = n[e];
		r ||= n[e] = {};
		var i = r[t];
		return i ?? (i = this.getVisual(t), V(i) ? i = i.slice() : FC(i) && (i = M({}, i)), r[t] = i), i;
	}, e.prototype.setItemVisual = function(e, t, n) {
		var r = this._itemVisuals[e] || {};
		this._itemVisuals[e] = r, FC(t) ? M(r, t) : r[t] = n;
	}, e.prototype.clearAllVisual = function() {
		this._visual = {}, this._itemVisuals = [];
	}, e.prototype.setLayout = function(e, t) {
		FC(e) ? M(this._layout, e) : this._layout[e] = t;
	}, e.prototype.getLayout = function(e) {
		return this._layout[e];
	}, e.prototype.getItemLayout = function(e) {
		return this._itemLayouts[e];
	}, e.prototype.setItemLayout = function(e, t, n) {
		this._itemLayouts[e] = n ? M(this._itemLayouts[e] || {}, t) : t;
	}, e.prototype.clearItemLayouts = function() {
		this._itemLayouts.length = 0;
	}, e.prototype.setItemGraphicEl = function(e, t) {
		_u(this.hostModel && this.hostModel.seriesIndex, this.dataType, e, t), this._graphicEls[e] = t;
	}, e.prototype.getItemGraphicEl = function(e) {
		return this._graphicEls[e];
	}, e.prototype.eachItemGraphicEl = function(e, t) {
		I(this._graphicEls, function(n, r) {
			n && e && e.call(t, n, r);
		});
	}, e.prototype.cloneShallow = function(t) {
		return t ||= new e(this._schema ? this._schema : IC(this.dimensions, this._getDimInfo, this), this.hostModel), KC(t, this), t._store = this._store, t;
	}, e.prototype.wrapMethod = function(e, t) {
		var n = this[e];
		H(n) && (this.__wrappedMethods = this.__wrappedMethods || [], this.__wrappedMethods.push(e), this[e] = function() {
			var e = n.apply(this, arguments);
			return t.apply(this, [e].concat(ge(arguments)));
		});
	}, e.internalField = function() {
		HC = function(e) {
			var t = e._invertedIndicesMap;
			I(t, function(n, r) {
				var i = e._dimInfos[r], a = i.ordinalMeta, o = e._store;
				if (a) {
					n = t[r] = new LC(a.categories.length);
					for (var s = 0; s < n.length; s++) n[s] = zC;
					for (var s = 0; s < o.count(); s++) n[o.get(i.storeDimIndex, s)] = s;
				}
			});
		}, WC = function(e, t, n) {
			return ns(e._getCategory(t, n), null);
		}, UC = function(e, t) {
			var n = e._idList[t];
			return n == null && e._idDimIdx != null && (n = WC(e, e._idDimIdx, t)), n ??= RC + t, n;
		}, GC = function(e) {
			return V(e) || (e = e == null ? [] : [e]), e;
		}, qC = function(t) {
			var n = new e(t._schema ? t._schema : IC(t.dimensions, t._getDimInfo, t), t.hostModel);
			return KC(n, t), n;
		}, KC = function(e, t) {
			I(BC.concat(t.__wrappedMethods || []), function(n) {
				t.hasOwnProperty(n) && (e[n] = t[n]);
			}), e.__wrappedMethods = t.__wrappedMethods, I(VC, function(n) {
				e[n] = A(t[n]);
			}), e._calculationInfo = M({}, t._calculationInfo);
		}, JC = function(e, t) {
			var n = e._nameList, r = e._idList, i = e._nameDimIdx, a = e._idDimIdx, o = n[t], s = r[t];
			if (o == null && i != null && (n[t] = o = WC(e, i, t)), s == null && a != null && (r[t] = s = WC(e, a, t)), s == null && o != null) {
				var c = e._nameRepeatCount, l = c[o] = (c[o] || 0) + 1;
				s = o, l > 1 && (s += "__ec__" + l), r[t] = s;
			}
		};
	}(), e;
}();
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/helper/createDimensions.js
function XC(e, t) {
	N_(e) || (e = F_(e)), t ||= {};
	var n = t.coordDimensions || [], r = t.dimensionsDefine || e.dimensionsDefine || [], i = K(), a = [], o = ZC(e, n, r, t.dimensionsCount), s = t.canOmitUnusedDimensions && PC(o), c = r === e.dimensionsDefine, l = c ? NC(e) : MC(r), u = t.encodeDefine;
	!u && t.encodeDefaulter && (u = t.encodeDefaulter(e, o));
	for (var d = K(u), f = new Mv(o), p = 0; p < f.length; p++) f[p] = -1;
	function m(e) {
		var t = f[e];
		if (t < 0) {
			var n = r[e], i = W(n) ? n : { name: n }, o = new DC(), s = i.name;
			return s != null && l.get(s) != null && (o.name = o.displayName = s), i.type != null && (o.type = i.type), i.displayName != null && (o.displayName = i.displayName), f[e] = a.length, o.storeDimIndex = e, a.push(o), o;
		}
		return a[t];
	}
	if (!s) for (var p = 0; p < o; p++) m(p);
	d.each(function(e, t) {
		var n = Ho(e).slice();
		if (n.length === 1 && !U(n[0]) && n[0] < 0) {
			d.set(t, !1);
			return;
		}
		var r = d.set(t, []);
		I(n, function(e, n) {
			var i = U(e) ? l.get(e) : e;
			i != null && i < o && (r[n] = i, g(m(i), t, n));
		});
	});
	var h = 0;
	I(n, function(e) {
		var t, n, r, i;
		if (U(e)) t = e, i = {};
		else {
			i = e, t = i.name;
			var a = i.ordinalMeta;
			i.ordinalMeta = null, i = M({}, i), i.ordinalMeta = a, n = i.dimsDef, r = i.otherDims, i.name = i.coordDim = i.coordDimIndex = i.dimsDef = i.otherDims = null;
		}
		var s = d.get(t);
		if (s !== !1) {
			if (s = Ho(s), !s.length) for (var l = 0; l < (n && n.length || 1); l++) {
				for (; h < o && m(h).coordDim != null;) h++;
				h < o && s.push(h++);
			}
			I(s, function(e, a) {
				var o = m(e);
				if (c && i.type != null && (o.type = i.type), g(N(o, i), t, a), o.name == null && n) {
					var s = n[a];
					!W(s) && (s = { name: s }), o.name = o.displayName = s.name, o.defaultTooltip = s.defaultTooltip;
				}
				r && N(o.otherDims, r);
			});
		}
	});
	function g(e, t, n) {
		vu.get(t) == null ? (e.coordDim = t, e.coordDimIndex = n, i.set(t, !0)) : e.otherDims[t] = n;
	}
	var _ = t.generateCoord, v = t.generateCoordCount, y = v != null;
	v = _ ? v || 1 : 0;
	var b = _ || "value";
	function x(e) {
		e.name ??= e.coordDim;
	}
	if (s) I(a, function(e) {
		x(e);
	}), a.sort(function(e, t) {
		return e.storeDimIndex - t.storeDimIndex;
	});
	else for (var S = 0; S < o; S++) {
		var C = m(S);
		C.coordDim ?? (C.coordDim = QC(b, i, y), C.coordDimIndex = 0, (!_ || v <= 0) && (C.isExtraCoord = !0), v--), x(C), C.type == null && (jg(e, S) === Tg.Must || C.isExtraCoord && (C.otherDims.itemName != null || C.otherDims.seriesName != null)) && (C.type = "ordinal");
	}
	return As(a, function(e) {
		return e.name;
	}, function(e, t) {
		t > 0 && (e.name += t - 1);
	}), new AC({
		source: e,
		dimensions: a,
		fullDimensionCount: o,
		dimensionOmitted: s
	});
}
function ZC(e, t, n, r) {
	var i = Math.max(e.dimensionsDetectedCount || 1, t.length, n.length, r || 0);
	return I(t, function(e) {
		var t;
		W(e) && (t = e.dimsDef) && (i = Math.max(i, t.length));
	}), i;
}
function QC(e, t, n) {
	if (n || t.hasKey(e)) {
		for (var r = 0; t.hasKey(e + r);) r++;
		e += r;
	}
	return t.set(e, !0), e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/model/referHelper.js
var $C = function() {
	function e(e) {
		this.coordSysDims = [], this.axisMap = K(), this.categoryAxisMap = K(), this.coordSysName = e;
	}
	return e;
}();
function ew(e) {
	var t = e.get("coordinateSystem"), n = new $C(t), r = tw[t];
	if (r) return r(e, n, n.axisMap, n.categoryAxisMap), n;
}
var tw = {
	cartesian2d: function(e, t, n, r) {
		var i = e.getReferringComponents("xAxis", ds).models[0], a = e.getReferringComponents("yAxis", ds).models[0];
		t.coordSysDims = ["x", "y"], n.set("x", i), n.set("y", a), nw(i) && (r.set("x", i), t.firstCategoryDimIndex = 0), nw(a) && (r.set("y", a), t.firstCategoryDimIndex ??= 1);
	},
	singleAxis: function(e, t, n, r) {
		var i = e.getReferringComponents("singleAxis", ds).models[0];
		t.coordSysDims = ["single"], n.set("single", i), nw(i) && (r.set("single", i), t.firstCategoryDimIndex = 0);
	},
	polar: function(e, t, n, r) {
		var i = e.getReferringComponents("polar", ds).models[0], a = i.findAxisModel("radiusAxis"), o = i.findAxisModel("angleAxis");
		t.coordSysDims = ["radius", "angle"], n.set("radius", a), n.set("angle", o), nw(a) && (r.set("radius", a), t.firstCategoryDimIndex = 0), nw(o) && (r.set("angle", o), t.firstCategoryDimIndex ??= 1);
	},
	geo: function(e, t, n, r) {
		t.coordSysDims = ["lng", "lat"];
	},
	parallel: function(e, t, n, r) {
		var i = e.ecModel, a = i.getComponent("parallel", e.get("parallelIndex")), o = t.coordSysDims = a.dimensions.slice();
		I(a.parallelAxisIndex, function(e, a) {
			var s = i.getComponent("parallelAxis", e), c = o[a];
			n.set(c, s), nw(s) && (r.set(c, s), t.firstCategoryDimIndex ??= a);
		});
	},
	matrix: function(e, t, n, r) {
		var i = e.getReferringComponents("matrix", ds).models[0];
		t.coordSysDims = ["x", "y"];
		var a = i.getDimensionModel("x"), o = i.getDimensionModel("y");
		n.set("x", a), n.set("y", o), r.set("x", a), r.set("y", o);
	}
};
function nw(e) {
	return e.get("type") === "category";
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/helper/dataStackHelper.js
function rw(e, t, n) {
	n ||= {};
	var r = n.byIndex, i = n.stackedCoordDimension, a, o, s;
	iw(t) ? a = t : (o = t.schema, a = o.dimensions, s = t.store);
	var c = !!(e && e.get("stack")), l, u, d, f, p = !0;
	function m(e) {
		return e.type !== "ordinal" && e.type !== "time";
	}
	if (I(a, function(e, t) {
		U(e) && (a[t] = e = { name: e }), m(e) || (p = !1);
	}), I(a, function(e, t) {
		c && !e.isExtraCoord && (!r && !l && e.ordinalMeta && (l = e), !u && m(e) && (!p || e.coordDim !== "x" && e.coordDim !== "angle") && (!i || i === e.coordDim) && (u = e));
	}), u && !r && !l && (r = !0), u) {
		d = "__\0ecstackresult_" + e.id, f = "__\0ecstackedover_" + e.id, l && (l.createInvertedIndices = !0);
		var h = u.coordDim, g = u.type, _ = 0;
		I(a, function(e) {
			e.coordDim === h && _++;
		});
		var v = {
			name: d,
			coordDim: h,
			coordDimIndex: _,
			type: g,
			isExtraCoord: !0,
			isCalculationCoord: !0,
			storeDimIndex: a.length
		}, y = {
			name: f,
			coordDim: f,
			coordDimIndex: _ + 1,
			type: g,
			isExtraCoord: !0,
			isCalculationCoord: !0,
			storeDimIndex: a.length + 1
		};
		o ? (s && (v.storeDimIndex = s.ensureCalculationDimension(f, g), y.storeDimIndex = s.ensureCalculationDimension(d, g)), o.appendCalculationDimension(v), o.appendCalculationDimension(y)) : (a.push(v), a.push(y));
	}
	return {
		stackedDimension: u && u.name,
		stackedByDimension: l && l.name,
		isStackedByIndex: r,
		stackedOverDimension: f,
		stackResultDimension: d
	};
}
function iw(e) {
	return !jC(e.schema);
}
function aw(e, t) {
	return !!t && t === e.getCalculationInfo("stackedDimension");
}
function ow(e, t) {
	return aw(e, t) ? e.getCalculationInfo("stackResultDimension") : t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/helper/createSeriesData.js
function sw(e, t) {
	var n = e.get("coordinateSystem"), r = Xh.get(n), i;
	return t && t.coordSysDims && (i = L(t.coordSysDims, function(e) {
		var n = { name: e }, r = t.axisMap.get(e);
		return r && (n.type = TC(r.get("type"))), n;
	})), i ||= r && (r.getDimensionsInfo ? r.getDimensionsInfo() : r.dimensions.slice()) || ["x", "y"], i;
}
function cw(e, t, n) {
	var r, i;
	return n && I(e, function(e, a) {
		var o = e.coordDim, s = n.categoryAxisMap.get(o);
		s && (r ??= a, e.ordinalMeta = s.getOrdinalMeta(), t && (e.createInvertedIndices = !0)), e.otherDims.itemName != null && (i = !0);
	}), !i && r != null && (e[r].otherDims.itemName = 0), r;
}
function lw(e, t, n) {
	n ||= {};
	var r = t.getSourceManager(), i, a = !1;
	e ? (a = !0, i = F_(e)) : (i = r.getSource(), a = i.sourceFormat === yu);
	var o = ew(t), s = sw(t, o), c = n.useEncodeDefaulter, l = H(c) ? c : c ? B(Og, s, t) : null, u = {
		coordDimensions: s,
		generateCoord: n.generateCoord,
		encodeDefine: t.getEncode(),
		encodeDefaulter: l,
		canOmitUnusedDimensions: !a
	}, d = XC(i, u), f = cw(d.dimensions, n.createInvertedIndices, o), p = a ? null : r.getSharedDataStore(d), m = rw(t, {
		schema: d,
		store: p
	}), h = new YC(d, t);
	h.setCalculationInfo(m);
	var g = f != null && uw(i) ? function(e, t, n, r) {
		return r === f ? n : this.defaultDimValueGetter(e, t, n, r);
	} : null;
	return h.hasItemOption = !1, h.initData(a ? i : p, null, g), h;
}
function uw(e) {
	if (e.sourceFormat === "original") return !V(Go(dw(e.data || [])));
}
function dw(e) {
	for (var t = 0; t < e.length && e[t] == null;) t++;
	return e[t];
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/Scale.js
var fw = function() {
	function e() {}
	return e.prototype.isBlank = function() {
		return this._isBlank;
	}, e.prototype.setBlank = function(e) {
		this._isBlank = e;
	}, e;
}();
Ys(fw);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/data/OrdinalMeta.js
var pw = 0, mw = function() {
	function e(e) {
		this.categories = e.categories || [], this._needCollect = e.needCollect, this._deduplication = e.deduplication, this.uid = ++pw, this._onCollect = e.onCollect;
	}
	return e.createByAxisModel = function(t) {
		var n = t.option, r = n.data, i = r && L(r, hw);
		return new e({
			categories: i,
			needCollect: !i,
			deduplication: n.dedplication !== !1
		});
	}, e.prototype.getOrdinal = function(e) {
		return this._getOrCreateMap().get(e);
	}, e.prototype.parseAndCollect = function(e) {
		var t, n = this._needCollect;
		if (!U(e) && !n) return e;
		if (n && !this._deduplication) return t = this.categories.length, this.categories[t] = e, this._onCollect && this._onCollect(e, t), t;
		var r = this._getOrCreateMap();
		return t = r.get(e), t ?? (n ? (t = this.categories.length, this.categories[t] = e, r.set(e, t), this._onCollect && this._onCollect(e, t)) : t = NaN), t;
	}, e.prototype._getOrCreateMap = function() {
		return this._map ||= K(this.categories);
	}, e;
}();
function hw(e) {
	return W(e) && e.value != null ? e.value : e + "";
}
var gw = R({
	needTransform: 1,
	normalize: 1,
	scale: 1,
	transformIn: 1,
	transformOut: 1,
	contain: 1,
	getExtent: 1,
	getExtentUnsafe: 1,
	setExtent: 1,
	setExtent2: 1,
	getFilter: 1,
	sanitize: 1,
	getDefaultStartValue: 1,
	freeze: 1
});
function _w(e, t, n) {
	var r;
	e ||= {};
	var i = $m();
	if (i) {
		var a = i.createBreakScaleMapper(t, n);
		a.hasBreaks() && (I(gw, function(t) {
			a[t] && (e[t] = z(a[t], a));
		}), r = a);
	}
	return r ?? ww(e, n), {
		brk: r,
		mapper: e
	};
}
function vw(e, t) {
	I(gw, function(n) {
		e[n] = t[n];
	});
}
function yw(e, t) {
	e.freeze = Ae;
}
function bw(e) {
	return e.getExtentUnsafe(0, 2);
}
function xw(e, t) {
	return e.getExtentUnsafe(1, t) || e.getExtentUnsafe(0, t);
}
function Sw(e) {
	var t = xw(e, 3);
	return t[1] - t[0];
}
function Cw(e) {
	var t = e.getExtentUnsafe(0, 3);
	return t[1] - t[0];
}
function ww(e, t) {
	var n = e || {}, r = [];
	return n._extents = r, r[0] = t ? t.slice() : ys(), M(n, Tw), n;
}
var Tw = {
	needTransform: function() {
		return !1;
	},
	normalize: function(e) {
		var t = this._extents[1] || this._extents[0];
		return t[1] === t[0] ? .5 : (e - t[0]) / (t[1] - t[0]);
	},
	scale: function(e) {
		var t = this._extents[1] || this._extents[0];
		return e * (t[1] - t[0]) + t[0];
	},
	transformIn: function(e) {
		return e;
	},
	transformOut: function(e) {
		return e;
	},
	contain: function(e) {
		var t = xw(this, null);
		return e >= t[0] && e <= t[1];
	},
	getExtent: function() {
		return this._extents[0].slice();
	},
	getExtentUnsafe: function(e) {
		return this._extents[e];
	},
	setExtent: function(e, t) {
		Ew(this._extents, 0, e, t);
	},
	setExtent2: function(e, t, n) {
		var r = this._extents;
		r[e] || (r[e] = r[0].slice()), Ew(r, e, t, n);
	},
	freeze: function() {}
};
function Ew(e, t, n, r) {
	Ts(n, r) && (e[t][0] = n, e[t][1] = r);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/helper.js
function Dw(e) {
	return Ow(e) || Aw(e);
}
function Ow(e) {
	return e.type === "interval";
}
function kw(e) {
	return e.type === "time";
}
function Aw(e) {
	return e.type === "log";
}
function jw(e) {
	return e.type === "ordinal";
}
function Mw(e) {
	var t = To(e), n = ro(10, t), r = eo(e / n);
	return r ? r === 2 ? r = 3 : r === 3 ? r = 5 : r *= 2 : r = 1, Y(r * n, -t);
}
function Nw(e) {
	return ho(e) + 2;
}
function Pw(e, t) {
	return io(e) / io(t);
}
function Fw(e, t, n) {
	var r = n && n.lookup;
	if (r) {
		for (var i = 0; i < r.from.length; i++) if (e === r.from[i]) return r.to[i];
	}
	return ro(t, e);
}
function Iw(e, t, n) {
	var r = e.slice();
	if (r[0] === r[1]) {
		var i = n && n.ctnShp;
		if (r[0] !== 0) {
			var a = $a(r[0]);
			t[1] || (r[1] += a / 2), r[0] -= a / 2;
		} else i && (r[0] = -1), r[1] = 1;
	}
	return (!ws(r[0]) || !ws(r[1])) && (r[0] = 0, r[1] = 1), r[1] < r[0] && r.reverse(), r;
}
function Lw(e, t) {
	return [e[0] !== t[0], e[1] !== t[1]];
}
function Rw(e, t) {
	return e ||= t, eo(J(e, 1));
}
function zw(e, t, n) {
	var r = bw(e), i = r[0], a = e.count(), o = Math.max((t || 0) + 1, 1);
	i !== 0 && o > 1 && a / o > 2 && (i = Math.round(Math.ceil(i / o) * o)), i !== r[0] && c(r[0], !0, !0);
	for (var s = i; s <= r[1]; s += o) c(s, !1, s === r[0] || s === r[1]);
	s - o !== r[1] && c(r[1], !0, !0);
	function c(e, t, r) {
		n({
			value: e,
			offInterval: t
		}, r);
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/Ordinal.js
var Bw = function(e) {
	i(t, e);
	function t(n) {
		var r = e.call(this) || this;
		r.type = "ordinal", r.parse = t.parse, vw(r, t.decoratedMethods);
		var i = n.ordinalMeta;
		i ||= new mw({}), V(i) && (i = new mw({ categories: L(i, function(e) {
			return W(e) ? e.value : e;
		}) })), r._ordinalMeta = i;
		var a = _w(null, null, n.extent || [0, i.categories.length - 1]);
		return r._mapper = a.mapper, yw(r, a.mapper), r;
	}
	return t.parse = function(e) {
		return e == null ? e = NaN : U(e) ? (e = this._ordinalMeta.getOrdinal(e), e ??= NaN) : e = eo(e), e;
	}, t.prototype.getTicks = function() {
		var e = [];
		return zw(this, 0, function(t) {
			e.push(t);
		}), e;
	}, t.prototype.getMinorTicks = function(e) {}, t.prototype.setSortInfo = function(e) {
		if (e == null) {
			this._ordinalNumbersByTick = this._ticksByOrdinalNumber = null;
			return;
		}
		for (var t = e.ordinalNumbers, n = this._ordinalNumbersByTick = [], r = this._ticksByOrdinalNumber = [], i = 0, a = this._ordinalMeta.categories.length, o = Qa(a, t.length); i < o; ++i) {
			var s = n[i] = t[i];
			r[s] = i;
		}
		for (var c = 0; i < a; ++i) {
			for (; r[c] != null;) c++;
			n[i] = c, r[c] = i;
		}
	}, t.prototype._getTickNumber = function(e) {
		var t = this._ticksByOrdinalNumber;
		return t && e >= 0 && e < t.length ? t[e] : e;
	}, t.prototype.getRawOrdinalNumber = function(e) {
		var t = this._ordinalNumbersByTick;
		return t && e >= 0 && e < t.length ? t[e] : e;
	}, t.prototype.getLabel = function(e) {
		if (!this.isBlank()) {
			var t = this.getRawOrdinalNumber(e.value), n = this._ordinalMeta.categories[t];
			return n == null ? "" : n + "";
		}
	}, t.prototype.count = function() {
		var e = bw(this._mapper);
		return e[1] - e[0] + 1;
	}, t.prototype.getOrdinalMeta = function() {
		return this._ordinalMeta;
	}, t.type = "ordinal", t.decoratedMethods = {
		needTransform: function() {
			return this._mapper.needTransform();
		},
		contain: function(e) {
			return this._mapper.contain(this._getTickNumber(e)) && e >= 0 && e < this._ordinalMeta.categories.length;
		},
		normalize: function(e) {
			return this._mapper.normalize(this._getTickNumber(e));
		},
		scale: function(e) {
			return this.getRawOrdinalNumber(eo(this._mapper.scale(e)));
		},
		transformIn: function(e, t) {
			return this._mapper.transformIn(this._getTickNumber(e), t);
		},
		transformOut: function(e, t) {
			return this.getRawOrdinalNumber(this._mapper.transformOut(e, t));
		},
		getExtent: function() {
			return this._mapper.getExtent();
		},
		getExtentUnsafe: function(e, t) {
			return this._mapper.getExtentUnsafe(e, t);
		},
		setExtent: function(e, t) {
			return this._mapper.setExtent(e, t);
		},
		setExtent2: function(e, t, n) {
			return this._mapper.setExtent2(e, t, n);
		}
	}, t;
}(fw);
fw.registerClass(Bw);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/minorTicks.js
function Vw(e, t, n, r) {
	for (var i = e.getTicks({ expandToNicedExtent: !0 }), a = [], o = e.getExtent(), s = 1; s < i.length; s++) {
		var c = i[s], l = i[s - 1];
		if (!(l.break || c.break)) {
			for (var u = 0, d = [], f = (c.value - l.value) / t, p = Nw(f); u < t - 1;) {
				var m = Y(l.value + (u + 1) * f, p);
				m > o[0] && m < o[1] && d.push(m), u++;
			}
			var h = $m();
			h && h.pruneTicksByBreak("auto", d, n, function(e) {
				return e;
			}, r, o), a.push(d);
		}
	}
	return a;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/Interval.js
var Hw = function(e) {
	i(t, e);
	function t(n) {
		var r = e.call(this) || this;
		return r.type = "interval", r.parse = t.parse, n ||= {}, r.brk = _w(r, eh(r, n), null).brk, r._cfg = {
			interval: 0,
			intervalPrecision: 2,
			intervalCount: void 0,
			niceExtent: void 0
		}, r;
	}
	return t.parse = function(e) {
		return e == null || e === "" ? NaN : Number(e);
	}, t.prototype.getConfig = function() {
		return A(this._cfg);
	}, t.prototype.setConfig = function(e) {
		var t = bw(this);
		this._cfg = e = A(e), e.niceExtent ??= t.slice(), e.intervalPrecision ??= Nw(e.interval);
	}, t.prototype.getTicks = function(e) {
		e ||= {};
		var t = this._cfg, n = t.interval, r = bw(this), i = t.niceExtent, a = t.intervalPrecision, o = $m(), s = this.brk, c = o && s, l = [];
		if (!n) return l;
		if (e.breakTicks === "only_break" && c) return o.addBreaksToTicks(l, s.breaks, r), l;
		var u = 3e3;
		r[0] < i[0] && l.push({ value: e.expandToNicedExtent ? Y(i[0] - n, a) : r[0] });
		for (var d = function(e, t) {
			return eo((t - e) / n);
		}, f = t.intervalCount, p = i[0], m = 0;; m++) {
			if (f == null) {
				if (p > i[1] || !isFinite(p) || !isFinite(i[1])) break;
			} else {
				if (m > f) break;
				p = Qa(p, i[1]), m === f && (p = i[1]);
			}
			if (l.push({ value: p }), p = Y(p + n, a), s) {
				var h = s.calcNiceTickMultiple(p, d);
				h >= 0 && (p = Y(p + h * n, a));
			}
			if (l.length > 0 && p === l[l.length - 1].value) break;
			if (l.length > u) return [];
		}
		var g = l.length ? l[l.length - 1].value : i[1];
		return r[1] > g && l.push({ value: e.expandToNicedExtent ? Y(g + n, a) : r[1] }), c && o.pruneTicksByBreak(e.pruneByBreak, l, s.breaks, function(e) {
			return e.value;
		}, t.interval, r), c && e.breakTicks !== "none" && o.addBreaksToTicks(l, s.breaks, r), l;
	}, t.prototype.getMinorTicks = function(e) {
		return Vw(this, e, th(this), this._cfg.interval);
	}, t.prototype.getLabel = function(e, t) {
		if (e == null) return "";
		var n = t && t.precision;
		return n == null ? n = ho(e.value) || 0 : n === "auto" && (n = this._cfg.intervalPrecision), zh(Y(e.value, n, !0));
	}, t.type = "interval", t;
}(fw);
fw.registerClass(Hw);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/Time.js
var Uw = function(e, t, n, r) {
	for (; n < r;) {
		var i = n + r >>> 1;
		e[i][1] < t ? n = i + 1 : r = i;
	}
	return n;
}, Ww = function(e) {
	i(t, e);
	function t(n) {
		var r = e.call(this) || this;
		return r.type = "time", r.parse = t.parse, r._locale = n.locale, r._useUTC = n.useUTC, r._interval = 0, r.brk = _w(r, eh(r, n), null).brk, r;
	}
	return t.prototype.getLabel = function(e) {
		return xh(e.value, fh[bh(vh(this._minLevelUnit))] || fh.second, this._useUTC, this._locale);
	}, t.prototype.getFormattedLabel = function(e, t, n) {
		return Sh(e, t, n, this._locale, this._useUTC);
	}, t.prototype.getTicks = function(e) {
		e ||= {};
		var t = this._interval, n = bw(this), r = $m(), i = this.brk, a = r && i, o = [];
		if (!t) return o;
		var s = this._useUTC;
		if (a && e.breakTicks === "only_break") return $m().addBreaksToTicks(o, i.breaks, n), o;
		o = eT(this._minLevelUnit, this._approxInterval, s, n, Cw(this), i);
		var c = ph.length - 1, l = 0;
		return I(o, function(e) {
			e.time && (c = Math.min(c, P(ph, e.time.upperTimeUnit)), l = Math.max(l, e.time.level));
		}), a && $m().pruneTicksByBreak(e.pruneByBreak, o, i.breaks, function(e) {
			return e.value;
		}, this._approxInterval, n), a && e.breakTicks !== "none" && $m().addBreaksToTicks(o, i.breaks, n, function(e) {
			for (var t = Math.max(P(ph, Ch(e.vmin, s)), P(ph, Ch(e.vmax, s))), n = 0, r = 0; r < ph.length; r++) if (!Kw(ph[r], e.vmin, e.vmax, s)) {
				n = r;
				break;
			}
			var i = Math.min(n, c);
			return {
				level: l,
				lowerTimeUnit: ph[Math.max(i, t)],
				upperTimeUnit: ph[i]
			};
		}), o;
	}, t.prototype.getMinorTicks = function(e) {
		return Vw(this, e, th(this), this._interval);
	}, t.prototype.setTimeInterval = function(e) {
		this._interval = e.interval, this._approxInterval = e.approxInterval, this._minLevelUnit = e.minLevelUnit;
	}, t.parse = function(e) {
		return ce(e) ? Math.round(e) : +Co(e);
	}, t.type = "time", t;
}(fw), Gw = [
	["second", rh],
	["minute", ih],
	["hour", ah],
	["quarter-day", ah * 6],
	["half-day", ah * 12],
	["day", oh * 1.2],
	["half-week", oh * 3.5],
	["week", oh * 7],
	["month", oh * 31],
	["quarter", oh * 95],
	["half-year", sh / 2],
	["year", sh]
];
function Kw(e, t, n, r) {
	return wh(new Date(t), e, r).getTime() === wh(new Date(n), e, r).getTime();
}
function qw(e, t) {
	return e /= oh, e > 16 ? 16 : e > 7.5 ? 7 : e > 3.5 ? 4 : e > 1.5 ? 2 : 1;
}
function Jw(e) {
	var t = 30 * oh;
	return e /= t, e > 6 ? 6 : e > 3 ? 3 : e > 2 ? 2 : 1;
}
function Yw(e) {
	return e /= ah, e > 12 ? 12 : e > 6 ? 6 : e > 3.5 ? 4 : e > 2 ? 2 : 1;
}
function Xw(e, t) {
	return e /= t ? ih : rh, e > 30 ? 30 : e > 20 ? 20 : e > 15 ? 15 : e > 10 ? 10 : e > 5 ? 5 : e > 2 ? 2 : 1;
}
function Zw(e) {
	return J(Eo(e, !0), 1);
}
function Qw(e, t, n) {
	var r = Math.max(0, P(ph, t) - 1);
	return wh(new Date(e), ph[r], n).getTime();
}
function $w(e, t) {
	var n = /* @__PURE__ */ new Date(0);
	n[e](1);
	var r = n.getTime();
	n[e](1 + t);
	var i = n.getTime() - r;
	return function(e, t) {
		return Math.max(0, Math.round((t - e) / i));
	};
}
function eT(e, t, n, r, i, a) {
	var o = 3e3, s = mh, c = 0;
	function l(e, t, n, i, s, l, u) {
		for (var d = $w(s, e), f = t, p = new Date(f); f < n && f <= r[1] && (u.push({ value: f }), !(c++ > o));) if (p[s](p[i]() + e), f = p.getTime(), a) {
			var m = a.calcNiceTickMultiple(f, d);
			m > 0 && (p[s](p[i]() + m * e), f = p.getTime());
		}
		u.push({
			value: f,
			notAdd: f > r[1]
		});
	}
	function u(e, i, a) {
		var o = [], s = !i.length;
		if (!Kw(vh(e), r[0], r[1], n)) {
			s && (i = [{ value: Qw(r[0], e, n) }, { value: r[1] }]);
			for (var c = 0; c < i.length - 1; c++) {
				var u = i[c].value, d = i[c + 1].value;
				if (u !== d) {
					var f = void 0, p = void 0, m = void 0, h = !1;
					switch (e) {
						case "year":
							f = Math.max(1, Math.round(t / oh / 365)), p = Th(n), m = Mh(n);
							break;
						case "half-year":
						case "quarter":
						case "month":
							f = Jw(t), p = Eh(n), m = Nh(n);
							break;
						case "week":
						case "half-week":
						case "day":
							f = qw(t, 31), p = Dh(n), m = Ph(n), h = !0;
							break;
						case "half-day":
						case "quarter-day":
						case "hour":
							f = Yw(t), p = Oh(n), m = Fh(n);
							break;
						case "minute":
							f = Xw(t, !0), p = kh(n), m = Ih(n);
							break;
						case "second":
							f = Xw(t, !1), p = Ah(n), m = Lh(n);
							break;
						case "millisecond":
							f = Zw(t), p = jh(n), m = Rh(n);
							break;
					}
					d >= r[0] && u <= r[1] && l(f, u, d, p, m, h, o), e === "year" && a.length > 1 && c === 0 && a.unshift({ value: a[0].value - f });
				}
			}
			for (var c = 0; c < o.length; c++) a.push(o[c]);
		}
	}
	for (var d = [], f = [], p = 0, m = 0, h = 0; h < s.length; ++h) {
		var g = vh(s[h]);
		if (yh(s[h]) && (u(s[h], d[d.length - 1] || [], f), g !== (s[h + 1] ? vh(s[h + 1]) : null))) {
			if (f.length) {
				m = p, f.sort(function(e, t) {
					return e.value - t.value;
				});
				for (var _ = [], v = 0; v < f.length; ++v) {
					var y = f[v].value;
					(v === 0 || f[v - 1].value !== y) && (_.push(f[v]), y >= r[0] && y <= r[1] && p++);
				}
				var b = i / t;
				if (p > b * 1.5 && m > b / 1.5 || (d.push(_), p > b || e === s[h])) break;
			}
			f = [];
		}
	}
	for (var x = ie(L(d, function(e) {
		return ie(e, function(e) {
			return e.value >= r[0] && e.value <= r[1] && !e.notAdd;
		});
	}), function(e) {
		return e.length > 0;
	}), S = x.length - 1, C = [], h = 0; h < x.length; ++h) for (var w = x[h], T = 0; T < w.length; ++T) {
		var E = Ch(w[T].value, n);
		C.push({
			value: w[T].value,
			time: {
				level: S - h,
				upperTimeUnit: E,
				lowerTimeUnit: E
			}
		});
	}
	As(C, js, null), C.sort(function(e, t) {
		return e.value - t.value;
	});
	var D = C[0], O = C[C.length - 1], k = Ch(r[0], n), A = Ch(r[1], n);
	return (!D || D.value > r[0]) && C.unshift({
		value: r[0],
		time: {
			level: 0,
			upperTimeUnit: k,
			lowerTimeUnit: k
		},
		notNice: !0
	}), (!O || O.value < r[1]) && C.push({
		value: r[1],
		time: {
			level: 0,
			upperTimeUnit: A,
			lowerTimeUnit: A
		},
		notNice: !0
	}), C;
}
var tT = function(e, t) {
	var n = e.getExtent();
	if (n[0] === n[1] && (n[0] -= oh, n[1] += oh), n[1] === -Infinity && n[0] === Infinity) {
		var r = /* @__PURE__ */ new Date();
		n[1] = +new Date(r.getFullYear(), r.getMonth(), r.getDate()), n[0] = n[1] - oh;
	}
	e.setExtent(n[0], n[1]);
	var i = Rw(t.splitNumber, 10), a = Cw(e) / i, o = t.minInterval, s = t.maxInterval;
	o != null && a < o && (a = o), s != null && a > s && (a = s);
	var c = Gw.length, l = Math.min(Uw(Gw, a, 0, c), c - 1), u = Gw[l][1], d = Gw[Math.max(l - 1, 0)][0];
	e.setTimeInterval({
		approxInterval: a,
		interval: u,
		minLevelUnit: d
	});
};
fw.registerClass(Ww);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/scale/Log.js
var nT = 0, rT = 1, iT = 2, aT = function(e) {
	i(t, e);
	function t(n) {
		var r = e.call(this) || this;
		r.type = "log", r.parse = Hw.parse, r.base = n.logBase || 10;
		var i = [], a = [], o = r._lookup = {
			from: i,
			to: a
		};
		i[nT] = i[rT] = a[nT] = a[rT] = NaN, vw(r, t.mapperMethods);
		var s = $m(), c = n.breakOption, l = { lookup: o };
		return s && s.parseAxisBreakOptionInwardTransform(c, r, { noNegative: !0 }, iT, l), r.powStub = new Hw({ breakParsed: l.original }), r.intervalStub = new Hw({ breakParsed: l.transformed }), yw(r, r.intervalStub), r;
	}
	return t.prototype.getTicks = function(e) {
		var t = this.base, n = this.powStub, r = $m(), i = this.intervalStub, a = { lookup: {
			from: i.getExtent(),
			to: n.getExtent()
		} };
		return L(i.getTicks(e || {}), function(e) {
			var i = e.value, o = Fw(i, t, a), s;
			if (r) {
				var c = r.getTicksBreakOutwardTransform(this, e, th(n), this._lookup);
				c && (s = c.vBreak, o = c.tickVal);
			}
			return {
				value: o,
				break: s
			};
		}, this);
	}, t.prototype.getMinorTicks = function(e) {
		return Vw(this, e, th(this.powStub), this.intervalStub.getConfig().interval);
	}, t.prototype.getLabel = function(e, t) {
		return this.intervalStub.getLabel(e, t);
	}, t.type = "log", t.mapperMethods = {
		needTransform: function() {
			return !0;
		},
		normalize: function(e) {
			return this.intervalStub.normalize(Pw(e, this.base));
		},
		scale: function(e) {
			return Fw(this.intervalStub.scale(e), this.base, null);
		},
		transformIn: function(e, t) {
			return e = Pw(e, this.base), t && t.depth === 2 ? e : this.intervalStub.transformIn(e, t);
		},
		transformOut: function(e, t) {
			var n = t ? t.depth : null;
			return oT.depth = n, sT.lookup = this._lookup, Fw(n === 2 ? e : this.intervalStub.transformOut(e, oT), this.base, sT);
		},
		contain: function(e) {
			return this.powStub.contain(e);
		},
		setExtent: function(e, t) {
			this.setExtent2(0, e, t);
		},
		setExtent2: function(e, t, n) {
			if (!(!Ts(t, n) || t <= 0 || n <= 0)) {
				var r = cT, i = cT;
				if (e === 0) {
					var a = this._lookup;
					r = a.to, i = a.from;
				}
				this.powStub.setExtent2(e, r[nT] = t, r[rT] = n);
				var o = this.base;
				this.intervalStub.setExtent2(e, i[nT] = Pw(t, o), i[rT] = Pw(n, o));
			}
		},
		getFilter: function() {
			return { g: 0 };
		},
		sanitize: function(e, t) {
			return Ts(t[0], t[1]) && Mo(e) && e <= 0 && (e = t[0]), e;
		},
		getDefaultStartValue: function() {
			return 1;
		},
		getExtent: function() {
			return this.powStub.getExtent();
		},
		getExtentUnsafe: function(e, t) {
			return t === null ? this.powStub.getExtentUnsafe(e, null) : this.intervalStub.getExtentUnsafe(e, t);
		}
	}, t;
}(fw);
fw.registerClass(aT);
var oT = {}, sT = {}, cT = [], lT = {
	value: 1,
	category: 1,
	time: 1,
	log: 1
}, uT = X();
function dT(e) {
	var t = e.get("type");
	return (t == null || !ke(lT, t) && !fw.getClass(t)) && (t = "value"), t;
}
function fT(e, t, n) {
	var r = $m(), i;
	switch (r && (i = CT(e, t, n)), t) {
		case "category": return new Bw({
			ordinalMeta: e.getOrdinalMeta ? e.getOrdinalMeta() : e.getCategories(),
			extent: ys()
		});
		case "time": return new Ww({
			locale: e.ecModel.getLocaleModel(),
			useUTC: e.ecModel.get("useUTC"),
			breakOption: i
		});
		case "log": return new aT({
			logBase: e.get("logBase"),
			breakOption: i
		});
		case "value": return new Hw({ breakOption: i });
		default: return new ((fw.getClass(t)) || Hw)({});
	}
}
function pT(e, t, n) {
	var r = n ? xw(e, null) : e.getExtentUnsafe(0, null), i = r[0], a = r[1];
	return Ts(i, a) ? i === t || a === t ? 2 : i < t && a > t ? 1 : 3 : 3;
}
function mT(e) {
	uT(e).noOnMyZero = !0;
}
function hT(e) {
	return uT(e).noOnMyZero;
}
function gT(e) {
	var t = e.getLabelModel().get("formatter");
	if (e.type === "time") {
		var n = hh(t);
		return function(t, r) {
			return e.scale.getFormattedLabel(t, r, n);
		};
	} else if (U(t)) return function(n) {
		var r = e.scale.getLabel(n);
		return t.replace("{value}", r ?? "");
	};
	else if (H(t)) {
		if (e.type === "category") return function(n, r) {
			return t(_T(e, n), n.value - e.scale.getExtent()[0], null);
		};
		var r = $m();
		return function(n, i) {
			var a = null;
			return r && (a = r.makeAxisLabelFormatterParamBreak(a, n.break)), t(_T(e, n), i, a);
		};
	} else return function(t) {
		return e.scale.getLabel(t);
	};
}
function _T(e, t) {
	var n = e.scale;
	return jw(n) ? n.getLabel(t) : t.value;
}
function vT(e) {
	return e.get("interval") ?? "auto";
}
function yT(e) {
	return e.type === "category" && vT(e.getLabelModel()) === 0;
}
function bT(e, t) {
	var n = {};
	return I(e.mapDimensionsAll(t), function(t) {
		n[ow(e, t)] = !0;
	}), R(n);
}
function xT(e) {
	return e === "middle" || e === "center";
}
function ST(e) {
	return e.getShallow("show");
}
function CT(e, t, n) {
	var r = e.get("breaks", !0);
	if (r != null) return !$m() || !n || !wT(t) ? void 0 : r;
}
function wT(e) {
	return e !== "category";
}
function TT(e, t, n, r, i, a) {
	var o = Aw(e), s = o ? e.intervalStub : e;
	if (s.setExtent(r[0], r[1]), o) {
		var c = e.powStub, l = { depth: 2 }, u = e.transformOut(r[0], l), d = e.transformOut(r[1], l), f = Lw(n, r);
		t[0] && !f[0] && (u = i[0]), t[1] && !f[1] && (d = i[1]), c.setExtent(u, d);
	}
	s.setConfig(a);
}
function ET(e, t) {
	return jw(e) ? e.getRawOrdinalNumber(t.value) : t.value;
}
function DT(e, t) {
	return jw(e) && !!t.get("boundaryGap");
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/axisModelCommonMixin.js
var OT = function() {
	function e() {}
	return e.prototype.needIncludeZero = function() {
		return !this.option.scale;
	}, e.prototype.getCoordSysModel = function() {}, e;
}();
Os();
var kT = X();
X();
function AT(e, t) {
	var n = e.model, r = kT(Fb(n.ecModel)).keyed, i = r && r.get(t);
	return i && i.get(n.uid);
}
function jT(e, t) {
	return PT(AT(e, t));
}
function MT(e, t) {
	var n = [];
	return NT(e.model.ecModel, function(e) {
		for (var r = 0; r < t.length; r++) t[r] && e.serByIdx[t[r].seriesIndex] && n.push(PT(e));
	}), n;
}
function NT(e, t) {
	var n = kT(Fb(e)).keyed;
	n && n.each(function(e, n) {
		e.each(function(e, r) {
			t(e, n, r);
		});
	});
}
function PT(e) {
	return { liPosMinGap: e ? e.liPosMinGap : void 0 };
}
function FT(e, t) {
	var n = e.model.ecModel, r = kT(Fb(n)).axSer;
	r && IT(n, r.get(e.model.uid), t);
}
function IT(e, t, n) {
	if (t) for (var r = 0; r < t.length; r++) {
		var i = t[r];
		e.isSeriesFiltered(i) || n(i);
	}
}
function LT(e, t) {
	var n = e.model, r = kT(Fb(n.ecModel)).keys;
	r && I(r.get(n.uid), function(e) {
		t(e);
	});
}
function RT(e, t, n) {
	if (e) {
		var r = t.ecModel, i = kT(Fb(r)), a = e.model.uid, o = i.axSer ||= K();
		(o.get(a) || o.set(a, [])).push(t);
		var s = t.subType, c = t.getBaseAxis() === e, l = BT.get(zT(s, c, n)) || BT.get(zT(s, c, null));
		if (l) {
			var u = i.keyed ||= K(), d = i.keys ||= K(), f = l.key, p = u.get(f) || u.set(f, K()), m = p.get(a);
			m || (m = p.set(a, {
				axis: e,
				sers: [],
				serByIdx: []
			}), m.metrics = l.getMetrics(e), (d.get(a) || d.set(a, [])).push(f)), m.sers.push(t), m.serByIdx[t.seriesIndex] = t;
		}
	}
}
function zT(e, t, n) {
	return e + "|&" + G(t, !0) + "|&" + (n || "");
}
var BT = K(), VT = X(), HT = 3, UT = function() {
	function e(e, t, n, r, i) {
		var a = jw(e), o = a ? t.getCategories().length : null, s;
		if (a) {
			var c = t.getCategories(!0);
			s = c && !c.length;
		}
		var l = n.slice();
		(Ow(e) || Aw(e) || kw(e)) && (xs(l, GT(e, t.get("dataMin", !0))), Ss(l, GT(e, t.get("dataMax", !0)))), Es(l) || (l[0] = l[1] = NaN);
		var u = [], d = [!1, !1], f = t.get("min", !0);
		f === "dataMin" ? (u[0] = l[0], d[0] = !0) : (u[0] = GT(e, H(f) ? f({
			min: l[0],
			max: l[1]
		}) : f), d[0] = u[0] != null);
		var p = t.get("max", !0);
		p === "dataMax" ? (u[1] = l[1], d[1] = !0) : (u[1] = GT(e, H(p) ? p({
			min: l[0],
			max: l[1]
		}) : p), d[1] = u[1] != null);
		var m = KT(e, t), h = a ? null : l[1] - l[0] || Math.abs(l[0]);
		u[0] ??= a ? s ? l[0] : o ? 0 : NaN : l[0] - m[0] * h, u[1] ??= a ? s ? l[1] : o ? o - 1 : NaN : l[1] + m[1] * h, !ws(u[0]) && (u[0] = NaN), !ws(u[1]) && (u[1] = NaN);
		var g = s || pe(u[0]) || pe(u[1]) || a && !o, _ = Ow(e), v = _ && t.needIncludeZero && t.needIncludeZero();
		v && (u[0] > 0 && u[1] > 0 && !d[0] && (u[0] = 0), u[0] < 0 && u[1] < 0 && !d[1] && (u[1] = 0));
		var y = !1;
		u[0] > u[1] && (u.reverse(), y = !0);
		var b = GT(e, t.get("startValue", !0)), x = b != null;
		!Mo(b) && r && (b = e.getDefaultStartValue ? e.getDefaultStartValue() : 0), Mo(b) && (x || !_ || v) && (b < u[0] && !d[0] ? (u[0] = b, d[0] = !0) : b > u[1] && !d[1] && (u[1] = b, d[1] = !0)), WT(this._i = {
			scale: e,
			dataMM: l,
			noZoomEffMM: u,
			zoomMM: [],
			fixMM: d,
			zoomFixMM: [!1, !1],
			startValue: b,
			isBlank: g,
			incl0: v,
			tggAxInv: y,
			ctnShp: i
		}, u);
	}
	return e.prototype.makeNoZoom = function() {
		return this._i.noZoomEffMM.slice();
	}, e.prototype.makeFinal = function() {
		var e = this._i, t = e.zoomMM, n = e.noZoomEffMM, r = e.zoomFixMM, i = e.fixMM, a = {
			fixMM: i,
			zoomFixMM: r,
			isBlank: e.isBlank,
			incl0: e.incl0,
			tggAxInv: e.tggAxInv,
			ctnShp: e.ctnShp,
			effMM: n.slice()
		}, o = a.effMM;
		return t[0] != null && (o[0] = t[0], i[0] = r[0] = !0), t[1] != null && (o[1] = t[1], i[1] = r[1] = !0), WT(e, o), a;
	}, e.prototype.makeRenderInfo = function() {
		return { startValue: this._i.startValue };
	}, e.prototype.setZoomMM = function(e, t) {
		this._i.zoomMM[e] = t;
	}, e;
}();
function WT(e, t) {
	var n = e.scale, r = e.dataMM;
	n.sanitize && (t[0] = n.sanitize(t[0], r), t[1] = n.sanitize(t[1], r), Ds(t));
}
function GT(e, t) {
	return t == null ? null : pe(t) ? NaN : e.parse(t);
}
function KT(e, t) {
	var n;
	if (jw(e)) n = [0, 0];
	else {
		var r = t.get("boundaryGap");
		typeof r == "boolean" && (r = null), n = V(r) ? r : [r, r];
	}
	return [qT(n[0]), qT(n[1])];
}
function qT(e) {
	return ya(typeof e == "boolean" ? 0 : e, 1) || 0;
}
function JT(e) {
	var t = VT(e.scale);
	return t.extent ||= ys(), t;
}
function YT(e, t) {
	JT(e).dimIdxInCoord = t.get(e.dim);
}
function XT(e, t) {
	var n = e.scale, r = e.model, i = e.dim;
	n.rawExtentInfo || ZT(n, e, i, r, t);
}
function ZT(e, t, n, r, i) {
	var a = JT(t), o = a.extent, s = !1;
	FT(t, function(r) {
		if (r.boxCoordinateSystem) {
			var i = $h(r).coord, c = a.dimIdxInCoord;
			if (c >= 0 && V(i)) {
				var l = i[c];
				l != null && !V(l) && bs(o, e.parse(l));
			}
		} else if (r.coordinateSystem) {
			var u = r.getData();
			if (u) {
				var d = e.getFilter ? e.getFilter() : null;
				I(bT(u, n), function(e) {
					Cs(o, u.getApproximateExtent(e, d));
				});
			}
			r.__requireStartValue && r.__requireStartValue(t) && (s = !0);
		}
	});
	var c = nE(e, t, r);
	$T(e, new UT(e, r, o, s, c), i), a.extent = null;
}
function QT(e, t) {
	var n = e.scale;
	$T(n, new UT(n, e.model, t, !1, !1), HT);
}
function $T(e, t, n) {
	e.rawExtentInfo = t, t.from = n;
}
var eE = K();
function tE(e, t, n, r, i) {
	e.rawExtentInfo || QT({
		scale: e,
		model: t
	}, i || ys());
	var a = e.rawExtentInfo.makeFinal(), o = a.effMM;
	return e.setExtent(o[0], o[1]), e.setBlank(a.isBlank), r && a.tggAxInv && n && !n.get("legacyMinMaxDontInverseAxis") && (r.inverse = !r.inverse), a;
}
function nE(e, t, n) {
	var r = DT(e, n), i = n.get("containShape", !0);
	if (i == null && !r && (i = !0), !i) return !1;
	var a = !1;
	return LT(t, function(e) {
		a = !!eE.get(e) || a;
	}), a;
}
function rE(e, t, n, r) {
	if (n.ctnShp) {
		var i;
		if (LT(e, function(t) {
			var n = eE.get(t);
			if (n) {
				var a = n(e, r);
				a && (i ||= [0, 0], xs(i, a[0]), Ss(i, a[1]), mT(e));
			}
		}), i) {
			var a = t.getExtent();
			if (jw(t)) e.onBand || t.setExtent2(1, Qa(a[0], a[0] + i[0]), J(a[1], a[1] + i[1]));
			else {
				var o = a.slice();
				n.zoomFixMM[0] || (o[0] = Qa(o[0], t.transformOut(t.transformIn(o[0], null) + i[0], null))), n.zoomFixMM[1] || (o[1] = J(o[1], t.transformOut(t.transformIn(o[1], null) + i[1], null))), (o[0] < a[0] || o[1] > a[1]) && t.setExtent2(1, o[0], o[1]);
			}
		}
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/axisNiceTicks.js
function iE(e, t) {
	var n = Aw(e), r = n ? e.intervalStub : e, i = t.fixMinMax || [], a = n ? e.getExtent() : null, o = r.getExtent(), s = Iw(o, i, t.rawExtentResult);
	r.setExtent(s[0], s[1]), s = r.getExtent();
	var c = n ? oE(r, t) : aE(r, t), l = c.intervalPrecision, u = c.interval, d = t.userInterval;
	d != null && (c.interval = d, c.intervalPrecision = Nw(d)), i[0] || (s[0] = Y(to(s[0] / u) * u, l)), i[1] || (s[1] = Y(no(s[1] / u) * u, l)), d != null && (c.niceExtent = s.slice()), TT(e, i, o, s, a, c);
}
function aE(e, t) {
	var n = Rw(t.splitNumber, 5), r = Cw(e), i = t.minInterval, a = t.maxInterval, o = Eo(r / n, !0);
	i != null && o < i && (o = i), a != null && o > a && (o = a);
	var s = Nw(o), c = e.getExtent(), l = [Y(no(c[0] / o) * o, s), Y(to(c[1] / o) * o, s)];
	return {
		interval: o,
		intervalPrecision: s,
		niceExtent: l
	};
}
function oE(e, t) {
	var n = Rw(t.splitNumber, 10), r = e.getExtent(), i = Cw(e), a = J(wo(i), 1);
	n / i * a <= .5 && (a *= 10);
	var o = Nw(a), s = [Y(no(r[0] / a) * a, o), Y(to(r[1] / a) * a, o)];
	return {
		intervalPrecision: o,
		interval: a,
		niceExtent: s
	};
}
function sE(e) {
	var t = e.scale, n = e.model, r = n.axis, i = n.ecModel;
	cE(t, n, r, i, null);
}
function cE(e, t, n, r, i) {
	var a = tE(e, t, r, n, i), o = Ow(e) || kw(e);
	lE(e, {
		splitNumber: t.get("splitNumber"),
		fixMinMax: a.fixMM,
		userInterval: t.get("interval"),
		minInterval: o ? t.get("minInterval") : null,
		maxInterval: o ? t.get("maxInterval") : null,
		rawExtentResult: a
	}), n && r && rE(n, e, a, r);
}
function lE(e, t) {
	uE[e.type](e, t);
}
var uE = {
	interval: iE,
	log: iE,
	time: tT,
	ordinal: Ae
}, dE = [], fE = {
	registerPreprocessor: iC,
	registerProcessor: aC,
	registerPostInit: oC,
	registerPostUpdate: sC,
	registerUpdateLifecycle: cC,
	registerAction: lC,
	registerCoordinateSystem: uC,
	registerLayout: dC,
	registerVisual: fC,
	registerTransform: _C,
	registerLoading: hC,
	registerMap: gC,
	registerImpl: Db,
	PRIORITY: oS,
	ComponentModel: hg,
	ComponentView: Cy,
	SeriesModel: my,
	ChartView: Dy,
	registerComponentModel: function(e) {
		hg.registerClass(e);
	},
	registerComponentView: function(e) {
		Cy.registerClass(e);
	},
	registerSeriesModel: function(e) {
		my.registerClass(e);
	},
	registerChartView: function(e) {
		Dy.registerClass(e);
	},
	registerCustomSeries: function(e, t) {
		Ab(e, t);
	},
	registerSubTypeDefaulter: function(e, t) {
		hg.registerSubTypeDefaulter(e, t);
	},
	registerPainter: function(e, t) {
		Ga(e, t);
	}
};
function pE(e) {
	if (V(e)) {
		I(e, function(e) {
			pE(e);
		});
		return;
	}
	P(dE, e) >= 0 || (dE.push(e), H(e) && (e = { install: e }), e.install(fE));
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/axisTickLabelBuilder.js
var mE = X(), hE = X(), gE = {
	estimate: 1,
	determine: 2
};
function _E(e) {
	return {
		out: { noPxChangeTryDetermine: [] },
		kind: e
	};
}
function vE(e, t) {
	var n = e.getLabelModel().get("customValues");
	if (n) {
		var r = e.scale;
		return { labels: L(bE(n, r), function(t, n) {
			return {
				formattedLabel: gT(e)(t, n),
				rawLabel: r.getLabel(t),
				tick: t
			};
		}) };
	}
	return e.type === "category" ? xE(e, t) : wE(e);
}
function yE(e, t, n) {
	var r = e.scale, i = e.getTickModel().get("customValues");
	return i ? { ticks: bE(i, r) } : e.type === "category" ? CE(e, t) : { ticks: r.getTicks(n) };
}
function bE(e, t) {
	var n = t.getExtent(), r = [];
	return I(e, function(e) {
		e = t.parse(e), e >= n[0] && e <= n[1] && r.push(e);
	}), As(r, Ms, null), mo(r), L(r, function(e) {
		return { value: e };
	});
}
function xE(e, t) {
	var n = e.getLabelModel(), r = SE(e, n, t);
	return !n.get("show") || e.scale.isBlank() ? { labels: [] } : r;
}
function SE(e, t, n) {
	var r = EE(e), i = vT(t), a = n.kind === gE.estimate;
	if (!a) {
		var o = OE(r, i);
		if (o) return o;
	}
	var s, c;
	H(i) ? s = FE(e, i, !1) : (c = i === "auto" ? AE(e, n) : i, s = FE(e, c, !1));
	var l = {
		labels: s,
		labelCategoryInterval: c
	};
	return a ? n.out.noPxChangeTryDetermine.push(function() {
		return kE(r, i, l), !0;
	}) : kE(r, i, l), l;
}
function CE(e, t) {
	var n = TE(e), r = vT(t), i = OE(n, r);
	if (i) return i;
	var a, o;
	if ((!t.get("show") || e.scale.isBlank()) && (a = []), H(r)) a = FE(e, r, !0);
	else if (r === "auto") {
		var s = SE(e, e.getLabelModel(), _E(gE.determine));
		o = s.labelCategoryInterval, a = L(s.labels, function(e) {
			return e.tick;
		});
	} else o = r, a = FE(e, o, !0);
	return kE(n, r, {
		ticks: a,
		tickCategoryInterval: o
	});
}
function wE(e) {
	var t = e.scale.getTicks(), n = gT(e);
	return { labels: L(t, function(t, r) {
		return {
			formattedLabel: n(t, r),
			rawLabel: e.scale.getLabel(t),
			tick: t
		};
	}) };
}
var TE = DE("axisTick"), EE = DE("axisLabel");
function DE(e) {
	return function(t) {
		return hE(t)[e] || (hE(t)[e] = { list: [] });
	};
}
function OE(e, t) {
	for (var n = 0; n < e.list.length; n++) if (e.list[n].key === t) return e.list[n].value;
}
function kE(e, t, n) {
	return e.list.push({
		key: t,
		value: n
	}), n;
}
function AE(e, t) {
	if (t.kind === gE.estimate) {
		var n = e.calculateCategoryInterval(t);
		return t.out.noPxChangeTryDetermine.push(function() {
			return hE(e).autoInterval = n, !0;
		}), n;
	}
	return hE(e).autoInterval ?? (hE(e).autoInterval = e.calculateCategoryInterval(t));
}
function jE(e, t) {
	var n = t.kind, r = PE(e), i = gT(e), a = (r.axisRotate - r.labelRotate) / 180 * Math.PI, o = e.scale, s = o.getExtent(), c = o.count();
	if (s[1] - s[0] < 1) return 0;
	var l = 1, u = 40;
	c > u && (l = Math.max(1, Math.floor(c / u)));
	for (var d = s[0], f = e.dataToCoord(d + 1) - e.dataToCoord(d), p = Math.abs(f * Math.cos(a)), m = Math.abs(f * Math.sin(a)), h = 0, g = 0; d <= s[1]; d += l) {
		var _ = 0, v = 0, y = ha(i({ value: d }), r.font, "center", "top");
		_ = y.width * 1.3, v = y.height * 1.3, h = Math.max(h, _, 7), g = Math.max(g, v, 7);
	}
	var b = h / p, x = g / m;
	isNaN(b) && (b = Infinity), isNaN(x) && (x = Infinity);
	var S = Math.max(0, Math.floor(Math.min(b, x)));
	return n === gE.estimate ? (t.out.noPxChangeTryDetermine.push(z(ME, null, e, S, c)), S) : NE(e, S, c) ?? S;
}
function ME(e, t, n) {
	return NE(e, t, n) == null;
}
function NE(e, t, n) {
	var r = mE(e.model), i = e.getExtent(), a = r.lastAutoInterval, o = r.lastTickCount;
	if (a != null && o != null && Math.abs(a - t) <= 1 && Math.abs(o - n) <= 1 && a > t && r.axisExtent0 === i[0] && r.axisExtent1 === i[1]) return a;
	r.lastTickCount = n, r.lastAutoInterval = t, r.axisExtent0 = i[0], r.axisExtent1 = i[1];
}
function PE(e) {
	var t = e.getLabelModel();
	return {
		axisRotate: e.getRotate ? e.getRotate() : e.isHorizontal && !e.isHorizontal() ? 90 : 0,
		labelRotate: t.get("rotate") || 0,
		font: t.getFont()
	};
}
function FE(e, t, n) {
	var r = gT(e), i = e.scale, a = [], o = H(t);
	return zw(i, o ? 0 : t, function(e, s) {
		var c = i.getLabel(e);
		if (o) {
			var l = !!t(e.value, c);
			if (e.offInterval = !l, !l && !s) return;
		}
		a.push(n ? e : {
			formattedLabel: r(e),
			rawLabel: c,
			tick: e
		});
	}), a;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/axisBand.js
var IE = .8;
function LE(e, t) {
	t ||= {};
	var n = {
		w: NaN,
		w2: NaN
	}, r = e.scale, i = t.fromStat, a = t.min, o = Sw(r);
	Mo(o) || (o = NaN);
	var s = e.getExtent(), c = $a(s[1] - s[0]);
	return jw(r) ? RE(n, e, o, c) : i && zE(n, e, o, c, i), a != null && (n.w = Mo(n.w) ? J(a, n.w) : a), n;
}
function RE(e, t, n, r) {
	var i = t.onBand, a = n + +!!i;
	a === 0 && (a = 1), e.w = r / a, !i && n && r && (e.w2 = e.w * n / r);
}
function zE(e, t, n, r, i) {
	var a = !1, o = -Infinity;
	I(i.key ? [jT(t, i.key)] : MT(t, i.sers || []), function(e) {
		var t = e.liPosMinGap;
		t != null && (t > 0 ? (t > o && (o = t), a = !1) : t === -2 && (a = !0));
	}), Mo(n) && n > 0 && Mo(o) ? (e.w = r / n * o, e.w2 = o) : a && (e.w = r * IE, e.w2 = e.w * n / r);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/Axis.js
var BE = [0, 1], VE = function() {
	function e(e, t, n) {
		this.onBand = !1, this.inverse = !1, this.dim = e, this.scale = t, this._extent = n || [0, 0];
	}
	return e.prototype.contain = function(e) {
		var t = this._extent, n = Math.min(t[0], t[1]), r = Math.max(t[0], t[1]);
		return e >= n && e <= r;
	}, e.prototype.containData = function(e) {
		return this.scale.contain(this.scale.parse(e));
	}, e.prototype.getExtent = function() {
		return this._extent.slice();
	}, e.prototype.setExtent = function(e, t) {
		var n = this._extent;
		n[0] = e, n[1] = t;
	}, e.prototype.dataToCoord = function(e, t) {
		var n = this.scale;
		return e = n.normalize(n.parse(e)), co(e, BE, HE(this), t);
	}, e.prototype.coordToData = function(e, t) {
		var n = co(e, HE(this), BE, t);
		return this.scale.scale(n);
	}, e.prototype.pointToData = function(e, t) {}, e.prototype.getTicksCoords = function(e) {
		e ||= {};
		var t = e.tickModel || this.getTickModel(), n = L(yE(this, t, {
			breakTicks: e.breakTicks,
			pruneByBreak: e.pruneByBreak
		}).ticks, function(e) {
			return {
				coord: this.dataToCoord(ET(this.scale, e)),
				tick: e
			};
		}, this), r = t.get("alignWithLabel"), i = UE(this, n, r);
		return L(n, function(e) {
			return {
				coord: e.coord,
				tickValue: e.tick.value,
				onBand: i
			};
		});
	}, e.prototype.getMinorTicksCoords = function() {
		if (jw(this.scale)) return [];
		var e = this.model.getModel("minorTick").get("splitNumber");
		return e > 0 && e < 100 || (e = 5), L(this.scale.getMinorTicks(e), function(e) {
			return L(e, function(e) {
				return {
					coord: this.dataToCoord(e),
					tickValue: e
				};
			}, this);
		}, this);
	}, e.prototype.getViewLabels = function(e) {
		return e ||= _E(gE.determine), vE(this, e).labels;
	}, e.prototype.getLabelModel = function() {
		return this.model.getModel("axisLabel");
	}, e.prototype.getTickModel = function() {
		return this.model.getModel("axisTick");
	}, e.prototype.getBandWidth = function() {
		return LE(this, { min: 1 }).w;
	}, e.prototype.calculateCategoryInterval = function(e) {
		return e ||= _E(gE.determine), jE(this, e);
	}, e;
}();
function HE(e) {
	var t = e.getExtent();
	if (e.onBand) {
		var n = (t[1] - t[0]) / e.scale.count() / 2;
		t[0] += n, t[1] -= n;
	}
	return t;
}
function UE(e, t, n) {
	var r = t.length;
	if (!e.onBand || n || !r) return !1;
	var i = LE(e).w;
	if (!i) return !1;
	I(t, function(e) {
		e.coord -= i / 2;
	});
	var a = e.scale.getExtent(), o = t[r - 1];
	return o.tick.offInterval && t.pop(), t.push({
		coord: o.coord + i,
		tick: { value: a[1] + 1 }
	}), !0;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/label/labelLayoutHelper.js
var WE = [
	"label",
	"labelLine",
	"layoutOption",
	"priority",
	"defaultAttr",
	"marginForce",
	"minMarginForce",
	"marginDefault",
	"suggestIgnore"
], GE = 1, KE = 2, qE = GE | KE;
function JE(e, t, n) {
	n ||= qE, t ? e.dirty |= n : e.dirty &= ~n;
}
function YE(e, t) {
	return t ||= qE, e.dirty == null || !!(e.dirty & t);
}
function XE(e) {
	if (e) return YE(e) && ZE(e, e.label, e), e;
}
function ZE(e, t, n) {
	var r = t.getComputedTransform();
	e.transform = $p(e.transform, r);
	var i = e.localRect = Qp(e.localRect, t.getBoundingRect()), a = t.style, o = a.margin, s = n && n.marginForce, c = n && n.minMarginForce, l = n && n.marginDefault, u = a.__marginType;
	u == null && l && (o = l, u = Cm.textMargin);
	for (var d = 0; d < 4; d++) QE[d] = u === Cm.minMargin && c && c[d] != null ? c[d] : s && s[d] != null ? s[d] : o ? o[d] : 0;
	u === Cm.textMargin && Wp(i, QE, !1, !1);
	var f = e.rect = Qp(e.rect, i);
	return r && f.applyTransform(r), u === Cm.minMargin && Wp(f, QE, !1, !1), e.axisAligned = Xp(r), (e.label = e.label || {}).ignore = t.ignore, JE(e, !1), JE(e, !0, KE), e;
}
var QE = [
	0,
	0,
	0,
	0
];
function $E(e, t, n) {
	return e.transform = $p(e.transform, n), e.localRect = Qp(e.localRect, t), e.rect = Qp(e.rect, t), n && e.rect.applyTransform(n), e.axisAligned = Xp(n), e.obb = void 0, (e.label = e.label || {}).ignore = !1, e;
}
function eD(e, t) {
	if (e) {
		e.label.x += t.x, e.label.y += t.y, e.label.markRedraw();
		var n = e.transform;
		n && (n[4] += t.x, n[5] += t.y);
		var r = e.rect;
		r && (r.x += t.x, r.y += t.y);
		var i = e.obb;
		i && i.fromBoundingRect(e.localRect, n);
	}
}
function tD(e, t) {
	for (var n = 0; n < WE.length; n++) {
		var r = WE[n];
		e[r] ?? (e[r] = t[r]);
	}
	return XE(e);
}
function nD(e) {
	var t = e.obb;
	return (!t || YE(e, KE)) && (e.obb = t ||= new tp(), t.fromBoundingRect(e.localRect, e.transform), JE(e, !1, KE)), t;
}
function rD(e) {
	var t = [];
	e.sort(function(e, t) {
		return !!t.suggestIgnore - +!!e.suggestIgnore || t.priority - e.priority;
	});
	function n(e) {
		if (!e.ignore) {
			var t = e.ensureState("emphasis");
			t.ignore ??= !1;
		}
		e.ignore = !0;
	}
	for (var r = 0; r < e.length; r++) {
		var i = XE(e[r]);
		if (!i.label.ignore) {
			for (var a = i.label, o = i.labelLine, s = !1, c = 0; c < t.length; c++) if (iD(i, t[c], null, { touchThreshold: .05 })) {
				s = !0;
				break;
			}
			s ? (n(a), o && n(o)) : t.push(i);
		}
	}
}
function iD(e, t, n, r) {
	return !e || !t || e.label && e.label.ignore || t.label && t.label.ignore || !e.rect.intersect(t.rect, n, r) ? !1 : e.axisAligned && t.axisAligned ? !0 : nD(e).intersect(nD(t), n, r);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/line/LineSeries.js
var aD = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n.hasSymbolVisual = !0, n;
	}
	return t.prototype.getInitialData = function(e) {
		return lw(null, this, { useEncodeDefaulter: !0 });
	}, t.prototype.getLegendIcon = function(e) {
		var t = new Ra(), n = Gb("line", 0, e.itemHeight / 2, e.itemWidth, 0, e.lineStyle.stroke, !1);
		t.add(n), n.setStyle(e.lineStyle);
		var r = this.getData().getVisual("symbol"), i = this.getData().getVisual("symbolRotate"), a = r === "none" ? "circle" : r, o = e.itemHeight * .8, s = Gb(a, (e.itemWidth - o) / 2, (e.itemHeight - o) / 2, o, o, e.itemStyle.fill);
		return t.add(s), s.setStyle(e.itemStyle), s.rotation = (e.iconRotate === "inherit" ? i : e.iconRotate || 0) * Math.PI / 180, s.setOrigin([e.itemWidth / 2, e.itemHeight / 2]), a.indexOf("empty") > -1 && (s.style.stroke = s.style.fill, s.style.fill = Q.color.neutral00, s.style.lineWidth = 2), t;
	}, t.type = "series.line", t.dependencies = ["grid", "polar"], t.defaultOption = {
		z: 3,
		coordinateSystem: "cartesian2d",
		legendHoverLink: !0,
		clip: !0,
		label: { position: "top" },
		endLabel: {
			show: !1,
			valueAnimation: !0,
			distance: 8
		},
		lineStyle: {
			width: 2,
			type: "solid"
		},
		emphasis: { scale: !0 },
		step: !1,
		smooth: !1,
		smoothMonotone: null,
		symbol: "emptyCircle",
		symbolSize: 6,
		symbolRotate: null,
		showSymbol: !0,
		showAllSymbol: "auto",
		connectNulls: !1,
		sampling: "none",
		animationEasing: "linear",
		progressive: 0,
		hoverLayerThreshold: Infinity,
		universalTransition: { divideShape: "clone" },
		triggerLineEvent: !1,
		triggerEvent: !1
	}, t;
}(my);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/helper/labelHelper.js
function oD(e, t) {
	var n = e.mapDimensionsAll("defaultedLabel"), r = n.length;
	if (r === 1) {
		var i = sv(e, t, n[0]);
		return i == null ? null : i + "";
	} else if (r) {
		for (var a = [], o = 0; o < n.length; o++) a.push(sv(e, t, n[o]));
		return a.join(" ");
	}
}
function sD(e, t) {
	var n = e.mapDimensionsAll("defaultedLabel");
	if (!V(t)) return t + "";
	for (var r = [], i = 0; i < n.length; i++) {
		var a = e.getDimensionIndex(n[i]);
		a >= 0 && r.push(t[a]);
	}
	return r.join(" ");
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/helper/Symbol.js
var cD = function(e) {
	i(t, e);
	function t(t, n, r, i) {
		var a = e.call(this) || this;
		return a.updateData(t, n, r, i), a;
	}
	return t.prototype._createSymbol = function(e, t, n, r, i, a) {
		this.removeAll();
		var o = Gb(e, -1, -1, 2, 2, null, a);
		o.attr({
			z2: G(i, 100),
			culling: !0,
			scaleX: r[0] / 2,
			scaleY: r[1] / 2
		}), o.drift = lD, this._symbolType = e, this.add(o);
	}, t.prototype.stopSymbolAnimation = function(e) {
		this.childAt(0).stopAnimation(null, e);
	}, t.prototype.getSymbolType = function() {
		return this._symbolType;
	}, t.prototype.getSymbolPath = function() {
		return this.childAt(0);
	}, t.prototype.highlight = function() {
		od(this.childAt(0));
	}, t.prototype.downplay = function() {
		sd(this.childAt(0));
	}, t.prototype.setZ = function(e, t) {
		var n = this.childAt(0);
		n.zlevel = e, n.z = t;
	}, t.prototype.setDraggable = function(e, t) {
		var n = this.childAt(0);
		n.draggable = e, n.cursor = !t && e ? "move" : n.cursor;
	}, t.prototype.updateData = function(e, n, r, i) {
		this.silent = !1;
		var a = e.getItemVisual(n, "symbol") || "circle", o = e.hostModel, s = t.getSymbolSize(e, n), c = t.getSymbolZ2(e, n), l = a !== this._symbolType, u = i && i.disableAnimation;
		if (l) {
			var d = e.getItemVisual(n, "symbolKeepAspect");
			this._createSymbol(a, e, n, s, c, d);
		} else {
			var f = this.childAt(0);
			f.silent = !1;
			var p = {
				scaleX: s[0] / 2,
				scaleY: s[1] / 2
			};
			u ? f.attr(p) : sp(f, p, o, n), pp(f);
		}
		if (this._updateCommon(e, n, s, r, i), l) {
			var f = this.childAt(0);
			if (!u) {
				var p = {
					scaleX: this._sizeX,
					scaleY: this._sizeY,
					style: { opacity: f.style.opacity }
				};
				f.scaleX = f.scaleY = 0, f.style.opacity = 0, cp(f, p, o, n);
			}
		}
		u && this.childAt(0).stopAnimation("leave");
	}, t.prototype._updateCommon = function(e, t, n, r, i) {
		var a = this.childAt(0), o = e.hostModel, s, c, l, u, d, f, p, m, h;
		if (r && (s = r.emphasisItemStyle, c = r.blurItemStyle, l = r.selectItemStyle, u = r.focus, d = r.blurScope, p = r.labelStatesModels, m = r.hoverScale, h = r.cursorStyle, f = r.emphasisDisabled), !r || e.hasItemOption) {
			var g = r && r.itemModel ? r.itemModel : e.getItemModel(t), _ = g.getModel("emphasis");
			s = _.getModel("itemStyle").getItemStyle(), l = g.getModel(["select", "itemStyle"]).getItemStyle(), c = g.getModel(["blur", "itemStyle"]).getItemStyle(), u = _.get("focus"), d = _.get("blurScope"), f = _.get("disabled"), p = fm(g), m = _.getShallow("scale"), h = g.getShallow("cursor");
		}
		var v = e.getItemVisual(t, "symbolRotate");
		a.attr("rotation", (v || 0) * Math.PI / 180 || 0);
		var y = qb(e.getItemVisual(t, "symbolOffset"), n);
		y && (a.x = y[0], a.y = y[1]), h && a.attr("cursor", h);
		var b = e.getItemVisual(t, "style"), x = b.fill;
		if (a instanceof Ul) {
			var S = a.style;
			a.useStyle(M({
				image: S.image,
				x: S.x,
				y: S.y,
				width: S.width,
				height: S.height
			}, b));
		} else a.__isEmptyBrush ? a.useStyle(M({}, b)) : a.useStyle(b), a.style.decal = null, a.setColor(x, i && i.symbolInnerColor), a.style.strokeNoScale = !0;
		var C = e.getItemVisual(t, "liftZ"), w = this._z2;
		C == null ? w != null && (a.z2 = w, this._z2 = null) : w ?? (this._z2 = a.z2, a.z2 += C);
		var T = i && i.useNameLabel;
		dm(a, p, {
			labelFetcher: o,
			labelDataIndex: t,
			defaultText: E,
			inheritColor: x,
			defaultOpacity: b.opacity
		});
		function E(t) {
			return T ? e.getName(t) : oD(e, t);
		}
		this._sizeX = n[0] / 2, this._sizeY = n[1] / 2;
		var D = a.ensureState("emphasis");
		D.style = s, a.ensureState("select").style = l, a.ensureState("blur").style = c;
		var O = m == null || m === !0 ? Math.max(1.1, 3 / this._sizeY) : isFinite(m) && m > 0 ? +m : 1;
		D.scaleX = this._sizeX * O, D.scaleY = this._sizeY * O, this.setSymbolScale(1), Td(this, u, d, f);
	}, t.prototype.setSymbolScale = function(e) {
		this.scaleX = this.scaleY = e;
	}, t.prototype.fadeOut = function(e, t, n) {
		var r = this.childAt(0), i = gu(this).dataIndex, a = n && n.animation;
		if (this.silent = r.silent = !0, n && n.fadeLabel) {
			var o = r.getTextContent();
			o && up(o, { style: { opacity: 0 } }, t, {
				dataIndex: i,
				removeOpt: a,
				cb: function() {
					r.removeTextContent();
				}
			});
		} else r.removeTextContent();
		up(r, {
			style: { opacity: 0 },
			scaleX: 0,
			scaleY: 0
		}, t, {
			dataIndex: i,
			cb: e,
			removeOpt: a
		});
	}, t.getSymbolSize = function(e, t) {
		return Kb(e.getItemVisual(t, "symbolSize"));
	}, t.getSymbolZ2 = function(e, t) {
		return e.getItemVisual(t, "z2");
	}, t;
}(Ra);
function lD(e, t) {
	this.parent.drift(e, t);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/helper/SymbolDraw.js
function uD(e, t, n, r) {
	return t && !isNaN(t[0]) && !isNaN(t[1]) && !(r && r.isIgnore && r.isIgnore(n)) && !(r && r.clipShape && !r.clipShape.contain(t[0], t[1])) && e.getItemVisual(n, "symbol") !== "none";
}
function dD(e) {
	return e != null && !W(e) && (e = { isIgnore: e }), e || {};
}
function fD(e) {
	var t = e.hostModel, n = t.getModel("emphasis");
	return {
		emphasisItemStyle: n.getModel("itemStyle").getItemStyle(),
		blurItemStyle: t.getModel(["blur", "itemStyle"]).getItemStyle(),
		selectItemStyle: t.getModel(["select", "itemStyle"]).getItemStyle(),
		focus: n.get("focus"),
		blurScope: n.get("blurScope"),
		emphasisDisabled: n.get("disabled"),
		hoverScale: n.get("scale"),
		labelStatesModels: fm(t),
		cursorStyle: t.get("cursor")
	};
}
function pD(e, t, n, r, i, a, o) {
	var s = new e(t, n, r, i);
	return s.setPosition(a), t.setItemGraphicEl(n, s), o.add(s), s;
}
var mD = function() {
	function e(e) {
		this.group = new Ra(), this._SymbolCtor = e || cD;
	}
	return e.prototype.updateData = function(e, t) {
		this._progressiveEls = null, t = dD(t);
		var n = this.group, r = e.hostModel, i = this._data, a = this._SymbolCtor, o = t.disableAnimation, s = this._seriesScope = fD(e), c = { disableAnimation: o }, l = t.getSymbolPoint || function(t) {
			return e.getItemLayout(t);
		};
		i || n.removeAll(), e.diff(i).add(function(r) {
			var i = l(r);
			uD(e, i, r, t) && pD(a, e, r, s, c, i, n);
		}).update(function(u, d) {
			var f = i.getItemGraphicEl(d), p = l(u);
			if (!uD(e, p, u, t)) {
				n.remove(f);
				return;
			}
			var m = e.getItemVisual(u, "symbol") || "circle", h = f && f.getSymbolType && f.getSymbolType();
			if (!f || h && h !== m) n.remove(f), f = new a(e, u, s, c), f.setPosition(p);
			else {
				f.updateData(e, u, s, c);
				var g = {
					x: p[0],
					y: p[1]
				};
				o ? f.attr(g) : sp(f, g, r);
			}
			n.add(f), e.setItemGraphicEl(u, f);
		}).remove(function(e) {
			var t = i.getItemGraphicEl(e);
			t && t.fadeOut(function() {
				n.remove(t);
			}, r);
		}).execute(), this._getSymbolPoint = l, this._data = e;
	}, e.prototype.updateLayout = function(e) {
		var t = this._data;
		if (t) for (var n = this, r = t.getStore(), i = 0, a = r.count(); i < a; i++) {
			var o = t.getItemGraphicEl(i), s = n._getSymbolPoint(i);
			uD(t, s, i, e) ? (o ||= pD(n._SymbolCtor, t, i, n._seriesScope, { disableAnimation: !0 }, s, n.group), o.stopAnimation(), o.setPosition(s), o.markRedraw()) : o && (n.group.remove(o), t.setItemGraphicEl(i, null));
		}
	}, e.prototype.incrementalPrepareUpdate = function(e) {
		this._seriesScope = fD(e), this._data = null, this.group.removeAll();
	}, e.prototype.incrementalUpdate = function(e, t, n, r) {
		this._progressiveEls = [], r = dD(r);
		function i(e) {
			e.isGroup || (e.incremental = n, e.ensureState("emphasis").hoverLayer = 2);
		}
		for (var a = e.start; a < e.end; a++) {
			var o = t.getItemLayout(a);
			if (uD(t, o, a, r)) {
				var s = new this._SymbolCtor(t, a, this._seriesScope);
				s.traverse(i), s.setPosition(o), this.group.add(s), t.setItemGraphicEl(a, s), this._progressiveEls.push(s);
			}
		}
	}, e.prototype.eachRendered = function(e) {
		Yp(this._progressiveEls || this.group, e);
	}, e.prototype.remove = function(e) {
		var t = this.group, n = this._data;
		n && e ? n.eachItemGraphicEl(function(e) {
			e.fadeOut(function() {
				t.remove(e);
			}, n.hostModel);
		}) : t.removeAll();
	}, e;
}();
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/line/helper.js
function hD(e, t, n) {
	var r = e.getBaseAxis(), i = e.getOtherAxis(r), a = gD(i, n), o = r.dim, s = i.dim, c = t.mapDimension(s), l = t.mapDimension(o), u = +(s === "x" || s === "radius"), d = L(e.dimensions, function(e) {
		return t.mapDimension(e);
	}), f = !1, p = t.getCalculationInfo("stackResultDimension");
	return aw(t, d[0]) && (f = !0, d[0] = p), aw(t, d[1]) && (f = !0, d[1] = p), {
		dataDimsForPoint: d,
		valueStart: a,
		valueAxisDim: s,
		baseAxisDim: o,
		stacked: !!f,
		valueDim: c,
		baseDim: l,
		baseDataOffset: u,
		stackedOverDimension: t.getCalculationInfo("stackedOverDimension")
	};
}
function gD(e, t) {
	var n = 0, r = e.scale.getExtent();
	return t === "start" ? n = r[0] : t === "end" ? n = r[1] : ce(t) && !isNaN(t) ? n = t : r[0] > 0 ? n = r[0] : r[1] < 0 && (n = r[1]), n;
}
function _D(e, t, n, r) {
	var i = NaN;
	e.stacked && (i = n.get(n.getCalculationInfo("stackedOverDimension"), r)), isNaN(i) && (i = e.valueStart);
	var a = e.baseDataOffset, o = [];
	return o[a] = n.get(e.baseDim, r), o[1 - a] = i, t.dataToPoint(o);
}
function vD(e, t) {
	return !isFinite(e) || !isFinite(t);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/util/vendor.js
var yD = typeof Float32Array < "u" ? Float32Array : void 0;
function bD(e) {
	return xD({ ctor: yD }, e).arr;
}
function xD(e, t) {
	var n = e.arr, r = e.ctor;
	if (t > yo && (t = yo), !n || e.typed && n.length < t) {
		var i = void 0;
		if (r) try {
			i = new r(t), e.typed = !0, n && i.set(n);
		} catch {}
		if (!i && (i = [], e.typed = !1, n)) for (var a = 0, o = n.length; a < o; a++) i[a] = n[a];
		e.arr = i;
	}
	return e;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/line/lineAnimationDiff.js
function SD(e, t) {
	var n = [];
	return t.diff(e).add(function(e) {
		n.push({
			cmd: "+",
			idx: e
		});
	}).update(function(e, t) {
		n.push({
			cmd: "=",
			idx: t,
			idx1: e
		});
	}).remove(function(e) {
		n.push({
			cmd: "-",
			idx: e
		});
	}).execute(), n;
}
function CD(e, t, n, r, i, a, o, s) {
	for (var c = SD(e, t), l = [], u = [], d = [], f = [], p = [], m = [], h = [], g = hD(i, t, o), _ = e.getLayout("points") || [], v = t.getLayout("points") || [], y = 0; y < c.length; y++) {
		var b = c[y], x = !0, S = void 0, C = void 0;
		switch (b.cmd) {
			case "=":
				S = b.idx * 2, C = b.idx1 * 2;
				var w = _[S], T = _[S + 1], E = v[C], D = v[C + 1];
				(isNaN(w) || isNaN(T)) && (w = E, T = D), l.push(w, T), u.push(E, D), d.push(n[S], n[S + 1]), f.push(r[C], r[C + 1]), h.push(t.getRawIndex(b.idx1));
				break;
			case "+":
				var O = b.idx, k = g.dataDimsForPoint, A = i.dataToPoint([t.get(k[0], O), t.get(k[1], O)]);
				C = O * 2, l.push(A[0], A[1]), u.push(v[C], v[C + 1]);
				var j = _D(g, i, t, O);
				d.push(j[0], j[1]), f.push(r[C], r[C + 1]), h.push(t.getRawIndex(O));
				break;
			case "-": x = !1;
		}
		x && (p.push(b), m.push(m.length));
	}
	m.sort(function(e, t) {
		return h[e] - h[t];
	});
	for (var M = l.length, ee = bD(M), N = bD(M), P = bD(M), te = bD(M), F = [], y = 0; y < m.length; y++) {
		var ne = m[y], I = y * 2, L = ne * 2;
		ee[I] = l[L], ee[I + 1] = l[L + 1], N[I] = u[L], N[I + 1] = u[L + 1], P[I] = d[L], P[I + 1] = d[L + 1], te[I] = f[L], te[I + 1] = f[L + 1], F[y] = p[ne];
	}
	return {
		current: ee,
		next: N,
		stackedOnCurrent: P,
		stackedOnNext: te,
		status: F
	};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/line/poly.js
var wD = Math.min, TD = Math.max;
function ED(e, t, n, r, i, a, o, s, c) {
	for (var l, u, d, f, p, m, h = n, g = 0; g < r; g++) {
		var _ = t[h * 2], v = t[h * 2 + 1];
		if (h >= i || h < 0) break;
		if (vD(_, v)) {
			if (c) {
				h += a;
				continue;
			}
			break;
		}
		if (h === n) e[a > 0 ? "moveTo" : "lineTo"](_, v), d = _, f = v;
		else {
			var y = _ - l, b = v - u;
			if (y * y + b * b < .5) {
				h += a;
				continue;
			}
			if (o > 0) {
				for (var x = h + a, S = t[x * 2], C = t[x * 2 + 1]; S === _ && C === v && g < r;) g++, x += a, h += a, S = t[x * 2], C = t[x * 2 + 1], _ = t[h * 2], v = t[h * 2 + 1], y = _ - l, b = v - u;
				var w = g + 1;
				if (c) for (; vD(S, C) && w < r;) w++, x += a, S = t[x * 2], C = t[x * 2 + 1];
				var T = .5, E = 0, D = 0, O = void 0, k = void 0;
				if (w >= r || vD(S, C)) p = _, m = v;
				else {
					E = S - l, D = C - u;
					var A = _ - l, j = S - _, M = v - u, ee = C - v, N = void 0, P = void 0;
					if (s === "x") {
						N = Math.abs(A), P = Math.abs(j);
						var te = E > 0 ? 1 : -1;
						p = _ - te * N * o, m = v, O = _ + te * P * o, k = v;
					} else if (s === "y") {
						N = Math.abs(M), P = Math.abs(ee);
						var F = D > 0 ? 1 : -1;
						p = _, m = v - F * N * o, O = _, k = v + F * P * o;
					} else N = Math.sqrt(A * A + M * M), P = Math.sqrt(j * j + ee * ee), T = P / (P + N), p = _ - E * o * (1 - T), m = v - D * o * (1 - T), O = _ + E * o * T, k = v + D * o * T, O = wD(O, TD(S, _)), k = wD(k, TD(C, v)), O = TD(O, wD(S, _)), k = TD(k, wD(C, v)), E = O - _, D = k - v, p = _ - E * N / P, m = v - D * N / P, p = wD(p, TD(l, _)), m = wD(m, TD(u, v)), p = TD(p, wD(l, _)), m = TD(m, wD(u, v)), E = _ - p, D = v - m, O = _ + E * P / N, k = v + D * P / N;
				}
				e.bezierCurveTo(d, f, p, m, _, v), d = O, f = k;
			} else e.lineTo(_, v);
		}
		l = _, u = v, h += a;
	}
	return g;
}
var DD = function() {
	function e() {
		this.smooth = 0, this.smoothConstraint = !0;
	}
	return e;
}(), OD = function(e) {
	i(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.type = "ec-polyline", n;
	}
	return t.prototype.getDefaultStyle = function() {
		return {
			stroke: Q.color.neutral99,
			fill: null
		};
	}, t.prototype.getDefaultShape = function() {
		return new DD();
	}, t.prototype.buildPath = function(e, t) {
		var n = t.points, r = 0, i = n.length / 2;
		if (t.connectNulls) {
			for (; i > 0 && vD(n[i * 2 - 2], n[i * 2 - 1]); i--);
			for (; r < i && vD(n[r * 2], n[r * 2 + 1]); r++);
		}
		for (; r < i;) r += ED(e, n, r, i, i, 1, t.smooth, t.smoothMonotone, t.connectNulls) + 1;
	}, t.prototype.getPointOn = function(e, t) {
		this.path || (this.createPathProxy(), this.buildPath(this.path, this.shape));
		for (var n = this.path.data, r = fl.CMD, i, a, o = t === "x", s = [], c = 0; c < n.length;) {
			var l = n[c++], u = void 0, d = void 0, f = void 0, p = void 0, m = void 0, h = void 0, g = void 0;
			switch (l) {
				case r.M:
					i = n[c++], a = n[c++];
					break;
				case r.L:
					if (u = n[c++], d = n[c++], g = o ? (e - i) / (u - i) : (e - a) / (d - a), g <= 1 && g >= 0) {
						var _ = o ? (d - a) * g + a : (u - i) * g + i;
						return o ? [e, _] : [_, e];
					}
					i = u, a = d;
					break;
				case r.C:
					u = n[c++], d = n[c++], f = n[c++], p = n[c++], m = n[c++], h = n[c++];
					var v = o ? Kn(i, u, f, m, e, s) : Kn(a, d, p, h, e, s);
					if (v > 0) for (var y = 0; y < v; y++) {
						var b = s[y];
						if (b <= 1 && b >= 0) {
							var _ = o ? Wn(a, d, p, h, b) : Wn(i, u, f, m, b);
							return o ? [e, _] : [_, e];
						}
					}
					i = m, a = h;
					break;
			}
		}
	}, t;
}(Ll), kD = function(e) {
	i(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t;
}(DD), AD = function(e) {
	i(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.type = "ec-polygon", n;
	}
	return t.prototype.getDefaultShape = function() {
		return new kD();
	}, t.prototype.buildPath = function(e, t) {
		var n = t.points, r = t.stackedOnPoints, i = 0, a = n.length / 2, o = t.smoothMonotone;
		if (t.connectNulls) {
			for (; a > 0 && vD(n[a * 2 - 2], n[a * 2 - 1]); a--);
			for (; i < a && vD(n[i * 2], n[i * 2 + 1]); i++);
		}
		for (; i < a;) {
			var s = ED(e, n, i, a, a, 1, t.smooth, o, t.connectNulls);
			ED(e, r, i + s - 1, s, a, -1, t.stackedOnSmooth, o, t.connectNulls), i += s + 1, e.closePath();
		}
	}, t;
}(Ll);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/helper/createClipPathFromCoordSys.js
function jD(e, t, n, r, i) {
	var a = e.getArea(), o = a.x, s = a.y, c = a.width, l = a.height, u = n.get(["lineStyle", "width"]) || 0;
	o -= u / 2, s -= u / 2, c += u, l += u, c = Math.ceil(c), o !== Math.floor(o) && (o = Math.floor(o), c++);
	var d = new Zl({ shape: {
		x: o,
		y: s,
		width: c,
		height: l
	} });
	if (t) {
		var f = e.getBaseAxis(), p = f.isHorizontal(), m = f.inverse;
		p ? (m && (d.shape.x += c), d.shape.width = 0) : (m || (d.shape.y += l), d.shape.height = 0);
		var h = H(i) ? function(e) {
			i(e, d);
		} : null;
		cp(d, { shape: {
			width: c,
			height: l,
			x: o,
			y: s
		} }, n, null, r, h);
	}
	return d;
}
function MD(e, t, n) {
	var r = e.getArea(), i = Y(r.r0, 1), a = Y(r.r, 1), o = new Tf({ shape: {
		cx: Y(e.cx, 1),
		cy: Y(e.cy, 1),
		r0: i,
		r: a,
		startAngle: r.startAngle,
		endAngle: r.endAngle,
		clockwise: r.clockwise
	} });
	return t && (e.getBaseAxis().dim === "angle" ? o.shape.endAngle = r.startAngle : o.shape.r = i, cp(o, { shape: {
		endAngle: r.endAngle,
		r: a
	} }, n)), o;
}
function ND(e) {
	var t = e.coordinateSystem;
	if (e.get("clip", !0) && t && (!t.shouldClip || t.shouldClip())) return t.getArea && t.getArea(.1);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/CoordinateSystem.js
function PD(e, t) {
	return e.type === t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/line/LineView.js
function FD(e, t) {
	if (e.length === t.length) {
		for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return;
		return !0;
	}
}
function ID(e) {
	for (var t = ys(), n = ys(), r = 0; r < e.length;) {
		var i = e[r++], a = e[r++];
		vD(i, a) || (bs(t, i), bs(n, a));
	}
	return [t, n];
}
function LD(e, t) {
	var n = ID(e), r = n[0], i = n[1], a = ID(t), o = a[0], s = a[1];
	return Math.max(Math.abs(r[0] - o[0]), Math.abs(i[0] - s[0]), Math.abs(r[1] - o[1]), Math.abs(i[1] - s[1]));
}
function RD(e) {
	return ce(e) ? e : e ? .5 : 0;
}
function zD(e, t, n) {
	if (n.valueDim == null) return [];
	for (var r = t.count(), i = bD(r * 2), a = 0; a < r; a++) {
		var o = _D(n, e, t, a);
		i[a * 2] = o[0], i[a * 2 + 1] = o[1];
	}
	return i;
}
function BD(e, t, n, r, i) {
	var a = n.getBaseAxis(), o = a.dim === "x" || a.dim === "radius" ? 0 : 1, s = [], c = 0, l = [], u = [], d = [], f = [];
	if (i) {
		for (c = 0; c < e.length; c += 2) {
			var p = t || e;
			vD(p[c], p[c + 1]) || f.push(e[c], e[c + 1]);
		}
		e = f;
	}
	for (c = 0; c < e.length - 2; c += 2) switch (d[0] = e[c + 2], d[1] = e[c + 3], u[0] = e[c], u[1] = e[c + 1], s.push(u[0], u[1]), r) {
		case "end":
			l[o] = d[o], l[1 - o] = u[1 - o], s.push(l[0], l[1]);
			break;
		case "middle":
			var m = (u[o] + d[o]) / 2, h = [];
			l[o] = h[o] = m, l[1 - o] = u[1 - o], h[1 - o] = d[1 - o], s.push(l[0], l[1]), s.push(h[0], h[1]);
			break;
		default: l[o] = u[o], l[1 - o] = d[1 - o], s.push(l[0], l[1]);
	}
	return s.push(e[c++], e[c++]), s;
}
function VD(e, t) {
	var n = [], r = e.length, i, a;
	function o(e, t, n) {
		var r = e.coord;
		return {
			coord: n,
			color: Dr((n - r) / (t.coord - r), [e.color, t.color])
		};
	}
	for (var s = 0; s < r; s++) {
		var c = e[s], l = c.coord;
		if (l < 0) i = c;
		else if (l > t) {
			a ? n.push(o(a, c, t)) : i && n.push(o(i, c, 0), o(i, c, t));
			break;
		} else i &&= (n.push(o(i, c, 0)), null), n.push(c), a = c;
	}
	return n;
}
function HD(e, t, n) {
	var r = e.getVisual("visualMeta");
	if (!(!r || !r.length || !e.count()) && t.type === "cartesian2d") {
		for (var i, a, o = r.length - 1; o >= 0; o--) {
			var s = e.getDimensionInfo(r[o].dimension);
			if (i = s && s.coordDim, i === "x" || i === "y") {
				a = r[o];
				break;
			}
		}
		if (a) {
			var c = t.getAxis(i), l = L(a.stops, function(e) {
				return {
					coord: c.toGlobalCoord(c.dataToCoord(e.value)),
					color: e.color
				};
			}), u = l.length, d = a.outerColors.slice();
			u && l[0].coord > l[u - 1].coord && (l.reverse(), d.reverse());
			var f = VD(l, i === "x" ? n.getWidth() : n.getHeight()), p = f.length;
			if (!p && u) return l[0].coord < 0 ? d[1] ? d[1] : l[u - 1].color : d[0] ? d[0] : l[0].color;
			var m = 10, h = f[0].coord - m, g = f[p - 1].coord + m, _ = g - h;
			if (_ < .001) return "transparent";
			I(f, function(e) {
				e.offset = (e.coord - h) / _;
			}), f.push({
				offset: p ? f[p - 1].offset : .5,
				color: d[1] || "transparent"
			}), f.unshift({
				offset: p ? f[0].offset : .5,
				color: d[0] || "transparent"
			});
			var v = new Gf(0, 0, 0, 0, f, !0);
			return v[i] = h, v[i + "2"] = g, v;
		}
	}
}
function UD(e, t, n) {
	var r = e.get("showAllSymbol"), i = r === "auto";
	if (!(r && !i)) {
		var a = n.getAxesByScale("ordinal")[0];
		if (a && !(i && WD(a, t))) {
			var o = t.mapDimension(a.dim), s = {};
			return I(a.getViewLabels(), function(e) {
				e.tick.offInterval || (s[ET(a.scale, e.tick)] = 1);
			}), function(e) {
				return !s.hasOwnProperty(t.get(o, e));
			};
		}
	}
}
function WD(e, t) {
	var n = e.getExtent(), r = Math.abs(n[1] - n[0]) / e.scale.count();
	isNaN(r) && (r = 0);
	for (var i = t.count(), a = Math.max(1, Math.round(i / 5)), o = 0; o < i; o += a) if (cD.getSymbolSize(t, o)[+!!e.isHorizontal()] * 1.5 > r) return !1;
	return !0;
}
function GD(e) {
	for (var t = e.length / 2; t > 0 && vD(e[t * 2 - 2], e[t * 2 - 1]); t--);
	return t - 1;
}
function KD(e, t) {
	return [e[t * 2], e[t * 2 + 1]];
}
function qD(e, t, n) {
	for (var r = e.length / 2, i = n === "x" ? 0 : 1, a, o, s = 0, c = -1, l = 0; l < r; l++) if (o = e[l * 2 + i], !vD(o, e[l * 2 + 1 - i])) {
		if (l === 0) {
			a = o;
			continue;
		}
		if (a <= t && o >= t || a >= t && o <= t) {
			c = l;
			break;
		}
		s = l, a = o;
	}
	return {
		range: [s, c],
		t: (t - a) / (o - a)
	};
}
function JD(e) {
	if (e.get(["endLabel", "show"])) return !0;
	for (var t = 0; t < Nu.length; t++) if (e.get([
		Nu[t],
		"endLabel",
		"show"
	])) return !0;
	return !1;
}
function YD(e, t, n, r) {
	if (PD(t, "cartesian2d")) {
		var i = r.getModel("endLabel"), a = i.get("valueAnimation"), o = r.getData(), s = { lastFrameIndex: 0 }, c = JD(r) ? function(n, r) {
			e._endLabelOnDuring(n, r, o, s, a, i, t);
		} : null, l = t.getBaseAxis().isHorizontal(), u = jD(t, n, r, function() {
			var t = e._endLabel;
			t && n && s.originalX != null && t.attr({
				x: s.originalX,
				y: s.originalY
			});
		}, c);
		if (!r.get("clip", !0)) {
			var d = u.shape, f = Math.max(d.width, d.height);
			l ? (d.y -= f, d.height += f * 2) : (d.x -= f, d.width += f * 2);
		}
		return c && c(1, u), u;
	} else return MD(t, n, r);
}
function XD(e, t) {
	var n = t.getBaseAxis(), r = n.isHorizontal(), i = n.inverse, a = r ? i ? "right" : "left" : "center", o = r ? "middle" : i ? "top" : "bottom";
	return { normal: {
		align: e.get("align") || a,
		verticalAlign: e.get("verticalAlign") || o
	} };
}
var ZD = function(e) {
	i(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.init = function() {
		var e = new Ra(), t = new mD();
		this.group.add(t.group), this._symbolDraw = t, this._lineGroup = e, this._changePolyState = z(this._changePolyState, this);
	}, t.prototype.render = function(e, t, n) {
		var r = e.coordinateSystem, i = this.group, a = e.getData(), o = e.getModel("lineStyle"), s = e.getModel("areaStyle"), c = a.getLayout("points") || [], l = r.type === "polar", u = this._coordSys, d = this._symbolDraw, f = this._polyline, p = this._polygon, m = this._lineGroup, h = !t.ssr && e.get("animation"), g = !s.isEmpty(), _ = s.get("origin"), v = hD(r, a, _), y = g && zD(r, a, v), b = e.get("showSymbol"), x = e.get("connectNulls"), S = b && !l && UD(e, a, r), C = this._data;
		C && C.eachItemGraphicEl(function(e, t) {
			e.__temp && (i.remove(e), C.setItemGraphicEl(t, null));
		}), b || d.remove(), i.add(m);
		var w = l ? !1 : e.get("step"), T;
		r && r.getArea && e.get("clip", !0) && (T = r.getArea(), T.width == null ? T.r0 && (T.r0 -= .5, T.r += .5) : (T.x -= .1, T.y -= .1, T.width += .2, T.height += .2)), this._clipShapeForSymbol = T;
		var E = HD(a, r, n) || a.getVisual("style")[a.getVisual("drawType")];
		if (!(f && u.type === r.type && w === this._step)) b && d.updateData(a, {
			isIgnore: S,
			clipShape: T,
			disableAnimation: !0,
			getSymbolPoint: function(e) {
				return [c[e * 2], c[e * 2 + 1]];
			}
		}), h && this._initSymbolLabelAnimation(a, r, T), w && (y &&= BD(y, c, r, w, x), c = BD(c, null, r, w, x)), f = this._newPolyline(c), g ? p = this._newPolygon(c, y) : p &&= (m.remove(p), this._polygon = null), l || this._initOrUpdateEndLabel(e, r, qh(E)), m.setClipPath(YD(this, r, !0, e));
		else {
			g && !p ? p = this._newPolygon(c, y) : p && !g && (m.remove(p), p = this._polygon = null), l || this._initOrUpdateEndLabel(e, r, qh(E));
			var D = m.getClipPath();
			D ? cp(D, { shape: YD(this, r, !1, e).shape }, e) : m.setClipPath(YD(this, r, !0, e)), b && d.updateData(a, {
				isIgnore: S,
				clipShape: T,
				disableAnimation: !0,
				getSymbolPoint: function(e) {
					return [c[e * 2], c[e * 2 + 1]];
				}
			}), (!FD(this._stackedOnPoints, y) || !FD(this._points, c)) && (h ? this._doUpdateAnimation(a, y, r, n, w, _, x) : (w && (y &&= BD(y, c, r, w, x), c = BD(c, null, r, w, x)), f.setShape({ points: c }), p && p.setShape({
				points: c,
				stackedOnPoints: y
			})));
		}
		var O = e.getModel("emphasis"), k = O.get("focus"), A = O.get("blurScope"), j = O.get("disabled");
		if (f.useStyle(N(o.getLineStyle(), {
			fill: "none",
			stroke: E,
			lineJoin: "bevel"
		})), kd(f, e, "lineStyle"), f.style.lineWidth > 0 && e.get([
			"emphasis",
			"lineStyle",
			"width"
		]) === "bolder") {
			var M = f.getState("emphasis").style;
			M.lineWidth = +f.style.lineWidth + 1;
		}
		gu(f).seriesIndex = e.seriesIndex, Td(f, k, A, j);
		var ee = RD(e.get("smooth")), P = e.get("smoothMonotone");
		if (f.setShape({
			smooth: ee,
			smoothMonotone: P,
			connectNulls: x
		}), p) {
			var te = a.getCalculationInfo("stackedOnSeries"), F = 0;
			p.useStyle(N(s.getAreaStyle(), {
				fill: E,
				opacity: .7,
				lineJoin: "bevel",
				decal: a.getVisual("style").decal
			})), te && (F = RD(te.get("smooth"))), p.setShape({
				smooth: ee,
				stackedOnSmooth: F,
				smoothMonotone: P,
				connectNulls: x
			}), kd(p, e, "areaStyle"), gu(p).seriesIndex = e.seriesIndex, Td(p, k, A, j);
		}
		var ne = this._changePolyState;
		a.eachItemGraphicEl(function(e) {
			e && (e.onHoverStateChange = ne);
		}), this._polyline.onHoverStateChange = ne, this._data = a, this._coordSys = r, this._stackedOnPoints = y, this._points = c, this._step = w, this._valueOrigin = _;
		var I = e.get("triggerEvent"), L = e.get("triggerLineEvent"), re = L === !0 || I === !0 || I === "line", ie = L === !0 || I === !0 || I === "area";
		this.packEventData(e, f, re), p && this.packEventData(e, p, ie);
	}, t.prototype.packEventData = function(e, t, n) {
		gu(t).eventData = n ? {
			componentType: "series",
			componentSubType: "line",
			componentIndex: e.componentIndex,
			seriesIndex: e.seriesIndex,
			seriesName: e.name,
			seriesType: "line",
			selfType: t === this._polygon ? "area" : "line"
		} : null;
	}, t.prototype.highlight = function(e, t, n, r) {
		var i = e.getData(), a = ss(i, r);
		if (this._changePolyState("emphasis"), !(a instanceof Array) && a != null && a >= 0) {
			var o = i.getLayout("points"), s = i.getItemGraphicEl(a);
			if (!s) {
				var c = o[a * 2], l = o[a * 2 + 1];
				if (vD(c, l) || this._clipShapeForSymbol && !this._clipShapeForSymbol.contain(c, l)) return;
				var u = e.get("zlevel") || 0, d = e.get("z") || 0;
				s = new cD(i, a), s.x = c, s.y = l, s.setZ(u, d);
				var f = s.getSymbolPath().getTextContent();
				f && (f.zlevel = u, f.z = d, f.z2 = this._polyline.z2 + 1), s.__temp = !0, i.setItemGraphicEl(a, s), s.stopSymbolAnimation(!0), this.group.add(s);
			}
			s.highlight();
		} else Dy.prototype.highlight.call(this, e, t, n, r);
	}, t.prototype.downplay = function(e, t, n, r) {
		var i = e.getData(), a = ss(i, r);
		if (this._changePolyState("normal"), a != null && a >= 0) {
			var o = i.getItemGraphicEl(a);
			o && (o.__temp ? (i.setItemGraphicEl(a, null), this.group.remove(o)) : o.downplay());
		} else Dy.prototype.downplay.call(this, e, t, n, r);
	}, t.prototype._changePolyState = function(e) {
		var t = this._polygon;
		Zu(this._polyline, e), t && Zu(t, e);
	}, t.prototype._newPolyline = function(e) {
		var t = this._polyline;
		return t && this._lineGroup.remove(t), t = new OD({
			shape: { points: e },
			segmentIgnoreThreshold: 2,
			z2: 10
		}), this._lineGroup.add(t), this._polyline = t, t;
	}, t.prototype._newPolygon = function(e, t) {
		var n = this._polygon;
		return n && this._lineGroup.remove(n), n = new AD({
			shape: {
				points: e,
				stackedOnPoints: t
			},
			segmentIgnoreThreshold: 2
		}), this._lineGroup.add(n), this._polygon = n, n;
	}, t.prototype._initSymbolLabelAnimation = function(e, t, n) {
		var r, i, a = t.getBaseAxis(), o = a.inverse;
		t.type === "cartesian2d" ? (r = a.isHorizontal(), i = !1) : t.type === "polar" && (r = a.dim === "angle", i = !0);
		var s = e.hostModel, c = s.get("animationDuration");
		H(c) && (c = c(null));
		var l = s.get("animationDelay") || 0, u = H(l) ? l(null) : l;
		e.eachItemGraphicEl(function(e, a) {
			var s = e;
			if (s) {
				var d = [e.x, e.y], f = void 0, p = void 0, m = void 0;
				if (n) if (i) {
					var h = n, g = t.pointToCoord(d);
					r ? (f = h.startAngle, p = h.endAngle, m = -g[1] / 180 * Math.PI) : (f = h.r0, p = h.r, m = g[0]);
				} else {
					var _ = n;
					r ? (f = _.x, p = _.x + _.width, m = e.x) : (f = _.y + _.height, p = _.y, m = e.y);
				}
				var v = p === f ? 0 : (m - f) / (p - f);
				o && (v = 1 - v);
				var y = H(l) ? l(a) : c * v + u, b = s.getSymbolPath(), x = b.getTextContent();
				s.attr({
					scaleX: 0,
					scaleY: 0
				}), s.animateTo({
					scaleX: 1,
					scaleY: 1
				}, {
					duration: 200,
					setToFinal: !0,
					delay: y
				}), x && x.animateFrom({ style: { opacity: 0 } }, {
					duration: 300,
					delay: y
				}), b.disableLabelAnimation = !0;
			}
		});
	}, t.prototype._initOrUpdateEndLabel = function(e, t, n) {
		var r = e.getModel("endLabel");
		if (JD(e)) {
			var i = e.getData(), a = this._polyline, o = i.getLayout("points");
			if (!o) {
				a.removeTextContent(), this._endLabel = null;
				return;
			}
			var s = this._endLabel;
			s || (s = this._endLabel = new nu({ z2: 200 }), s.ignoreClip = !0, a.setTextContent(this._endLabel), a.disableLabelAnimation = !0);
			var c = GD(o);
			c >= 0 && (dm(a, fm(e, "endLabel"), {
				inheritColor: n,
				labelFetcher: e,
				labelDataIndex: c,
				defaultText: function(e, t, n) {
					return n == null ? oD(i, e) : sD(i, n);
				},
				enableTextSetter: !0
			}, XD(r, t)), a.textConfig.position = null);
		} else this._endLabel &&= (this._polyline.removeTextContent(), null);
	}, t.prototype._endLabelOnDuring = function(e, t, n, r, i, a, o) {
		var s = this._endLabel, c = this._polyline;
		if (s) {
			e < 1 && r.originalX == null && (r.originalX = s.x, r.originalY = s.y);
			var l = n.getLayout("points"), u = n.hostModel, d = u.get("connectNulls"), f = a.get("precision"), p = a.get("distance") || 0, m = o.getBaseAxis(), h = m.isHorizontal(), g = m.inverse, _ = t.shape, v = g ? h ? _.x : _.y + _.height : h ? _.x + _.width : _.y, y = (h ? p : 0) * (g ? -1 : 1), b = (h ? 0 : -p) * (g ? -1 : 1), x = h ? "x" : "y", S = qD(l, v, x), C = S.range, w = C[1] - C[0], T = void 0;
			if (w >= 1) {
				if (w > 1 && !d) {
					var E = KD(l, C[0]);
					s.attr({
						x: E[0] + y,
						y: E[1] + b
					}), i && (T = u.getRawValue(C[0]));
				} else {
					var E = c.getPointOn(v, x);
					E && s.attr({
						x: E[0] + y,
						y: E[1] + b
					});
					var D = u.getRawValue(C[0]), O = u.getRawValue(C[1]);
					i && (T = vs(n, f, D, O, S.t));
				}
				r.lastFrameIndex = C[0];
			} else {
				var k = e === 1 || r.lastFrameIndex > 0 ? C[0] : 0, E = KD(l, k);
				i && (T = u.getRawValue(k)), s.attr({
					x: E[0] + y,
					y: E[1] + b
				});
			}
			if (i) {
				var A = Sm(s);
				typeof A.setLabelText == "function" && A.setLabelText(T);
			}
		}
	}, t.prototype._doUpdateAnimation = function(e, t, n, r, i, a, o) {
		var s = this._polyline, c = this._polygon, l = e.hostModel, u = CD(this._data, e, this._stackedOnPoints, t, this._coordSys, n, this._valueOrigin, a), d = u.current, f = u.stackedOnCurrent, p = u.next, m = u.stackedOnNext;
		if (i && (f = BD(u.stackedOnCurrent, u.current, n, i, o), d = BD(u.current, null, n, i, o), m = BD(u.stackedOnNext, u.next, n, i, o), p = BD(u.next, null, n, i, o)), LD(d, p) > 3e3 || c && LD(f, m) > 3e3) {
			s.stopAnimation(), s.setShape({ points: p }), c && (c.stopAnimation(), c.setShape({
				points: p,
				stackedOnPoints: m
			}));
			return;
		}
		s.shape.__points = u.current, s.shape.points = d;
		var h = { shape: { points: p } };
		u.current !== d && (h.shape.__points = u.next), s.stopAnimation(), sp(s, h, l), c && (c.setShape({
			points: d,
			stackedOnPoints: f
		}), c.stopAnimation(), sp(c, { shape: { stackedOnPoints: m } }, l), s.shape.points !== c.shape.points && (c.shape.points = s.shape.points));
		for (var g = [], _ = u.status, v = 0; v < _.length; v++) if (_[v].cmd === "=") {
			var y = e.getItemGraphicEl(_[v].idx1);
			y && g.push({
				el: y,
				ptIdx: v
			});
		}
		s.animators && s.animators.length && s.animators[0].during(function() {
			c && c.dirtyShape();
			for (var e = s.shape.__points, t = 0; t < g.length; t++) {
				var n = g[t].el, r = g[t].ptIdx * 2;
				n.x = e[r], n.y = e[r + 1], n.markRedraw();
			}
		});
	}, t.prototype.remove = function(e) {
		var t = this.group, n = this._data;
		this._lineGroup.removeAll(), this._symbolDraw.remove(!0), n && n.eachItemGraphicEl(function(e, r) {
			e.__temp && (t.remove(e), n.setItemGraphicEl(r, null));
		}), this._polyline = this._polygon = this._coordSys = this._points = this._stackedOnPoints = this._endLabel = this._data = null;
	}, t.type = "line", t;
}(Dy);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/layout/points.js
function QD(e, t) {
	return {
		seriesType: e,
		plan: wy(),
		reset: function(e) {
			var n = e.getData(), r = e.coordinateSystem, i = e.pipelineContext, a = t || i.large;
			if (r) {
				var o = L(r.dimensions, function(e) {
					return n.mapDimension(e);
				}).slice(0, 2), s = o.length, c = n.getCalculationInfo("stackResultDimension");
				aw(n, o[0]) && (o[0] = c), aw(n, o[1]) && (o[1] = c);
				var l = n.getStore(), u = n.getDimensionIndex(o[0]), d = n.getDimensionIndex(o[1]);
				return s && { progress: function(e, t) {
					for (var n = e.end - e.start, i = a && bD(n * s), o = [], c = [], f = e.start, p = 0; f < e.end; f++) {
						var m = void 0;
						if (s === 1) {
							var h = l.get(u, f);
							m = r.dataToPoint(h, null, c);
						} else o[0] = l.get(u, f), o[1] = l.get(d, f), m = r.dataToPoint(o, null, c);
						a ? (i[p++] = m[0], i[p++] = m[1]) : t.setItemLayout(f, m.slice());
					}
					a && (t.setLayout("points", i), t.setLayout("pointsRange", {
						start: e.start,
						end: e.end
					}));
				} };
			}
		}
	};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/processor/dataSample.js
var $D = {
	average: function(e) {
		for (var t = 0, n = 0, r = 0; r < e.length; r++) isNaN(e[r]) || (t += e[r], n++);
		return n === 0 ? NaN : t / n;
	},
	sum: function(e) {
		for (var t = 0, n = 0; n < e.length; n++) t += e[n] || 0;
		return t;
	},
	max: function(e) {
		for (var t = -Infinity, n = 0; n < e.length; n++) e[n] > t && (t = e[n]);
		return isFinite(t) ? t : NaN;
	},
	min: function(e) {
		for (var t = Infinity, n = 0; n < e.length; n++) e[n] < t && (t = e[n]);
		return isFinite(t) ? t : NaN;
	},
	nearest: function(e) {
		return e[0];
	}
}, eO = function(e) {
	return Math.round(e.length / 2);
};
function tO(e) {
	return {
		seriesType: e,
		reset: function(e, t, n) {
			var r = e.getData(), i = e.get("sampling"), a = e.coordinateSystem, o = r.count();
			if (o > 10 && a.type === "cartesian2d" && i) {
				var s = a.getBaseAxis(), c = a.getOtherAxis(s), l = s.getExtent(), u = n.getDevicePixelRatio(), d = Math.abs(l[1] - l[0]) * (u || 1), f = Math.round(o / d);
				if (isFinite(f) && f > 1) {
					i === "lttb" ? e.setData(r.lttbDownSample(r.mapDimension(c.dim), 1 / f)) : i === "minmax" && e.setData(r.minmaxDownSample(r.mapDimension(c.dim), 1 / f));
					var p = void 0;
					U(i) ? p = $D[i] : H(i) && (p = i), p && e.setData(r.downSample(r.mapDimension(c.dim), 1 / f, p, eO));
				}
			}
		}
	};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/line/install.js
function nO(e) {
	e.registerChartView(ZD), e.registerSeriesModel(aD), e.registerLayout(QD("line", !0)), e.registerVisual({
		seriesType: "line",
		reset: function(e) {
			var t = e.getData(), n = e.getModel("lineStyle").getLineStyle();
			n && !n.stroke && (n.stroke = t.getVisual("style").fill), t.setVisual("legendLineStyle", n);
		}
	}), e.registerProcessor(e.PRIORITY.PROCESSOR.STATISTIC, tO("line"));
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/cartesian/Axis2D.js
var rO = function(e) {
	i(t, e);
	function t(t, n, r, i, a) {
		var o = e.call(this, t, n, r) || this;
		return o.index = 0, o.type = i || "value", o.position = a || "bottom", o;
	}
	return t.prototype.isHorizontal = function() {
		var e = this.position;
		return e === "top" || e === "bottom";
	}, t.prototype.getGlobalExtent = function(e) {
		var t = this.getExtent();
		return t[0] = this.toGlobalCoord(t[0]), t[1] = this.toGlobalCoord(t[1]), e && t[0] > t[1] && t.reverse(), t;
	}, t.prototype.pointToData = function(e, t) {
		return this.coordToData(this.toLocalCoord(e[this.dim === "x" ? 0 : 1]), t);
	}, t.prototype.setCategorySortInfo = function(e) {
		if (this.type !== "category") return !1;
		this.model.option.categorySortInfo = e, this.scale.setSortInfo(e);
	}, t;
}(VE), iO = null;
function aO() {
	return iO;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axis/axisAction.js
var oO = "expandAxisBreak", sO = Math.PI, cO = [
	[
		1,
		2,
		1,
		2
	],
	[
		5,
		3,
		5,
		3
	],
	[
		8,
		3,
		8,
		3
	]
], lO = [
	[
		0,
		1,
		0,
		1
	],
	[
		0,
		3,
		0,
		3
	],
	[
		0,
		3,
		0,
		3
	]
], uO = X(), dO = X(), fO = function() {
	function e(e) {
		this.recordMap = {}, this.resolveAxisNameOverlap = e;
	}
	return e.prototype.ensureRecord = function(e) {
		var t = e.axis.dim, n = e.componentIndex, r = this.recordMap, i = r[t] || (r[t] = []);
		return i[n] || (i[n] = { ready: {} });
	}, e;
}();
function pO(e, t, n, r) {
	var i = n.axis, a = t.ensureRecord(n), o = [], s, c = LO(e.axisName) && xT(e.nameLocation);
	I(r, function(e) {
		var t = XE(e);
		if (!(!t || t.label.ignore)) {
			o.push(t);
			var n = a.transGroup;
			c && (n.transform ? It(mO, n.transform) : At(mO), t.transform && Mt(mO, mO, t.transform), q.copy(hO, t.localRect), hO.applyTransform(mO), s ? s.union(hO) : q.copy(s = new q(0, 0, 0, 0), hO));
		}
	});
	var l = Math.abs(a.dirVec.x) > .1 ? "x" : "y", u = a.transGroup[l];
	if (o.sort(function(e, t) {
		return Math.abs(e.label[l] - u) - Math.abs(t.label[l] - u);
	}), c && s) {
		var d = i.getExtent(), f = Math.min(d[0], d[1]), p = Math.max(d[0], d[1]) - f;
		s.union(new q(f, 0, p, 1));
	}
	a.stOccupiedRect = s, a.labelInfoList = o;
}
var mO = kt(), hO = new q(0, 0, 0, 0), gO = function(e, t, n, r, i, a) {
	if (xT(e.nameLocation)) {
		var o = a.stOccupiedRect;
		o && _O($E({}, o, a.transGroup.transform), r, i);
	} else vO(a.labelInfoList, a.dirVec, r, i);
};
function _O(e, t, n) {
	var r = new Lt();
	iD(e, t, r, {
		direction: Math.atan2(n.y, n.x),
		bidirectional: !1,
		touchThreshold: .05
	}) && eD(t, r);
}
function vO(e, t, n, r) {
	for (var i = Lt.dot(r, t) >= 0, a = 0, o = e.length; a < o; a++) {
		var s = e[i ? a : o - 1 - a];
		s.label.ignore || _O(s, n, r);
	}
}
var yO = function() {
	function e(e, t, n, r) {
		this.group = new Ra(), this._axisModel = e, this._api = t, this._local = {}, this._shared = r || new fO(gO), this._resetCfgDetermined(n);
	}
	return e.prototype.updateCfg = function(e) {
		var t = this._cfg.raw;
		t.position = e.position, t.labelOffset = e.labelOffset, this._resetCfgDetermined(t);
	}, e.prototype.__getRawCfg = function() {
		return this._cfg.raw;
	}, e.prototype._resetCfgDetermined = function(e) {
		var t = this._axisModel, n = t.getDefaultOption ? t.getDefaultOption() : {}, r = G(e.axisName, t.get("name")), i = t.get("nameMoveOverlap");
		(i == null || i === "auto") && (i = G(e.defaultNameMoveOverlap, !0));
		var a = {
			raw: e,
			position: e.position,
			rotation: e.rotation,
			nameDirection: G(e.nameDirection, 1),
			tickDirection: G(e.tickDirection, 1),
			labelDirection: G(e.labelDirection, 1),
			labelOffset: G(e.labelOffset, 0),
			silent: G(e.silent, !0),
			axisName: r,
			nameLocation: he(t.get("nameLocation"), n.nameLocation, "end"),
			shouldNameMoveOverlap: LO(r) && i,
			optionHideOverlap: t.get(["axisLabel", "hideOverlap"]),
			showMinorTicks: t.get(["minorTick", "show"])
		};
		this._cfg = a;
		var o = new Ra({
			x: a.position[0],
			y: a.position[1],
			rotation: a.rotation
		});
		o.updateTransform(), this._transformGroup = o;
		var s = this._shared.ensureRecord(t);
		s.transGroup = this._transformGroup, s.dirVec = new Lt(Math.cos(-a.rotation), Math.sin(-a.rotation));
	}, e.prototype.build = function(e, t) {
		var n = this;
		return e ||= {
			axisLine: !0,
			axisTickLabelEstimate: !1,
			axisTickLabelDetermine: !0,
			axisName: !0
		}, I(bO, function(r) {
			e[r] && xO[r](n._cfg, n._local, n._shared, n._axisModel, n.group, n._transformGroup, n._api, t || {});
		}), this;
	}, e.innerTextLayout = function(e, t, n) {
		var r = bo(t - e), i, a;
		return xo(r) ? (a = n > 0 ? "top" : "bottom", i = "center") : xo(r - sO) ? (a = n > 0 ? "bottom" : "top", i = "center") : (a = "middle", i = r > 0 && r < sO ? n > 0 ? "right" : "left" : n > 0 ? "left" : "right"), {
			rotation: r,
			textAlign: i,
			textVerticalAlign: a
		};
	}, e.makeAxisEventDataBase = function(e) {
		var t = {
			componentType: e.mainType,
			componentIndex: e.componentIndex
		};
		return t[e.mainType + "Index"] = e.componentIndex, t;
	}, e.isLabelSilent = function(e) {
		var t = e.get("tooltip");
		return e.get("silent") || !(e.get("triggerEvent") || t && t.show);
	}, e;
}(), bO = [
	"axisLine",
	"axisTickLabelEstimate",
	"axisTickLabelDetermine",
	"axisName"
], xO = {
	axisLine: function(e, t, n, r, i, a, o) {
		var s = r.get(["axisLine", "show"]);
		if (s === "auto" && (s = !0, e.raw.axisLineAutoShow != null && (s = !!e.raw.axisLineAutoShow)), s) {
			var c = r.axis.getExtent(), l = a.transform, u = [c[0], 0], d = [c[1], 0], f = u[0] > d[0];
			l && (qe(u, u, l), qe(d, d, l));
			var p = M({ lineCap: "round" }, r.getModel(["axisLine", "lineStyle"]).getLineStyle()), m = {
				strokeContainThreshold: e.raw.strokeContainThreshold || 5,
				silent: !0,
				z2: 1,
				style: p
			};
			if (r.get(["axisLine", "breakLine"]) && nh(r.axis.scale)) aO().buildAxisBreakLine(r, i, a, m);
			else {
				var h = new If(M({ shape: {
					x1: u[0],
					y1: u[1],
					x2: d[0],
					y2: d[1]
				} }, m));
				Op(h.shape, h.style.lineWidth), h.anid = "line", i.add(h);
			}
			var g = r.get(["axisLine", "symbol"]);
			if (g != null) {
				var _ = r.get(["axisLine", "symbolSize"]);
				U(g) && (g = [g, g]), (U(_) || ce(_)) && (_ = [_, _]);
				var v = qb(r.get(["axisLine", "symbolOffset"]) || 0, _), y = _[0], b = _[1];
				I([{
					rotate: e.rotation + Math.PI / 2,
					offset: v[0],
					r: 0
				}, {
					rotate: e.rotation - Math.PI / 2,
					offset: v[1],
					r: Math.sqrt((u[0] - d[0]) * (u[0] - d[0]) + (u[1] - d[1]) * (u[1] - d[1]))
				}], function(t, n) {
					if (g[n] !== "none" && g[n] != null) {
						var r = Gb(g[n], -y / 2, -b / 2, y, b, p.stroke, !0), a = t.r + t.offset, o = f ? d : u;
						r.attr({
							rotation: t.rotate,
							x: o[0] + a * Math.cos(e.rotation),
							y: o[1] - a * Math.sin(e.rotation),
							silent: !0,
							z2: 11
						}), i.add(r);
					}
				});
			}
		}
	},
	axisTickLabelEstimate: function(e, t, n, r, i, a, o, s) {
		AO(t, i, s) && SO(e, t, n, r, i, a, o, gE.estimate);
	},
	axisTickLabelDetermine: function(e, t, n, r, i, a, o, s) {
		AO(t, i, s) && SO(e, t, n, r, i, a, o, gE.determine);
		var c = OO(e, i, a, r);
		TO(e, t.labelLayoutList, c), kO(e, i, a, r, e.tickDirection);
	},
	axisName: function(e, t, n, r, i, a, o, s) {
		var c = n.ensureRecord(r);
		t.nameEl &&= (i.remove(t.nameEl), c.nameLayout = c.nameLocation = null);
		var l = e.axisName;
		if (LO(l)) {
			var u = e.nameLocation, d = e.nameDirection, f = r.getModel("nameTextStyle"), p = r.get("nameGap") || 0, m = r.axis.getExtent(), h = r.axis.inverse ? -1 : 1, g = new Lt(0, 0), _ = new Lt(0, 0);
			u === "start" ? (g.x = m[0] - h * p, _.x = -h) : u === "end" ? (g.x = m[1] + h * p, _.x = h) : (g.x = (m[0] + m[1]) / 2, g.y = e.labelOffset + d * p, _.y = d);
			var v = kt();
			_.transform(Pt(v, v, e.rotation));
			var y = r.get("nameRotate");
			y != null && (y = y * sO / 180);
			var b, x;
			xT(u) ? b = yO.innerTextLayout(e.rotation, y ?? e.rotation, d) : (b = CO(e.rotation, u, y || 0, m), x = e.raw.axisNameAvailableWidth, x != null && (x = Math.abs(x / Math.sin(b.rotation)), !isFinite(x) && (x = null)));
			var S = f.getFont(), C = r.get("nameTruncate", !0) || {}, w = C.ellipsis, T = me(e.raw.nameTruncateMaxWidth, C.maxWidth, x), E = s.nameMarginLevel || 0, D = new nu({
				x: g.x,
				y: g.y,
				rotation: b.rotation,
				silent: yO.isLabelSilent(r),
				style: pm(f, {
					text: l,
					font: S,
					overflow: "truncate",
					width: T,
					ellipsis: w,
					fill: f.getTextColor() || r.get([
						"axisLine",
						"lineStyle",
						"color"
					]),
					align: f.get("align") || b.textAlign,
					verticalAlign: f.get("verticalAlign") || b.textVerticalAlign
				}),
				z2: 1
			});
			if (qp({
				el: D,
				componentModel: r,
				itemName: l
			}), D.__fullText = l, D.anid = "name", r.get("triggerEvent")) {
				var O = yO.makeAxisEventDataBase(r);
				O.targetType = "axisName", O.name = l, gu(D).eventData = O;
			}
			a.add(D), D.updateTransform(), t.nameEl = D;
			var k = c.nameLayout = XE({
				label: D,
				priority: D.z2,
				defaultAttr: { ignore: D.ignore },
				marginDefault: xT(u) ? cO[E] : lO[E]
			});
			if (c.nameLocation = u, i.add(D), D.decomposeTransform(), e.shouldNameMoveOverlap && k) {
				var A = n.ensureRecord(r);
				n.resolveAxisNameOverlap(e, n, r, k, _, A);
			}
		}
	}
};
function SO(e, t, n, r, i, a, o, s) {
	MO(t) || jO(e, t, i, s, r, o);
	var c = t.labelLayoutList;
	PO(e, r, c, a), zO(r, e.rotation, c);
	var l = e.optionHideOverlap;
	wO(r, c, l), l && rD(ie(c, function(e) {
		return e && !e.label.ignore;
	})), pO(e, n, r, c);
}
function CO(e, t, n, r) {
	var i = bo(n - e), a, o, s = r[0] > r[1], c = t === "start" && !s || t !== "start" && s;
	return xo(i - sO / 2) ? (o = c ? "bottom" : "top", a = "center") : xo(i - sO * 1.5) ? (o = c ? "top" : "bottom", a = "center") : (o = "middle", a = i < sO * 1.5 && i > sO / 2 ? c ? "left" : "right" : c ? "right" : "left"), {
		rotation: i,
		textAlign: a,
		textVerticalAlign: o
	};
}
function wO(e, t, n) {
	var r = e.axis, i = e.get(["axisLabel", "customValues"]);
	if (yT(r)) return;
	function a(e, a, o) {
		var s = XE(t[a]), c = XE(t[o]), l = r.scale;
		if (!(!s || !c)) {
			if (e == null) {
				if (!n && i) return;
				var u = uO(s.label).labelInfo.tick;
				if (kw(l) && u.notNice || jw(l) && u.offInterval) {
					EO(s.label);
					return;
				}
			}
			if (e === !1 || s.suggestIgnore) {
				EO(s.label);
				return;
			}
			if (c.suggestIgnore) {
				EO(c.label);
				return;
			}
			var d = .1;
			if (!n) {
				var f = [
					0,
					0,
					0,
					0
				];
				s = tD({ marginForce: f }, s), c = tD({ marginForce: f }, c);
			}
			iD(s, c, null, { touchThreshold: d }) && EO(e ? c.label : s.label);
		}
	}
	var o = e.get(["axisLabel", "showMinLabel"]), s = e.get(["axisLabel", "showMaxLabel"]), c = t.length;
	a(o, 0, 1), a(s, c - 1, c - 2);
}
function TO(e, t, n) {
	e.showMinorTicks || I(t, function(e) {
		if (e && e.label.ignore) for (var t = 0; t < n.length; t++) {
			var r = n[t], i = dO(r), a = uO(e.label);
			if (i.tickValue != null && !i.onBand && i.tickValue === a.labelInfo.tick.value) {
				EO(r);
				return;
			}
		}
	});
}
function EO(e) {
	e && (e.ignore = !0);
}
function DO(e, t, n, r, i) {
	for (var a = [], o = [], s = [], c = 0; c < e.length; c++) {
		var l = e[c].coord;
		o[0] = l, o[1] = 0, s[0] = l, s[1] = n, t && (qe(o, o, t), qe(s, s, t));
		var u = new If({
			shape: {
				x1: o[0],
				y1: o[1],
				x2: s[0],
				y2: s[1]
			},
			style: r,
			z2: 2,
			autoBatch: !0,
			silent: !0
		});
		Op(u.shape, u.style.lineWidth), u.anid = i + "_" + e[c].tickValue, a.push(u);
		var d = dO(u);
		d.onBand = !!e[c].onBand, d.tickValue = e[c].tickValue;
	}
	return a;
}
function OO(e, t, n, r) {
	var i = r.axis, a = r.getModel("axisTick"), o = a.get("show");
	if (o === "auto" && (o = !0, e.raw.axisTickAutoShow != null && (o = !!e.raw.axisTickAutoShow)), !o || i.scale.isBlank()) return [];
	for (var s = a.getModel("lineStyle"), c = e.tickDirection * a.get("length"), l = DO(i.getTicksCoords(), n.transform, c, N(s.getLineStyle(), { stroke: r.get([
		"axisLine",
		"lineStyle",
		"color"
	]) }), "ticks"), u = 0; u < l.length; u++) t.add(l[u]);
	return l;
}
function kO(e, t, n, r, i) {
	var a = r.axis, o = r.getModel("minorTick");
	if (!(!e.showMinorTicks || a.scale.isBlank())) {
		var s = a.getMinorTicksCoords();
		if (s.length) for (var c = o.getModel("lineStyle"), l = i * o.get("length"), u = N(c.getLineStyle(), N(r.getModel("axisTick").getLineStyle(), { stroke: r.get([
			"axisLine",
			"lineStyle",
			"color"
		]) })), d = 0; d < s.length; d++) for (var f = DO(s[d], n.transform, l, u, "minorticks_" + d), p = 0; p < f.length; p++) t.add(f[p]);
	}
}
function AO(e, t, n) {
	if (MO(e)) {
		var r = e.axisLabelsCreationContext.out.noPxChangeTryDetermine;
		if (n.noPxChange) {
			for (var i = !0, a = 0; a < r.length; a++) i &&= r[a]();
			if (i) return !1;
		}
		r.length && (t.remove(e.labelGroup), NO(e, null, null, null));
	}
	return !0;
}
function jO(e, t, n, r, i, a) {
	var o = i.axis, s = me(e.raw.axisLabelShow, i.get(["axisLabel", "show"])), c = new Ra();
	n.add(c);
	var l = _E(r);
	if (!s || o.scale.isBlank()) {
		NO(t, [], c, l);
		return;
	}
	var u = i.getModel("axisLabel"), d = o.getViewLabels(l), f = (me(e.raw.labelRotate, u.get("rotate")) || 0) * sO / 180, p = yO.innerTextLayout(e.rotation, f, e.labelDirection), m = i.getCategories && i.getCategories(!0), h = [], g = i.get("triggerEvent"), _ = Infinity, v = -Infinity;
	I(d, function(e, t) {
		var n = e.tick, r = e.formattedLabel, s = e.rawLabel, l = u, f = ET(o.scale, n);
		if (m && m[f]) {
			var y = m[f];
			W(y) && y.textStyle && (l = new Pm(y.textStyle, u, i.ecModel));
		}
		var b = l.getTextColor() || i.get([
			"axisLine",
			"lineStyle",
			"color"
		]), x = l.getShallow("align", !0) || p.textAlign, S = G(l.getShallow("alignMinLabel", !0), x), C = G(l.getShallow("alignMaxLabel", !0), x), w = l.getShallow("verticalAlign", !0) || l.getShallow("baseline", !0) || p.textVerticalAlign, T = G(l.getShallow("verticalAlignMinLabel", !0), w), E = G(l.getShallow("verticalAlignMaxLabel", !0), w), D = 10 + (n.time?.level || 0);
		_ = Math.min(_, D), v = Math.max(v, D);
		var O = new nu({
			x: 0,
			y: 0,
			rotation: 0,
			silent: yO.isLabelSilent(i),
			z2: D,
			style: pm(l, {
				text: r,
				align: t === 0 ? S : t === d.length - 1 ? C : x,
				verticalAlign: t === 0 ? T : t === d.length - 1 ? E : w,
				fill: H(b) ? b(o.type === "category" ? s : o.type === "value" ? f + "" : f, t) : b
			})
		});
		O.anid = "label_" + f;
		var k = uO(O);
		if (k.labelInfo = e, k.layoutRotation = p.rotation, qp({
			el: O,
			componentModel: i,
			itemName: r,
			formatterParamsExtra: {
				isTruncated: function() {
					return O.isTruncated;
				},
				value: s,
				tickIndex: t
			}
		}), g) {
			var A = yO.makeAxisEventDataBase(i);
			A.targetType = "axisLabel", A.value = s, A.tickIndex = t;
			var j = e.tick.break;
			if (j) {
				var M = j.parsedBreak;
				A.break = {
					start: M.vmin,
					end: M.vmax
				};
			}
			o.type === "category" && (A.dataIndex = f), gu(O).eventData = A, j && RO(i, a, O, j);
		}
		h.push(O), c.add(O);
	}), NO(t, L(h, function(e) {
		return {
			label: e,
			priority: uO(e).labelInfo.tick.break ? e.z2 + (v - _ + 1) : e.z2,
			defaultAttr: { ignore: e.ignore }
		};
	}), c, l);
}
function MO(e) {
	return !!e.labelLayoutList;
}
function NO(e, t, n, r) {
	e.labelLayoutList = t, e.labelGroup = n, e.axisLabelsCreationContext = r;
}
function PO(e, t, n, r) {
	var i = t.get(["axisLabel", "margin"]);
	I(n, function(n, a) {
		var o = XE(n);
		if (o) {
			var s = o.label, c = uO(s);
			o.suggestIgnore = s.ignore, s.ignore = !1, oa(FO, IO);
			var l = t.axis;
			FO.x = l.dataToCoord(ET(l.scale, c.labelInfo.tick)), FO.y = e.labelOffset + e.labelDirection * i, FO.rotation = c.layoutRotation, r.add(FO), FO.updateTransform(), r.remove(FO), FO.decomposeTransform(), oa(s, FO), s.markRedraw(), JE(o, !0), XE(o);
		}
	});
}
var FO = new Zl(), IO = new Zl();
function LO(e) {
	return !!e;
}
function RO(e, t, n, r) {
	n.on("click", function(n) {
		var i = {
			type: oO,
			breaks: [{
				start: r.parsedBreak.breakOption.start,
				end: r.parsedBreak.breakOption.end
			}]
		};
		i[e.axis.dim + "AxisIndex"] = e.componentIndex, t.dispatchAction(i);
	});
}
function zO(e, t, n) {
	var r = $m();
	if (r) {
		var i = r.retrieveAxisBreakPairs(n, function(e) {
			return e && uO(e.label).labelInfo.tick.break;
		}, !0), a = e.get(["breakLabelLayout", "moveOverlap"], !0);
		(a === !0 || a === "auto") && I(i, function(r) {
			aO().adjustBreakLabelPair(e.axis.inverse, t, [XE(n[r[0]]), XE(n[r[1]])]);
		});
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/cartesian/cartesianAxisHelper.js
function BO(e, t, n) {
	n ||= {};
	var r = t.axis, i = {}, a = r.getAxesOnZeroOf()[0], o = r.position, s = a ? "onZero" : o, c = r.dim, l = [
		e.x,
		e.x + e.width,
		e.y,
		e.y + e.height
	], u = {
		left: 0,
		right: 1,
		top: 0,
		bottom: 1,
		onZero: 2
	}, d = t.get("offset") || 0, f = c === "x" ? [l[2] - d, l[3] + d] : [l[0] - d, l[1] + d];
	if (a) {
		var p = a.toGlobalCoord(a.dataToCoord(0));
		f[u.onZero] = Math.max(Math.min(p, f[1]), f[0]);
	}
	i.position = [c === "y" ? f[u[s]] : l[0], c === "x" ? f[u[s]] : l[3]], i.rotation = Math.PI / 2 * (c === "x" ? 0 : 1), i.labelDirection = i.tickDirection = i.nameDirection = {
		top: -1,
		bottom: 1,
		left: -1,
		right: 1
	}[o], i.labelOffset = a ? f[u[o]] - f[u.onZero] : 0, t.get(["axisTick", "inside"]) && (i.tickDirection = -i.tickDirection), me(n.labelInside, t.get(["axisLabel", "inside"])) && (i.labelDirection = -i.labelDirection);
	var m = t.get(["axisLabel", "rotate"]);
	return i.labelRotate = s === "top" ? -m : m, i.z2 = 1, i;
}
function VO(e) {
	var t = {
		xAxisModel: null,
		yAxisModel: null
	};
	return I(t, function(n, r) {
		var i = r.replace(/Model$/, "");
		t[r] = e.getReferringComponents(i, ds).models[0];
	}), t;
}
function HO(e, t, n, r, i, a) {
	for (var o = BO(e, n), s = !1, c = !1, l = 0; l < t.length; l++) Dw(t[l].getOtherAxis(n.axis).scale) && (s = c = !0, n.axis.type === "category" && n.axis.onBand && (c = !1));
	return o.axisLineAutoShow = s, o.axisTickAutoShow = c, o.defaultNameMoveOverlap = a, new yO(n, r, o, i);
}
function UO(e, t, n) {
	var r = BO(t, n);
	e.updateCfg(r);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/cartesian/GridModel.js
var WO = {
	left: 0,
	right: 0,
	top: 0,
	bottom: 0
}, GO = ["25%", "25%"], KO = "cartesian2d", qO = function(e) {
	i(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.mergeDefaultAndTheme = function(t, n) {
		var r = fg(t.outerBounds);
		e.prototype.mergeDefaultAndTheme.apply(this, arguments), r && t.outerBounds && dg(t.outerBounds, r);
	}, t.prototype.mergeOption = function(t, n) {
		e.prototype.mergeOption.apply(this, arguments), this.option.outerBounds && t.outerBounds && dg(this.option.outerBounds, t.outerBounds);
	}, t.type = "grid", t.dependencies = ["xAxis", "yAxis"], t.layoutMode = "box", t.defaultOption = {
		show: !1,
		z: 0,
		left: "15%",
		top: 65,
		right: "10%",
		bottom: 80,
		containLabel: !1,
		outerBoundsMode: "auto",
		outerBounds: WO,
		outerBoundsContain: "all",
		outerBoundsClampWidth: GO[0],
		outerBoundsClampHeight: GO[1],
		backgroundColor: Q.color.transparent,
		borderWidth: 1,
		borderColor: Q.color.neutral30
	}, t;
}(hg), JO = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n.hasSymbolVisual = !0, n;
	}
	return t.prototype.getInitialData = function(e, t) {
		return lw(null, this, { useEncodeDefaulter: !0 });
	}, t.prototype.getProgressive = function() {
		return this.option.progressive ?? (this.option.large ? 5e3 : this.get("progressive"));
	}, t.prototype.getProgressiveThreshold = function() {
		return this.option.progressiveThreshold ?? (this.option.large ? 1e4 : this.get("progressiveThreshold"));
	}, t.prototype.brushSelector = function(e, t, n) {
		return n.point(t.getItemLayout(e));
	}, t.prototype.getZLevelKey = function() {
		return this.getData().count() > this.getProgressiveThreshold() ? this.id : "";
	}, t.type = "series.scatter", t.dependencies = [
		"grid",
		"polar",
		"geo",
		"singleAxis",
		"calendar",
		"matrix"
	], t.defaultOption = {
		coordinateSystem: "cartesian2d",
		z: 2,
		legendHoverLink: !0,
		symbolSize: 10,
		large: !1,
		largeThreshold: 2e3,
		itemStyle: { opacity: .8 },
		emphasis: { scale: !0 },
		clip: !0,
		select: { itemStyle: { borderColor: Q.color.primary } },
		universalTransition: { divideShape: "clone" }
	}, t;
}(my), YO = 4, XO = function() {
	function e() {}
	return e;
}(), ZO = function(e) {
	i(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n._off = 0, n.hoverDataIdx = -1, n;
	}
	return t.prototype.getDefaultShape = function() {
		return new XO();
	}, t.prototype.reset = function() {
		this.notClear = !1, this._off = 0;
	}, t.prototype.beforeBrush = function(e) {
		e && !e.contentRetained && this.reset();
	}, t.prototype.buildPath = function(e, t) {
		var n = t.points, r = t.size, i = this.symbolProxy, a = i.shape, o = e.getContext ? e.getContext() : e, s = o && r[0] < YO, c = this.softClipShape, l;
		if (s) {
			this._ctx = o;
			return;
		}
		for (this._ctx = null, l = this._off; l < n.length;) {
			var u = n[l++], d = n[l++];
			isNaN(u) || isNaN(d) || c && !c.contain(u, d) || (a.x = u - r[0] / 2, a.y = d - r[1] / 2, a.width = r[0], a.height = r[1], i.buildPath(e, a, !0));
		}
		this.incremental && (this._off = l, this.notClear = !0);
	}, t.prototype.afterBrush = function() {
		var e = this.shape, t = e.points, n = e.size, r = this._ctx, i = this.softClipShape, a;
		if (r) {
			for (a = this._off; a < t.length;) {
				var o = t[a++], s = t[a++];
				isNaN(o) || isNaN(s) || i && !i.contain(o, s) || r.fillRect(o - n[0] / 2, s - n[1] / 2, n[0], n[1]);
			}
			this.incremental && (this._off = a, this.notClear = !0);
		}
	}, t.prototype.findDataIndex = function(e, t) {
		for (var n = this.shape, r = n.points, i = n.size, a = Math.max(i[0], 4), o = Math.max(i[1], 4), s = r.length / 2 - 1; s >= 0; s--) {
			var c = s * 2, l = r[c] - a / 2, u = r[c + 1] - o / 2;
			if (e >= l && t >= u && e <= l + a && t <= u + o) return s;
		}
		return -1;
	}, t.prototype.contain = function(e, t) {
		var n = this.transformCoordToLocal(e, t), r = this.getBoundingRect();
		return e = n[0], t = n[1], r.contain(e, t) ? (this.hoverDataIdx = this.findDataIndex(e, t)) >= 0 : (this.hoverDataIdx = -1, !1);
	}, t.prototype.getBoundingRect = function() {
		var e = this._rect;
		if (!e) {
			for (var t = this.shape, n = t.points, r = t.size, i = r[0], a = r[1], o = Infinity, s = Infinity, c = -Infinity, l = -Infinity, u = 0; u < n.length;) {
				var d = n[u++], f = n[u++];
				o = Math.min(d, o), c = Math.max(d, c), s = Math.min(f, s), l = Math.max(f, l);
			}
			e = this._rect = new q(o - i / 2, s - a / 2, c - o + i, l - s + a);
		}
		return e;
	}, t;
}(Ll), QO = function() {
	function e() {
		this.group = new Ra();
	}
	return e.prototype.updateData = function(e, t) {
		this._clear(), this._data = e;
		var n = this._create();
		n.setShape({ points: e.getLayout("points") }), this._setCommon(n, e, t);
	}, e.prototype.updateLayout = function(e) {
		var t = this._data;
		if (t) {
			var n = t.getLayout("points");
			this.group.eachChild(function(e) {
				if (e.startIndex != null) {
					var t = (e.endIndex - e.startIndex) * 2, r = e.startIndex * 4 * 2;
					n = new Float32Array(n.buffer, r, t);
				}
				e.setShape("points", n), e.reset(), e.stopAnimation();
			});
		}
	}, e.prototype.incrementalPrepareUpdate = function(e) {
		this._clear();
	}, e.prototype.incrementalUpdate = function(e, t, n, r) {
		var i = this._newAdded[0], a = t.getLayout("points"), o = i && i.shape.points;
		if (o && o.length < 2e4) {
			var s = o.length, c = new Float32Array(s + a.length);
			c.set(o), c.set(a, s), i.endIndex = e.end, i.setShape({ points: c });
		} else {
			this._newAdded = [];
			var l = this._create();
			l.startIndex = e.start, l.endIndex = e.end, l.incremental = n, l.setShape({ points: a }), this._setCommon(l, t, r);
		}
	}, e.prototype.eachRendered = function(e) {
		this._newAdded[0] && e(this._newAdded[0]);
	}, e.prototype._create = function() {
		var e = new ZO({ cursor: "default" });
		return e.ignoreCoarsePointer = !0, this.group.add(e), this._newAdded.push(e), e;
	}, e.prototype._setCommon = function(e, t, n) {
		var r = t.hostModel;
		n ||= {};
		var i = t.getVisual("symbolSize");
		e.setShape("size", i instanceof Array ? i : [i, i]), e.softClipShape = n.clipShape || null, e.symbolProxy = Gb(t.getVisual("symbol"), 0, 0, 0, 0), e.setColor = e.symbolProxy.setColor;
		var a = e.shape.size[0] < YO;
		e.useStyle(r.getModel("itemStyle").getItemStyle(a ? [
			"color",
			"shadowBlur",
			"shadowColor"
		] : ["color"]));
		var o = t.getVisual("style"), s = o && o.fill;
		s && e.setColor(s);
		var c = gu(e);
		c.seriesIndex = r.seriesIndex, e.on("mousemove", function(t) {
			c.dataIndex = null;
			var n = e.hoverDataIdx;
			n >= 0 && (c.dataIndex = n + (e.startIndex || 0));
		});
	}, e.prototype.remove = function() {
		this._clear();
	}, e.prototype._clear = function() {
		this._newAdded = [], this.group.removeAll();
	}, e;
}(), $O = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.prototype.render = function(e, t, n) {
		var r = e.getData();
		this._updateSymbolDraw(r, e).updateData(r, ek(e)), this._finished = !0;
	}, t.prototype.incrementalPrepareRender = function(e, t, n) {
		var r = e.getData();
		this._updateSymbolDraw(r, e).incrementalPrepareUpdate(r), this._finished = !1;
	}, t.prototype.incrementalRender = function(e, t, n) {
		this._symbolDraw.incrementalUpdate(e, t.getData(), Ns(t), ek(t)), this._finished = e.end === t.getData().count();
	}, t.prototype.updateTransform = function(e, t, n) {
		var r = e.getData();
		if (this.group.dirty(), this._finished) {
			var i = QD("").reset(e, t, n);
			i.progress && i.progress({
				start: 0,
				end: r.count(),
				count: r.count()
			}, r), this._symbolDraw.updateLayout(ek(e));
		} else return { update: !0 };
	}, t.prototype.eachRendered = function(e) {
		this._symbolDraw && this._symbolDraw.eachRendered(e);
	}, t.prototype._updateSymbolDraw = function(e, t) {
		var n = this._symbolDraw, r = t.pipelineContext.large;
		return (!n || r !== this._isLargeDraw) && (n && n.remove(), n = this._symbolDraw = r ? new QO() : new mD(), this._isLargeDraw = r, this.group.removeAll()), this.group.add(n.group), n;
	}, t.prototype.remove = function(e, t) {
		this._symbolDraw && this._symbolDraw.remove(!0), this._symbolDraw = null;
	}, t.prototype.dispose = function() {}, t.type = "scatter", t;
}(Dy);
function ek(e) {
	return { clipShape: ND(e) };
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/cartesian/AxisModel.js
var tk = function(e) {
	i(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.getCoordSysModel = function() {
		return this.getReferringComponents("grid", ds).models[0];
	}, t.type = "cartesian2dAxis", t;
}(hg);
F(tk, OT);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/axisDefault.js
var nk = {
	show: !0,
	z: 0,
	inverse: !1,
	name: "",
	nameLocation: "end",
	nameRotate: null,
	nameTruncate: {
		maxWidth: null,
		ellipsis: "...",
		placeholder: "."
	},
	nameTextStyle: {},
	nameGap: 15,
	silent: !1,
	triggerEvent: !1,
	tooltip: { show: !1 },
	axisPointer: {},
	axisLine: {
		show: !0,
		onZero: "auto",
		onZeroAxisIndex: null,
		lineStyle: {
			color: Q.color.axisLine,
			width: 1,
			type: "solid"
		},
		symbol: ["none", "none"],
		symbolSize: [10, 15],
		breakLine: !0
	},
	axisTick: {
		show: !0,
		inside: !1,
		length: 5,
		lineStyle: { width: 1 }
	},
	axisLabel: {
		show: !0,
		inside: !1,
		rotate: 0,
		showMinLabel: null,
		showMaxLabel: null,
		margin: 8,
		fontSize: 12,
		color: Q.color.axisLabel,
		textMargin: [0, 3]
	},
	splitLine: {
		show: !0,
		showMinLine: !0,
		showMaxLine: !0,
		lineStyle: {
			color: Q.color.axisSplitLine,
			width: 1,
			type: "solid"
		}
	},
	splitArea: {
		show: !1,
		areaStyle: { color: [Q.color.backgroundTint, Q.color.backgroundTransparent] }
	},
	breakArea: {
		show: !0,
		itemStyle: {
			color: Q.color.neutral00,
			borderColor: Q.color.border,
			borderWidth: 1,
			borderType: [3, 3],
			opacity: .6
		},
		zigzagAmplitude: 4,
		zigzagMinSpan: 4,
		zigzagMaxSpan: 20,
		zigzagZ: 100,
		expandOnClick: !0
	},
	breakLabelLayout: { moveOverlap: "auto" }
}, rk = j({
	boundaryGap: !0,
	deduplication: null,
	jitter: 0,
	jitterOverlap: !0,
	jitterMargin: 2,
	splitLine: { show: !1 },
	axisTick: {
		alignWithLabel: !1,
		interval: "auto",
		show: "auto"
	},
	axisLabel: { interval: "auto" }
}, nk), ik = j({
	boundaryGap: [0, 0],
	axisLine: { show: "auto" },
	axisTick: { show: "auto" },
	splitNumber: 5,
	minorTick: {
		show: !1,
		splitNumber: 5,
		length: 3,
		lineStyle: {}
	},
	minorSplitLine: {
		show: !1,
		lineStyle: {
			color: Q.color.axisMinorSplitLine,
			width: 1
		}
	}
}, nk), ak = {
	category: rk,
	value: ik,
	time: j({
		splitNumber: 6,
		axisLabel: { rich: { primary: { fontWeight: "bold" } } },
		splitLine: { show: !1 }
	}, ik),
	log: N({ logBase: 10 }, ik)
};
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/axisModelCreator.js
function ok(e, t, n, r) {
	I(lT, function(a, o) {
		var s = j(j({}, ak[o], !0), r, !0), c = function(e) {
			i(n, e);
			function n() {
				var n = e !== null && e.apply(this, arguments) || this;
				return n.type = t + "Axis." + o, n;
			}
			return n.prototype.mergeDefaultAndTheme = function(e, t) {
				var n = ug(this), r = n ? fg(e) : {};
				j(e, t.getTheme().get(o + "Axis")), j(e, this.getDefaultOption()), e.type = sk(e), n && dg(e, r, n);
			}, n.prototype.optionUpdated = function() {
				this.option.type === "category" && (this.__ordinalMeta = mw.createByAxisModel(this));
			}, n.prototype.getCategories = function(e) {
				var t = this.option;
				if (t.type === "category") return e ? t.data : this.__ordinalMeta.categories;
			}, n.prototype.getOrdinalMeta = function() {
				return this.__ordinalMeta;
			}, n.prototype.updateAxisBreaks = function(e) {
				var t = aO();
				return t ? t.updateModelAxisBreak(this, e) : { breaks: [] };
			}, n.type = t + "Axis." + o, n.defaultOption = s, n;
		}(n);
		e.registerComponentModel(c);
	}), e.registerSubTypeDefaulter(t + "Axis", sk);
}
function sk(e) {
	return e.type || (e.data ? "category" : "value");
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/cartesian/Cartesian.js
var ck = function() {
	function e(e) {
		this.type = "cartesian", this._dimList = [], this._axes = {}, this.name = e || "";
	}
	return e.prototype.getAxis = function(e) {
		return this._axes[e];
	}, e.prototype.getAxes = function() {
		return L(this._dimList, function(e) {
			return this._axes[e];
		}, this);
	}, e.prototype.getAxesByScale = function(e) {
		return e = e.toLowerCase(), ie(this.getAxes(), function(t) {
			return t.scale.type === e;
		});
	}, e.prototype.addAxis = function(e) {
		var t = e.dim;
		this._axes[t] = e, this._dimList.push(t);
	}, e;
}(), lk = ["x", "y"];
function uk(e) {
	return (e.type === "interval" || e.type === "time") && !nh(e);
}
var dk = function(e) {
	i(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.type = KO, t.dimensions = lk, t;
	}
	return t.prototype.calcAffineTransform = function() {
		this._transform = this._invTransform = null;
		var e = this.getAxis("x").scale, t = this.getAxis("y").scale;
		if (!(!uk(e) || !uk(t))) {
			var n = xw(e, null), r = xw(t, null), i = this.dataToPoint([n[0], r[0]]), a = this.dataToPoint([n[1], r[1]]), o = n[1] - n[0], s = r[1] - r[0];
			if (!(!o || !s)) {
				var c = (a[0] - i[0]) / o, l = (a[1] - i[1]) / s, u = i[0] - n[0] * c, d = i[1] - r[0] * l, f = this._transform = [
					c,
					0,
					0,
					l,
					u,
					d
				];
				this._invTransform = It([], f);
			}
		}
	}, t.prototype.getBaseAxis = function() {
		return this.getAxesByScale("ordinal")[0] || this.getAxesByScale("time")[0] || this.getAxis("x");
	}, t.prototype.containPoint = function(e) {
		var t = this.getAxis("x"), n = this.getAxis("y");
		return t.contain(t.toLocalCoord(e[0])) && n.contain(n.toLocalCoord(e[1]));
	}, t.prototype.containData = function(e) {
		return this.getAxis("x").containData(e[0]) && this.getAxis("y").containData(e[1]);
	}, t.prototype.containZone = function(e, t) {
		var n = this.dataToPoint(e), r = this.dataToPoint(t), i = this.getArea(), a = new q(n[0], n[1], r[0] - n[0], r[1] - n[1]);
		return i.intersect(a);
	}, t.prototype.dataToPoint = function(e, t, n) {
		n ||= [];
		var r = e[0], i = e[1];
		if (this._transform && r != null && isFinite(r) && i != null && isFinite(i)) return qe(n, e, this._transform);
		var a = this.getAxis("x"), o = this.getAxis("y");
		return n[0] = a.toGlobalCoord(a.dataToCoord(r, t)), n[1] = o.toGlobalCoord(o.dataToCoord(i, t)), n;
	}, t.prototype.clampData = function(e, t) {
		var n = this.getAxis("x").scale, r = this.getAxis("y").scale, i = n.getExtent(), a = r.getExtent(), o = n.parse(e[0]), s = r.parse(e[1]);
		return t ||= [], t[0] = Math.min(Math.max(Math.min(i[0], i[1]), o), Math.max(i[0], i[1])), t[1] = Math.min(Math.max(Math.min(a[0], a[1]), s), Math.max(a[0], a[1])), t;
	}, t.prototype.pointToData = function(e, t, n) {
		if (n ||= [], this._invTransform) return qe(n, e, this._invTransform);
		var r = this.getAxis("x"), i = this.getAxis("y");
		return n[0] = r.coordToData(r.toLocalCoord(e[0]), t), n[1] = i.coordToData(i.toLocalCoord(e[1]), t), n;
	}, t.prototype.getOtherAxis = function(e) {
		return this.getAxis(e.dim === "x" ? "y" : "x");
	}, t.prototype.getArea = function(e) {
		e ||= 0;
		var t = this.getAxis("x").getGlobalExtent(), n = this.getAxis("y").getGlobalExtent(), r = Math.min(t[0], t[1]) - e, i = Math.min(n[0], n[1]) - e;
		return new q(r, i, Math.max(t[0], t[1]) - r + e, Math.max(n[0], n[1]) - i + e);
	}, t;
}(ck);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/axisAlignTicks.js
function fk(e, t) {
	var n = e.scale, r = e.model, i = tE(n, r, r.ecModel, e, null), a = Aw(n), o = Aw(t) ? t.intervalStub : t, s = a ? n.intervalStub : n, c = n.base, l = o.getTicks(), u = o.getTicks({ expandToNicedExtent: !0 }), d = l.length - 1, f, p, m;
	if (d === 1) f = p = 0, m = 1;
	else if (d === 2) {
		var h = $a(l[0].value - l[1].value), g = $a(l[1].value - l[2].value);
		f = p = 0, h === g ? m = 2 : (m = 1, h < g ? f = h / g : p = g / h);
	} else {
		var _ = o.getConfig().interval;
		f = (1 - (l[0].value - u[0].value) / _) % 1, p = (1 - (u[d].value - l[d].value) / _) % 1, m = d - +!!f - !!p;
	}
	var v = i.zoomFixMM, y = v[0] || v[1], b = [i.fixMM[0] || y, i.fixMM[1] || y], x = n.getExtent(), S = s.getExtent(), C = Iw(S, b), w, T, E, D, O, k;
	function A(e) {
		for (var t = 50, n = 0; n < t && !e(); n++) E = a ? E * J(c, 2) : Mw(E), D = Nw(E);
	}
	function j() {
		w = Y(k - E * f, D);
	}
	function M() {
		T = Y(O + E * p, D);
	}
	function ee() {
		k = f ? Y(w + E * f, D) : w;
	}
	function N() {
		O = p ? Y(T - E * p, D) : T;
	}
	if (b[0] && b[1]) {
		w = C[0], T = C[1], E = (T - w) / (m + f + p);
		var P = e.getExtent(), te = $a(P[1] - P[0]);
		D = _o([T, w], te, .5 / m), ee(), N(), Mo(D) && (E = Y(E, D));
	} else {
		var F = C[1] - C[0];
		E = a ? J(wo(F), 1) : Eo(F / m, 2), D = Nw(E), b[0] ? (w = C[0], A(function() {
			if (ee(), O = Y(k + E * m, D), M(), T >= C[1]) return !0;
		})) : b[1] ? (T = C[1], A(function() {
			if (N(), k = Y(O - E * m, D), j(), w <= C[0]) return !0;
		})) : A(function() {
			k = Y(no(C[0] / E) * E, D), O = Y(to(C[1] / E) * E, D);
			var e = eo((O - k) / E);
			if (e <= m) {
				var t = m - e, n = void 0, r = i.incl0 || a;
				if (r && C[0] === 0) n = [0, t];
				else if (r && C[1] === 0) n = [t, 0];
				else {
					var o = to(t / 2);
					n = t % 2 == 0 ? [o, o] : w + T < C[0] + C[1] ? [o, o + 1] : [o + 1, o];
				}
				if (k = Y(k - E * n[0], D), O = Y(O + E * n[1], D), j(), M(), w <= C[0] && T >= C[1]) return !0;
			}
		});
	}
	TT(n, b, S, [w, T], x, {
		interval: E,
		intervalCount: m,
		intervalPrecision: D,
		niceExtent: [k, O]
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/coord/cartesian/Grid.js
var pk = [[3, 1], [0, 2]], mk = function() {
	function e(e, t, n) {
		this.type = "grid", this._coordsMap = {}, this._coordsList = [], this._axesMap = {}, this._axesList = [], this.axisPointerEnabled = !0, this.dimensions = lk, this._initCartesian(e, t, n), this.model = e;
	}
	return e.prototype.getRect = function() {
		return this._rect;
	}, e.prototype.update = function(e, t) {
		var n = this._axesMap;
		I(this._axesList, function(e) {
			XT(e, 1);
			var t = e.scale;
			jw(t) && t.setSortInfo(e.model.get("categorySortInfo"));
		});
		function r(e) {
			for (var t = R(e), n = [], r = t.length - 1; r >= 0; r--) {
				var i = e[+t[r]];
				i.__alignTo ? n.push(i) : sE(i);
			}
			I(n, function(e) {
				yk(e, e.__alignTo) ? sE(e) : fk(e, e.__alignTo.scale);
			});
		}
		r(n.x), r(n.y);
		var i = {};
		I(n.x, function(e) {
			gk(n, "y", e, i);
		}), I(n.y, function(e) {
			gk(n, "x", e, i);
		}), this.resize(this.model, t);
	}, e.prototype.resize = function(e, t, n) {
		var r = lg(e, t), i = this._rect = sg(e.getBoxLayoutParams(), r.refContainer), a = this._axesMap, o = this._coordsList, s = e.get("containLabel");
		if (xk(a, i), !n) {
			var c = Tk(i, o, a, s, t), l = void 0;
			if (s) Ck ? (Ck(this._axesList, i), xk(a, i)) : l = wk(i.clone(), "axisLabel", null, i, a, c, r);
			else {
				var u = Dk(e, i, r), d = u.outerBoundsRect, f = u.parsedOuterBoundsContain, p = u.outerBoundsClamp;
				d && (l = wk(d, f, p, i, a, c, r));
			}
			Ek(i, a, gE.determine, null, l, r), I(this._coordsList, function(e) {
				e.calcAffineTransform();
			});
		}
	}, e.prototype.getAxis = function(e, t) {
		var n = this._axesMap[e];
		if (n != null) return n[t || 0];
	}, e.prototype.getAxes = function() {
		return this._axesList.slice();
	}, e.prototype.getCartesian = function(e, t) {
		if (e != null && t != null) {
			var n = "x" + e + "y" + t;
			return this._coordsMap[n];
		}
		W(e) && (t = e.yAxisIndex, e = e.xAxisIndex);
		for (var r = 0, i = this._coordsList; r < i.length; r++) if (i[r].getAxis("x").index === e || i[r].getAxis("y").index === t) return i[r];
	}, e.prototype.getCartesians = function() {
		return this._coordsList.slice();
	}, e.prototype.convertToPixel = function(e, t, n) {
		var r = this._findConvertTarget(t);
		return r.cartesian ? r.cartesian.dataToPoint(n) : r.axis ? r.axis.toGlobalCoord(r.axis.dataToCoord(n)) : null;
	}, e.prototype.convertFromPixel = function(e, t, n) {
		var r = this._findConvertTarget(t);
		return r.cartesian ? r.cartesian.pointToData(n) : r.axis ? r.axis.coordToData(r.axis.toLocalCoord(n)) : null;
	}, e.prototype._findConvertTarget = function(e) {
		var t = e.seriesModel, n = e.xAxisModel || t && t.getReferringComponents("xAxis", ds).models[0], r = e.yAxisModel || t && t.getReferringComponents("yAxis", ds).models[0], i = e.gridModel, a = this._coordsList, o, s;
		return t ? (o = t.coordinateSystem, P(a, o) < 0 && (o = null)) : n && r ? o = this.getCartesian(n.componentIndex, r.componentIndex) : n ? s = this.getAxis("x", n.componentIndex) : r ? s = this.getAxis("y", r.componentIndex) : i && i.coordinateSystem === this && (o = this._coordsList[0]), {
			cartesian: o,
			axis: s
		};
	}, e.prototype.containPoint = function(e) {
		var t = this._coordsList[0];
		if (t) return t.containPoint(e);
	}, e.prototype._initCartesian = function(e, t, n) {
		var r = this, i = this, a = {
			left: !1,
			right: !1,
			top: !1,
			bottom: !1
		}, o = {
			x: {},
			y: {}
		}, s = {
			x: 0,
			y: 0
		};
		if (t.eachComponent("xAxis", c("x"), this), t.eachComponent("yAxis", c("y"), this), !s.x || !s.y) {
			this._axesMap = {}, this._axesList = [];
			return;
		}
		this._axesMap = o, I(o.x, function(t, n) {
			I(o.y, function(i, a) {
				var o = "x" + n + "y" + a, s = new dk(o);
				s.master = r, s.model = e, r._coordsMap[o] = s, r._coordsList.push(s), s.addAxis(t), s.addAxis(i);
			});
		}), vk(o.x), vk(o.y);
		function c(t) {
			return function(n, r) {
				if (hk(n, e)) {
					var c = n.get("position");
					t === "x" ? c !== "top" && c !== "bottom" && (c = a.bottom ? "top" : "bottom") : c !== "left" && c !== "right" && (c = a.left ? "right" : "left"), a[c] = !0;
					var l = dT(n), u = new rO(t, fT(n, l, !0), [0, 0], l, c);
					u.onBand = DT(u.scale, n), u.inverse = n.get("inverse"), n.axis = u, u.model = n, u.grid = i, u.index = r, i._axesList.push(u), o[t][r] = u, s[t]++;
				}
			};
		}
	}, e.prototype.getTooltipAxes = function(e) {
		var t = [], n = [];
		return I(this.getCartesians(), function(r) {
			var i = e != null && e !== "auto" ? r.getAxis(e) : r.getBaseAxis(), a = r.getOtherAxis(i);
			P(t, i) < 0 && t.push(i), P(n, a) < 0 && n.push(a);
		}), {
			baseAxes: t,
			otherAxes: n
		};
	}, e.create = function(t, n) {
		var r = [];
		return t.eachComponent("grid", function(i, a) {
			var o = new e(i, t, n);
			o.name = "grid_" + a, o.resize(i, n, !0), i.coordinateSystem = o, r.push(o), I(o._axesList, function(t) {
				YT(t, e.dimIdxMap);
			});
		}), t.eachSeries(function(e) {
			var t, n;
			tg({
				targetModel: e,
				coordSysType: KO,
				coordSysProvider: r
			});
			function r() {
				var r = VO(e), i = r.xAxisModel, a = r.yAxisModel;
				return t = i.axis, n = a.axis, i.getCoordSysModel().coordinateSystem.getCartesian(i.componentIndex, a.componentIndex);
			}
			t && n && (RT(t, e, KO), RT(n, e, KO));
		}, this), r;
	}, e.dimensions = lk, e.dimIdxMap = MC(lk), e;
}();
function hk(e, t) {
	return e.getCoordSysModel() === t;
}
function gk(e, t, n, r) {
	n.getAxesOnZeroOf = function() {
		return a ? [a] : [];
	};
	var i = e[t], a, o = n.model, s = o.get(["axisLine", "onZero"]), c = o.get(["axisLine", "onZeroAxisIndex"]);
	if (!s) return;
	if (c != null) _k(s, i[c]) && (a = i[c]);
	else for (var l in i) if (ke(i, l) && _k(s, i[l]) && !r[u(i[l])]) {
		a = i[l];
		break;
	}
	a && (r[u(a)] = !0);
	function u(e) {
		return e.dim + "_" + e.index;
	}
}
function _k(e, t) {
	if (!t) return !1;
	var n = t.scale, r = pT(n, 0, !1), i = t && t.type !== "category" && t.type !== "time" && r !== 3;
	return i && e === "auto" && hT(t) && (i = !1), i;
}
function vk(e) {
	for (var t = R(e), n, r = [], i = t.length - 1; i >= 0; i--) {
		var a = e[+t[i]];
		Dw(a.scale) && CT(a.model, a.type, !0) == null && (a.model.get("alignTicks") && a.model.get("interval") == null ? r.push(a) : n = a);
	}
	n ||= r.pop(), n && I(r, function(e) {
		e.__alignTo = n;
	});
}
function yk(e, t) {
	return nh(e.scale) || nh(t.scale) || t.scale.getTicks().length < 2;
}
function bk(e, t) {
	var n = e.getExtent(), r = n[0] + n[1];
	e.toGlobalCoord = e.dim === "x" ? function(e) {
		return e + t;
	} : function(e) {
		return r - e + t;
	}, e.toLocalCoord = e.dim === "x" ? function(e) {
		return e - t;
	} : function(e) {
		return r - e + t;
	};
}
function xk(e, t) {
	I(e.x, function(e) {
		return Sk(e, t.x, t.width);
	}), I(e.y, function(e) {
		return Sk(e, t.y, t.height);
	});
}
function Sk(e, t, n) {
	var r = [0, n], i = +!!e.inverse;
	e.setExtent(r[i], r[1 - i]), bk(e, t);
}
var Ck;
function wk(e, t, n, r, i, a, o) {
	Ek(r, i, gE.estimate, t, !1, o);
	var s = [
		0,
		0,
		0,
		0
	];
	l(0), l(1), u(r, 0, NaN), u(r, 1, NaN);
	var c = ae(s, function(e) {
		return e > 0;
	}) == null;
	return Wp(r, s, !0, !0, n), xk(i, r), c;
	function l(e) {
		I(i[gp[e]], function(t) {
			if (ST(t.model)) {
				var n = a.ensureRecord(t.model), r = n.labelInfoList;
				if (r) for (var i = 0; i < r.length; i++) {
					var o = r[i], s = t.scale.normalize(ET(t.scale, uO(o.label).labelInfo.tick));
					s = e === 1 ? 1 - s : s, u(o.rect, e, s), u(o.rect, 1 - e, NaN);
				}
				var c = n.nameLayout;
				if (c) {
					var s = xT(n.nameLocation) ? .5 : NaN;
					u(c.rect, e, s), u(c.rect, 1 - e, NaN);
				}
			}
		});
	}
	function u(t, n, r) {
		var i = e[gp[n]] - t[gp[n]], a = t[_p[n]] + t[gp[n]] - (e[_p[n]] + e[gp[n]]);
		i = d(i, 1 - r), a = d(a, r);
		var o = pk[n][0], c = pk[n][1];
		s[o] = J(s[o], i), s[c] = J(s[c], a);
	}
	function d(e, t) {
		return e > 0 && !pe(t) && t > 1e-4 && (e /= t), e;
	}
}
function Tk(e, t, n, r, i) {
	var a = new fO(Ok);
	return I(n, function(n) {
		return I(n, function(n) {
			if (ST(n.model)) {
				var o = !r;
				n.axisBuilder = HO(e, t, n.model, i, a, o);
			}
		});
	}), a;
}
function Ek(e, t, n, r, i, a) {
	var o = n === gE.determine;
	I(t, function(t) {
		return I(t, function(t) {
			ST(t.model) && (UO(t.axisBuilder, e, t.model), t.axisBuilder.build(o ? { axisTickLabelDetermine: !0 } : { axisTickLabelEstimate: !0 }, { noPxChange: i }));
		});
	});
	var s = {
		x: 0,
		y: 0
	};
	c(0), c(1);
	function c(t) {
		s[gp[1 - t]] = e[_p[t]] <= a.refContainer[_p[t]] * .5 ? 0 : 1 - t == 1 ? 2 : 1;
	}
	I(t, function(e, t) {
		return I(e, function(e) {
			ST(e.model) && ((r === "all" || o) && e.axisBuilder.build({ axisName: !0 }, { nameMarginLevel: s[t] }), o && e.axisBuilder.build({ axisLine: !0 }));
		});
	});
}
function Dk(e, t, n) {
	var r, i = e.get("outerBoundsMode", !0);
	i === "same" ? r = t.clone() : (i == null || i === "auto") && (r = sg(e.get("outerBounds", !0) || WO, n.refContainer));
	var a = e.get("outerBoundsContain", !0), o = a == null || a === "auto" || P(["all", "axisLabel"], a) < 0 ? "all" : a, s = [fo(G(e.get("outerBoundsClampWidth", !0), GO[0]), t.width), fo(G(e.get("outerBoundsClampHeight", !0), GO[1]), t.height)];
	return {
		outerBoundsRect: r,
		parsedOuterBoundsContain: o,
		outerBoundsClamp: s
	};
}
var Ok = function(e, t, n, r, i, a) {
	var o = n.axis.dim === "x" ? "y" : "x";
	gO(e, t, n, r, i, a), xT(e.nameLocation) || I(t.recordMap[o], function(e) {
		e && e.labelInfoList && e.dirVec && vO(e.labelInfoList, e.dirVec, r, i);
	});
};
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/modelHelper.js
function kk(e, t) {
	var n = {
		axesInfo: {},
		seriesInvolved: !1,
		coordSysAxesInfo: {},
		coordSysMap: {}
	};
	return Ak(n, e, t), n.seriesInvolved && Mk(n, e), n;
}
function Ak(e, t, n) {
	var r = t.getComponent("tooltip"), i = t.getComponent("axisPointer"), a = i.get("link", !0) || [], o = [];
	I(n.getCoordinateSystems(), function(n) {
		if (!n.axisPointerEnabled) return;
		var s = zk(n.model), c = e.coordSysAxesInfo[s] = {};
		e.coordSysMap[s] = n;
		var l = n.model.getModel("tooltip", r);
		if (I(n.getAxes(), B(p, !1, null)), n.getTooltipAxes && r && l.get("show")) {
			var u = l.get("trigger") === "axis", d = l.get(["axisPointer", "type"]) === "cross", f = n.getTooltipAxes(l.get(["axisPointer", "axis"]));
			(u || d) && I(f.baseAxes, B(p, d ? "cross" : !0, u)), d && I(f.otherAxes, B(p, "cross", !1));
		}
		function p(r, s, u) {
			var d = u.model.getModel("axisPointer", i), f = d.get("show");
			if (!(!f || f === "auto" && !r && !Rk(d))) {
				s ??= d.get("triggerTooltip"), d = r ? jk(u, l, i, t, r, s) : d;
				var p = d.get("snap"), m = d.get("triggerEmphasis"), h = zk(u.model), g = s || p || u.type === "category", _ = e.axesInfo[h] = {
					key: h,
					axis: u,
					coordSys: n,
					axisPointerModel: d,
					triggerTooltip: s,
					triggerEmphasis: m,
					involveSeries: g,
					snap: p,
					useHandle: Rk(d),
					seriesModels: [],
					linkGroup: null
				};
				c[h] = _, e.seriesInvolved = e.seriesInvolved || g;
				var v = Nk(a, u);
				if (v != null) {
					var y = o[v] || (o[v] = { axesInfo: {} });
					y.axesInfo[h] = _, y.mapper = a[v].mapper, _.linkGroup = y;
				}
			}
		}
	});
}
function jk(e, t, n, r, i, a) {
	var o = t.getModel("axisPointer"), s = [
		"type",
		"snap",
		"lineStyle",
		"shadowStyle",
		"label",
		"animation",
		"animationDurationUpdate",
		"animationEasingUpdate",
		"z"
	], c = {};
	I(s, function(e) {
		c[e] = A(o.get(e));
	}), c.snap = e.type !== "category" && !!a, o.get("type") === "cross" && (c.type = "line");
	var l = c.label ||= {};
	if (l.show ??= !1, i === "cross" && (l.show = o.get(["label", "show"]) ?? !0, !a)) {
		var u = c.lineStyle = o.get("crossStyle");
		u && N(l, u.textStyle);
	}
	return e.model.getModel("axisPointer", new Pm(c, n, r));
}
function Mk(e, t) {
	t.eachSeries(function(t) {
		var n = t.coordinateSystem, r = t.get(["tooltip", "trigger"], !0), i = t.get(["tooltip", "show"], !0);
		!n || !n.model || r === "none" || r === !1 || r === "item" || i === !1 || t.get(["axisPointer", "show"], !0) === !1 || I(e.coordSysAxesInfo[zk(n.model)], function(e) {
			var r = e.axis;
			n.getAxis(r.dim) === r && (e.seriesModels.push(t), e.seriesDataCount ??= 0, e.seriesDataCount += t.getData().count());
		});
	});
}
function Nk(e, t) {
	for (var n = t.model, r = t.dim, i = 0; i < e.length; i++) {
		var a = e[i] || {};
		if (Pk(a[r + "AxisId"], n.id) || Pk(a[r + "AxisIndex"], n.componentIndex) || Pk(a[r + "AxisName"], n.name)) return i;
	}
}
function Pk(e, t) {
	return e === "all" || V(e) && P(e, t) >= 0 || e === t;
}
function Fk(e) {
	var t = Ik(e);
	if (t) {
		var n = t.axisPointerModel, r = t.axis.scale, i = n.option, a = n.get("status"), o = n.get("value");
		o != null && (o = r.parse(o));
		var s = Rk(n);
		a ?? (i.status = s ? "show" : "hide");
		var c = r.getExtent();
		(o == null || o > c[1]) && (o = c[1]), o < c[0] && (o = c[0]), i.value = o, s && (i.status = t.axis.scale.isBlank() ? "hide" : "show");
	}
}
function Ik(e) {
	var t = (e.ecModel.getComponent("axisPointer") || {}).coordSysAxesInfo;
	return t && t.axesInfo[zk(e)];
}
function Lk(e) {
	var t = Ik(e);
	return t && t.axisPointerModel;
}
function Rk(e) {
	return !!e.get(["handle", "show"]);
}
function zk(e) {
	return e.type + "||" + e.id;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axis/AxisView.js
var Bk = {}, Vk = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.prototype.render = function(t, n, r, i) {
		this.axisPointerClass && Fk(t), e.prototype.render.apply(this, arguments), this._doUpdateAxisPointerClass(t, r, !0);
	}, t.prototype.updateAxisPointer = function(e, t, n, r) {
		this._doUpdateAxisPointerClass(e, n, !1);
	}, t.prototype.remove = function(e, t) {
		var n = this._axisPointer;
		n && n.remove(t);
	}, t.prototype.dispose = function(t, n) {
		this._disposeAxisPointer(n), e.prototype.dispose.apply(this, arguments);
	}, t.prototype._doUpdateAxisPointerClass = function(e, n, r) {
		var i = t.getAxisPointerClass(this.axisPointerClass);
		if (i) {
			var a = Lk(e);
			a ? (this._axisPointer ||= new i()).render(e, a, n, r) : this._disposeAxisPointer(n);
		}
	}, t.prototype._disposeAxisPointer = function(e) {
		this._axisPointer && this._axisPointer.dispose(e), this._axisPointer = null;
	}, t.registerAxisPointerClass = function(e, t) {
		Bk[e] = t;
	}, t.getAxisPointerClass = function(e) {
		return e && Bk[e];
	}, t.type = "axis", t;
}(Cy), Hk = X();
function Uk(e, t, n, r) {
	var i = n.axis;
	if (!i.scale.isBlank()) {
		var a = n.getModel("splitArea"), o = a.getModel("areaStyle"), s = o.get("color"), c = r.coordinateSystem.getRect(), l = i.getTicksCoords({
			tickModel: a,
			breakTicks: "none",
			pruneByBreak: "preserve_extent_bound"
		});
		if (l.length) {
			var u = s.length, d = Hk(e).splitAreaColors, f = K(), p = 0;
			if (d) for (var m = 0; m < l.length; m++) {
				var h = d.get(l[m].tickValue);
				if (h != null) {
					p = (h + (u - 1) * m) % u;
					break;
				}
			}
			var g = i.toGlobalCoord(l[0].coord), _ = o.getAreaStyle();
			s = V(s) ? s : [s];
			for (var m = 1; m < l.length; m++) {
				var v = i.toGlobalCoord(l[m].coord), y = void 0, b = void 0, x = void 0, S = void 0;
				i.isHorizontal() ? (y = g, b = c.y, x = v - y, S = c.height, g = y + x) : (y = c.x, b = g, x = c.width, S = v - b, g = b + S);
				var C = l[m - 1].tickValue;
				C != null && f.set(C, p), t.add(new Zl({
					anid: C == null ? null : "area_" + C,
					shape: {
						x: y,
						y: b,
						width: x,
						height: S
					},
					style: N({ fill: s[p] }, _),
					autoBatch: !0,
					silent: !0
				})), p = (p + 1) % u;
			}
			Hk(e).splitAreaColors = f;
		}
	}
}
function Wk(e) {
	Hk(e).splitAreaColors = null;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axis/CartesianAxisView.js
var Gk = [
	"splitArea",
	"splitLine",
	"minorSplitLine",
	"breakArea"
], Kk = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n.axisPointerClass = "CartesianAxisPointer", n;
	}
	return t.prototype.render = function(t, n, r, i) {
		this.group.removeAll();
		var a = this._axisGroup;
		this._axisGroup = new Ra(), this.group.add(this._axisGroup), ST(t) && (this._axisGroup.add(t.axis.axisBuilder.group), I(Gk, function(e) {
			t.get([e, "show"]) && qk[e](this, this._axisGroup, t, t.getCoordSysModel(), r);
		}, this), i && i.type === "changeAxisOrder" && i.isInitSort || Ip(a, this._axisGroup, t), e.prototype.render.call(this, t, n, r, i));
	}, t.prototype.remove = function() {
		Wk(this);
	}, t.type = "cartesianAxis", t;
}(Vk), qk = {
	splitLine: function(e, t, n, r, i) {
		var a = n.axis;
		if (!a.scale.isBlank()) {
			var o = n.getModel("splitLine"), s = o.getModel("lineStyle"), c = s.get("color"), l = o.get("showMinLine") !== !1, u = o.get("showMaxLine") !== !1;
			c = V(c) ? c : [c];
			for (var d = r.coordinateSystem.getRect(), f = a.isHorizontal(), p = 0, m = a.getTicksCoords({
				tickModel: o,
				breakTicks: "none",
				pruneByBreak: "preserve_extent_bound"
			}), h = [], g = [], _ = s.getLineStyle(), v = 0; v < m.length; v++) {
				var y = a.toGlobalCoord(m[v].coord);
				if (!(v === 0 && !l || v === m.length - 1 && !u)) {
					var b = m[v].tickValue;
					f ? (h[0] = y, h[1] = d.y, g[0] = y, g[1] = d.y + d.height) : (h[0] = d.x, h[1] = y, g[0] = d.x + d.width, g[1] = y);
					var x = p++ % c.length, S = new If({
						anid: b == null ? null : "line_" + b,
						autoBatch: !0,
						shape: {
							x1: h[0],
							y1: h[1],
							x2: g[0],
							y2: g[1]
						},
						style: N({ stroke: c[x] }, _),
						silent: !0
					});
					Op(S.shape, _.lineWidth), t.add(S);
				}
			}
		}
	},
	minorSplitLine: function(e, t, n, r, i) {
		var a = n.axis, o = n.getModel("minorSplitLine").getModel("lineStyle"), s = r.coordinateSystem.getRect(), c = a.isHorizontal(), l = a.getMinorTicksCoords();
		if (l.length) for (var u = [], d = [], f = o.getLineStyle(), p = 0; p < l.length; p++) for (var m = 0; m < l[p].length; m++) {
			var h = a.toGlobalCoord(l[p][m].coord);
			c ? (u[0] = h, u[1] = s.y, d[0] = h, d[1] = s.y + s.height) : (u[0] = s.x, u[1] = h, d[0] = s.x + s.width, d[1] = h);
			var g = new If({
				anid: "minor_line_" + l[p][m].tickValue,
				autoBatch: !0,
				shape: {
					x1: u[0],
					y1: u[1],
					x2: d[0],
					y2: d[1]
				},
				style: f,
				silent: !0
			});
			Op(g.shape, f.lineWidth), t.add(g);
		}
	},
	splitArea: function(e, t, n, r, i) {
		Uk(e, t, n, r);
	},
	breakArea: function(e, t, n, r, i) {
		var a = aO(), o = n.axis.scale;
		a && o.type !== "ordinal" && a.rectCoordBuildBreakAxis(t, e, n, r.coordinateSystem.getRect(), i);
	}
}, Jk = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.type = "xAxis", t;
}(Kk), Yk = function(e) {
	i(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.type = Jk.type, t;
	}
	return t.type = "yAxis", t;
}(Kk), Xk = function(e) {
	i(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.type = "grid", t;
	}
	return t.prototype.render = function(e, t) {
		this.group.removeAll(), e.get("show") && this.group.add(new Zl({
			shape: e.coordinateSystem.getRect(),
			style: N({ fill: e.get("backgroundColor") }, e.getItemStyle()),
			silent: !0,
			z2: -1
		}));
	}, t.type = "grid", t;
}(Cy), Zk = { offset: 0 };
function Qk(e) {
	e.registerComponentView(Xk), e.registerComponentModel(qO), e.registerCoordinateSystem("cartesian2d", mk), ok(e, "x", tk, Zk), ok(e, "y", tk, Zk), e.registerComponentView(Jk), e.registerComponentView(Yk), e.registerPreprocessor(function(e) {
		e.xAxis && e.yAxis && !e.grid && (e.grid = {});
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/chart/scatter/install.js
function $k(e) {
	pE(Qk), e.registerSeriesModel(JO), e.registerChartView($O), e.registerLayout(QD("scatter"));
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/helper/interactionMutex.js
var eA = X();
function tA(e, t) {
	return !!eA(e)[t];
}
lC({
	type: "takeGlobalCursor",
	event: "globalCursorTaken",
	update: "update"
}, Ae);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/helper/cursorHelper.js
var nA = {
	axisPointer: 1,
	tooltip: 1,
	brush: 1
};
function rA(e, t, n) {
	var r = t.getComponentByElement(e.topTarget);
	if (!r || r === n || nA.hasOwnProperty(r.mainType)) return !1;
	var i = r.coordinateSystem;
	if (!i || i.model === n) return !1;
	var a = em(r), o = em(n);
	return !((a.zlevel - o.zlevel || a.z - o.z) <= 0);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/helper/RoamController.js
var iA = function(e) {
	i(t, e);
	function t(t) {
		var n = e.call(this) || this;
		n._zr = t;
		var r = z(n._mousedownHandler, n), i = z(n._mousemoveHandler, n), a = z(n._mouseupHandler, n), o = z(n._mousewheelHandler, n), s = z(n._pinchHandler, n);
		return n.enable = function(e, n) {
			var c = n.zInfo, l = em(c.component), u = l.z, d = l.zlevel, f = {
				component: c.component,
				z: u,
				zlevel: d,
				z2: G(c.z2, -Infinity)
			}, p = M({}, n.triggerInfo);
			this._opt = N(M({}, n), {
				zoomOnMouseWheel: !0,
				moveOnMouseMove: !0,
				moveOnMouseWheel: !1,
				preventDefaultMouseMove: !0,
				zInfoParsed: f,
				triggerInfo: p,
				cursorGrab: "grab",
				cursorGrabbing: "grabbing"
			}), e ??= !0, (!this._enabled || this._controlType !== e) && (this.disable(), this._enabled = !0, (e === !0 || e === "move" || e === "pan") && (cA(t, "mousedown", r, f), cA(t, "mousemove", i, f), cA(t, "mouseup", a, f)), (e === !0 || e === "scale" || e === "zoom") && (cA(t, "mousewheel", o, f), cA(t, "pinch", s, f)));
		}, n.disable = function() {
			this._enabled && (this._enabled = !1, lA(t, "mousedown", r), lA(t, "mousemove", i), lA(t, "mouseup", a), lA(t, "mousewheel", o), lA(t, "pinch", s));
		}, n;
	}
	return t.prototype.isDragging = function() {
		return this._dragging;
	}, t.prototype.isPinching = function() {
		return this._pinching;
	}, t.prototype._checkPointer = function(e, t, n) {
		var r = this._opt, i = r.zInfoParsed;
		if (rA(e, r.api, i.component)) return !1;
		var a = r.triggerInfo, o = a.roamTrigger, s = !1;
		return o === "global" && (s = !0), s ||= a.isInSelf(e, t, n), s && a.isInClip && !a.isInClip(e, t, n) && (s = !1), s;
	}, t.prototype._decideCursorStyle = function(e, t, n, r) {
		var i = e.target;
		if (!i && this._checkPointer(e, t, n)) return this._opt.cursorGrab;
		if (r) return i && i.cursor || "default";
	}, t.prototype.dispose = function() {
		this.disable();
	}, t.prototype._mousedownHandler = function(e) {
		if (!(wt(e) || aA(e))) {
			for (var t = e.target; t;) {
				if (t.draggable) return;
				t = t.__hostTarget || t.parent;
			}
			var n = e.offsetX, r = e.offsetY;
			this._checkPointer(e, n, r) && (this._x = n, this._y = r, this._dragging = !0);
		}
	}, t.prototype._mousemoveHandler = function(e) {
		var t = this._zr;
		if (!(e.gestureEvent === "pinch" || tA(t, "globalPan") || aA(e))) {
			var n = e.offsetX, r = e.offsetY;
			if (!this._dragging || !pA("moveOnMouseMove", e, this._opt)) {
				var i = this._decideCursorStyle(e, n, r, !1);
				i && t.setCursorStyle(i);
				return;
			}
			t.setCursorStyle(this._opt.cursorGrabbing);
			var a = this._x, o = this._y, s = n - a, c = r - o;
			this._x = n, this._y = r, this._opt.preventDefaultMouseMove && Ct(e.event), e.__ecRoamConsumed = !0, fA(this, "pan", "moveOnMouseMove", e, {
				dx: s,
				dy: c,
				oldX: a,
				oldY: o,
				newX: n,
				newY: r,
				isAvailableBehavior: null
			});
		}
	}, t.prototype._mouseupHandler = function(e) {
		if (!aA(e)) {
			var t = this._zr;
			if (!wt(e)) {
				this._dragging = !1;
				var n = this._decideCursorStyle(e, e.offsetX, e.offsetY, !0);
				n && t.setCursorStyle(n);
			}
		}
	}, t.prototype._mousewheelHandler = function(e) {
		if (!aA(e)) {
			var t = pA("zoomOnMouseWheel", e, this._opt), n = pA("moveOnMouseWheel", e, this._opt), r = e.wheelDelta, i = Math.abs(r), a = e.offsetX, o = e.offsetY;
			if (!(r === 0 || !t && !n)) {
				if (t) {
					var s = i > 3 ? 1.4 : i > 1 ? 1.2 : 1.1, c = r > 0 ? s : 1 / s;
					this._checkTriggerMoveZoom(this, "zoom", "zoomOnMouseWheel", e, {
						scale: c,
						originX: a,
						originY: o,
						isAvailableBehavior: null
					});
				}
				if (n) {
					var l = Math.abs(r), u = (r > 0 ? 1 : -1) * (l > 3 ? .4 : l > 1 ? .15 : .05);
					this._checkTriggerMoveZoom(this, "scrollMove", "moveOnMouseWheel", e, {
						scrollDelta: u,
						originX: a,
						originY: o,
						isAvailableBehavior: null
					});
				}
			}
		}
	}, t.prototype._pinchHandler = function(e) {
		if (!(tA(this._zr, "globalPan") || aA(e))) {
			var t = e.pinchScale > 1 ? 1.1 : 1 / 1.1;
			this._checkTriggerMoveZoom(this, "zoom", null, e, {
				scale: t,
				originX: e.pinchX,
				originY: e.pinchY,
				isAvailableBehavior: null
			});
		}
	}, t.prototype._checkTriggerMoveZoom = function(e, t, n, r, i) {
		e._checkPointer(r, i.originX, i.originY) && (Ct(r.event), r.__ecRoamConsumed = !0, fA(e, t, n, r, i));
	}, t;
}(Qe);
function aA(e) {
	return e.__ecRoamConsumed;
}
var oA = X();
function sA(e) {
	var t = oA(e);
	return t.roam = t.roam || {}, t.uniform = t.uniform || {}, t;
}
function cA(e, t, n, r) {
	for (var i = sA(e).roam, a = i[t] = i[t] || [], o = 0; o < a.length; o++) {
		var s = a[o].zInfoParsed;
		if ((s.zlevel - r.zlevel || s.z - r.z || s.z2 - r.z2) <= 0) break;
	}
	a.splice(o, 0, {
		listener: n,
		zInfoParsed: r
	}), uA(e, t);
}
function lA(e, t, n) {
	for (var r = sA(e).roam[t] || [], i = 0; i < r.length; i++) if (r[i].listener === n) {
		r.splice(i, 1), r.length || dA(e, t);
		return;
	}
}
function uA(e, t) {
	var n = sA(e);
	n.uniform[t] || e.on(t, n.uniform[t] = function(e) {
		var r = n.roam[t];
		if (r) for (var i = 0; i < r.length; i++) r[i].listener(e);
	});
}
function dA(e, t) {
	var n = sA(e).uniform;
	n[t] && (e.off(t, n[t]), n[t] = null);
}
function fA(e, t, n, r, i) {
	i.isAvailableBehavior = z(pA, null, n, r), e.trigger(t, i);
}
function pA(e, t, n) {
	var r = n[e];
	return !e || r && (!U(r) || t.event[r + "Key"]);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/helper/sliderMove.js
function mA(e, t, n, r, i, a) {
	e ||= 0;
	var o = vo(n[1], -n[0]);
	if (i != null && (i = gA(i, [0, o])), a != null && (a = Math.max(a, i ?? 0)), r === "all") {
		var s = Math.abs(vo(t[1], -t[0]));
		s = gA(s, [0, o]), i = a = gA(s, [i, a]), r = 0;
	}
	t[0] = gA(t[0], n), t[1] = gA(t[1], n);
	var c = hA(t, r);
	t[r] += e;
	var l = i || 0, u = n.slice();
	c.sign < 0 ? u[0] = vo(u[0], l) : u[1] = vo(u[1], -l), t[r] = gA(t[r], u);
	var d = hA(t, r);
	return i != null && (d.sign !== c.sign || d.span < i) && (t[1 - r] = vo(t[r], c.sign * i)), d = hA(t, r), a != null && d.span > a && (t[1 - r] = vo(t[r], d.sign * a)), t;
}
function hA(e, t) {
	var n = e[t] - e[1 - t];
	return {
		span: Math.abs(n),
		sign: n > 0 ? -1 : n < 0 ? 1 : t ? -1 : 1
	};
}
function gA(e, t) {
	return Math.min(t[1] == null ? Infinity : t[1], Math.max(t[0] == null ? -Infinity : t[0], e));
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/BaseAxisPointer.js
var _A = X(), vA = A, yA = z, bA = function() {
	function e() {
		this._dragging = !1, this.animationThreshold = 15;
	}
	return e.prototype.render = function(e, t, n, r) {
		var i = t.get("value"), a = t.get("status");
		if (this._axisModel = e, this._axisPointerModel = t, this._api = n, !(!r && this._lastValue === i && this._lastStatus === a)) {
			this._lastValue = i, this._lastStatus = a;
			var o = this._group, s = this._handle;
			if (!a || a === "hide") {
				o && o.hide(), s && s.hide();
				return;
			}
			o && o.show(), s && s.show();
			var c = {};
			this.makeElOption(c, i, e, t, n);
			var l = c.graphicKey;
			l !== this._lastGraphicKey && this.clear(n), this._lastGraphicKey = l;
			var u = this._moveAnimation = this.determineAnimation(e, t);
			if (!o) o = this._group = new Ra(), this.createPointerEl(o, c, e, t), this.createLabelEl(o, c, e, t), n.getZr().add(o);
			else {
				var d = B(xA, t, u);
				this.updatePointerEl(o, c, d), this.updateLabelEl(o, c, d, t);
			}
			TA(o, t, !0), this._renderHandle(i);
		}
	}, e.prototype.remove = function(e) {
		this.clear(e);
	}, e.prototype.dispose = function(e) {
		this.clear(e);
	}, e.prototype.determineAnimation = function(e, t) {
		var n = t.get("animation"), r = e.axis, i = r.type === "category", a = t.get("snap");
		if (!a && !i) return !1;
		if (n === "auto" || n == null) {
			var o = this.animationThreshold;
			if (i && LE(r).w > o) return !0;
			if (a) {
				var s = Ik(e).seriesDataCount, c = r.getExtent();
				return Math.abs(c[0] - c[1]) / s > o;
			}
			return !1;
		}
		return n === !0;
	}, e.prototype.makeElOption = function(e, t, n, r, i) {}, e.prototype.createPointerEl = function(e, t, n, r) {
		var i = t.pointer;
		if (i) {
			var a = _A(e).pointerEl = new mp[i.type](vA(t.pointer));
			e.add(a);
		}
	}, e.prototype.createLabelEl = function(e, t, n, r) {
		if (t.label) {
			var i = _A(e).labelEl = new nu(vA(t.label));
			e.add(i), CA(i, r);
		}
	}, e.prototype.updatePointerEl = function(e, t, n) {
		var r = _A(e).pointerEl;
		r && t.pointer && (r.setStyle(t.pointer.style), n(r, { shape: t.pointer.shape }));
	}, e.prototype.updateLabelEl = function(e, t, n, r) {
		var i = _A(e).labelEl;
		i && (i.setStyle(t.label.style), n(i, {
			x: t.label.x,
			y: t.label.y
		}), CA(i, r));
	}, e.prototype._renderHandle = function(e) {
		if (!(this._dragging || !this.updateHandleTransform)) {
			var t = this._axisPointerModel, n = this._api.getZr(), r = this._handle, i = t.getModel("handle"), a = t.get("status");
			if (!i.get("show") || !a || a === "hide") {
				r && n.remove(r), this._handle = null;
				return;
			}
			var o;
			this._handle || (o = !0, r = this._handle = zp(i.get("icon"), {
				cursor: "move",
				draggable: !0,
				onmousemove: function(e) {
					Ct(e.event);
				},
				onmousedown: yA(this._onHandleDragMove, this, 0, 0),
				drift: yA(this._onHandleDragMove, this),
				ondragend: yA(this._onHandleDragEnd, this)
			}), n.add(r)), TA(r, t, !1), r.setStyle(i.getItemStyle(null, [
				"color",
				"borderColor",
				"borderWidth",
				"opacity",
				"shadowColor",
				"shadowBlur",
				"shadowOffsetX",
				"shadowOffsetY"
			]));
			var s = i.get("size");
			V(s) || (s = [s, s]), r.scaleX = s[0] / 2, r.scaleY = s[1] / 2, Ly(this, "_doDispatchAxisPointer", i.get("throttle") || 0, "fixRate"), this._moveHandleToValue(e, o);
		}
	}, e.prototype._moveHandleToValue = function(e, t) {
		xA(this._axisPointerModel, !t && this._moveAnimation, this._handle, wA(this.getHandleTransform(e, this._axisModel, this._axisPointerModel)));
	}, e.prototype._onHandleDragMove = function(e, t) {
		var n = this._handle;
		if (n) {
			this._dragging = !0;
			var r = this.updateHandleTransform(wA(n), [e, t], this._axisModel, this._axisPointerModel);
			this._payloadInfo = r, n.stopAnimation(), n.attr(wA(r)), _A(n).lastProp = null, this._doDispatchAxisPointer();
		}
	}, e.prototype._doDispatchAxisPointer = function() {
		if (this._handle) {
			var e = this._payloadInfo, t = this._axisModel;
			this._api.dispatchAction({
				type: "updateAxisPointer",
				x: e.cursorPoint[0],
				y: e.cursorPoint[1],
				tooltipOption: e.tooltipOption,
				axesInfo: [{
					axisDim: t.axis.dim,
					axisIndex: t.componentIndex
				}]
			});
		}
	}, e.prototype._onHandleDragEnd = function() {
		if (this._dragging = !1, this._handle) {
			var e = this._axisPointerModel.get("value");
			this._moveHandleToValue(e), this._api.dispatchAction({ type: "hideTip" });
		}
	}, e.prototype.clear = function(e) {
		this._lastValue = null, this._lastStatus = null;
		var t = e.getZr(), n = this._group, r = this._handle;
		t && n && (this._lastGraphicKey = null, n && t.remove(n), r && t.remove(r), this._group = null, this._handle = null, this._payloadInfo = null), Ry(this, "_doDispatchAxisPointer");
	}, e.prototype.doClear = function() {}, e.prototype.buildLabel = function(e, t, n) {
		return n ||= 0, {
			x: e[n],
			y: e[1 - n],
			width: t[n],
			height: t[1 - n]
		};
	}, e;
}();
function xA(e, t, n, r) {
	SA(_A(n).lastProp, r) || (_A(n).lastProp = r, t ? sp(n, r, e) : (n.stopAnimation(), n.attr(r)));
}
function SA(e, t) {
	if (W(e) && W(t)) {
		var n = !0;
		return I(t, function(t, r) {
			n &&= SA(e[r], t);
		}), !!n;
	} else return e === t;
}
function CA(e, t) {
	e[t.get(["label", "show"]) ? "show" : "hide"]();
}
function wA(e) {
	return {
		x: e.x || 0,
		y: e.y || 0,
		rotation: e.rotation || 0
	};
}
function TA(e, t, n) {
	var r = t.get("z"), i = t.get("zlevel");
	e && e.traverse(function(e) {
		e.type !== "group" && (r != null && (e.z = r), i != null && (e.zlevel = i), e.silent = n);
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/viewHelper.js
function EA(e) {
	var t = e.get("type"), n = e.getModel(t + "Style"), r;
	return t === "line" ? (r = n.getLineStyle(), r.fill = null) : t === "shadow" && (r = n.getAreaStyle(), r.stroke = null), r;
}
function DA(e, t, n, r, i) {
	var a = kA(n.get("value"), t.axis, t.ecModel, n.get("seriesDataIndices"), {
		precision: n.get(["label", "precision"]),
		formatter: n.get(["label", "formatter"])
	}), o = n.getModel("label"), s = Vh(o.get("padding") || 0), c = o.getFont(), l = ha(a, c), u = i.position, d = l.width + s[1] + s[3], f = l.height + s[0] + s[2], p = i.align;
	p === "right" && (u[0] -= d), p === "center" && (u[0] -= d / 2);
	var m = i.verticalAlign;
	m === "bottom" && (u[1] -= f), m === "middle" && (u[1] -= f / 2), OA(u, d, f, r);
	var h = o.get("backgroundColor");
	(!h || h === "auto") && (h = t.get([
		"axisLine",
		"lineStyle",
		"color"
	])), e.label = {
		x: u[0],
		y: u[1],
		style: pm(o, {
			text: a,
			font: c,
			fill: o.getTextColor(),
			padding: s,
			backgroundColor: h
		}),
		z2: 10
	};
}
function OA(e, t, n, r) {
	var i = r.getWidth(), a = r.getHeight();
	e[0] = Math.min(e[0] + t, i) - t, e[1] = Math.min(e[1] + n, a) - n, e[0] = Math.max(e[0], 0), e[1] = Math.max(e[1], 0);
}
function kA(e, t, n, r, i) {
	e = t.scale.parse(e);
	var a = t.scale.getLabel({ value: e }, { precision: i.precision }), o = i.formatter;
	if (o) {
		var s = {
			value: _T(t, { value: e }),
			axisDimension: t.dim,
			axisIndex: t.index,
			seriesData: []
		};
		I(r, function(e) {
			var t = n.getSeriesByIndex(e.seriesIndex), r = e.dataIndexInside, i = t && t.getDataParams(r);
			i && s.seriesData.push(i);
		}), U(o) ? a = o.replace("{value}", a) : H(o) && (a = o(s));
	}
	return a;
}
function AA(e, t, n) {
	var r = kt();
	return Pt(r, r, n.rotation), Nt(r, r, n.position), Mp([e.dataToCoord(t), (n.labelOffset || 0) + (n.labelDirection || 1) * (n.labelMargin || 0)], r);
}
function jA(e, t, n, r, i, a) {
	var o = yO.innerTextLayout(n.rotation, 0, n.labelDirection);
	n.labelMargin = i.get(["label", "margin"]), DA(t, r, i, a, {
		position: AA(r.axis, e, n),
		align: o.textAlign,
		verticalAlign: o.textVerticalAlign
	});
}
function MA(e, t, n) {
	return n ||= 0, {
		x1: e[n],
		y1: e[1 - n],
		x2: t[n],
		y2: t[1 - n]
	};
}
function NA(e, t, n) {
	return n ||= 0, {
		x: e[n],
		y: e[1 - n],
		width: t[n],
		height: t[1 - n]
	};
}
function PA(e, t, n) {
	return LE(e, {
		fromStat: { sers: L(t, function(e) {
			return n.getSeriesByIndex(e.seriesIndex);
		}) },
		min: 1
	}).w;
}
function FA(e, t, n) {
	return [J(Qa(t[0], t[1]), e - n / 2), Qa(e + n / 2, J(t[0], t[1]))];
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/CartesianAxisPointer.js
var IA = function(e) {
	i(t, e);
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return t.prototype.makeElOption = function(e, t, n, r, i) {
		var a = n.axis, o = a.grid, s = r.get("type"), c = a.getGlobalExtent(), l = LA(o, a).getOtherAxis(a).getGlobalExtent(), u = a.toGlobalCoord(a.dataToCoord(t, !0));
		if (s && s !== "none") {
			var d = EA(r), f = RA[s](a, u, c, l, r.get("seriesDataIndices"), r.ecModel);
			f.style = d, e.graphicKey = f.type, e.pointer = f;
		}
		jA(t, e, BO(o.getRect(), n), n, r, i);
	}, t.prototype.getHandleTransform = function(e, t, n) {
		var r = BO(t.axis.grid.getRect(), t, { labelInside: !1 });
		r.labelMargin = n.get(["handle", "margin"]);
		var i = AA(t.axis, e, r);
		return {
			x: i[0],
			y: i[1],
			rotation: r.rotation + (r.labelDirection < 0 ? Math.PI : 0)
		};
	}, t.prototype.updateHandleTransform = function(e, t, n, r) {
		var i = n.axis, a = i.grid, o = i.getGlobalExtent(!0), s = LA(a, i).getOtherAxis(i).getGlobalExtent(), c = i.dim === "x" ? 0 : 1, l = [e.x, e.y];
		l[c] += t[c], l[c] = Qa(o[1], l[c]), l[c] = J(o[0], l[c]);
		var u = (s[1] + s[0]) / 2, d = [u, u];
		return d[c] = l[c], {
			x: l[0],
			y: l[1],
			rotation: e.rotation,
			cursorPoint: d,
			tooltipOption: [{ verticalAlign: "middle" }, { align: "center" }][c]
		};
	}, t;
}(bA);
function LA(e, t) {
	var n = {};
	return n[t.dim + "AxisIndex"] = t.index, e.getCartesian(n);
}
var RA = {
	line: function(e, t, n, r) {
		return {
			type: "Line",
			subPixelOptimize: !0,
			shape: MA([t, r[0]], [t, r[1]], zA(e))
		};
	},
	shadow: function(e, t, n, r, i, a) {
		var o = PA(e, i, a), s = r[1] - r[0], c = FA(t, n, o), l = c[0], u = c[1];
		return {
			type: "Rect",
			shape: NA([l, r[0]], [u - l, s], zA(e))
		};
	}
};
function zA(e) {
	return e.dim === "x" ? 0 : 1;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/AxisPointerModel.js
var BA = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.type = "axisPointer", t.defaultOption = {
		show: "auto",
		z: 50,
		type: "line",
		snap: !1,
		triggerTooltip: !0,
		triggerEmphasis: !0,
		value: null,
		status: null,
		link: [],
		animation: null,
		animationDurationUpdate: 200,
		lineStyle: {
			color: Q.color.border,
			width: 1,
			type: "dashed"
		},
		shadowStyle: { color: Q.color.shadowTint },
		label: {
			show: !0,
			formatter: null,
			precision: "auto",
			margin: 3,
			color: Q.color.neutral00,
			padding: [
				5,
				7,
				5,
				7
			],
			backgroundColor: Q.color.accent60,
			borderColor: null,
			borderWidth: 0,
			borderRadius: 3
		},
		handle: {
			show: !1,
			icon: "M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7v-1.2h6.6z M13.3,22H6.7v-1.2h6.6z M13.3,19.6H6.7v-1.2h6.6z",
			size: 45,
			margin: 50,
			color: Q.color.accent40,
			throttle: 40
		}
	}, t;
}(hg), VA = X(), HA = I;
function UA(e, t, n) {
	if (!o.node) {
		var r = t.getZr();
		VA(r).records || (VA(r).records = {}), WA(r, t);
		var i = VA(r).records[e] || (VA(r).records[e] = {});
		i.handler = n;
	}
}
function WA(e, t) {
	if (VA(e).initialized) return;
	VA(e).initialized = !0, n("click", B(qA, "click")), n("mousemove", B(qA, "mousemove")), n("mousewheel", B(qA, "mousewheel")), n("globalout", KA);
	function n(n, r) {
		e.on(n, function(n) {
			var i = JA(t);
			HA(VA(e).records, function(e) {
				e && r(e, n, i.dispatchAction);
			}), GA(i.pendings, t);
		});
	}
}
function GA(e, t) {
	var n = e.showTip.length, r = e.hideTip.length, i;
	n ? i = e.showTip[n - 1] : r && (i = e.hideTip[r - 1]), i && (i.dispatchAction = null, t.dispatchAction(i));
}
function KA(e, t, n) {
	e.handler("leave", null, n);
}
function qA(e, t, n, r) {
	t.handler(e, n, r);
}
function JA(e) {
	var t = {
		showTip: [],
		hideTip: []
	}, n = function(r) {
		var i = t[r.type];
		i ? i.push(r) : (r.dispatchAction = n, e.dispatchAction(r));
	};
	return {
		dispatchAction: n,
		pendings: t
	};
}
function YA(e, t) {
	if (!o.node) {
		var n = t.getZr();
		(VA(n).records || {})[e] && (VA(n).records[e] = null);
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/AxisPointerView.js
var XA = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.prototype.render = function(e, t, n) {
		var r = t.getComponent("tooltip"), i = e.get("triggerOn") || r && r.get("triggerOn") || "mousemove|click|mousewheel";
		UA("axisPointer", n, function(e, t, n) {
			i !== "none" && (e === "leave" || i.indexOf(e) >= 0) && n({
				type: "updateAxisPointer",
				currTrigger: e,
				x: t && t.offsetX,
				y: t && t.offsetY
			});
		});
	}, t.prototype.remove = function(e, t) {
		YA("axisPointer", t);
	}, t.prototype.dispose = function(e, t) {
		YA("axisPointer", t);
	}, t.type = "axisPointer", t;
}(Cy);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/findPointFromSeries.js
function ZA(e, t) {
	var n = [], r = e.seriesIndex, i;
	if (r == null || !(i = t.getSeriesByIndex(r))) return { point: [] };
	var a = i.getData(), o = ss(a, e);
	if (o == null || o < 0 || V(o)) return { point: [] };
	var s = a.getItemGraphicEl(o), c = i.coordinateSystem;
	if (i.getTooltipPosition) n = i.getTooltipPosition(o) || [];
	else if (c && c.dataToPoint) if (e.isStacked) {
		var l = c.getBaseAxis(), u = c.getOtherAxis(l).dim, d = l.dim, f = +(u === "x" || u === "radius"), p = a.mapDimension(d), m = [];
		m[f] = a.get(p, o), m[1 - f] = a.get(a.getCalculationInfo("stackResultDimension"), o), n = c.dataToPoint(m) || [];
	} else n = c.dataToPoint(a.getValues(L(c.dimensions, function(e) {
		return a.mapDimension(e);
	}), o)) || [];
	else if (s) {
		var h = s.getBoundingRect().clone();
		h.applyTransform(s.transform), n = [h.x + h.width / 2, h.y + h.height / 2];
	}
	return {
		point: n,
		el: s
	};
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/axisTrigger.js
var QA = X();
function $A(e, t, n) {
	var r = e.currTrigger, i = [e.x, e.y], a = e, o = e.dispatchAction || z(n.dispatchAction, n), s = t.getComponent("axisPointer").coordSysAxesInfo;
	if (s) {
		lj(i) && (i = ZA({
			seriesIndex: a.seriesIndex,
			dataIndex: a.dataIndex
		}, t).point);
		var c = lj(i), l = a.axesInfo, u = s.axesInfo, d = r === "leave" || lj(i), f = {}, p = {}, m = {
			list: [],
			map: {}
		}, h = {
			showPointer: B(nj, p),
			showTooltip: B(rj, m)
		};
		I(s.coordSysMap, function(e, t) {
			var n = c || e.containPoint(i);
			I(s.coordSysAxesInfo[t], function(e, t) {
				var r = e.axis, a = sj(l, e);
				if (!d && n && (!l || a)) {
					var o = a && a.value;
					o == null && !c && (o = r.pointToData(i)), o != null && ej(e, o, h, !1, f);
				}
			});
		});
		var g = {};
		return I(u, function(e, t) {
			var n = e.linkGroup;
			n && !p[t] && I(n.axesInfo, function(t, r) {
				var i = p[r];
				if (t !== e && i) {
					var a = i.value;
					n.mapper && (a = e.axis.scale.parse(n.mapper(a, cj(t), cj(e)))), g[e.key] = a;
				}
			});
		}), I(g, function(e, t) {
			ej(u[t], e, h, !0, f);
		}), ij(p, u, f), aj(m, i, e, o), oj(u, o, n), f;
	}
}
function ej(e, t, n, r, i) {
	var a = e.axis;
	if (!(a.scale.isBlank() || !a.containData(t))) {
		if (!e.involveSeries) {
			n.showPointer(e, t);
			return;
		}
		var o = tj(t, e), s = o.payloadBatch, c = o.snapToValue;
		s[0] && i.seriesIndex == null && M(i, s[0]), !r && e.snap && a.containData(c) && c != null && (t = c), n.showPointer(e, t, s), n.showTooltip(e, o, c);
	}
}
function tj(e, t) {
	var n = t.axis, r = n.dim, i = e, a = [], o = Number.MAX_VALUE, s = -1;
	return I(t.seriesModels, function(t, c) {
		var l = t.getData().mapDimensionsAll(r), u, d;
		if (t.getAxisTooltipData) {
			var f = t.getAxisTooltipData(l, e, n);
			d = f.dataIndices, u = f.nestestValue;
		} else {
			if (d = t.indicesOfNearest(r, l[0], e, n.type === "category" ? .5 : null), !d.length) return;
			u = t.getData().get(l[0], d[0]);
		}
		if (Mo(u)) {
			var p = e - u, m = Math.abs(p);
			m <= o && ((m < o || p >= 0 && s < 0) && (o = m, s = p, i = u, a.length = 0), I(d, function(e) {
				a.push({
					seriesIndex: t.seriesIndex,
					dataIndexInside: e,
					dataIndex: t.getData().getRawIndex(e)
				});
			}));
		}
	}), {
		payloadBatch: a,
		snapToValue: i
	};
}
function nj(e, t, n, r) {
	e[t.key] = {
		value: n,
		payloadBatch: r
	};
}
function rj(e, t, n, r) {
	var i = n.payloadBatch, a = t.axis, o = a.model, s = t.axisPointerModel;
	if (!(!t.triggerTooltip || !i.length)) {
		var c = t.coordSys.model, l = zk(c), u = e.map[l];
		u || (u = e.map[l] = {
			coordSysId: c.id,
			coordSysIndex: c.componentIndex,
			coordSysType: c.type,
			coordSysMainType: c.mainType,
			dataByAxis: []
		}, e.list.push(u)), u.dataByAxis.push({
			axisDim: a.dim,
			axisIndex: o.componentIndex,
			axisType: o.type,
			axisId: o.id,
			value: r,
			valueLabelOpt: {
				precision: s.get(["label", "precision"]),
				formatter: s.get(["label", "formatter"])
			},
			seriesDataIndices: i.slice()
		});
	}
}
function ij(e, t, n) {
	var r = n.axesInfo = [];
	I(t, function(t, n) {
		var i = t.axisPointerModel.option, a = e[n];
		a ? (!t.useHandle && (i.status = "show"), i.value = a.value, i.seriesDataIndices = (a.payloadBatch || []).slice()) : !t.useHandle && (i.status = "hide"), i.status === "show" && r.push({
			axisDim: t.axis.dim,
			axisIndex: t.axis.model.componentIndex,
			value: i.value
		});
	});
}
function aj(e, t, n, r) {
	if (lj(t) || !e.list.length) {
		r({ type: "hideTip" });
		return;
	}
	var i = ((e.list[0].dataByAxis[0] || {}).seriesDataIndices || [])[0] || {};
	r({
		type: "showTip",
		escapeConnect: !0,
		x: t[0],
		y: t[1],
		tooltipOption: n.tooltipOption,
		position: n.position,
		dataIndexInside: i.dataIndexInside,
		dataIndex: i.dataIndex,
		seriesIndex: i.seriesIndex,
		dataByCoordSys: e.list
	});
}
function oj(e, t, n) {
	var r = n.getZr(), i = "axisPointerLastHighlights", a = QA(r)[i] || {}, o = QA(r)[i] = {};
	I(e, function(e, t) {
		var n = e.axisPointerModel.option;
		n.status === "show" && e.triggerEmphasis && I(n.seriesDataIndices, function(e) {
			o[e.seriesIndex + "|" + e.dataIndex] = e;
		});
	});
	var s = [], c = [];
	function l(e) {
		return {
			seriesIndex: e.seriesIndex,
			dataIndex: e.dataIndex
		};
	}
	I(a, function(e, t) {
		!o[t] && c.push(l(e));
	}), I(o, function(e, t) {
		!a[t] && s.push(l(e));
	}), c.length && n.dispatchAction({
		type: "downplay",
		escapeConnect: !0,
		notBlur: !0,
		batch: c
	}), s.length && n.dispatchAction({
		type: "highlight",
		escapeConnect: !0,
		notBlur: !0,
		batch: s
	});
}
function sj(e, t) {
	for (var n = 0; n < (e || []).length; n++) {
		var r = e[n];
		if (t.axis.dim === r.axisDim && t.axis.model.componentIndex === r.axisIndex) return r;
	}
}
function cj(e) {
	var t = e.axis.model, n = {}, r = n.axisDim = e.axis.dim;
	return n.axisIndex = n[r + "AxisIndex"] = t.componentIndex, n.axisName = n[r + "AxisName"] = t.name, n.axisId = n[r + "AxisId"] = t.id, n;
}
function lj(e) {
	return !e || e[0] == null || isNaN(e[0]) || e[1] == null || isNaN(e[1]);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/axisPointer/install.js
function uj(e) {
	Vk.registerAxisPointerClass("CartesianAxisPointer", IA), e.registerComponentModel(BA), e.registerComponentView(XA), e.registerPreprocessor(function(e) {
		if (e) {
			(!e.axisPointer || e.axisPointer.length === 0) && (e.axisPointer = {});
			var t = e.axisPointer.link;
			t && !V(t) && (e.axisPointer.link = [t]);
		}
	}), e.registerProcessor(e.PRIORITY.PROCESSOR.STATISTIC, { overallReset: function(e, t) {
		e.getComponent("axisPointer").coordSysAxesInfo = kk(e, t);
	} }), e.registerAction({
		type: "updateAxisPointer",
		event: "updateAxisPointer",
		update: ":updateAxisPointer"
	}, $A);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/grid/install.js
function dj(e) {
	pE(Qk), pE(uj);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/helper.js
var fj = [
	"x",
	"y",
	"radius",
	"angle",
	"single"
], pj = X(), mj = [
	"cartesian2d",
	"polar",
	"singleAxis"
];
function hj(e) {
	return P(mj, e.get("coordinateSystem")) >= 0;
}
function gj(e) {
	return e + "Axis";
}
function _j(e, t) {
	var n = K(), r = [], i = K();
	e.eachComponent({
		mainType: "dataZoom",
		query: t
	}, function(e) {
		i.get(e.uid) || s(e);
	});
	var a;
	do
		a = !1, e.eachComponent("dataZoom", o);
	while (a);
	function o(e) {
		!i.get(e.uid) && c(e) && (s(e), a = !0);
	}
	function s(e) {
		i.set(e.uid, !0), r.push(e), l(e);
	}
	function c(e) {
		var t = !1;
		return e.eachTargetAxis(function(e, r) {
			var i = n.get(e);
			i && i[r] && (t = !0);
		}), t;
	}
	function l(e) {
		e.eachTargetAxis(function(e, t) {
			(n.get(e) || n.set(e, []))[t] = !0;
		});
	}
	return r;
}
function vj(e) {
	var t = e.ecModel, n = {
		infoList: [],
		infoMap: K()
	};
	return e.eachTargetAxis(function(e, r) {
		var i = t.getComponent(gj(e), r);
		if (i) {
			var a = i.getCoordSysModel();
			if (a) {
				var o = a.uid, s = n.infoMap.get(o);
				s || (s = {
					model: a,
					axisModels: []
				}, n.infoList.push(s), n.infoMap.set(o, s)), s.axisModels.push(i);
			}
		}
	}), n;
}
function yj(e) {
	var t = pj(Pb(e));
	return t.axisProxyMap ||= K();
}
function bj(e) {
	if (e) return yj(e.ecModel).get(e.uid);
}
function xj(e, t) {
	yj(e.ecModel).set(e.uid, t);
}
function Sj(e, t) {
	var n = t.getAxisModel().axis.__alignTo;
	return n && e.getAxisProxy(n.dim, n.model.componentIndex) ? bj(n.model) : null;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/DataZoomModel.js
var Cj = function() {
	function e() {
		this.indexList = [], this.indexMap = [];
	}
	return e.prototype.add = function(e) {
		this.indexMap[e] || (this.indexList.push(e), this.indexMap[e] = !0);
	}, e;
}(), wj = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n._autoThrottle = !0, n._noTarget = !0, n._rangePropMode = ["percent", "percent"], n;
	}
	return t.prototype.init = function(e, t, n) {
		var r = Tj(e);
		this.settledOption = r, this.mergeDefaultAndTheme(e, n), this._doInit(r);
	}, t.prototype.mergeOption = function(e) {
		var t = Tj(e);
		j(this.option, e, !0), j(this.settledOption, t, !0), this._doInit(t);
	}, t.prototype._doInit = function(e) {
		var t = this.option;
		this._setDefaultThrottle(e), this._updateRangeUse(e);
		var n = this.settledOption;
		I([["start", "startValue"], ["end", "endValue"]], function(e, r) {
			this._rangePropMode[r] === "value" && (t[e[0]] = n[e[0]] = null);
		}, this), this._resetTarget();
	}, t.prototype._resetTarget = function() {
		var e = this.get("orient", !0), t = this._targetAxisInfoMap = K();
		this._fillSpecifiedTargetAxis(t) ? this._orient = e || this._makeAutoOrientByTargetAxis() : (this._orient = e || "horizontal", this._fillAutoTargetAxisByOrient(t, this._orient)), this._noTarget = !0, t.each(function(e) {
			e.indexList.length && (this._noTarget = !1);
		}, this);
	}, t.prototype._fillSpecifiedTargetAxis = function(e) {
		var t = !1;
		return I(fj, function(n) {
			var r = this.getReferringComponents(gj(n), fs);
			if (r.specified) {
				t = !0;
				var i = new Cj();
				I(r.models, function(e) {
					i.add(e.componentIndex);
				}), e.set(n, i);
			}
		}, this), t;
	}, t.prototype._fillAutoTargetAxisByOrient = function(e, t) {
		var n = this.ecModel, r = !0;
		if (r) {
			var i = t === "vertical" ? "y" : "x", a = n.findComponents({ mainType: i + "Axis" });
			o(a, i);
		}
		if (r) {
			var a = n.findComponents({
				mainType: "singleAxis",
				filter: function(e) {
					return e.get("orient", !0) === t;
				}
			});
			o(a, "single");
		}
		function o(t, n) {
			var i = t[0];
			if (i) {
				var a = new Cj();
				if (a.add(i.componentIndex), e.set(n, a), r = !1, n === "x" || n === "y") {
					var o = i.getReferringComponents("grid", ds).models[0];
					o && I(t, function(e) {
						i.componentIndex !== e.componentIndex && o === e.getReferringComponents("grid", ds).models[0] && a.add(e.componentIndex);
					});
				}
			}
		}
		r && I(fj, function(t) {
			if (r) {
				var i = n.findComponents({
					mainType: gj(t),
					filter: function(e) {
						return e.get("type", !0) === "category";
					}
				});
				if (i[0]) {
					var a = new Cj();
					a.add(i[0].componentIndex), e.set(t, a), r = !1;
				}
			}
		}, this);
	}, t.prototype._makeAutoOrientByTargetAxis = function() {
		var e;
		return this.eachTargetAxis(function(t) {
			!e && (e = t);
		}, this), e === "y" ? "vertical" : "horizontal";
	}, t.prototype._setDefaultThrottle = function(e) {
		if (e.hasOwnProperty("throttle") && (this._autoThrottle = !1), this._autoThrottle) {
			var t = this.ecModel.option;
			this.option.throttle = t.animation && t.animationDurationUpdate > 0 ? 100 : 20;
		}
	}, t.prototype._updateRangeUse = function(e) {
		var t = this._rangePropMode, n = this.get("rangeMode");
		I([["start", "startValue"], ["end", "endValue"]], function(r, i) {
			var a = e[r[0]] != null, o = e[r[1]] != null;
			a && !o ? t[i] = "percent" : !a && o ? t[i] = "value" : n ? t[i] = n[i] : a && (t[i] = "percent");
		});
	}, t.prototype.noTarget = function() {
		return this._noTarget;
	}, t.prototype.getFirstTargetAxisModel = function() {
		var e;
		return this.eachTargetAxis(function(t, n) {
			e ??= this.ecModel.getComponent(gj(t), n);
		}, this), e;
	}, t.prototype.eachTargetAxis = function(e, t) {
		this._targetAxisInfoMap.each(function(n, r) {
			I(n.indexList, function(n) {
				e.call(t, r, n);
			});
		});
	}, t.prototype.getAxisProxy = function(e, t) {
		return bj(this.getAxisModel(e, t));
	}, t.prototype.getAxisModel = function(e, t) {
		var n = this._targetAxisInfoMap.get(e);
		if (n && n.indexMap[t]) return this.ecModel.getComponent(gj(e), t);
	}, t.prototype.setRawRange = function(e) {
		var t = this.option, n = this.settledOption;
		I([["start", "startValue"], ["end", "endValue"]], function(r) {
			(e[r[0]] != null || e[r[1]] != null) && (t[r[0]] = n[r[0]] = e[r[0]], t[r[1]] = n[r[1]] = e[r[1]]);
		}, this), this._updateRangeUse(e);
	}, t.prototype.setCalculatedRange = function(e) {
		var t = this.option;
		I([
			"start",
			"startValue",
			"end",
			"endValue"
		], function(n) {
			t[n] = e[n];
		});
	}, t.prototype.getPercentRange = function() {
		var e = this.findRepresentativeAxisProxy();
		if (e) return e.getWindow().percent;
	}, t.prototype.getValueRange = function(e, t) {
		if (e == null && t == null) {
			var n = this.findRepresentativeAxisProxy();
			if (n) return n.getWindow().value;
		} else return this.getAxisProxy(e, t).getWindow().value;
	}, t.prototype.findRepresentativeAxisProxy = function(e) {
		if (e) return bj(e);
		for (var t, n = this._targetAxisInfoMap.keys(), r = 0; r < n.length; r++) for (var i = n[r], a = this._targetAxisInfoMap.get(i), o = 0; o < a.indexList.length; o++) {
			var s = this.getAxisProxy(i, a.indexList[o]);
			if (s.hostedBy(this)) return s;
			t ||= s;
		}
		return t;
	}, t.prototype.getRangePropMode = function() {
		return this._rangePropMode.slice();
	}, t.prototype.getOrient = function() {
		return this._orient;
	}, t.type = "dataZoom", t.dependencies = [
		"xAxis",
		"yAxis",
		"radiusAxis",
		"angleAxis",
		"singleAxis",
		"series",
		"toolbox"
	], t.defaultOption = {
		z: 4,
		filterMode: "filter",
		start: 0,
		end: 100
	}, t;
}(hg);
function Tj(e) {
	var t = {};
	return I([
		"start",
		"end",
		"startValue",
		"endValue",
		"throttle"
	], function(n) {
		e.hasOwnProperty(n) && (t[n] = e[n]);
	}), t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/DataZoomView.js
var Ej = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.prototype.render = function(e, t, n, r) {
		this.dataZoomModel = e, this.ecModel = t, this.api = n;
	}, t.type = "dataZoom", t;
}(Cy), Dj = function() {
	function e(e, t, n, r) {
		this._dimName = e, this._axisIndex = t, this.ecModel = r, this._dataZoomModel = n;
	}
	return e.prototype.hostedBy = function(e) {
		return this._dataZoomModel === e;
	}, e.prototype.getWindow = function() {
		return A(this._window);
	}, e.prototype.getTargetSeriesModels = function() {
		var e = [];
		return this.ecModel.eachSeries(function(t) {
			if (hj(t)) {
				var n = gj(this._dimName), r = t.getReferringComponents(n, ds).models[0];
				r && this._axisIndex === r.componentIndex && e.push(t);
			}
		}, this), e;
	}, e.prototype.getAxisModel = function() {
		return this.ecModel.getComponent(this._dimName + "Axis", this._axisIndex);
	}, e.prototype.getMinMaxSpan = function() {
		return A(this._minMaxSpan);
	}, e.prototype.calculateDataWindow = function(e) {
		var t = this._extent, n = this.getAxisModel().axis, r = n.scale, i = this._dataZoomModel.getRangePropMode(), a = [0, 100], o = [], s = [], c, l = [!1, !1];
		I(["start", "end"], function(n, u) {
			var d = e[n], f = e[n + "Value"];
			i[u] === "percent" ? (d ??= a[u], f = co(d, a, t), l[u] = !0) : (c = !0, f == null ? f = t[u] : (f = r.parse(f), r.sanitize && (f = r.sanitize(f, t))), d = co(f, t, a)), s[u] = f == null || isNaN(f) ? t[u] : f, o[u] = d == null || isNaN(d) ? a[u] : d;
		}), mo(s), mo(o);
		var u = this._minMaxSpan;
		c ? d(s, o, t, a, !1) : d(o, s, a, t, !0);
		function d(e, t, n, r, i) {
			var a = i ? "Span" : "ValueSpan";
			mA(0, e, n, "all", u["min" + a], u["max" + a]);
			for (var o = 0; o < 2; o++) t[o] = co(e[o], n, r, !0), i && (t[o] = t[o], l[o] = !0);
			Ds(t);
		}
		var f = jw(r) || kw(r), p = n.getExtent(), m = $a(p[1] - p[0]), h = f ? 0 : _o(s, m, .5);
		I([[0, no], [1, to]], function(e) {
			var n = e[0], r = e[1];
			!l[n] || !isFinite(h) || (s[n] = Y(s[n], h), s[n] = Qa(t[1], J(t[0], s[n])), o[n] === a[n] && (s[n] = t[n], f && (s[n] = r(s[n]))));
		}), Ds(s);
		var g = [co(s[0], t, a, !0), co(s[1], t, a, !0)];
		return Ds(g), {
			value: s,
			percent: o,
			percentInverted: g,
			valuePrecision: h
		};
	}, e.prototype.reset = function(e, t) {
		if (this.hostedBy(e)) {
			var n = this.getAxisModel().axis;
			XT(n, 2);
			var r = n.scale.rawExtentInfo;
			this._extent = r.makeNoZoom(), this._updateMinMaxSpan();
			var i = e.settledOption;
			t && (i = N({
				start: t[0],
				end: t[1]
			}, i));
			var a = this._window = this.calculateDataWindow(i), o = a.percent, s = a.value;
			o[0] !== 0 && r.setZoomMM(0, s[0]), o[1] !== 100 && r.setZoomMM(1, s[1]);
		}
	}, e.prototype.filterData = function(e, t) {
		if (!this.hostedBy(e)) return;
		var n = this._dimName, r = this.getTargetSeriesModels(), i = e.get("filterMode"), a = this._window.value;
		if (i === "none") return;
		I(r, function(e) {
			var t = e.getData(), r = t.mapDimensionsAll(n);
			if (r.length) {
				if (i === "weakFilter") {
					var s = t.getStore(), c = L(r, function(e) {
						return t.getDimensionIndex(e);
					}, t);
					t.filterSelf(function(e) {
						for (var t, n, i, o = 0; o < r.length; o++) {
							var l = s.get(c[o], e), u = !isNaN(l), d = l < a[0], f = l > a[1];
							if (u && !d && !f) return !0;
							u && (i = !0), d && (t = !0), f && (n = !0);
						}
						return i && t && n;
					});
				} else I(r, function(n) {
					if (i === "empty") e.setData(t = t.map(n, function(e) {
						return o(e) ? e : NaN;
					}));
					else {
						var r = {};
						r[n] = a, t.selectRange(r);
					}
				});
				I(r, function(e) {
					t.setApproximateExtent(a, e);
				});
			}
		});
		function o(e) {
			return e >= a[0] && e <= a[1];
		}
	}, e.prototype._updateMinMaxSpan = function() {
		var e = this._minMaxSpan = {}, t = this._dataZoomModel, n = this._extent;
		I(["min", "max"], function(r) {
			var i = t.get(r + "Span"), a = t.get(r + "ValueSpan");
			a != null && (a = this.getAxisModel().axis.scale.parse(a)), a == null ? i != null && (a = co(i, [0, 100], n, !0) - n[0]) : i = co(n[0] + a, n, [0, 100], !0), e[r + "Span"] = i, e[r + "ValueSpan"] = a;
		}, this);
	}, e;
}(), Oj = {
	dirtyOnOverallProgress: !0,
	getTargetSeries: function(e) {
		function t(t) {
			e.eachComponent("dataZoom", function(n) {
				n.eachTargetAxis(function(r, i) {
					t(r, i, e.getComponent(gj(r), i), n);
				});
			});
		}
		var n = [];
		t(function(t, r, i, a) {
			if (!bj(i)) {
				var o = new Dj(t, r, a, e);
				n.push(o), xj(i, o);
			}
		});
		var r = K();
		return I(n, function(e) {
			I(e.getTargetSeriesModels(), function(e) {
				r.set(e.uid, e);
			});
		}), r;
	},
	overallReset: function(e, t) {
		e.eachComponent("dataZoom", function(e) {
			var n = [];
			e.eachTargetAxis(function(t, r) {
				var i = e.getAxisProxy(t, r), a = Sj(e, i);
				a ? n.push([i, a]) : i.reset(e, null);
			}), I(n, function(t) {
				t[0].reset(e, t[1].getWindow().percentInverted);
			}), e.eachTargetAxis(function(n, r) {
				e.getAxisProxy(n, r).filterData(e, t);
			});
		}), e.eachComponent("dataZoom", function(e) {
			var t = e.findRepresentativeAxisProxy();
			if (t) {
				var n = t.getWindow(), r = n.percent, i = n.value;
				e.setCalculatedRange({
					start: r[0],
					end: r[1],
					startValue: i[0],
					endValue: i[1]
				});
			}
		});
	}
};
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/dataZoomAction.js
function kj(e) {
	e.registerAction("dataZoom", function(e, t) {
		I(_j(t, e), function(t) {
			t.setRawRange({
				start: e.start,
				end: e.end,
				startValue: e.startValue,
				endValue: e.endValue
			});
		});
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/installCommon.js
var Aj = Os();
function jj(e) {
	Aj(e, function() {
		e.registerProcessor(e.PRIORITY.PROCESSOR.FILTER, Oj), kj(e), e.registerSubTypeDefaulter("dataZoom", function() {
			return "slider";
		});
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/tooltip/TooltipModel.js
var Mj = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.type = "tooltip", t.dependencies = ["axisPointer"], t.defaultOption = {
		z: 60,
		show: !0,
		showContent: !0,
		trigger: "item",
		triggerOn: "mousemove|click|mousewheel",
		alwaysShowContent: !1,
		renderMode: "auto",
		confine: null,
		showDelay: 0,
		hideDelay: 100,
		transitionDuration: .4,
		displayTransition: !0,
		enterable: !1,
		backgroundColor: Q.color.neutral00,
		shadowBlur: 10,
		shadowColor: "rgba(0, 0, 0, .2)",
		shadowOffsetX: 1,
		shadowOffsetY: 2,
		borderRadius: 4,
		borderWidth: 1,
		defaultBorderColor: Q.color.border,
		padding: null,
		extraCssText: "",
		axisPointer: {
			type: "line",
			axis: "auto",
			animation: "auto",
			animationDurationUpdate: 200,
			animationEasingUpdate: "exponentialOut",
			crossStyle: {
				color: Q.color.borderShade,
				width: 1,
				type: "dashed",
				textStyle: {}
			}
		},
		textStyle: {
			color: Q.color.tertiary,
			fontSize: 14
		}
	}, t;
}(hg);
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/tooltip/helper.js
function Nj(e) {
	var t = e.get("confine");
	return t == null ? e.get("renderMode") === "richText" : !!t;
}
function Pj(e) {
	if (o.domSupported) {
		for (var t = document.documentElement.style, n = 0, r = e.length; n < r; n++) if (e[n] in t) return e[n];
	}
}
var Fj = Pj([
	"transform",
	"webkitTransform",
	"OTransform",
	"MozTransform",
	"msTransform"
]), Ij = Pj([
	"webkitTransition",
	"transition",
	"OTransition",
	"MozTransition",
	"msTransition"
]);
function Lj(e, t) {
	if (!e) return t;
	t = Bh(t, !0);
	var n = e.indexOf(t);
	return e = n === -1 ? t : "-" + e.slice(0, n) + "-" + t, e.toLowerCase();
}
function Rj(e, t) {
	var n = e.currentStyle || document.defaultView && document.defaultView.getComputedStyle(e);
	return n ? t ? n[t] : n : null;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/tooltip/TooltipHTMLContent.js
var zj = Lj(Ij, "transition"), Bj = Lj(Fj, "transform"), Vj = "position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;" + (o.transform3dSupported ? "will-change:transform;" : "");
function Hj(e) {
	return e = e === "left" ? "right" : e === "right" ? "left" : e === "top" ? "bottom" : "top", e;
}
function Uj(e, t, n) {
	if (!U(n) || n === "inside") return "";
	var r = e.get("backgroundColor"), i = e.get("borderWidth");
	t = qh(t);
	var a = Hj(n), o = Math.max(Math.round(i) * 1.5, 6), s = "", c = Bj + ":", l;
	P(["left", "right"], a) > -1 ? (s += "top:50%", c += "translateY(-50%) rotate(" + (l = a === "left" ? -225 : -45) + "deg)") : (s += "left:50%", c += "translateX(-50%) rotate(" + (l = a === "top" ? 225 : 45) + "deg)");
	var u = l * Math.PI / 180, d = o + i, f = d * Math.abs(Math.cos(u)) + d * Math.abs(Math.sin(u)), p = Math.round(((f - Math.SQRT2 * i) / 2 + Math.SQRT2 * i - (f - d) / 2) * 100) / 100;
	s += ";" + a + ":-" + p + "px";
	var m = t + " solid " + i + "px;";
	return "<div style=\"" + [
		"position:absolute;width:" + o + "px;height:" + o + "px;z-index:-1;",
		s + ";" + c + ";",
		"border-bottom:" + m,
		"border-right:" + m,
		"background-color:" + r + ";"
	].join("") + "\"></div>";
}
function Wj(e, t, n) {
	var r = "cubic-bezier(0.23,1,0.32,1)", i = "", a = "";
	return n && (i = " " + e / 2 + "s " + r, a = "opacity" + i + ",visibility" + i), t || (i = " " + e + "s " + r, a += (a.length ? "," : "") + (o.transformSupported ? "" + Bj + i : ",left" + i + ",top" + i)), zj + ":" + a;
}
function Gj(e, t, n) {
	var r = e.toFixed(0) + "px", i = t.toFixed(0) + "px";
	if (!o.transformSupported) return n ? "top:" + i + ";left:" + r + ";" : [["top", i], ["left", r]];
	var a = o.transform3dSupported, s = "translate" + (a ? "3d" : "") + "(" + r + "," + i + (a ? ",0" : "") + ")";
	return n ? "top:0;left:0;" + Bj + ":" + s + ";" : [
		["top", 0],
		["left", 0],
		[Fj, s]
	];
}
function Kj(e) {
	var t = [], n = e.get("fontSize"), r = e.getTextColor();
	r && t.push("color:" + r), t.push("font:" + e.getFont());
	var i = G(e.get("lineHeight"), Math.round(n * 3 / 2));
	n && t.push("line-height:" + i + "px");
	var a = e.get("textShadowColor"), o = e.get("textShadowBlur") || 0, s = e.get("textShadowOffsetX") || 0, c = e.get("textShadowOffsetY") || 0;
	return a && o && t.push("text-shadow:" + s + "px " + c + "px " + o + "px " + a), I(["decoration", "align"], function(n) {
		var r = e.get(n);
		r && t.push("text-" + n + ":" + r);
	}), t.join(";");
}
function qj(e, t, n, r) {
	var i = [], a = e.get("transitionDuration"), o = e.get("backgroundColor"), s = e.get("shadowBlur"), c = e.get("shadowColor"), l = e.get("shadowOffsetX"), u = e.get("shadowOffsetY"), d = e.getModel("textStyle"), f = cy(e, "html"), p = l + "px " + u + "px " + s + "px " + c;
	return i.push("box-shadow:" + p), t && a > 0 && i.push(Wj(a, n, r)), o && i.push("background-color:" + o), I([
		"width",
		"color",
		"radius"
	], function(t) {
		var n = "border-" + t, r = Bh(n), a = e.get(r);
		a != null && i.push(n + ":" + a + (t === "color" ? "" : "px"));
	}), i.push(Kj(d)), f != null && i.push("padding:" + Vh(f).join("px ") + "px"), i.join(";") + ";";
}
function Jj(e, t, n, r, i) {
	var a = t && t.painter;
	if (n) {
		var o = a && a.getViewportRoot();
		o && it(e, o, n, r, i);
	} else {
		e[0] = r, e[1] = i;
		var s = a && a.getViewportRootOffset();
		s && (e[0] += s.offsetLeft, e[1] += s.offsetTop);
	}
	e[2] = e[0] / t.getWidth(), e[3] = e[1] / t.getHeight();
}
var Yj = function() {
	function e(e, t) {
		if (this._show = !1, this._styleCoord = [
			0,
			0,
			0,
			0
		], this._enterable = !0, this._alwaysShowContent = !1, this._firstShow = !0, this._longHide = !0, o.wxa) return null;
		var n = document.createElement("div");
		n.domBelongToZr = !0, this.el = n;
		var r = this._zr = e.getZr(), i = t.appendTo, a = i && (U(i) ? document.querySelector(i) : de(i) ? i : H(i) && i(e.getDom()));
		Jj(this._styleCoord, r, a, e.getWidth() / 2, e.getHeight() / 2), (a || e.getDom()).appendChild(n), this._api = e, this._container = a;
		var s = this;
		n.onmouseenter = function() {
			s._enterable && (clearTimeout(s._hideTimeout), s._show = !0), s._inContent = !0;
		}, n.onmousemove = function(e) {
			if (e ||= window.event, !s._enterable) {
				var t = r.handler;
				yt(r.painter.getViewportRoot(), e, !0), t.dispatch("mousemove", e);
			}
		}, n.onmouseleave = function() {
			s._inContent = !1, s._enterable && s._show && s.hideLater(s._hideDelay);
		};
	}
	return e.prototype.update = function(e) {
		if (!this._container) {
			var t = this._api.getDom(), n = Rj(t, "position"), r = t.style;
			r.position !== "absolute" && n !== "absolute" && (r.position = "relative");
		}
		var i = e.get("alwaysShowContent");
		i && this._moveIfResized(), this._alwaysShowContent = i, this._enableDisplayTransition = e.get("displayTransition") && e.get("transitionDuration") > 0, this.el.className = e.get("className") || "";
	}, e.prototype.show = function(e, t) {
		clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
		var n = this.el, r = n.style, i = this._styleCoord;
		n.innerHTML ? r.cssText = Vj + qj(e, !this._firstShow, this._longHide, this._enableDisplayTransition) + Gj(i[0], i[1], !0) + ("border-color:" + qh(t) + ";") + (e.get("extraCssText") || "") + (";pointer-events:" + (this._enterable ? "auto" : "none")) : r.display = "none", this._show = !0, this._firstShow = !1, this._longHide = !1;
	}, e.prototype.setContent = function(e, t, n, r, i) {
		var a = this.el;
		if (e == null) {
			a.innerHTML = "";
			return;
		}
		var o = "";
		if (U(i) && n.get("trigger") === "item" && !Nj(n) && (o = Uj(n, r, i)), U(e)) a.innerHTML = e + o;
		else if (e) {
			a.innerHTML = "", V(e) || (e = [e]);
			for (var s = 0; s < e.length; s++) de(e[s]) && e[s].parentNode !== a && a.appendChild(e[s]);
			if (o && a.childNodes.length) {
				var c = document.createElement("div");
				c.innerHTML = o, a.appendChild(c);
			}
		}
	}, e.prototype.setEnterable = function(e) {
		this._enterable = e;
	}, e.prototype.getSize = function() {
		var e = this.el;
		return e ? [e.offsetWidth, e.offsetHeight] : [0, 0];
	}, e.prototype.moveTo = function(e, t) {
		if (this.el) {
			var n = this._styleCoord;
			if (Jj(n, this._zr, this._container, e, t), n[0] != null && n[1] != null) {
				var r = this.el.style;
				I(Gj(n[0], n[1]), function(e) {
					r[e[0]] = e[1];
				});
			}
		}
	}, e.prototype._moveIfResized = function() {
		var e = this._styleCoord[2], t = this._styleCoord[3];
		this.moveTo(e * this._zr.getWidth(), t * this._zr.getHeight());
	}, e.prototype.hide = function() {
		var e = this, t = this.el.style;
		this._enableDisplayTransition ? (t.visibility = "hidden", t.opacity = "0") : t.display = "none", o.transform3dSupported && (t.willChange = ""), this._show = !1, this._longHideTimeout = setTimeout(function() {
			return e._longHide = !0;
		}, 500);
	}, e.prototype.hideLater = function(e) {
		this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (e ? (this._hideDelay = e, this._show = !1, this._hideTimeout = setTimeout(z(this.hide, this), e)) : this.hide());
	}, e.prototype.isShow = function() {
		return this._show;
	}, e.prototype.dispose = function() {
		clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
		var e = this._zr;
		at(e && e.painter && e.painter.getViewportRoot(), this._container);
		var t = this.el;
		if (t) {
			t.onmouseenter = t.onmousemove = t.onmouseleave = null;
			var n = t.parentNode;
			n && n.removeChild(t);
		}
		this.el = this._container = null;
	}, e;
}(), Xj = function() {
	function e(e) {
		this._show = !1, this._styleCoord = [
			0,
			0,
			0,
			0
		], this._alwaysShowContent = !1, this._enterable = !0, this._zr = e.getZr(), $j(this._styleCoord, this._zr, e.getWidth() / 2, e.getHeight() / 2);
	}
	return e.prototype.update = function(e) {
		var t = e.get("alwaysShowContent");
		t && this._moveIfResized(), this._alwaysShowContent = t;
	}, e.prototype.show = function() {
		this._hideTimeout && clearTimeout(this._hideTimeout), this.el.show(), this._show = !0;
	}, e.prototype.setContent = function(e, t, n, r, i) {
		var a = this;
		W(e) && Ro(""), this.el && this._zr.remove(this.el);
		var o = n.getModel("textStyle");
		this.el = new nu({
			style: {
				rich: t.richTextStyles,
				text: e,
				lineHeight: 22,
				borderWidth: 1,
				borderColor: r,
				textShadowColor: o.get("textShadowColor"),
				fill: n.get(["textStyle", "color"]),
				padding: cy(n, "richText"),
				verticalAlign: "top",
				align: "left"
			},
			z: n.get("z")
		}), I([
			"backgroundColor",
			"borderRadius",
			"shadowColor",
			"shadowBlur",
			"shadowOffsetX",
			"shadowOffsetY"
		], function(e) {
			a.el.style[e] = n.get(e);
		}), I([
			"textShadowBlur",
			"textShadowOffsetX",
			"textShadowOffsetY"
		], function(e) {
			a.el.style[e] = o.get(e) || 0;
		}), this._zr.add(this.el);
		var s = this;
		this.el.on("mouseover", function() {
			s._enterable && (clearTimeout(s._hideTimeout), s._show = !0), s._inContent = !0;
		}), this.el.on("mouseout", function() {
			s._enterable && s._show && s.hideLater(s._hideDelay), s._inContent = !1;
		});
	}, e.prototype.setEnterable = function(e) {
		this._enterable = e;
	}, e.prototype.getSize = function() {
		var e = this.el, t = this.el.getBoundingRect(), n = Qj(e.style);
		return [t.width + n.left + n.right, t.height + n.top + n.bottom];
	}, e.prototype.moveTo = function(e, t) {
		var n = this.el;
		if (n) {
			var r = this._styleCoord;
			$j(r, this._zr, e, t), e = r[0], t = r[1];
			var i = n.style, a = Zj(i.borderWidth || 0), o = Qj(i);
			n.x = e + a + o.left, n.y = t + a + o.top, n.markRedraw();
		}
	}, e.prototype._moveIfResized = function() {
		var e = this._styleCoord[2], t = this._styleCoord[3];
		this.moveTo(e * this._zr.getWidth(), t * this._zr.getHeight());
	}, e.prototype.hide = function() {
		this.el && this.el.hide(), this._show = !1;
	}, e.prototype.hideLater = function(e) {
		this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (e ? (this._hideDelay = e, this._show = !1, this._hideTimeout = setTimeout(z(this.hide, this), e)) : this.hide());
	}, e.prototype.isShow = function() {
		return this._show;
	}, e.prototype.dispose = function() {
		this._zr.remove(this.el);
	}, e;
}();
function Zj(e) {
	return Math.max(0, e);
}
function Qj(e) {
	var t = Zj(e.shadowBlur || 0), n = Zj(e.shadowOffsetX || 0), r = Zj(e.shadowOffsetY || 0);
	return {
		left: Zj(t - n),
		right: Zj(t + n),
		top: Zj(t - r),
		bottom: Zj(t + r)
	};
}
function $j(e, t, n, r) {
	e[0] = n, e[1] = r, e[2] = e[0] / t.getWidth(), e[3] = e[1] / t.getHeight();
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/tooltip/TooltipView.js
var eM = new Zl({ shape: {
	x: -1,
	y: -1,
	width: 2,
	height: 2
} }), tM = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.prototype.init = function(e, t) {
		if (!(o.node || !t.getDom())) {
			var n = e.getComponent("tooltip"), r = this._renderMode = _s(n.get("renderMode"));
			this._tooltipContent = r === "richText" ? new Xj(t) : new Yj(t, { appendTo: n.get("appendToBody", !0) ? "body" : n.get("appendTo", !0) });
		}
	}, t.prototype.render = function(e, t, n) {
		if (!(o.node || !n.getDom())) {
			this.group.removeAll(), this._tooltipModel = e, this._ecModel = t, this._api = n;
			var r = this._tooltipContent;
			r.update(e), r.setEnterable(e.get("enterable")), this._initGlobalListener(), this._keepShow(), this._renderMode !== "richText" && e.get("transitionDuration") ? Ly(this, "_updatePosition", 50, "fixRate") : Ry(this, "_updatePosition");
		}
	}, t.prototype._initGlobalListener = function() {
		var e = this._tooltipModel.get("triggerOn");
		UA("itemTooltip", this._api, z(function(t, n, r) {
			e !== "none" && (e.indexOf(t) >= 0 ? this._tryShow(n, r) : t === "leave" && this._hide(r));
		}, this));
	}, t.prototype._keepShow = function() {
		var e = this._tooltipModel, t = this._ecModel, n = this._api, r = e.get("triggerOn");
		if (e.get("trigger") !== "axis" && (this._lastDataByCoordSys = null, this._cbParamsList = null), this._lastX != null && this._lastY != null && r !== "none" && r !== "click") {
			var i = this;
			clearTimeout(this._refreshUpdateTimeout), this._refreshUpdateTimeout = setTimeout(function() {
				!n.isDisposed() && i.manuallyShowTip(e, t, n, {
					x: i._lastX,
					y: i._lastY,
					dataByCoordSys: i._lastDataByCoordSys
				});
			});
		}
	}, t.prototype.manuallyShowTip = function(e, t, n, r) {
		if (!(r.from === this.uid || o.node || !n.getDom())) {
			var i = rM(r, n);
			this._ticket = "";
			var a = r.dataByCoordSys, s = cM(r, t, n);
			if (s) {
				var c = s.el.getBoundingRect().clone();
				c.applyTransform(s.el.transform), this._tryShow({
					offsetX: c.x + c.width / 2,
					offsetY: c.y + c.height / 2,
					target: s.el,
					position: r.position,
					positionDefault: "bottom"
				}, i);
			} else if (r.tooltip && r.x != null && r.y != null) {
				var l = eM;
				l.x = r.x, l.y = r.y, l.update(), gu(l).tooltipConfig = {
					name: null,
					option: r.tooltip
				}, this._tryShow({
					offsetX: r.x,
					offsetY: r.y,
					target: l
				}, i);
			} else if (a) this._tryShow({
				offsetX: r.x,
				offsetY: r.y,
				position: r.position,
				dataByCoordSys: a,
				tooltipOption: r.tooltipOption
			}, i);
			else if (r.seriesIndex != null) {
				if (this._manuallyAxisShowTip(e, t, n, r)) return;
				var u = ZA(r, t), d = u.point[0], f = u.point[1];
				d != null && f != null && this._tryShow({
					offsetX: d,
					offsetY: f,
					target: u.el,
					position: r.position,
					positionDefault: "bottom"
				}, i);
			} else r.x != null && r.y != null && (n.dispatchAction({
				type: "updateAxisPointer",
				x: r.x,
				y: r.y
			}), this._tryShow({
				offsetX: r.x,
				offsetY: r.y,
				position: r.position,
				target: n.getZr().findHover(r.x, r.y).target
			}, i));
		}
	}, t.prototype.manuallyHideTip = function(e, t, n, r) {
		var i = this._tooltipContent;
		this._tooltipModel && i.hideLater(this._tooltipModel.get("hideDelay")), this._lastX = this._lastY = this._lastDataByCoordSys = null, this._cbParamsList = null, r.from !== this.uid && this._hide(rM(r, n));
	}, t.prototype._manuallyAxisShowTip = function(e, t, n, r) {
		var i = r.seriesIndex, a = r.dataIndex, o = t.getComponent("axisPointer").coordSysAxesInfo;
		if (!(i == null || a == null || o == null)) {
			var s = t.getSeriesByIndex(i);
			if (s && nM([
				s.getData().getItemModel(a),
				s,
				(s.coordinateSystem || {}).model
			], this._tooltipModel).get("trigger") === "axis") return n.dispatchAction({
				type: "updateAxisPointer",
				seriesIndex: i,
				dataIndex: a,
				position: r.position
			}), !0;
		}
	}, t.prototype._tryShow = function(e, t) {
		var n = e.target;
		if (this._tooltipModel) {
			this._lastX = e.offsetX, this._lastY = e.offsetY;
			var r = e.dataByCoordSys;
			if (r && r.length) this._showAxisTooltip(r, e);
			else if (n) {
				if (gu(n).ssrType === "legend") return;
				this._lastDataByCoordSys = null, this._cbParamsList = null;
				var i, a;
				wb(n, function(e) {
					if (e.tooltipDisabled) return i = a = null, !0;
					i || a || (gu(e).dataIndex == null ? gu(e).tooltipConfig != null && (a = e) : i = e);
				}, !0), i ? this._showSeriesItemTooltip(e, i, t) : a ? this._showComponentItemTooltip(e, a, t) : this._hide(t);
			} else this._lastDataByCoordSys = null, this._cbParamsList = null, this._hide(t);
		}
	}, t.prototype._showOrMove = function(e, t) {
		var n = e.get("showDelay");
		t = z(t, this), clearTimeout(this._showTimout), n > 0 ? this._showTimout = setTimeout(t, n) : t();
	}, t.prototype._showAxisTooltip = function(e, t) {
		var n = this._ecModel, r = this._tooltipModel, i = [t.offsetX, t.offsetY], a = nM([t.tooltipOption], r), o = this._renderMode, s = [], c = Jv("section", {
			blocks: [],
			noHeader: !0
		}), l = [], u = new ly();
		I(e, function(e) {
			I(e.dataByAxis, function(e) {
				var t = n.getComponent(e.axisDim + "Axis", e.axisIndex), i = e.value, a = t.axis, d = a.scale.parse(i);
				if (!(!t || i == null)) {
					var f = kA(i, a, n, e.seriesDataIndices, e.valueLabelOpt), p = Jv("section", {
						header: f,
						noHeader: !ye(f),
						sortBlocks: !0,
						blocks: []
					});
					c.blocks.push(p), I(e.seriesDataIndices, function(i) {
						var a = n.getSeriesByIndex(i.seriesIndex), c = i.dataIndexInside, m = a.getDataParams(c);
						if (!(m.dataIndex < 0)) {
							m.axisDim = e.axisDim, m.axisIndex = e.axisIndex, m.axisType = e.axisType, m.axisId = e.axisId, m.axisValue = _T(t.axis, { value: d }), m.axisValueLabel = f, m.marker = u.makeTooltipMarker("item", qh(m.color), o);
							var h = uv(a.formatTooltip(c, !0, null)), g = h.frag;
							if (g) {
								var _ = nM([a], r).get("valueFormatter");
								p.blocks.push(_ ? M({ valueFormatter: _ }, g) : g);
							}
							h.text && l.push(h.text), s.push(m);
						}
					});
				}
			});
		}), c.blocks.reverse(), l.reverse();
		var d = t.position, f = ey(c, u, o, a.get("order"), n.get("useUTC"), a.get("textStyle"));
		f && l.unshift(f);
		var p = o === "richText" ? "\n\n" : "<br/>", m = l.join(p);
		this._showOrMove(a, function() {
			this._updateContentNotChangedOnAxis(e, s) ? this._updatePosition(a, d, i[0], i[1], this._tooltipContent, s) : this._showTooltipContent(a, m, s, Math.random() + "", i[0], i[1], d, null, u);
		});
	}, t.prototype._showSeriesItemTooltip = function(e, t, n) {
		var r = this._ecModel, i = gu(t), a = i.seriesIndex, o = r.getSeriesByIndex(a), s = i.dataModel || o, c = i.dataIndex, l = i.dataType, u = s.getData(l), d = this._renderMode, f = e.positionDefault, p = nM([
			u.getItemModel(c),
			s,
			o && (o.coordinateSystem || {}).model
		], this._tooltipModel, f ? { position: f } : null), m = p.get("trigger");
		if (!(m != null && m !== "item")) {
			var h = s.getDataParams(c, l), g = new ly();
			h.marker = g.makeTooltipMarker("item", qh(h.color), d);
			var _ = uv(s.formatTooltip(c, !1, l)), v = p.get("order"), y = p.get("valueFormatter"), b = _.frag, x = b ? ey(y ? M({ valueFormatter: y }, b) : b, g, d, v, r.get("useUTC"), p.get("textStyle")) : _.text, S = "item_" + s.name + "_" + c;
			this._showOrMove(p, function() {
				this._showTooltipContent(p, x, h, S, e.offsetX, e.offsetY, e.position, e.target, g);
			}), n({
				type: "showTip",
				dataIndexInside: c,
				dataIndex: u.getRawIndex(c),
				seriesIndex: a,
				from: this.uid
			});
		}
	}, t.prototype._showComponentItemTooltip = function(e, t, n) {
		var r = this._renderMode === "html", i = gu(t), a = i.tooltipConfig.option || {}, o = a.encodeHTMLContent;
		if (U(a)) {
			var s = a;
			a = {
				content: s,
				formatter: s
			}, o = !0;
		}
		o && r && a.content && (a = A(a), a.content = ft(a.content));
		var c = [a], l = this._ecModel.getComponent(i.componentMainType, i.componentIndex);
		l && c.push(l), c.push({ formatter: a.content });
		var u = e.positionDefault, d = nM(c, this._tooltipModel, u ? { position: u } : null), f = d.get("content"), p = Math.random() + "", m = new ly();
		this._showOrMove(d, function() {
			var n = A(d.get("formatterParams") || {});
			this._showTooltipContent(d, f, n, p, e.offsetX, e.offsetY, e.position, t, m);
		}), n({
			type: "showTip",
			from: this.uid
		});
	}, t.prototype._showTooltipContent = function(e, t, n, r, i, a, o, s, c) {
		if (this._ticket = "", !(!e.get("showContent") || !e.get("show"))) {
			var l = this._tooltipContent;
			l.setEnterable(e.get("enterable"));
			var u = e.get("formatter");
			o ||= e.get("position");
			var d = t, f = this._getNearestPoint([i, a], n, e.get("trigger"), e.get("borderColor"), e.get("defaultBorderColor", !0)).color;
			if (u) if (U(u)) {
				var p = e.ecModel.get("useUTC"), m = V(n) ? n[0] : n, h = m && m.axisType && m.axisType.indexOf("time") >= 0;
				d = u, h && (d = xh(m.axisValue, d, p)), d = Gh(d, n, !0);
			} else if (H(u)) {
				var g = z(function(t, r) {
					t === this._ticket && (l.setContent(r, c, e, f, o), this._updatePosition(e, o, i, a, l, n, s));
				}, this);
				this._ticket = r, d = u(n, r, g);
			} else d = u;
			l.setContent(d, c, e, f, o), l.show(e, f), this._updatePosition(e, o, i, a, l, n, s);
		}
	}, t.prototype._getNearestPoint = function(e, t, n, r, i) {
		if (n === "axis" || V(t)) return { color: r || i };
		if (!V(t)) return { color: r || t.color || t.borderColor };
	}, t.prototype._updatePosition = function(e, t, n, r, i, a, o) {
		var s = this._api.getWidth(), c = this._api.getHeight();
		t ||= e.get("position");
		var l = i.getSize(), u = e.get("align"), d = e.get("verticalAlign"), f = o && o.getBoundingRect().clone();
		if (o && f.applyTransform(o.transform), H(t) && (t = t([n, r], a, i.el, f, {
			viewSize: [s, c],
			contentSize: l.slice()
		})), V(t)) n = lo(t[0], s), r = lo(t[1], c);
		else if (W(t)) {
			var p = t;
			p.width = l[0], p.height = l[1];
			var m = sg(p, {
				width: s,
				height: c
			});
			n = m.x, r = m.y, u = null, d = null;
		} else if (U(t) && o) {
			var h = oM(t, f, l, e.get("borderWidth"));
			n = h[0], r = h[1];
		} else {
			var h = iM(n, r, i, s, c, u ? null : 20, d ? null : 20);
			n = h[0], r = h[1];
		}
		if (u && (n -= sM(u) ? l[0] / 2 : u === "right" ? l[0] : 0), d && (r -= sM(d) ? l[1] / 2 : d === "bottom" ? l[1] : 0), Nj(e)) {
			var h = aM(n, r, i, s, c);
			n = h[0], r = h[1];
		}
		i.moveTo(n, r);
	}, t.prototype._updateContentNotChangedOnAxis = function(e, t) {
		var n = this._lastDataByCoordSys, r = this._cbParamsList, i = !!n && n.length === e.length;
		return i && I(n, function(n, a) {
			var o = n.dataByAxis || [], s = (e[a] || {}).dataByAxis || [];
			i &&= o.length === s.length, i && I(o, function(e, n) {
				var a = s[n] || {}, o = e.seriesDataIndices || [], c = a.seriesDataIndices || [];
				i = i && e.value === a.value && e.axisType === a.axisType && e.axisId === a.axisId && o.length === c.length, i && I(o, function(e, t) {
					var n = c[t];
					i = i && e.seriesIndex === n.seriesIndex && e.dataIndex === n.dataIndex;
				}), r && I(e.seriesDataIndices, function(e) {
					var n = e.seriesIndex, a = t[n], o = r[n];
					a && o && o.data !== a.data && (i = !1);
				});
			});
		}), this._lastDataByCoordSys = e, this._cbParamsList = t, !!i;
	}, t.prototype._hide = function(e) {
		this._lastDataByCoordSys = null, this._cbParamsList = null, e({
			type: "hideTip",
			from: this.uid
		});
	}, t.prototype.dispose = function(e, t) {
		o.node || !t.getDom() || (Ry(this, "_updatePosition"), this._tooltipContent.dispose(), YA("itemTooltip", t), this._tooltipContent = null, this._tooltipModel = null, this._lastDataByCoordSys = null, this._cbParamsList = null);
	}, t.type = "tooltip", t;
}(Cy);
function nM(e, t, n) {
	var r = t.ecModel, i;
	n ? (i = new Pm(n, r, r), i = new Pm(t.option, i, r)) : i = t;
	for (var a = e.length - 1; a >= 0; a--) {
		var o = e[a];
		o && (o instanceof Pm && (o = o.get("tooltip", !0)), U(o) && (o = { formatter: o }), o && (i = new Pm(o, i, r)));
	}
	return i;
}
function rM(e, t) {
	return e.dispatchAction || z(t.dispatchAction, t);
}
function iM(e, t, n, r, i, a, o) {
	var s = n.getSize(), c = s[0], l = s[1];
	return a != null && (e + c + a + 2 > r ? e -= c + a : e += a), o != null && (t + l + o > i ? t -= l + o : t += o), [e, t];
}
function aM(e, t, n, r, i) {
	var a = n.getSize(), o = a[0], s = a[1];
	return e = Math.min(e + o, r) - o, t = Math.min(t + s, i) - s, e = Math.max(e, 0), t = Math.max(t, 0), [e, t];
}
function oM(e, t, n, r) {
	var i = n[0], a = n[1], o = Math.ceil(Math.SQRT2 * r) + 8, s = 0, c = 0, l = t.width, u = t.height;
	switch (e) {
		case "inside":
			s = t.x + l / 2 - i / 2, c = t.y + u / 2 - a / 2;
			break;
		case "top":
			s = t.x + l / 2 - i / 2, c = t.y - a - o;
			break;
		case "bottom":
			s = t.x + l / 2 - i / 2, c = t.y + u + o;
			break;
		case "left":
			s = t.x - i - o, c = t.y + u / 2 - a / 2;
			break;
		case "right": s = t.x + l + o, c = t.y + u / 2 - a / 2;
	}
	return [s, c];
}
function sM(e) {
	return e === "center" || e === "middle";
}
function cM(e, t, n) {
	var r = us(e).queryOptionMap, i = r.keys()[0];
	if (!(!i || i === "series")) {
		var a = ps(t, i, r.get(i), {
			useDefault: !1,
			enableAll: !1,
			enableNone: !1
		}).models[0];
		if (a) {
			var o = n.getViewOfComponentModel(a), s;
			if (o.group.traverse(function(t) {
				var n = gu(t).tooltipConfig;
				if (n && n.name === e.name) return s = t, !0;
			}), s) return {
				componentMainType: i,
				componentIndex: a.componentIndex,
				el: s
			};
		}
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/tooltip/install.js
function lM(e) {
	pE(uj), e.registerComponentModel(Mj), e.registerComponentView(tM), e.registerAction({
		type: "showTip",
		event: "showTip",
		update: "tooltip:manuallyShowTip"
	}, Ae), e.registerAction({
		type: "hideTip",
		event: "hideTip",
		update: "tooltip:manuallyHideTip"
	}, Ae);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/InsideZoomModel.js
var uM = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.type = "dataZoom.inside", t.defaultOption = zm(wj.defaultOption, {
		disabled: !1,
		zoomLock: !1,
		zoomOnMouseWheel: !0,
		moveOnMouseMove: !0,
		moveOnMouseWheel: !1,
		preventDefaultMouseMove: !0
	}), t;
}(wj), dM = X();
function fM(e, t, n) {
	dM(e).coordSysRecordMap.each(function(e) {
		var r = e.dataZoomInfoMap.get(t.uid);
		r && (r.getRange = n);
	});
}
function pM(e, t) {
	for (var n = dM(e).coordSysRecordMap, r = n.keys(), i = 0; i < r.length; i++) {
		var a = r[i], o = n.get(a), s = o.dataZoomInfoMap;
		if (s) {
			var c = t.uid;
			s.get(c) && (s.removeKey(c), s.keys().length || mM(n, o));
		}
	}
}
function mM(e, t) {
	if (t) {
		e.removeKey(t.model.uid);
		var n = t.controller;
		n && n.dispose();
	}
}
function hM(e, t) {
	var n = {
		model: t,
		containsPoint: B(_M, t),
		dispatchAction: B(gM, e),
		dataZoomInfoMap: null,
		controller: null
	}, r = n.controller = new iA(e.getZr());
	return I([
		"pan",
		"zoom",
		"scrollMove"
	], function(e) {
		r.on(e, function(t) {
			var r = [];
			n.dataZoomInfoMap.each(function(i) {
				if (t.isAvailableBehavior(i.model.option)) {
					var a = (i.getRange || {})[e], o = a && a(i.dzReferCoordSysInfo, n.model.mainType, n.controller, t);
					!i.model.get("disabled", !0) && o && r.push({
						dataZoomId: i.model.id,
						start: o[0],
						end: o[1]
					});
				}
			}), r.length && n.dispatchAction(r);
		});
	}), n;
}
function gM(e, t) {
	e.isDisposed() || e.dispatchAction({
		type: "dataZoom",
		animation: {
			easing: "cubicOut",
			duration: 100
		},
		batch: t
	});
}
function _M(e, t, n, r) {
	return e.coordinateSystem.containPoint([n, r]);
}
function vM(e, t, n) {
	var r, i = "type_", a = {
		type_true: 2,
		type_move: 1,
		type_false: 0,
		type_undefined: -1
	}, o = !0, s, c;
	return e.each(function(e) {
		var t = e.model, n = t.get("disabled", !0) ? !1 : t.get("zoomLock", !0) ? "move" : !0;
		a[i + n] > a[i + r] && (r = n), o &&= t.get("preventDefaultMouseMove", !0), s = G(t.get("cursorGrab", !0), s), c = G(t.get("cursorGrabbing", !0), c);
	}), {
		controlType: r,
		opt: {
			zoomOnMouseWheel: !0,
			moveOnMouseMove: !0,
			moveOnMouseWheel: !0,
			preventDefaultMouseMove: !!o,
			api: n,
			zInfo: { component: t.model },
			triggerInfo: {
				roamTrigger: null,
				isInSelf: t.containsPoint
			},
			cursorGrab: s,
			cursorGrabbing: c
		}
	};
}
function yM(e) {
	e.registerUpdateLifecycle("coordsys:aftercreate", function(e, t) {
		var n = dM(t), r = n.coordSysRecordMap ||= K();
		r.each(function(e) {
			e.dataZoomInfoMap = null;
		}), e.eachComponent({
			mainType: "dataZoom",
			subType: "inside"
		}, function(e) {
			I(vj(e).infoList, function(n) {
				var i = n.model.uid, a = r.get(i) || r.set(i, hM(t, n.model));
				(a.dataZoomInfoMap ||= K()).set(e.uid, {
					dzReferCoordSysInfo: n,
					model: e,
					getRange: null
				});
			});
		}), r.each(function(e) {
			var n = e.controller, i, a = e.dataZoomInfoMap;
			if (a) {
				var o = a.keys()[0];
				o != null && (i = a.get(o));
			}
			if (!i) {
				mM(r, e);
				return;
			}
			var s = vM(a, e, t);
			n.enable(s.controlType, s.opt), Ly(e, "dispatchAction", i.model.get("throttle", !0), "fixRate");
		});
	});
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/InsideZoomView.js
var bM = function(e) {
	i(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.type = "dataZoom.inside", t;
	}
	return t.prototype.render = function(t, n, r) {
		if (e.prototype.render.apply(this, arguments), t.noTarget()) {
			this._clear();
			return;
		}
		this.range = t.getPercentRange(), fM(r, t, {
			pan: z(xM.pan, this),
			zoom: z(xM.zoom, this),
			scrollMove: z(xM.scrollMove, this)
		});
	}, t.prototype.dispose = function() {
		this._clear(), e.prototype.dispose.apply(this, arguments);
	}, t.prototype._clear = function() {
		pM(this.api, this.dataZoomModel), this.range = null;
	}, t.type = "dataZoom.inside", t;
}(Ej), xM = {
	zoom: function(e, t, n, r) {
		var i = this.range, a = i.slice(), o = e.axisModels[0];
		if (o) {
			var s = CM[t](null, [r.originX, r.originY], o, n, e), c = (s.signal > 0 ? s.pixelStart + s.pixelLength - s.pixel : s.pixel - s.pixelStart) / s.pixelLength * (a[1] - a[0]) + a[0], l = Math.max(1 / r.scale, 0);
			a[0] = (a[0] - c) * l + c, a[1] = (a[1] - c) * l + c;
			var u = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
			if (mA(0, a, [0, 100], 0, u.minSpan, u.maxSpan), this.range = a, i[0] !== a[0] || i[1] !== a[1]) return a;
		}
	},
	pan: SM(function(e, t, n, r, i, a) {
		var o = CM[r]([a.oldX, a.oldY], [a.newX, a.newY], t, i, n);
		return o.signal * (e[1] - e[0]) * o.pixel / o.pixelLength;
	}),
	scrollMove: SM(function(e, t, n, r, i, a) {
		return CM[r]([0, 0], [a.scrollDelta, a.scrollDelta], t, i, n).signal * (e[1] - e[0]) * a.scrollDelta;
	})
};
function SM(e) {
	return function(t, n, r, i) {
		var a = this.range, o = a.slice(), s = t.axisModels[0];
		if (s && (mA(e(o, s, t, n, r, i), o, [0, 100], "all"), this.range = o, a[0] !== o[0] || a[1] !== o[1])) return o;
	};
}
var CM = {
	grid: function(e, t, n, r, i) {
		var a = n.axis, o = {}, s = i.model.coordinateSystem.getRect();
		return e ||= [0, 0], a.dim === "x" ? (o.pixel = t[0] - e[0], o.pixelLength = s.width, o.pixelStart = s.x, o.signal = a.inverse ? 1 : -1) : (o.pixel = t[1] - e[1], o.pixelLength = s.height, o.pixelStart = s.y, o.signal = a.inverse ? -1 : 1), o;
	},
	polar: function(e, t, n, r, i) {
		var a = n.axis, o = {}, s = i.model.coordinateSystem, c = s.getRadiusAxis().getExtent(), l = s.getAngleAxis().getExtent();
		return e = e ? s.pointToCoord(e) : [0, 0], t = s.pointToCoord(t), n.mainType === "radiusAxis" ? (o.pixel = t[0] - e[0], o.pixelLength = c[1] - c[0], o.pixelStart = c[0], o.signal = a.inverse ? 1 : -1) : (o.pixel = t[1] - e[1], o.pixelLength = l[1] - l[0], o.pixelStart = l[0], o.signal = a.inverse ? -1 : 1), o;
	},
	singleAxis: function(e, t, n, r, i) {
		var a = n.axis, o = i.model.coordinateSystem.getRect(), s = {};
		return e ||= [0, 0], a.orient === "horizontal" ? (s.pixel = t[0] - e[0], s.pixelLength = o.width, s.pixelStart = o.x, s.signal = a.inverse ? 1 : -1) : (s.pixel = t[1] - e[1], s.pixelLength = o.height, s.pixelStart = o.y, s.signal = a.inverse ? -1 : 1), s;
	}
};
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/installDataZoomInside.js
function wM(e) {
	jj(e), e.registerComponentModel(uM), e.registerComponentView(bM), yM(e);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/SliderZoomModel.js
var TM = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n;
	}
	return t.type = "dataZoom.slider", t.layoutMode = "box", t.defaultOption = zm(wj.defaultOption, {
		show: !0,
		right: "ph",
		top: "ph",
		width: "ph",
		height: "ph",
		left: null,
		bottom: null,
		borderColor: Q.color.accent10,
		borderRadius: 0,
		backgroundColor: Q.color.transparent,
		dataBackground: {
			lineStyle: {
				color: Q.color.accent30,
				width: .5
			},
			areaStyle: {
				color: Q.color.accent20,
				opacity: .2
			}
		},
		selectedDataBackground: {
			lineStyle: {
				color: Q.color.accent40,
				width: .5
			},
			areaStyle: {
				color: Q.color.accent20,
				opacity: .3
			}
		},
		fillerColor: "rgba(135,175,274,0.2)",
		handleIcon: "path://M-9.35,34.56V42m0-40V9.5m-2,0h4a2,2,0,0,1,2,2v21a2,2,0,0,1-2,2h-4a2,2,0,0,1-2-2v-21A2,2,0,0,1-11.35,9.5Z",
		handleSize: "100%",
		handleStyle: {
			color: Q.color.neutral00,
			borderColor: Q.color.accent20
		},
		moveHandleSize: 7,
		moveHandleIcon: "path://M-320.9-50L-320.9-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-348-41-339-50-320.9-50z M-212.3-50L-212.3-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-239.4-41-230.4-50-212.3-50z M-103.7-50L-103.7-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-130.9-41-121.8-50-103.7-50z",
		moveHandleStyle: {
			color: Q.color.accent40,
			opacity: .5
		},
		showDetail: !0,
		showDataShadow: "auto",
		realtime: !0,
		zoomLock: !1,
		textStyle: { color: Q.color.tertiary },
		brushSelect: !0,
		brushStyle: {
			color: Q.color.accent30,
			opacity: .3
		},
		emphasis: {
			handleLabel: { show: !0 },
			handleStyle: { borderColor: Q.color.accent40 },
			moveHandleStyle: { opacity: .8 }
		},
		defaultLocationEdgeGap: 15
	}), t;
}(wj), EM = Zl, DM = 1, OM = 30, kM = 7, AM = "horizontal", jM = "vertical", MM = 5, NM = [
	"line",
	"bar",
	"candlestick",
	"scatter"
], PM = {
	easing: "cubicOut",
	duration: 100,
	delay: 0
}, FM = function(e) {
	i(t, e);
	function t() {
		var n = e !== null && e.apply(this, arguments) || this;
		return n.type = t.type, n._displayables = {}, n;
	}
	return t.prototype.init = function(e, t) {
		this.api = t, this._onBrush = z(this._onBrush, this), this._onBrushEnd = z(this._onBrushEnd, this);
	}, t.prototype.render = function(t, n, r, i) {
		if (e.prototype.render.apply(this, arguments), Ly(this, "_dispatchZoomAction", t.get("throttle"), "fixRate"), this._orient = t.getOrient(), t.get("show") === !1) {
			this.group.removeAll();
			return;
		}
		if (t.noTarget()) {
			this._clear(), this.group.removeAll();
			return;
		}
		(!i || i.type !== "dataZoom" || i.from !== this.uid) && this._buildView(), this._updateView();
	}, t.prototype.dispose = function() {
		this._clear(), e.prototype.dispose.apply(this, arguments);
	}, t.prototype._clear = function() {
		Ry(this, "_dispatchZoomAction");
		var e = this.api.getZr();
		e.off("mousemove", this._onBrush), e.off("mouseup", this._onBrushEnd);
	}, t.prototype._buildView = function() {
		var e = this.group;
		e.removeAll(), this._brushing = !1, this._displayables.brushRect = null, this._resetLocation(), this._resetInterval();
		var t = this._displayables.sliderGroup = new Ra();
		this._renderBackground(), this._renderHandle(), this._renderDataShadow(), e.add(t), this._positionGroup();
	}, t.prototype._resetLocation = function() {
		var e = this.dataZoomModel, t = this.api, n = e.get("brushSelect") ? kM : 0, r = lg(e, t).refContainer, i = this._findCoordRect(), a = e.get("defaultLocationEdgeGap", !0) || 0, o = this._orient === AM ? {
			right: r.width - i.x - i.width,
			top: r.height - OM - a - n,
			width: i.width,
			height: OM
		} : {
			right: a,
			top: i.y,
			width: OM,
			height: i.height
		}, s = fg(e.option);
		I([
			"right",
			"top",
			"width",
			"height"
		], function(e) {
			s[e] === "ph" && (s[e] = o[e]);
		});
		var c = sg(s, r);
		this._location = {
			x: c.x,
			y: c.y
		}, this._size = [c.width, c.height], this._orient === jM && this._size.reverse();
	}, t.prototype._positionGroup = function() {
		var e = this.group, t = this._location, n = this._orient, r = this.dataZoomModel.getFirstTargetAxisModel(), i = r && r.get("inverse"), a = this._displayables.sliderGroup, o = (this._dataShadowInfo || {}).otherAxisInverse;
		a.attr(n === AM && !i ? {
			scaleY: o ? 1 : -1,
			scaleX: 1
		} : n === AM && i ? {
			scaleY: o ? 1 : -1,
			scaleX: -1
		} : n === jM && !i ? {
			scaleY: o ? -1 : 1,
			scaleX: 1,
			rotation: Math.PI / 2
		} : {
			scaleY: o ? -1 : 1,
			scaleX: -1,
			rotation: Math.PI / 2
		});
		var s = e.getBoundingRect([a]), c = isNaN(s.x) ? 0 : s.x, l = isNaN(s.y) ? 0 : s.y;
		e.x = t.x - c, e.y = t.y - l, e.markRedraw();
	}, t.prototype._getViewExtent = function() {
		return [0, this._size[0]];
	}, t.prototype._renderBackground = function() {
		var e = this.dataZoomModel, t = this._size, n = this._displayables.sliderGroup, r = e.get("brushSelect");
		n.add(new EM({
			silent: !0,
			shape: {
				x: 0,
				y: 0,
				width: t[0],
				height: t[1]
			},
			style: { fill: e.get("backgroundColor") },
			z2: -40
		}));
		var i = new EM({
			shape: {
				x: 0,
				y: 0,
				width: t[0],
				height: t[1]
			},
			style: { fill: "transparent" },
			z2: 0,
			onclick: z(this._onClickPanel, this)
		}), a = this.api.getZr();
		r ? (i.on("mousedown", this._onBrushStart, this), i.cursor = "crosshair", a.on("mousemove", this._onBrush), a.on("mouseup", this._onBrushEnd)) : (a.off("mousemove", this._onBrush), a.off("mouseup", this._onBrushEnd)), n.add(i);
	}, t.prototype._renderDataShadow = function() {
		var e = this._dataShadowInfo = this._prepareDataShadowInfo();
		if (this._displayables.dataShadowSegs = [], !e) return;
		var t = this._size, n = this._shadowSize || [], r = e.series, i = r.getRawData(), a = r.getShadowDim && r.getShadowDim(), o = a && i.getDimensionInfo(a) ? r.getShadowDim() : e.otherDim;
		if (o == null) return;
		var s = this._shadowPolygonPts, c = this._shadowPolylinePts;
		if (i !== this._shadowData || o !== this._shadowDim || t[0] !== n[0] || t[1] !== n[1]) {
			var l = i.getDataExtent(e.thisDim), u = i.getDataExtent(o), d = (u[1] - u[0]) * .3;
			u = [u[0] - d, u[1] + d];
			var f = [0, t[1]], p = [0, t[0]], m = [[t[0], 0], [0, 0]], h = [], g = p[1] / Math.max(1, i.count() - 1), _ = t[0] / (l[1] - l[0]), v = e.thisAxis.type === "time", y = -g, b = Math.round(i.count() / t[0]), x;
			i.each([e.thisDim, o], function(e, t, n) {
				if (b > 0 && n % b) {
					v || (y += g);
					return;
				}
				y = v ? (+e - l[0]) * _ : y + g;
				var r = t == null || isNaN(t) || t === "", i = r ? 0 : co(t, u, f, !0);
				r && !x && n ? (m.push([m[m.length - 1][0], 0]), h.push([h[h.length - 1][0], 0])) : !r && x && (m.push([y, 0]), h.push([y, 0])), r || (m.push([y, i]), h.push([y, i])), x = r;
			}), s = this._shadowPolygonPts = m, c = this._shadowPolylinePts = h;
		}
		this._shadowData = i, this._shadowDim = o, this._shadowSize = [t[0], t[1]];
		var S = this.dataZoomModel;
		function C(e) {
			var t = S.getModel(e ? "selectedDataBackground" : "dataBackground"), n = new Ra(), r = new jf({
				shape: { points: s },
				segmentIgnoreThreshold: 1,
				style: t.getModel("areaStyle").getAreaStyle(),
				silent: !0,
				z2: -20
			}), i = new Nf({
				shape: { points: c },
				segmentIgnoreThreshold: 1,
				style: t.getModel("lineStyle").getLineStyle(),
				silent: !0,
				z2: -19
			});
			return n.add(r), n.add(i), n;
		}
		for (var w = 0; w < 3; w++) {
			var T = C(w === 1);
			this._displayables.sliderGroup.add(T), this._displayables.dataShadowSegs.push(T);
		}
	}, t.prototype._prepareDataShadowInfo = function() {
		var e = this.dataZoomModel, t = e.get("showDataShadow");
		if (t !== !1) {
			var n, r = this.ecModel;
			return e.eachTargetAxis(function(i, a) {
				I(e.getAxisProxy(i, a).getTargetSeriesModels(), function(e) {
					if (!n && !(t !== !0 && P(NM, e.get("type")) < 0)) {
						var o = r.getComponent(gj(i), a).axis, s = LM(i), c, l = e.coordinateSystem;
						s != null && l.getOtherAxis && (c = l.getOtherAxis(o).inverse), s = e.getData().mapDimension(s), n = {
							thisAxis: o,
							series: e,
							thisDim: e.getData().mapDimension(i),
							otherDim: s,
							otherAxisInverse: c
						};
					}
				}, this);
			}, this), n;
		}
	}, t.prototype._renderHandle = function() {
		var e = this.group, t = this._displayables, n = t.handles = [null, null], r = t.handleLabels = [null, null], i = this._displayables.sliderGroup, a = this._size, o = this.dataZoomModel, s = this.api, c = o.get("borderRadius") || 0, l = o.get("brushSelect"), u = t.filler = new EM({
			silent: l,
			style: { fill: o.get("fillerColor") },
			textConfig: { position: "inside" }
		});
		i.add(u), i.add(new EM({
			silent: !0,
			subPixelOptimize: !0,
			shape: {
				x: 0,
				y: 0,
				width: a[0],
				height: a[1],
				r: c
			},
			style: {
				stroke: o.get("dataBackgroundColor") || o.get("borderColor"),
				lineWidth: DM,
				fill: Q.color.transparent
			}
		})), I([0, 1], function(t) {
			var a = o.get("handleIcon");
			!Hb[a] && a.indexOf("path://") < 0 && a.indexOf("image://") < 0 && (a = "path://" + a);
			var s = Gb(a, -1, 0, 2, 2, null, !0);
			s.attr({
				cursor: RM(this._orient),
				draggable: !0,
				drift: z(this._onDragMove, this, t),
				ondragend: z(this._onDragEnd, this),
				onmouseover: z(this._onOverDataInfoTriggerArea, this, !0),
				onmouseout: z(this._onOverDataInfoTriggerArea, this, !1),
				z2: 5
			});
			var c = s.getBoundingRect(), l = o.get("handleSize");
			this._handleHeight = lo(l, this._size[1]), this._handleWidth = c.width / c.height * this._handleHeight, s.setStyle(o.getModel("handleStyle").getItemStyle()), s.style.strokeNoScale = !0, s.rectHover = !0, s.ensureState("emphasis").style = o.getModel(["emphasis", "handleStyle"]).getItemStyle(), Cd(s);
			var u = o.get("handleColor");
			u != null && (s.style.fill = u), i.add(n[t] = s);
			var d = o.getModel("textStyle"), f = (o.get("handleLabel") || {}).show || !1;
			e.add(r[t] = new nu({
				silent: !0,
				invisible: !f,
				style: pm(d, {
					x: 0,
					y: 0,
					text: "",
					verticalAlign: "middle",
					align: "center",
					fill: d.getTextColor(),
					font: d.getFont()
				}),
				z2: 10
			}));
		}, this);
		var d = u;
		if (l) {
			var f = lo(o.get("moveHandleSize"), a[1]), p = t.moveHandle = new Zl({
				style: o.getModel("moveHandleStyle").getItemStyle(),
				silent: !0,
				shape: {
					r: [
						0,
						0,
						2,
						2
					],
					y: a[1] - .5,
					height: f
				}
			}), m = f * .8, h = t.moveHandleIcon = Gb(o.get("moveHandleIcon"), -m / 2, -m / 2, m, m, Q.color.neutral00, !0);
			h.silent = !0, h.y = a[1] + f / 2 - .5, p.ensureState("emphasis").style = o.getModel(["emphasis", "moveHandleStyle"]).getItemStyle();
			var g = Math.min(a[1] / 2, Math.max(f, 10));
			d = t.moveZone = new Zl({
				invisible: !0,
				shape: {
					y: a[1] - g,
					height: f + g
				}
			}), d.on("mouseover", function() {
				s.enterEmphasis(p);
			}).on("mouseout", function() {
				s.leaveEmphasis(p);
			}), i.add(p), i.add(h), i.add(d);
		}
		d.attr({
			draggable: !0,
			cursor: "grab",
			drift: z(this._onActualMoveZoneDrift, this),
			ondragstart: z(this._onActualMoveZoneDragStart, this),
			ondragend: z(this._onActualMoveZoneDragEnd, this),
			onmouseover: z(this._onOverDataInfoTriggerArea, this, !0),
			onmouseout: z(this._onOverDataInfoTriggerArea, this, !1)
		});
	}, t.prototype._resetInterval = function() {
		var e = this._range = this.dataZoomModel.getPercentRange(), t = this._getViewExtent();
		this._handleEnds = [co(e[0], [0, 100], t, !0), co(e[1], [0, 100], t, !0)];
	}, t.prototype._updateInterval = function(e, t) {
		var n = this.dataZoomModel, r = this._handleEnds, i = this._getViewExtent(), a = n.findRepresentativeAxisProxy().getMinMaxSpan(), o = [0, 100];
		mA(t, r, i, n.get("zoomLock") ? "all" : e, a.minSpan == null ? null : co(a.minSpan, o, i, !0), a.maxSpan == null ? null : co(a.maxSpan, o, i, !0));
		var s = this._range, c = this._range = mo([co(r[0], i, o, !0), co(r[1], i, o, !0)]);
		return !s || s[0] !== c[0] || s[1] !== c[1];
	}, t.prototype._updateView = function(e) {
		var t = this._displayables, n = this._handleEnds, r = mo(n.slice()), i = this._size;
		I([0, 1], function(e) {
			var r = t.handles[e], a = this._handleHeight;
			r.attr({
				scaleX: a / 2,
				scaleY: a / 2,
				x: n[e] + (e ? -1 : 1),
				y: i[1] / 2 - a / 2
			});
		}, this), t.filler.setShape({
			x: r[0],
			y: 0,
			width: r[1] - r[0],
			height: i[1]
		});
		var a = {
			x: r[0],
			width: r[1] - r[0]
		};
		t.moveHandle && (t.moveHandle.setShape(a), t.moveZone.setShape(a), t.moveZone.getBoundingRect(), t.moveHandleIcon && t.moveHandleIcon.attr("x", a.x + a.width / 2));
		for (var o = t.dataShadowSegs, s = [
			0,
			r[0],
			r[1],
			i[0]
		], c = 0; c < o.length; c++) {
			var l = o[c], u = l.getClipPath();
			u || (u = new Zl(), l.setClipPath(u)), u.setShape({
				x: s[c],
				y: 0,
				width: s[c + 1] - s[c],
				height: i[1]
			});
		}
		this._updateDataInfo(e);
	}, t.prototype._updateDataInfo = function(e) {
		var t = this.dataZoomModel, n = this._displayables, r = n.handleLabels, i = this._orient, a = ["", ""];
		if (t.get("showDetail")) {
			var o = t.findRepresentativeAxisProxy(), s = o.getAxisModel().axis.scale;
			if (o) {
				var c = this._range, l;
				if (e) {
					var u = {
						start: c[0],
						end: c[1]
					}, d = Sj(t, o);
					if (d) {
						var f = d.calculateDataWindow(u).percentInverted;
						u = {
							start: f[0],
							end: f[1]
						};
					}
					l = o.calculateDataWindow(u);
				} else l = o.getWindow();
				a = [IM(t, 0, l, s), IM(t, 1, l, s)];
			}
		}
		var p = mo(this._handleEnds.slice());
		m.call(this, 0), m.call(this, 1);
		function m(e) {
			var t = jp(n.handles[e].parent, this.group), o = Np(e === 0 ? "right" : "left", t), s = this._handleWidth / 2 + MM, c = Mp([p[e] + (e === 0 ? -s : s), this._size[1] / 2], t);
			r[e].setStyle({
				x: c[0],
				y: c[1],
				verticalAlign: i === AM ? "middle" : o,
				align: i === AM ? o : "center",
				text: a[e]
			});
		}
	}, t.prototype._onOverDataInfoTriggerArea = function(e) {
		this._isOverDataInfoTriggerArea = e, this._showDataInfo(e);
	}, t.prototype._showDataInfo = function(e) {
		var t = (this.dataZoomModel.get("handleLabel") || {}).show || !1, n = this.dataZoomModel.getModel(["emphasis", "handleLabel"]).get("show") || !1, r = e || this._dragging ? n : t, i = this._displayables, a = i.handleLabels;
		a[0].attr("invisible", !r), a[1].attr("invisible", !r), i.moveHandle && this.api[r ? "enterEmphasis" : "leaveEmphasis"](i.moveHandle, 1);
	}, t.prototype._onActualMoveZoneDrift = function(e, t, n) {
		this.api.getZr().setCursorStyle("grabbing"), this._onDragMove("all", e, t, n);
	}, t.prototype._onActualMoveZoneDragStart = function(e) {
		e.target.attr("cursor", "grabbing"), this._showDataInfo(!0);
	}, t.prototype._onActualMoveZoneDragEnd = function(e) {
		e.target.attr("cursor", "grab"), this._onDragEnd();
	}, t.prototype._onDragMove = function(e, t, n, r) {
		this._dragging = !0, Ct(r.event);
		var i = this._displayables.sliderGroup.getLocalTransform(), a = Mp([t, n], i, !0), o = this._updateInterval(e, a[0]), s = this.dataZoomModel.get("realtime");
		this._updateView(!s), o && s && this._dispatchZoomAction(!0);
	}, t.prototype._onDragEnd = function() {
		this._dragging = !1, this._isOverDataInfoTriggerArea || this._showDataInfo(!1), !this.dataZoomModel.get("realtime") && this._dispatchZoomAction(!1);
	}, t.prototype._onClickPanel = function(e) {
		var t = this._size, n = this._displayables.sliderGroup.transformCoordToLocal(e.offsetX, e.offsetY);
		if (!(n[0] < 0 || n[0] > t[0] || n[1] < 0 || n[1] > t[1])) {
			var r = this._handleEnds, i = (r[0] + r[1]) / 2, a = this._updateInterval("all", n[0] - i);
			this._updateView(), a && this._dispatchZoomAction(!1);
		}
	}, t.prototype._onBrushStart = function(e) {
		var t = e.offsetX, n = e.offsetY;
		this._brushStart = new Lt(t, n), this._brushing = !0, this._brushStartTime = +/* @__PURE__ */ new Date();
	}, t.prototype._onBrushEnd = function(e) {
		if (this._brushing) {
			var t = this._displayables.brushRect;
			if (this._brushing = !1, t) {
				t.attr("ignore", !0);
				var n = t.shape;
				if (!(+/* @__PURE__ */ new Date() - this._brushStartTime < 200 && Math.abs(n.width) < 5)) {
					var r = this._getViewExtent(), i = [0, 100], a = this._handleEnds = [n.x, n.x + n.width], o = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
					mA(0, a, r, 0, o.minSpan == null ? null : co(o.minSpan, i, r, !0), o.maxSpan == null ? null : co(o.maxSpan, i, r, !0)), this._range = mo([co(a[0], r, i, !0), co(a[1], r, i, !0)]), this._updateView(), this._dispatchZoomAction(!1);
				}
			}
		}
	}, t.prototype._onBrush = function(e) {
		this._brushing && (Ct(e.event), this._updateBrushRect(e.offsetX, e.offsetY));
	}, t.prototype._updateBrushRect = function(e, t) {
		var n = this._displayables, r = this.dataZoomModel, i = n.brushRect;
		i || (i = n.brushRect = new EM({
			silent: !0,
			style: r.getModel("brushStyle").getItemStyle()
		}), n.sliderGroup.add(i)), i.attr("ignore", !1);
		var a = this._brushStart, o = this._displayables.sliderGroup, s = o.transformCoordToLocal(e, t), c = o.transformCoordToLocal(a.x, a.y), l = this._size;
		s[0] = Math.max(Math.min(l[0], s[0]), 0), i.setShape({
			x: c[0],
			y: 0,
			width: s[0] - c[0],
			height: l[1]
		});
	}, t.prototype._dispatchZoomAction = function(e) {
		var t = this._range;
		this.api.dispatchAction({
			type: "dataZoom",
			from: this.uid,
			dataZoomId: this.dataZoomModel.id,
			animation: e ? PM : null,
			start: t[0],
			end: t[1]
		});
	}, t.prototype._findCoordRect = function() {
		var e, t = vj(this.dataZoomModel).infoList;
		if (!e && t.length) {
			var n = t[0].model.coordinateSystem;
			e = n.getRect && n.getRect();
		}
		if (!e) {
			var r = this.api.getWidth(), i = this.api.getHeight();
			e = {
				x: r * .2,
				y: i * .2,
				width: r * .6,
				height: i * .6
			};
		}
		return e;
	}, t.type = "dataZoom.slider", t;
}(Ej);
function IM(e, t, n, r) {
	var i = e.get("labelFormatter"), a = e.get("labelPrecision");
	(a == null || a === "auto") && (a = n.valuePrecision);
	var o = n.value[t], s = o == null || isNaN(o) ? "" : jw(r) || kw(r) ? r.getLabel({ value: Math.round(o) }) : isFinite(a) ? Y(o, a, !0) : o + "";
	return H(i) ? i(o, s) : U(i) ? i.replace("{value}", s) : s;
}
function LM(e) {
	return {
		x: "y",
		y: "x",
		radius: "angle",
		angle: "radius"
	}[e];
}
function RM(e) {
	return e === "vertical" ? "ns-resize" : "ew-resize";
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/installDataZoomSlider.js
function zM(e) {
	e.registerComponentModel(TM), e.registerComponentView(FM), jj(e);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/dataZoom/install.js
function BM(e) {
	pE(wM), pE(zM);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/visual/aria.js
var VM = {
	label: { enabled: !0 },
	decal: { show: !1 }
}, HM = X(), UM = X(), WM = Fs(GM);
function GM(e, t) {
	var n = e.getModel("aria");
	if (!n.get("enabled")) return;
	var r = UM(e).scope || (UM(e).scope = {}), i = A(VM);
	j(i.label, e.getLocaleModel().get("aria"), !1), j(n.option, i, !1), a(), o();
	function a() {
		if (n.getModel("decal").get("show")) {
			var t = K();
			e.eachSeries(function(e) {
				e.isColorBySeries() || (HM(e).scope = t.get(e.type) || t.set(e.type, {}));
			}), e.eachSeries(function(t) {
				if (H(t.enableAriaDecal)) {
					t.enableAriaDecal();
					return;
				}
				var n = t.getData();
				if (t.isColorBySeries()) {
					var i = Rg(t.ecModel, t.name, r, e.getSeriesCount()), a = n.getVisual("decal");
					n.setVisual("decal", u(a, i));
				} else {
					var o = t.getRawData(), s = {}, c = HM(t).scope;
					n.each(function(e) {
						var t = n.getRawIndex(e);
						s[t] = e;
					});
					var l = o.count();
					o.each(function(e) {
						var r = s[e], i = o.getName(e) || e + "", a = Rg(t.ecModel, i, c, l), d = n.getItemVisual(r, "decal");
						n.setItemVisual(r, "decal", u(d, a));
					});
				}
				function u(e, t) {
					var n = e ? M(M({}, t), e) : t;
					return n.dirty = !0, n;
				}
			});
		}
	}
	function o() {
		var r = t.getZr().dom;
		if (r) {
			var i = e.getLocaleModel().get("aria"), a = n.getModel("label");
			if (a.option = N(a.option, i), a.get("enabled")) {
				if (r.setAttribute("role", "img"), a.get("description")) {
					r.setAttribute("aria-label", a.get("description"));
					return;
				}
				var o = e.getSeriesCount(), u = a.get(["data", "maxCount"]) || 10, d = a.get(["series", "maxCount"]) || 10, f = Math.min(o, d), p;
				if (!(o < 1)) {
					var m = c();
					p = m ? s(a.get(["general", "withTitle"]), { title: m }) : a.get(["general", "withoutTitle"]);
					var h = [], g = o > 1 ? a.get([
						"series",
						"multiple",
						"prefix"
					]) : a.get([
						"series",
						"single",
						"prefix"
					]);
					p += s(g, { seriesCount: o }), e.eachSeries(function(e, t) {
						if (t < f) {
							var n = void 0, r = e.get("name") ? "withName" : "withoutName";
							n = o > 1 ? a.get([
								"series",
								"multiple",
								r
							]) : a.get([
								"series",
								"single",
								r
							]), n = s(n, {
								seriesId: e.seriesIndex,
								seriesName: e.get("name"),
								seriesType: l(e.subType)
							});
							var i = e.getData();
							if (i.count() > u) {
								var c = a.get(["data", "partialData"]);
								n += s(c, { displayCnt: u });
							} else n += a.get(["data", "allData"]);
							for (var d = a.get([
								"data",
								"separator",
								"middle"
							]), p = a.get([
								"data",
								"separator",
								"end"
							]), m = a.get(["data", "excludeDimensionId"]), g = [], _ = 0; _ < i.count(); _++) if (_ < u) {
								var v = i.getName(_), y = m ? ie(i.getValues(_), function(e, t) {
									return P(m, t) === -1;
								}) : i.getValues(_), b = a.get(["data", v ? "withName" : "withoutName"]);
								g.push(s(b, {
									name: v,
									value: y.join(d)
								}));
							}
							n += g.join(d) + p, h.push(n);
						}
					});
					var _ = a.getModel([
						"series",
						"multiple",
						"separator"
					]), v = _.get("middle"), y = _.get("end");
					p += h.join(v) + y, r.setAttribute("aria-label", p);
				}
			}
		}
	}
	function s(e, t) {
		if (!U(e)) return e;
		var n = e;
		return I(t, function(e, t) {
			n = n.replace(RegExp("\\{\\s*" + t + "\\s*\\}", "g"), e);
		}), n;
	}
	function c() {
		var t = e.get("title");
		return t && t.length && (t = t[0]), t && t.text;
	}
	function l(t) {
		var n = e.getLocaleModel().get(["series", "typeNames"]);
		return n[t] || n.chart;
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/aria/preprocessor.js
function KM(e) {
	if (!(!e || !e.aria)) {
		var t = e.aria;
		t.show != null && (t.enabled = t.show), t.label = t.label || {}, I([
			"description",
			"general",
			"series",
			"data"
		], function(e) {
			t[e] != null && (t.label[e] = t[e]);
		});
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/component/aria/install.js
function qM(e) {
	e.registerPreprocessor(KM), e.registerVisual(e.PRIORITY.VISUAL.ARIA, WM);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/SVGPathRebuilder.js
var JM = Math.sin, YM = Math.cos, XM = Math.PI, ZM = Math.PI * 2, QM = 180 / XM, $M = function() {
	function e() {}
	return e.prototype.reset = function(e) {
		this._start = !0, this._d = [], this._str = "", this._p = 10 ** (e || 4);
	}, e.prototype.moveTo = function(e, t) {
		this._add("M", e, t);
	}, e.prototype.lineTo = function(e, t) {
		this._add("L", e, t);
	}, e.prototype.bezierCurveTo = function(e, t, n, r, i, a) {
		this._add("C", e, t, n, r, i, a);
	}, e.prototype.quadraticCurveTo = function(e, t, n, r) {
		this._add("Q", e, t, n, r);
	}, e.prototype.arc = function(e, t, n, r, i, a) {
		this.ellipse(e, t, n, n, 0, r, i, a);
	}, e.prototype.ellipse = function(e, t, n, r, i, a, o, s) {
		var c = o - a, l = !s, u = Math.abs(c), d = Ir(u - ZM) || (l ? c >= ZM : -c >= ZM), f = c > 0 ? c % ZM : c % ZM + ZM, p = !1;
		p = d ? !0 : Ir(u) ? !1 : f >= XM == !!l;
		var m = e + n * YM(a), h = t + r * JM(a);
		this._start && this._add("M", m, h);
		var g = Math.round(i * QM);
		if (d) {
			var _ = 1 / this._p, v = (l ? 1 : -1) * (ZM - _);
			this._add("A", n, r, g, 1, +l, e + n * YM(a + v), t + r * JM(a + v)), _ > .01 && this._add("A", n, r, g, 0, +l, m, h);
		} else {
			var y = e + n * YM(o), b = t + r * JM(o);
			this._add("A", n, r, g, +p, +l, y, b);
		}
	}, e.prototype.rect = function(e, t, n, r) {
		this._add("M", e, t), this._add("l", n, 0), this._add("l", 0, r), this._add("l", -n, 0), this._add("Z");
	}, e.prototype.closePath = function() {
		this._d.length > 0 && this._add("Z");
	}, e.prototype._add = function(e, t, n, r, i, a, o, s, c) {
		for (var l = [], u = this._p, d = 1; d < arguments.length; d++) {
			var f = arguments[d];
			if (isNaN(f)) {
				this._invalid = !0;
				return;
			}
			l.push(Math.round(f * u) / u);
		}
		this._d.push(e + l.join(" ")), this._start = e === "Z";
	}, e.prototype.generateStr = function() {
		this._str = this._invalid ? "" : this._d.join(""), this._d = [];
	}, e.prototype.getStr = function() {
		return this._str;
	}, e;
}(), eN = "none", tN = Math.round;
function nN(e) {
	var t = e.fill;
	return t != null && t !== eN;
}
function rN(e) {
	var t = e.stroke;
	return t != null && t !== eN;
}
var iN = [
	"lineCap",
	"miterLimit",
	"lineJoin"
], aN = L(iN, function(e) {
	return "stroke-" + e.toLowerCase();
});
function oN(e, t, n, r) {
	var i = t.opacity == null ? 1 : t.opacity;
	if (n instanceof Ul) {
		e("opacity", i);
		return;
	}
	if (nN(t)) {
		var a = Pr(t.fill);
		e("fill", a.color);
		var o = t.fillOpacity == null ? a.opacity * i : t.fillOpacity * a.opacity * i;
		(r || o < 1) && e("fill-opacity", o);
	} else e("fill", eN);
	if (rN(t)) {
		var s = Pr(t.stroke);
		e("stroke", s.color);
		var c = t.strokeNoScale ? n.getLineScale() : 1, l = c ? (t.lineWidth || 0) / c : 0, u = t.strokeOpacity == null ? s.opacity * i : t.strokeOpacity * s.opacity * i, d = t.strokeFirst;
		if ((r || l !== 1) && e("stroke-width", l), (r || d) && e("paint-order", d ? "stroke" : "fill"), (r || u < 1) && e("stroke-opacity", u), t.lineDash) {
			var f = nx(n), p = f[0], m = f[1];
			p && (m = tN(m || 0), e("stroke-dasharray", p.join(",")), (m || r) && e("stroke-dashoffset", m));
		} else r && e("stroke-dasharray", eN);
		for (var h = 0; h < iN.length; h++) {
			var g = iN[h];
			if (r || t[g] !== Pl[g]) {
				var _ = t[g] || Pl[g];
				_ && e(aN[h], _);
			}
		}
	} else r && e("stroke", eN);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/core.js
var sN = "http://www.w3.org/2000/svg", cN = "http://www.w3.org/1999/xlink", lN = "http://www.w3.org/2000/xmlns/", uN = "http://www.w3.org/XML/1998/namespace", dN = "ecmeta_";
function fN(e) {
	return document.createElementNS(sN, e);
}
function pN(e, t, n, r, i) {
	return {
		tag: e,
		attrs: n || {},
		children: r,
		text: i,
		key: t
	};
}
function mN(e, t) {
	var n = [];
	if (t) for (var r in t) {
		var i = t[r], a = r;
		i !== !1 && (i !== !0 && i != null && (a += "=\"" + i + "\""), n.push(a));
	}
	return "<" + e + " " + n.join(" ") + ">";
}
function hN(e) {
	return "</" + e + ">";
}
function gN(e, t) {
	t ||= {};
	var n = t.newline ? "\n" : "";
	function r(e) {
		var t = e.children, i = e.tag, a = e.attrs, o = e.text;
		return mN(i, a) + (i === "style" ? o || "" : ft(o)) + (t ? "" + n + L(t, function(e) {
			return r(e);
		}).join(n) + n : "") + hN(i);
	}
	return r(e);
}
function _N(e, t, n) {
	n ||= {};
	var r = n.newline ? "\n" : "", i = " {" + r, a = r + "}", o = L(R(e), function(t) {
		return t + i + L(R(e[t]), function(n) {
			return n + ":" + e[t][n] + ";";
		}).join(r) + a;
	}).join(r), s = L(R(t), function(e) {
		return "@keyframes " + e + i + L(R(t[e]), function(n) {
			return n + i + L(R(t[e][n]), function(r) {
				var i = t[e][n][r];
				return r === "d" && (i = "path(\"" + i + "\")"), r + ":" + i + ";";
			}).join(r) + a;
		}).join(r) + a;
	}).join(r);
	return !o && !s ? "" : [
		"<![CDATA[",
		o,
		s,
		"]]>"
	].join(r);
}
function vN(e) {
	return {
		zrId: e,
		shadowCache: {},
		patternCache: {},
		gradientCache: {},
		clipPathCache: {},
		defs: {},
		cssNodes: {},
		cssAnims: {},
		cssStyleCache: {},
		cssAnimIdx: 0,
		shadowIdx: 0,
		gradientIdx: 0,
		patternIdx: 0,
		clipPathIdx: 0
	};
}
function yN(e, t, n, r) {
	return pN("svg", "root", {
		width: e,
		height: t,
		xmlns: sN,
		"xmlns:xlink": cN,
		version: "1.1",
		baseProfile: "full",
		viewBox: r ? "0 0 " + e + " " + t : !1
	}, n);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/cssClassId.js
var bN = 0;
function xN() {
	return bN++;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/cssAnimation.js
var SN = {
	cubicIn: "0.32,0,0.67,0",
	cubicOut: "0.33,1,0.68,1",
	cubicInOut: "0.65,0,0.35,1",
	quadraticIn: "0.11,0,0.5,0",
	quadraticOut: "0.5,1,0.89,1",
	quadraticInOut: "0.45,0,0.55,1",
	quarticIn: "0.5,0,0.75,0",
	quarticOut: "0.25,1,0.5,1",
	quarticInOut: "0.76,0,0.24,1",
	quinticIn: "0.64,0,0.78,0",
	quinticOut: "0.22,1,0.36,1",
	quinticInOut: "0.83,0,0.17,1",
	sinusoidalIn: "0.12,0,0.39,0",
	sinusoidalOut: "0.61,1,0.88,1",
	sinusoidalInOut: "0.37,0,0.63,1",
	exponentialIn: "0.7,0,0.84,0",
	exponentialOut: "0.16,1,0.3,1",
	exponentialInOut: "0.87,0,0.13,1",
	circularIn: "0.55,0,1,0.45",
	circularOut: "0,0.55,0.45,1",
	circularInOut: "0.85,0,0.15,1"
}, CN = "transform-origin";
function wN(e, t, n) {
	var r = M({}, e.shape);
	M(r, t), e.buildPath(n, r);
	var i = new $M();
	return i.reset(Zr(e)), n.rebuildPath(i, 1), i.generateStr(), i.getStr();
}
function TN(e, t) {
	var n = t.originX, r = t.originY;
	(n || r) && (e[CN] = n + "px " + r + "px");
}
var EN = {
	fill: "fill",
	opacity: "opacity",
	lineWidth: "stroke-width",
	lineDashOffset: "stroke-dashoffset"
};
function DN(e, t) {
	var n = t.zrId + "-ani-" + t.cssAnimIdx++;
	return t.cssAnims[n] = e, n;
}
function ON(e, t, n) {
	var r = e.shape.paths, i = {}, a, o;
	if (I(r, function(e) {
		var t = vN(n.zrId);
		t.animation = !0, AN(e, {}, t, !0);
		var r = t.cssAnims, s = t.cssNodes, c = R(r), l = c.length;
		if (l) {
			o = c[l - 1];
			var u = r[o];
			for (var d in u) {
				var f = u[d];
				i[d] = i[d] || { d: "" }, i[d].d += f.d || "";
			}
			for (var p in s) {
				var m = s[p].animation;
				m.indexOf(o) >= 0 && (a = m);
			}
		}
	}), a) {
		t.d = !1;
		var s = DN(i, n);
		return a.replace(o, s);
	}
}
function kN(e) {
	return U(e) ? SN[e] ? "cubic-bezier(" + SN[e] + ")" : ar(e) ? e : "" : "";
}
function AN(e, t, n, r) {
	var i = e.animators, a = i.length, o = [];
	if (e instanceof Uf) {
		var s = ON(e, t, n);
		if (s) o.push(s);
		else if (!a) return;
	} else if (!a) return;
	for (var c = {}, l = 0; l < a; l++) {
		var u = i[l], d = [u.getMaxTime() / 1e3 + "s"], f = kN(u.getClip().easing), p = u.getDelay();
		f ? d.push(f) : d.push("linear"), p && d.push(p / 1e3 + "s"), u.getLoop() && d.push("infinite");
		var m = d.join(" ");
		c[m] = c[m] || [m, []], c[m][1].push(u);
	}
	function h(i) {
		var a = i[1], o = a.length, s = {}, c = {}, l = {}, u = "animation-timing-function";
		function d(e, t, n) {
			for (var r = e.getTracks(), i = e.getMaxTime(), a = 0; a < r.length; a++) {
				var o = r[a];
				if (o.needsAnimate()) {
					var s = o.keyframes, c = o.propName;
					if (n && (c = n(c)), c) for (var l = 0; l < s.length; l++) {
						var d = s[l], f = Math.round(d.time / i * 100) + "%", p = kN(d.easing), m = d.rawValue;
						(U(m) || ce(m)) && (t[f] = t[f] || {}, t[f][c] = d.rawValue, p && (t[f][u] = p));
					}
				}
			}
		}
		for (var f = 0; f < o; f++) {
			var p = a[f], m = p.targetName;
			m ? m === "shape" && d(p, c) : !r && d(p, s);
		}
		for (var h in s) {
			var g = {};
			oa(g, e), M(g, s[h]);
			var _ = Qr(g), v = s[h][u];
			l[h] = _ ? { transform: _ } : {}, TN(l[h], g), v && (l[h][u] = v);
		}
		var y, b = !0;
		for (var h in c) {
			l[h] = l[h] || {};
			var x = !y, v = c[h][u];
			x && (y = new fl());
			var S = y.len();
			y.reset(), l[h].d = wN(e, c[h], y);
			var C = y.len();
			if (!x && S !== C) {
				b = !1;
				break;
			}
			v && (l[h][u] = v);
		}
		if (!b) for (var h in l) delete l[h].d;
		if (!r) for (var f = 0; f < o; f++) {
			var p = a[f], m = p.targetName;
			m === "style" && d(p, l, function(e) {
				return EN[e];
			});
		}
		for (var w = R(l), T = !0, E, f = 1; f < w.length; f++) {
			var D = w[f - 1], O = w[f];
			if (l[D][CN] !== l[O][CN]) {
				T = !1;
				break;
			}
			E = l[D][CN];
		}
		if (T && E) {
			for (var h in l) l[h][CN] && delete l[h][CN];
			t[CN] = E;
		}
		if (ie(w, function(e) {
			return R(l[e]).length > 0;
		}).length) return DN(l, n) + " " + i[0] + " both";
	}
	for (var g in c) {
		var s = h(c[g]);
		s && o.push(s);
	}
	if (o.length) {
		var _ = n.zrId + "-cls-" + xN();
		n.cssNodes["." + _] = { animation: o.join(",") }, t.class = _;
	}
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/cssEmphasis.js
function jN(e, t, n) {
	if (!e.ignore) if (e.isSilent()) {
		var r = { "pointer-events": "none" };
		MN(r, t, n, !0);
	} else {
		var i = e.states.emphasis && e.states.emphasis.style ? e.states.emphasis.style : {}, a = i.fill;
		if (!a) {
			var o = e.style && e.style.fill, s = e.states.select && e.states.select.style && e.states.select.style.fill, c = e.currentStates.indexOf("select") >= 0 && s || o;
			c && (a = Mr(c));
		}
		var l = i.lineWidth;
		if (l) {
			var u = !i.strokeNoScale && e.transform ? e.transform[0] : 1;
			l /= u;
		}
		var r = { cursor: "pointer" };
		a && (r.fill = a), i.stroke && (r.stroke = i.stroke), l && (r["stroke-width"] = l), MN(r, t, n, !0);
	}
}
function MN(e, t, n, r) {
	var i = JSON.stringify(e), a = n.cssStyleCache[i];
	a || (a = n.zrId + "-cls-" + xN(), n.cssStyleCache[i] = a, n.cssNodes["." + a + (r ? ":hover" : "")] = e), t.class = t.class ? t.class + " " + a : a;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/graphic.js
var NN = Math.round;
function PN(e) {
	return e && U(e.src);
}
function FN(e) {
	return e && H(e.toDataURL);
}
function IN(e, t, n, r) {
	oN(function(i, a) {
		var o = i === "fill" || i === "stroke";
		o && Yr(a) ? ZN(t, e, i, r) : o && Kr(a) ? QN(n, e, i, r) : e[i] = a, o && r.ssr && a === "none" && (e["pointer-events"] = "visible");
	}, t, n, !1), XN(n, e, r);
}
function LN(e, t) {
	var n = qa(t);
	n && (n.each(function(t, n) {
		t != null && (e[("ecmeta_" + n).toLowerCase()] = t + "");
	}), t.isSilent() && (e[dN + "silent"] = "true"));
}
function RN(e) {
	return Ir(e[0] - 1) && Ir(e[1]) && Ir(e[2]) && Ir(e[3] - 1);
}
function zN(e) {
	return Ir(e[4]) && Ir(e[5]);
}
function BN(e, t, n) {
	if (t && !(zN(t) && RN(t))) {
		var r = n ? 10 : 1e4;
		e.transform = RN(t) ? "translate(" + NN(t[4] * r) / r + " " + NN(t[5] * r) / r + ")" : zr(t);
	}
}
function VN(e, t, n) {
	for (var r = e.points, i = [], a = 0; a < r.length; a++) i.push(NN(r[a][0] * n) / n), i.push(NN(r[a][1] * n) / n);
	t.points = i.join(" ");
}
function HN(e) {
	return !e.smooth;
}
function UN(e) {
	var t = L(e, function(e) {
		return typeof e == "string" ? [e, e] : e;
	});
	return function(e, n, r) {
		for (var i = 0; i < t.length; i++) {
			var a = t[i], o = e[a[0]];
			o != null && (n[a[1]] = NN(o * r) / r);
		}
	};
}
var WN = {
	circle: [UN([
		"cx",
		"cy",
		"r"
	])],
	polyline: [VN, HN],
	polygon: [VN, HN]
};
function GN(e) {
	for (var t = e.animators, n = 0; n < t.length; n++) if (t[n].targetName === "shape") return !0;
	return !1;
}
function KN(e, t) {
	var n = e.style, r = e.shape, i = WN[e.type], a = {}, o = t.animation, s = "path", c = e.style.strokePercent, l = t.compress && Zr(e) || 4;
	if (i && !t.willUpdate && !(i[1] && !i[1](r)) && !(o && GN(e)) && !(c < 1)) {
		s = e.type;
		var u = 10 ** l;
		i[0](r, a, u);
	} else {
		var d = !e.path || e.shapeChanged();
		e.path || e.createPathProxy();
		var f = e.path;
		d && (f.beginPath(), e.buildPath(f, e.shape), e.pathUpdated());
		var p = f.getVersion(), m = e, h = m.__svgPathBuilder;
		(m.__svgPathVersion !== p || !h || c !== m.__svgPathStrokePercent) && (h ||= m.__svgPathBuilder = new $M(), h.reset(l), f.rebuildPath(h, c), h.generateStr(), m.__svgPathVersion = p, m.__svgPathStrokePercent = c), a.d = h.getStr();
	}
	return BN(a, e.transform), IN(a, n, e, t), LN(a, e), t.animation && AN(e, a, t), t.emphasis && jN(e, a, t), pN(s, e.id + "", a);
}
function qN(e, t) {
	var n = e.style, r = n.image;
	if (r && !U(r) && (PN(r) ? r = r.src : FN(r) && (r = r.toDataURL())), r) {
		var i = n.x || 0, a = n.y || 0, o = n.width, s = n.height, c = {
			href: r,
			width: o,
			height: s
		};
		return i && (c.x = i), a && (c.y = a), BN(c, e.transform), IN(c, n, e, t), LN(c, e), t.animation && AN(e, c, t), pN("image", e.id + "", c);
	}
}
function JN(e, t) {
	var n = e.style, r = n.text;
	if (r != null && (r += ""), !(!r || isNaN(n.x) || isNaN(n.y))) {
		var i = n.font || "12px sans-serif", a = n.x || 0, o = Vr(n.y || 0, va(i), n.textBaseline), s = {
			"dominant-baseline": "central",
			"text-anchor": Br[n.textAlign] || n.textAlign
		};
		if (cu(n)) {
			var c = "", l = n.fontStyle, u = ou(n.fontSize);
			if (!parseFloat(u)) return;
			var d = n.fontFamily || "sans-serif", f = n.fontWeight;
			c += "font-size:" + u + ";font-family:" + d + ";", l && l !== "normal" && (c += "font-style:" + l + ";"), f && f !== "normal" && (c += "font-weight:" + f + ";"), s.style = c;
		} else s.style = "font: " + i;
		return r.match(/\s/) && (s["xml:space"] = "preserve"), a && (s.x = a), o && (s.y = o), BN(s, e.transform), IN(s, n, e, t), LN(s, e), t.animation && AN(e, s, t), pN("text", e.id + "", s, void 0, r);
	}
}
function YN(e, t) {
	if (e instanceof Ll) return KN(e, t);
	if (e instanceof Ul) return qN(e, t);
	if (e instanceof zl) return JN(e, t);
}
function XN(e, t, n) {
	var r = e.style;
	if (Hr(r)) {
		var i = Ur(e), a = n.shadowCache, o = a[i];
		if (!o) {
			var s = e.getGlobalScale(), c = s[0], l = s[1];
			if (!c || !l) return;
			var u = r.shadowOffsetX || 0, d = r.shadowOffsetY || 0, f = r.shadowBlur, p = Pr(r.shadowColor), m = p.opacity, h = p.color, g = f / 2 / c, _ = f / 2 / l, v = g + " " + _;
			o = n.zrId + "-s" + n.shadowIdx++, n.defs[o] = pN("filter", o, {
				id: o,
				x: "-100%",
				y: "-100%",
				width: "300%",
				height: "300%"
			}, [pN("feDropShadow", "", {
				dx: u / c,
				dy: d / l,
				stdDeviation: v,
				"flood-color": h,
				"flood-opacity": m
			})]), a[i] = o;
		}
		t.filter = Xr(o);
	}
}
function ZN(e, t, n, r) {
	var i = e[n], a, o = { gradientUnits: i.global ? "userSpaceOnUse" : "objectBoundingBox" };
	if (qr(i)) a = "linearGradient", o.x1 = i.x, o.y1 = i.y, o.x2 = i.x2, o.y2 = i.y2;
	else if (Jr(i)) a = "radialGradient", o.cx = G(i.x, .5), o.cy = G(i.y, .5), o.r = G(i.r, .5);
	else return;
	for (var s = i.colorStops, c = [], l = 0, u = s.length; l < u; ++l) {
		var d = Rr(s[l].offset) * 100 + "%", f = s[l].color, p = Pr(f), m = p.color, h = p.opacity, g = { offset: d };
		g["stop-color"] = m, h < 1 && (g["stop-opacity"] = h), c.push(pN("stop", l + "", g));
	}
	var _ = gN(pN(a, "", o, c)), v = r.gradientCache, y = v[_];
	y || (y = r.zrId + "-g" + r.gradientIdx++, v[_] = y, o.id = y, r.defs[y] = pN(a, y, o, c)), t[n] = Xr(y);
}
function QN(e, t, n, r) {
	var i = e.style[n], a = e.getBoundingRect(), o = {}, s = i.repeat, c = s === "no-repeat", l = s === "repeat-x", u = s === "repeat-y", d;
	if (Wr(i)) {
		var f = i.imageWidth, p = i.imageHeight, m = void 0, h = i.image;
		if (U(h) ? m = h : PN(h) ? m = h.src : FN(h) && (m = h.toDataURL()), typeof Image > "u") {
			var g = "Image width/height must been given explictly in svg-ssr renderer.";
			ve(f, g), ve(p, g);
		} else if (f == null || p == null) {
			var _ = function(e, t) {
				if (e) {
					var n = e.elm, r = f || t.width, i = p || t.height;
					e.tag === "pattern" && (l ? (i = 1, r /= a.width) : u && (r = 1, i /= a.height)), e.attrs.width = r, e.attrs.height = i, n && (n.setAttribute("width", r), n.setAttribute("height", i));
				}
			}, v = tc(m, null, e, function(e) {
				c || _(S, e), _(d, e);
			});
			v && v.width && v.height && (f ||= v.width, p ||= v.height);
		}
		d = pN("image", "img", {
			href: m,
			width: f,
			height: p
		}), o.width = f, o.height = p;
	} else i.svgElement && (d = A(i.svgElement), o.width = i.svgWidth, o.height = i.svgHeight);
	if (d) {
		var y, b;
		c ? y = b = 1 : l ? (b = 1, y = o.width / a.width) : u ? (y = 1, b = o.height / a.height) : o.patternUnits = "userSpaceOnUse", y != null && !isNaN(y) && (o.width = y), b != null && !isNaN(b) && (o.height = b);
		var x = Qr(i);
		x && (o.patternTransform = x);
		var S = pN("pattern", "", o, [d]), C = gN(S), w = r.patternCache, T = w[C];
		T || (T = r.zrId + "-p" + r.patternIdx++, w[C] = T, o.id = T, S = r.defs[T] = pN("pattern", T, o, [d])), t[n] = Xr(T);
	}
}
function $N(e, t, n) {
	var r = n.clipPathCache, i = n.defs, a = r[e.id];
	if (!a) {
		a = n.zrId + "-c" + n.clipPathIdx++;
		var o = { id: a };
		r[e.id] = a, i[a] = pN("clipPath", a, o, [KN(e, n)]);
	}
	t["clip-path"] = Xr(a);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/domapi.js
function eP(e) {
	return document.createTextNode(e);
}
function tP(e, t, n) {
	e.insertBefore(t, n);
}
function nP(e, t) {
	e.removeChild(t);
}
function rP(e, t) {
	e.appendChild(t);
}
function iP(e) {
	return e.parentNode;
}
function aP(e) {
	return e.nextSibling;
}
function oP(e, t) {
	e.textContent = t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/patch.js
var sP = 58, cP = 120, lP = pN("", "");
function uP(e) {
	return e === void 0;
}
function dP(e) {
	return e !== void 0;
}
function fP(e, t, n) {
	for (var r = {}, i = t; i <= n; ++i) {
		var a = e[i].key;
		a !== void 0 && (r[a] = i);
	}
	return r;
}
function pP(e, t) {
	var n = e.key === t.key;
	return e.tag === t.tag && n;
}
function mP(e) {
	var t, n = e.children, r = e.tag;
	if (dP(r)) {
		var i = e.elm = fN(r);
		if (_P(lP, e), V(n)) for (t = 0; t < n.length; ++t) {
			var a = n[t];
			a != null && rP(i, mP(a));
		}
		else dP(e.text) && !W(e.text) && rP(i, eP(e.text));
	} else e.elm = eP(e.text);
	return e.elm;
}
function hP(e, t, n, r, i) {
	for (; r <= i; ++r) {
		var a = n[r];
		a != null && tP(e, mP(a), t);
	}
}
function gP(e, t, n, r) {
	for (; n <= r; ++n) {
		var i = t[n];
		i != null && (dP(i.tag) ? nP(iP(i.elm), i.elm) : nP(e, i.elm));
	}
}
function _P(e, t) {
	var n, r = t.elm, i = e && e.attrs || {}, a = t.attrs || {};
	if (i !== a) {
		for (n in a) {
			var o = a[n];
			i[n] !== o && (o === !0 ? r.setAttribute(n, "") : o === !1 ? r.removeAttribute(n) : n === "style" ? r.style.cssText = o : n.charCodeAt(0) === cP ? n === "xmlns:xlink" || n === "xmlns" ? r.setAttributeNS(lN, n, o) : n.charCodeAt(3) === sP ? r.setAttributeNS(uN, n, o) : n.charCodeAt(5) === sP ? r.setAttributeNS(cN, n, o) : r.setAttribute(n, o) : r.setAttribute(n, o));
		}
		for (n in i) n in a || r.removeAttribute(n);
	}
}
function vP(e, t, n) {
	for (var r = 0, i = 0, a = t.length - 1, o = t[0], s = t[a], c = n.length - 1, l = n[0], u = n[c], d, f, p, m; r <= a && i <= c;) o == null ? o = t[++r] : s == null ? s = t[--a] : l == null ? l = n[++i] : u == null ? u = n[--c] : pP(o, l) ? (yP(o, l), o = t[++r], l = n[++i]) : pP(s, u) ? (yP(s, u), s = t[--a], u = n[--c]) : pP(o, u) ? (yP(o, u), tP(e, o.elm, aP(s.elm)), o = t[++r], u = n[--c]) : pP(s, l) ? (yP(s, l), tP(e, s.elm, o.elm), s = t[--a], l = n[++i]) : (uP(d) && (d = fP(t, r, a)), f = d[l.key], uP(f) ? tP(e, mP(l), o.elm) : (p = t[f], p.tag === l.tag ? (yP(p, l), t[f] = void 0, tP(e, p.elm, o.elm)) : tP(e, mP(l), o.elm)), l = n[++i]);
	(r <= a || i <= c) && (r > a ? (m = n[c + 1] == null ? null : n[c + 1].elm, hP(e, m, n, i, c)) : gP(e, t, r, a));
}
function yP(e, t) {
	var n = t.elm = e.elm, r = e.children, i = t.children;
	e !== t && (_P(e, t), uP(t.text) ? dP(r) && dP(i) ? r !== i && vP(n, r, i) : dP(i) ? (dP(e.text) && oP(n, ""), hP(n, null, i, 0, i.length - 1)) : dP(r) ? gP(n, r, 0, r.length - 1) : dP(e.text) && oP(n, "") : e.text !== t.text && (dP(r) && gP(n, r, 0, r.length - 1), oP(n, t.text)));
}
function bP(e, t) {
	if (pP(e, t)) yP(e, t);
	else {
		var n = e.elm, r = iP(n);
		mP(t), r !== null && (tP(r, t.elm, aP(n)), gP(r, [e], 0, 0));
	}
	return t;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/zrender/lib/svg/Painter.js
var xP = 0, SP = function() {
	function e(e, t, n) {
		if (this.type = "svg", this.configLayer = CP("configLayer"), this.storage = t, this._opts = n = M({}, n), this.root = e, this._id = "zr" + xP++, this._oldVNode = yN(n.width, n.height), e && !n.ssr) {
			var r = this._viewport = document.createElement("div");
			r.style.cssText = "position:relative;overflow:hidden";
			var i = this._svgDom = this._oldVNode.elm = fN("svg");
			_P(null, this._oldVNode), r.appendChild(i), e.appendChild(r);
		}
		this.resize(n.width, n.height);
	}
	return e.prototype.getType = function() {
		return this.type;
	}, e.prototype.getViewportRoot = function() {
		return this._viewport;
	}, e.prototype.getViewportRootOffset = function() {
		var e = this.getViewportRoot();
		if (e) return {
			offsetLeft: e.offsetLeft || 0,
			offsetTop: e.offsetTop || 0
		};
	}, e.prototype.getSvgDom = function() {
		return this._svgDom;
	}, e.prototype.refresh = function() {
		if (this.root) {
			var e = this.renderToVNode({ willUpdate: !0 });
			e.attrs.style = "position:absolute;left:0;top:0;user-select:none", bP(this._oldVNode, e), this._oldVNode = e;
		}
	}, e.prototype.renderOneToVNode = function(e) {
		return YN(e, vN(this._id));
	}, e.prototype.renderToVNode = function(e) {
		e ||= {};
		var t = this.storage.getDisplayList(!0), n = this._width, r = this._height, i = vN(this._id);
		i.animation = e.animation, i.willUpdate = e.willUpdate, i.compress = e.compress, i.emphasis = e.emphasis, i.ssr = this._opts.ssr;
		var a = [], o = this._bgVNode = wP(n, r, this._backgroundColor, i);
		o && a.push(o);
		var s = e.compress ? null : this._mainVNode = pN("g", "main", {}, []);
		this._paintList(t, i, s ? s.children : a), s && a.push(s);
		var c = L(R(i.defs), function(e) {
			return i.defs[e];
		});
		if (c.length && a.push(pN("defs", "defs", {}, c)), e.animation) {
			var l = _N(i.cssNodes, i.cssAnims, { newline: !0 });
			if (l) {
				var u = pN("style", "stl", {}, [], l);
				a.push(u);
			}
		}
		return yN(n, r, a, e.useViewBox);
	}, e.prototype.renderToString = function(e) {
		return e ||= {}, gN(this.renderToVNode({
			animation: G(e.cssAnimation, !0),
			emphasis: G(e.cssEmphasis, !0),
			willUpdate: !1,
			compress: !0,
			useViewBox: G(e.useViewBox, !0)
		}), { newline: !0 });
	}, e.prototype.setBackgroundColor = function(e) {
		this._backgroundColor = e;
	}, e.prototype.getSvgRoot = function() {
		return this._mainVNode && this._mainVNode.elm;
	}, e.prototype._paintList = function(e, t, n) {
		for (var r = e.length, i = [], a = 0, o, s, c = 0, l = 0; l < r; l++) {
			var u = e[l];
			if (!u.invisible) {
				var d = u.__clipPaths, f = d && d.length || 0, p = s && s.length || 0, m = void 0;
				for (m = Math.max(f - 1, p - 1); m >= 0 && !(d && s && d[m] === s[m]); m--);
				for (var h = p - 1; h > m; h--) a--, o = i[a - 1];
				for (var g = m + 1; g < f; g++) {
					var _ = {};
					$N(d[g], _, t);
					var v = pN("g", "clip-g-" + c++, _, []);
					(o ? o.children : n).push(v), i[a++] = v, o = v;
				}
				s = d;
				var y = YN(u, t);
				y && (o ? o.children : n).push(y);
			}
		}
	}, e.prototype.resize = function(e, t) {
		var n = this._opts, r = this.root, i = this._viewport;
		if (e != null && (n.width = e), t != null && (n.height = t), r && i && (i.style.display = "none", e = ex(r, 0, n), t = ex(r, 1, n), i.style.display = ""), this._width !== e || this._height !== t) {
			if (this._width = e, this._height = t, i) {
				var a = i.style;
				a.width = e + "px", a.height = t + "px";
			}
			if (Kr(this._backgroundColor)) this.refresh();
			else {
				var o = this._svgDom;
				o && (o.setAttribute("width", e), o.setAttribute("height", t));
				var s = this._bgVNode && this._bgVNode.elm;
				s && (s.setAttribute("width", e), s.setAttribute("height", t));
			}
		}
	}, e.prototype.getWidth = function() {
		return this._width;
	}, e.prototype.getHeight = function() {
		return this._height;
	}, e.prototype.dispose = function() {
		this.root && (this.root.innerHTML = ""), this._svgDom = this._viewport = this.storage = this._oldVNode = this._bgVNode = this._mainVNode = null;
	}, e.prototype.clear = function() {
		this._svgDom && (this._svgDom.innerHTML = null), this._oldVNode = null;
	}, e.prototype.toDataURL = function(e) {
		var t = this.renderToString(), n = "data:image/svg+xml;";
		return e ? (t = $r(t), t && n + "base64," + t) : n + "charset=UTF-8," + encodeURIComponent(t);
	}, e;
}();
function CP(e) {
	return function() {};
}
function wP(e, t, n, r) {
	var i;
	if (n && n !== "none") if (i = pN("rect", "bg", {
		width: e,
		height: t,
		x: "0",
		y: "0"
	}), Yr(n)) ZN({ fill: n }, i.attrs, "fill", r);
	else if (Kr(n)) QN({
		style: { fill: n },
		dirty: Ae,
		getBoundingRect: function() {
			return {
				width: e,
				height: t
			};
		}
	}, i.attrs, "fill", r);
	else {
		var a = Pr(n), o = a.color, s = a.opacity;
		i.attrs.fill = o, s < 1 && (i.attrs["fill-opacity"] = s);
	}
	return i;
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/node_modules/echarts/lib/renderer/installSVGRenderer.js
function TP(e) {
	e.registerPainter("svg", SP);
}
//#endregion
//#region D:/Development/PycharmProjects/PythonProject6/site/browser/TrendChart.tsx
var EP = t(), DP = n();
pE([
	nO,
	$k,
	dj,
	lM,
	BM,
	qM,
	TP
]);
function OP({ series: e }) {
	let t = (0, EP.useRef)(null), n = (0, EP.useRef)(null);
	return (0, EP.useEffect)(() => {
		let r = t.current;
		if (!r) return;
		let i = tC(r, void 0, { renderer: "svg" });
		n.current = i;
		let a = matchMedia("(prefers-reduced-motion: reduce)"), o = () => {
			let t = getComputedStyle(r), n = (e, n) => t.getPropertyValue(e).trim() || n, o = n("--si-muted", "#6b667e"), s = n("--si-primary", "#7655ce"), c = n("--si-line", "#e5e2ed");
			i.setOption({
				animation: !a.matches,
				animationDuration: 180,
				backgroundColor: "transparent",
				aria: {
					enabled: !0,
					decal: { show: !0 },
					label: { description: `${e.label}，${e.points.length} 条记录。${e.comparable ? "同一比较条件的趋势。" : "比较条件未确认，仅展示独立测量点。"}完整数据可在图表下方表格中读取。` }
				},
				grid: {
					left: 64,
					right: 24,
					top: 28,
					bottom: 88
				},
				tooltip: {
					trigger: e.comparable ? "axis" : "item",
					renderMode: "richText",
					valueFormatter: (t) => `${String(t)} ${e.unit}`
				},
				xAxis: {
					type: "time",
					axisLine: { lineStyle: { color: c } },
					axisLabel: {
						color: o,
						hideOverlap: !0
					},
					splitLine: { show: !1 }
				},
				yAxis: {
					type: "value",
					name: e.unit,
					nameTextStyle: { color: o },
					scale: !0,
					axisLabel: { color: o },
					splitLine: { lineStyle: {
						color: c,
						type: "dashed"
					} }
				},
				dataZoom: [{
					type: "inside",
					filterMode: "none",
					zoomOnMouseWheel: "ctrl",
					moveOnMouseMove: !0
				}, {
					type: "slider",
					bottom: 14,
					height: 24,
					borderColor: c,
					textStyle: { color: o },
					fillerColor: n("--si-primary-soft", "rgba(118,85,206,.12)"),
					handleStyle: { color: s }
				}],
				series: [{
					name: e.label,
					type: e.comparable && e.points.length > 1 ? "line" : "scatter",
					data: e.points.map((e) => [Date.parse(e.date), e.value]),
					symbolSize: 9,
					connectNulls: !1,
					smooth: !1,
					itemStyle: { color: s },
					lineStyle: {
						color: s,
						width: 2
					},
					emphasis: { scale: 1.4 }
				}]
			});
		};
		o();
		let s = new ResizeObserver(() => i.resize());
		return s.observe(r), window.addEventListener("spineinsight:themechange", o), a.addEventListener("change", o), () => {
			s.disconnect(), window.removeEventListener("spineinsight:themechange", o), a.removeEventListener("change", o), n.current = null, i.dispose();
		};
	}, [e]), /* @__PURE__ */ (0, DP.jsxs)(DP.Fragment, { children: [/* @__PURE__ */ (0, DP.jsx)("div", {
		className: "hd-chart",
		ref: t,
		role: "img",
		"aria-label": `${e.label}，${e.points.length}条记录，单位${e.unit}。完整数据见下方表格。`
	}), /* @__PURE__ */ (0, DP.jsxs)("div", {
		className: "hd-chart-help",
		children: [/* @__PURE__ */ (0, DP.jsx)("span", { children: "拖动下方滑块缩放时间，按住 Ctrl 滚轮缩放。" }), /* @__PURE__ */ (0, DP.jsx)("button", {
			type: "button",
			onClick: () => n.current?.dispatchAction({
				type: "dataZoom",
				start: 0,
				end: 100
			}),
			children: "重置缩放"
		})]
	})] });
}
//#endregion
export { OP as default };
