import { n as e } from "./rolldown-runtime-CgiiosWU.mjs";
// node_modules/@ui-sdk/core/dist/foundation/platform/announce.js
function t(e, t) {
	let n = r.get(e);
	n || r.set(e, n = {});
	let i = n[t];
	if (i?.isConnected) return i;
	let a = e.createElement("div");
	return a.setAttribute("role", t === "assertive" ? "alert" : "status"), a.setAttribute("aria-live", t), a.setAttribute("aria-atomic", "true"), a.setAttribute("data-ui-sdk-announcer", t === "assertive" ? "assertive" : ""), a.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap", e.body.append(a), n[t] = a, a;
}
function n(e, { priority: n = "polite", doc: r = typeof document > "u" ? void 0 : document } = {}) {
	if (!e) return;
	if (i) return i(e, n);
	if (!r?.body) return;
	let o = t(r, n);
	o.textContent = "", clearTimeout(a[n]), a[n] = setTimeout(() => {
		o.textContent = e;
	}, 100);
}
var r, i, a;
e((() => {
	r = /* @__PURE__ */ new WeakMap(), a = {};
}))();
export { n as announce };
