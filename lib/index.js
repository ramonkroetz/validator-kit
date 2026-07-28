import e from "dayjs";
import t from "dayjs/plugin/customParseFormat";
import { z as n } from "zod";
//#region src/isValidCnpj.ts
var r = 12, i = /^([A-Z\d]){12}$/, a = /^([A-Z\d]){12}(\d){2}$/, o = /[./-]/g, s = /[^A-Z\d./-]/i, c = 48, l = [
	6,
	5,
	4,
	3,
	2,
	9,
	8,
	7,
	6,
	5,
	4,
	3,
	2
], u = "00000000000000";
function d(e) {
	if (!s.test(e)) {
		let t = e.replace(o, "");
		if (a.test(t) && t !== u) {
			let e = t.substring(r), n = t.substring(0, r);
			if (i.test(n) && n !== u.substring(0, r)) {
				let t = 0, i = 0;
				for (let e = 0; e < r; e++) {
					let r = n.charCodeAt(e) - c;
					t += r * l[e + 1], i += r * l[e];
				}
				let a = t % 11 < 2 ? 0 : 11 - t % 11;
				return i += a * l[r], e === `${a}${i % 11 < 2 ? 0 : 11 - i % 11}`;
			}
		}
	}
	return !1;
}
//#endregion
//#region src/isValidCpf.ts
var f = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
function p(e) {
	let t = f.test(e.toString()) ? e.toString().replace(/[^\d]/g, "") : e.toString();
	if (t.length !== 11) return !1;
	let n = 0;
	if (t === "00000000000" || t === "11111111111" || t === "22222222222" || t === "33333333333" || t === "44444444444" || t === "55555555555" || t === "66666666666" || t === "77777777777" || t === "88888888888" || t === "99999999999") return !1;
	for (let e = 1; e <= 9; e++) n += Number(t.substring(e - 1, e)) * (11 - e);
	let r = n * 10 % 11;
	if ((r === 10 || r === 11) && (r = 0), r !== Number(t.substring(9, 10))) return !1;
	n = 0;
	for (let e = 1; e <= 10; e++) n += Number(t.substring(e - 1, e)) * (12 - e);
	return r = n * 10 % 11, (r === 10 || r === 11) && (r = 0), r === Number(t.substring(10, 11));
}
//#endregion
//#region src/validateFileAndGetDataURL.ts
var m = {
	"image/png": ["89504e47"],
	"image/jpeg": [
		"ffd8ffe0",
		"ffd8ffe1",
		"ffd8ffe2"
	],
	"application/pdf": ["255044462d"]
};
async function h(e, t) {
	return new Promise((n) => {
		let r = new FileReader();
		r.onloadend = (e) => {
			if (typeof e.target?.result != "string") {
				let r = t.sort((e, t) => e.length - t.length)[t.length - 1], i = new Uint8Array(e.target?.result || []).subarray(0, r.length / 2);
				n(Array.from(i).reduce((e, t) => e + t.toString(16), ""));
			} else n("");
		}, r.readAsArrayBuffer(e);
	});
}
function g(e, t) {
	return new Promise((n) => {
		let r = new FileReader();
		r.onloadend = async () => {
			let i = m[t], a = r.result;
			if (i) {
				let t = await h(e, i);
				n({
					isValid: i.some((e) => t.startsWith(e)),
					dataURL: a
				});
			} else n({
				isValid: !1,
				dataURL: a
			});
		}, r.readAsDataURL(e);
	});
}
//#endregion
//#region src/validations.ts
e.extend(t);
var _ = { dateFormat: "YYYY-MM-DD" }, v = (e) => {
	_ = e;
};
function y(e) {
	return e.issues[0].message;
}
var b = (...e) => (t, n) => {
	for (let r of e) {
		let e = r(t, n);
		if (e) return e;
	}
}, x = (e, t) => {
	let r = t || _.defaultMessages?.required?.(e), i = e === void 0 ? "" : String(e).trim(), { success: a, error: o } = n.string(r).nonempty(r).safeParse(i);
	if (!a) return y(o);
};
function S(e, t) {
	let r = t || _.defaultMessages?.number?.(e), { success: i, error: a } = n.number(r).safeParse(e);
	if (!i) return y(a);
}
function C(e, t) {
	let r = t || _.defaultMessages?.email?.(e), i = n.email(r), a = e === void 0 ? "" : String(e).trim(), { success: o, error: s } = i.safeParse(a);
	if (!o) return y(s);
}
function w(e, t) {
	let r = t || _.defaultMessages?.cpf?.(e), i = e === void 0 ? "" : String(e).trim(), { success: a, error: o } = n.string(r).nonempty(r).refine((e) => p(e), { message: r }).safeParse(i);
	if (!a) return y(o);
}
function T(e, t) {
	let r = t || _.defaultMessages?.cnpj?.(e), i = e === void 0 ? "" : String(e).trim(), { success: a, error: o } = n.string(r).nonempty(r).refine((e) => d(e), { message: r }).safeParse(i);
	if (!a) return y(o);
}
function E(e, t) {
	let r = t || _.defaultMessages?.cpfOrCnpj?.(e), i = e === void 0 ? "" : String(e).trim(), { success: a, error: o } = n.string(r).nonempty(r).refine((e) => p(e) || d(e), { message: r }).safeParse(i);
	if (!a) return y(o);
}
function D(t) {
	return (r, i) => {
		let a = i || _.defaultMessages?.date?.(r), o = r === void 0 ? "" : String(r).trim(), { success: s, error: c } = n.string(a).nonempty(a).refine((n) => {
			let r = t || _.dateFormat, i = e(n, r);
			return i.isValid() && i.format(r) === n;
		}, { message: a }).safeParse(o);
		if (!s) return y(c);
	};
}
function O(e, t) {
	let r = t || _.defaultMessages?.url?.(e), i = e === void 0 ? "" : String(e).trim(), { success: a, error: o } = n.url(r).safeParse(i);
	if (!a) return y(o);
}
function k(e) {
	return (t, r) => {
		let i = r || _.defaultMessages?.min?.(t), a = typeof t == "number" ? t : Number(t), { success: o, error: s } = n.number(i).min(e, i).safeParse(a);
		if (!o) return y(s);
	};
}
function A(e) {
	return (t, r) => {
		let i = r || _.defaultMessages?.max?.(t), a = typeof t == "number" ? t : Number(t?.trim() || NaN), { success: o, error: s } = n.number(i).max(e, i).safeParse(a);
		if (!o) return y(s);
	};
}
function j(e) {
	return (t, n) => {
		let r = n || _.defaultMessages?.confirmPassword?.(t);
		if (t !== e) return r || "Need a message";
	};
}
function M(e, t) {
	let r = /^\d+$/, i = t || _.defaultMessages?.onlyNumbers?.(e), a = e === void 0 ? "" : String(e).trim(), { success: o, error: s } = n.string(i).regex(r, i).safeParse(a);
	if (!o) return y(s);
}
function N(e) {
	return (t, r) => {
		let i = r || _.defaultMessages?.minLength?.(t), a = t === void 0 ? "" : String(t).trim(), { success: o, error: s } = n.string(i).min(e, i).safeParse(a);
		if (!o) return y(s);
	};
}
function P(e) {
	return (t, r) => {
		let i = r || _.defaultMessages?.maxLength?.(t), a = t === void 0 ? "" : String(t).trim(), { success: o, error: s } = n.string(i).max(e, i).optional().safeParse(a);
		if (!o) return y(s);
	};
}
function F(e, t) {
	let r = /^[a-zA-Z0-9 \u00C0-\u017F]*$/i, i = t || _.defaultMessages?.onlyLettersNumbersAccentsSpaces?.(e), a = e === void 0 ? "" : String(e).trim(), { success: o, error: s } = n.string(i).regex(r, i).safeParse(a);
	if (!o) return y(s);
}
function I(e, t) {
	let r = /^[a-zA-Z0-9]*$/i, i = t || _.defaultMessages?.alphanumeric?.(e), a = e === void 0 ? "" : String(e).trim(), { success: o, error: s } = n.string(i).regex(r, i).safeParse(a);
	if (!o) return y(s);
}
function L(t, r) {
	return (i, a) => {
		let o = a || _.defaultMessages?.minAge?.(i), s = i === void 0 ? "" : String(i).trim(), { success: c, error: l } = n.string(o).nonempty(o).refine((n) => e(n, r || _.dateFormat).add(t, "year").isBefore(e()), { message: o }).safeParse(s);
		if (!c) return y(l);
	};
}
function R(e) {
	return (t, r) => {
		let i = r || _.defaultMessages?.length?.(t), a = t === void 0 ? "" : String(t).trim(), { success: o, error: s } = n.string(i).length(e, i).safeParse(a);
		if (!o) return y(s);
	};
}
//#endregion
export { I as alphanumeric, T as cnpj, b as compose, v as configureValidations, j as confirmPassword, w as cpf, E as cpfOrCnpj, D as date, C as email, d as isValidCnpj, p as isValidCpf, R as length, A as max, P as maxLength, k as min, L as minAge, N as minLength, S as number, F as onlyLettersNumbersAccentsSpaces, M as onlyNumbers, x as required, O as url, g as validateFileAndGetDataURL };

//# sourceMappingURL=index.js.map