(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HeroSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/HeroSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LandingSections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LandingSections.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderDrawer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/OrderDrawer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$VrPreloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/VrPreloader.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
function HomePage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "3a435308ccd3c345b9cbbe2bd57103c5a95d5fa203b15b1a199e0fc7a55e060b") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3a435308ccd3c345b9cbbe2bd57103c5a95d5fa203b15b1a199e0fc7a55e060b";
    }
    const [orderOpen, setOrderOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedEdition, setSelectedEdition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("prism-standard");
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "HomePage[handleOpenOrder]": (t1)=>{
                const edition = t1 === undefined ? "prism-standard" : t1;
                setSelectedEdition(edition);
                setOrderOpen(true);
            }
        })["HomePage[handleOpenOrder]"];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const handleOpenOrder = t0;
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$VrPreloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VrPreloader"], {}, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Navbar"], {
            onOpenOrder: {
                "HomePage[<Navbar>.onOpenOrder]": ()=>handleOpenOrder("prism-standard")
            }["HomePage[<Navbar>.onOpenOrder]"]
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            id: "main",
            tabIndex: -1,
            className: "focus:outline-none",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HeroSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HeroSection"], {
                    onOpenOrder: handleOpenOrder
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 52,
                    columnNumber: 71
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LandingSections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LandingSections"], {
                    onOpenOrder: handleOpenOrder
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 52,
                    columnNumber: 116
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 52,
            columnNumber: 10
        }, this);
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== orderOpen || $[6] !== selectedEdition) {
        t4 = orderOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderDrawer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrderDrawer"], {
            open: orderOpen,
            initialEdition: selectedEdition,
            onClose: {
                "HomePage[<OrderDrawer>.onClose]": ()=>setOrderOpen(false)
            }["HomePage[<OrderDrawer>.onClose]"]
        }, selectedEdition, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 59,
            columnNumber: 23
        }, this);
        $[5] = orderOpen;
        $[6] = selectedEdition;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-[#070302] text-[#faf4ee]",
            children: [
                t1,
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 70,
            columnNumber: 10
        }, this);
        $[8] = t4;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    return t5;
}
_s(HomePage, "oLMo4zLKeJ8vHvcUcUo22KyRi+c=");
_c = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/HeroSection.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HeroSection",
    ()=>HeroSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$glasses$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Glasses$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/glasses.js [app-client] (ecmascript) <export default as Glasses>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lightbulb.js [app-client] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vrData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollSequenceCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ScrollSequenceCanvas.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const MAN_FRAME_COUNT = 120;
