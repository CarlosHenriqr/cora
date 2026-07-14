import { t as BRAND } from "./brand-Xx-GbWdy.mjs";
import { _ as Link, l as useLocation } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BrandLogo-DdiGPH46.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/**
* Wordmark tipográfico da CORA — sem imagem.
* Usa Schibsted Grotesk (fonte do site), com O e acento em sea.
*/
function BrandLogoImage({ className, sizeClassName, imgClassName, showTagline = false }) {
	const size = sizeClassName ?? imgClassName;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex flex-col items-start leading-none", className),
		role: "img",
		"aria-label": BRAND.fullName,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: cn("font-display font-bold tracking-[-0.045em] text-foreground", size ?? "text-2xl"),
			children: [
				"C",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sea",
					children: "O"
				}),
				"RA",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-[0.06em] inline-block h-[0.28em] w-[0.28em] translate-y-[-0.05em] rounded-full bg-sea align-middle",
					"aria-hidden": true
				})
			]
		}), showTagline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-1.5 font-mono text-[0.52em] font-medium uppercase tracking-[0.2em] text-muted-foreground",
			children: BRAND.tagline
		})]
	});
}
/** Wordmark CORA clicável para a home. */
function BrandLogo({ className, sizeClassName, imgClassName, showTagline = false, asImage = false }) {
	const { pathname } = useLocation();
	const isHome = pathname === "/";
	function handleClick(e) {
		if (isHome) {
			e.preventDefault();
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
			window.history.replaceState(null, "", "/");
		}
	}
	const mark = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogoImage, {
		sizeClassName,
		imgClassName,
		showTagline
	});
	if (asImage) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children: mark
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		onClick: handleClick,
		"aria-label": BRAND.fullName,
		className: cn("group inline-flex items-center", className),
		children: mark
	});
}
//#endregion
export { cn as n, BrandLogo as t };