const getManFrameUrl = (frameIndex)=>`/sequences/man/ezgif-frame-${String(frameIndex).padStart(3, '0')}.jpg`;
function HeroSection(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(91);
    if ($[0] !== "b2464cedb428c3e65451b35f1c896ec530c8400955dbf5e6dc3452a4deacf454") {
        for(let $i = 0; $i < 91; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "b2464cedb428c3e65451b35f1c896ec530c8400955dbf5e6dc3452a4deacf454";
    }
    const { onOpenOrder } = t0;
    const [activeHotspot, setActiveHotspot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const heroTrackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const futureWordRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const visionWordRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressBarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const frameReadoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrollPromptRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastFrameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    const selectedSpec = activeHotspot ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_HOTSPOTS"][activeHotspot] : null;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "HeroSection[toggleHotspot]": (id)=>{
                setActiveHotspot({
                    "HeroSection[toggleHotspot > setActiveHotspot()]": (prev)=>prev === id ? null : id
                }["HeroSection[toggleHotspot > setActiveHotspot()]"]);
            }
        })["HeroSection[toggleHotspot]"];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const toggleHotspot = t1;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ({
            "HeroSection[handleHeroProgress]": (progress, frameOneBased)=>{
                if (futureWordRef.current) {
                    const shiftX = -(progress * 28);
                    futureWordRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
                }
                if (visionWordRef.current) {
                    const shiftX_0 = progress * 28;
                    visionWordRef.current.style.transform = `translate3d(${shiftX_0.toFixed(1)}px, 0, 0)`;
                }
                if (progressBarRef.current) {
                    progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress).toFixed(4)})`;
                }
                if (scrollPromptRef.current) {
                    const cueOpacity = Math.max(0, 1 - progress * 5.5);
                    scrollPromptRef.current.style.opacity = cueOpacity.toFixed(3);
                }
                if (frameReadoutRef.current && frameOneBased !== lastFrameRef.current) {
                    lastFrameRef.current = frameOneBased;
                    frameReadoutRef.current.textContent = `${String(frameOneBased).padStart(3, "0")} / ${MAN_FRAME_COUNT}`;
                }
            }
        })["HeroSection[handleHeroProgress]"];
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const handleHeroProgress = t2;
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 ambient-ember-stage"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    let t5;
    let t6;
    let t7;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollSequenceCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollSequenceCanvas"], {
                frameCount: MAN_FRAME_COUNT,
                getFrameUrl: getManFrameUrl,
                scrollContainerRef: heroTrackRef,
                reducedMotionFrame: 30,
                fitMode: "smart",
                onProgressUpdate: handleHeroProgress,
                ariaLabel: "Portrait of a person wearing the glowing amber MetaLeaf Prism VR headset turning with scroll",
                className: "h-full w-full sequence-radial-mask will-change-transform"
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 90,
                columnNumber: 77
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_50%_46%,transparent_34%,rgba(7,3,2,0.72)_100%)]"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 91,
            columnNumber: 10
        }, this);
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#070302]/85 via-[#070302]/35 to-transparent"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 92,
            columnNumber: 10
        }, this);
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070302] via-[#070302]/65 to-transparent"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 93,
            columnNumber: 10
        }, this);
        $[4] = t4;
        $[5] = t5;
        $[6] = t6;
        $[7] = t7;
    } else {
        t4 = $[4];
        t5 = $[5];
        t6 = $[6];
        t7 = $[7];
    }
    let t8;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: futureWordRef,
            className: "absolute left-4 sm:left-6 md:left-10 top-[14%] sm:top-[15%] lg:top-[14%] will-change-transform",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-display block text-[clamp(3.25rem,min(14vw,20vh),10.75rem)] font-semibold leading-[0.86] tracking-[-0.03em] text-[#faf4ee]/92 drop-shadow-[0_12px_36px_rgba(7,3,2,0.85)]",
                children: "FUTURE"
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 106,
                columnNumber: 142
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 106,
            columnNumber: 10
        }, this);
        $[8] = t8;
    } else {
        t8 = $[8];
    }
    let t9;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none relative z-10 mx-auto h-full max-w-[1380px] px-4 sm:px-6 md:px-10 select-none",
            children: [
                t8,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: visionWordRef,
                    className: "absolute right-4 sm:right-6 md:right-10 bottom-[16%] sm:bottom-[15%] lg:bottom-[16%] will-change-transform",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-display block bg-gradient-to-r from-[#faf4ee] via-[#ffd7ad] to-[#ff7a26] bg-clip-text text-[clamp(3.25rem,min(14vw,20vh),10.75rem)] font-semibold leading-[0.86] tracking-[-0.03em] text-transparent drop-shadow-[0_12px_36px_rgba(7,3,2,0.85)]",
                        children: "VISION"
                    }, void 0, false, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 113,
                        columnNumber: 292
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 113,
                    columnNumber: 148
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 113,
            columnNumber: 10
        }, this);
        $[9] = t9;
    } else {
        t9 = $[9];
    }
    const t10 = activeHotspot === "prism-strap" ? "#ff9c42" : "rgba(255, 179, 107, 0.45)";
    const t11 = activeHotspot === "prism-strap" ? "1.75" : "1";
    let t12;
    if ($[10] !== t10 || $[11] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
            points: "170,270 70,382 -145,382",
            stroke: t10,
            strokeWidth: t11,
            className: "transition-all duration-200"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 122,
            columnNumber: 11
        }, this);
        $[10] = t10;
        $[11] = t11;
        $[12] = t12;
    } else {
        t12 = $[12];
    }
    const t13 = activeHotspot === "ultramodern-visor" ? "#ff9c42" : "rgba(255, 179, 107, 0.45)";
    const t14 = activeHotspot === "ultramodern-visor" ? "1.75" : "1";
    let t15;
    if ($[13] !== t13 || $[14] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
            points: "360,228 645,228",
            stroke: t13,
            strokeWidth: t14,
            className: "transition-all duration-200"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 133,
            columnNumber: 11
        }, this);
        $[13] = t13;
        $[14] = t14;
        $[15] = t15;
    } else {
        t15 = $[15];
    }
    let t16;
    if ($[16] !== t12 || $[17] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 540 540",
            className: "h-full w-full overflow-visible",
            fill: "none",
            "aria-hidden": "true",
            children: [
                t12,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 142,
            columnNumber: 11
        }, this);
        $[16] = t12;
        $[17] = t15;
        $[18] = t16;
    } else {
        t16 = $[18];
    }
    let t17;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "HeroSection[<button>.onClick]": ()=>toggleHotspot("prism-strap")
        })["HeroSection[<button>.onClick]"];
        $[19] = t17;
    } else {
        t17 = $[19];
    }
    const t18 = `h-2.5 w-2.5 rounded-full transition-colors ${activeHotspot === "prism-strap" ? "bg-[#fff1e0] shadow-[0_0_14px_#ff7a26]" : "bg-[#ff9c42]"}`;
    let t19;
    if ($[20] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t17,
            "aria-label": "Inspect Prism VR Headset Concept strap and audio specifications",
            className: "pointer-events-auto absolute left-[31.5%] top-[50%] -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-[#ffb36b]/55 bg-[#1a0b05]/65 backdrop-blur-sm transition-transform duration-150 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] cursor-pointer",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: t18
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 161,
                columnNumber: 478
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 161,
            columnNumber: 11
        }, this);
        $[20] = t18;
        $[21] = t19;
    } else {
        t19 = $[21];
    }
    let t20;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = ({
            "HeroSection[<button>.onClick]": ()=>toggleHotspot("ultramodern-visor")
        })["HeroSection[<button>.onClick]"];
        $[22] = t20;
    } else {
        t20 = $[22];
    }
    const t21 = `h-2.5 w-2.5 rounded-full transition-colors ${activeHotspot === "ultramodern-visor" ? "bg-[#fff1e0] shadow-[0_0_14px_#ff7a26]" : "bg-[#ff9c42]"}`;
    let t22;
    if ($[23] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t20,
            "aria-label": "Inspect Ultramodern Set of VR optical visor specifications",
            className: "pointer-events-auto absolute left-[66.6%] top-[42.2%] -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-[#ffb36b]/55 bg-[#1a0b05]/65 backdrop-blur-sm transition-transform duration-150 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] cursor-pointer",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: t21
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 179,
                columnNumber: 475
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 179,
            columnNumber: 11
        }, this);
        $[23] = t21;
        $[24] = t22;
    } else {
        t22 = $[24];
    }
    let t23;
    if ($[25] !== t16 || $[26] !== t19 || $[27] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hidden lg:block absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2",
            children: [
                t16,
                t19,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 187,
            columnNumber: 11
        }, this);
        $[25] = t16;
        $[26] = t19;
        $[27] = t22;
        $[28] = t23;
    } else {
        t23 = $[28];
    }
    let t24;
    if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = ({
            "HeroSection[<button>.onClick]": ()=>toggleHotspot("prism-strap")
        })["HeroSection[<button>.onClick]"];
        $[29] = t24;
    } else {
        t24 = $[29];
    }
    const t25 = `relative h-[78px] w-[108px] overflow-hidden rounded-xl border bg-[#120805]/90 p-1.5 backdrop-blur-md transition-colors duration-150 ${activeHotspot === "prism-strap" ? "border-[#ff9c42] shadow-[0_0_24px_rgba(255,122,38,0.28)]" : "border-[#ff7a26]/25 group-hover:border-[#ff9c42]/60"}`;
    let t26;
    if ($[30] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"].prismStrap,
            alt: "Prism VR ergonomic acoustic halo strap",
            width: 160,
            height: 90,
            className: "h-full w-full rounded-lg object-cover"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 207,
            columnNumber: 11
        }, this);
        $[30] = t26;
    } else {
        t26 = $[30];
    }
    let t27;
    if ($[31] !== t25) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t25,
            children: t26
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 214,
            columnNumber: 11
        }, this);
        $[31] = t25;
        $[32] = t27;
    } else {
        t27 = $[32];
    }
    let t28;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 222,
            columnNumber: 11
        }, this);
        $[33] = t28;
    } else {
        t28 = $[33];
    }
    let t29;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-[11px] font-medium uppercase leading-snug tracking-[0.06em] text-[#e7d5ca] group-hover:text-[#fff1e0]",
            children: [
                "PRISM VR",
                t28,
                "HEADSET",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 229,
                    columnNumber: 153
                }, this),
                "CONCEPT"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 229,
            columnNumber: 11
        }, this);
        $[34] = t29;
    } else {
        t29 = $[34];
    }
    const t30 = `mt-2 block h-[1px] transition-all duration-200 ${activeHotspot === "prism-strap" ? "w-14 bg-[#ff7a26]" : "w-8 bg-[#ff9c42]/45 group-hover:w-12"}`;
    let t31;
    if ($[35] !== t30) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[140px]",
            children: [
                t29,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: t30
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 237,
                    columnNumber: 47
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 237,
            columnNumber: 11
        }, this);
        $[35] = t30;
        $[36] = t31;
    } else {
        t31 = $[36];
    }
    let t32;
    if ($[37] !== t27 || $[38] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t24,
            className: "pointer-events-auto hidden lg:flex absolute left-6 xl:left-10 bottom-[18%] z-30 items-center gap-4 text-left group transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] rounded-xl cursor-pointer",
            children: [
                t27,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 245,
            columnNumber: 11
        }, this);
        $[37] = t27;
        $[38] = t31;
        $[39] = t32;
    } else {
        t32 = $[39];
    }
    let t33;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = ({
            "HeroSection[<button>.onClick]": ()=>toggleHotspot("ultramodern-visor")
        })["HeroSection[<button>.onClick]"];
        $[40] = t33;
    } else {
        t33 = $[40];
    }
    let t34;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 263,
            columnNumber: 11
        }, this);
        $[41] = t34;
    } else {
        t34 = $[41];
    }
    let t35;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-[11px] font-medium uppercase leading-snug tracking-[0.06em] text-[#e7d5ca] group-hover:text-[#fff1e0]",
            children: [
                "ULTRAMODERN",
                t34,
                "SET",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 270,
                    columnNumber: 152
                }, this),
                "OF VR"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 270,
            columnNumber: 11
        }, this);
        $[42] = t35;
    } else {
        t35 = $[42];
    }
    const t36 = `ml-auto mt-2 block h-[1px] transition-all duration-200 ${activeHotspot === "ultramodern-visor" ? "w-14 bg-[#ff7a26]" : "w-8 bg-[#ff9c42]/45 group-hover:w-12"}`;
    let t37;
    if ($[43] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[130px]",
            children: [
                t35,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: t36
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 278,
                    columnNumber: 47
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 278,
            columnNumber: 11
        }, this);
        $[43] = t36;
        $[44] = t37;
    } else {
        t37 = $[44];
    }
    const t38 = `relative h-[78px] w-[108px] overflow-hidden rounded-xl border bg-[#120805]/90 p-1.5 backdrop-blur-md transition-colors duration-150 ${activeHotspot === "ultramodern-visor" ? "border-[#ff9c42] shadow-[0_0_24px_rgba(255,122,38,0.28)]" : "border-[#ff7a26]/25 group-hover:border-[#ff9c42]/60"}`;
    let t39;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"].ultramodernVisor,
            alt: "Ultramodern curved amber glass VR visor",
            width: 160,
            height: 90,
            className: "h-full w-full rounded-lg object-cover"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 287,
            columnNumber: 11
        }, this);
        $[45] = t39;
    } else {
        t39 = $[45];
    }
    let t40;
    if ($[46] !== t38) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t38,
            children: t39
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 294,
            columnNumber: 11
        }, this);
        $[46] = t38;
        $[47] = t40;
    } else {
        t40 = $[47];
    }
    let t41;
    if ($[48] !== t37 || $[49] !== t40) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t33,
            className: "pointer-events-auto hidden lg:flex absolute right-6 xl:right-10 top-[29%] z-30 items-center gap-4 text-right group transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] rounded-xl cursor-pointer",
            children: [
                t37,
                t40
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 302,
            columnNumber: 11
        }, this);
        $[48] = t37;
        $[49] = t40;
        $[50] = t41;
    } else {
        t41 = $[50];
    }
    let t42;
    if ($[51] !== t23 || $[52] !== t32 || $[53] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10",
            children: [
                t23,
                t32,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 311,
            columnNumber: 11
        }, this);
        $[51] = t23;
        $[52] = t32;
        $[53] = t41;
        $[54] = t42;
    } else {
        t42 = $[54];
    }
    let t43;
    let t44;
    let t45;
    if ($[55] === Symbol.for("react.memo_cache_sentinel")) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "h-2 w-2 rounded-full bg-[#ff7a26] ember-pulse"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 323,
            columnNumber: 11
        }, this);
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[10px] font-medium uppercase tracking-[0.14em] text-[#d5bcb0]",
            children: "Portrait Sequence"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 324,
            columnNumber: 11
        }, this);
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            ref: frameReadoutRef,
            className: "font-mono-tech text-[11px] font-medium text-[#ffb36b]",
            children: [
                "001 / ",
                MAN_FRAME_COUNT
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 325,
            columnNumber: 11
        }, this);
        $[55] = t43;
        $[56] = t44;
        $[57] = t45;
    } else {
        t43 = $[55];
        t44 = $[56];
        t45 = $[57];
    }
    let t46;
    if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "inline-flex items-center gap-3 rounded-full border border-[#ff7a26]/25 bg-[#120805]/75 px-3.5 py-2 backdrop-blur-md",
            children: [
                t43,
                t44,
                t45,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hidden sm:block h-1 w-16 overflow-hidden rounded-full bg-white/10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: progressBarRef,
                        style: {
                            transform: "scaleX(0.02)"
                        },
                        className: "h-full w-full origin-left bg-gradient-to-r from-[#ff7a26] to-[#fff1e0]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 336,
                        columnNumber: 242
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 336,
                    columnNumber: 159
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 336,
            columnNumber: 11
        }, this);
        $[58] = t46;
    } else {
        t46 = $[58];
    }
    let t47;
    if ($[59] === Symbol.for("react.memo_cache_sentinel")) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-x-0 bottom-5 sm:bottom-7 z-20 mx-auto flex max-w-[1380px] items-end justify-between px-4 sm:px-6 md:px-10",
            children: [
                t46,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: scrollPromptRef,
                    className: "flex items-center gap-2 rounded-full border border-[#ffb36b]/25 bg-[#120805]/75 px-3.5 py-2 text-[11px] font-medium text-[#faf4ee] backdrop-blur-md transition-opacity",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Scroll to animate"
                        }, void 0, false, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 345,
                            columnNumber: 380
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                            className: "h-3.5 w-3.5 text-[#ff7a26] animate-bounce"
                        }, void 0, false, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 345,
                            columnNumber: 410
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 345,
                    columnNumber: 174
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 345,
            columnNumber: 11
        }, this);
        $[59] = t47;
    } else {
        t47 = $[59];
    }
    let t48;
    if ($[60] !== t42) {
        t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: heroTrackRef,
            className: "relative h-[260vh] sm:h-[300vh] lg:h-[340vh] w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sticky top-0 h-[100dvh] w-full overflow-hidden",
                children: [
                    t3,
                    t4,
                    t5,
                    t6,
                    t7,
                    t9,
                    t42,
                    t47
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 352,
                columnNumber: 99
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 352,
            columnNumber: 11
        }, this);
        $[60] = t42;
        $[61] = t48;
    } else {
        t48 = $[61];
    }
    let t49;
    if ($[62] !== onOpenOrder || $[63] !== selectedSpec) {
        t49 = selectedSpec && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "region",
            "aria-label": selectedSpec.shortTitle,
            className: "fixed bottom-16 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-[#ff7a26]/35 bg-[#120805]/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:bottom-8 sm:right-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono-tech text-[11px] text-[#ffb36b]",
                                    children: selectedSpec.metric
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection.tsx",
                                    lineNumber: 360,
                                    columnNumber: 351
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-display mt-0.5 text-base font-semibold text-[#faf4ee]",
                                    children: selectedSpec.shortTitle
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection.tsx",
                                    lineNumber: 360,
                                    columnNumber: 439
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 360,
                            columnNumber: 346
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: {
                                "HeroSection[<button>.onClick]": ()=>setActiveHotspot(null)
                            }["HeroSection[<button>.onClick]"],
                            "aria-label": "Close hardware specification",
                            className: "flex h-8 w-8 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#c8afa2] transition-colors hover:bg-[#ff7a26]/15 hover:text-[#faf4ee] cursor-pointer",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 362,
                                columnNumber: 271
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 360,
                            columnNumber: 550
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 360,
                    columnNumber: 290
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-2.5 text-xs leading-relaxed text-[#d9c4b8]",
                    children: selectedSpec.summary
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 362,
                    columnNumber: 311
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "mt-3 space-y-1.5 border-t border-[#ff7a26]/15 pt-3",
                    children: selectedSpec.specs.map(_HeroSectionSelectedSpecSpecsMap)
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 362,
                    columnNumber: 398
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "HeroSection[<button>.onClick]": ()=>{
                            setActiveHotspot(null);
                            onOpenOrder("prism-standard");
                        }
                    }["HeroSection[<button>.onClick]"],
                    className: "touch-target-btn mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#ff7a26] py-2.5 text-xs font-semibold text-[#070302] shadow-[0_8px_24px_rgba(255,122,38,0.28)] transition-all hover:bg-[#ff944d] cursor-pointer",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Configure Headset"
                        }, void 0, false, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 367,
                            columnNumber: 293
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                            className: "h-3.5 w-3.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 367,
                            columnNumber: 323
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 362,
                    columnNumber: 528
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 360,
            columnNumber: 27
        }, this);
        $[62] = onOpenOrder;
        $[63] = selectedSpec;
        $[64] = t49;
    } else {
        t49 = $[64];
    }
    let t50;
    if ($[65] === Symbol.for("react.memo_cache_sentinel")) {
        t50 = [
            "prism-strap",
            "ultramodern-visor"
        ];
        $[65] = t50;
    } else {
        t50 = $[65];
    }
    let t51;
    if ($[66] !== activeHotspot) {
        t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden",
            children: t50.map({
                "HeroSection[(anonymous)()]": (id_0)=>{
                    const item_0 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_HOTSPOTS"][id_0];
                    const isSelected = activeHotspot === id_0;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: {
                            "HeroSection[(anonymous)() > <button>.onClick]": ()=>toggleHotspot(id_0)
                        }["HeroSection[(anonymous)() > <button>.onClick]"],
                        className: `touch-target-btn flex items-center gap-3.5 rounded-xl border p-3 text-left transition-colors backdrop-blur-md cursor-pointer ${isSelected ? "border-[#ff7a26]/65 bg-[#1b0c06]/90" : "border-[#ff7a26]/20 bg-[#110805]/85 hover:border-[#ff7a26]/40"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: item_0.image,
                                alt: item_0.shortTitle,
                                width: 160,
                                height: 90,
                                className: "h-14 w-20 rounded-lg object-cover bg-[#070302] shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 389,
                                columnNumber: 322
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono-tech text-[10px] uppercase tracking-wider text-[#ffb36b]",
                                        children: item_0.metric
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HeroSection.tsx",
                                        lineNumber: 389,
                                        columnNumber: 491
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-semibold uppercase tracking-wide text-[#faf4ee] truncate",
                                        children: item_0.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HeroSection.tsx",
                                        lineNumber: 389,
                                        columnNumber: 592
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 389,
                                columnNumber: 466
                            }, this)
                        ]
                    }, id_0, true, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 387,
                        columnNumber: 18
                    }, this);
                }
            }["HeroSection[(anonymous)()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 383,
            columnNumber: 11
        }, this);
        $[66] = activeHotspot;
        $[67] = t51;
    } else {
        t51 = $[67];
    }
    let t52;
    if ($[68] === Symbol.for("react.memo_cache_sentinel")) {
        t52 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex h-9 w-9 items-center justify-center rounded-full border border-[#ff7a26]/25 bg-[#ff7a26]/10 text-[#ffb36b]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$glasses$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Glasses$3e$__["Glasses"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 399,
                columnNumber: 141
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 399,
            columnNumber: 11
        }, this);
        $[68] = t52;
    } else {
        t52 = $[68];
    }
    let t53;
    if ($[69] === Symbol.for("react.memo_cache_sentinel")) {
        t53 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2.5",
            children: [
                t52,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex h-9 w-9 items-center justify-center rounded-full border border-[#ff7a26]/25 bg-[#ff7a26]/10 text-[#ffb36b]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 406,
                        columnNumber: 189
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 406,
                    columnNumber: 59
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 406,
            columnNumber: 11
        }, this);
        $[69] = t53;
    } else {
        t53 = $[69];
    }
    let t54;
    if ($[70] === Symbol.for("react.memo_cache_sentinel")) {
        t54 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-4 rounded-2xl lg:rounded-r-none border border-[#ff7a26]/18 bg-[#100805]/95 notch-card-left p-6 sm:p-7 flex flex-col justify-between backdrop-blur-xl",
            children: [
                t53,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 lg:pr-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-display text-base sm:text-[17px] font-medium leading-snug text-[#faf4ee]",
                            children: [
                                "Empowering Studios With",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection.tsx",
                                    lineNumber: 413,
                                    columnNumber: 340
                                }, this),
                                "Next-Generation Spatial Optics."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 413,
                            columnNumber: 224
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#technology",
                            className: "mt-4 inline-block border-b border-[#ff7a26]/50 pb-0.5 text-xs font-medium text-[#ffb36b] transition-colors hover:border-[#fff1e0] hover:text-[#fff1e0]",
                            children: "Explore Hardware Roadmap"
                        }, void 0, false, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 413,
                            columnNumber: 381
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 413,
                    columnNumber: 194
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 413,
            columnNumber: 11
        }, this);
        $[70] = t54;
    } else {
        t54 = $[70];
    }
    let t55;
    if ($[71] !== onOpenOrder) {
        t55 = ({
            "HeroSection[<button>.onClick]": ()=>onOpenOrder("prism-standard")
        })["HeroSection[<button>.onClick]"];
        $[71] = onOpenOrder;
        $[72] = t55;
    } else {
        t55 = $[72];
    }
    let t56;
    if ($[73] === Symbol.for("react.memo_cache_sentinel")) {
        t56 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-mono-tech",
            children: "Buy Now $600"
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 430,
            columnNumber: 11
        }, this);
        $[73] = t56;
    } else {
        t56 = $[73];
    }
    let t57;
    if ($[74] !== t55) {
        t57 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-20 flex justify-center -mb-5 lg:-mt-5 lg:-mb-5",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: t55,
                className: "touch-target-btn inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ff7a26] via-[#ff9242] to-[#ffb36b] px-7 py-2.5 text-xs font-semibold text-[#070302] shadow-[0_12px_34px_rgba(255,122,38,0.42)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff1e0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070302] cursor-pointer",
                children: t56
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 437,
                columnNumber: 86
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 437,
            columnNumber: 11
        }, this);
        $[74] = t55;
        $[75] = t57;
    } else {
        t57 = $[75];
    }
    let t58;
    if ($[76] === Symbol.for("react.memo_cache_sentinel")) {
        t58 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 rounded-2xl lg:rounded-none border border-[#ff7a26]/25 bg-[#150a06]/95 notch-card-center px-6 pt-10 pb-7 sm:px-9 flex flex-col items-center justify-center text-center backdrop-blur-xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "font-display text-2xl sm:text-[26px] font-semibold leading-tight tracking-tight text-[#faf4ee] [text-wrap:balance]",
                    children: "Discover Advanced VR Innovation"
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 445,
                    columnNumber: 219
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-3 max-w-xs text-xs leading-relaxed text-[#c8afa2]",
                    children: "Step into radiant virtual worlds and experience standalone 4K optics built in obsidian carbon and molten amber."
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 445,
                    columnNumber: 386
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 445,
            columnNumber: 11
        }, this);
        $[76] = t58;
    } else {
        t58 = $[76];
    }
    let t59;
    if ($[77] !== t57) {
        t59 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-4 relative flex flex-col",
            children: [
                t57,
                t58
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 452,
            columnNumber: 11
        }, this);
        $[77] = t57;
        $[78] = t59;
    } else {
        t59 = $[78];
    }
    let t60;
    if ($[79] === Symbol.for("react.memo_cache_sentinel")) {
        t60 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1.5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                    className: "h-4 w-4 fill-[#ff7a26] text-[#ff7a26]"
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 460,
                    columnNumber: 54
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-mono-tech text-lg font-semibold text-[#faf4ee]",
                    children: "4.9"
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 460,
                    columnNumber: 112
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 460,
            columnNumber: 11
        }, this);
        $[79] = t60;
    } else {
        t60 = $[79];
    }
    let t61;
    if ($[80] === Symbol.for("react.memo_cache_sentinel")) {
        t61 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex -space-x-2.5 shrink-0",
            children: [
                {
                    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"].avatarMarcus,
                    alt: "Marcus Vance"
                },
                {
                    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"].avatarElena,
                    alt: "Elena Rostova"
                },
                {
                    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"].avatarKenji,
                    alt: "Kenji Sato"
                }
            ].map(_HeroSectionAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 467,
            columnNumber: 11
        }, this);
        $[80] = t61;
    } else {
        t61 = $[80];
    }
    let t62;
    if ($[81] === Symbol.for("react.memo_cache_sentinel")) {
        t62 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: "#reviews",
            className: "lg:col-span-4 group rounded-2xl lg:rounded-l-none border border-[#ff7a26]/18 bg-[#100805]/95 notch-card-right p-6 sm:p-7 lg:pl-10 flex flex-col justify-between transition-colors hover:border-[#ff7a26]/45 backdrop-blur-xl",
            children: [
                t60,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-4 flex items-center gap-3.5",
                    children: [
                        t61,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-baseline gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono-tech text-2xl font-semibold tracking-tight text-[#faf4ee]",
                                    children: "750+"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection.tsx",
                                    lineNumber: 483,
                                    columnNumber: 366
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs text-[#c8afa2] group-hover:text-[#faf4ee] transition-colors",
                                    children: "Reviews"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection.tsx",
                                    lineNumber: 483,
                                    columnNumber: 463
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 483,
                            columnNumber: 321
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 483,
                    columnNumber: 268
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-4 text-xs leading-relaxed text-[#c8afa2]",
                    children: "Trusted by industrial architects and spatial teams worldwide."
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 483,
                    columnNumber: 575
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 483,
            columnNumber: 11
        }, this);
        $[81] = t62;
    } else {
        t62 = $[81];
    }
    let t63;
    if ($[82] !== t59) {
        t63 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4 items-stretch",
            children: [
                t54,
                t59,
                t62
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 490,
            columnNumber: 11
        }, this);
        $[82] = t59;
        $[83] = t63;
    } else {
        t63 = $[83];
    }
    let t64;
    if ($[84] !== t51 || $[85] !== t63) {
        t64 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-30 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10 -mt-6 lg:-mt-14 pb-16",
            children: [
                t51,
                t63
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 498,
            columnNumber: 11
        }, this);
        $[84] = t51;
        $[85] = t63;
        $[86] = t64;
    } else {
        t64 = $[86];
    }
    let t65;
    if ($[87] !== t48 || $[88] !== t49 || $[89] !== t64) {
        t65 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "top",
            className: "relative w-full bg-[#070302]",
            children: [
                t48,
                t49,
                t64
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HeroSection.tsx",
            lineNumber: 507,
            columnNumber: 11
        }, this);
        $[87] = t48;
        $[88] = t49;
        $[89] = t64;
        $[90] = t65;
    } else {
        t65 = $[90];
    }
    return t65;
}
_s(HeroSection, "FF+Cc+7wJmXz7pmi27xRAVv+LEk=");
_c = HeroSection;
function _HeroSectionAnonymous(avatar) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
        src: avatar.src,
        alt: avatar.alt,
        width: 36,
        height: 36,
        className: "h-9 w-9 rounded-full border-2 border-[#100805] object-cover"
    }, avatar.alt, false, {
        fileName: "[project]/src/components/HeroSection.tsx",
        lineNumber: 518,
        columnNumber: 10
    }, this);
}
function _HeroSectionSelectedSpecSpecsMap(item) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex items-center gap-2 text-xs text-[#faf4ee]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "h-1.5 w-1.5 rounded-full bg-[#ff7a26] shrink-0"
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 521,
                columnNumber: 84
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: item
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 521,
                columnNumber: 151
            }, this)
        ]
    }, item, true, {
        fileName: "[project]/src/components/HeroSection.tsx",
        lineNumber: 521,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "HeroSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/LandingSections.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LandingSections",
    ()=>LandingSections
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-check.js [app-client] (ecmascript) <export default as UserCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vrData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollSequenceCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ScrollSequenceCanvas.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const VR_FRAME_COUNT = 238;
const getVrFrameUrl = (frameIndex)=>`/sequences/vr/ezgif-frame-${String(frameIndex).padStart(3, '0')}.jpg`;
function LandingSections(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(113);
    if ($[0] !== "9090f6db4b17a006d50fde6750ae2da7c80bbd9c6563daa33db527697f0c38a8") {
        for(let $i = 0; $i < 113; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9090f6db4b17a006d50fde6750ae2da7c80bbd9c6563daa33db527697f0c38a8";
    }
    const { onOpenOrder } = t0;
    const [selectedMilestoneId, setSelectedMilestoneId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("m2");
    const [activeCoreModeId, setActiveCoreModeId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("optics");
    const [demoName, setDemoName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [demoEmail, setDemoEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [demoCompany, setDemoCompany] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [demoTeamSize, setDemoTeamSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("5\u201320 headsets");
    const [demoError, setDemoError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [demoSubmitted, setDemoSubmitted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const lowerWrapperRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const vrFrameReadoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const vrProgressBarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastVrFrameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    let t1;
    if ($[1] !== selectedMilestoneId) {
        t1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROADMAP_MILESTONES"].find({
            "LandingSections[ROADMAP_MILESTONES.find()]": (m)=>m.id === selectedMilestoneId
        }["LandingSections[ROADMAP_MILESTONES.find()]"]) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROADMAP_MILESTONES"][0];
        $[1] = selectedMilestoneId;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const selectedMilestone = t1;
    let t2;
    if ($[3] !== activeCoreModeId) {
        t2 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CORE_SOLUTION_MODES"].find({
            "LandingSections[CORE_SOLUTION_MODES.find()]": (m_0)=>m_0.id === activeCoreModeId
        }["LandingSections[CORE_SOLUTION_MODES.find()]"]) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CORE_SOLUTION_MODES"][0];
        $[3] = activeCoreModeId;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const activeCoreMode = t2;
    let t3;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "LandingSections[handleVrProgress]": (progress, frameOneBased)=>{
                if (vrProgressBarRef.current) {
                    vrProgressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress).toFixed(4)})`;
                }
                if (vrFrameReadoutRef.current && frameOneBased !== lastVrFrameRef.current) {
                    lastVrFrameRef.current = frameOneBased;
                    vrFrameReadoutRef.current.textContent = `${String(frameOneBased).padStart(3, "0")} / ${VR_FRAME_COUNT}`;
                }
            }
        })["LandingSections[handleVrProgress]"];
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    const handleVrProgress = t3;
    let t4;
    if ($[6] !== demoEmail || $[7] !== demoName) {
        t4 = ({
            "LandingSections[handleDemoSubmit]": (e)=>{
                e.preventDefault();
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!demoName.trim()) {
                    setDemoError("Please enter your full name.");
                    return;
                }
                if (!emailPattern.test(demoEmail.trim())) {
                    setDemoError("Please enter a valid work email address.");
                    return;
                }
                setDemoError("");
                setDemoSubmitted(true);
            }
        })["LandingSections[handleDemoSubmit]"];
        $[6] = demoEmail;
        $[7] = demoName;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const handleDemoSubmit = t4;
    const ringCircumference = 2 * Math.PI * 38;
    const ringOffset = ringCircumference - activeCoreMode.percent / 100 * ringCircumference;
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "absolute inset-0 ambient-ember-stage"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 106,
            columnNumber: 10
        }, this);
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollSequenceCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollSequenceCanvas"], {
                frameCount: VR_FRAME_COUNT,
                getFrameUrl: getVrFrameUrl,
                scrollContainerRef: lowerWrapperRef,
                reducedMotionFrame: 45,
                fitMode: "smart",
                onProgressUpdate: handleVrProgress,
                ariaLabel: "360-degree rotating MetaLeaf Prism VR headset animated by page scroll",
                className: "h-full w-full vr-backdrop-mask opacity-90 will-change-transform"
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 116,
                columnNumber: 77
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 116,
            columnNumber: 10
        }, this);
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "absolute inset-0 bg-[radial-gradient(ellipse_74%_64%_at_50%_50%,rgba(7,3,2,0.12)_0%,rgba(7,3,2,0.72)_100%)]"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 117,
            columnNumber: 10
        }, this);
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070302]/80 to-transparent"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 118,
            columnNumber: 10
        }, this);
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070302]/85 to-transparent"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 119,
            columnNumber: 10
        }, this);
        $[10] = t6;
        $[11] = t7;
        $[12] = t8;
        $[13] = t9;
    } else {
        t6 = $[10];
        t7 = $[11];
        t8 = $[12];
        t9 = $[13];
    }
    let t10;
    let t11;
    let t12;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "h-2 w-2 rounded-full bg-[#ff7a26] ember-pulse"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 134,
            columnNumber: 11
        }, this);
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[10px] font-medium uppercase tracking-[0.14em] text-[#d5bcb0]",
            children: "VR Hardware Orbit"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            ref: vrFrameReadoutRef,
            className: "font-mono-tech text-[11px] font-medium text-[#ffb36b]",
            children: [
                "001 / ",
                VR_FRAME_COUNT
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 136,
            columnNumber: 11
        }, this);
        $[14] = t10;
        $[15] = t11;
        $[16] = t12;
    } else {
        t10 = $[14];
        t11 = $[15];
        t12 = $[16];
    }
    let t13;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sticky top-0 h-[100dvh] w-full overflow-hidden pointer-events-none z-0",
            children: [
                t5,
                t6,
                t7,
                t8,
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hidden sm:flex absolute bottom-5 left-6 md:left-10 items-center gap-3 rounded-full border border-[#ff7a26]/25 bg-[#120805]/78 px-3.5 py-2 backdrop-blur-md",
                    children: [
                        t10,
                        t11,
                        t12,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1 w-16 overflow-hidden rounded-full bg-white/10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: vrProgressBarRef,
                                style: {
                                    transform: "scaleX(0.02)"
                                },
                                className: "h-full w-full origin-left bg-gradient-to-r from-[#ff7a26] to-[#fff1e0]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 147,
                                columnNumber: 373
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 147,
                            columnNumber: 306
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 147,
                    columnNumber: 119
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 147,
            columnNumber: 11
        }, this);
        $[17] = t13;
    } else {
        t13 = $[17];
    }
    let t14;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#ffb36b]",
            children: "Engineering Timeline"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[18] = t14;
    } else {
        t14 = $[18];
    }
    let t15;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-2xl rounded-3xl border border-[#ff7a26]/15 bg-[#0e0604]/65 px-6 py-6 text-center backdrop-blur-md",
            children: [
                t14,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "font-display mt-2 text-3xl sm:text-5xl font-medium tracking-tight text-[#faf4ee] [text-wrap:balance]",
                    children: [
                        "Product ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[#c8afa2]",
                            children: "Development Roadmap"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 163,
                            columnNumber: 270
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 163,
                    columnNumber: 145
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-4 text-sm leading-relaxed text-[#d4bcb0]",
                    children: "A structured path to engineering an ultra-light, studio-grade spatial platform from optics research to fleet rollout."
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 163,
                    columnNumber: 334
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 163,
            columnNumber: 11
        }, this);
        $[19] = t15;
    } else {
        t15 = $[19];
    }
    let t16;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = [
            "Month 1",
            "Month 2",
            "Month 3"
        ];
        $[20] = t16;
    } else {
        t16 = $[20];
    }
    let t17;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "hidden lg:flex items-center justify-center pointer-events-none",
            children: t16.map(_LandingSectionsAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 177,
            columnNumber: 11
        }, this);
        $[21] = t17;
    } else {
        t17 = $[21];
    }
    let t18;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = [
            1,
            2,
            3
        ];
        $[22] = t18;
    } else {
        t18 = $[22];
    }
    let t19;
    if ($[23] !== selectedMilestoneId) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:absolute lg:inset-x-0 lg:top-[132px] space-y-4",
            children: t18.map({
                "LandingSections[(anonymous)()]": (rowNum)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROADMAP_MILESTONES"].filter({
                            "LandingSections[(anonymous)() > ROADMAP_MILESTONES.filter()]": (m_1)=>m_1.row === rowNum
                        }["LandingSections[(anonymous)() > ROADMAP_MILESTONES.filter()]"]).map({
                            "LandingSections[(anonymous)() > (anonymous)()]": (milestone)=>{
                                const active = milestone.id === selectedMilestoneId;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: {
                                        "LandingSections[(anonymous)() > (anonymous)() > <button>.onClick]": ()=>setSelectedMilestoneId(milestone.id)
                                    }["LandingSections[(anonymous)() > (anonymous)() > <button>.onClick]"],
                                    className: `touch-target-btn ${milestone.colStart} ${milestone.colSpan} flex items-center gap-3 rounded-full border px-5 py-3 text-left backdrop-blur-xl transition-all duration-150 cursor-pointer ${active ? "border-[#ff7a26] bg-[#241008]/90 text-[#fff1e0] shadow-[0_8px_30px_rgba(255,122,38,0.22)]" : "border-[#ff7a26]/22 bg-[#120805]/75 text-[#e4cfc4] hover:border-[#ff9c42]/55 hover:bg-[#1d0d07]/85"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `h-2 w-2 rounded-full shrink-0 transition-colors ${active ? "bg-[#ff7a26] shadow-[0_0_8px_#ff7a26]" : "bg-[#ffb36b]/60"}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/LandingSections.tsx",
                                            lineNumber: 199,
                                            columnNumber: 492
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-medium whitespace-nowrap truncate",
                                            children: milestone.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/LandingSections.tsx",
                                            lineNumber: 199,
                                            columnNumber: 634
                                        }, this)
                                    ]
                                }, milestone.id, true, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 197,
                                    columnNumber: 22
                                }, this);
                            }
                        }["LandingSections[(anonymous)() > (anonymous)()]"])
                    }, rowNum, false, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 192,
                        columnNumber: 53
                    }, this)
            }["LandingSections[(anonymous)()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 191,
            columnNumber: 11
        }, this);
        $[23] = selectedMilestoneId;
        $[24] = t19;
    } else {
        t19 = $[24];
    }
    let t20;
    if ($[25] !== selectedMilestone.month) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-mono-tech font-medium text-[#ff9c42]",
            children: selectedMilestone.month
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 210,
            columnNumber: 11
        }, this);
        $[25] = selectedMilestone.month;
        $[26] = t20;
    } else {
        t20 = $[26];
    }
    let t21;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            "aria-hidden": "true",
            children: "·"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 218,
            columnNumber: 11
        }, this);
        $[27] = t21;
    } else {
        t21 = $[27];
    }
    let t22;
    if ($[28] !== selectedMilestone.title) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-medium text-[#faf4ee]",
            children: selectedMilestone.title
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 225,
            columnNumber: 11
        }, this);
        $[28] = selectedMilestone.title;
        $[29] = t22;
    } else {
        t22 = $[29];
    }
    let t23;
    if ($[30] !== t20 || $[31] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3 text-xs text-[#c8afa2]",
            children: [
                t20,
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 233,
            columnNumber: 11
        }, this);
        $[30] = t20;
        $[31] = t22;
        $[32] = t23;
    } else {
        t23 = $[32];
    }
    let t24;
    if ($[33] !== selectedMilestone.detail) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-[#d6bfb3]",
            children: selectedMilestone.detail
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 242,
            columnNumber: 11
        }, this);
        $[33] = selectedMilestone.detail;
        $[34] = t24;
    } else {
        t24 = $[34];
    }
    let t25;
    if ($[35] !== t23 || $[36] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-10 lg:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[#ff7a26]/22 bg-[#100704]/85 px-6 py-4 backdrop-blur-xl",
            children: [
                t23,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 250,
            columnNumber: 11
        }, this);
        $[35] = t23;
        $[36] = t24;
        $[37] = t25;
    } else {
        t25 = $[37];
    }
    let t26;
    if ($[38] !== t19 || $[39] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "technology",
            className: "scroll-mt-20 relative border-t border-[#ff7a26]/15 py-24 lg:py-32 overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10",
                children: [
                    t15,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mx-auto mt-16 max-w-[1060px]",
                        children: [
                            t17,
                            t19,
                            t25
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 259,
                        columnNumber: 197
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 259,
                columnNumber: 130
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 259,
            columnNumber: 11
        }, this);
        $[38] = t19;
        $[39] = t25;
        $[40] = t26;
    } else {
        t26 = $[40];
    }
    let t27;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex w-full items-center justify-between gap-4 px-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-display text-[clamp(2.75rem,min(12vw,16vh),9.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#ffb36b]/[0.18]",
                        children: "CORE"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 268,
                        columnNumber: 214
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-display text-[clamp(2.75rem,min(12vw,16vh),9.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#ffb36b]/[0.18]",
                        children: "SOLUTION"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 268,
                        columnNumber: 368
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 268,
                columnNumber: 145
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 268,
            columnNumber: 11
        }, this);
        $[41] = t27;
    } else {
        t27 = $[41];
    }
    let t28;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "rounded-full border border-[#ff7a26]/20 bg-[#100704]/75 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#e0cabe] backdrop-blur-md",
            children: "01. Core Hardware Architecture"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 275,
            columnNumber: 11
        }, this);
        $[42] = t28;
    } else {
        t28 = $[42];
    }
    let t29;
    if ($[43] !== activeCoreMode.metricDetail) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-10 flex flex-wrap items-center justify-between gap-3",
            children: [
                t28,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "rounded-full border border-[#ff7a26]/15 bg-[#100704]/75 px-3.5 py-1.5 font-mono-tech text-xs text-[#ffb36b] backdrop-blur-md",
                    children: activeCoreMode.metricDetail
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 282,
                    columnNumber: 97
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 282,
            columnNumber: 11
        }, this);
        $[43] = activeCoreMode.metricDetail;
        $[44] = t29;
    } else {
        t29 = $[44];
    }
    let t30;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-20 mx-auto my-8 h-[240px] sm:h-[320px] lg:h-[360px] w-full max-w-[480px]"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 290,
            columnNumber: 11
        }, this);
        $[45] = t30;
    } else {
        t30 = $[45];
    }
    let t31;
    if ($[46] !== activeCoreModeId) {
        t31 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CORE_SOLUTION_MODES"].map({
            "LandingSections[CORE_SOLUTION_MODES.map()]": (mode)=>{
                const active_0 = mode.id === activeCoreModeId;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "LandingSections[CORE_SOLUTION_MODES.map() > <button>.onClick]": ()=>setActiveCoreModeId(mode.id)
                    }["LandingSections[CORE_SOLUTION_MODES.map() > <button>.onClick]"],
                    className: `touch-target-btn inline-flex items-center gap-3 rounded-full border px-5 py-3 text-xs font-medium backdrop-blur-xl transition-all duration-150 cursor-pointer ${active_0 ? "border-[#ff7a26] bg-[#241008]/90 text-[#fff1e0] shadow-[0_8px_28px_rgba(255,122,38,0.22)]" : "border-[#ff7a26]/22 bg-[#120805]/80 text-[#d8c1b5] hover:border-[#ff9c42]/55 hover:text-[#faf4ee]"}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `h-2 w-2 rounded-full ${active_0 ? "bg-[#ff7a26] shadow-[0_0_8px_#ff7a26]" : "bg-[#ffb36b]/50"}`
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 302,
                            columnNumber: 457
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: mode.pillLabel
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 302,
                            columnNumber: 574
                        }, this)
                    ]
                }, mode.id, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 300,
                    columnNumber: 16
                }, this);
            }
        }["LandingSections[CORE_SOLUTION_MODES.map()]"]);
        $[46] = activeCoreModeId;
        $[47] = t31;
    } else {
        t31 = $[47];
    }
    let t32;
    if ($[48] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center gap-3",
            children: t31
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 312,
            columnNumber: 11
        }, this);
        $[48] = t31;
        $[49] = t32;
    } else {
        t32 = $[49];
    }
    let t33;
    if ($[50] !== activeCoreMode.cardTitle) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "font-display text-sm font-semibold text-[#faf4ee]",
            children: activeCoreMode.cardTitle
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 320,
            columnNumber: 11
        }, this);
        $[50] = activeCoreMode.cardTitle;
        $[51] = t33;
    } else {
        t33 = $[51];
    }
    let t34;
    if ($[52] !== activeCoreMode.cardDescription) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "mt-1.5 text-xs leading-relaxed text-[#c8afa2]",
            children: activeCoreMode.cardDescription
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 328,
            columnNumber: 11
        }, this);
        $[52] = activeCoreMode.cardDescription;
        $[53] = t34;
    } else {
        t34 = $[53];
    }
    let t35;
    if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "48",
            cy: "48",
            r: 38,
            stroke: "rgba(255, 179, 107, 0.16)",
            strokeWidth: "6",
            fill: "none"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 336,
            columnNumber: 11
        }, this);
        $[54] = t35;
    } else {
        t35 = $[54];
    }
    let t36;
    if ($[55] !== ringOffset) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 96 96",
            className: "h-full w-full -rotate-90",
            children: [
                t35,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "48",
                    cy: "48",
                    r: 38,
                    stroke: "#ff7a26",
                    strokeWidth: "6",
                    strokeLinecap: "round",
                    strokeDasharray: ringCircumference,
                    strokeDashoffset: ringOffset,
                    fill: "none",
                    className: "transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,122,38,0.55)]"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 343,
                    columnNumber: 78
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 343,
            columnNumber: 11
        }, this);
        $[55] = ringOffset;
        $[56] = t36;
    } else {
        t36 = $[56];
    }
    let t37;
    if ($[57] !== activeCoreMode.percent) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-mono-tech absolute inset-0 flex items-center justify-center text-lg font-semibold text-[#fff1e0]",
            children: [
                activeCoreMode.percent,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 351,
            columnNumber: 11
        }, this);
        $[57] = activeCoreMode.percent;
        $[58] = t37;
    } else {
        t37 = $[58];
    }
    let t38;
    if ($[59] !== t36 || $[60] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative mx-auto mt-5 h-24 w-24",
            children: [
                t36,
                t37
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 359,
            columnNumber: 11
        }, this);
        $[59] = t36;
        $[60] = t37;
        $[61] = t38;
    } else {
        t38 = $[61];
    }
    let t39;
    if ($[62] !== t33 || $[63] !== t34 || $[64] !== t38) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full sm:w-64 rounded-2xl border border-[#ff7a26]/28 bg-[#120805]/85 p-6 text-center backdrop-blur-xl lg:-mt-44 shadow-[0_20px_50px_rgba(0,0,0,0.65)]",
            children: [
                t33,
                t34,
                t38
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 368,
            columnNumber: 11
        }, this);
        $[62] = t33;
        $[63] = t34;
        $[64] = t38;
        $[65] = t39;
    } else {
        t39 = $[65];
    }
    let t40;
    if ($[66] !== t32 || $[67] !== t39) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-30 flex flex-col lg:flex-row lg:items-end justify-between gap-6",
            children: [
                t32,
                t39
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 378,
            columnNumber: 11
        }, this);
        $[66] = t32;
        $[67] = t39;
        $[68] = t40;
    } else {
        t40 = $[68];
    }
    let t41;
    if ($[69] !== t29 || $[70] !== t40) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "explore",
            className: "scroll-mt-20 relative border-t border-[#ff7a26]/15 py-24 lg:py-32 overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative min-h-[480px] sm:min-h-[560px] flex flex-col justify-between",
                    children: [
                        t27,
                        t29,
                        t30,
                        t40
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 387,
                    columnNumber: 189
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 387,
                columnNumber: 127
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 387,
            columnNumber: 11
        }, this);
        $[69] = t29;
        $[70] = t40;
        $[71] = t41;
    } else {
        t41 = $[71];
    }
    let t42;
    if ($[72] === Symbol.for("react.memo_cache_sentinel")) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute left-[4%] top-[8%] h-72 w-72 rounded-full border border-[#ff7a26]/15"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 396,
            columnNumber: 11
        }, this);
        $[72] = t42;
    } else {
        t42 = $[72];
    }
    let t43;
    if ($[73] === Symbol.for("react.memo_cache_sentinel")) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pt-4 lg:pt-14 lg:pl-10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.02] tracking-tight text-[#faf4ee] drop-shadow-[0_8px_28px_rgba(7,3,2,0.85)]",
                    children: "Spatial Vision"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 403,
                    columnNumber: 51
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-display mt-2 lg:pl-44 text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.02] tracking-tight bg-gradient-to-r from-[#ffd8b0] to-[#ff7a26]/75 bg-clip-text text-transparent",
                    children: "is Essential"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 403,
                    columnNumber: 237
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 403,
            columnNumber: 11
        }, this);
        $[73] = t43;
    } else {
        t43 = $[73];
    }
    let t44;
    if ($[74] === Symbol.for("react.memo_cache_sentinel")) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ff7a26] to-[#ffb36b] text-[#070302]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__["UserCheck"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 410,
                columnNumber: 144
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 410,
            columnNumber: 11
        }, this);
        $[74] = t44;
    } else {
        t44 = $[74];
    }
    let t45;
    if ($[75] === Symbol.for("react.memo_cache_sentinel")) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-20 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10",
            children: [
                t43,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full sm:w-[276px] rounded-2xl border border-[#ff7a26]/25 bg-[#120805]/85 p-6 backdrop-blur-xl shrink-0 shadow-[0_20px_50px_rgba(0,0,0,0.6)]",
                    children: [
                        t44,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-display mt-5 text-base font-semibold leading-snug text-[#faf4ee]",
                            children: [
                                "Instant user",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 417,
                                    columnNumber: 376
                                }, this),
                                "access"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 417,
                            columnNumber: 278
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2.5 text-xs leading-relaxed text-[#c8afa2]",
                            children: "Auto-IPD iris calibration lets design teams step into shared spatial rooms anytime, anywhere."
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 417,
                            columnNumber: 393
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 417,
                    columnNumber: 114
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 417,
            columnNumber: 11
        }, this);
        $[75] = t45;
    } else {
        t45 = $[75];
    }
    let t46;
    if ($[76] === Symbol.for("react.memo_cache_sentinel")) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ff7a26] to-[#ffb36b] text-[#070302]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 424,
                columnNumber: 144
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 424,
            columnNumber: 11
        }, this);
        $[76] = t46;
    } else {
        t46 = $[76];
    }
    let t47;
    let t48;
    if ($[77] === Symbol.for("react.memo_cache_sentinel")) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full sm:w-[276px] rounded-2xl border border-[#ff7a26]/25 bg-[#120805]/85 p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)]",
                children: [
                    t46,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-display mt-5 text-base font-semibold leading-snug text-[#faf4ee]",
                        children: [
                            "Advanced secure",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 432,
                                columnNumber: 298
                            }, this),
                            "system"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 432,
                        columnNumber: 197
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2.5 text-xs leading-relaxed text-[#c8afa2]",
                        children: "On-device spatial encryption and air-gapped CAD streaming keep proprietary models safe and reliable."
                    }, void 0, false, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 432,
                        columnNumber: 315
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 432,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 432,
            columnNumber: 11
        }, this);
        t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-4 mx-auto h-[220px] sm:h-[260px] w-full max-w-[300px]"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 433,
            columnNumber: 11
        }, this);
        $[77] = t47;
        $[78] = t48;
    } else {
        t47 = $[77];
        t48 = $[78];
    }
    let t49;
    if ($[79] !== onOpenOrder) {
        t49 = ({
            "LandingSections[<button>.onClick]": ()=>onOpenOrder("prism-pro")
        })["LandingSections[<button>.onClick]"];
        $[79] = onOpenOrder;
        $[80] = t49;
    } else {
        t49 = $[80];
    }
    let t50;
    let t51;
    if ($[81] === Symbol.for("react.memo_cache_sentinel")) {
        t50 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Explore Studio Editions"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 453,
            columnNumber: 11
        }, this);
        t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 454,
            columnNumber: 11
        }, this);
        $[81] = t50;
        $[82] = t51;
    } else {
        t50 = $[81];
        t51 = $[82];
    }
    let t52;
    if ($[83] !== t49) {
        t52 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "experiences",
            className: "scroll-mt-20 relative border-t border-[#ff7a26]/15 py-24 lg:py-32 overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative mx-auto max-w-[1120px] min-h-[540px] flex flex-col justify-between",
                    children: [
                        t42,
                        t45,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-20 mt-10 lg:-mt-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-8",
                            children: [
                                t47,
                                t48,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:col-span-4 flex lg:justify-end",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: t49,
                                        className: "touch-target-btn inline-flex items-center gap-2 rounded-full border border-[#ff7a26]/45 bg-[#1a0a04]/85 px-6 py-3 text-xs font-medium text-[#faf4ee] backdrop-blur-md transition-all duration-150 hover:bg-[#ff7a26] hover:text-[#070302] cursor-pointer",
                                        children: [
                                            t50,
                                            t51
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/LandingSections.tsx",
                                        lineNumber: 463,
                                        columnNumber: 452
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 463,
                                    columnNumber: 401
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 463,
                            columnNumber: 296
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 463,
                    columnNumber: 193
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 463,
                columnNumber: 131
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 463,
            columnNumber: 11
        }, this);
        $[83] = t49;
        $[84] = t52;
    } else {
        t52 = $[84];
    }
    let t53;
    if ($[85] !== onOpenOrder) {
        t53 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EDITION_TIERS"].map({
            "LandingSections[EDITION_TIERS.map()]": (tier)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `rounded-2xl border p-7 sm:p-8 flex flex-col justify-between backdrop-blur-xl transition-colors ${tier.recommended ? "border-[#ff7a26]/55 bg-[#170b06]/76 shadow-[0_24px_60px_rgba(255,122,38,0.12)]" : "border-[#ff7a26]/20 bg-[#100704]/72"}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-medium text-[#ffb36b]",
                                                    children: [
                                                        tier.storageDefault,
                                                        tier.recommended ? " \xB7 Recommended for Teams" : ""
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/LandingSections.tsx",
                                                    lineNumber: 472,
                                                    columnNumber: 393
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-display mt-1.5 text-2xl font-semibold text-[#faf4ee]",
                                                    children: tier.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/LandingSections.tsx",
                                                    lineNumber: 472,
                                                    columnNumber: 523
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/LandingSections.tsx",
                                            lineNumber: 472,
                                            columnNumber: 388
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-mono-tech text-3xl font-semibold text-[#faf4ee]",
                                            children: [
                                                "$",
                                                tier.price
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/LandingSections.tsx",
                                            lineNumber: 472,
                                            columnNumber: 619
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 472,
                                    columnNumber: 331
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-sm leading-relaxed text-[#c8afa2]",
                                    children: tier.tagline
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 472,
                                    columnNumber: 710
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "mt-6 space-y-3 border-t border-[#ff7a26]/15 pt-6",
                                    children: tier.highlights.map(_LandingSectionsEDITION_TIERSMapTierHighlightsMap)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 472,
                                    columnNumber: 787
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 472,
                            columnNumber: 326
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: {
                                "LandingSections[EDITION_TIERS.map() > <button>.onClick]": ()=>onOpenOrder(tier.id)
                            }["LandingSections[EDITION_TIERS.map() > <button>.onClick]"],
                            className: `touch-target-btn mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold transition-all duration-150 cursor-pointer ${tier.recommended ? "bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] text-[#070302] shadow-[0_10px_30px_rgba(255,122,38,0.3)] hover:opacity-95" : "border border-[#ff7a26]/40 bg-transparent text-[#faf4ee] hover:bg-[#ff7a26] hover:text-[#070302]"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        "Configure ",
                                        tier.name
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 474,
                                    columnNumber: 487
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 474,
                                    columnNumber: 521
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 472,
                            columnNumber: 935
                        }, this)
                    ]
                }, tier.id, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 472,
                    columnNumber: 55
                }, this)
        }["LandingSections[EDITION_TIERS.map()]"]);
        $[85] = onOpenOrder;
        $[86] = t53;
    } else {
        t53 = $[86];
    }
    let t54;
    if ($[87] !== t53) {
        t54 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
            children: t53
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 483,
            columnNumber: 11
        }, this);
        $[87] = t53;
        $[88] = t54;
    } else {
        t54 = $[88];
    }
    let t55;
    if ($[89] === Symbol.for("react.memo_cache_sentinel")) {
        t55 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs font-medium tracking-wide text-[#ffb36b]",
                    children: "Verified Field Reports"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 491,
                    columnNumber: 16
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "font-display mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#faf4ee]",
                    children: "Rated 4.9 across 750+ studio deployments."
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 491,
                    columnNumber: 106
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 491,
            columnNumber: 11
        }, this);
        $[89] = t55;
    } else {
        t55 = $[89];
    }
    let t56;
    if ($[90] === Symbol.for("react.memo_cache_sentinel")) {
        t56 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-20 flex flex-col gap-4 rounded-2xl border border-[#ff7a26]/15 bg-[#100704]/68 p-6 backdrop-blur-xl sm:flex-row sm:items-end sm:justify-between",
            children: [
                t55,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 text-xs text-[#d6bfb3]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                            className: "h-4 w-4 fill-[#ff7a26] text-[#ff7a26]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 498,
                            columnNumber: 243
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono-tech font-semibold text-[#faf4ee]",
                            children: "4.9 / 5.0"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 498,
                            columnNumber: 301
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            children: "·"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 498,
                            columnNumber: 379
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "750+ verified hardware owners"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 498,
                            columnNumber: 412
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 498,
                    columnNumber: 179
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 498,
            columnNumber: 11
        }, this);
        $[90] = t56;
    } else {
        t56 = $[90];
    }
    let t57;
    if ($[91] === Symbol.for("react.memo_cache_sentinel")) {
        t57 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3",
            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CUSTOMER_REVIEWS"].map(_LandingSectionsCUSTOMER_REVIEWSMap)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 505,
            columnNumber: 11
        }, this);
        $[91] = t57;
    } else {
        t57 = $[91];
    }
    let t58;
    if ($[92] === Symbol.for("react.memo_cache_sentinel")) {
        t58 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs font-medium tracking-wide text-[#ffb36b]",
                    children: "About MetaLeaf"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 512,
                    columnNumber: 16
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "font-display mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#faf4ee] [text-wrap:balance]",
                    children: "Request a private studio evaluation kit for your team."
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 512,
                    columnNumber: 98
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-4 max-w-lg text-sm leading-relaxed text-[#c8afa2]",
                    children: "MetaLeaf engineers standalone optical hardware in Zurich and San Francisco. Book a 14-day hardware trial with dedicated OpenXR integration support for industrial design, simulation, or spatial software teams."
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 512,
                    columnNumber: 276
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 512,
            columnNumber: 11
        }, this);
        $[92] = t58;
    } else {
        t58 = $[92];
    }
    let t59;
    if ($[93] === Symbol.for("react.memo_cache_sentinel")) {
        t59 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-6 flex flex-col justify-between",
            children: [
                t58,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-8 grid grid-cols-2 gap-6 border-t border-[#ff7a26]/15 pt-6 max-w-md",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-mono-tech text-xl font-semibold text-[#ffb36b]",
                                    children: "14-Day"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 519,
                                    columnNumber: 170
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-[#c8afa2]",
                                    children: "On-site studio trial"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 519,
                                    columnNumber: 247
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 519,
                            columnNumber: 165
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-mono-tech text-xl font-semibold text-[#ffb36b]",
                                    children: "24h"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 519,
                                    columnNumber: 325
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-[#c8afa2]",
                                    children: "Solutions architect reply"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 519,
                                    columnNumber: 399
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LandingSections.tsx",
                            lineNumber: 519,
                            columnNumber: 320
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 519,
                    columnNumber: 77
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 519,
            columnNumber: 11
        }, this);
        $[93] = t59;
    } else {
        t59 = $[93];
    }
    let t60;
    if ($[94] !== demoCompany || $[95] !== demoEmail || $[96] !== demoError || $[97] !== demoName || $[98] !== demoSubmitted || $[99] !== demoTeamSize || $[100] !== handleDemoSubmit) {
        t60 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            id: "about",
            className: "scroll-mt-24 mt-16 grid grid-cols-1 gap-8 rounded-2xl border border-[#ff7a26]/22 bg-[#100704]/76 p-7 sm:p-8 lg:grid-cols-12 lg:p-12 backdrop-blur-xl",
            children: [
                t59,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "lg:col-span-6",
                    children: demoSubmitted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full flex-col justify-center rounded-xl border border-[#ff7a26]/30 bg-[#070302]/80 p-8 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#ff7a26] text-[#070302]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                    className: "h-5 w-5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LandingSections.tsx",
                                    lineNumber: 526,
                                    columnNumber: 474
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 526,
                                columnNumber: 364
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "font-display mt-4 text-xl font-semibold text-[#faf4ee]",
                                children: "Evaluation Request Received"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 526,
                                columnNumber: 510
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm text-[#c8afa2]",
                                children: [
                                    "Thank you, ",
                                    demoName,
                                    ". Our hardware specialists will reach out to",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#faf4ee]",
                                        children: demoEmail
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LandingSections.tsx",
                                        lineNumber: 526,
                                        columnNumber: 726
                                    }, this),
                                    " within 24 hours regarding your ",
                                    demoTeamSize,
                                    " deployment."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 526,
                                columnNumber: 613
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: {
                                    "LandingSections[<button>.onClick]": ()=>{
                                        setDemoSubmitted(false);
                                        setDemoName("");
                                        setDemoEmail("");
                                        setDemoCompany("");
                                    }
                                }["LandingSections[<button>.onClick]"],
                                className: "touch-target-btn mx-auto mt-6 rounded-full border border-[#ff7a26]/40 px-5 py-2 text-xs font-medium text-[#faf4ee] hover:bg-[#ff7a26] hover:text-[#070302] transition-colors cursor-pointer",
                                children: "Submit Another Request"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 526,
                                columnNumber: 839
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 526,
                        columnNumber: 241
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: handleDemoSubmit,
                        noValidate: true,
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "demo-name",
                                                className: "block text-xs font-medium text-[#e0cabe]",
                                                children: "Full Name"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 533,
                                                columnNumber: 425
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "demo-name",
                                                type: "text",
                                                value: demoName,
                                                onChange: {
                                                    "LandingSections[<input>.onChange]": (e_0)=>setDemoName(e_0.target.value)
                                                }["LandingSections[<input>.onChange]"],
                                                placeholder: "Alex Morgan",
                                                className: "mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 533,
                                                columnNumber: 522
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/LandingSections.tsx",
                                        lineNumber: 533,
                                        columnNumber: 420
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "demo-email",
                                                className: "block text-xs font-medium text-[#e0cabe]",
                                                children: "Work Email"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 535,
                                                columnNumber: 278
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "demo-email",
                                                type: "email",
                                                value: demoEmail,
                                                onChange: {
                                                    "LandingSections[<input>.onChange]": (e_1)=>setDemoEmail(e_1.target.value)
                                                }["LandingSections[<input>.onChange]"],
                                                placeholder: "alex@studio.com",
                                                className: "mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 535,
                                                columnNumber: 377
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/LandingSections.tsx",
                                        lineNumber: 535,
                                        columnNumber: 273
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 533,
                                columnNumber: 365
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "demo-company",
                                                className: "block text-xs font-medium text-[#e0cabe]",
                                                children: "Company / Studio"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 537,
                                                columnNumber: 343
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "demo-company",
                                                type: "text",
                                                value: demoCompany,
                                                onChange: {
                                                    "LandingSections[<input>.onChange]": (e_2)=>setDemoCompany(e_2.target.value)
                                                }["LandingSections[<input>.onChange]"],
                                                placeholder: "Vektor Mobility",
                                                className: "mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 537,
                                                columnNumber: 450
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/LandingSections.tsx",
                                        lineNumber: 537,
                                        columnNumber: 338
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "demo-size",
                                                className: "block text-xs font-medium text-[#e0cabe]",
                                                children: "Deployment Size"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 539,
                                                columnNumber: 282
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                id: "demo-size",
                                                value: demoTeamSize,
                                                onChange: {
                                                    "LandingSections[<select>.onChange]": (e_3)=>setDemoTeamSize(e_3.target.value)
                                                }["LandingSections[<select>.onChange]"],
                                                className: "mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] focus:border-[#ff7a26] focus:outline-none",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "1\u20134 headsets",
                                                        children: "1–4 headsets"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/LandingSections.tsx",
                                                        lineNumber: 541,
                                                        columnNumber: 213
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "5\u201320 headsets",
                                                        children: "5–20 headsets"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/LandingSections.tsx",
                                                        lineNumber: 541,
                                                        columnNumber: 270
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "20\u2013100+ headsets",
                                                        children: "20–100+ headsets"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/LandingSections.tsx",
                                                        lineNumber: 541,
                                                        columnNumber: 329
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/LandingSections.tsx",
                                                lineNumber: 539,
                                                columnNumber: 385
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/LandingSections.tsx",
                                        lineNumber: 539,
                                        columnNumber: 277
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 537,
                                columnNumber: 283
                            }, this),
                            demoError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                role: "alert",
                                className: "text-xs font-medium text-[#ffb36b]",
                                children: demoError
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 541,
                                columnNumber: 429
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                className: "touch-target-btn mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-3 text-xs font-semibold text-[#070302] shadow-[0_10px_28px_rgba(255,122,38,0.28)] transition-opacity hover:opacity-95 cursor-pointer",
                                children: "Request Studio Evaluation"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 541,
                                columnNumber: 508
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 533,
                        columnNumber: 291
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 526,
                    columnNumber: 193
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 526,
            columnNumber: 11
        }, this);
        $[94] = demoCompany;
        $[95] = demoEmail;
        $[96] = demoError;
        $[97] = demoName;
        $[98] = demoSubmitted;
        $[99] = demoTeamSize;
        $[100] = handleDemoSubmit;
        $[101] = t60;
    } else {
        t60 = $[101];
    }
    let t61;
    if ($[102] !== t54 || $[103] !== t60) {
        t61 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "reviews",
            className: "scroll-mt-20 border-t border-[#ff7a26]/15 py-20 lg:py-28",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10",
                children: [
                    t54,
                    t56,
                    t57,
                    t60
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 555,
                columnNumber: 102
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 555,
            columnNumber: 11
        }, this);
        $[102] = t54;
        $[103] = t60;
        $[104] = t61;
    } else {
        t61 = $[104];
    }
    let t62;
    if ($[105] === Symbol.for("react.memo_cache_sentinel")) {
        t62 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10 pt-10 pb-20 text-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-lg rounded-full border border-[#ff7a26]/20 bg-[#100704]/70 px-6 py-3 backdrop-blur-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#ffb36b]",
                    children: "Prism VR · Full 360° Orbital Showcase Complete"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 564,
                    columnNumber: 214
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 564,
                columnNumber: 97
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 564,
            columnNumber: 11
        }, this);
        $[105] = t62;
    } else {
        t62 = $[105];
    }
    let t63;
    if ($[106] === Symbol.for("react.memo_cache_sentinel")) {
        t63 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2.5 text-[#faf4ee]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex h-4 w-4 items-center justify-center rounded-[4px] border border-[#ff7a26]"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 571,
                    columnNumber: 69
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-display text-sm font-semibold",
                    children: "MetaLeaf"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 571,
                    columnNumber: 168
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs text-[#93786a]",
                    children: "· Prism VR Hardware"
                }, void 0, false, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 571,
                    columnNumber: 236
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 571,
            columnNumber: 11
        }, this);
        $[106] = t63;
    } else {
        t63 = $[106];
    }
    let t64;
    if ($[107] === Symbol.for("react.memo_cache_sentinel")) {
        t64 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
            className: "border-t border-[#ff7a26]/15 bg-[#070302]/85 py-10 backdrop-blur-xl",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 md:px-10",
                children: [
                    t63,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-6 text-xs text-[#c8afa2]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#technology",
                                className: "hover:text-[#ffb36b] transition-colors",
                                children: "Technology"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 578,
                                columnNumber: 316
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#explore",
                                className: "hover:text-[#ffb36b] transition-colors",
                                children: "Explore"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 578,
                                columnNumber: 403
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#experiences",
                                className: "hover:text-[#ffb36b] transition-colors",
                                children: "Experiences"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 578,
                                columnNumber: 484
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#reviews",
                                className: "hover:text-[#ffb36b] transition-colors",
                                children: "Reviews"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 578,
                                columnNumber: 573
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#93786a]",
                                children: "© 2026 MetaLeaf Hardware Inc."
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 578,
                                columnNumber: 654
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 578,
                        columnNumber: 242
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 578,
                columnNumber: 99
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 578,
            columnNumber: 11
        }, this);
        $[107] = t64;
    } else {
        t64 = $[107];
    }
    let t65;
    if ($[108] !== t26 || $[109] !== t41 || $[110] !== t52 || $[111] !== t61) {
        t65 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: lowerWrapperRef,
            className: "relative bg-[#070302] text-[#faf4ee]",
            children: [
                t13,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-10 -mt-[100dvh]",
                    children: [
                        t26,
                        t41,
                        t52,
                        t61,
                        t62,
                        t64
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LandingSections.tsx",
                    lineNumber: 585,
                    columnNumber: 92
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 585,
            columnNumber: 11
        }, this);
        $[108] = t26;
        $[109] = t41;
        $[110] = t52;
        $[111] = t61;
        $[112] = t65;
    } else {
        t65 = $[112];
    }
    return t65;
}
_s(LandingSections, "R9qS+AfOCQP0I8XujCRipQwSxR0=");
_c = LandingSections;
function _LandingSectionsCUSTOMER_REVIEWSMap(review) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "rounded-2xl border border-[#ff7a26]/20 bg-[#100704]/74 p-7 flex flex-col justify-between backdrop-blur-xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1 text-[#ff7a26]",
                                children: Array.from({
                                    length: review.rating
                                }).map(_LandingSectionsCUSTOMER_REVIEWSMapAnonymous)
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 597,
                                columnNumber: 215
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono-tech text-[11px] text-[#ffb36b]",
                                children: review.outcomeMetric
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 599,
                                columnNumber: 70
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 597,
                        columnNumber: 158
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-5 text-sm leading-relaxed text-[#efe2da]",
                        children: [
                            "“",
                            review.quote,
                            "”"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 599,
                        columnNumber: 165
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 597,
                columnNumber: 153
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-6 flex items-center gap-3.5 border-t border-[#ff7a26]/15 pt-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: review.avatar,
                        alt: review.name,
                        width: 40,
                        height: 40,
                        className: "h-10 w-10 rounded-full border border-[#ff7a26]/30 object-cover"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 599,
                        columnNumber: 332
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-medium text-[#faf4ee]",
                                children: review.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 599,
                                columnNumber: 482
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-[#c8afa2]",
                                children: [
                                    review.role,
                                    " · ",
                                    review.company
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/LandingSections.tsx",
                                lineNumber: 599,
                                columnNumber: 549
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LandingSections.tsx",
                        lineNumber: 599,
                        columnNumber: 477
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 599,
                columnNumber: 250
            }, this)
        ]
    }, review.id, true, {
        fileName: "[project]/src/components/LandingSections.tsx",
        lineNumber: 597,
        columnNumber: 10
    }, this);
}
function _LandingSectionsCUSTOMER_REVIEWSMapAnonymous(_, idx) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
        className: "h-3.5 w-3.5 fill-[#ff7a26]"
    }, idx, false, {
        fileName: "[project]/src/components/LandingSections.tsx",
        lineNumber: 602,
        columnNumber: 10
    }, this);
}
function _LandingSectionsEDITION_TIERSMapTierHighlightsMap(feature) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex items-start gap-3 text-sm text-[#efe2da]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                className: "mt-0.5 h-4 w-4 text-[#ff7a26] shrink-0"
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 605,
                columnNumber: 86
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: feature
            }, void 0, false, {
                fileName: "[project]/src/components/LandingSections.tsx",
                lineNumber: 605,
                columnNumber: 146
            }, this)
        ]
    }, feature, true, {
        fileName: "[project]/src/components/LandingSections.tsx",
        lineNumber: 605,
        columnNumber: 10
    }, this);
}
function _LandingSectionsAnonymous(monthLabel) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "-mx-8 flex h-[360px] w-[360px] flex-col items-center rounded-full border border-dashed border-[#ff9c42]/30 bg-[#0d0603]/20 pt-12 backdrop-blur-[2px]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-sm font-medium text-[#ffd8b0]",
            children: monthLabel
        }, void 0, false, {
            fileName: "[project]/src/components/LandingSections.tsx",
            lineNumber: 608,
            columnNumber: 193
        }, this)
    }, monthLabel, false, {
        fileName: "[project]/src/components/LandingSections.tsx",
        lineNumber: 608,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "LandingSections");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Navbar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const NAV_LINKS = [
    {
        label: 'Technology',
        href: '#technology'
    },
    {
        label: 'Explore',
        href: '#explore'
    },
    {
        label: 'Experiences',
        href: '#experiences'
    },
    {
        label: 'About Us',
        href: '#about'
    }
];
function Navbar(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(24);
    if ($[0] !== "77885e6e34ccf973f9b46cb892f84f56125b250928e172d615c63d1d14056182") {
        for(let $i = 0; $i < 24; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "77885e6e34ccf973f9b46cb892f84f56125b250928e172d615c63d1d14056182";
    }
    const { onOpenOrder } = t0;
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "Navbar[useEffect()]": ()=>{
                const onScroll = {
                    "Navbar[useEffect() > onScroll]": ()=>{
                        setScrolled(window.scrollY > 24);
                    }
                }["Navbar[useEffect() > onScroll]"];
                onScroll();
                window.addEventListener("scroll", onScroll, {
                    passive: true
                });
                return ()=>window.removeEventListener("scroll", onScroll);
            }
        })["Navbar[useEffect()]"];
        t2 = [];
        $[1] = t1;
        $[2] = t2;
    } else {
        t1 = $[1];
        t2 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    const t3 = `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-[#ff7a26]/15 bg-[#070302]/82 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]" : "bg-gradient-to-b from-[#070302]/85 via-[#070302]/40 to-transparent"}`;
    let t4;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: "#top",
            className: "group flex items-center gap-2.5 text-[#faf4ee] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] rounded-md",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "relative flex h-5 w-5 items-center justify-center rounded-[5px] border-2 border-[#ff7a26] transition-transform duration-200 group-hover:scale-105 shadow-[0_0_12px_rgba(255,122,38,0.35)]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-1.5 w-1.5 rounded-[1px] bg-[#fff1e0]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 63,
                        columnNumber: 403
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 63,
                    columnNumber: 199
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-display text-base font-semibold tracking-tight",
                    children: "MetaLeaf"
                }, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 63,
                    columnNumber: 469
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 63,
            columnNumber: 10
        }, this);
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Primary Navigation",
            className: "hidden md:flex items-center gap-8 text-[13px] font-medium text-[#c8afa2]",
            children: NAV_LINKS.map(_NavbarNAV_LINKSMap)
        }, void 0, false, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 70,
            columnNumber: 10
        }, this);
        $[4] = t5;
    } else {
        t5 = $[4];
    }
    let t6;
    if ($[5] !== onOpenOrder) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: onOpenOrder,
            className: "touch-target-btn hidden sm:inline-flex items-center justify-center rounded-full border border-[#ff7a26]/45 bg-[#1a0a04]/70 px-5 py-2 text-xs font-medium text-[#faf4ee] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#ff7a26] hover:bg-[#ff7a26] hover:text-[#070302] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] cursor-pointer",
            children: "Get Started"
        }, void 0, false, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 77,
            columnNumber: 10
        }, this);
        $[5] = onOpenOrder;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    let t7;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "Navbar[<button>.onClick]": ()=>setMobileMenuOpen(_NavbarButtonOnClickSetMobileMenuOpen)
        })["Navbar[<button>.onClick]"];
        $[7] = t7;
    } else {
        t7 = $[7];
    }
    const t8 = mobileMenuOpen ? "Close navigation menu" : "Open navigation menu";
    let t9;
    if ($[8] !== mobileMenuOpen) {
        t9 = mobileMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 95,
            columnNumber: 27
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 95,
            columnNumber: 55
        }, this);
        $[8] = mobileMenuOpen;
        $[9] = t9;
    } else {
        t9 = $[9];
    }
    let t10;
    if ($[10] !== mobileMenuOpen || $[11] !== t8 || $[12] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t7,
            "aria-label": t8,
            "aria-expanded": mobileMenuOpen,
            className: "inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#ff7a26]/30 bg-[#140905]/80 text-[#faf4ee] transition-colors hover:bg-[#ff7a26]/20 cursor-pointer",
            children: t9
        }, void 0, false, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[10] = mobileMenuOpen;
        $[11] = t8;
        $[12] = t9;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] !== t10 || $[15] !== t6) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-4 py-4 sm:px-6 md:px-10",
            children: [
                t4,
                t5,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 shrink-0",
                    children: [
                        t6,
                        t10
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 113,
                    columnNumber: 126
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 113,
            columnNumber: 11
        }, this);
        $[14] = t10;
        $[15] = t6;
        $[16] = t11;
    } else {
        t11 = $[16];
    }
    let t12;
    if ($[17] !== mobileMenuOpen || $[18] !== onOpenOrder) {
        t12 = mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "md:hidden border-t border-[#ff7a26]/20 bg-[#0a0402]/95 px-6 py-5 backdrop-blur-2xl",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "flex flex-col gap-2",
                children: [
                    NAV_LINKS.map({
                        "Navbar[NAV_LINKS.map()]": (item_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: item_0.href,
                                onClick: {
                                    "Navbar[NAV_LINKS.map() > <a>.onClick]": ()=>setMobileMenuOpen(false)
                                }["Navbar[NAV_LINKS.map() > <a>.onClick]"],
                                className: "flex min-h-[44px] items-center text-sm font-medium text-[#e0cabe] transition-colors hover:text-[#ffb36b]",
                                children: item_0.label
                            }, item_0.href, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 123,
                                columnNumber: 48
                            }, this)
                    }["Navbar[NAV_LINKS.map()]"]),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: {
                            "Navbar[<button>.onClick]": ()=>{
                                setMobileMenuOpen(false);
                                onOpenOrder();
                            }
                        }["Navbar[<button>.onClick]"],
                        className: "touch-target-btn mt-3 w-full rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-3 text-xs font-semibold text-[#070302] transition-opacity hover:opacity-95 cursor-pointer",
                        children: "Get Started"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 126,
                        columnNumber: 39
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 122,
                columnNumber: 129
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 122,
            columnNumber: 29
        }, this);
        $[17] = mobileMenuOpen;
        $[18] = onOpenOrder;
        $[19] = t12;
    } else {
        t12 = $[19];
    }
    let t13;
    if ($[20] !== t11 || $[21] !== t12 || $[22] !== t3) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: t3,
            children: [
                t11,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 140,
            columnNumber: 11
        }, this);
        $[20] = t11;
        $[21] = t12;
        $[22] = t3;
        $[23] = t13;
    } else {
        t13 = $[23];
    }
    return t13;
}
_s(Navbar, "NqU/3hk8luj4eNxk4F8HwgSjnYk=");
_c = Navbar;
function _NavbarButtonOnClickSetMobileMenuOpen(prev) {
    return !prev;
}
function _NavbarNAV_LINKSMap(item) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: item.href,
        className: "relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#faf4ee] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#ff7a26] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#faf4ee]",
        children: item.label
    }, item.href, false, {
        fileName: "[project]/src/components/Navbar.tsx",
        lineNumber: 154,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/OrderDrawer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "OrderDrawer",
    ()=>OrderDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vrData.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function OrderDrawer(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(31);
    if ($[0] !== "01e400701f0b1c7ea5f49b97b412b1545729968c332cc9b557493117986e7ec2") {
        for(let $i = 0; $i < 31; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "01e400701f0b1c7ea5f49b97b412b1545729968c332cc9b557493117986e7ec2";
    }
    const { open, initialEdition, onClose } = t0;
    const [editionId, setEditionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialEdition);
    const [storage, setStorage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialEdition === "prism-pro" ? "512GB" : "256GB");
    const [fit, setFit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Standard");
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [orderRef, setOrderRef] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    let t2;
    if ($[1] !== onClose || $[2] !== open) {
        t1 = ({
            "OrderDrawer[useEffect()]": ()=>{
                if (!open) {
                    return;
                }
                const onKeyDown = {
                    "OrderDrawer[useEffect() > onKeyDown]": (e)=>{
                        if (e.key === "Escape") {
                            onClose();
                        }
                    }
                }["OrderDrawer[useEffect() > onKeyDown]"];
                window.addEventListener("keydown", onKeyDown);
                return ()=>window.removeEventListener("keydown", onKeyDown);
            }
        })["OrderDrawer[useEffect()]"];
        t2 = [
            open,
            onClose
        ];
        $[1] = onClose;
        $[2] = open;
        $[3] = t1;
        $[4] = t2;
    } else {
        t1 = $[3];
        t2 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    if (!open) {
        return null;
    }
    let t3;
    if ($[5] !== editionId) {
        t3 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EDITION_TIERS"].find({
            "OrderDrawer[EDITION_TIERS.find()]": (t)=>t.id === editionId
        }["OrderDrawer[EDITION_TIERS.find()]"]) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EDITION_TIERS"][0];
        $[5] = editionId;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const activeTier = t3;
    const storageUpgrade = editionId === "prism-standard" && storage === "512GB" ? 100 : 0;
    const unitPrice = activeTier.price + storageUpgrade;
    const totalPrice = unitPrice * quantity;
    let t4;
    if ($[7] !== email) {
        t4 = ({
            "OrderDrawer[handleReserve]": (e_0)=>{
                e_0.preventDefault();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email.trim())) {
                    setError("Enter a valid email address for your reservation receipt.");
                    return;
                }
                setError("");
                const code = `ML-${Math.floor(100000 + Math.random() * 900000)}`;
                setOrderRef(code);
            }
        })["OrderDrawer[handleReserve]"];
        $[7] = email;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const handleReserve = t4;
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-[#ffb36b]",
                    children: "Hardware Configurator"
                }, void 0, false, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 102,
                    columnNumber: 15
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "font-display text-xl font-semibold text-[#faf4ee]",
                    children: "Reserve MetaLeaf Prism"
                }, void 0, false, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 102,
                    columnNumber: 78
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/OrderDrawer.tsx",
            lineNumber: 102,
            columnNumber: 10
        }, this);
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/OrderDrawer.tsx",
            lineNumber: 109,
            columnNumber: 10
        }, this);
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== onClose) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between border-b border-[#ff7a26]/15 pb-5",
            children: [
                t5,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: onClose,
                    "aria-label": "Close order configurator",
                    className: "flex h-9 w-9 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#c8afa2] hover:bg-[#ff7a26]/15 hover:text-[#faf4ee] cursor-pointer",
                    children: t6
                }, void 0, false, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 116,
                    columnNumber: 99
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/OrderDrawer.tsx",
            lineNumber: 116,
            columnNumber: 10
        }, this);
        $[11] = onClose;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== activeTier.name || $[14] !== editionId || $[15] !== email || $[16] !== error || $[17] !== fit || $[18] !== handleReserve || $[19] !== onClose || $[20] !== orderRef || $[21] !== quantity || $[22] !== storage || $[23] !== totalPrice) {
        t8 = orderRef ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-10 rounded-2xl border border-[#ff7a26]/30 bg-[#070302]/80 p-6 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ff7a26] text-[#070302]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        className: "h-5 w-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/OrderDrawer.tsx",
                        lineNumber: 124,
                        columnNumber: 225
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 124,
                    columnNumber: 115
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono-tech mt-4 text-xs text-[#ffb36b]",
                    children: [
                        "Reservation ",
                        orderRef
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 124,
                    columnNumber: 261
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "font-display mt-1 text-xl font-semibold text-[#faf4ee]",
                    children: [
                        "Your ",
                        activeTier.name,
                        " is reserved"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 124,
                    columnNumber: 345
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-2 text-xs leading-relaxed text-[#c8afa2]",
                    children: [
                        "Confirmation details for ",
                        quantity,
                        "× ",
                        activeTier.name,
                        " (",
                        storage,
                        ", ",
                        fit,
                        " fit) have been queued for ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[#faf4ee]",
                            children: email
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 124,
                            columnNumber: 613
                        }, this),
                        "."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 124,
                    columnNumber: 455
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono-tech mt-5 text-2xl font-semibold text-[#faf4ee]",
                    children: [
                        "$",
                        totalPrice.toLocaleString()
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 124,
                    columnNumber: 665
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "OrderDrawer[<button>.onClick]": ()=>{
                            setOrderRef(null);
                            onClose();
                        }
                    }["OrderDrawer[<button>.onClick]"],
                    className: "touch-target-btn mt-6 w-full rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-2.5 text-xs font-semibold text-[#070302] hover:opacity-95 cursor-pointer",
                    children: "Done"
                }, void 0, false, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 124,
                    columnNumber: 772
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/OrderDrawer.tsx",
            lineNumber: 124,
            columnNumber: 21
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleReserve,
            className: "mt-6 space-y-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-4 rounded-xl border border-[#ff7a26]/20 bg-[#070302]/85 p-3.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: editionId === "prism-pro" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"].ultramodernVisor : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"].prismStrap,
                            alt: activeTier.name,
                            width: 128,
                            height: 72,
                            className: "h-16 w-22 rounded-lg object-cover"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 129,
                            columnNumber: 399
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-sm font-semibold text-[#faf4ee]",
                                    children: activeTier.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderDrawer.tsx",
                                    lineNumber: 129,
                                    columnNumber: 593
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 text-xs text-[#c8afa2]",
                                    children: "Ships within 5 business days"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderDrawer.tsx",
                                    lineNumber: 129,
                                    columnNumber: 679
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 129,
                            columnNumber: 588
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 129,
                    columnNumber: 298
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-medium text-[#e0cabe]",
                            children: "Edition"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 129,
                            columnNumber: 773
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 grid grid-cols-1 gap-2.5",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EDITION_TIERS"].map({
                                "OrderDrawer[EDITION_TIERS.map()]": (tier)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: {
                                            "OrderDrawer[EDITION_TIERS.map() > <button>.onClick]": ()=>{
                                                setEditionId(tier.id);
                                                if (tier.id === "prism-pro") {
                                                    setStorage("512GB");
                                                }
                                            }
                                        }["OrderDrawer[EDITION_TIERS.map() > <button>.onClick]"],
                                        className: `touch-target-btn flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${editionId === tier.id ? "border-[#ff7a26] bg-[#ff7a26]/10" : "border-[#ff7a26]/20 bg-[#070302] hover:border-[#ff7a26]/45"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-semibold text-[#faf4ee]",
                                                        children: tier.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/OrderDrawer.tsx",
                                                        lineNumber: 137,
                                                        columnNumber: 337
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[11px] text-[#c8afa2]",
                                                        children: tier.storageDefault
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/OrderDrawer.tsx",
                                                        lineNumber: 137,
                                                        columnNumber: 404
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/OrderDrawer.tsx",
                                                lineNumber: 137,
                                                columnNumber: 332
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono-tech text-sm font-semibold text-[#ffb36b]",
                                                children: [
                                                    "$",
                                                    tier.price
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/OrderDrawer.tsx",
                                                lineNumber: 137,
                                                columnNumber: 477
                                            }, this)
                                        ]
                                    }, tier.id, true, {
                                        fileName: "[project]/src/components/OrderDrawer.tsx",
                                        lineNumber: 130,
                                        columnNumber: 57
                                    }, this)
                            }["OrderDrawer[EDITION_TIERS.map()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 129,
                            columnNumber: 834
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 129,
                    columnNumber: 768
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-medium text-[#e0cabe]",
                            children: "Onboard Storage"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 138,
                            columnNumber: 67
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 grid grid-cols-2 gap-2.5",
                            children: [
                                "256GB",
                                "512GB"
                            ].map({
                                "OrderDrawer[(anonymous)()]": (cap)=>{
                                    const disabled = editionId === "prism-pro" && cap === "256GB";
                                    const active = storage === cap;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        disabled: disabled,
                                        onClick: {
                                            "OrderDrawer[(anonymous)() > <button>.onClick]": ()=>setStorage(cap)
                                        }["OrderDrawer[(anonymous)() > <button>.onClick]"],
                                        className: `touch-target-btn rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${active ? "border-[#ff7a26] bg-[#ff7a26] text-[#070302]" : "border-[#ff7a26]/20 bg-[#070302] text-[#e0cabe] hover:border-[#ff7a26]/45"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono-tech",
                                                children: cap
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/OrderDrawer.tsx",
                                                lineNumber: 144,
                                                columnNumber: 366
                                            }, this),
                                            editionId === "prism-standard" && cap === "512GB" && " (+$100)"
                                        ]
                                    }, cap, true, {
                                        fileName: "[project]/src/components/OrderDrawer.tsx",
                                        lineNumber: 142,
                                        columnNumber: 22
                                    }, this);
                                }
                            }["OrderDrawer[(anonymous)()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 138,
                            columnNumber: 136
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 138,
                    columnNumber: 62
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-medium text-[#e0cabe]",
                            children: "Facial Interface Fit"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 146,
                            columnNumber: 61
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 grid grid-cols-2 gap-2.5",
                            children: [
                                "Standard",
                                "Wide"
                            ].map({
                                "OrderDrawer[(anonymous)()]": (option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: {
                                            "OrderDrawer[(anonymous)() > <button>.onClick]": ()=>setFit(option)
                                        }["OrderDrawer[(anonymous)() > <button>.onClick]"],
                                        className: `touch-target-btn rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${fit === option ? "border-[#ff7a26] bg-[#ff7a26] text-[#070302]" : "border-[#ff7a26]/20 bg-[#070302] text-[#e0cabe] hover:border-[#ff7a26]/45"}`,
                                        children: [
                                            option,
                                            " Cushion"
                                        ]
                                    }, option, true, {
                                        fileName: "[project]/src/components/OrderDrawer.tsx",
                                        lineNumber: 147,
                                        columnNumber: 53
                                    }, this)
                            }["OrderDrawer[(anonymous)()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 146,
                            columnNumber: 135
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 146,
                    columnNumber: 56
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between rounded-xl border border-[#ff7a26]/20 bg-[#070302] px-4 py-2.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-medium text-[#e0cabe]",
                            children: "Quantity"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 150,
                            columnNumber: 170
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-label": "Decrease quantity",
                                    onClick: {
                                        "OrderDrawer[<button>.onClick]": ()=>setQuantity(_OrderDrawerButtonOnClickSetQuantity)
                                    }["OrderDrawer[<button>.onClick]"],
                                    className: "flex h-8 w-8 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#e0cabe] hover:bg-[#ff7a26]/15 cursor-pointer",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                        className: "h-3 w-3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderDrawer.tsx",
                                        lineNumber: 152,
                                        columnNumber: 192
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderDrawer.tsx",
                                    lineNumber: 150,
                                    columnNumber: 279
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono-tech w-5 text-center text-sm font-semibold text-[#faf4ee]",
                                    children: quantity
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderDrawer.tsx",
                                    lineNumber: 152,
                                    columnNumber: 230
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-label": "Increase quantity",
                                    onClick: {
                                        "OrderDrawer[<button>.onClick]": ()=>setQuantity(_OrderDrawerButtonOnClickSetQuantity2)
                                    }["OrderDrawer[<button>.onClick]"],
                                    className: "flex h-8 w-8 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#e0cabe] hover:bg-[#ff7a26]/15 cursor-pointer",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                        className: "h-3 w-3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderDrawer.tsx",
                                        lineNumber: 154,
                                        columnNumber: 192
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderDrawer.tsx",
                                    lineNumber: 152,
                                    columnNumber: 333
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 150,
                            columnNumber: 238
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 150,
                    columnNumber: 56
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            htmlFor: "order-email",
                            className: "block text-xs font-medium text-[#e0cabe]",
                            children: "Confirmation Email"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 154,
                            columnNumber: 246
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            id: "order-email",
                            type: "email",
                            value: email,
                            onChange: {
                                "OrderDrawer[<input>.onChange]": (e_2)=>setEmail(e_2.target.value)
                            }["OrderDrawer[<input>.onChange]"],
                            placeholder: "you@domain.com",
                            className: "mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302] px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 154,
                            columnNumber: 354
                        }, this),
                        error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            role: "alert",
                            className: "mt-1.5 text-xs text-[#ffb36b]",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 156,
                            columnNumber: 267
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 154,
                    columnNumber: 241
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-t border-[#ff7a26]/15 pt-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-baseline justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs text-[#c8afa2]",
                                    children: "Total Due on Dispatch"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderDrawer.tsx",
                                    lineNumber: 156,
                                    columnNumber: 447
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono-tech text-2xl font-semibold text-[#faf4ee]",
                                    children: [
                                        "$",
                                        totalPrice.toLocaleString()
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/OrderDrawer.tsx",
                                    lineNumber: 156,
                                    columnNumber: 516
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 156,
                            columnNumber: 394
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            className: "touch-target-btn mt-4 w-full rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-3 text-xs font-semibold text-[#070302] shadow-[0_10px_28px_rgba(255,122,38,0.3)] transition-opacity hover:opacity-95 cursor-pointer",
                            children: "Complete Reservation"
                        }, void 0, false, {
                            fileName: "[project]/src/components/OrderDrawer.tsx",
                            lineNumber: 156,
                            columnNumber: 630
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/OrderDrawer.tsx",
                    lineNumber: 156,
                    columnNumber: 343
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/OrderDrawer.tsx",
            lineNumber: 129,
            columnNumber: 240
        }, this);
        $[13] = activeTier.name;
        $[14] = editionId;
        $[15] = email;
        $[16] = error;
        $[17] = fit;
        $[18] = handleReserve;
        $[19] = onClose;
        $[20] = orderRef;
        $[21] = quantity;
        $[22] = storage;
        $[23] = totalPrice;
        $[24] = t8;
    } else {
        t8 = $[24];
    }
    let t9;
    if ($[25] !== t7 || $[26] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Configure MetaLeaf Prism VR",
            onClick: _OrderDrawerAsideOnClick,
            className: "flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#ff7a26]/25 bg-[#0e0604] p-6 sm:p-8 text-[#faf4ee]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t7,
                    t8
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/OrderDrawer.tsx",
                lineNumber: 174,
                columnNumber: 274
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/OrderDrawer.tsx",
            lineNumber: 174,
            columnNumber: 10
        }, this);
        $[25] = t7;
        $[26] = t8;
        $[27] = t9;
    } else {
        t9 = $[27];
    }
    let t10;
    if ($[28] !== onClose || $[29] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm",
            onClick: onClose,
            children: t9
        }, void 0, false, {
            fileName: "[project]/src/components/OrderDrawer.tsx",
            lineNumber: 183,
            columnNumber: 11
        }, this);
        $[28] = onClose;
        $[29] = t9;
        $[30] = t10;
    } else {
        t10 = $[30];
    }
    return t10;
}
_s(OrderDrawer, "x8TjKvEyA/QRWAAzmlpXNX8FP1M=");
_c = OrderDrawer;
function _OrderDrawerButtonOnClickSetQuantity2(q_0) {
    return Math.min(20, q_0 + 1);
}
function _OrderDrawerButtonOnClickSetQuantity(q) {
    return Math.max(1, q - 1);
}
function _OrderDrawerAsideOnClick(e_1) {
    return e_1.stopPropagation();
}
var _c;
__turbopack_context__.k.register(_c, "OrderDrawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ScrollSequenceCanvas.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ScrollSequenceCanvas",
    ()=>ScrollSequenceCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$imagePreloader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/imagePreloader.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const clamp = (value, min, max)=>Math.min(max, Math.max(min, value));
function ScrollSequenceCanvas({ frameCount, getFrameUrl, scrollContainerRef, reducedMotionFrame = 1, fitMode = 'smart', className = '', onProgressUpdate, ariaLabel }) {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const onProgressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onProgressUpdate);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollSequenceCanvas.useEffect": ()=>{
            onProgressRef.current = onProgressUpdate;
        }
    }["ScrollSequenceCanvas.useEffect"], [
        onProgressUpdate
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollSequenceCanvas.useEffect": ()=>{
            const canvas = canvasRef.current;
            const container = scrollContainerRef.current;
            if (!canvas || !container || frameCount <= 0) return;
            const ctx = canvas.getContext('2d', {
                alpha: true
            });
            if (!ctx) return;
            let cancelled = false;
            const images = new Array(frameCount).fill(null);
            let targetProgress = 0;
            let shownProgress = 0;
            let lastDrawnFrame = -1;
            let lastWidth = 0;
            let lastHeight = 0;
            let rafId = null;
            let lastTickTime = 0;
            let isNearViewport = true;
            const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            let reducedMotion = motionQuery.matches;
            const getScrollProgress = {
                "ScrollSequenceCanvas.useEffect.getScrollProgress": ()=>{
                    const rect = container.getBoundingClientRect();
                    const scrollable = Math.max(1, rect.height - window.innerHeight);
                    return clamp(-rect.top / scrollable, 0, 1);
                }
            }["ScrollSequenceCanvas.useEffect.getScrollProgress"];
            const findBestLoadedImage = {
                "ScrollSequenceCanvas.useEffect.findBestLoadedImage": (targetIdx)=>{
                    const direct = images[targetIdx];
                    if (direct && direct.complete && direct.naturalWidth > 0) {
                        return direct;
                    }
                    for(let offset = 1; offset < frameCount; offset++){
                        const prev = targetIdx - offset;
                        if (prev >= 0) {
                            const imgPrev = images[prev];
                            if (imgPrev && imgPrev.complete && imgPrev.naturalWidth > 0) {
                                return imgPrev;
                            }
                        }
                        const next = targetIdx + offset;
                        if (next < frameCount) {
                            const imgNext = images[next];
                            if (imgNext && imgNext.complete && imgNext.naturalWidth > 0) {
                                return imgNext;
                            }
                        }
                    }
                    return null;
                }
            }["ScrollSequenceCanvas.useEffect.findBestLoadedImage"];
            const drawFrame = {
                "ScrollSequenceCanvas.useEffect.drawFrame": (frameIdxZeroBased, forceRedraw = false)=>{
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);
                    const displayW = canvas.clientWidth;
                    const displayH = canvas.clientHeight;
                    if (displayW === 0 || displayH === 0) return;
                    const pixelW = Math.round(displayW * dpr);
                    const pixelH = Math.round(displayH * dpr);
                    if (pixelW !== lastWidth || pixelH !== lastHeight) {
                        canvas.width = pixelW;
                        canvas.height = pixelH;
                        lastWidth = pixelW;
                        lastHeight = pixelH;
                        forceRedraw = true;
                    }
                    if (!forceRedraw && frameIdxZeroBased === lastDrawnFrame) {
                        return;
                    }
                    const img = findBestLoadedImage(frameIdxZeroBased);
                    if (!img) return;
                    lastDrawnFrame = frameIdxZeroBased;
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    ctx.clearRect(0, 0, displayW, displayH);
                    const imgW = img.naturalWidth;
                    const imgH = img.naturalHeight;
                    const viewportAspect = displayW / displayH;
                    const imageAspect = imgW / imgH;
                    let scale;
                    if (fitMode === 'cover' || viewportAspect >= imageAspect * 0.72) {
                        // Cover cleanly on landscape & tablet widths
                        scale = Math.max(displayW / imgW, displayH / imgH);
                    } else {
                        // On tall portrait mobile screens, scale to preserve the full horizontal subject without clipping the visor
                        const widthFit = displayW / imgW * 1.18;
                        const maxCover = Math.max(displayW / imgW, displayH / imgH);
                        scale = Math.min(maxCover, Math.max(displayW / imgW, widthFit));
                    }
                    const drawW = imgW * scale;
                    const drawH = imgH * scale;
                    const offsetX = (displayW - drawW) / 2;
                    const offsetY = (displayH - drawH) / 2;
                    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
                }
            }["ScrollSequenceCanvas.useEffect.drawFrame"];
            const syncStaticReducedFrame = {
                "ScrollSequenceCanvas.useEffect.syncStaticReducedFrame": ()=>{
                    const safeIdx = clamp(reducedMotionFrame - 1, 0, frameCount - 1);
                    const staticProgress = frameCount > 1 ? safeIdx / (frameCount - 1) : 0;
                    targetProgress = staticProgress;
                    shownProgress = staticProgress;
                    drawFrame(safeIdx, true);
                    onProgressRef.current?.(staticProgress, safeIdx + 1);
                }
            }["ScrollSequenceCanvas.useEffect.syncStaticReducedFrame"];
            const tick = {
                "ScrollSequenceCanvas.useEffect.tick": (now)=>{
                    if (cancelled || reducedMotion) {
                        rafId = null;
                        return;
                    }
                    const dt = Math.min(100, now - (lastTickTime || now));
                    lastTickTime = now;
                    const smoothing = 0.2;
                    const factor = 1 - Math.pow(1 - smoothing, dt / 16.667);
                    shownProgress += (targetProgress - shownProgress) * factor;
                    if (Math.abs(targetProgress - shownProgress) < 0.00045) {
                        shownProgress = targetProgress;
                        rafId = null;
                        lastTickTime = 0;
                    } else {
                        rafId = window.requestAnimationFrame(tick);
                    }
                    const frameIdx = clamp(Math.round(shownProgress * (frameCount - 1)), 0, frameCount - 1);
                    drawFrame(frameIdx);
                    onProgressRef.current?.(shownProgress, frameIdx + 1);
                }
            }["ScrollSequenceCanvas.useEffect.tick"];
            const startLoopIfNeeded = {
                "ScrollSequenceCanvas.useEffect.startLoopIfNeeded": ()=>{
                    if (reducedMotion) return;
                    if (rafId === null && isNearViewport) {
                        lastTickTime = 0;
                        rafId = window.requestAnimationFrame(tick);
                    }
                }
            }["ScrollSequenceCanvas.useEffect.startLoopIfNeeded"];
            const onScroll = {
                "ScrollSequenceCanvas.useEffect.onScroll": ()=>{
                    if (reducedMotion) return;
                    targetProgress = getScrollProgress();
                    startLoopIfNeeded();
                }
            }["ScrollSequenceCanvas.useEffect.onScroll"];
            const onResize = {
                "ScrollSequenceCanvas.useEffect.onResize": ()=>{
                    if (reducedMotion) {
                        syncStaticReducedFrame();
                        return;
                    }
                    targetProgress = getScrollProgress();
                    const frameIdx_0 = clamp(Math.round(shownProgress * (frameCount - 1)), 0, frameCount - 1);
                    drawFrame(frameIdx_0, true);
                }
            }["ScrollSequenceCanvas.useEffect.onResize"];
            const onMotionChange = {
                "ScrollSequenceCanvas.useEffect.onMotionChange": (event)=>{
                    reducedMotion = event.matches;
                    if (reducedMotion) {
                        if (rafId !== null) {
                            window.cancelAnimationFrame(rafId);
                            rafId = null;
                        }
                        syncStaticReducedFrame();
                    } else {
                        targetProgress = getScrollProgress();
                        shownProgress = targetProgress;
                        const frameIdx_1 = clamp(Math.round(shownProgress * (frameCount - 1)), 0, frameCount - 1);
                        drawFrame(frameIdx_1, true);
                        onProgressRef.current?.(shownProgress, frameIdx_1 + 1);
                        startLoopIfNeeded();
                    }
                }
            }["ScrollSequenceCanvas.useEffect.onMotionChange"];
            const io = new IntersectionObserver({
                "ScrollSequenceCanvas.useEffect": (entries)=>{
                    const entry = entries[0];
                    if (!entry) return;
                    isNearViewport = entry.isIntersecting;
                    if (isNearViewport && !reducedMotion) {
                        targetProgress = getScrollProgress();
                        startLoopIfNeeded();
                    }
                }
            }["ScrollSequenceCanvas.useEffect"], {
                rootMargin: '250px 0px'
            });
            io.observe(container);
            // Build progressive loading queue: Frame 1, reduced-motion frame, keyframes, then all remaining frames
            const loadQueue = [];
            const queued = new Set();
            const enqueue = {
                "ScrollSequenceCanvas.useEffect.enqueue": (idx)=>{
                    if (idx >= 0 && idx < frameCount && !queued.has(idx)) {
                        queued.add(idx);
                        loadQueue.push(idx);
                    }
                }
            }["ScrollSequenceCanvas.useEffect.enqueue"];
            enqueue(0);
            enqueue(clamp(reducedMotionFrame - 1, 0, frameCount - 1));
            for(let step = 8; step < frameCount; step += 8)enqueue(step);
            for(let step_0 = 4; step_0 < frameCount; step_0 += 8)enqueue(step_0);
            for(let i = 0; i < frameCount; i++)enqueue(i);
            let cursor = 0;
            const concurrency = 10;
            const loadNext = {
                "ScrollSequenceCanvas.useEffect.loadNext": ()=>{
                    if (cancelled || cursor >= loadQueue.length) return;
                    const idx_0 = loadQueue[cursor++];
                    const url = getFrameUrl(idx_0 + 1);
                    const cached = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$imagePreloader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preloadedImageCache"].get(url);
                    if (cached && cached.complete && cached.naturalWidth > 0) {
                        images[idx_0] = cached;
                        const activeIdx = reducedMotion ? clamp(reducedMotionFrame - 1, 0, frameCount - 1) : clamp(Math.round(shownProgress * (frameCount - 1)), 0, frameCount - 1);
                        if (idx_0 === 0 || idx_0 === activeIdx || lastDrawnFrame === -1) {
                            drawFrame(activeIdx, true);
                        }
                        loadNext();
                        return;
                    }
                    const img_0 = new Image();
                    img_0.decoding = 'async';
                    img_0.onload = ({
                        "ScrollSequenceCanvas.useEffect.loadNext": ()=>{
                            if (cancelled) return;
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$imagePreloader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preloadedImageCache"].set(url, img_0);
                            images[idx_0] = img_0;
                            const activeIdx_0 = reducedMotion ? clamp(reducedMotionFrame - 1, 0, frameCount - 1) : clamp(Math.round(shownProgress * (frameCount - 1)), 0, frameCount - 1);
                            if (idx_0 === 0 || idx_0 === activeIdx_0 || lastDrawnFrame === -1) {
                                drawFrame(activeIdx_0, true);
                            }
                            loadNext();
                        }
                    })["ScrollSequenceCanvas.useEffect.loadNext"];
                    img_0.onerror = ({
                        "ScrollSequenceCanvas.useEffect.loadNext": ()=>{
                            if (!cancelled) loadNext();
                        }
                    })["ScrollSequenceCanvas.useEffect.loadNext"];
                    img_0.src = url;
                }
            }["ScrollSequenceCanvas.useEffect.loadNext"];
            // Initialize current state before starting image workers
            if (reducedMotion) {
                syncStaticReducedFrame();
            } else {
                targetProgress = getScrollProgress();
                shownProgress = targetProgress;
                onProgressRef.current?.(shownProgress, clamp(Math.round(shownProgress * (frameCount - 1)) + 1, 1, frameCount));
            }
            for(let i_0 = 0; i_0 < Math.min(concurrency, loadQueue.length); i_0++){
                loadNext();
            }
            window.addEventListener('scroll', onScroll, {
                passive: true
            });
            window.addEventListener('resize', onResize, {
                passive: true
            });
            motionQuery.addEventListener('change', onMotionChange);
            return ({
                "ScrollSequenceCanvas.useEffect": ()=>{
                    cancelled = true;
                    io.disconnect();
                    if (rafId !== null) window.cancelAnimationFrame(rafId);
                    window.removeEventListener('scroll', onScroll);
                    window.removeEventListener('resize', onResize);
                    motionQuery.removeEventListener('change', onMotionChange);
                }
            })["ScrollSequenceCanvas.useEffect"];
        }
    }["ScrollSequenceCanvas.useEffect"], [
        frameCount,
        getFrameUrl,
        scrollContainerRef,
        reducedMotionFrame,
        fitMode
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        role: ariaLabel ? 'img' : undefined,
        "aria-label": ariaLabel,
        "aria-hidden": ariaLabel ? undefined : true,
        className: className
    }, void 0, false, {
        fileName: "[project]/src/components/ScrollSequenceCanvas.tsx",
        lineNumber: 276,
        columnNumber: 10
    }, this);
}
_s(ScrollSequenceCanvas, "bNzGIFUmYUWeGnlSl8Nn+AmkuLw=");
_c = ScrollSequenceCanvas;
var _c;
__turbopack_context__.k.register(_c, "ScrollSequenceCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/VrPreloader.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "VrPreloader",
    ()=>VrPreloader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$imagePreloader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/imagePreloader.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function VrPreloader() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(38);
    if ($[0] !== "21b7254b41be2120f8c630ee6369922e8e37b703e26cdde4b74bfb7d3b138ce2") {
        for(let $i = 0; $i < 38; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "21b7254b41be2120f8c630ee6369922e8e37b703e26cdde4b74bfb7d3b138ce2";
    }
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [total, setTotal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(365);
    const [isDone, setIsDone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isUnmounted, setIsUnmounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "VrPreloader[useEffect()]": ()=>{
                let active = true;
                const prevOverflow = document.body.style.overflow;
                document.body.style.overflow = "hidden";
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$imagePreloader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preloadAllSequenceImages"])({
                    "VrPreloader[useEffect() > preloadAllSequenceImages()]": (currentLoaded, currentTotal)=>{
                        if (!active) {
                            return;
                        }
                        setLoaded(currentLoaded);
                        setTotal(currentTotal);
                    }
                }["VrPreloader[useEffect() > preloadAllSequenceImages()]"]).then({
                    "VrPreloader[useEffect() > (anonymous)()]": ()=>{
                        if (!active) {
                            return;
                        }
                        setIsDone(true);
                        document.body.style.overflow = prevOverflow;
                    }
                }["VrPreloader[useEffect() > (anonymous)()]"]);
                return ()=>{
                    active = false;
                    document.body.style.overflow = prevOverflow;
                };
            }
        })["VrPreloader[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    let t3;
    if ($[3] !== isDone) {
        t2 = ({
            "VrPreloader[useEffect()]": ()=>{
                if (!isDone) {
                    return;
                }
                const timer = window.setTimeout({
                    "VrPreloader[useEffect() > window.setTimeout()]": ()=>{
                        setIsUnmounted(true);
                    }
                }["VrPreloader[useEffect() > window.setTimeout()]"], 750);
                return ()=>window.clearTimeout(timer);
            }
        })["VrPreloader[useEffect()]"];
        t3 = [
            isDone
        ];
        $[3] = isDone;
        $[4] = t2;
        $[5] = t3;
    } else {
        t2 = $[4];
        t3 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    if (isUnmounted) {
        return null;
    }
    let t4;
    if ($[6] !== loaded || $[7] !== total) {
        t4 = total > 0 ? Math.min(100, Math.round(loaded / total * 100)) : 0;
        $[6] = loaded;
        $[7] = total;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const percent = t4;
    const t5 = `fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070302] text-[#faf4ee] transition-opacity duration-700 ease-out ${isDone ? "pointer-events-none opacity-0" : "opacity-100"}`;
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 overflow-hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e89c5b]/12 blur-[120px]"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 98,
                    columnNumber: 99
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute left-1/2 top-1/2 h-[220px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffaa5a]/15 blur-[70px] animate-pulse"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 98,
                    columnNumber: 240
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 98,
            columnNumber: 10
        }, this);
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
            id: "vrVisorGrad",
            x1: "24",
            y1: "24",
            x2: "236",
            y2: "106",
            gradientUnits: "userSpaceOnUse",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "0%",
                    stopColor: "#1e130d"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 105,
                    columnNumber: 108
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "50%",
                    stopColor: "#2c1910"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 105,
                    columnNumber: 148
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "100%",
                    stopColor: "#140b07"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 105,
                    columnNumber: 189
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 105,
            columnNumber: 10
        }, this);
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
            id: "vrAmberRim",
            x1: "20",
            y1: "20",
            x2: "240",
            y2: "110",
            gradientUnits: "userSpaceOnUse",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "0%",
                    stopColor: "#ffaa5a",
                    stopOpacity: "0.95"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 112,
                    columnNumber: 107
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "50%",
                    stopColor: "#e89c5b",
                    stopOpacity: "0.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 112,
                    columnNumber: 166
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "100%",
                    stopColor: "#ffaa5a",
                    stopOpacity: "0.95"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 112,
                    columnNumber: 225
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 112,
            columnNumber: 10
        }, this);
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
            id: "vrLensGlow",
            x1: "0",
            y1: "0",
            x2: "1",
            y2: "1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "0%",
                    stopColor: "#ffaa5a",
                    stopOpacity: "0.85"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 119,
                    columnNumber: 70
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                    offset: "100%",
                    stopColor: "#e89c5b",
                    stopOpacity: "0.15"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 119,
                    columnNumber: 129
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 119,
            columnNumber: 10
        }, this);
        $[12] = t9;
    } else {
        t9 = $[12];
    }
    let t10;
    let t11;
    let t12;
    let t13;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
            children: [
                t7,
                t8,
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                    id: "visorClip",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M36 42C36 30.9543 44.9543 22 56 22H204C215.046 22 224 30.9543 224 42V76C224 91.464 211.464 104 196 104H162.5C154.5 104 148 98 142 91.5C137.5 86.6 134 84 130 84C126 84 122.5 86.6 118 91.5C112 98 105.5 104 97.5 104H64C48.536 104 36 91.464 36 76V42Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/VrPreloader.tsx",
                        lineNumber: 129,
                        columnNumber: 54
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 129,
                    columnNumber: 29
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 129,
            columnNumber: 11
        }, this);
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M36 52H18C12.4772 52 8 56.4772 8 62V68C8 73.5228 12.4772 78 18 78H36",
            stroke: "#e89c5b",
            strokeOpacity: "0.45",
            strokeWidth: "3",
            strokeLinecap: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 130,
            columnNumber: 11
        }, this);
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M224 52H242C247.523 52 252 56.4772 252 62V68C252 73.5228 247.523 78 242 78H224",
            stroke: "#e89c5b",
            strokeOpacity: "0.45",
            strokeWidth: "3",
            strokeLinecap: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 131,
            columnNumber: 11
        }, this);
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M36 42C36 30.9543 44.9543 22 56 22H204C215.046 22 224 30.9543 224 42V76C224 91.464 211.464 104 196 104H162.5C154.5 104 148 98 142 91.5C137.5 86.6 134 84 130 84C126 84 122.5 86.6 118 91.5C112 98 105.5 104 97.5 104H64C48.536 104 36 91.464 36 76V42Z",
            fill: "url(#vrVisorGrad)",
            stroke: "url(#vrAmberRim)",
            strokeWidth: "2.5"
        }, void 0, false, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 132,
            columnNumber: 11
        }, this);
        $[13] = t10;
        $[14] = t11;
        $[15] = t12;
        $[16] = t13;
    } else {
        t10 = $[13];
        t11 = $[14];
        t12 = $[15];
        t13 = $[16];
    }
    let t14;
    let t15;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
            x: "52",
            y: "40",
            width: "62",
            height: "40",
            rx: "16",
            fill: "url(#vrLensGlow)",
            fillOpacity: "0.22",
            stroke: "#ffaa5a",
            strokeOpacity: "0.55",
            strokeWidth: "1.5"
        }, void 0, false, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 146,
            columnNumber: 11
        }, this);
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
            x: "146",
            y: "40",
            width: "62",
            height: "40",
            rx: "16",
            fill: "url(#vrLensGlow)",
            fillOpacity: "0.22",
            stroke: "#ffaa5a",
            strokeOpacity: "0.55",
            strokeWidth: "1.5"
        }, void 0, false, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 147,
            columnNumber: 11
        }, this);
        $[17] = t14;
        $[18] = t15;
    } else {
        t14 = $[17];
        t15 = $[18];
    }
    let t16;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
            clipPath: "url(#visorClip)",
            children: [
                t14,
                t15,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "-60",
                    y: "10",
                    width: "46",
                    height: "110",
                    fill: "#ffaa5a",
                    fillOpacity: "0.14",
                    transform: "skewX(-20)",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                        attributeName: "x",
                        from: "-70",
                        to: "290",
                        dur: "2.2s",
                        repeatCount: "indefinite"
                    }, void 0, false, {
                        fileName: "[project]/src/components/VrPreloader.tsx",
                        lineNumber: 156,
                        columnNumber: 153
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 156,
                    columnNumber: 51
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[19] = t16;
    } else {
        t16 = $[19];
    }
    let t17;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative mb-8 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 260 130",
                className: "h-28 w-56 drop-shadow-[0_0_28px_rgba(232,156,91,0.35)]",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-hidden": "true",
                children: [
                    t10,
                    t11,
                    t12,
                    t13,
                    t16,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "130",
                        cy: "34",
                        r: "2.5",
                        fill: "#ffaa5a",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                            attributeName: "opacity",
                            values: "0.35;1;0.35",
                            dur: "1.6s",
                            repeatCount: "indefinite"
                        }, void 0, false, {
                            fileName: "[project]/src/components/VrPreloader.tsx",
                            lineNumber: 163,
                            columnNumber: 308
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/VrPreloader.tsx",
                        lineNumber: 163,
                        columnNumber: 260
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/VrPreloader.tsx",
                lineNumber: 163,
                columnNumber: 75
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 163,
            columnNumber: 11
        }, this);
        $[20] = t17;
    } else {
        t17 = $[20];
    }
    let t18;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-5 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono text-[11px] tracking-[0.32em] text-[#e89c5b] uppercase",
                    children: "MetaLeaf · Prism VR"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 170,
                    columnNumber: 45
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "mt-1.5 text-lg font-medium tracking-tight text-[#faf4ee]",
                    children: "Calibrating Spatial Optics"
                }, void 0, false, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 170,
                    columnNumber: 148
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        $[21] = t18;
    } else {
        t18 = $[21];
    }
    const t19 = `${percent}%`;
    let t20;
    if ($[22] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-1.5 w-full overflow-hidden rounded-full bg-[#faf4ee]/10",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-full rounded-full bg-gradient-to-r from-[#e89c5b] to-[#ffaa5a] transition-[width] duration-150 ease-out",
                style: {
                    width: t19
                }
            }, void 0, false, {
                fileName: "[project]/src/components/VrPreloader.tsx",
                lineNumber: 178,
                columnNumber: 86
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        $[22] = t19;
        $[23] = t20;
    } else {
        t20 = $[23];
    }
    let t21;
    if ($[24] !== loaded || $[25] !== total) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: [
                loaded,
                " / ",
                total,
                " frames"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 188,
            columnNumber: 11
        }, this);
        $[24] = loaded;
        $[25] = total;
        $[26] = t21;
    } else {
        t21 = $[26];
    }
    let t22;
    if ($[27] !== percent) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[#ffaa5a] font-semibold",
            children: [
                percent,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 197,
            columnNumber: 11
        }, this);
        $[27] = percent;
        $[28] = t22;
    } else {
        t22 = $[28];
    }
    let t23;
    if ($[29] !== t21 || $[30] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-3 flex items-center justify-between font-mono text-xs text-[#faf4ee]/65",
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 205,
            columnNumber: 11
        }, this);
        $[29] = t21;
        $[30] = t22;
        $[31] = t23;
    } else {
        t23 = $[31];
    }
    let t24;
    if ($[32] !== t20 || $[33] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-10 flex w-full max-w-md flex-col items-center px-6",
            children: [
                t17,
                t18,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-xs",
                    children: [
                        t20,
                        t23
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/VrPreloader.tsx",
                    lineNumber: 214,
                    columnNumber: 100
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 214,
            columnNumber: 11
        }, this);
        $[32] = t20;
        $[33] = t23;
        $[34] = t24;
    } else {
        t24 = $[34];
    }
    let t25;
    if ($[35] !== t24 || $[36] !== t5) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-live": "polite",
            "aria-label": "Loading MetaLeaf Prism VR experience",
            className: t5,
            children: [
                t6,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/VrPreloader.tsx",
            lineNumber: 223,
            columnNumber: 11
        }, this);
        $[35] = t24;
        $[36] = t5;
        $[37] = t25;
    } else {
        t25 = $[37];
    }
    return t25;
}
_s(VrPreloader, "6tH0c99UPWz8blbMZ5x71oWwvHU=");
_c = VrPreloader;
var _c;
__turbopack_context__.k.register(_c, "VrPreloader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/vrData.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CORE_SOLUTION_MODES",
    ()=>CORE_SOLUTION_MODES,
    "CUSTOMER_REVIEWS",
    ()=>CUSTOMER_REVIEWS,
    "EDITION_TIERS",
    ()=>EDITION_TIERS,
    "HERO_HOTSPOTS",
    ()=>HERO_HOTSPOTS,
    "HERO_IMAGES",
    ()=>HERO_IMAGES,
    "ROADMAP_MILESTONES",
    ()=>ROADMAP_MILESTONES
]);
const HERO_IMAGES = {
    prismStrap: '/sequences/vr/ezgif-frame-225.jpg',
    ultramodernVisor: '/sequences/vr/ezgif-frame-045.jpg',
    manFallback: '/sequences/man/ezgif-frame-001.jpg',
    vrFallback: '/sequences/vr/ezgif-frame-001.jpg',
    avatarMarcus: '/images/vr_avatar_marcus_1796298092846.jpg',
    avatarElena: '/images/vr_avatar_elena_1796298092651.jpg',
    avatarKenji: '/images/vr_avatar_kenji_1796298093914.jpg'
};
const HERO_HOTSPOTS = {
    'prism-strap': {
        id: 'prism-strap',
        label: 'PRISM VR HEADSET CONCEPT',
        shortTitle: 'Ergonomic Acoustic Halo',
        image: HERO_IMAGES.prismStrap,
        metric: '380g Balanced',
        summary: 'Counter-weighted carbon-amber rear dial redistributes visor mass evenly across the crown for fatigue-free multi-hour sessions.',
        specs: [
            'Micro-ratchet rear tension dial',
            'Dual near-field spatial drivers',
            'Breathable memory-knit cushion'
        ]
    },
    'ultramodern-visor': {
        id: 'ultramodern-visor',
        label: 'ULTRAMODERN SET OF VR',
        shortTitle: 'Curved Amber-Glow Visor',
        image: HERO_IMAGES.ultramodernVisor,
        metric: '12ms Passthrough',
        summary: 'Custom pancake glass optics paired with twin 4K micro-OLED panels, solar status filament, and low-latency RGB depth cameras.',
        specs: [
            '3840 × 3552 per eye @ 120Hz',
            '110° diagonal field of view',
            'Auto-IPD infrared eye tracking'
        ]
    }
};
const CORE_SOLUTION_MODES = [
    {
        id: 'optics',
        pillLabel: 'Spatial Optics',
        cardTitle: 'Optical Clarity',
        cardDescription: 'Pancake micro-OLED rendering sharpness and frame stability.',
        percent: 75,
        metricDetail: 'Dual 4K panels locked at 120Hz with zero motion blur.'
    },
    {
        id: 'tracking',
        pillLabel: '6DoF Sensors',
        cardTitle: 'Tracking Precision',
        cardDescription: 'Low-latency hand, eye, and studio boundary reliability.',
        percent: 94,
        metricDetail: 'Sub-millimeter 0.2mm hand tracking with 12ms passthrough.'
    },
    {
        id: 'compute',
        pillLabel: 'Neural Engine',
        cardTitle: 'Thermal Headroom',
        cardDescription: 'Sustained standalone GPU throughput under continuous load.',
        percent: 88,
        metricDetail: 'Whisper-quiet magnesium vapor chamber keeps visor cool.'
    }
];
const ROADMAP_MILESTONES = [
    {
        id: 'm1',
        title: 'Optical research',
        month: 'Month 1',
        row: 1,
        colStart: 'lg:col-start-2',
        colSpan: 'lg:col-span-3',
        detail: 'Baseline IPD ergonomics, studio lighting tolerances, and CAD legibility benchmarks.'
    },
    {
        id: 'm2',
        title: 'Product design',
        month: 'Month 2',
        row: 1,
        colStart: 'lg:col-start-5',
        colSpan: 'lg:col-span-4',
        detail: 'Balanced 380g halo chassis and pancake glass lens stack architecture.'
    },
    {
        id: 'm3',
        title: 'Beta launch',
        month: 'Month 3',
        row: 1,
        colStart: 'lg:col-start-9',
        colSpan: 'lg:col-span-3',
        detail: 'Controlled pilot deployment across 40 architecture and engineering studios.'
    },
    {
        id: 'm4',
        title: 'User needs analysis',
        month: 'Month 1',
        row: 2,
        colStart: 'lg:col-start-1',
        colSpan: 'lg:col-span-4',
        detail: 'Field workflow mapping for industrial design, simulation, and multi-seat review.'
    },
    {
        id: 'm5',
        title: 'System development',
        month: 'Month 2',
        row: 2,
        colStart: 'lg:col-start-5',
        colSpan: 'lg:col-span-3',
        detail: 'OpenXR spatial runtime, Wi-Fi 7 wireless tethering, and 12ms passthrough.'
    },
    {
        id: 'm6',
        title: 'User feedback',
        month: 'Month 2',
        row: 2,
        colStart: 'lg:col-start-8',
        colSpan: 'lg:col-span-3',
        detail: 'Iterative weight-distribution and magnetic cushion refinement from daily wear.'
    },
    {
        id: 'm7',
        title: 'Spatial calibration',
        month: 'Month 2',
        row: 3,
        colStart: 'lg:col-start-6',
        colSpan: 'lg:col-span-3',
        detail: 'Automated 4-second infrared eye alignment and room mesh capture.'
    },
    {
        id: 'm8',
        title: 'Performance optimization',
        month: 'Month 3',
        row: 3,
        colStart: 'lg:col-start-9',
        colSpan: 'lg:col-span-4',
        detail: 'Foveated rendering pipeline locking 120Hz refresh across complex scenes.'
    }
];
const EDITION_TIERS = [
    {
        id: 'prism-standard',
        name: 'MetaLeaf Prism',
        price: 600,
        tagline: 'Standalone 4K spatial headset for creators, developers, and personal workspaces.',
        storageDefault: '256 GB NVMe',
        highlights: [
            'Dual 4K Micro-OLED pancake optics',
            'Ergonomic acoustic halo strap included',
            '256 GB high-speed onboard storage',
            '12ms full-color stereo passthrough'
        ]
    },
    {
        id: 'prism-pro',
        name: 'Prism Pro Studio',
        price: 950,
        tagline: 'Enterprise-ready bundle with tetherless 6GHz link dock and multi-seat CAD license.',
        storageDefault: '512 GB NVMe',
        recommended: true,
        highlights: [
            'Everything in MetaLeaf Prism',
            '512 GB storage + dedicated Wi-Fi 7 low-latency bridge',
            'Hard-shell studio travel case & spare magnetic face cushion',
            '1-year MetaLeaf Enterprise MDM & OpenXR Studio Seat'
        ]
    }
];
const CUSTOMER_REVIEWS = [
    {
        id: 'rev-1',
        name: 'Marcus Vance',
        role: 'Principal Industrial Architect',
        company: 'Kinetix Mobility',
        avatar: HERO_IMAGES.avatarMarcus,
        rating: 5,
        outcomeMetric: '3 weeks saved per chassis sprint',
        quote: 'Text and CAD tolerances inside Prism are finally sharp enough to replace our physical clay review stage for early chassis sign-offs.'
    },
    {
        id: 'rev-2',
        name: 'Elena Rostova',
        role: 'Lead Spatial Systems Engineer',
        company: 'Vektor Labs',
        avatar: HERO_IMAGES.avatarElena,
        rating: 5,
        outcomeMetric: '4+ hour comfortable daily wear',
        quote: 'Moving the weight off the cheekbones onto the rear halo dial changed everything. Our engineers wear Prism for full afternoon debugging sessions.'
    },
    {
        id: 'rev-3',
        name: 'Kenji Sato',
        role: 'Creative Technology Director',
        company: 'Monolith Interactive',
        avatar: HERO_IMAGES.avatarKenji,
        rating: 5,
        outcomeMetric: '12ms natural mixed reality',
        quote: 'Color-accurate passthrough lets our directors walk between real lighting rigs and virtual set extensions without ever lifting the visor.'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/imagePreloader.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MAN_FRAME_COUNT",
    ()=>MAN_FRAME_COUNT,
    "VR_FRAME_COUNT",
    ()=>VR_FRAME_COUNT,
    "buildAllAssetUrls",
    ()=>buildAllAssetUrls,
    "getManFrameUrl",
    ()=>getManFrameUrl,
    "getVrFrameUrl",
    ()=>getVrFrameUrl,
    "preloadAllSequenceImages",
    ()=>preloadAllSequenceImages,
    "preloadedImageCache",
    ()=>preloadedImageCache
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vrData.ts [app-client] (ecmascript)");
;
const MAN_FRAME_COUNT = 120;
const VR_FRAME_COUNT = 238;
const getManFrameUrl = (frameOneBased)=>`/sequences/man/ezgif-frame-${String(frameOneBased).padStart(3, '0')}.jpg`;
const getVrFrameUrl = (frameOneBased)=>`/sequences/vr/ezgif-frame-${String(frameOneBased).padStart(3, '0')}.jpg`;
const preloadedImageCache = new Map();
function buildAllAssetUrls() {
    const urls = [];
    for(let i = 1; i <= MAN_FRAME_COUNT; i++){
        urls.push(getManFrameUrl(i));
    }
    for(let i = 1; i <= VR_FRAME_COUNT; i++){
        urls.push(getVrFrameUrl(i));
    }
    Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vrData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_IMAGES"]).forEach((url)=>{
        if (!urls.includes(url)) {
            urls.push(url);
        }
    });
    return urls;
}
async function preloadAllSequenceImages(onProgress, concurrency = 20) {
    const urls = buildAllAssetUrls();
    const total = urls.length;
    let loaded = 0;
    let cursor = 0;
    onProgress(0, total);
    const loadSingle = (url)=>new Promise((resolve)=>{
            const cached = preloadedImageCache.get(url);
            if (cached && cached.complete && cached.naturalWidth > 0) {
                loaded += 1;
                onProgress(loaded, total);
                resolve();
                return;
            }
            const img = new Image();
            img.decoding = 'async';
            const finish = ()=>{
                preloadedImageCache.set(url, img);
                loaded += 1;
                onProgress(loaded, total);
                resolve();
            };
            img.onload = ()=>{
                if (typeof img.decode === 'function') {
                    img.decode().then(finish).catch(finish);
                } else {
                    finish();
                }
            };
            img.onerror = ()=>{
                loaded += 1;
                onProgress(loaded, total);
                resolve();
            };
            img.src = url;
        });
    const worker = async ()=>{
        while(cursor < total){
            const currentIdx = cursor++;
            await loadSingle(urls[currentIdx]);
        }
    };
    const workers = Array.from({
        length: Math.min(concurrency, total)
    }, ()=>worker());
    await Promise.all(workers);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0yrukdgpguglu._.js.map