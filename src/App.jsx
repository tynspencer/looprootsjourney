import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpDown,
  AlertCircle,
  CalendarClock,
  CalendarDays,
  BarChart3,
  Bus,
  Check,
  CheckCircle2,
  Clock,
  CloudOff,
  FileText,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Home,
  Inbox,
  Keyboard,
  LayoutGrid,
  Lock,
  MessageSquare,
  MoreHorizontal,
  Palette,
  PencilLine,
  Image as ImageIcon,
  PhoneCall,
  RefreshCw,
  Scale,
  Search,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShoppingBasket,
  SlidersHorizontal,
  UserPlus,
  Users,
  WifiOff,
  X,
  Zap,
  Moon,
  Sun,
  NotebookPen,
  Plus,
  Trash2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Porchlight colors. Light and dark values live in the theme block    */
/*  in GlobalStyles: amber, night, ink, page, card and the pairs.      */
/* ------------------------------------------------------------------ */

/* Compiled rules for every custom-value Tailwind class in this file (brand colors, exact sizes).
   Shipped inline so the brand renders even where Tailwind can't generate arbitrary values,
   such as previews that load a fixed Tailwind stylesheet. Regenerate if classes change. */
const BRAND_UTILITIES = String.raw`.left-\[15px\]{left:15px}.z-\[60\]{z-index:60}.h-\[calc\(100\%-24px\)\]{height:calc(100% - 24px)}.min-h-\[44px\]{min-height:44px}.min-w-\[15rem\]{min-width:15rem}.min-w-\[640px\]{min-width:640px}.min-w-\[720px\]{min-width:720px}.max-w-\[1080px\]{max-width:1080px}.max-w-\[460px\]{max-width:460px}.grid-cols-\[120px_repeat\(4\2c minmax\(0\2c 1fr\)\)\]{grid-template-columns:120px repeat(4,minmax(0,1fr))}.grid-cols-\[96px_1fr_32px\]{grid-template-columns:96px 1fr 32px}.divide-\[rgba\(52\2c 52\2c 52\2c 0\.08\)\] > :not([hidden]) ~ :not([hidden]){border-color:rgba(36,36,44,0.08)}.rounded-\[14px\]{border-radius:14px}.border-\[1\.5px\]{border-width:1.5px}.border-\[\#1F2756\]{--tw-border-opacity:1;border-color:rgb(31 39 86 / var(--tw-border-opacity, 1))}.border-\[\#1F2756\]\/20{border-color:rgb(31 39 86 / 0.2)}.border-\[\#24242C\]{--tw-border-opacity:1;border-color:rgb(36 36 44 / var(--tw-border-opacity, 1))}.border-\[\#C8C7D5\]{--tw-border-opacity:1;border-color:rgb(200 199 213 / var(--tw-border-opacity, 1))}.border-\[\#E9C3B8\]{--tw-border-opacity:1;border-color:rgb(233 195 184 / var(--tw-border-opacity, 1))}.border-\[\#EBC39F\]{--tw-border-opacity:1;border-color:rgb(235 195 159 / var(--tw-border-opacity, 1))}.border-\[\#F1D9A0\]{--tw-border-opacity:1;border-color:rgb(241 217 160 / var(--tw-border-opacity, 1))}.border-\[rgba\(52\2c 52\2c 52\2c 0\.08\)\]{border-color:rgba(36,36,44,0.08)}.border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]{border-color:rgba(36,36,44,0.12)}.border-\[rgba\(52\2c 52\2c 52\2c 0\.22\)\]{border-color:rgba(36,36,44,0.22)}.bg-\[\#F1C15F\]{--tw-bg-opacity:1;background-color:rgb(241 193 95 / var(--tw-bg-opacity, 1))}.bg-\[\#F1C15F\]\/\[0\.04\]{background-color:rgb(241 193 95 / 0.04)}.bg-\[\#F1C15F\]\/\[0\.07\]{background-color:rgb(241 193 95 / 0.07)}.bg-\[\#F1C15F\]\/\[0\.08\]{background-color:rgb(241 193 95 / 0.08)}.bg-\[\#F3CA76\]{--tw-bg-opacity:1;background-color:rgb(243 202 118 / var(--tw-bg-opacity, 1))}.bg-\[\#24242C\]{--tw-bg-opacity:1;background-color:rgb(36 36 44 / var(--tw-bg-opacity, 1))}.bg-\[\#24242C\]\/35{background-color:rgb(36 36 44 / 0.35)}.bg-\[\#7C7C88\]{--tw-bg-opacity:1;background-color:rgb(124 124 136 / var(--tw-bg-opacity, 1))}.bg-\[\#943220\]{--tw-bg-opacity:1;background-color:rgb(148 50 32 / var(--tw-bg-opacity, 1))}.bg-\[\#943220\]{--tw-bg-opacity:1;background-color:rgb(148 50 32 / var(--tw-bg-opacity, 1))}.bg-\[\#C9651F\]{--tw-bg-opacity:1;background-color:rgb(201 101 31 / var(--tw-bg-opacity, 1))}.bg-\[\#C3C2D1\]{--tw-bg-opacity:1;background-color:rgb(195 194 209 / var(--tw-bg-opacity, 1))}.bg-\[\#E3E2EC\]{--tw-bg-opacity:1;background-color:rgb(227 226 236 / var(--tw-bg-opacity, 1))}.bg-\[\#E9EBF6\]{--tw-bg-opacity:1;background-color:rgb(233 235 246 / var(--tw-bg-opacity, 1))}.bg-\[\#F1C15F\]{--tw-bg-opacity:1;background-color:rgb(241 193 95 / var(--tw-bg-opacity, 1))}.bg-\[\#F1C15F\]\/35{background-color:rgb(241 193 95 / 0.35)}.bg-\[\#EAE9F1\]{--tw-bg-opacity:1;background-color:rgb(234 233 241 / var(--tw-bg-opacity, 1))}.bg-\[\#F3CA76\]{--tw-bg-opacity:1;background-color:rgb(243 202 118 / var(--tw-bg-opacity, 1))}.bg-\[\#EFEEF5\]{--tw-bg-opacity:1;background-color:rgb(239 238 245 / var(--tw-bg-opacity, 1))}.bg-\[\#F8ECE7\]{--tw-bg-opacity:1;background-color:rgb(248 236 231 / var(--tw-bg-opacity, 1))}.bg-\[\#F9EADC\]{--tw-bg-opacity:1;background-color:rgb(249 234 220 / var(--tw-bg-opacity, 1))}.bg-\[\#FAEBDD\]{--tw-bg-opacity:1;background-color:rgb(250 235 221 / var(--tw-bg-opacity, 1))}.bg-\[\#FBEFCF\]{--tw-bg-opacity:1;background-color:rgb(251 239 207 / var(--tw-bg-opacity, 1))}.bg-\[\#FCF0D2\]{--tw-bg-opacity:1;background-color:rgb(252 240 210 / var(--tw-bg-opacity, 1))}.bg-\[\#F4F3F8\]{--tw-bg-opacity:1;background-color:rgb(244 243 248 / var(--tw-bg-opacity, 1))}.bg-\[rgba\(52\2c 52\2c 52\2c 0\.14\)\]{background-color:rgba(36,36,44,0.14)}.py-\[5px\]{padding-top:5px;padding-bottom:5px}.text-\[22px\]{font-size:22px}.text-\[\#1F2756\]{--tw-text-opacity:1;color:rgb(31 39 86 / var(--tw-text-opacity, 1))}.text-\[\#24242C\]{--tw-text-opacity:1;color:rgb(36 36 44 / var(--tw-text-opacity, 1))}.text-\[\#40404B\]{--tw-text-opacity:1;color:rgb(64 64 75 / var(--tw-text-opacity, 1))}.text-\[\#43434E\]{--tw-text-opacity:1;color:rgb(67 67 78 / var(--tw-text-opacity, 1))}.text-\[\#5E4400\]{--tw-text-opacity:1;color:rgb(94 68 0 / var(--tw-text-opacity, 1))}.text-\[\#4A4A55\]{--tw-text-opacity:1;color:rgb(74 74 85 / var(--tw-text-opacity, 1))}.text-\[\#6E2014\]{--tw-text-opacity:1;color:rgb(110 32 20 / var(--tw-text-opacity, 1))}.text-\[\#634700\]{--tw-text-opacity:1;color:rgb(99 71 0 / var(--tw-text-opacity, 1))}.text-\[\#7A380C\]{--tw-text-opacity:1;color:rgb(122 56 12 / var(--tw-text-opacity, 1))}.text-\[\#80240F\]{--tw-text-opacity:1;color:rgb(128 36 15 / var(--tw-text-opacity, 1))}.text-\[\#80240F\]{--tw-text-opacity:1;color:rgb(128 36 15 / var(--tw-text-opacity, 1))}.text-\[\#803205\]{--tw-text-opacity:1;color:rgb(128 50 5 / var(--tw-text-opacity, 1))}.text-\[\#803205\]{--tw-text-opacity:1;color:rgb(128 50 5 / var(--tw-text-opacity, 1))}.text-\[\#F1C15F\]{--tw-text-opacity:1;color:rgb(241 193 95 / var(--tw-text-opacity, 1))}.text-\[\#1E1E28\]{--tw-text-opacity:1;color:rgb(30 30 40 / var(--tw-text-opacity, 1))}.text-\[\#1E1E28\]\/70{color:rgb(30 30 40 / 0.7)}.text-\[\#1E1E28\]\/75{color:rgb(30 30 40 / 0.75)}.decoration-\[\#80240F\]\/40{text-decoration-color:rgb(128 36 15 / 0.4)}.accent-\[\#1F2756\]{accent-color:#1F2756}.shadow-\[0_0_0_3px_rgba\(0\2c 62\2c 7\2c 0\.12\)\]{--tw-shadow:0 0 0 3px rgba(31,39,86,0.12);--tw-shadow-colored:0 0 0 3px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\[0_1px_2px_rgba\(52\2c 52\2c 52\2c 0\.10\)\2c inset_0_-1px_0_rgba\(52\2c 52\2c 52\2c 0\.06\)\]{--tw-shadow:0 1px 2px rgba(36,36,44,0.10),inset 0 -1px 0 rgba(36,36,44,0.06);--tw-shadow-colored:0 1px 2px var(--tw-shadow-color), inset 0 -1px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\[0_2px_6px_rgba\(0\2c 62\2c 7\2c 0\.22\)\]{--tw-shadow:0 2px 6px rgba(31,39,86,0.22);--tw-shadow-colored:0 2px 6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.ring-\[\#1F2756\]{--tw-ring-opacity:1;--tw-ring-color:rgb(31 39 86 / var(--tw-ring-opacity, 1))}.ring-\[\#E9C3B8\]{--tw-ring-opacity:1;--tw-ring-color:rgb(233 195 184 / var(--tw-ring-opacity, 1))}.ring-\[\#EBC39F\]{--tw-ring-opacity:1;--tw-ring-color:rgb(235 195 159 / var(--tw-ring-opacity, 1))}.ring-\[\#F1C15F\]{--tw-ring-opacity:1;--tw-ring-color:rgb(241 193 95 / var(--tw-ring-opacity, 1))}.ring-\[\#F1D9A0\]{--tw-ring-opacity:1;--tw-ring-color:rgb(241 217 160 / var(--tw-ring-opacity, 1))}.ring-offset-\[\#1F2756\]{--tw-ring-offset-color:#1F2756}.ring-offset-\[\#F4F3F8\]{--tw-ring-offset-color:#F4F3F8}.placeholder\:text-\[\#4A4A55\]::placeholder{--tw-text-opacity:1;color:rgb(74 74 85 / var(--tw-text-opacity, 1))}.hover\:border-\[\#1F2756\]:hover{--tw-border-opacity:1;border-color:rgb(31 39 86 / var(--tw-border-opacity, 1))}.hover\:border-\[\#1F2756\]\/40:hover{border-color:rgb(31 39 86 / 0.4)}.hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]:hover{border-color:rgba(36,36,44,0.12)}.hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.28\)\]:hover{border-color:rgba(36,36,44,0.28)}.hover\:bg-\[\#F1C15F\]\/\[0\.03\]:hover{background-color:rgb(241 193 95 / 0.03)}.hover\:bg-\[\#F3CA76\]:hover{--tw-bg-opacity:1;background-color:rgb(243 202 118 / var(--tw-bg-opacity, 1))}.hover\:bg-\[\#EAE9F1\]:hover{--tw-bg-opacity:1;background-color:rgb(234 233 241 / var(--tw-bg-opacity, 1))}.hover\:bg-\[\#F3CA76\]:hover{--tw-bg-opacity:1;background-color:rgb(243 202 118 / var(--tw-bg-opacity, 1))}.hover\:bg-\[\#EFEEF4\]:hover{--tw-bg-opacity:1;background-color:rgb(239 238 244 / var(--tw-bg-opacity, 1))}.hover\:text-\[\#1F2756\]:hover{--tw-text-opacity:1;color:rgb(31 39 86 / var(--tw-text-opacity, 1))}.hover\:text-\[\#24242C\]:hover{--tw-text-opacity:1;color:rgb(36 36 44 / var(--tw-text-opacity, 1))}.focus\:border-\[\#1F2756\]:focus{--tw-border-opacity:1;border-color:rgb(31 39 86 / var(--tw-border-opacity, 1))}.focus\:ring-\[\#1F2756\]\/15:focus{--tw-ring-color:rgb(31 39 86 / 0.15)}.focus\:ring-\[\#1F2756\]\/20:focus{--tw-ring-color:rgb(31 39 86 / 0.2)}.focus-visible\:ring-\[\#1F2756\]:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(31 39 86 / var(--tw-ring-opacity, 1))}.focus-visible\:ring-\[\#F1C15F\]:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(241 193 95 / var(--tw-ring-opacity, 1))}.focus-visible\:ring-offset-\[\#1F2756\]:focus-visible{--tw-ring-offset-color:#1F2756}.focus-visible\:ring-offset-\[\#F4F3F8\]:focus-visible{--tw-ring-offset-color:#F4F3F8}.active\:bg-\[\#EFB643\]:active{--tw-bg-opacity:1;background-color:rgb(229 166 50 / var(--tw-bg-opacity, 1))}.enabled\:hover\:bg-\[\#F1C15F\]:hover:enabled{--tw-bg-opacity:1;background-color:rgb(241 193 95 / var(--tw-bg-opacity, 1))}.enabled\:hover\:text-\[\#1E1E28\]:hover:enabled{--tw-text-opacity:1;color:rgb(30 30 40 / var(--tw-text-opacity, 1))}.enabled\:hover\:shadow-\[0_2px_6px_rgba\(0\2c 62\2c 7\2c 0\.22\)\]:hover:enabled{--tw-shadow:0 2px 6px rgba(31,39,86,0.22);--tw-shadow-colored:0 2px 6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.enabled\:active\:bg-\[\#EFB643\]:active:enabled{--tw-bg-opacity:1;background-color:rgb(229 166 50 / var(--tw-bg-opacity, 1))}.disabled\:border-\[\#C8C7D5\]:disabled{--tw-border-opacity:1;border-color:rgb(200 199 213 / var(--tw-border-opacity, 1))}.disabled\:bg-\[\#E3E2EC\]:disabled{--tw-bg-opacity:1;background-color:rgb(227 226 236 / var(--tw-bg-opacity, 1))}.disabled\:bg-\[\#F1C15F\]\/35:disabled{background-color:rgb(241 193 95 / 0.35)}.disabled\:bg-\[\#EFEEF5\]:disabled{--tw-bg-opacity:1;background-color:rgb(239 238 245 / var(--tw-bg-opacity, 1))}.disabled\:text-\[\#4A4A55\]:disabled{--tw-text-opacity:1;color:rgb(74 74 85 / var(--tw-text-opacity, 1))}.disabled\:text-\[\#1E1E28\]\/70:disabled{color:rgb(30 30 40 / 0.7)}.disabled\:hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]:hover:disabled{border-color:rgba(36,36,44,0.12)}@media (min-width:640px){.sm\:grid-cols-\[180px_1fr_1fr\]{grid-template-columns:180px 1fr 1fr}.sm\:grid-cols-\[180px_1fr_32px\]{grid-template-columns:180px 1fr 32px}.sm\:grid-cols-\[56px_minmax\(0\2c 1fr\)_280px\]{grid-template-columns:56px minmax(0,1fr) 280px}.sm\:pl-\[120px\]{padding-left:120px}}@media (min-width:768px){.md\:w-\[360px\]{width:360px}}@media (min-width:1024px){.lg\:min-h-\[32px\]{min-height:32px}}`;

/* Home, navigation, filter and menus. Exact values live here so every size reads from one place.
   Phone is the base. 768 and up is tablet, 1280 and up is desktop, 1360 and up adds Up next. */
const HOME_CSS = String.raw`
.lt-app{height:100vh;height:100dvh;padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)}
.lt-app button,.lt-app a,.lt-app input,.lt-app select{touch-action:manipulation;-webkit-tap-highlight-color:rgba(var(--ch-night-c),.08)}
.lt-num{font-variant-numeric:tabular-nums}
.lt-skip{position:fixed;left:12px;top:-60px;z-index:70;padding:11px 16px;border-radius:10px;background:var(--card);color:var(--night);font-size:15px;line-height:22px;font-weight:650;box-shadow:0 0 0 2px var(--night)}
.lt-skip:focus{top:12px;outline:none}
.lt-mark{font-family:'Fraunces',Georgia,serif;font-weight:700;letter-spacing:-.01em;color:var(--night);line-height:1.2}
.lt-ring:focus{outline:none}
.lt-ring:focus-visible{outline:2px solid var(--night);outline-offset:2px}

/* Shell: phone top bar and bottom nav */
.lt-top{display:flex;align-items:center;justify-content:space-between;padding:6px 10px 2px 16px;background:var(--page)}
.lt-top .lt-mark{font-size:22px;display:inline-flex;align-items:center;min-height:44px;border-radius:6px}
.lt-top-right{display:flex;align-items:center;gap:4px}
.lt-hit{display:inline-flex;min-width:44px;height:44px;align-items:center;justify-content:center;border-radius:22px}
.lt-demo-pill{display:inline-flex;height:36px;align-items:center;gap:6px;padding:0 13px 0 11px;border-radius:18px;background:var(--c-ecebf3);color:var(--ink);font-size:15px;line-height:21px;font-weight:650}
.lt-demo-pill svg{width:16px;height:16px;color:var(--c-43434e)}
.lt-hit:hover .lt-demo-pill{background:var(--c-e2e1ec)}
.lt-jm{display:inline-flex;width:36px;height:36px;flex-shrink:0;align-items:center;justify-content:center;border-radius:50%;background:var(--night);color:var(--c-fff7e8);font-size:14px;line-height:20px;font-weight:700}
.lt-bottom{position:fixed;left:0;right:0;bottom:0;z-index:30;border-top:1px solid rgba(var(--ch-ink-c),.13);background:var(--page);padding-bottom:env(safe-area-inset-bottom)}
.lt-bottom ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.lt-bottom a{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 2px 8px;color:var(--c-383843);font-size:14px;line-height:20px;font-weight:600;white-space:nowrap}
.lt-bottom a[aria-current]{color:var(--night);font-weight:700}
.lt-bottom a:focus-visible{outline-offset:-3px;border-radius:12px}
.lt-bottom svg{width:22px;height:22px}
.lt-edge{position:absolute;top:-1px;left:50%;width:36px;height:3px;margin-left:-18px;border-radius:0 0 3px 3px;background:var(--amber)}
.lt-ico{position:relative;display:inline-flex}
.lt-badge{position:absolute;left:calc(100% - 3px);top:-7px;display:inline-flex;min-width:18px;height:18px;align-items:center;justify-content:center;padding:0 5px;border-radius:9px;background:var(--amber);color:var(--ink);font-size:12px;line-height:18px;font-weight:700;font-variant-numeric:tabular-nums}

/* Shell: tablet rail and desktop sidebar */
.lt-side{display:none}
.lt-side-label,.lt-side-count{display:none}

/* Page */
.lt-home{padding:4px 16px calc(92px + env(safe-area-inset-bottom))}
.lt-offline~main .lt-home{padding-top:14px}
.lt-title{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}
.lt-h1{font-size:28px;line-height:34px;font-weight:700;letter-spacing:-.01em;color:var(--night)}
.lt-date{font-size:15px;line-height:21px;font-weight:600;color:var(--c-43434e);white-space:nowrap}
.lt-search{display:none}

/* Tabs */
.lt-tabs{position:relative;display:flex;align-items:center;width:100%;padding:3px;border:1px solid rgba(var(--ch-ink-c),.13);border-radius:16px}
.lt-tab{position:relative;z-index:1;display:inline-flex;flex:1 1 0;min-width:0;height:44px;align-items:center;justify-content:center;gap:7px;border-radius:12px;color:var(--c-383843);font-size:15px;line-height:21px;font-weight:600;white-space:nowrap}
.lt-tab[data-tab=week]{flex-grow:1.18}
.lt-tab:not([aria-selected=true]):hover{background:var(--c-ecebf3);color:var(--ink)}
.lt-tab:not([aria-selected=true]):active{background:var(--c-e5e4ee);color:var(--ink)}
.lt-tab:focus{outline:none}
.lt-tab:focus-visible{z-index:2;outline:2px solid var(--night);outline-offset:2px}
.lt-tab[aria-selected=true]{color:var(--ink-on-amber);font-weight:700}
.lt-tab-n{color:var(--c-43434e);font-weight:600;font-variant-numeric:tabular-nums}
.lt-tab[aria-selected=true] .lt-tab-n{color:var(--ink-on-amber);font-weight:700}
.lt-hold{display:inline-grid;justify-items:center}
.lt-hold::after{content:attr(data-hold);height:0;overflow:hidden;visibility:hidden;pointer-events:none}
.lt-tab .lt-hold::after{font-weight:700}
.lt-tab .lt-tab-n.lt-hold::after{font-weight:700}
.lt-div{flex:0 0 1px;width:1px;height:20px;background:rgba(var(--ch-ink-c),.2)}
.lt-div[data-off]{opacity:0}
.lt-fill{position:absolute;inset:3px;pointer-events:none}
.lt-fill i{position:absolute;left:0;top:0;height:100%;background:var(--amber);transform-origin:0 0}
.lt-tabs[data-anim] .lt-fill i{transition:transform .18s ease-out}
.lt-tabs[data-anim] .lt-tab,.lt-tabs[data-anim] .lt-tab-n{transition:color .18s ease-out}
.lt-tabs[data-anim] .lt-div{transition:opacity .18s ease-out}
@media (forced-colors:active){.lt-tab[aria-selected=true]{outline:2px solid;outline-offset:-2px}}

/* Sort and Filter */
.lt-tools{position:relative;display:flex;height:44px;align-items:center;justify-content:space-between;margin:4px 0 2px;padding:0 4px}
.lt-tool{display:inline-flex;height:44px;align-items:center;gap:7px;border-radius:8px;color:var(--ink);font-size:15px;line-height:21px;font-weight:600;white-space:nowrap}
.lt-tool svg{width:17px;height:17px;color:var(--c-43434e)}
.lt-tool:hover,.lt-tool:hover svg,.lt-tool[aria-expanded=true],.lt-tool[aria-expanded=true] svg{color:var(--night)}
.lt-anchor{position:relative}
.lt-chips{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:36px;margin:2px 0 10px}
.lt-chip{position:relative;display:inline-flex;height:34px;align-items:center;gap:6px;padding:0 9px 0 13px;border-radius:10px;border:1px solid rgba(var(--ch-night-c),.22);background:var(--c-e5e8f5);color:var(--night);font-size:15px;line-height:21px;font-weight:600}
.lt-chip::before{content:"";position:absolute;inset:-6px 0}
.lt-chip:hover{background:var(--c-d8dcf0)}
.lt-chip svg{width:16px;height:16px}
.lt-of{color:var(--c-43434e);font-size:15px;line-height:21px;font-weight:550;font-variant-numeric:tabular-nums}

/* List and rows */
.lt-list{border-radius:16px;background:var(--card);box-shadow:0 0 0 1px rgba(var(--ch-1c1e42-c),.08),0 2px 8px rgba(var(--ch-1c1e42-c),.07)}
.lt-list>li{position:relative}
.lt-list>li+li::before{content:"";position:absolute;z-index:1;left:0;right:0;top:0;height:1px;background:rgba(var(--ch-ink-c),.11);pointer-events:none}
.lt-row{display:grid;width:100%;grid-template-columns:36px minmax(0,1fr) auto;grid-template-areas:"tile name time" "tile mid mid";column-gap:13px;align-items:start;padding:14px 16px;text-align:left}
.lt-list>li:first-child>.lt-row{border-top-left-radius:16px;border-top-right-radius:16px}
.lt-list>li:last-child>.lt-row{border-bottom-left-radius:16px;border-bottom-right-radius:16px}
.lt-row:hover{background:var(--c-f7f6fb)}
.lt-row:focus{outline:none}
.lt-row:focus-visible{outline:2px solid var(--night);outline-offset:-2px}
.lt-tile{grid-area:tile;display:inline-flex;width:36px;height:36px;flex-shrink:0;align-items:center;justify-content:center;border-radius:10px}
.lt-tile svg{width:19px;height:19px}
.lt-name{grid-area:name;min-width:0;color:var(--ink);font-size:16px;line-height:23px;font-weight:700;overflow-wrap:anywhere}
.lt-mid{grid-area:mid;min-width:0}
.lt-issue{display:block;color:var(--c-383843);font-size:15px;line-height:21px;font-weight:550}
.lt-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.lt-time{grid-area:time;font-size:15px;line-height:23px;font-weight:650;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.lt-time[data-band=overdue]{font-weight:700}
.lt-ago{display:none}
.lt-tag{display:inline-flex;flex-shrink:0;align-items:center;gap:6px;padding:2px 9px;border:1px solid rgba(var(--ch-ink-c),.22);border-radius:8px;background:var(--card);color:var(--ink);font-size:14px;line-height:20px;font-weight:650;white-space:nowrap}
.lt-tag svg{width:14px;height:14px;flex-shrink:0}
.lt-tag[data-icon]{padding-left:7px}
.lt-tag[data-kind=risk]{border-color:var(--c-de9c8d);background:var(--c-fadfd8);color:var(--risk-text);font-weight:700}
.lt-tag[data-kind=state]{font-weight:600}

/* Risk: the only red box on a page. It sits under the person's name and holds everything about the risk. */
.lt-risk{overflow:hidden;border:1px solid var(--c-de9c8d);border-radius:14px;background:var(--c-fdf0ec);color:var(--c-5f1c11)}
.lt-risk-head{display:flex;align-items:center;gap:10px;padding:11px 16px;background:var(--risk);color:#FFFFFE;font-size:16px;line-height:23px;font-weight:700}
.lt-risk-head svg{width:20px;height:20px;flex-shrink:0}
.lt-risk-head h2{min-width:0;flex:1 1 auto}
.lt-risk-head span{flex-shrink:0;white-space:nowrap;font-variant-numeric:tabular-nums}
.lt-risk-body{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:14px 16px 16px;font-size:15px;line-height:22px}
.lt-risk-body b{font-weight:700}
.lt-next-step{align-self:stretch;display:flex;flex-direction:column;gap:2px}
.lt-risk .lt-next-step{margin-top:2px;padding-top:12px;border-top:1px solid var(--c-de9c8d)}
.lt-next-step-h{font-size:14px;line-height:20px;font-weight:700}
.lt-next-step[data-alone]{padding:14px 16px;border:1px solid rgba(var(--ch-ink-c),.12);border-radius:14px;background:var(--card);color:var(--ink);font-size:15px;line-height:22px}
:root .lt-main-act{box-shadow:inset 0 0 0 1.5px var(--night)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
.lt-clear{display:flex;flex-direction:column;gap:16px}
.lt-clear-lead{font-size:15px;line-height:21px;color:var(--c-40404b)}
.lt-clear-item{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.lt-clear-issue{font-size:16px;line-height:22px;font-weight:650;color:var(--ink)}
.lt-clear-why{font-size:15px;line-height:21px;color:var(--ink)}
.lt-clear-what{font-size:16px;line-height:22px;font-weight:650;color:var(--ink);text-wrap:pretty}
.lt-clear-next{border-top:1px solid rgba(var(--ch-ink-c),.12);padding-top:14px;display:flex;flex-direction:column;gap:8px}
.lt-clear-label{font-size:13px;line-height:18px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--c-40404b)}
.lt-risk-also{margin-top:4px}
.lt-prog-first{margin-top:14px;position:relative}
.lt-prog-first::before{content:"Programs";display:block;margin-bottom:6px;font-size:13px;line-height:18px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--c-40404b)}
.lt-app[data-drawer] .lt-toasts{left:12px;right:auto;bottom:calc(10px + env(safe-area-inset-bottom));width:calc(100% - 136px);max-width:360px}.lt-app[data-drawer] .lt-toasts>:not(:last-child){display:none}
@media (max-width:899.98px){.lt-app[data-drawer] .lt-toasts .lt-toast{padding:8px 12px;line-height:20px}}
@media (min-width:900px){.lt-app[data-drawer] .lt-toasts{left:auto;right:480px;bottom:20px;width:360px}}
@media (max-width:359.98px){.lt-top{padding-left:12px;padding-right:4px}.lt-top .lt-mark{font-size:20px}.lt-top-right{gap:0}.lt-demo-pill{padding:0 10px 0 9px}}
.lt-mynotes{flex-shrink:0;margin-left:-8px}
@media (min-width:1024px){.lt-mynotes{margin-left:0;margin-right:-8px}}
.lt-mynotes-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 8px;border-radius:8px;font-size:15px;line-height:21px;font-weight:650;color:var(--night);touch-action:manipulation}
.lt-mynotes-btn svg{width:18px;height:18px;flex-shrink:0}
.lt-mynotes-btn:hover .lt-mynotes-t{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1.5px}
.lt-notes-group{margin-top:24px;font-size:13px;line-height:18px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--c-40404b)}
.lt-notes-list>li{border-top:1px solid rgba(var(--ch-ink-c),.12);padding:12px 0 4px}
.lt-notes-list>li:first-child{border-top:0;padding-top:8px}
.lt-note-text{font-size:15px;line-height:21px;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;text-wrap:pretty}
.lt-note[data-done] .lt-note-text{color:var(--c-40404b)}
.lt-note-date{margin-top:2px;font-size:14px;line-height:20px;color:var(--c-40404b);font-variant-numeric:tabular-nums}
.lt-note-acts{display:flex;flex-wrap:wrap;gap:0 12px;margin-left:-6px}
.lt-note-act{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 6px;border-radius:6px;font-size:15px;line-height:21px;font-weight:650;color:var(--night);touch-action:manipulation}
.lt-note-act:hover{text-decoration:underline;text-underline-offset:3px}
.lt-note-act svg{width:16px;height:16px;flex-shrink:0}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--card:#272845;--c-efeef5:#30314F;--c-ecebf3:#333453;--c-e5e4ee:#3A3B5B;--c-efeef4:#313250;--c-e9ebf6:#31345D;--c-e2e1ec:#3E3F5E;--c-eae9f1:#373857;--c-eef0f8:#2D3053;--c-e5e8f5:#2E3156;--c-f7f6fb:#242541;--c-d8dcf0:#3F4474;--risk-text:#FFA294}:root:not([data-theme=light]) .lt-panel[data-as=pop],:root:not([data-theme=light]) .lt-modal{background:#30334F;box-shadow:0 0 0 1px rgba(238,238,246,.12),0 16px 40px rgba(0,0,0,.5)}:root:not([data-theme=light]) .lt-panel[data-as=pop] .lt-item:hover,:root:not([data-theme=light]) .lt-modal .lt-item:hover{background:#3B3E5E}:root:not([data-theme=light]) [aria-label="Planned settings"]{background:var(--page)}}:root[data-theme=dark]{--card:#272845;--c-efeef5:#30314F;--c-ecebf3:#333453;--c-e5e4ee:#3A3B5B;--c-efeef4:#313250;--c-e9ebf6:#31345D;--c-e2e1ec:#3E3F5E;--c-eae9f1:#373857;--c-eef0f8:#2D3053;--c-e5e8f5:#2E3156;--c-f7f6fb:#242541;--c-d8dcf0:#3F4474;--risk-text:#FFA294}:root[data-theme=dark] .lt-panel[data-as=pop],:root[data-theme=dark] .lt-modal{background:#30334F;box-shadow:0 0 0 1px rgba(238,238,246,.12),0 16px 40px rgba(0,0,0,.5)}:root[data-theme=dark] .lt-panel[data-as=pop] .lt-item:hover,:root[data-theme=dark] .lt-modal .lt-item:hover{background:#3B3E5E}:root[data-theme=dark] [aria-label="Planned settings"]{background:var(--page)}
.lt-scrim[data-as=sheet],.lt-dim{background:rgba(12,13,26,.5)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-dim{background:rgba(4,5,12,.66)}}:root[data-theme=dark] .lt-dim{background:rgba(4,5,12,.66)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-scrim[data-as=sheet]{background:rgba(4,5,12,.66)}}:root[data-theme=dark] .lt-scrim[data-as=sheet]{background:rgba(4,5,12,.66)}
.lt-theme{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:11px;border-radius:22px;color:#1E1E28;font-size:15px;line-height:21px;font-weight:600;touch-action:manipulation}
.lt-theme svg{width:22px;height:22px;color:#2E2A20;flex-shrink:0}
.lt-theme:hover{background:rgba(30,30,40,.08)}
.lt-theme-label{display:none}
.lt-top .lt-theme{width:44px;height:44px}
.lt-side .lt-theme{width:48px;height:48px;border-radius:14px}
@media (min-width:1280px){.lt-side .lt-theme{width:100%;height:44px;justify-content:flex-start;padding:0 10px;border-radius:10px}.lt-side .lt-theme svg{width:18px;height:18px}.lt-side .lt-theme-label{display:inline}}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-theme{color:#14172E}}:root[data-theme=dark] .lt-theme{color:#14172E}
@media (max-width:374.98px){.lt-time[data-band=stable]{white-space:normal;max-width:104px}.lt-row:has(.lt-time[data-band=stable]){grid-template-areas:"tile name time" "tile mid time"}}
@media (min-width:1024px){.lt-case-top{width:calc((100% * 2 - 24px) / 3)}.lt-case-top[data-wide]{width:100%}}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-main-act{box-shadow:none}}:root[data-theme=dark] .lt-main-act{box-shadow:none}

/* Intakes on phones: a short list, then one page per person */
.lt-in{margin:0 0 12px;color:var(--ink);font-size:16px;line-height:22px;font-weight:700}
.lt-in span{margin-left:6px;font-weight:600;font-variant-numeric:tabular-nums}
.lt-in[data-risk]{color:var(--risk-text)}
.lt-list+.lt-in{margin-top:32px}
.lt-irow{grid-template-columns:44px minmax(0,1fr) auto;column-gap:14px;padding:18px 16px}
.lt-face{grid-area:tile;display:inline-flex;width:44px;height:44px;align-items:center;justify-content:center;border-radius:50%;background:var(--night);color:var(--c-fff7e8);font-size:15px;line-height:21px;font-weight:700}
.lt-irow .lt-time{color:var(--c-43434e);font-weight:600}
.lt-irow .lt-tags{margin-top:12px}
.lt-ihead{display:flex;align-items:center;gap:14px;margin:20px 0 24px}
.lt-ihead .lt-face{width:52px;height:52px;flex-shrink:0;font-size:18px}
.lt-ihead p{margin-top:2px;color:var(--c-43434e);font-size:15px;line-height:21px;font-variant-numeric:tabular-nums}
.lt-sec{margin-top:28px}
.lt-sec h2{margin-bottom:8px;color:var(--ink);font-size:16px;line-height:22px;font-weight:700}
.lt-sec p,.lt-sec li{color:var(--ink);font-size:16px;line-height:24px}
.lt-sec li+li{margin-top:6px}
.lt-acts{display:flex;gap:12px;margin-top:32px}
.lt-acts .lt-btn{flex:1 1 0;min-height:48px}
.lt-facts{margin-top:32px;border-top:1px solid rgba(var(--ch-ink-c),.13)}
.lt-facts div{display:flex;justify-content:space-between;gap:20px;padding:13px 0;border-bottom:1px solid rgba(var(--ch-ink-c),.11);font-size:15px;line-height:21px}
.lt-facts dt{flex-shrink:0;color:var(--c-43434e)}
.lt-facts dd{color:var(--ink);font-weight:650;text-align:right}

/* Drafts: the line under the Contact boxes, and the one toast with a button */
.lt-draft{display:flex;height:44px;align-items:center;justify-content:space-between;gap:12px;margin-bottom:-8px}
.lt-draft>span:first-child{display:flex}
.lt-draft-on{display:inline-flex;align-items:center;gap:8px;color:var(--c-383843);font-size:15px;line-height:21px;font-weight:550}
.lt-draft-on svg{width:16px;height:16px;flex-shrink:0;color:var(--c-43434e)}
.lt-discard{display:inline-flex;height:44px;align-items:center;margin-right:-10px;padding:0 10px;border-radius:8px;color:var(--ink);font-size:15px;line-height:21px;font-weight:650}
button.lt-discard:hover{background:var(--c-ecebf3)}
button.lt-discard:active{background:var(--c-e5e4ee)}
.lt-toast-btn{display:inline-flex;flex-shrink:0;height:44px;align-items:center;margin:-12px -10px -12px 0;padding:0 10px;border-radius:8px;color:var(--amber);font-size:15px;line-height:21px;font-weight:650}
.lt-toast-btn:hover{color:var(--ink-on-amber)}
.lt-toast-btn:focus{outline:none}
.lt-toast-btn:focus-visible{outline:2px solid var(--amber);outline-offset:-4px}

.lt-more{display:flex;align-items:center;gap:14px;margin-top:14px}
.lt-left{color:var(--c-43434e);font-size:15px;line-height:21px;font-weight:550;font-variant-numeric:tabular-nums}
.lt-next{display:flex;min-height:44px;align-items:center;justify-content:space-between;gap:12px;margin:6px 0 10px}
.lt-next h3{color:var(--ink);font-size:20px;line-height:26px;font-weight:650}
.lt-group{margin:20px 0 8px;color:var(--ink);font-size:16px;line-height:22px;font-weight:650}
.lt-group:first-child{margin-top:4px}
.lt-group span{margin-left:6px;color:var(--c-43434e);font-weight:550;font-variant-numeric:tabular-nums}
.lt-empty{display:flex;flex-direction:column;align-items:center;padding:44px 20px;text-align:center}
.lt-empty h2,.lt-empty h3{color:var(--ink);font-size:20px;line-height:26px;font-weight:650}
.lt-empty p{max-width:340px;margin-top:6px;color:var(--c-383843);font-size:15px;line-height:21px;font-weight:550}
.lt-empty-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:20px}

/* Buttons used on Caseload, in Filter and in the menus */
.lt-btn{position:relative;display:inline-flex;min-height:44px;align-items:center;justify-content:center;gap:8px;padding:0 16px;border-radius:12px;border:1.5px solid var(--night);background:var(--card);color:var(--night);font-size:15px;line-height:21px;font-weight:650;white-space:nowrap}
.lt-btn svg{width:18px;height:18px}
.lt-btn:hover{background:var(--c-eef0f8)}
.lt-btn:active{background:var(--c-e5e8f5)}
.lt-btn:active,.lt-hit:active,.lt-chip:active{transform:scale(.98)}
.lt-btn[data-main]{background:var(--amber);color:var(--ink-on-amber)}
.lt-btn[data-main]:hover{background:var(--c-f3ca76)}
.lt-btn[data-main]:active{background:var(--c-efb643)}
.lt-btn[data-plain]{border-color:transparent;background:transparent;color:var(--ink)}
.lt-btn[data-plain]:hover{background:var(--c-ecebf3)}

/* Up next */
.lt-upnext{display:none}

/* Sheets, popovers and menus */
@keyframes lt-up{from{transform:translateY(100%)}to{transform:none}}
@keyframes lt-down{from{transform:none}to{transform:translateY(100%)}}
@keyframes lt-in{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
@keyframes lt-out{from{opacity:1;transform:none}to{opacity:0;transform:scale(.96)}}
@keyframes lt-dim{from{opacity:0}to{opacity:1}}
@keyframes lt-undim{from{opacity:1}to{opacity:0}}
.lt-scrim{position:fixed;inset:0;z-index:40}
.lt-panel{z-index:41;display:flex;flex-direction:column;background:var(--page);color:var(--ink);overscroll-behavior:contain}
.lt-panel:focus{outline:none}
.lt-panel[data-as=sheet]{position:fixed;left:0;right:0;bottom:0;max-height:calc(100dvh - 40px);border-radius:26px 26px 0 0;padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -8px 32px rgba(var(--ch-1c1e42-c),.18);animation:lt-up .24s ease-out}
.lt-panel[data-as=sheet][data-closing]{animation:lt-down .18s ease-in forwards}
.lt-scrim[data-as=sheet]{background:rgba(var(--ch-ink-c),.42);animation:lt-dim .24s ease-out}
.lt-scrim[data-as=sheet][data-closing]{animation:lt-undim .18s ease-in forwards}
.lt-panel[data-as=pop]{position:absolute;border-radius:16px;background:var(--card);box-shadow:0 0 0 1px rgba(var(--ch-1c1e42-c),.1),0 4px 12px rgba(var(--ch-1c1e42-c),.08),0 16px 40px rgba(var(--ch-1c1e42-c),.16);animation:lt-in .24s ease-out}
.lt-panel[data-as=pop][data-closing]{animation:lt-out .18s ease-in forwards}
.lt-panel[data-as=pop][data-at=below-left]{left:0;top:calc(100% + 4px);transform-origin:0 0}
.lt-panel[data-as=pop][data-at=below-right]{right:0;top:calc(100% + 4px);transform-origin:100% 0}
.lt-panel[data-as=pop][data-at=beside]{left:calc(100% + 10px);bottom:0;transform-origin:0 100%}
.lt-menu{width:320px;max-width:calc(100vw - 32px)}
.lt-panel[data-as=sheet].lt-menu{width:auto;max-width:none}
.lt-sheet-head{display:flex;align-items:center;justify-content:space-between;padding:12px 10px 4px 20px}
.lt-sheet-title{color:var(--night);font-size:21px;line-height:28px;font-weight:700}
.lt-sheet-title:focus{outline:none}
.lt-x{display:inline-flex;width:44px;height:44px;align-items:center;justify-content:center;border-radius:12px;color:var(--c-43434e)}
.lt-x:hover{background:var(--c-ecebf3);color:var(--ink)}
.lt-x svg{width:20px;height:20px}
.lt-menu-list{padding:6px}
.lt-item{display:flex;width:100%;min-height:44px;align-items:flex-start;gap:12px;padding:10px 12px;border-radius:10px;text-align:left;color:var(--ink)}
.lt-item:hover{background:var(--c-ecebf3)}
.lt-item:focus{outline:none}
.lt-item:focus-visible{outline:2px solid var(--night);outline-offset:-2px}
.lt-item>svg{width:18px;height:18px;margin-top:2px;flex-shrink:0;color:var(--c-43434e)}
.lt-item[aria-checked=true]>svg{color:var(--night)}
.lt-item b{display:block;font-size:15px;line-height:21px;font-weight:650}
.lt-item small{display:block;color:var(--c-383843);font-size:15px;line-height:21px;font-weight:550}
.lt-rule{height:1px;margin:6px 12px;background:rgba(var(--ch-ink-c),.11)}
.lt-foot-note{padding:2px 18px 16px;color:var(--c-383843);font-size:15px;line-height:21px;font-weight:550}
.lt-modal{position:fixed;left:50%;top:50%;width:min(400px,calc(100vw - 32px));max-height:calc(100dvh - 32px);margin:0;translate:-50% -50%;overflow-y:auto;border-radius:16px;background:var(--card);box-shadow:0 0 0 1px rgba(var(--ch-1c1e42-c),.1),0 16px 40px rgba(var(--ch-1c1e42-c),.2);animation:lt-in .24s ease-out}
.lt-modal[data-closing]{animation:lt-out .18s ease-in forwards}

/* Filter */
.lt-filter[data-as=pop]{width:400px}
.lt-filter-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 20px 16px}
.lt-flabel{display:block;margin:14px 0 8px;color:var(--ink);font-size:15px;line-height:21px;font-weight:650}
.lt-flabel:first-child{margin-top:4px}
.lt-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.lt-due{display:flex;flex-wrap:wrap;gap:8px}
.lt-due .lt-opt{flex:1 1 auto}
.lt-opt{display:flex;min-width:0;height:48px;align-items:center;gap:9px;padding:0 12px;border:1.5px solid var(--c-e1e0ea);border-radius:12px;background:var(--card);color:var(--ink);font-size:15px;line-height:21px;font-weight:600;text-align:left}
.lt-opt svg{width:18px;height:18px;flex-shrink:0;color:var(--c-43434e)}
.lt-opt span:last-child{margin-left:auto;color:var(--c-4a4a55);font-variant-numeric:tabular-nums}
.lt-opt:hover:not(:disabled):not([aria-pressed=true]){border-color:var(--c-c9c8d6);background:var(--c-f7f6fb)}
.lt-opt[aria-pressed=true],.lt-opt[aria-pressed=true] svg,.lt-opt[aria-pressed=true] span:last-child{color:var(--night)}
.lt-opt[aria-pressed=true]{border-color:var(--night);background:var(--c-e5e8f5);font-weight:700}
.lt-opt:disabled{color:var(--c-4a4a55);cursor:not-allowed}
.lt-opt:disabled svg{color:var(--c-4a4a55)}
.lt-psearch{position:relative}
.lt-psearch svg{position:absolute;left:13px;top:15px;width:18px;height:18px;color:var(--c-43434e);pointer-events:none}
.lt-psearch input{width:100%;height:48px;padding:0 12px 0 40px;border:1.5px solid var(--c-e1e0ea);border-radius:12px;background:var(--card);color:var(--ink);font-size:16px;line-height:23px;font-weight:550}
.lt-psearch input::placeholder,.lt-search input::placeholder{color:var(--c-4a4a55);opacity:1}
.lt-psearch input:focus{outline:2px solid var(--night);outline-offset:-1px;border-color:var(--night)}
.lt-plist{margin-top:8px;border:1.5px solid var(--c-e1e0ea);border-radius:12px;background:var(--card);padding:4px}
.lt-pgroup{padding:10px 10px 4px;color:var(--c-43434e);font-size:14px;line-height:20px;font-weight:550}
.lt-popt{display:flex;min-height:44px;align-items:center;gap:8px;padding:0 10px;border-radius:8px;font-size:15px;line-height:21px;font-weight:600;cursor:pointer}
.lt-popt[data-active]{background:var(--c-ecebf3)}
.lt-popt[aria-selected=true]{background:var(--c-e5e8f5);color:var(--night);font-weight:700}
.lt-popt[aria-selected=true][data-active]{background:var(--c-d8dcf0)}
.lt-popt[aria-disabled=true]{color:var(--c-4a4a55);cursor:not-allowed}
.lt-popt svg{width:17px;height:17px}
.lt-popt span:last-child{margin-left:auto;color:var(--c-4a4a55);font-variant-numeric:tabular-nums}
.lt-popt[aria-selected=true] span:last-child{color:var(--night)}
.lt-filter-foot{display:flex;gap:10px;padding:12px 20px 16px;border-top:1px solid rgba(var(--ch-ink-c),.11)}
.lt-filter-foot .lt-btn{min-height:48px}
.lt-filter-foot .lt-btn[data-main]{flex:1 1 auto}

/* Tablet */
@media (min-width:768px){
.lt-top,.lt-bottom{display:none}
.lt-offline~main .lt-home{padding-top:24px}
.lt-side{position:relative;z-index:20;display:flex;width:76px;flex-shrink:0;flex-direction:column;align-items:center;padding:20px 0 16px;border-right:1px solid rgba(var(--ch-ink-c),.13);background:var(--page)}
.lt-side .lt-mark{display:inline-flex;width:48px;height:44px;align-items:center;justify-content:center;border-radius:12px;font-size:23px}
.lt-side-nav{display:flex;flex-direction:column;gap:6px;margin-top:16px}
.lt-side-nav a,.lt-side-demo,.lt-side-me{position:relative;display:flex;width:48px;height:48px;align-items:center;justify-content:center;border-radius:14px;color:var(--c-383843);font-size:15px;line-height:21px;font-weight:600}
.lt-side-nav svg,.lt-side-demo svg{width:22px;height:22px;color:var(--c-5a5a66)}
.lt-side-nav a:hover,.lt-side-demo:hover,.lt-side-me:hover{background:var(--c-ecebf3);color:var(--ink)}
.lt-side-nav a[aria-current],.lt-side-nav a[aria-current] svg{color:var(--night)}
.lt-side-nav a[aria-current]{background:var(--c-e5e8f5);font-weight:700}
.lt-side-end{display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:auto}
.lt-side-full,.lt-side-extra{display:none}
.lt-tip::after{content:attr(data-tip);position:absolute;left:calc(100% + 8px);top:50%;z-index:5;padding:5px 10px;border-radius:8px;background:var(--ink);color:var(--page);font-size:14px;line-height:20px;font-weight:550;white-space:nowrap;opacity:0;visibility:hidden;transform:translateY(-50%);pointer-events:none;transition:opacity .15s ease-out,visibility 0s linear .15s}
.lt-tip:hover::after,.lt-tip:focus-visible::after{opacity:1;visibility:visible;transition:opacity .15s ease-out .4s,visibility 0s linear .4s}
.lt-tip:focus-visible::after{transition-delay:0s}
.lt-tip[aria-expanded=true]::after{opacity:0;visibility:hidden}
.lt-home{padding:24px 32px 40px}
.lt-title{margin-bottom:18px}
.lt-h1{font-size:30px;line-height:38px}
.lt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:4px 24px;margin-bottom:12px}
.lt-tabs{width:auto}
.lt-tab,.lt-tab[data-tab=week]{flex:0 0 auto;padding:0 18px}
.lt-tools{height:44px;justify-content:flex-end;gap:24px;margin:0 0 0 auto;padding:0}
.lt-chips{margin:0 0 12px}
.lt-row{display:flex;min-height:66px;align-items:center;gap:16px;padding:10px 20px}
.lt-name{flex:0 0 114px;width:114px}
.lt-mid{display:flex;flex:1 1 0;flex-wrap:wrap;align-items:center;gap:6px 16px}
.lt-issue{flex:0 0 auto;width:clamp(192px,calc(100% - 156px),206px);max-width:100%;color:var(--ink)}
.lt-tags{margin-top:0}
.lt-time{flex:0 0 auto;min-width:96px;line-height:21px}
.lt-ago{display:block;color:var(--c-43434e);font-size:14px;line-height:20px;font-weight:550}
.lt-next{margin:0 0 12px}
.lt-panel[data-as=pop].lt-filter{min-height:0}
}
@media (min-width:768px) and (max-height:430px){.lt-side{overflow-y:auto;padding:8px 0}.lt-side-nav{margin-top:4px;gap:0}.lt-side-end{gap:0}.lt-tip::after{display:none}}

/* Desktop */
@media (min-width:1280px){
.lt-side{width:220px;align-items:stretch;padding:22px 12px 14px}
.lt-side .lt-mark{width:auto;height:auto;justify-content:flex-start;padding:0 10px;border-radius:8px;font-size:23px;line-height:30px}
.lt-side-short{display:none}
.lt-side-full{display:inline}
.lt-side-sub{display:block!important;padding:0 10px;color:var(--c-43434e);font-size:14px;line-height:20px;font-weight:550}
.lt-side-nav{gap:4px;margin-top:20px}
.lt-side-nav a{width:auto;height:40px;justify-content:flex-start;gap:11px;padding:0 10px;border-radius:10px}
.lt-side-nav svg{width:18px;height:18px}
.lt-side-nav a[data-nav=search]{display:none}
.lt-side-label{display:inline}
.lt-side .lt-badge{display:none}
.lt-side-count{display:inline-block;margin-left:auto;padding:0 8px;border-radius:7px;background:var(--c-fbefcf);color:var(--c-5e4400);font-size:15px;line-height:24px;font-weight:700;font-variant-numeric:tabular-nums}
.lt-side-end{align-items:stretch;gap:8px}
.lt-side-demo{width:100%;height:auto;justify-content:flex-start;padding:9px 12px 10px;border-radius:12px;background:var(--c-ecebf3);text-align:left;white-space:nowrap}
.lt-side-demo:hover{background:var(--c-e5e4ee)}
.lt-side-demo svg{display:none}
.lt-side-extra{display:block;min-width:0}
.lt-side-extra b{display:block;color:var(--ink);font-size:15px;line-height:21px;font-weight:650}
.lt-side-extra small{display:block;color:var(--c-43434e);font-size:14px;line-height:20px;font-weight:550}
.lt-side-me{width:100%;height:48px;justify-content:flex-start;gap:10px;padding:0 10px 0 8px;border-radius:12px;text-align:left}
.lt-side-me .lt-jm{width:32px;height:32px}
.lt-side-me .lt-dots{display:block;width:18px;height:18px;margin-left:auto;color:var(--c-5a5a66)}
.lt-tip::after{display:none}
.lt-panel[data-as=pop][data-at=beside]{left:0;bottom:calc(100% + 8px)}
.lt-home{max-width:1320px;margin:0 auto;padding:24px 48px 40px}
.lt-title{min-height:40px;align-items:center;justify-content:flex-start;gap:12px;margin-bottom:14px}
.lt-h1{font-size:26px;line-height:34px}
.lt-date{position:relative;top:3px}
.lt-search{position:relative;display:block;width:280px;margin-left:auto}
.lt-search>svg{position:absolute;left:12px;top:11px;width:18px;height:18px;color:var(--c-43434e);pointer-events:none}
.lt-search input{width:100%;height:40px;padding:0 40px 0 38px;border:1px solid rgba(var(--ch-ink-c),.2);border-radius:10px;background:var(--card);color:var(--ink);font-size:16px;line-height:23px;font-weight:550}
.lt-search input:focus{outline:2px solid var(--night);outline-offset:-1px;border-color:var(--night)}
.lt-search kbd{position:absolute;right:9px;top:8px;pointer-events:none}
.lt-search .lt-x{position:absolute;right:2px;top:2px;width:36px;height:36px}
.lt-search .lt-x svg{width:17px;height:17px}
.lt-tabs{border-radius:13px}
.lt-tab{height:36px;border-radius:9px}
.lt-side .lt-mark{position:relative}
.lt-side .lt-mark::before{content:"";position:absolute;inset:-7px 0}
.lt-tab::before,.lt-side-nav a::before,.lt-search::before,.lt-next .lt-btn::before,.lt-more .lt-btn::before{content:"";position:absolute;left:0;right:0;top:-4px;bottom:-4px}
.lt-side-nav a::before,.lt-search::before{top:-2px;bottom:-2px}
.lt-bar{margin-bottom:10px}
.lt-list>li:first-child>.lt-row{border-top-left-radius:16px;border-top-right-radius:16px}
.lt-row{min-height:52px;gap:14px;padding:8px 18px 8px 14px}
.lt-tile{width:30px;height:30px;border-radius:9px}
.lt-tile svg{width:17px;height:17px}
.lt-name{flex-basis:112px;width:112px;font-size:15px;line-height:21px}
.lt-mid{gap:6px 14px}
.lt-issue{width:208px}
.lt-next{min-height:48px;margin:-6px 0 4px}
.lt-next h3{font-size:18px;line-height:24px}
.lt-next .lt-btn,.lt-more .lt-btn{min-height:38px;border-radius:10px}
.lt-more{margin-top:12px}
}
@media (min-width:1280px) and (any-pointer:coarse){.lt-side-nav{gap:4px}.lt-search input{height:44px}.lt-search>svg{top:13px}.lt-search kbd{top:10px}.lt-search .lt-x{width:44px;height:44px;top:0;right:0}}

/* Up next */
@media (min-width:1360px){
.lt-cols[data-upnext]{display:grid;grid-template-columns:minmax(0,1fr) 284px;column-gap:44px;align-items:start}
.lt-upnext{display:block}
.lt-upnext-head{display:flex;height:44px;align-items:center;justify-content:space-between;margin-bottom:10px}
.lt-upnext-head h2{color:var(--ink);font-size:16px;line-height:22px;font-weight:650}
.lt-seeall{display:inline-flex;height:44px;align-items:center;gap:6px;border-radius:8px;color:var(--night);font-size:15px;line-height:21px;font-weight:650}
.lt-seeall svg{width:17px;height:17px}
.lt-seeall:hover span{text-decoration:underline;text-underline-offset:3px}
.lt-upnext ul{position:relative}
.lt-upnext ul::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(var(--ch-ink-c),.2)}
.lt-up{display:flex;width:100%;height:52px;flex-direction:column;justify-content:center;border-radius:8px;text-align:left;font-size:15px;line-height:21px}
.lt-up:hover .lt-up-name{color:var(--night);text-decoration:underline;text-underline-offset:3px}
.lt-up:focus-visible{outline-offset:-1px}
.lt-up>span{display:flex;justify-content:space-between;gap:10px}
.lt-up-name{color:var(--ink);font-weight:650}
.lt-up-time{color:var(--c-43434e);font-weight:550;font-variant-numeric:tabular-nums;white-space:nowrap}
.lt-up-issue{color:var(--c-383843);font-weight:550}
.lt-up-issue[data-risk]{color:var(--risk-text);font-weight:700}
}

/* Touch screens have no hover, so a tapped row or tab shouldn't stay tinted */
@media (hover:none){.lt-row:not(:active):hover,.lt-tab:not([aria-selected=true]):not(:active):hover{background:transparent}.lt-tab:not([aria-selected=true]):not(:active):hover{color:var(--c-383843)}}

/* Less motion: the device setting or the switch in Settings */
@media (prefers-reduced-motion:reduce){.lt-panel,.lt-scrim,.lt-modal{animation:lt-dim .12s ease-out!important}.lt-panel[data-closing],.lt-scrim[data-closing],.lt-modal[data-closing]{visibility:hidden;animation:none!important}.lt-tabs .lt-fill i,.lt-tabs .lt-tab,.lt-tabs .lt-tab-n,.lt-tabs .lt-div{transition:none!important}.lt-btn:active,.lt-hit:active,.lt-chip:active{transform:none}}
.lr-still .lt-panel,.lr-still .lt-scrim,.lr-still .lt-modal{animation:none!important}
.lr-still [data-closing]{visibility:hidden}
.lr-still .lt-btn:active,.lr-still .lt-hit:active,.lr-still .lt-chip:active{transform:none}
`;

const GlobalStyles = () => (
  <style>{`
@import url('/fonts/fonts.css');
.font-ui{font-family:'Figtree',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:550}
.font-display{font-family:'Fraunces',Georgia,serif} /* wordmark only */
.lr-h1{font-family:'Figtree',ui-sans-serif,system-ui,sans-serif;font-size:26px;line-height:34px;font-weight:700;letter-spacing:-0.01em}
.lr-h2{font-family:'Figtree',ui-sans-serif,system-ui,sans-serif;font-size:19px;line-height:26px;font-weight:700}
.lr-h3{font-family:'Figtree',ui-sans-serif,system-ui,sans-serif;font-size:16px;line-height:22px;font-weight:650}
.lr-b1{font-family:'Figtree',ui-sans-serif,system-ui,sans-serif;font-size:16px;line-height:23px;font-weight:550}
.lr-b2{font-family:'Figtree',ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:21px;font-weight:550}
.lr-b3{font-family:'Figtree',ui-sans-serif,system-ui,sans-serif;font-size:13px;line-height:18px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em}
/* Type floor (TYP-01): reading text 15px, small labels 14px. Mirrors tailwind.config.js for previews that load a fixed Tailwind build. */
.text-xs{font-size:14px;line-height:20px}.text-sm{font-size:15px;line-height:21px}.text-base{font-size:16px;line-height:23px}
/* Figtree: text starts at 550, controls at 600 and strong text at 650 */
.font-semibold{font-weight:650}
/* TYP-04, TYP-05, TYP-13 */
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-synthesis:none}
h1,h2,h3,.lr-h1,.lr-h2,.lr-h3{text-wrap:balance}
.lt-logo{display:inline-block;height:1.16em;width:auto;vertical-align:-.25em;overflow:visible}:root .lt-top .lt-mark{font-size:26px}@media (min-width:1280px){:root .lt-side .lt-mark{font-size:26px;line-height:32px}}:root .lt-mark::after{content:none!important;display:none!important}.lt-tab[aria-selected=true]{box-shadow:inset 0 0 0 1.5px var(--night)}.lt-toast{background:#1F2756;color:#FFF4DC}:root .lt-toast .lt-toast-btn{color:#F1C15F}:root .lt-toast .lt-toast-btn:focus-visible{outline-color:#F1C15F}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-toast{background:#262B50;color:#EEEEF6;box-shadow:0 0 0 1px rgba(238,238,246,.14),0 12px 28px rgba(0,0,0,.45)}:root:not([data-theme=light]) .lt-toast .lt-toast-btn{color:#E6B24F}:root:not([data-theme=light]) .lt-toast .lt-toast-btn:focus-visible{outline-color:#E6B24F}}:root[data-theme=dark] .lt-toast{background:#262B50;color:#EEEEF6;box-shadow:0 0 0 1px rgba(238,238,246,.14),0 12px 28px rgba(0,0,0,.45)}:root[data-theme=dark] .lt-toast .lt-toast-btn{color:#E6B24F}:root[data-theme=dark] .lt-toast .lt-toast-btn:focus-visible{outline-color:#E6B24F}:root .lt-top .lt-hit:hover .lt-demo-pill{background:rgba(255,255,255,.55)}:root .lt-side .lt-side-nav a:not([aria-current]):hover,:root .lt-side .lt-side-demo:hover,:root .lt-side .lt-side-me:hover{color:#1E1E28}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-side .lt-side-nav a:not([aria-current]):hover,:root:not([data-theme=light]) .lt-side .lt-side-demo:hover,:root:not([data-theme=light]) .lt-side .lt-side-me:hover{color:#14172E}}:root[data-theme=dark] .lt-side .lt-side-nav a:not([aria-current]):hover,:root[data-theme=dark] .lt-side .lt-side-demo:hover,:root[data-theme=dark] .lt-side .lt-side-me:hover{color:#14172E}:root .lt-psearch input{border-color:var(--c-7c7c88)}:root .lt-psearch input:focus{border-color:var(--night)}:root select{border-color:var(--c-7c7c88)}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-tab[aria-selected=true]{box-shadow:none}}:root[data-theme=dark] .lt-tab[aria-selected=true]{box-shadow:none}.lt-ds{color-scheme:light;--amber:#F1C15F;--c-383843:#383843;--c-40404b:#40404B;--c-43434e:#43434E;--c-4a4a55:#4A4A55;--c-5a5a66:#5A5A66;--c-5e4400:#5E4400;--c-5f1c11:#5F1C11;--c-634700:#634700;--c-6e2014:#6E2014;--c-7a380c:#7A380C;--c-7c7c88:#7C7C88;--c-c3c2d1:#C3C2D1;--c-c8c7d5:#C8C7D5;--c-c9c8d6:#C9C8D6;--c-d8dcf0:#D8DCF0;--c-de9c8d:#DE9C8D;--c-e1e0ea:#E1E0EA;--c-e2e1ec:#E2E1EC;--c-e3e2ec:#E3E2EC;--c-e5e4ee:#E5E4EE;--c-e5e8f5:#E5E8F5;--c-e9c3b8:#E9C3B8;--c-e9ebf6:#E9EBF6;--c-eae9f1:#EAE9F1;--c-ecebf3:#ECEBF3;--c-eef0f8:#EEF0F8;--c-efb643:#EFB643;--c-efeef4:#EFEEF4;--c-efeef5:#EFEEF5;--c-f1d9a0:#F1D9A0;--c-f3ca76:#F3CA76;--c-f7f6fb:#F7F6FB;--c-f8ece7:#F8ECE7;--c-fadfd8:#FADFD8;--c-fbefcf:#FBEFCF;--c-fcf0d2:#FCF0D2;--c-fdf0ec:#FDF0EC;--c-fff7e8:#FFF7E8;--card:#FFFFFF;--ch-1c1e42-c:28,30,66;--ch-amber-c:241,193,95;--ch-ink-c:36,36,44;--ch-night-c:31,39,86;--ink:#24242C;--ink-on-amber:#1E1E28;--night:#1F2756;--page:#F4F3F8;--risk:#943220;--risk-text:#80240F;background:#F4F3F8;color:#24242C}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-ds{padding:24px 28px 32px;border-radius:16px}}:root[data-theme=dark] .lt-ds{padding:24px 28px 32px;border-radius:16px}
/* Porchlight theme. The amber is the one brand value per mode; everything else follows the pairs below. */
:root{color-scheme:light dark;--amber:#F1C15F;--c-383843:#383843;--c-40404b:#40404B;--c-43434e:#43434E;--c-4a4a55:#4A4A55;--c-5a5a66:#5A5A66;--c-5e4400:#5E4400;--c-5f1c11:#5F1C11;--c-634700:#634700;--c-6e2014:#6E2014;--c-7a380c:#7A380C;--c-7c7c88:#7C7C88;--c-c3c2d1:#C3C2D1;--c-c8c7d5:#C8C7D5;--c-c9c8d6:#C9C8D6;--c-d8dcf0:#D8DCF0;--c-de9c8d:#DE9C8D;--c-e1e0ea:#E1E0EA;--c-e2e1ec:#E2E1EC;--c-e3e2ec:#E3E2EC;--c-e5e4ee:#E5E4EE;--c-e5e8f5:#E5E8F5;--c-e9c3b8:#E9C3B8;--c-e9ebf6:#E9EBF6;--c-eae9f1:#EAE9F1;--c-ecebf3:#ECEBF3;--c-eef0f8:#EEF0F8;--c-efb643:#EFB643;--c-efeef4:#EFEEF4;--c-efeef5:#EFEEF5;--c-f1d9a0:#F1D9A0;--c-f3ca76:#F3CA76;--c-f7f6fb:#F7F6FB;--c-f8ece7:#F8ECE7;--c-fadfd8:#FADFD8;--c-fbefcf:#FBEFCF;--c-fcf0d2:#FCF0D2;--c-fdf0ec:#FDF0EC;--c-fff7e8:#FFF7E8;--card:#FFFFFF;--ch-1c1e42-c:28,30,66;--ch-amber-c:241,193,95;--ch-ink-c:36,36,44;--ch-night-c:31,39,86;--ink:#24242C;--ink-on-amber:#1E1E28;--night:#1F2756;--page:#F4F3F8;--risk:#943220;--risk-text:#80240F}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--amber:#E6B24F;--c-383843:#DEDEE9;--c-40404b:#D4D4E0;--c-43434e:#D0D0DD;--c-4a4a55:#C8C9D7;--c-5a5a66:#BCBDCC;--c-5e4400:#F4D488;--c-5f1c11:#FFB8AC;--c-634700:#F2CF7E;--c-6e2014:#FFB0A3;--c-7a380c:#FFBB89;--c-7c7c88:#8E92B3;--c-c3c2d1:#64688A;--c-c8c7d5:#5F6384;--c-c9c8d6:#5E6283;--c-d8dcf0:#353C66;--c-de9c8d:#B0685A;--c-e1e0ea:#353852;--c-e2e1ec:#343750;--c-e3e2ec:#33364F;--c-e5e4ee:#30334D;--c-e5e8f5:#242948;--c-e9c3b8:#B5564A;--c-e9ebf6:#272C4F;--c-eae9f1:#2D3049;--c-ecebf3:#292C45;--c-eef0f8:#232845;--c-efb643:#E2A634;--c-efeef4:#272A42;--c-efeef5:#262941;--c-f1d9a0:#7A6026;--c-f3ca76:#E9BC65;--c-f7f6fb:#1A1D33;--c-f8ece7:#3A2025;--c-fadfd8:#3A2025;--c-fbefcf:#372D17;--c-fcf0d2:#352C16;--c-fdf0ec:#35202A;--c-fff7e8:#1A1D33;--card:#1D2037;--ch-1c1e42-c:205,210,245;--ch-amber-c:230,178,79;--ch-ink-c:238,238,246;--ch-night-c:230,232,247;--ink:#EEEEF6;--ink-on-amber:#14172E;--night:#E6E8F7;--page:#14162A;--risk:#A8231B;--risk-text:#FF9B8C}}:root[data-theme=dark]{--amber:#E6B24F;--c-383843:#DEDEE9;--c-40404b:#D4D4E0;--c-43434e:#D0D0DD;--c-4a4a55:#C8C9D7;--c-5a5a66:#BCBDCC;--c-5e4400:#F4D488;--c-5f1c11:#FFB8AC;--c-634700:#F2CF7E;--c-6e2014:#FFB0A3;--c-7a380c:#FFBB89;--c-7c7c88:#8E92B3;--c-c3c2d1:#64688A;--c-c8c7d5:#5F6384;--c-c9c8d6:#5E6283;--c-d8dcf0:#353C66;--c-de9c8d:#B0685A;--c-e1e0ea:#353852;--c-e2e1ec:#343750;--c-e3e2ec:#33364F;--c-e5e4ee:#30334D;--c-e5e8f5:#242948;--c-e9c3b8:#B5564A;--c-e9ebf6:#272C4F;--c-eae9f1:#2D3049;--c-ecebf3:#292C45;--c-eef0f8:#232845;--c-efb643:#E2A634;--c-efeef4:#272A42;--c-efeef5:#262941;--c-f1d9a0:#7A6026;--c-f3ca76:#E9BC65;--c-f7f6fb:#1A1D33;--c-f8ece7:#3A2025;--c-fadfd8:#3A2025;--c-fbefcf:#372D17;--c-fcf0d2:#352C16;--c-fdf0ec:#35202A;--c-fff7e8:#1A1D33;--card:#1D2037;--ch-1c1e42-c:205,210,245;--ch-amber-c:230,178,79;--ch-ink-c:238,238,246;--ch-night-c:230,232,247;--ink:#EEEEF6;--ink-on-amber:#14172E;--night:#E6E8F7;--page:#14162A;--risk:#A8231B;--risk-text:#FF9B8C}
:root .lt-side{background:var(--amber);border-right-color:transparent}:root .lt-side .lt-mark{color:#1E1E28}:root .lt-side-sub{color:#1E1E28!important}:root .lt-side-nav a,:root .lt-side-demo,:root .lt-side-me{color:#1E1E28}:root .lt-side-nav svg,:root .lt-side-demo svg,:root .lt-side-me .lt-dots{color:#2E2A20}:root .lt-side-nav a:hover,:root .lt-side-demo:hover,:root .lt-side-me:hover{background:rgba(30,30,40,.08)}:root .lt-side-nav a[aria-current]{background:#1F2756;color:#FFF4DC}:root .lt-side-nav a[aria-current] svg{color:var(--amber)}:root .lt-side-count{background:rgba(255,255,255,.4);color:#1E1E28}:root .lt-side-nav a[aria-current] .lt-side-count{background:rgba(255,255,255,.16);color:#FFF4DC}:root .lt-side-demo{background:rgba(255,255,255,.32)}:root .lt-side-extra b{color:#1E1E28}:root .lt-side-extra small{color:#1E1E28}:root .lt-side .lt-jm,:root .lt-top .lt-jm{background:#1F2756;color:#FFF4DC}:root .lt-top{background:var(--amber)}:root .lt-top .lt-mark{color:#1E1E28}:root .lt-demo-pill{background:rgba(255,255,255,.34);color:#1E1E28}:root .lt-demo-pill svg{color:#1E1E28}:root .lt-side :focus-visible,:root .lt-top :focus-visible{outline:2px solid #1F2756!important;outline-offset:2px}:root .lt-side .lt-mark::after,:root .lt-top .lt-mark::after{background:#FFFFFF;margin-left:.22em;box-shadow:0 0 0 .1em rgba(255,255,255,.55),0 0 .3em .04em rgba(255,255,255,.6)}:root .lt-top{padding-bottom:8px}@media (max-width:767.98px){:root .lt-home{padding-top:24px}}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lt-jm{background:var(--amber);color:#14172E}:root:not([data-theme=light]) .lt-badge{color:#14172E}:root:not([data-theme=light]) .lt-tab[aria-selected=true] .lt-tab-n{color:#14172E}:root:not([data-theme=light]) .lt-toast-btn{color:#2A3370}:root:not([data-theme=light]) .lt-toast-btn:focus-visible{outline-color:#2A3370}:root:not([data-theme=light]) .lt-side{background:var(--amber);border-right-color:transparent}:root:not([data-theme=light]) .lt-side .lt-mark{color:#14172E}:root:not([data-theme=light]) .lt-side-sub{color:#14172E!important}:root:not([data-theme=light]) .lt-side-nav a,:root:not([data-theme=light]) .lt-side-demo,:root:not([data-theme=light]) .lt-side-me{color:#14172E}:root:not([data-theme=light]) .lt-side-nav svg,:root:not([data-theme=light]) .lt-side-demo svg,:root:not([data-theme=light]) .lt-side-me .lt-dots{color:#2E2A20}:root:not([data-theme=light]) .lt-side-nav a:hover,:root:not([data-theme=light]) .lt-side-demo:hover,:root:not([data-theme=light]) .lt-side-me:hover{background:rgba(30,30,40,.08)}:root:not([data-theme=light]) .lt-side-nav a[aria-current]{background:#1F2756;color:#FFF4DC}:root:not([data-theme=light]) .lt-side-nav a[aria-current] svg{color:var(--amber)}:root:not([data-theme=light]) .lt-side-count{background:rgba(255,255,255,.4);color:#14172E}:root:not([data-theme=light]) .lt-side-nav a[aria-current] .lt-side-count{background:rgba(255,255,255,.16);color:#FFF4DC}:root:not([data-theme=light]) .lt-side-demo{background:rgba(255,255,255,.32)}:root:not([data-theme=light]) .lt-side-extra b{color:#14172E}:root:not([data-theme=light]) .lt-side-extra small{color:#14172E}:root:not([data-theme=light]) .lt-side .lt-jm,:root:not([data-theme=light]) .lt-top .lt-jm{background:#1F2756;color:#FFF4DC}:root:not([data-theme=light]) .lt-top{background:var(--amber)}:root:not([data-theme=light]) .lt-top .lt-mark{color:#14172E}:root:not([data-theme=light]) .lt-demo-pill{background:rgba(255,255,255,.34);color:#14172E}:root:not([data-theme=light]) .lt-demo-pill svg{color:#14172E}:root:not([data-theme=light]) .lt-side :focus-visible,:root:not([data-theme=light]) .lt-top :focus-visible{outline:2px solid #1F2756!important;outline-offset:2px}:root:not([data-theme=light]) .lt-side .lt-mark::after,:root:not([data-theme=light]) .lt-top .lt-mark::after{background:#FFFFFF;margin-left:.22em;box-shadow:0 0 0 .1em rgba(255,255,255,.55),0 0 .3em .04em rgba(255,255,255,.6)}:root:not([data-theme=light]) .lt-top{padding-bottom:8px}@media (max-width:767.98px){:root:not([data-theme=light]) .lt-home{padding-top:24px}}}:root[data-theme=dark] .lt-jm{background:var(--amber);color:#14172E}:root[data-theme=dark] .lt-badge{color:#14172E}:root[data-theme=dark] .lt-tab[aria-selected=true] .lt-tab-n{color:#14172E}:root[data-theme=dark] .lt-toast-btn{color:#2A3370}:root[data-theme=dark] .lt-toast-btn:focus-visible{outline-color:#2A3370}:root[data-theme=dark] .lt-side{background:var(--amber);border-right-color:transparent}:root[data-theme=dark] .lt-side .lt-mark{color:#14172E}:root[data-theme=dark] .lt-side-sub{color:#14172E!important}:root[data-theme=dark] .lt-side-nav a,:root[data-theme=dark] .lt-side-demo,:root[data-theme=dark] .lt-side-me{color:#14172E}:root[data-theme=dark] .lt-side-nav svg,:root[data-theme=dark] .lt-side-demo svg,:root[data-theme=dark] .lt-side-me .lt-dots{color:#2E2A20}:root[data-theme=dark] .lt-side-nav a:hover,:root[data-theme=dark] .lt-side-demo:hover,:root[data-theme=dark] .lt-side-me:hover{background:rgba(30,30,40,.08)}:root[data-theme=dark] .lt-side-nav a[aria-current]{background:#1F2756;color:#FFF4DC}:root[data-theme=dark] .lt-side-nav a[aria-current] svg{color:var(--amber)}:root[data-theme=dark] .lt-side-count{background:rgba(255,255,255,.4);color:#14172E}:root[data-theme=dark] .lt-side-nav a[aria-current] .lt-side-count{background:rgba(255,255,255,.16);color:#FFF4DC}:root[data-theme=dark] .lt-side-demo{background:rgba(255,255,255,.32)}:root[data-theme=dark] .lt-side-extra b{color:#14172E}:root[data-theme=dark] .lt-side-extra small{color:#14172E}:root[data-theme=dark] .lt-side .lt-jm,:root[data-theme=dark] .lt-top .lt-jm{background:#1F2756;color:#FFF4DC}:root[data-theme=dark] .lt-top{background:var(--amber)}:root[data-theme=dark] .lt-top .lt-mark{color:#14172E}:root[data-theme=dark] .lt-demo-pill{background:rgba(255,255,255,.34);color:#14172E}:root[data-theme=dark] .lt-demo-pill svg{color:#14172E}:root[data-theme=dark] .lt-side :focus-visible,:root[data-theme=dark] .lt-top :focus-visible{outline:2px solid #1F2756!important;outline-offset:2px}:root[data-theme=dark] .lt-side .lt-mark::after,:root[data-theme=dark] .lt-top .lt-mark::after{background:#FFFFFF;margin-left:.22em;box-shadow:0 0 0 .1em rgba(255,255,255,.55),0 0 .3em .04em rgba(255,255,255,.6)}:root[data-theme=dark] .lt-top{padding-bottom:8px}@media (max-width:767.98px){:root[data-theme=dark] .lt-home{padding-top:24px}}
.lt-h1,.lr-h1,.lt-sheet-title{font-family:'Fraunces',Georgia,serif;font-weight:700;letter-spacing:-.005em}.lt-mark::after{content:"";display:inline-block;flex-shrink:0;width:.3em;height:.3em;margin-left:.14em;border-radius:50%;background:var(--amber);box-shadow:0 0 0 .13em rgba(var(--ch-amber-c),.3);transform:translateY(-.34em)}:root .lt-search input{border-color:var(--c-7c7c88)}.lt-mark,.lt-h1,.lr-h1,.lt-sheet-title{font-variation-settings:'SOFT' 50,'opsz' 72}p,li{text-wrap:pretty}
@keyframes lr-slide{from{transform:translateX(100%)}to{transform:translateX(0)}}
@keyframes lr-fade{from{opacity:0}to{opacity:1}}
@keyframes lr-pop{from{opacity:0;transform:translateY(-8px) scale(.985)}to{opacity:1;transform:none}}
@keyframes lr-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.lr-slide{animation:lr-slide .24s cubic-bezier(.2,.8,.2,1)}
.lr-fade{animation:lr-fade .18s ease-out}
.lr-pop{animation:lr-pop .18s ease-out}
.lr-rise{animation:lr-rise .22s ease-out}
@media (prefers-reduced-motion: reduce){.lr-slide,.lr-fade,.lr-pop,.lr-rise{animation:none!important}}
.lr-still .lr-slide,.lr-still .lr-fade,.lr-still .lr-pop,.lr-still .lr-rise{animation:none!important}
.lr-still *{transition-duration:0s!important}
.no-scrollbar{scrollbar-width:none;-ms-overflow-style:none}
.no-scrollbar::-webkit-scrollbar{display:none}
` + BRAND_UTILITIES + HOME_CSS}</style>
);

/* ------------------------------------------------------------------ */
/*  Program taxonomy: 16 programs in 6 areas (pillar in code)*/
/* ------------------------------------------------------------------ */

const PILLARS = [
  { id: "housing", name: "Housing & Shelter", short: "Housing", Icon: Home, programs: ["Housing Support", "Home Setup", "Emergency Housing"] },
  { id: "transit", name: "Transit & Mobility", short: "Transit", Icon: Bus, programs: ["Rides", "Emergency Flight Assistance"] },
  { id: "food", name: "Food & Essentials", short: "Food", Icon: ShoppingBasket, programs: ["Food Pantry", "Hygiene Bank"] },
  { id: "legal", name: "Legal & Survivor Advocacy", short: "Legal", Icon: Scale, programs: ["Legal Aid", "Survivor Services"] },
  { id: "wellness", name: "Wellness, Family & Youth", short: "Wellness", Icon: HeartHandshake, programs: ["Peer Support", "Family Support Network", "Youth Services", "Tickets for Kids"] },
  { id: "education", name: "Education & Stipends", short: "Education", Icon: GraduationCap, programs: ["Job Training", "Stipend Wallet", "Reentry Plan"] },
];
const PILLAR_BY_ID = Object.fromEntries(PILLARS.map((p) => [p.id, p]));
const AREA_ORDER = ["housing", "transit", "legal", "wellness", "food", "education"];
const AREAS = AREA_ORDER.map((id) => PILLAR_BY_ID[id]);
const programPillar = (program) => PILLARS.find((p) => p.programs.includes(program));

/* Color = time state (one meaning per color). Order inside a color = stakes, then time. No risk scores.
   tile and time are the list row's colors. box, due and pill are used on the person's page. */
const BAND = {
  overdue: { rank: 0, label: "Overdue", Icon: AlertCircle, tile: "bg-[color:var(--risk)] text-[#FFFFFE]", time: "text-[color:var(--risk-text)]", bar: "bg-[color:var(--risk)]", box: "bg-[color:var(--risk)] text-[#FFFFFE]", due: "text-[color:var(--risk-text)]", pill: "bg-[color:var(--c-f8ece7)] text-[color:var(--risk-text)] ring-1 ring-inset ring-[color:var(--c-e9c3b8)]", chip: "border-[color:var(--c-e9c3b8)] bg-[color:var(--c-f8ece7)] text-[color:var(--risk-text)]" },
  today: { rank: 1, label: "Today", Icon: Clock, tile: "bg-[color:var(--c-efeef5)] text-[color:var(--ink)]", time: "text-[color:var(--ink)]", bar: "bg-[color:var(--c-40404b)]", box: "bg-[color:var(--c-efeef5)] text-[color:var(--ink)]", due: "text-[color:var(--ink)]", pill: "bg-[color:var(--c-efeef5)] text-[color:var(--ink)] ring-1 ring-inset ring-[color:var(--c-c3c2d1)]", chip: "border-[color:var(--c-c3c2d1)] bg-[color:var(--c-efeef5)] text-[color:var(--ink)]" },
  nearing: { rank: 2, label: "Soon", Icon: CalendarClock, tile: "bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)]", time: "text-[color:var(--c-40404b)]", bar: "bg-[color:var(--c-7c7c88)]", box: "bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)]", due: "text-[color:var(--c-40404b)]", pill: "bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)] ring-1 ring-inset ring-[color:var(--c-c3c2d1)]", chip: "border-[color:var(--c-c3c2d1)] bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)]" },
  later: { rank: 3, label: "Later", Icon: CalendarDays, tile: "bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)]", time: "text-[color:var(--c-43434e)]", bar: "bg-[color:var(--c-c3c2d1)]", box: "bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)]", due: "text-[color:var(--c-40404b)]", pill: "bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)]", chip: "" },
  stable: { rank: 4, label: "Stable", Icon: Check, tile: "bg-[color:var(--c-e9ebf6)] text-[color:var(--night)]", time: "text-[color:var(--c-43434e)]", bar: "bg-[color:var(--night)]", box: "bg-[color:var(--c-e9ebf6)] text-[color:var(--night)]", due: "text-[color:var(--c-40404b)]", pill: "text-[color:var(--c-40404b)]", chip: "" },
};
// sort holds hours until due: negative = overdue.
const bandOf = (c) => (c.tier === "stable" ? "stable" : c.sort < 0 ? "overdue" : c.sort < 24 ? "today" : c.sort <= 72 ? "nearing" : "later");
const HIGH_STAKES = {
  "Housing lapse": "Housing at risk",
  "Eviction notice": "Housing at risk",
  "Shelter bed expiring": "Housing at risk",
  "Court date tomorrow": "Court date at risk",
  "Protective order hearing": "Safety at risk",
  "Protective order renewal": "Safety at risk",
  "Lease renewal": "Housing at risk",
  "Counsel unreachable": "Court date at risk",
  "Court date next week": "Court date at risk",
  "Safety plan intake": "Safety at risk",
  "Housing placement intake": "Housing at risk",
};
/* The tag names what's at stake. Who the person is (a survivor) is a separate marker, and it's what the sort reads. */
const isSurvivor = (c) => c.program === "Survivor Services" || (c.programs || []).includes("Survivor Services") || !!c.safetyNote || c.legalReason === "Protective order";
const stakesOf = (c) => HIGH_STAKES[c.issue] || null;
const survivorMarked = (c) => !!stakesOf(c) && isSurvivor(c) && stakesOf(c) !== "Safety at risk";
const stakesRank = (c) => (stakesOf(c) && isSurvivor(c) ? 0 : STAKES_RANK[stakesOf(c)] ?? 9);

/* Top priority rule: if this falls through, someone could be harmed, lose safety or lose housing.
   These pin to the top of the queue unless there's more than 3 days left to act.
   Safety leads, then housing and legal, then time. */
const PRIORITY_WINDOW_H = 72;
const STAKES_RANK = { "Safety at risk": 0, "Housing at risk": 1, "Court date at risk": 1 };
/* The reason behind a risk. It shows once, on the person's page. Lists show only the risk itself. */
const RISK_REASON = {
  "Housing lapse": "Housing voucher lapsed",
  "Eviction notice": "Eviction notice received",
  "Shelter bed expiring": "Shelter bed expiring",
  "Lease renewal": "Lease up for renewal",
  "Court date tomorrow": "Hearing is tomorrow",
  "Counsel unreachable": "Counsel can’t reach them",
  "Court date next week": "Hearing is next week",
  "Protective order hearing": "Protective order hearing coming up",
  "Protective order renewal": "Protective order up for renewal",
  "Safety plan intake": "Safety plan due",
  "Housing placement intake": "Placement needed",
};
const isTopPriority = (c) => c.tier !== "stable" && !!stakesOf(c) && c.sort <= PRIORITY_WINDOW_H;
const URGENT_TIERS = ["critical", "high", "elevated"]; // section membership, not color
// One definition of "urgent" and "this week" everywhere counts appear.
const inUrgent = (c) => URGENT_TIERS.includes(c.tier) || isTopPriority(c);
const inWeek = (c) => c.tier === "week" && !isTopPriority(c);
const inStable = (c) => c.tier === "stable";

/* What clearing someone's current item does: their next open item takes its place, or they're Stable. */
const clearedOf = (c) => {
  const [next, ...rest] = c.more || [];
  return next ? { ...next, more: rest } : { tier: "stable", issue: "On track", due: "Today", sort: 0, nextStep: undefined, more: [] };
};
/* What a cleared item is called: the thing itself, never its problem. */
const THING = {
  "Housing lapse": "Housing", "Eviction notice": "Housing", "Shelter bed expiring": "Shelter bed", "Lease renewal": "Lease renewal",
  "Court date tomorrow": "Court date", "Court date next week": "Court date", "Counsel unreachable": "Counsel contact", "Protective order hearing": "Protective order", "Protective order renewal": "Protective order",
  "Safety plan intake": "Safety plan", "Housing placement intake": "Housing placement",
  "Flight unconfirmed": "Flight", "Ride no-show": "Ride", "Ride to job interview": "Ride",
  "Pantry pickup missed": "Pantry pickup", "Food Pantry pickup": "Pantry pickup", "Urgent hygiene request": "Hygiene request", "Hygiene kit pickup": "Hygiene kit",
  "Missed check-in": "Check-in", "Family visit conflict": "Family visit", "Youth enrollment lapsed": "Youth enrollment", "Youth Services enrollment": "Youth enrollment",
  "Stipend payment failed": "Stipend", "Stipend frozen": "Stipend", "Stipend reload": "Stipend", "Attendance drop": "Attendance",
  "Benefits renewal": "Benefits renewal", "Plan review due": "Plan review",
};
const thingOf = (c) => THING[c.issue] || c.issue;
const tabName = (c) => (inUrgent(c) ? "Urgent" : inWeek(c) ? "This week" : "Stable");

const TABS = [{ id: "urgent", label: "Urgent", has: inUrgent }, { id: "week", label: "This week", has: inWeek }, { id: "stable", label: "Stable", has: inStable }];
const DUE_BY_TAB = { urgent: ["overdue", "today", "nearing"], week: ["nearing", "later"], stable: [] };
const FIRST_SHOWN = { urgent: 10, week: Infinity, stable: 12 };

const CASE_MANAGERS = [
  { name: "R. Okoye", focus: "Housing & Shelter", load: 52, cap: 55, freeIn: 3 },
  { name: "S. Lindqvist", focus: "Legal & Survivor Advocacy", load: 49, cap: 54, freeIn: 1 },
  { name: "D. Harper", focus: "Wellness, Family & Youth", load: 58, cap: 58, freeIn: 26 },
  { name: "M. Castillo", focus: "Transit & Mobility", load: 44, cap: 57, freeIn: 0.5 },
];
const fmtFree = (h) => (h < 1 ? "free now" : h < 24 ? `free in ${Math.round(h)}h` : "free tomorrow");

/* Recommend who can take a case: they need room, and for anything inside the save window
   they need to be free before the deadline. Focus match breaks ties. Every pick says why. */
/* One sentence that explains the ranking, shared by Route and Transfer so they never disagree. */
function rankingNote(hoursLeft, who) {
  return "Free soonest first.";
}

function rankCaseManagers(pillarName, hoursLeft, stakes = null) {
  const survivor = stakes === "Safety at risk";
  const window = hoursLeft == null ? Infinity : hoursLeft < 0 ? 2 : hoursLeft;
  const scored = CASE_MANAGERS.map((m) => {
    const room = m.cap - m.load;
    const inTime = m.freeIn <= window;
    const fit = m.focus === pillarName || (survivor && /Survivor/.test(m.focus));
    return { ...m, room, inTime, fit };
  }).sort((a, b) => (b.room > 0) - (a.room > 0) || a.freeIn - b.freeIn || b.fit - a.fit || b.room - a.room);
  const best = scored[0];
  const mostRoom = [...scored].sort((a, b) => b.room - a.room)[0];
  return scored.map((m) => ({
    ...m,
    best: m.name === best.name && m.room > 0,
    mostRoom: m.name === mostRoom.name && m.name !== best.name,
    reason: [m.fit ? (survivor && /Survivor/.test(m.focus) ? "Survivor focus" : `${m.focus.split(" ")[0]} focus`) : null, m.room > 0 ? `room for ${m.room}` : "at capacity", fmtFree(m.freeIn), hoursLeft != null && !m.inTime ? (hoursLeft < 0 ? "not free in the next 2h" : "not free in time") : null].filter(Boolean).join(", "),
  }));
}

const ME = { name: "J. Martin", role: "Case Manager" };
const VIEW_TITLES = { caseload: "Caseload", intakes: "Intakes", reports: "Reports", search: "Search", design: "Design system", settings: "Settings" };

/* ------------------------------------------------------------------ */
/*  Seed data                                                          */
/* ------------------------------------------------------------------ */

const H = 60; // minutes in an hour
const D = 24 * H;
/* How a person likes to be reached, as a plain fact. Text only is a rule from the person, so it stays a rule. */
const prefLabel = (p) => {
  const v = (p || "").trim().toLowerCase();
  if (!v) return "";
  if (v === "text only") return "Text only";
  if (v === "call") return "Prefers a call";
  return `Prefers ${v}`;
};

const SEED_ACTIVE = [
  {
    code: "CC88Q", first: "Terrence", last: "Brooks", tier: "critical", issue: "Housing lapse", due: "3d overdue", sort: -72,
    pillar: "housing", program: "Emergency Housing", programs: ["Emergency Housing", "Housing Support", "Food Pantry"],
    enrolled: "Jan 2026", legal: true, legalReason: "Lease and voucher dispute", contactPref: "Call", releaseVerified: true,
    nextStep: "Call Housing Support about a voucher extension, then reach Terrence by phone or text.",
    more: [{ tier: "week", issue: "Food Pantry pickup", due: "4d left", sort: 96, nextStep: "Remind Terrence the pantry pickup is Tuesday." }],
    support: [{ name: "Gloria Brooks", rel: "Sister", scope: ["Housing"], phone: "(404) 555-0147" }],
    timeline: [
      { ago: 50 * H, type: "contact", title: "Phone call: No answer", body: "Left a voicemail about the voucher renewal paperwork.", author: ME.name },
      { ago: 72 * H, type: "system", title: "Emergency housing voucher lapsed", body: "Voucher #EH-2231 reached its end date without a renewal on file.", author: "System" },
    ],
  },
  {
    code: "BX21P", first: "Marisol", last: "Rivera", tier: "high", issue: "Missed check-in", due: "2d overdue", sort: -48,
    pillar: "wellness", program: "Peer Support", programs: ["Peer Support", "Family Support Network", "Reentry Plan"],
    enrolled: "Feb 2026", legal: false, contactPref: "Text", releaseVerified: true,
    nextStep: "Try a text first. Marisol responds faster to SMS than calls.",
    support: [
      { name: "Hector Rivera", rel: "Partner", scope: ["Check-ins", "Family visits"], phone: "(678) 555-0190" },
      { name: "Ana Rivera", rel: "Daughter (adult)", scope: ["Family visits"], phone: "(678) 555-0133" },
    ],
    timeline: [
      { ago: 2 * D, type: "system", title: "Weekly Peer Support check-in missed", body: "No session logged for the scheduled Monday check-in.", author: "System" },
      { ago: 9 * D, type: "contact", title: "Video: Reached", body: "Good session. Marisol started a new shift schedule and wants evening check-ins.", author: ME.name },
    ],
  },
  {
    code: "AF39K", first: "Aaliyah", last: "Rae", tier: "elevated", issue: "Court date tomorrow", due: "12h left", sort: 12,
    pillar: "legal", program: "Legal Aid", programs: ["Legal Aid", "Rides", "Reentry Plan", "Peer Support"],
    enrolled: "Mar 2026", legal: true, legalReason: "Court case", contactPref: "Text", releaseVerified: false,
    nextStep: "Send the court reminder tonight and confirm the Rides pickup for 8:15 AM.",
    support: [
      { name: "Denise Rae", rel: "Mother", scope: ["Court dates", "Housing"], phone: "(404) 555-0182" },
      { name: "Marcus Bell", rel: "Mentor, Family Support Network", scope: ["Check-ins"], phone: "(470) 555-0119" },
    ],
    timeline: [
      { ago: 18 * H, type: "legal", title: "Legal Aid confirmed hearing", body: "Counsel (A. Whitmore) will meet Aaliyah at the courthouse 30 minutes before the hearing.", author: "Legal Aid" },
      { ago: 26 * H, type: "contact", title: "Phone call: Reached", body: "Confirmed the Rides pickup for the hearing. Aaliyah asked for a reminder text the night before.", author: ME.name },
      { ago: 4 * D, type: "message", title: "SMS to Aaliyah Rae", body: "Your November stipend has loaded in the client app.", author: ME.name },
      { ago: 240 * D, type: "system", title: "Enrolled", body: "Enrolled in Legal Aid, Rides, Reentry Plan and Peer Support.", author: "Intake" },
    ],
  },
  {
    code: "FL72M", first: "Darnell", last: "Okafor", tier: "elevated", issue: "Flight unconfirmed", due: "20h left", sort: 20,
    pillar: "transit", program: "Emergency Flight Assistance", programs: ["Emergency Flight Assistance", "Rides"],
    enrolled: "Aug 2026", legal: false, contactPref: "Call", releaseVerified: false,
    nextStep: "Confirm the itinerary with the travel desk and share it with Darnell.",
    support: [{ name: "Grace Okafor", rel: "Aunt", scope: ["Travel"], phone: "(770) 555-0164" }],
    timeline: [
      { ago: 30 * H, type: "system", title: "Flight request submitted", body: "ATL to CLE for a family emergency. Awaiting travel desk confirmation.", author: "Intake" },
    ],
  },
  {
    code: "GT55H", first: "Jasmine", last: "Ortiz", tier: "week", issue: "Stipend reload", due: "3d left", sort: 72,
    pillar: "education", program: "Reentry Plan", programs: ["Reentry Plan", "Job Training"], enrolled: "Apr 2026", legal: false, releaseVerified: true,
    support: [{ name: "Luis Ortiz", rel: "Brother", scope: ["Stipends"], phone: "(404) 555-0108" }],
  },
  {
    code: "DD10R", first: "Kevin", last: "Adams", tier: "week", issue: "Benefits renewal", due: "4d left", sort: 96,
    pillar: "education", program: "Stipend Wallet", programs: ["Stipend Wallet", "Food Pantry"], enrolled: "May 2026", legal: false, releaseVerified: true,
    support: [{ name: "Tanya Adams", rel: "Spouse", scope: ["Benefits"], phone: "(678) 555-0151" }],
  },
  {
    code: "RW08T", first: "Ray", last: "Whitfield", tier: "week", issue: "Ride to job interview", due: "2d left", sort: 48,
    pillar: "transit", program: "Rides", programs: ["Rides", "Job Training"], enrolled: "Jun 2026", legal: false, releaseVerified: true,
    support: [],
  },
  {
    code: "HB31N", first: "Patrice", last: "Coleman", tier: "week", issue: "Youth Services enrollment", due: "5d left", sort: 120,
    pillar: "wellness", program: "Youth Services", programs: ["Youth Services", "Tickets for Kids", "Family Support Network"], enrolled: "Jul 2026", legal: false, releaseVerified: true,
    support: [{ name: "Jerome Coleman", rel: "Father", scope: ["Youth programs"], phone: "(470) 555-0177" }],
  },
  {
    code: "EE44S", first: "Linh", last: "Nguyen", tier: "week", issue: "Plan review due", due: "6d left", sort: 144,
    pillar: "wellness", program: "Family Support Network", programs: ["Family Support Network", "Peer Support"], enrolled: "Mar 2026", legal: false, releaseVerified: false,
    support: [{ name: "Bao Nguyen", rel: "Mother", scope: ["Plan reviews"], phone: "(404) 555-0126" }],
  },
  {
    code: "HY17D", first: "Danielle", last: "Simmons", tier: "week", issue: "Hygiene kit pickup", due: "1d left", sort: 24,
    pillar: "food", program: "Hygiene Bank", programs: ["Hygiene Bank", "Food Pantry"], enrolled: "Sep 2026", legal: false, releaseVerified: true,
    support: [],
  },
  {
    code: "SV27X", first: "Keisha", last: "Lawson", tier: "week", issue: "Protective order renewal", due: "2d left", sort: 48,
    pillar: "legal", program: "Survivor Services", programs: ["Survivor Services", "Legal Aid", "Emergency Housing"],
    enrolled: "Oct 2026", legal: true, legalReason: "Protective order", contactPref: "Text only", releaseVerified: true,
    safetyNote: "Use the safe address on file. Never name the protective order in a message.",
    nextStep: "Confirm counsel has the renewal filed and that Keisha’s safe address is still current.",
    support: [{ name: "Tamara Lawson", rel: "Sister", scope: ["Safety check-ins"], phone: "(404) 555-0171" }],
    timeline: [
      { ago: 20 * H, type: "legal", title: "Renewal hearing scheduled", body: "Temporary protective order expires in 2 days. Counsel is preparing the renewal.", author: "Legal Aid" },
      { ago: 6 * D, type: "contact", title: "In person: Reached", body: "Safety plan reviewed. Keisha prefers contact by text only.", author: ME.name },
    ],
  },
  {
    code: "HR52P", first: "Andre", last: "Hughes", tier: "week", issue: "Lease renewal", due: "5d left", sort: 120,
    pillar: "housing", program: "Housing Support", programs: ["Housing Support", "Food Pantry"], enrolled: "Jun 2026", legal: false, releaseVerified: true,
    nextStep: "Gather pay stubs for the landlord before Monday.",
    more: [{ tier: "week", issue: "Court date next week", due: "9d left", sort: 216, nextStep: "Ask Legal Aid to call Andre about the hearing." }],
    support: [],
  },
  {
    code: "9T2VS", first: "Brian", last: "Samwell", tier: "stable", issue: "On track", due: "1w ago", sort: 7 * 24,
    pillar: "housing", program: "Home Setup", programs: ["Home Setup", "Job Training"], enrolled: "Dec 2025", legal: false, releaseVerified: true,
    support: [{ name: "Carla Samwell", rel: "Wife", scope: ["Housing"], phone: "(770) 555-0102" }],
  },
];

const SEED_INTAKES = [
  { code: "NH62W", first: "Nathaniel", last: "Holloway", source: "Fulton County reentry referral", pillar: "housing", program: "Housing Support", received: "Today, 7:58 AM", stakes: "Housing at risk", needs: ["Transitional housing", "ID replacement"], notes: "Released last week. Staying with a cousin through Friday and needs a placement after that." },
  { code: "EM19J", first: "Elena", last: "Mendez", source: "Survivor Services partner referral", pillar: "legal", program: "Survivor Services", received: "Yesterday, 4:12 PM", stakes: "Safety at risk", contactPref: "Text only", safetyNote: "Don’t mention the referral source in any message.", needs: ["Protective order support", "Safe housing"], notes: "Referred by a partner advocate." },
  { code: "QJ40R", first: "Quincy", last: "Jefferson", source: "Self-referral through the client app", pillar: "transit", program: "Rides", received: "Yesterday, 11:30 AM", contactPref: "Text", needs: ["Rides to work", "Groceries"], notes: "Started a warehouse job with early shifts and has no transit before 6 AM." },
];

/* ------------------------------------------------------------------ */
/*  Deterministic generators (stable clients + rush volume)           */
/* ------------------------------------------------------------------ */

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const FIRSTS = ["Ayana", "Bryce", "Corinne", "Desmond", "Esperanza", "Faith", "Gideon", "Harmony", "Ignacio", "Jolene", "Andre", "Bianca", "Carlos", "Dana", "Elijah", "Fatima", "Gabriel", "Hope", "Isaiah", "Jada", "Kendrick", "Latoya", "Malik", "Nadia", "Omar", "Priya", "Quentin", "Rosa", "Shawn", "Tiana", "Victor", "Whitney", "Xavier", "Yolanda", "Zion", "Monique", "Darius", "Imani", "Tyrone", "Celeste", "Reggie", "Lena", "Jamal", "Nia", "Hector", "Kiara", "Felix", "Ebony", "Andrea", "Calvin"];
const LASTS = [
  "Abernathy", "Acosta", "Akers", "Alvarado", "Ashby", "Baird", "Ballard", "Barrow", "Batiste", "Beasley", "Benoit", "Bishop", "Blevins", "Bolden", "Boykin",
  "Branch", "Broussard", "Burks", "Caldwell", "Calloway", "Carmichael", "Castro", "Chavis", "Chu", "Clemons", "Cobb", "Conway", "Crenshaw", "Dalton", "Dawkins",
  "Delgado", "Dempsey", "Dorsey", "Dupree", "Easley", "Echols", "Espinoza", "Farrow", "Felder", "Finch", "Flowers", "Fuentes", "Galloway", "Garner", "Gentry",
  "Gilliam", "Goins", "Greer", "Guerra", "Haddad", "Hairston", "Hampton", "Harlan", "Hawley", "Hinton", "Holloman", "Hooks", "Huerta", "Ingram", "Ivey",
  "Jacobs", "Jarrett", "Joyner", "Kearney", "Keller", "Kirkland", "Lacey", "Langston", "Latimer", "Ledbetter", "Lockhart", "Lucero", "Lyons", "Mabry", "Macias",
  "Malone", "Marquez", "McCray", "McNeil", "Medina", "Merritt", "Molina", "Monroe", "Moseley", "Nash", "Navarro", "Nguyen-Tran", "Norwood", "Odom", "Ortega",
  "Pace", "Pacheco", "Paige", "Parrish", "Pickett", "Poole", "Quarles", "Ragland", "Ramos", "Rankin", "Redd", "Rhodes", "Rios", "Ruffin", "Salas",
  "Sampson", "Saucedo", "Sewell", "Shabazz", "Simms", "Singleton", "Spears", "Stokes", "Strickland", "Tate", "Thornton", "Trevino", "Truitt", "Underwood", "Valdez",
  "Varner", "Velez", "Wade", "Whitlock", "Wilder", "Woodard", "Yancey", "Yates", "Zamora", "Zeller",
];
const RUSH_ISSUES = {
  housing: ["Housing lapse", "Eviction notice", "Shelter bed expiring"],
  transit: ["Ride no-show", "Flight unconfirmed"],
  food: ["Pantry pickup missed", "Urgent hygiene request"],
  legal: ["Court date tomorrow", "Protective order hearing", "Counsel unreachable"],
  wellness: ["Missed check-in", "Family visit conflict", "Youth enrollment lapsed"],
  education: ["Stipend payment failed", "Stipend frozen", "Attendance drop"],
};
const FUTURE_ISSUES = new Set(["Court date tomorrow", "Protective order hearing", "Flight unconfirmed", "Shelter bed expiring"]);
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

/* Each generated flag gets a timeline event and a next step that match it. */
const ISSUE_COPY = {
  "Housing lapse": { type: "system", title: "Housing voucher lapsed", body: (c) => `${c.first}’s voucher reached its end date without a renewal on file.`, next: (c) => `Call Housing Support about an extension and reach ${c.first} today.` },
  "Eviction notice": { type: "system", title: "Eviction notice received", body: (c) => `${c.first}’s landlord served an eviction notice.`, next: (c) => `Book a Legal Aid eviction defense consult and confirm ${c.first}’s rental assistance status.` },
  "Shelter bed expiring": { type: "system", title: "Shelter bed expiring", body: (c) => `${c.first}’s shelter stay is ending and no placement is lined up.`, next: () => "Ask the shelter for an extension and line up Emergency Housing as a backup." },
  "Ride no-show": { type: "system", title: "Rides pickup missed", body: (c) => `The driver arrived but ${c.first} wasn’t at the pickup point.`, next: (c) => `Reschedule the ride and confirm the pickup spot with ${c.first} by text.` },
  "Flight unconfirmed": { type: "system", title: "Flight request pending", body: () => "The travel desk hasn’t confirmed the itinerary yet.", next: (c) => `Confirm the itinerary with the travel desk and share it with ${c.first}.` },
  "Pantry pickup missed": { type: "system", title: "Food Pantry pickup missed", body: (c) => `${c.first}’s scheduled pantry box wasn’t collected.`, next: () => "Offer delivery or a new pickup window." },
  "Urgent hygiene request": { type: "system", title: "Hygiene Bank request", body: (c) => `${c.first} asked for an urgent hygiene kit.`, next: (c) => `Confirm the nearest pickup site and hours with ${c.first}.` },
  "Court date tomorrow": { type: "legal", title: "Hearing scheduled", body: () => "Legal Aid confirmed the court date.", next: (c) => `Send ${c.first} a reminder tonight and confirm a Rides pickup.` },
  "Protective order hearing": { type: "legal", title: "Protective order hearing set", body: () => "Counsel is preparing the filing.", next: (c) => `Confirm counsel has the filing ready and that ${c.first}’s safe address is current.` },
  "Counsel unreachable": { type: "legal", title: "Counsel couldn’t reach client", body: (c) => `Legal Aid tried ${c.first} twice with no answer.`, next: (c) => `Get a current number from ${c.first} and pass it to counsel.` },
  "Missed check-in": { type: "system", title: "Weekly check-in missed", body: () => "No Peer Support session was logged for the scheduled check-in.", next: (c) => `Text ${c.first} first, then call if there’s no reply by end of day.` },
  "Family visit conflict": { type: "system", title: "Family visit conflict", body: (c) => `${c.first}’s visit time overlaps with a work shift.`, next: () => "Find a new visit time with the Family Support Network." },
  "Youth enrollment lapsed": { type: "system", title: "Youth Services enrollment lapsed", body: () => "The re-enrollment form wasn’t received.", next: (c) => `Send the re-enrollment form and offer to fill it out with ${c.first}.` },
  "Stipend payment failed": { type: "system", title: "Stipend payment failed", body: () => "The Stipend Wallet transfer was declined.", next: (c) => `Check account details with ${c.first} and resend the stipend.` },
  "Stipend frozen": { type: "system", title: "Stipend frozen", body: () => "The stipend paused after a verification flag.", next: (c) => `Clear the verification flag and confirm ${c.first}’s stipend reloads.` },
  "Attendance drop": { type: "system", title: "Job Training attendance dropped", body: (c) => `${c.first} missed three sessions in two weeks.`, next: (c) => `Ask ${c.first} about schedule or transport conflicts.` },
};

// Names and codes stay unique across seeded, stable and rush clients.
const TAKEN_SHORT = new Set();
const TAKEN_LAST = new Set();
const TAKEN_CODES = new Set();
const shortKey = (first, last) => `${first[0]}. ${last}`;

function makeGenerated(count, seed, kind) {
  const rnd = mulberry32(seed);
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const out = [];
  for (let i = 0; i < count; i++) {
    const pillar = pick(PILLARS);
    const program = pick(pillar.programs);
    const extra = pick(PILLARS).programs;
    const programs = Array.from(new Set([program, pick(extra)]));
    let code;
    do { code = Array.from({ length: 5 }, () => pick(CODE_CHARS.split(""))).join(""); } while (TAKEN_CODES.has(code));
    TAKEN_CODES.add(code);
    let first, last, tries = 0;
    do { first = pick(FIRSTS); last = pick(LASTS); tries++; } while ((TAKEN_LAST.has(last) || TAKEN_SHORT.has(shortKey(first, last))) && tries < 2000);
    TAKEN_SHORT.add(shortKey(first, last));
    TAKEN_LAST.add(last);
    let tier, issue, due, sort;
    if (kind === "stable") {
      const days = 8 + Math.floor(rnd() * 40);
      tier = "stable"; issue = "On track"; sort = days * 24;
      due = days < 7 ? `${days}d ago` : `${Math.floor(days / 7)}w ago`;
    } else {
      const r = rnd();
      issue = pick(RUSH_ISSUES[pillar.id]);
      // Upcoming events count down; missed items count up.
      tier = FUTURE_ISSUES.has(issue) ? "elevated" : r < 0.4 ? "critical" : r < 0.8 ? "high" : "elevated";
      if (tier === "elevated") { const h = 2 + Math.floor(rnd() * 22); due = `${h}h left`; sort = h; }
      else { const h = 6 + Math.floor(rnd() * 90); sort = -h; due = h >= 24 ? `${Math.floor(h / 24)}d overdue` : `${h}h overdue`; }
    }
    const copy = ISSUE_COPY[issue];
    const who = { first };
    const flaggedAgo = sort < 0 ? -sort * H : 20 * H;
    const dueDay = new Date(Date.now() + sort * 3600000).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
    const timeline = copy
      ? [
          { ago: flaggedAgo, type: copy.type, title: copy.title, body: `${copy.body(who)} ${sort < 0 ? "The deadline passed with no action logged." : `Due ${dueDay}.`}`, author: copy.type === "legal" ? "Legal Aid" : "System" },
          { ago: flaggedAgo + 2 * D, type: "contact", title: "Phone call: Reached", body: `Routine check-in. ${first} said things were steady and had no open requests.`, author: ME.name },
          { ago: 90 * D, type: "system", title: "Enrolled", body: `Enrolled in ${programs.join(", ")}.`, author: "Intake" },
        ]
      : undefined;
    out.push({
      code, first, last, tier, issue, due, sort, pillar: pillar.id, program, programs,
      ...(timeline ? { timeline, nextStep: copy.next(who) } : {}),
      legalReason: pillar.id === "housing" ? "Eviction defense" : pillar.id === "legal" ? "Court case" : "Record expungement",
      contactPref: pick(["Text", "Call", "Text", "Email"]),
      enrolled: pick(["Nov 2025", "Jan 2026", "Mar 2026", "May 2026", "Jul 2026", "Sep 2026"]),
      legal: rnd() < 0.35, releaseVerified: rnd() < 0.6,
      support: rnd() < 0.75 ? [{ name: `${pick(FIRSTS)} ${last}`, rel: pick(["Sibling", "Parent", "Partner", "Mentor, Family Support Network", "Cousin"]), scope: [pillar.short], phone: `(404) 555-01${String(10 + Math.floor(rnd() * 89))}` }] : [],
      generated: true,
    });
  }
  return out;
}

[...SEED_ACTIVE, ...SEED_INTAKES].forEach((c) => { TAKEN_SHORT.add(shortKey(c.first, c.last)); TAKEN_LAST.add(c.last); TAKEN_CODES.add(c.code); });
const STABLE_GENERATED = makeGenerated(41, 7, "stable");
const RUSH_GENERATED = makeGenerated(64, 42, "rush");

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const cx = (...c) => c.filter(Boolean).join(" ");
const fullName = (c) => `${c.first} ${c.last}`;
const shortName = (c) => `${c.first[0]}. ${c.last}`;
const initials = (c) => `${c.first[0]}${c.last[0]}`;

function fmtStamp(date) {
  const now = new Date();
  const time = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const startOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = Math.round((startOf(now) - startOf(date)) / 86400000);
  if (diff === 0) return `Today, ${time}`;
  if (diff === 1) return `Yesterday, ${time}`;
  return `${date.toLocaleDateString([], { month: "short", day: "numeric", year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined })}, ${time}`;
}

/* Save window: a deadline you can still meet today comes before one already missed,
   and both come before deadlines one to three days out. */
const urgencyTier = (c) => (c.tier === "stable" ? 4 : c.sort >= 0 && c.sort < 24 ? 0 : c.sort < 0 ? 1 : c.sort <= 72 ? 2 : 3);

function sortQueue(a, b) {
  const pa = isTopPriority(a) ? 0 : 1;
  const pb = isTopPriority(b) ? 0 : 1;
  if (pa !== pb) return pa - pb;
  const t = urgencyTier(a) - urgencyTier(b);
  if (t !== 0) return t;
  if (pa === 0) {
    const s = stakesRank(a) - stakesRank(b);
    if (s !== 0) return s;
  }
  return a.sort - b.sort;
}

/* Whatever the sort, people at risk stay together at the top. */
const riskFirst = (sort) => (a, b) => (stakesOf(a) ? 0 : 1) - (stakesOf(b) ? 0 : 1) || sort(a, b);

const SORTS = [
  { id: "urgent", label: "Most urgent", desc: "People at risk first, then by deadline." },
  { id: "due", label: "Due next", desc: "People at risk first, then the soonest deadline." },
  { id: "contact", label: "Last contact", desc: "People at risk first, then longest since contact." },
];
const sortByDueNext = (a, b) => {
  const oa = a.sort < 0 ? 1 : 0;
  const ob = b.sort < 0 ? 1 : 0;
  return oa !== ob ? oa - ob : a.sort - b.sort;
};
const fmtAgo = (h) => (!isFinite(h) ? "No contact yet" : h < 1 ? "Contact just now" : h < 24 ? `Contact ${Math.round(h)}h ago` : `Contact ${Math.round(h / 24)}d ago`);

function sortByUrgency(a, b) {
  const r = urgencyTier(a) - urgencyTier(b);
  if (r !== 0) return r;
  const st = (stakesOf(a) ? 0 : 1) - (stakesOf(b) ? 0 : 1);
  return st !== 0 ? st : a.sort - b.sort;
}

let uid = 0;
/* A draft is unfinished writing in the Contact panel. It lives in the in-memory store beside the
   person's timeline, never in localStorage, the URL or the page title. It isn't a contact until it's sent or saved. */
const LOG_START = { logType: "Call", outcome: "Reached" };
const isDraft = (d) =>
  !!(d.logNote.trim() || d.body.trim() || d.note.trim()) ||
  (d.mode === "Log" && (d.logType !== LOG_START.logType || d.outcome !== LOG_START.outcome));
const draftWord = (d) => (d.mode === "Log" ? "note" : "message");

const nextId = () => `e${Date.now().toString(36)}${(uid++).toString(36)}`;

const hashCode = (str) => [...str].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

function seedState(c) {
  const base = c.timeline || [
    { ago: c.tier === "stable" ? c.sort * H : (1 + (hashCode(c.code) % 21)) * D + (hashCode(c.code) % 9) * H, type: "contact", title: "Phone call: Reached", body: `Routine check-in. ${c.first} is on track with ${c.program}.`, author: ME.name },
    { ago: 60 * D, type: "system", title: "Enrolled", body: `Enrolled in ${c.programs.join(", ")}.`, author: "Intake" },
  ];
  // Seeded history lands in working hours (8 AM to 6 PM), like a real caseload.
  const now = Date.now();
  // The Enrolled entry always matches the enrolled month in the header.
  const enrolledAgo = (() => {
    const [mon, yr] = (c.enrolled || "").split(" ");
    const d = new Date(`${mon} ${3 + (hashCode(c.code) % 20)}, ${yr} 10:00`);
    if (isNaN(d)) return null;
    return Math.max(D, Math.round((now - d.getTime()) / 60000));
  })();
  const fixed = base.map((e) => (e.title === "Enrolled" && enrolledAgo ? { ...e, ago: enrolledAgo } : e));
  const stamp = (e, i) => {
    const d = new Date(now - e.ago * 60000);
    const h = d.getHours();
    if (h < 8 || h >= 18) {
      const k = hashCode(c.code + i);
      d.setHours(9 + (k % 8), (k * 7) % 60, 0, 0);
      if (d.getTime() > now) d.setDate(d.getDate() - 1);
    }
    return d;
  };
  return {
    timeline: fixed.map((e, i) => ({ ...e, id: nextId(), ts: stamp(e, i), status: "synced" })).sort((x, y) => y.ts - x.ts),
    releaseVerified: c.releaseVerified,
    transferTo: null,
    legalReferral: false,
  };
}

/* ------------------------------------------------------------------ */
/*  Small UI primitives                                                */
/* ------------------------------------------------------------------ */

function Avatar({ c, size = "md" }) {
  const s = size === "xl" ? "h-14 w-14 text-lg sm:h-16 sm:w-16 sm:text-xl" : size === "sm" ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm";
  return (
    <span className={cx("inline-flex shrink-0 items-center justify-center rounded-full bg-[color:var(--night)] font-semibold", "text-[color:var(--c-fff7e8)]", s)}>
      {initials(c)}
    </span>
  );
}

/* Button styles. Amber fills what you press, always with dark ink on it, never amber text. */
const CTA = {
  base: "inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none disabled:cursor-not-allowed",
  primary: {
    rest: "bg-[color:var(--amber)] text-[color:var(--ink-on-amber)]",
    hover: "bg-[color:var(--c-f3ca76)] text-[color:var(--ink-on-amber)]",
    focus: "bg-[color:var(--amber)] text-[color:var(--ink-on-amber)] ring-2 ring-[color:var(--night)] ring-offset-2 ring-offset-[color:var(--page)]",
    disabled: "bg-[color:var(--c-e3e2ec)] text-[color:var(--c-4a4a55)]",
    live: "hover:bg-[color:var(--c-f3ca76)] active:bg-[color:var(--c-efb643)] focus-visible:ring-2 focus-visible:ring-[color:var(--night)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--page)] disabled:bg-[color:var(--c-e3e2ec)] disabled:text-[color:var(--c-4a4a55)]",
  },
  secondary: {
    rest: "border-[1.5px] border-[color:var(--night)] bg-[color:var(--card)] text-[color:var(--night)] shadow-[0_1px_2px_rgba(var(--ch-ink-c),0.10),inset_0_-1px_0_rgba(var(--ch-ink-c),0.06)]",
    hover: "border-[1.5px] border-[color:var(--night)] bg-[color:var(--amber)] text-[color:var(--ink-on-amber)] shadow-[0_2px_6px_rgba(var(--ch-night-c),0.22)]",
    focus: "border-[1.5px] border-[color:var(--night)] bg-[color:var(--card)] text-[color:var(--night)] shadow-[0_1px_2px_rgba(var(--ch-ink-c),0.10),inset_0_-1px_0_rgba(var(--ch-ink-c),0.06)] ring-2 ring-[color:var(--night)] ring-offset-2 ring-offset-[color:var(--page)]",
    disabled: "border-[1.5px] border-[color:var(--c-c8c7d5)] bg-[color:var(--c-efeef5)] text-[color:var(--c-4a4a55)] shadow-none",
    live: "enabled:hover:bg-[color:var(--amber)] enabled:hover:text-[color:var(--ink-on-amber)] enabled:hover:shadow-[0_2px_6px_rgba(var(--ch-night-c),0.22)] enabled:active:bg-[color:var(--c-efb643)] focus-visible:ring-2 focus-visible:ring-[color:var(--night)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--page)] disabled:border-[color:var(--c-c8c7d5)] disabled:bg-[color:var(--c-efeef5)] disabled:text-[color:var(--c-4a4a55)] disabled:shadow-none",
  },
  ghost: {
    rest: "text-[color:var(--ink)]",
    hover: "bg-[color:var(--c-eae9f1)] text-[color:var(--ink)]",
    focus: "text-[color:var(--ink)] ring-2 ring-[color:var(--night)] ring-offset-2 ring-offset-[color:var(--page)]",
    disabled: "text-[color:var(--c-4a4a55)]",
    live: "hover:bg-[color:var(--c-eae9f1)] focus-visible:ring-2 focus-visible:ring-[color:var(--night)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--page)] disabled:text-[color:var(--c-4a4a55)]",
  },
  marigold: {
    rest: "bg-[color:var(--amber)] text-[color:var(--ink-on-amber)]",
    hover: "bg-[color:var(--c-f3ca76)] text-[color:var(--ink-on-amber)]",
    focus: "bg-[color:var(--amber)] text-[color:var(--ink-on-amber)] ring-2 ring-[color:var(--amber)] ring-offset-2 ring-offset-[color:var(--night)]",
    disabled: "bg-[color:color-mix(in_srgb,var(--amber)_35.0%,transparent)] text-[color:color-mix(in_srgb,var(--ink-on-amber)_70.0%,transparent)]",
    live: "hover:bg-[color:var(--c-f3ca76)] focus-visible:ring-2 focus-visible:ring-[color:var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--night)] disabled:bg-[color:color-mix(in_srgb,var(--amber)_35.0%,transparent)] disabled:text-[color:color-mix(in_srgb,var(--ink-on-amber)_70.0%,transparent)]",
  },
};

function Btn({ children, variant = "primary", className, ...props }) {
  const v = CTA[variant];
  return (
    <button
      {...props}
      className={cx(CTA.base, v.rest, v.live, className)}
    >
      {children}
    </button>
  );
}

function Switch({ checked, onChange, label, disabled }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cx(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--night)] disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "bg-[color:var(--night)]" : "bg-[color:var(--c-7c7c88)]"
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-[color:var(--card)] shadow transition-transform duration-200"
        style={{ transform: checked ? "translateX(20px)" : "translateX(0px)" }}
      />
    </button>
  );
}

function Kbd({ children }) {
  return <kbd className="whitespace-nowrap rounded border border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--page)] px-1.5 py-0.5 font-ui text-xs font-semibold text-[color:var(--c-40404b)]">{children}</kbd>;
}

/* ------------------------------------------------------------------ */
/*  Case row                                                           */
/* ------------------------------------------------------------------ */

function DueChip({ c, className }) {
  const t = BAND[bandOf(c)];
  return <span className={cx("inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold", t.pill, className)}>{c.due}</span>;
}

function StakesTag({ c }) {
  const stakes = stakesOf(c);
  if (!stakes) return null;
  const top = isTopPriority(c);
  return (
    <>
      <span
        className="lt-tag"
        data-kind="risk"
        data-icon
        title={top ? (c.sort < 0 ? `Urgent, ${c.due}. Act now.` : `Urgent, ${c.due}.`) : "At risk, more than 3 days left"}
      >
        <ShieldAlert aria-hidden="true" />
        {stakes}
      </span>
      {survivorMarked(c) && <SurvivorMarker />}
    </>
  );
}

function SurvivorMarker() {
  return (
    <span className="lt-tag" data-kind="survivor" data-icon data-survivor-marker title="Survivor Services client. Survivors go first at each step.">
      <HeartHandshake aria-hidden="true" /> Survivor
    </span>
  );
}

/* Everything about a person's risk, in one red box under their name. Used on the person's page and on an intake. */
function RiskBox({ title, time, note, next, children }) {
  return (
    <section className="lt-risk" data-risk-box aria-label="Risk">
      <div className="lt-risk-head"><ShieldAlert aria-hidden="true" /><h2>{title}</h2>{time && <span>{time}</span>}</div>
      <div className="lt-risk-body">
        {children}
        {note && <p>{note}</p>}
        {next && <NextStep text={next} />}
      </div>
    </section>
  );
}

/* ---------- Taken care of ---------- */
function ClearDrawer({ client, onClose, onClear }) {
  const stakes = stakesOf(client);
  const after = { ...client, ...clearedOf(client) };
  const where = tabName(after);
  const still = after.tier !== "stable" ? after : null;
  return (
    <Drawer
      title="Is this taken care of?"
      subtitle={`${fullName(client)}\u00a0- #${client.code}`}
      icon={CheckCircle2}
      onClose={onClose}
      footer={
        <>
          <Btn variant="ghost" onClick={onClose}>Not yet</Btn>
          <Btn onClick={onClear} data-clear-yes><Check className="h-4 w-4" />Yes, clear it</Btn>
        </>
      }
    >
      <div className="lt-clear" data-clear>
        <p className="lt-clear-lead">Your log is saved.</p>
        <div className="lt-clear-item">
          {stakes ? <span className="lt-tag" data-kind="risk" data-icon><ShieldAlert aria-hidden="true" />{stakes}</span> : <span className="lt-clear-issue">{client.issue}</span>}
          {stakes && RISK_REASON[client.issue] && <span className="lt-clear-why">{RISK_REASON[client.issue]}</span>}
        </div>
        <p className="lt-clear-what">{where === tabName(client) ? `Yes clears it. ${client.first} stays in ${where}.` : `Yes clears it and moves ${client.first} to ${where}.`}</p>
        {still && (
          <div className="lt-clear-next">
            <p className="lt-clear-label">Still open</p>
            <div className="lt-clear-item">
              {stakesOf(still) ? <span className="lt-tag" data-kind="risk" data-icon><ShieldAlert aria-hidden="true" />{stakesOf(still)}</span> : <span className="lt-clear-issue">{still.issue}</span>}
              <span className="lt-clear-why">{still.due}</span>
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
}

/* ---------- My notes ---------- */
const NOTES_KEY = "porchlight.notes";
const NOTES_LABEL = "My notes"; // one place to rename it
const DAY_MS = 86400000;
const seedNotes = () => ({
  CC88Q: [
    { id: "n-cc88q-2", text: "Housing Support picks up faster after lunch. Try them around 1 PM.", at: Date.now() - 1 * DAY_MS, done: false },
    { id: "n-cc88q-1", text: "Ask Terrence if the new lease address is final before the voucher call.", at: Date.now() - 3 * DAY_MS, done: false },
    { id: "n-cc88q-0", text: "Send the voucher checklist again.", at: Date.now() - 6 * DAY_MS, done: true },
  ],
  AF39K: [
    { id: "n-af39k-0", text: "Print the hearing notice for the 8:15 pickup.", at: Date.now() - 1 * DAY_MS, done: false },
  ],
});
const readNotes = () => {
  try { const v = window.localStorage.getItem(NOTES_KEY); if (v) return JSON.parse(v); } catch { /* storage unavailable */ }
  return seedNotes();
};
const noteDate = (at) => {
  const d = new Date(at), now = new Date();
  const days = Math.round((new Date(now.toDateString()) - new Date(d.toDateString())) / DAY_MS);
  return days === 0 ? "Today" : days === 1 ? "Yesterday" : d.toLocaleDateString([], { month: "short", day: "numeric" });
};
const notesCount = (n) => `${n}\u00a0${n === 1 ? "note" : "notes"}`;

function NoteItem({ n, onSave, onToggle, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(n.text);
  const save = () => { if (text.trim()) { onSave(text.trim()); setEditing(false); } };
  const cancel = () => { setText(n.text); setEditing(false); };
  return (
    <li className="lt-note" data-done={n.done || undefined}>
      {editing ? (
        <div>
          <label htmlFor={`edit-${n.id}`} className="sr-only">Edit note</label>
          <textarea id={`edit-${n.id}`} rows={3} value={text} autoFocus onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save(); if (e.key === "Escape") { e.stopPropagation(); cancel(); } }} className={cx(inputCls, "resize-none")} />
          <div className="mt-2 flex gap-2">
            <Btn onClick={save} disabled={!text.trim()}>Save</Btn>
            <Btn variant="ghost" onClick={cancel}>Cancel</Btn>
          </div>
        </div>
      ) : (
        <>
          <p className="lt-note-text">{n.text}</p>
          <p className="lt-note-date">{n.done ? "Done\u00a0- " : ""}{noteDate(n.at)}{n.edited ? ", edited" : ""}</p>
          <div className="lt-note-acts">
            <button type="button" className="lt-note-act lt-ring" onClick={onToggle} aria-pressed={!!n.done}><Check aria-hidden="true" />{n.done ? "Not done" : "Done"}</button>
            {!n.done && <button type="button" className="lt-note-act lt-ring" onClick={() => setEditing(true)}><PencilLine aria-hidden="true" />Edit</button>}
            <button type="button" className="lt-note-act lt-ring" onClick={onDelete}><Trash2 aria-hidden="true" />Delete</button>
          </div>
        </>
      )}
    </li>
  );
}

function MyNotesLink({ notes, onOpen }) {
  const open = notes.filter((n) => !n.done).length;
  return (
    <div className="lt-mynotes">
      <button type="button" className="lt-mynotes-btn lt-ring" data-my-notes aria-haspopup="dialog" onClick={onOpen}
        aria-label={`${NOTES_LABEL}${open ? `, ${notesCount(open)}` : ""}. Only you can see them.`}>
        <NotebookPen aria-hidden="true" /><span className="lt-mynotes-t">{NOTES_LABEL}{open > 0 && <span aria-hidden="true"> ({open})</span>}</span>
      </button>
    </div>
  );
}

function NotesDrawer({ notes, draft = "", onDraft, onAdd, onSave, onToggle, onDelete, onClose }) {
  const text = draft, setText = onDraft; // what you were writing is kept if the drawer closes
  const newest = (a, b2) => b2.at - a.at;
  const openNotes = notes.filter((n) => !n.done).sort(newest);
  const done = notes.filter((n) => n.done).sort(newest);
  const add = () => { if (!text.trim()) return; onAdd(text.trim()); setText(""); };
  const item = (n) => <NoteItem key={n.id} n={n} onSave={(t) => onSave(n.id, t)} onToggle={() => onToggle(n.id)} onDelete={() => onDelete(n.id)} />;
  return (
    <Drawer title={NOTES_LABEL} subtitle="Only you can see this." icon={NotebookPen} onClose={onClose} footer={<Btn variant="ghost" onClick={onClose}>Close</Btn>}>
      <div>
        <Label htmlFor="new-note">New note</Label>
        <textarea id="new-note" rows={3} value={text} autoFocus onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) add(); }} placeholder="Something to remember next time…" className={cx(inputCls, "resize-none")} />
        <div className="mt-2 flex justify-end">
          <Btn onClick={add} disabled={!text.trim()} className="shrink-0"><Plus className="h-4 w-4" />Add note</Btn>
        </div>
        {openNotes.length > 0 && <><h3 className="lt-notes-group">Open</h3><ul className="lt-notes-list">{openNotes.map(item)}</ul></>}
        {done.length > 0 && <><h3 className="lt-notes-group">Done</h3><ul className="lt-notes-list">{done.map(item)}</ul></>}
        {!notes.length && <p className="mt-6 text-sm text-[color:var(--c-40404b)]">No notes yet.</p>}
      </div>
    </Drawer>
  );
}

/* The block at the top of a case page. Beside the timeline it is as wide as the Activity box, and when its
   text would need more room it takes the full row, out to the support circle's edge. Two widths only, so its
   right edge always lines up with a card below. */
function CaseTop({ children }) {
  const ref = useRef(null);
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const parent = el.parentElement.getBoundingClientRect().width;
      const narrow = (parent * 2 - 24) / 3;
      el.style.width = "max-content";
      el.style.maxWidth = "100%";
      const need = el.getBoundingClientRect().width;
      el.style.width = "";
      el.style.maxWidth = "";
      setWide(need > narrow + 0.5);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el.parentElement);
    // Text is first measured in a fallback font; check again once the real fonts arrive.
    const fonts = document.fonts;
    let live = true;
    fonts?.ready.then(() => live && check());
    fonts?.addEventListener?.("loadingdone", check);
    return () => { live = false; ro.disconnect(); fonts?.removeEventListener?.("loadingdone", check); };
  });
  return <div ref={ref} className="lt-case-top mt-5" data-wide={wide || undefined}>{children}</div>;
}

/* What to do next. Inside the risk box when there is a risk, on its own in the same spot when there isn't. */
function NextStep({ text, alone }) {
  const body = <><h3 className="lt-next-step-h">Next step</h3><p>{text}</p></>;
  return alone ? <section className="lt-next-step" data-alone aria-label="Next step">{body}</section> : <div className="lt-next-step">{body}</div>;
}

function DraftTag({ draft }) {
  const what = `Unfinished ${draftWord(draft)}`;
  return (
    <span className="lt-tag" data-kind="state" data-icon data-draft-tag title={what}>
      <PencilLine aria-hidden="true" /> Draft<span className="sr-only">, {what}</span>
    </span>
  );
}

/* Stable rows say when anything was last logged for the person: a call, a message, a note. */
const lastActivity = (c, state) => {
  const ts = state?.timeline?.[0]?.ts;
  const h = ts ? (Date.now() - ts.getTime()) / 3600000 : c.sort;
  const d = Math.floor(h / 24);
  return h < 1 ? "just now" : h < 24 ? `${Math.round(h)}h ago` : d < 7 ? `${d}d ago` : `${Math.floor(d / 7)}w ago`;
};

/* The one row every list uses. The whole row is a single button. */
function CaseRow({ c, state, onOpen, note }) {
  const band = bandOf(c);
  const t = BAND[band];
  const BandIcon = t.Icon;
  const pending = state?.timeline.some((e) => e.status === "pending");
  const hasTags = !!stakesOf(c) || !!state?.transferTo || pending || !!state?.draft;
  return (
    <li>
      <button type="button" onClick={() => onOpen(c.code)} data-case-row={c.code} className="lt-row">
        <span className={cx("lt-tile", t.tile)} title={t.label}>
          <BandIcon strokeWidth={band === "stable" ? 3 : 2.25} aria-hidden="true" />
          <span className="sr-only">{t.label}</span>
        </span>
        <span data-name className="lt-name">{shortName(c)}</span>
        <span className="lt-mid">
          {!stakesOf(c) && <span className="lt-issue">{c.issue}</span>}
          {hasTags && (
            <span className="lt-tags">
              <StakesTag c={c} />
              {state?.transferTo && <span className="lt-tag" data-kind="state">Transfer pending</span>}
              {pending && <span className="lt-tag" data-kind="state" data-icon><CloudOff aria-hidden="true" /> Queued</span>}
              {state?.draft && <DraftTag draft={state.draft} />}
            </span>
          )}
        </span>
        <span className={cx("lt-time", t.time)} data-band={band}>
          {band === "stable" ? <>Last activity <span className="whitespace-nowrap">{lastActivity(c, state)}</span></> : c.due}
          {note && <span className="lt-ago">{note}</span>}
        </span>
      </button>
    </li>
  );
}

const CaseList = ({ people, store, onOpen, note }) => (
  <ul className="lt-list">
    {people.map((c) => <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={onOpen} note={note?.(c)} />)}
  </ul>
);

/* ------------------------------------------------------------------ */
/*  Popups: a sheet from the bottom on phones, a popover elsewhere     */
/* ------------------------------------------------------------------ */

function useMedia(q) {
  const [on, setOn] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const h = () => setOn(m.matches);
    h();
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, [q]);
  return on;
}

/* Keeps a closing popup on screen for its 180ms exit. */
function useMounted(open) {
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) { setMounted(true); return; }
    const t = setTimeout(() => setMounted(false), 180);
    return () => clearTimeout(t);
  }, [open]);
  return open || mounted;
}

const FOCUSABLE = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]';
const focusables = (root) => [...root.querySelectorAll(FOCUSABLE)].filter((el) => el.tabIndex >= 0 && el.offsetParent !== null);
function trapTab(e, root) {
  if (e.key !== "Tab" || !root) return;
  const els = focusables(root);
  if (!els.length) { e.preventDefault(); return; }
  const first = els[0];
  const last = els[els.length - 1];
  const at = document.activeElement;
  if (e.shiftKey && (at === first || !els.includes(at))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
}

/* sheet: becomes a bottom sheet on phones. menu: arrow keys move, Tab closes. */
function Popup({ open, onClose, anchorRef, label, at, className, sheet = true, menu = false, focusFirst, style, children }) {
  const phone = useMedia("(max-width: 767.98px)");
  const shown = useMounted(open);
  const ref = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const f = requestAnimationFrame(() => {
        const root = ref.current;
        if (!root) return;
        const el = (focusFirst && root.querySelector(focusFirst)) || (menu && (root.querySelector('[role^=menuitem][aria-checked="true"]') || root.querySelector("[role^=menuitem]"))) || root;
        el.focus({ preventScroll: phone });
      });
      return () => cancelAnimationFrame(f);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      const active = document.activeElement;
      if (!active || active === document.body || ref.current?.contains(active)) anchorRef?.current?.focus({ preventScroll: true });
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!shown) return null;
  const as = phone && sheet ? "sheet" : "pop";
  const onKeyDown = (e) => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); onClose(); return; }
    if (menu) {
      const items = [...ref.current.querySelectorAll("[role^=menuitem]")];
      const i = items.indexOf(document.activeElement);
      const go = { ArrowDown: i + 1, ArrowUp: i < 0 ? items.length - 1 : i - 1, Home: 0, End: items.length - 1 }[e.key];
      if (go !== undefined) { e.preventDefault(); items[(go + items.length) % items.length]?.focus(); }
      if (e.key === "Tab" && as === "pop") { e.preventDefault(); onClose(); }
    }
    if (as === "sheet" || !menu) trapTab(e, ref.current);
    e.stopPropagation();
  };
  const closing = open ? undefined : "";
  const node = (
    <>
      <div className="lt-scrim" data-as={as} data-closing={closing} onMouseDown={onClose} aria-hidden="true" />
      <div
        ref={ref}
        role={menu && as === "pop" ? undefined : "dialog"}
        aria-modal={menu && as === "pop" ? undefined : true}
        aria-label={label}
        tabIndex={-1}
        className={cx("lt-panel", className)}
        data-as={as}
        data-at={at}
        data-closing={closing}
        style={as === "pop" ? style : undefined}
        onKeyDown={onKeyDown}
      >
        {as === "sheet" && menu && (
          <div className="lt-sheet-head">
            <h2 className="lt-sheet-title">{label}</h2>
            <button type="button" className="lt-x lt-ring" onClick={onClose} aria-label="Close"><X aria-hidden="true" /></button>
          </div>
        )}
        {children}
      </div>
    </>
  );
  const host = as === "sheet" ? document.getElementById("lt-overlays") : null;
  return host ? createPortal(node, host) : node;
}

/* ------------------------------------------------------------------ */
/*  Tabs                                                               */
/* ------------------------------------------------------------------ */

const people = (n) => `${n} ${n === 1 ? "person" : "people"}`;

/* The green fill is three pieces: two rounded ends that slide and a middle that stretches.
   Only transforms move, and the corners never distort even though the tabs are different widths. */
function CaseTabs({ tab, counts, onSelect, panelId, idPrefix = "lt-tab" }) {
  const listRef = useRef(null);
  const [l, m, r] = [useRef(null), useRef(null), useRef(null)];

  const place = useCallback(() => {
    const list = listRef.current;
    const el = list?.querySelector('[aria-selected="true"]');
    if (!el || !l.current) return;
    const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    const box = el.getBoundingClientRect();
    const x = box.left - l.current.parentElement.getBoundingClientRect().left;
    const w = box.width;
    l.current.style.cssText = `width:${rad}px;border-radius:${rad}px 0 0 ${rad}px;transform:translateX(${x}px)`;
    r.current.style.cssText = `width:${rad}px;border-radius:0 ${rad}px ${rad}px 0;transform:translateX(${x + w - rad}px)`;
    m.current.style.cssText = `width:100px;transform:translateX(${x + rad - 2}px) scaleX(${(w - 2 * rad + 4) / 100})`;
  }, [l, m, r]);

  useLayoutEffect(place, [place, tab, counts]);
  useEffect(() => {
    const list = listRef.current;
    const ro = new ResizeObserver(place);
    ro.observe(list);
    list.querySelectorAll("[role=tab]").forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [place]);

  const pick = (id, animate) => {
    if (animate) listRef.current.dataset.anim = "";
    else delete listRef.current.dataset.anim;
    onSelect(id, !animate);
  };
  const onKeyDown = (e) => {
    const i = TABS.findIndex((t) => t.id === tab);
    const to = { ArrowRight: (i + 1) % 3, ArrowLeft: (i + 2) % 3, Home: 0, End: 2 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(TABS[to].id, false);
    listRef.current.querySelector(`[data-tab=${TABS[to].id}]`).focus();
  };

  return (
    <div ref={listRef} role="tablist" aria-label="Caseload" className="lt-tabs" onKeyDown={onKeyDown}>
      <span className="lt-fill" aria-hidden="true"><i ref={l} /><i ref={m} /><i ref={r} /></span>
      {TABS.map((t, i) => {
        const on = t.id === tab;
        return (
          <React.Fragment key={t.id}>
            {i > 0 && <span className="lt-div" data-off={on || TABS[i - 1].id === tab ? "" : undefined} aria-hidden="true" />}
            <button
              type="button"
              role="tab"
              id={`${idPrefix}-${t.id}`}
              data-tab={t.id}
              aria-selected={on}
              aria-controls={on ? panelId : undefined}
              aria-label={`${t.label}, ${people(counts[t.id])}`}
              tabIndex={on ? 0 : -1}
              className="lt-tab"
              onClick={(e) => pick(t.id, e.detail > 0)}
            >
              <span className="lt-hold" data-hold={t.label}>{t.label}</span>
              <span className="lt-tab-n lt-hold" data-hold={counts[t.id]}>{counts[t.id]}</span>
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Filter (Cmd or Ctrl + K)                                           */
/* ------------------------------------------------------------------ */

const NO_FILTER = { area: null, program: null, due: null };
const hasFilter = (f) => !!(f.area || f.program || f.due);
/* An area matches the area that owns the open item. A program matches anyone enrolled in it. */
const matchesFilter = (c, f) => (!f.due || bandOf(c) === f.due) && (f.program ? c.programs.includes(f.program) : !f.area || c.pillar === f.area);

function FilterPanel({ tab, list, value, onApply, onClose }) {
  const [draft, setDraft] = useState(value);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(-1);
  const applyRef = useRef(null);
  const plistRef = useRef(null);
  const count = (f) => list.filter((c) => matchesFilter(c, f)).length;
  const n = count(draft);

  const s = q.trim().toLowerCase();
  const groups = AREAS.map((p) => ({ p, programs: p.programs.filter((pr) => !s || p.name.toLowerCase().includes(s) || pr.toLowerCase().includes(s)) })).filter((g) => g.programs.length);
  const showAll = !s || "all programs".includes(s);
  const options = [...(showAll ? [{ program: null, n: list.length }] : []), ...groups.flatMap((g) => g.programs.map((pr) => ({ program: pr, area: g.p.id, n: count({ ...NO_FILTER, program: pr }) })))];
  const idx = (program) => options.findIndex((o) => o.program === program);

  const pickProgram = (o) => {
    if (!o || (o.program && !o.n)) return false;
    if (!o.program || draft.program === o.program) setDraft((d) => ({ ...d, program: null }));
    else setDraft((d) => ({ ...d, program: o.program, area: o.area }));
    return true;
  };
  const onSearchKey = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      let i = active;
      for (let k = 0; k < options.length; k++) {
        i = (i + step + options.length) % options.length;
        if (!options[i].program || options[i].n) break;
      }
      setActive(i);
      requestAnimationFrame(() => plistRef.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" }));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const o = options[active];
      if (o && pickProgram(o)) applyRef.current?.focus();
    }
  };
  const type = (v) => {
    setQ(v);
    const t = v.trim().toLowerCase();
    if (!t) { setActive(-1); return; }
    const next = [..."all programs".includes(t) ? [{ program: null }] : [], ...AREAS.flatMap((p) => p.programs.filter((pr) => p.name.toLowerCase().includes(t) || pr.toLowerCase().includes(t)).map((program) => ({ program })))];
    setActive(next.findIndex((o) => !o.program || count({ ...NO_FILTER, program: o.program }) > 0));
  };

  const opt = (o, i) => {
    const on = draft.program === o.program;
    const off = !!o.program && !o.n;
    return (
      <div
        key={o.program || "all"}
        id={`lt-prog-${i}`}
        role="option"
        aria-selected={on}
        aria-disabled={off || undefined}
        data-active={i === active ? "" : undefined}
        className="lt-popt"
        onMouseEnter={() => !off && setActive(i)}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => pickProgram(o)}
      >
        {on && <Check aria-hidden="true" />}
        <span translate={o.program ? "no" : undefined}>{o.program || "All programs"}</span>
        <span>{o.n}</span>
      </div>
    );
  };

  return (
    <>
      <div className="lt-sheet-head">
        <h2 className="lt-sheet-title">Filter</h2>
        <button type="button" className="lt-x lt-ring" onClick={onClose} aria-label="Close filter"><X aria-hidden="true" /></button>
      </div>
      <div className="lt-filter-body">
        <h3 className="lt-flabel" id="lt-f-area">Area</h3>
        <div className="lt-two" role="group" aria-labelledby="lt-f-area">
          {AREAS.map((p) => {
            const id = p.id;
            const k = count({ ...NO_FILTER, area: id });
            const on = draft.area === id;
            return (
              <button key={id} type="button" className="lt-opt lt-ring" aria-pressed={on} disabled={!k && !on} onClick={() => setDraft((d) => ({ ...d, area: on ? null : id, program: null }))}>
                <p.Icon aria-hidden="true" /> <span>{p.short}</span> <span>{k}</span>
              </button>
            );
          })}
        </div>
        {DUE_BY_TAB[tab].length > 0 && (
          <>
            <h3 className="lt-flabel" id="lt-f-due">Due</h3>
            <div className="lt-due" role="group" aria-labelledby="lt-f-due">
              {DUE_BY_TAB[tab].map((b) => {
                const k = count({ ...NO_FILTER, due: b });
                const on = draft.due === b;
                return (
                  <button key={b} type="button" className="lt-opt lt-ring" aria-pressed={on} disabled={!k && !on} onClick={() => setDraft((d) => ({ ...d, due: on ? null : b }))}>
                    <span>{BAND[b].label}</span> <span>{k}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}
        <label className="lt-flabel" htmlFor="lt-f-program">Program</label>
        <div className="lt-psearch">
          <Search aria-hidden="true" />
          <input
            id="lt-f-program"
            onFocus={(e) => { const body = e.currentTarget.closest(".lt-filter-body"); requestAnimationFrame(() => body.scrollTo({ top: body.querySelector('[for="lt-f-program"]').offsetTop - body.offsetTop - 10 })); }}
            role="combobox"
            aria-expanded="true"
            aria-controls="lt-plist"
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `lt-prog-${active}` : undefined}
            autoComplete="off"
            value={q}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onSearchKey}
            placeholder="Search programs, like Rides…"
          />
        </div>
        <div id="lt-plist" ref={plistRef} role="listbox" aria-label="Programs" className="lt-plist">
          {showAll && opt(options[0], 0)}
          {groups.map((g) => (
            <div key={g.p.id} role="group" aria-label={g.p.short}>
              <div className="lt-pgroup" aria-hidden="true">{g.p.short}</div>
              {g.programs.map((pr) => { const i = idx(pr); return opt(options[i], i); })}
            </div>
          ))}
          {options.length === 0 && <p className="lt-pgroup">No program matches “{q.trim()}”.</p>}
        </div>
      </div>
      <div className="lt-filter-foot">
        <button type="button" className="lt-btn lt-ring" data-plain="" onClick={() => setDraft(NO_FILTER)}>Clear</button>
        <button type="button" ref={applyRef} className="lt-btn lt-ring" data-main="" onClick={() => onApply(draft)}><span aria-live="polite" className="lt-num">Show {people(n)}</span></button>
      </div>
    </>
  );
}

function FilterButton({ open, onOpen, onClose, searchFirst, ...panel }) {
  const ref = useRef(null);
  const [maxH, setMaxH] = useState(560);
  useLayoutEffect(() => {
    if (open && ref.current) setMaxH(Math.max(380, window.innerHeight - ref.current.getBoundingClientRect().bottom - 20));
  }, [open]);
  return (
    <div className="lt-anchor">
      <button type="button" ref={ref} data-filter-button className="lt-tool lt-ring" aria-haspopup="dialog" aria-expanded={open} onClick={() => (open ? onClose() : onOpen())}>
        <SlidersHorizontal aria-hidden="true" /> Filter
      </button>
      <Popup open={open} onClose={onClose} anchorRef={ref} label="Filter" at="below-right" className="lt-filter" focusFirst={searchFirst ? "#lt-f-program" : undefined} style={{ maxHeight: maxH }}>
        <FilterPanel onClose={onClose} {...panel} />
      </Popup>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Slide-over drawer shell                                            */
/* ------------------------------------------------------------------ */

function Drawer({ title, subtitle, icon: Icon, onClose, children, footer }) {
  const ref = useRef(null);
  const opener = useRef(typeof document !== "undefined" ? document.activeElement : null);
  useEffect(() => {
    const from = opener.current;
    const f = requestAnimationFrame(() => { if (ref.current && !ref.current.contains(document.activeElement)) ref.current.focus(); });
    return () => {
      cancelAnimationFrame(f);
      requestAnimationFrame(() => { if (from?.isConnected && (!document.activeElement || document.activeElement === document.body)) from.focus({ preventScroll: true }); });
    };
  }, []);
  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="lt-dim absolute inset-0 lr-fade" onClick={onClose} />
      <aside ref={ref} tabIndex={-1} onKeyDown={(e) => trapTab(e, ref.current)} role="dialog" aria-modal="true" aria-label={title} className="outline-none relative flex h-full w-full max-w-[460px] flex-col border-l border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] shadow-2xl lr-slide">
        <header className="flex items-start gap-3 border-b border-[color:rgba(var(--ch-ink-c),0.12)] px-6 py-5">
          <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-md bg-[color:color-mix(in_srgb,var(--amber)_8.0%,transparent)] text-[color:var(--night)]"><Icon className="h-4 w-4" /></span>
          <div className="flex-1">
            <h2 className="lr-h2 text-[color:var(--night)]">{title}</h2>
            {subtitle && <p className="lr-b2 text-[color:var(--c-40404b)]">{subtitle}</p>}
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-[color:var(--c-4a4a55)] hover:bg-[color:var(--c-eae9f1)] hover:text-[color:var(--ink)]"><X className="h-5 w-5" /></button>
        </header>
        <div data-panel-body className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        <footer className="flex items-center justify-end gap-2 border-t border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--page)] px-6 py-4">{footer}</footer>
      </aside>
    </div>
  );
}

const Label = ({ children, htmlFor }) => (
  <label htmlFor={htmlFor} className="mb-1.5 block lr-b3 text-[color:var(--c-40404b)]">{children}</label>
);
const inputCls = "w-full rounded-md border border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--card)] px-3 py-2 text-base text-[color:var(--ink)] placeholder:text-[color:var(--c-4a4a55)] focus:border-[color:var(--night)] focus:outline-none focus:ring-2 focus:ring-[color:color-mix(in_srgb,var(--night)_20.0%,transparent)]";

function Segmented({ options, value, onChange, disabled = [] }) {
  return (
    <div className="grid gap-1 rounded-lg bg-[color:var(--c-efeef5)] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          disabled={disabled.includes(o)}
          onClick={() => onChange(o)}
          className={cx("rounded-md px-2 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:text-[color:var(--c-4a4a55)] disabled:line-through", value === o ? "bg-[color:var(--card)] text-[color:var(--night)] shadow-sm" : "text-[color:var(--c-40404b)] hover:text-[color:var(--ink)]")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function OfflineNote() {
  return (
    <div className="mb-4 flex items-start gap-2 rounded-md border border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--page)] px-3 py-2.5 text-sm text-[color:var(--ink)]">
      <CloudOff className="mt-0.5 h-4 w-4 shrink-0" />
      You’re offline. This saves on your device and syncs to the record when you reconnect.
    </div>
  );
}

const CHANNELS = [
  { id: "SMS", hint: "Text message to their phone" },
  { id: "Email", hint: "Sent to the email on file" },
  { id: "Portal", hint: "Shows up in their client app" },
];

/* Message starters match what the person is dealing with. Survivor cases never name the order or the source. */
function contactTemplates(client, name, toCircle) {
  const n = name || client.first;
  if (toCircle) {
    return {
      "General update": `Hi ${n}, this is ${ME.name} from the reentry program with an update ${client.first} asked us to share. Do you have a few minutes today?`,
      "Ask for help": `Hi ${n}, ${client.first} could use a hand this week. Could you reach out to them when you have a moment?`,
    };
  }
  const issue = (client.issue || "").toLowerCase();
  if (stakesOf(client) === "Safety at risk" || isSurvivor(client)) {
    return {
      "Safe check-in": `Hi ${n}, just checking in. Reply 1 if you’re okay, or 2 if you’d like me to reach out.`,
      "Set a time": `Hi ${n}, can we find a time to talk this week? Reply with a time that’s safe for you.`,
    };
  }
  const byPillar = {
    housing: {
      "Where are you staying": `Hi ${n}, checking on your housing. Can you reply with where you’re staying tonight so I can help line up next steps?`,
      "Documents needed": `Hi ${n}, to keep your housing moving I need your ID and the letter from the housing office. A photo by text works.`,
      Appointment: `Hi ${n}, your housing appointment is coming up. Reply if a Rides pickup would help.`,
    },
    legal: {
      "Court reminder": `Hi ${n}, your court date is coming up. Reply if you need a ride or want to go over what to bring.`,
      "Counsel update": `Hi ${n}, your Legal Aid attorney has an update and would like to talk. What time works for you?`,
    },
    transit: {
      "Ride confirmed": `Hi ${n}, your Rides pickup is confirmed. The driver will text when they’re 10 minutes out.`,
      "Book a ride": `Hi ${n}, what day and time do you need a ride? I’ll set it up through Rides.`,
    },
    food: {
      "Pickup ready": `Hi ${n}, your Food Pantry order is ready. Reply if you need it delivered instead.`,
      "Hygiene kit": `Hi ${n}, a Hygiene Bank kit is set aside for you. When can you grab it?`,
    },
    wellness: {
      "Session reminder": `Hi ${n}, a reminder about your Peer Support session. Reply if you need to move it.`,
      "Family check": `Hi ${n}, how are things at home this week? I’m here if anything comes up.`,
    },
    education: {
      "Stipend update": `Hi ${n}, your stipend for this period went out. It should show in your Stipend Wallet within 2 business days.`,
      "Class reminder": `Hi ${n}, your Job Training class starts soon. Reply if you need a ride or a laptop.`,
    },
  };
  const set = { ...(byPillar[client.pillar] || {}) };
  if (/lapse|eviction|lease/.test(issue) && client.pillar === "housing") set["Lapse plan"] = `Hi ${n}, I saw the ${issue}. I’m working on it today. Can you call me or reply with a good time?`;
  return { ...set, "Check-in": `Hi ${n}, checking in on how this week is going. Reply whenever you can.` };
}

/* Scrolls the Contact panel just enough to show the whole box and the line under it. */
function showWhole(box) {
  const panel = box.closest("[data-panel-body]");
  if (!panel) return;
  const gap = box.parentElement.getBoundingClientRect().bottom + 12 - panel.getBoundingClientRect().bottom;
  if (gap > 0) panel.scrollTop += gap;
}

function DraftLine({ on, onDiscard }) {
  return (
    <div className="lt-draft">
      <span aria-live="polite">{on && <span className="lt-draft-on"><PencilLine aria-hidden="true" /> Draft saved</span>}</span>
      {on && <button type="button" className="lt-discard lt-ring" onClick={onDiscard}>Discard</button>}
    </div>
  );
}

function ContactDrawer({ client, state, offline, preset, onClose, onSend, onJumpToConsent, onDraft, onDiscard }) {
  const saved = useRef(state.draft).current; // the draft this panel opened with, if there was one
  const recipients = [
    { id: "client", name: fullName(client), rel: "Client", allowed: true },
    ...client.support.map((s) => ({ id: s.name, name: s.name, rel: s.rel, allowed: state.releaseVerified })),
  ];
  const initial = recipients.find((r) => r.id === preset && r.allowed)?.id || "client";
  const [to, setToRaw] = useState(saved?.to ?? initial); // a draft keeps its person, even if the release was taken back
  const pref = (client.contactPref || "").toLowerCase();
  const prefersCall = /call/.test(pref) && !/text/.test(pref);
  const [mode, setModeRaw] = useState(saved?.mode ?? (prefersCall && preset == null ? "Log" : "Message"));
  /* A program is someone you call about the person, so it's a choice in a log and not in a message. */
  if (mode === "Log") recipients.push(...(client.programs || []).map((p) => ({ id: `program:${p}`, name: p, rel: "Program", allowed: true, program: true })));
  const setTo = setToRaw;
  const setMode = (m) => { setModeRaw(m); if (m !== "Log" && String(to).startsWith("program:")) setToRaw("client"); };
  const [channel, setChannel] = useState(saved?.channel ?? (/email/.test(pref) ? "Email" : /portal/.test(pref) ? "Portal" : "SMS"));
  const [logType, setLogType] = useState(saved?.logType ?? LOG_START.logType);
  const [outcome, setOutcome] = useState(saved?.outcome ?? LOG_START.outcome);
  const [logNote, setLogNote] = useState(saved?.logNote ?? "");
  const [body, setBody] = useState(saved?.body ?? "");
  const [noteOn, setNoteOn] = useState(saved?.noteOn ?? false);
  const [note, setNote] = useState(saved?.note ?? "");
  const [followUp, setFollowUp] = useState(saved?.followUp ?? false);
  const [followDate, setFollowDate] = useState(saved?.followDate ?? "");
  const fields = { to, mode, channel, logType, outcome, logNote, body, noteOn, note, followUp, followDate };
  const drafted = isDraft(fields);
  /* Saves on every change, before the next click or key can close the panel. */
  useLayoutEffect(() => { onDraft(drafted ? fields : null); }, Object.values(fields)); // eslint-disable-line react-hooks/exhaustive-deps
  /* An opened draft starts with the cursor at the end of what was written. */
  useEffect(() => {
    if (!saved) return;
    const main = saved.mode === "Log" ? "log-note" : "contact-msg";
    const inNote = saved.mode === "Message" && saved.noteOn && saved.note.trim() && !saved.body.trim();
    const el = document.getElementById(inNote ? "contact-note" : main);
    if (!el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
    el.scrollTop = el.scrollHeight;
    showWhole(el);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  /* The first words typed bring "Draft saved" into view too. */
  const typed = !!(mode === "Log" ? logNote : body).trim();
  useEffect(() => {
    if (drafted && document.activeElement?.tagName === "TEXTAREA") showWhole(document.activeElement);
  }, [drafted, typed]);
  const toObj = recipients.find((r) => r.id === to);
  const blocked = !toObj?.allowed;
  const textOnly = toObj?.id === "client" && /text only/i.test(client.contactPref || "");
  const blockedChannels = textOnly ? ["Email", "Portal"] : [];
  const logging = mode === "Log";
  const valid = logging ? !blocked && logNote.trim().length > 1 : body.trim().length > 1 && !blocked && !blockedChannels.includes(channel);
  const firstName = toObj?.id === "client" ? client.first : toObj?.program ? toObj.name : toObj?.name.split(" ")[0];
  const templates = contactTemplates(client, firstName, toObj?.id !== "client");
  const followISO = followUp && followDate ? followDate : null;
  const send = () => {
    if (!valid) return;
    if (logging) onSend({ log: true, to: toObj, logType, outcome, body: logNote.trim(), followUp: followISO });
    else onSend({ to: toObj, channel, body: body.trim(), note: noteOn ? note.trim() : "", followUp: followISO });
  };

  return (
    <Drawer
      title="Contact"
      subtitle={`${fullName(client)}\u00a0- #${client.code}`}
      icon={MessageSquare}
      onClose={onClose}
      footer={
        <>
          <Btn variant="ghost" onClick={onClose}>Close</Btn>
          <Btn onClick={send} disabled={!valid}>
            {logging ? <><PhoneCall className="h-4 w-4" />{offline ? "Save on this device" : "Save to timeline"}</> : <><Send className="h-4 w-4" />{offline ? "Queue and log" : "Send and log"}</>}
          </Btn>
        </>
      }
    >
      {offline && <OfflineNote />}
      <div className="space-y-5">
        {(client.safetyNote || (client.contactPref && to === "client")) && (
          <div className={cx("flex items-start gap-2 rounded-md border px-3 py-2.5 text-sm", client.safetyNote ? "border-[color:var(--c-e9c3b8)] bg-[color:var(--c-f8ece7)] text-[color:var(--c-6e2014)]" : "border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--c-efeef5)] text-[color:var(--ink)]")}>
            {client.safetyNote ? <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> : <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--c-40404b)]" />}
            <span>
              {to === "client" && client.contactPref && <span className="block font-semibold">{prefersCall && !client.safetyNote ? `Call ${client.first} first, then log how it went here.` : /text only/i.test(client.contactPref) ? `${client.first} asked for text only.` : `${client.first} ${prefLabel(client.contactPref).toLowerCase()}.`}</span>}
              {client.safetyNote}
            </span>
          </div>
        )}
        <Segmented options={["Message", "Log a call or visit"]} value={mode === "Log" ? "Log a call or visit" : mode} onChange={(v) => setMode(v === "Message" ? "Message" : "Log")} />
        <p className="-mt-3 text-sm text-[color:var(--c-40404b)]">{logging ? "Record a call or visit." : "Sends a message and logs it to the timeline."}</p>
        <div>
          <Label>{logging ? "Who you spoke with" : "To"}</Label>
          <ul className="space-y-1.5">
            {recipients.map((r, i) => (
              <li key={r.id} className={r.program && !recipients[i - 1]?.program ? "lt-prog-first" : undefined}>
                <button
                  type="button"
                  disabled={!r.allowed}
                  onClick={() => setTo(r.id)}
                  className={cx(
                    "flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition",
                    to === r.id ? "border-[color:var(--night)] bg-[color:color-mix(in_srgb,var(--amber)_4.0%,transparent)]" : "border-[color:rgba(var(--ch-ink-c),0.12)] hover:border-[color:rgba(var(--ch-ink-c),0.28)]",
                    !r.allowed && "cursor-not-allowed bg-[color:var(--page)] opacity-70 hover:border-[color:rgba(var(--ch-ink-c),0.12)]"
                  )}
                >
                  <span className={cx("flex h-4 w-4 items-center justify-center rounded-full border", to === r.id ? "border-[color:var(--night)]" : "border-[color:rgba(var(--ch-ink-c),0.22)]")}>
                    {to === r.id && <span className="h-2 w-2 rounded-full bg-[color:var(--night)]" />}
                  </span>
                  <span className="flex-1">
                    <span className="lr-b2 block text-[color:var(--ink)]">{r.name}</span>
                    <span className="block text-xs text-[color:var(--c-40404b)]">{r.rel}</span>
                  </span>
                  {!r.allowed && <span className="inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--c-634700)]"><Lock className="h-4 w-4" /> Release needed</span>}
                </button>
              </li>
            ))}
          </ul>
          {!state.releaseVerified && client.support.length > 0 && (
            <p className="mt-2 text-sm text-[color:var(--c-40404b)]">
              Support circle contacts unlock once the legal release is verified.{" "}
              <button onClick={onJumpToConsent} className="font-semibold text-[color:var(--night)] underline underline-offset-2">Review release</button>
            </p>
          )}
        </div>

        {logging ? (
          <>
            <div>
              <Label>What happened</Label>
              <Segmented options={["Call", "Visit", "Video"]} value={logType} onChange={setLogType} />
            </div>
            <div>
              <Label>Outcome</Label>
              <div className="flex flex-wrap gap-1.5">
                {["Reached", "Left voicemail", "No answer", "Rescheduled"].map((o) => (
                  <button key={o} type="button" onClick={() => setOutcome(o)} aria-pressed={outcome === o} className={cx("rounded-full border px-2.5 py-1 text-xs font-semibold transition", outcome === o ? "border-[color:var(--night)] bg-[color:var(--amber)] text-[color:var(--ink-on-amber)]" : "border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] text-[color:var(--ink)] hover:border-[color:color-mix(in_srgb,var(--night)_40.0%,transparent)]")}>{o}</button>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="log-note">Notes</Label>
              <textarea id="log-note" autoFocus rows={5} value={logNote} onChange={(e) => setLogNote(e.target.value)} placeholder={`What you and ${firstName || client.first} covered, and what happens next…`} className={cx(inputCls, "block resize-none")} />
              <DraftLine on={drafted} onDiscard={onDiscard} />
            </div>
          </>
        ) : (
          <>
            <div>
              <Label>Send by</Label>
              <Segmented options={CHANNELS.map((c) => c.id)} value={channel} onChange={setChannel} disabled={blockedChannels} />
              <p className="mt-1.5 text-sm text-[color:var(--c-40404b)]">{textOnly ? "Email and portal are off." : `${CHANNELS.find((c) => c.id === channel).hint}.`}</p>
            </div>

            <div>
              <Label htmlFor="contact-msg">Message</Label>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {Object.entries(templates).map(([k, v]) => (
                  <button key={k} type="button" onClick={() => setBody(v)} className="rounded-full border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] px-2.5 py-1 text-xs font-semibold text-[color:var(--ink)] hover:border-[color:color-mix(in_srgb,var(--night)_40.0%,transparent)] hover:bg-[color:color-mix(in_srgb,var(--amber)_3.0%,transparent)]">{k}</button>
                ))}
              </div>
              <textarea
                id="contact-msg"
                autoFocus
                rows={6}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter") send(); }}
                placeholder={`Write to ${toObj?.name || client.first}…`}
                className={cx(inputCls, "resize-none")}
              />
              <p className="mt-1.5 flex justify-between text-xs text-[color:var(--c-4a4a55)]"><span>{body.length}/480</span><span className="hidden md:inline"><Kbd>⌘</Kbd> <Kbd>↵</Kbd> to send</span></p>
              <DraftLine on={drafted} onDiscard={onDiscard} />
            </div>
          </>
        )}

        <div className="rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)]">
          <p className="lr-b3 border-b border-[color:rgba(var(--ch-ink-c),0.08)] px-3 py-2 text-[color:var(--c-40404b)]">For the care team</p>
          <div className="space-y-3 p-3">
            {!logging && <div className="flex items-center justify-between">
              <span>
                <span className="lr-b2 block text-[color:var(--ink)]">Add an internal note</span>
                <span className="block text-sm text-[color:var(--c-40404b)]">Saved to the timeline. Never sent to {toObj?.name || client.first}.</span>
              </span>
              <Switch checked={noteOn} onChange={setNoteOn} label="Add an internal note" />
            </div>}
            {!logging && noteOn && (
              <textarea id="contact-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What the next person should know…" className={cx(inputCls, "resize-none")} aria-label="Internal note" />
            )}
            <div className={cx("flex items-center justify-between", !logging && "border-t border-[color:rgba(var(--ch-ink-c),0.08)] pt-3")}>
              <span className="lr-b2 text-[color:var(--ink)]">Schedule a follow-up</span>
              <Switch checked={followUp} onChange={setFollowUp} label="Schedule a follow-up" />
            </div>
            {followUp && <input type="date" value={followDate} onChange={(e) => setFollowDate(e.target.value)} className={inputCls} aria-label="Follow-up date" />}
          </div>
        </div>
      </div>
    </Drawer>
  );
}

function TransferDrawer({ client, offline, preset, myNotes = 0, onClose, onTransfer }) {
  const pillarName = PILLAR_BY_ID[client.pillar].name;
  const hoursLeft = client.tier === "stable" ? null : client.sort;
  const ranked = rankCaseManagers(pillarName, hoursLeft, isSurvivor(client) ? "Safety at risk" : stakesOf(client));
  const handoff = preset === "handoff";
  const [to, setTo] = useState(handoff ? ranked[0].name : null);
  const pressing = handoff || (hoursLeft != null && hoursLeft < 24);
  const [reason, setReason] = useState(pressing ? "Needs action sooner than I can" : "Specialty fit");
  const [note, setNote] = useState("");
  const [warm, setWarm] = useState(true);
  const valid = !!to && !offline;
  return (
    <Drawer
      title="Transfer client"
      subtitle={`${fullName(client)}\u00a0- #${client.code}`}
      icon={ArrowLeftRight}
      onClose={onClose}
      footer={
        <>
          <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
          <Btn onClick={() => valid && onTransfer({ to, reason, note: note.trim(), warm })} disabled={!valid}>Request transfer</Btn>
        </>
      }
    >
      {offline && (
        <div className="mb-4 flex items-start gap-2 rounded-md border border-[color:var(--c-f1d9a0)] bg-[color:var(--c-fcf0d2)] px-3 py-2.5 text-sm text-[color:var(--c-634700)]">
          <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
          Transfers need a live connection.
        </div>
      )}
      <div className="space-y-5">
        <div>
          <Label>Receiving case manager</Label>
          <p className="-mt-1 mb-2 text-sm text-[color:var(--c-40404b)]">{rankingNote(hoursLeft, client.first)}</p>
          <ul className="space-y-1.5">
            {ranked.map((m) => (
              <li key={m.name}>
                <button
                  type="button"
                  disabled={offline}
                  onClick={() => setTo(m.name)}
                  className={cx("flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition disabled:opacity-60", to === m.name ? "border-[color:var(--night)] bg-[color:color-mix(in_srgb,var(--amber)_4.0%,transparent)]" : "border-[color:rgba(var(--ch-ink-c),0.12)] hover:border-[color:rgba(var(--ch-ink-c),0.28)]")}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--c-efeef5)] text-xs font-semibold text-[color:var(--ink)]">{m.name.replace(". ", "")[0]}{m.name.split(" ")[1][0]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[color:var(--ink)]">
                      {m.name}
                      {m.best && <span className="rounded bg-[color:var(--night)] px-1.5 py-px text-xs font-semibold text-[color:var(--card)]">Free soonest</span>}
                      {m.mostRoom && <span className="rounded bg-[color:color-mix(in_srgb,var(--amber)_7.0%,transparent)] px-1.5 py-px text-xs font-semibold text-[color:var(--night)]">Most room</span>}
                    </span>
                    <span className="block text-xs text-[color:var(--c-40404b)]">{m.focus}</span>
                    <span className={cx("mt-0.5 block text-sm", m.room > 0 && m.inTime ? "text-[color:var(--night)]" : "text-[color:var(--c-7a380c)]")}>{m.reason}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs tabular-nums text-[color:var(--c-40404b)]">{m.load} of {m.cap}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Label htmlFor="reason">Reason</Label>
          <select id="reason" value={reason} onChange={(e) => setReason(e.target.value)} className={inputCls} disabled={offline}>
            {["Needs action sooner than I can", "Specialty fit", "Caseload balance", "Client request", "Relocation"].map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <Label htmlFor="handoff">Handoff note</Label>
          <textarea id="handoff" rows={4} value={note} onChange={(e) => setNote(e.target.value)} disabled={offline} placeholder="Context the next case manager needs on day one…" className={cx(inputCls, "resize-none")} />
        </div>
        <label className="flex items-start gap-3 rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)] p-3">
          <input type="checkbox" checked={warm} onChange={(e) => setWarm(e.target.checked)} disabled={offline} className="mt-0.5 h-4 w-4 accent-[color:var(--amber)]" />
          <span>
            <span className="block text-sm font-semibold text-[color:var(--ink)]">Warm handoff</span>
            <span className="block text-sm text-[color:var(--c-40404b)]">Sets up a three-way intro with {client.first} and the new case manager.</span>
          </span>
        </label>
        <p className="text-sm text-[color:var(--c-40404b)]">{client.first} stays on your caseload until the receiving case manager accepts.</p>
        {myNotes > 0 && <p className="flex items-start gap-2 text-sm text-[color:var(--c-40404b)]"><Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Your {notesCount(myNotes)} stay with you. The new case manager won’t see them.</p>}
      </div>
    </Drawer>
  );
}

/* ------------------------------------------------------------------ */
/*  Support circle (consent gated)                                     */
/* ------------------------------------------------------------------ */

function SupportCircleCard({ client, state, offline, onVerify, onShare, cardRef, highlight }) {
  const [confirming, setConfirming] = useState(false);
  const [checked, setChecked] = useState(false);
  const verified = state.releaseVerified;
  useEffect(() => { setConfirming(false); setChecked(false); }, [client.code]);

  const toggle = (next) => {
    if (next) { setConfirming(true); setChecked(false); }
    else onVerify(false);
  };

  return (
    <section ref={cardRef} className={cx("rounded-lg border bg-[color:var(--card)] p-5 transition-shadow", highlight ? "border-[color:var(--night)] shadow-[0_0_0_3px_rgba(var(--ch-night-c),0.12)]" : "border-[color:rgba(var(--ch-ink-c),0.12)]")}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="lr-h3 text-[color:var(--ink)]">Support circle</h3>
          <p className="mt-0.5 text-sm text-[color:var(--c-40404b)]">People {client.first} has authorized us to update. Managed through Family Support Network.</p>
        </div>
        <Users className="h-4 w-4 shrink-0 text-[color:var(--c-4a4a55)]" />
      </div>

      {client.support.length > 0 && (
        <div className={cx("mt-4 flex items-center justify-between gap-3 rounded-md px-3 py-2.5", verified ? "bg-[color:var(--c-e9ebf6)]" : "bg-[color:var(--c-fcf0d2)]")}>
          <span className="flex items-center gap-2 text-sm font-semibold text-[color:var(--ink)]">
            {verified ? <ShieldCheck className="h-4 w-4 text-[color:var(--night)]" /> : <ShieldAlert className="h-4 w-4 text-[color:var(--c-634700)]" />}
            {verified ? "Legal release verified" : "Legal release not verified"}
          </span>
          <Switch checked={verified} onChange={toggle} label="Legal release verified" disabled={offline} />
        </div>
      )}
      {offline && client.support.length > 0 && <p className="mt-2 text-sm text-[color:var(--c-40404b)]">Consent changes need a live connection.</p>}

      {confirming && !verified && (
        <div className="mt-3 rounded-md border border-[color:rgba(var(--ch-ink-c),0.12)] p-3 lr-rise">
          <label className="flex items-start gap-2 text-sm text-[color:var(--ink)]">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[color:var(--amber)]" />
            I reviewed the signed release and waiver on file (Form R-7, signed by {client.first}) and it covers the scopes listed below.
          </label>
          <div className="mt-3 flex justify-end gap-2">
            <Btn variant="ghost" className="px-2.5 py-1.5" onClick={() => setConfirming(false)}>Cancel</Btn>
            <Btn className="px-2.5 py-1.5" disabled={!checked} onClick={() => { onVerify(true); setConfirming(false); }}>Confirm verification</Btn>
          </div>
        </div>
      )}

      {!verified && !confirming && client.support.length > 0 && (
        <p className="mt-3 text-sm text-[color:var(--c-634700)]">
          Updates to this circle are blocked. Verify the signed release before sharing anything about {client.first}.
        </p>
      )}

      {client.support.length === 0 ? (
        <div className="mt-4 rounded-md border border-dashed border-[color:rgba(var(--ch-ink-c),0.22)] px-3 py-3 text-sm text-[color:var(--c-40404b)]">
          <p className="text-sm font-semibold text-[color:var(--ink)]">No one authorized yet</p>
          <p className="mt-0.5">{client.first} can add people from the client app. Each person needs a signed release (Form R-7) before we share anything.</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[color:rgba(var(--ch-ink-c),0.08)]">
          {client.support.map((s) => (
            <li key={s.name} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[color:var(--ink)]">{s.name}</p>
                  <p className="text-xs text-[color:var(--c-40404b)]">{s.rel}</p>
                  <p className="mt-1 whitespace-nowrap tabular-nums text-sm text-[color:var(--c-40404b)]">{verified ? s.phone : `(•••) •••-${s.phone.slice(-4)}`}</p>
                </div>
                <button
                  onClick={() => verified && onShare(s.name)}
                  disabled={!verified}
                  title={verified ? "Share an update" : "Blocked until the release is verified"}
                  className={cx(
                    "inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition",
                    verified ? "border-[color:rgba(var(--ch-ink-c),0.22)] text-[color:var(--ink)] hover:bg-[color:var(--c-efeef4)]" : "cursor-not-allowed border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--page)] text-[color:var(--c-4a4a55)]"
                  )}
                >
                  {verified ? <Send className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                  Share update
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {s.scope.map((sc) => (
                  <span key={sc} className="rounded bg-[color:var(--c-efeef5)] px-1.5 py-0.5 text-xs font-semibold text-[color:var(--c-40404b)]">{sc}</span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Activity timeline                                                  */
/* ------------------------------------------------------------------ */

const ENTRY_ICON = {
  contact: PhoneCall,
  message: MessageSquare,
  system: FileText,
  transfer: ArrowLeftRight,
  consent: ShieldCheck,
  legal: Scale,
};

function Timeline({ entries }) {
  return (
    <ol className="relative">
      {entries.map((e, i) => {
        const Icon = ENTRY_ICON[e.type] || FileText;
        const last = i === entries.length - 1;
        return (
          <li key={e.id} className={cx("relative flex gap-4 pb-6", e.fresh && "lr-rise")}>
            {!last && <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-[color:rgba(var(--ch-ink-c),0.14)]" aria-hidden="true" />}
            <span className={cx("relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-[color:var(--card)]", e.fresh ? "bg-[color:var(--night)] text-[color:var(--card)]" : "bg-[color:var(--c-efeef5)] text-[color:var(--c-40404b)]")}>
              <Icon className="h-4 w-4" />
            </span>
            <div className={cx("min-w-0 flex-1 rounded-md", e.fresh && "-mx-2 -my-1 bg-[color:var(--c-efeef5)] px-2 py-1")}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="lr-h3 text-[color:var(--ink)]">{e.title}</p>
                {e.fresh && <span className="rounded bg-[color:var(--night)] px-1.5 py-px lr-b3 text-[color:var(--card)]">New</span>}
                {e.status === "pending" && (
                  <span className="inline-flex items-center gap-1 rounded border border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--card)] px-1.5 py-px lr-b3 text-[color:var(--c-40404b)]">
                    <CloudOff className="h-4 w-4" /> Queued
                  </span>
                )}
              </div>
              {e.body && <p className="lr-b1 mt-0.5 whitespace-pre-line text-[color:var(--ink)]">{e.body}</p>}
              <p className="lr-b3 mt-1.5 text-[color:var(--c-40404b)]">{fmtStamp(e.ts)}&nbsp;- {e.author}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/*  Sort, Demo and account menus                                       */
/* ------------------------------------------------------------------ */

const MODES = [
  { id: "normal", label: "Normal day", desc: (n) => `${n.normal} urgent`, Icon: CalendarDays },
  { id: "rush", label: "Busy day", desc: (n) => `${n.rush} urgent`, Icon: Zap },
  { id: "offline", label: "Offline", desc: () => "Notes save on the device", Icon: WifiOff },
  { id: "empty", label: "New hire", desc: () => "No one assigned yet", Icon: Inbox },
];

function MenuItem({ Icon, title, desc, checked, onPick }) {
  return (
    <button type="button" role={checked === undefined ? "menuitem" : "menuitemradio"} aria-checked={checked} tabIndex={-1} className="lt-item" onClick={onPick}>
      {Icon && <Icon aria-hidden="true" />}
      <span className="min-w-0 flex-1"><b>{title}</b>{desc && <small>{desc}</small>}</span>
      {checked && <Check aria-hidden="true" />}
    </button>
  );
}

function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const phone = useMedia("(max-width: 767.98px)");
  const ref = useRef(null);
  const cur = SORTS.find((x) => x.id === value);
  return (
    <div className="lt-anchor">
      <button type="button" ref={ref} className="lt-tool lt-ring" aria-haspopup="menu" aria-expanded={open} aria-label={`Sort: ${cur.label}`} onClick={() => setOpen((o) => !o)}>
        <ArrowUpDown aria-hidden="true" /> {cur.label}
      </button>
      <Popup open={open} onClose={() => setOpen(false)} anchorRef={ref} label="Sort" at={phone ? "below-left" : "below-right"} className="lt-menu" sheet={false} menu>
        <div role="menu" aria-label="Sort" className="lt-menu-list">
          {SORTS.map((o) => <MenuItem key={o.id} title={o.label} desc={o.desc} checked={value === o.id} onPick={() => { onChange(o.id); setOpen(false); }} />)}
        </div>
      </Popup>
    </div>
  );
}

/* One Demo menu, three triggers: the pill on phones, the flask in the tablet rail, the box in the desktop sidebar. */
/* Light or dark. Follows the device until someone picks, then remembers the pick on this device. */
const THEME_KEY = "porchlight-theme";
const THEME_BAR = { light: "#F1C15F", dark: "#E6B24F" };
function currentTheme() {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function ThemeToggle({ place }) {
  const [theme, setTheme] = useState(() => (typeof window === "undefined" ? "light" : currentTheme()));
  useEffect(() => {
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setTheme(currentTheme());
    m.addEventListener?.("change", sync);
    window.addEventListener("storage", sync);
    return () => { m.removeEventListener?.("change", sync); window.removeEventListener("storage", sync); };
  }, []);
  const next = theme === "dark" ? "light" : "dark";
  const flip = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* private mode: the pick lasts until reload */ }
    document.querySelectorAll('meta[name="theme-color"]').forEach((el) => el.setAttribute("content", THEME_BAR[next]));
    setTheme(next);
  };
  const label = next === "dark" ? "Dark mode" : "Light mode";
  const Icon = next === "dark" ? Moon : Sun;
  const side = place === "side";
  return (
    <button type="button" className={cx("lt-theme lt-ring", side && "lt-tip")} data-tip={side ? label : undefined} aria-label={`Switch to ${label.toLowerCase()}`} onClick={flip}>
      <Icon aria-hidden="true" />
      {side && <span className="lt-theme-label">{label}</span>}
    </button>
  );
}

function DemoMenu({ mode, counts, onMode, onDesign, place }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const cur = MODES.find((m) => m.id === mode);
  const pill = place === "top";
  const pick = (fn) => { setOpen(false); fn(); };
  return (
    <div className="lt-anchor">
      <button
        type="button"
        ref={ref}
        className={cx("lt-ring", pill ? "lt-hit" : "lt-side-demo lt-tip")}
        data-tip={pill ? undefined : `Demo: ${cur.label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Demo: ${cur.label}`}
        onClick={() => setOpen((o) => !o)}
      >
        {pill ? (
          <span className="lt-demo-pill"><FlaskConical aria-hidden="true" /> Demo</span>
        ) : (
          <>
            <FlaskConical aria-hidden="true" />
            <span className="lt-side-extra"><b>{cur.label}</b><small>Demo, made-up people</small></span>
          </>
        )}
      </button>
      <Popup open={open} onClose={() => setOpen(false)} anchorRef={ref} label="Demo" at="beside" className="lt-menu" menu>
        <div role="menu" aria-label="Demo" className="lt-menu-list">
          {MODES.map((m) => <MenuItem key={m.id} Icon={m.Icon} title={m.label} desc={m.desc(counts)} checked={mode === m.id} onPick={() => pick(() => onMode(m.id))} />)}
          <div className="lt-rule" role="separator" />
          <MenuItem Icon={Palette} title="Design system" onPick={() => pick(onDesign)} />
        </div>
        <p className="lt-foot-note">Every client, case and phone number here is made up.</p>
      </Popup>
    </div>
  );
}

function AccountMenu({ onSettings, onShortcuts, place }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const top = place === "top";
  const pick = (fn) => { setOpen(false); fn(); };
  return (
    <div className="lt-anchor">
      <button
        type="button"
        ref={ref}
        className={cx("lt-ring", top ? "lt-hit" : "lt-side-me lt-tip")}
        data-tip={top ? undefined : ME.name}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${ME.name}, account`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="lt-jm" aria-hidden="true">JM</span>
        {!top && (
          <>
            <span className="lt-side-extra"><b>{ME.name}</b></span>
            <MoreHorizontal className="lt-dots lt-side-extra" aria-hidden="true" />
          </>
        )}
      </button>
      <Popup open={open} onClose={() => setOpen(false)} anchorRef={ref} label={ME.name} at="beside" className="lt-menu" menu>
        <div role="menu" aria-label={ME.name} className="lt-menu-list">
          {!top && <MenuItem Icon={Keyboard} title="Keyboard shortcuts" onPick={() => pick(onShortcuts)} />}
          <MenuItem Icon={Settings} title="Settings" onPick={() => pick(onSettings)} />
        </div>
      </Popup>
    </div>
  );
}

const SHORTCUTS = [
  [["J", "K"], "Move down and up the list"],
  [["Enter"], "Open the selected person"],
  [["C"], "Contact the selected person"],
  [["/"], "Search the caseload"],
  [["⌘K", "Ctrl K"], "Open Filter"],
  [["Esc"], "Close or go back"],
  [["?"], "Show or hide this list"],
];

function ShortcutHelp({ open, on, onClose }) {
  const shown = useMounted(open);
  const ref = useRef(null);
  const back = useRef(null);
  useEffect(() => {
    if (open) {
      back.current = document.activeElement;
      const f = requestAnimationFrame(() => { back.current = document.activeElement || back.current; ref.current?.focus(); });
      return () => cancelAnimationFrame(f);
    }
    if (back.current) { back.current.focus?.({ preventScroll: true }); back.current = null; }
  }, [open]);
  if (!shown) return null;
  const closing = open ? undefined : "";
  return (
    <>
      <div className="lt-scrim" data-as="sheet" data-closing={closing} onMouseDown={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Keyboard shortcuts" tabIndex={-1} className="lt-modal lt-panel" data-closing={closing} onKeyDown={(e) => trapTab(e, ref.current)}>
        <div className="lt-sheet-head">
          <h2 className="lt-sheet-title">Keyboard shortcuts</h2>
          <button type="button" className="lt-x lt-ring" onClick={onClose} aria-label="Close"><X aria-hidden="true" /></button>
        </div>
        <ul className="space-y-2.5 px-5 pb-4 pt-1">
          {SHORTCUTS.map(([keys, label]) => (
            <li key={label} className="flex items-center justify-between gap-3 text-sm text-[color:var(--ink)]">
              <span>{label}</span>
              <span className="flex shrink-0 gap-1">{keys.map((k) => <Kbd key={k}>{k}</Kbd>)}</span>
            </li>
          ))}
        </ul>
        <p className="lt-foot-note">{on ? "Turn these off in Settings." : "These are off. Turn them on in Settings."}</p>
      </div>
    </>
  );
}

function SettingsRow({ title, desc, children }) {
  return (
    <div className="flex flex-col gap-3 border-b border-[color:rgba(var(--ch-ink-c),0.08)] py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-md">
        <p className="text-sm font-semibold text-[color:var(--ink)]">{title}</p>
        <p className="mt-0.5 text-sm text-[color:var(--c-40404b)]">{desc}</p>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SettingsView({ sortMode, onSort, shortcutsOn, onShortcuts, reduceMotion, onReduceMotion }) {
  return (
    <div className="lr-fade max-w-2xl">
      <h1 className="lr-h1 text-[color:var(--night)]">Settings</h1>
      <p className="lr-b2 mt-1 text-[color:var(--c-40404b)]">Saved on this device.</p>
      <section className="mt-5 rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] px-5" aria-label="Caseload settings">
        <SettingsRow title="Default sort" desc="How your caseload is ordered when you open it.">
          <select
            value={sortMode}
            onChange={(e) => onSort(e.target.value)}
            aria-label="Default sort"
            className="rounded-md border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] px-2.5 py-1.5 text-base font-semibold text-[color:var(--ink)] focus:border-[color:var(--night)] focus:outline-none focus:ring-2 focus:ring-[color:color-mix(in_srgb,var(--night)_15.0%,transparent)]"
          >
            {SORTS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </SettingsRow>
        <SettingsRow title="Keyboard shortcuts" desc="J and K to move, C to contact, / to search, ? for the full list.">
          <Switch checked={shortcutsOn} onChange={onShortcuts} label="Keyboard shortcuts" />
        </SettingsRow>
        <SettingsRow title="Reduce motion" desc="Turns off slides and fades.">
          <Switch checked={reduceMotion} onChange={onReduceMotion} label="Reduce motion" />
        </SettingsRow>
      </section>
      <section className="mt-4 rounded-lg border border-dashed border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--c-efeef5)] px-5 py-4" aria-label="Planned settings">
        <p className="text-sm font-semibold text-[color:var(--ink)]">Coming with the full product</p>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-[color:var(--c-40404b)]">
          <li>Notification times and quiet hours</li>
          <li>Your areas and caseload cap</li>
          <li>Message signature and default templates</li>
          <li>Out-of-office coverage</li>
        </ul>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Porchlight design system (live reference page, light values)       */
/* Porchlight wordmark, small size: Fraunces Bold outlines with a tiny porch light (shade and lit bulb) for the dot on the i.
   The firefly version is for sizes over about 200px wide; the full version (firefly, lantern, window) is for large showpieces. */
const PORCHLIGHT_MARK = "<g transform=\"scale(1,-1)\" fill=\"currentColor\"><path transform=\"translate(0,0)\" d=\"M1351.2481396496296 879.1071557626128Q1351.2481396496296 744.720523275435 1285.1616007499397 645.507212728262Q1219.0750618502498 546.2939021810889 1096.8154166676104 491.9739200845361Q974.555771484971 437.6539379879832 806.436416015029 437.6539379879832Q695.8368595391512 437.6539379879832 605.8569637052715 462.24050740525126Q515.8770678713918 486.8270768225193 444.9971964508295 530.547050781548L459.49043945223093 639.2656778991222Q500.65052408725023 613.1189241558313 538.7907954901457 595.5789335146546Q576.9310668930411 578.0389428734779 616.7379174791276 569.7189750187099Q656.5447680652142 561.3990071639419 702.7446256503463 561.3990071639419Q782.6918188482523 561.3990071639419 846.752137452364 598.1525524929166Q910.8124560564756 634.9060978218913 948.1526013202965 708.2064070664346Q985.4927465841174 781.5067163109779 985.4927465841174 889.7070092782378Q985.4927465841174 1008.4674112945795 942.2591670751572 1095.1810636371374Q899.0255875661969 1181.8947159796953 822.1250626631081 1229.6282385215163Q745.2245377600193 1277.3617610633373 643.0237361639738 1277.3617610633373H592.1687158197165V203.4111702516675Q592.1687158197165 175.3712996467948 604.5287068672478 160.49136108905077Q616.8886979147792 145.61142253130674 642.9686222299933 137.70482422411442L712.7692773416638 121.06492106616497Q736.4890071600676 113.82504232227802 747.6689009591937 99.41858439520001Q758.8487947583199 85.012126468122 758.8487947583199 59.39912923425436Q758.8487947583199 31.90619547665119 741.8623718246818 15.953097738325596Q724.8759488910437 0 688.9431241825223 0H147.34578531980515Q112.5196321606636 0 95.24653604999185 15.953097738325596Q77.97343993932009 31.90619547665119 77.97343993932009 59.772463381290436Q77.97343993932009 104.39851074665785 122.62633626163006 124.26487223803997L171.04032226651907 138.17149902880192Q195.60031331330538 147.51808187365532 207.65362060442567 162.05136230960488Q219.70692789554596 176.58464274555445 219.70692789554596 202.66450195759535V1196.3088362589478Q219.70692789554596 1223.2287044227123 207.70029093325138 1238.2353251092136Q195.6936539709568 1253.2419457957149 171.600337728858 1262.388516433537L121.78632730990648 1277.2018025666475Q77.97343993932009 1295.8015014603734 77.97343993932009 1340.694211423397Q77.97343993932009 1369.29381673038 95.24653604999185 1384.64690836519Q112.5196321606636 1400 146.87911051511765 1400H654.01018961519Q876.0227229818702 1400 1031.5956095382571 1332.8533988445997Q1187.168496094644 1265.7067976891994 1269.2083178721368 1148.0269018560648Q1351.2481396496296 1030.3470060229301 1351.2481396496296 879.1071557626128Z\"/><path transform=\"translate(2483,0)\" d=\"M443.8231380209327 519.2926936820149Q443.8231380209327 664.4923600256443 482.16979817673564 759.3922440595925Q520.5164583325386 854.2921280935407 585.2030501291156 900.9187797047198Q649.8896419256926 947.5454313158989 726.6360945627093 947.5454313158989Q816.4890356436372 947.5454313158989 866.0888281241059 891.2590938322246Q915.6886206045747 834.9727563485503 915.6886206045747 724.5869498699903Q915.6886206045747 620.1482226550579 873.0091072581708 570.7354492172599Q830.329593911767 521.3226757794619 762.1703963205218 521.3226757794619Q693.9178906232119 521.3226757794619 659.744936928153 555.9023356102407Q625.5719832330942 590.4819954410195 624.8253149390221 652.0014404281974L624.451980791986 689.4145515933633Q623.6519929990172 717.2280208319426 612.2385624162853 731.434743244201Q600.8251318335533 745.6414656564593 576.6648966446519 745.6414656564593Q550.3444547504187 745.6414656564593 527.390665281564 722.4878186024725Q504.43687581270933 699.3341715484858 490.89656371995807 651.7669413238764Q477.3562516272068 604.199711099267 477.3562516272068 530.2389388009906ZM461.26325276494026 876.9328369125724 477.3562516272068 646.3719099909067V187.27799154073Q477.3562516272068 155.49161133170128 487.9629089348018 138.84504069387913Q498.56956624239683 122.19847005605698 524.3694278970361 117.54517497122288L601.9429899081588 104.29187174886465Q627.0360538735986 100.93192952871323 638.1759427897632 87.11878174170852Q649.3158317059278 73.30563395470381 649.3158317059278 51.73259684443474Q649.3158317059278 27.799617514014244 634.0893754065037 13.899808757007122Q618.8629191070795 0 589.9699609354138 0H112.25272542238235Q84.67978189885616 0 69.11998209357262 13.713141683489084Q53.56018228828907 27.42628336697817 53.56018228828907 51.19927164912224Q53.56018228828907 69.46571858972311 62.693452551960945 82.21221598610282Q71.82672281563282 94.95871338248253 89.93323974311352 103.9052392616868L118.64046467840672 113.4385644569993Q133.72056803107262 120.79850667715073 140.60061441734433 135.42508097738028Q147.48066080361605 150.05165527760983 147.48066080361605 183.99796549975872V680.4549837186933Q147.48066080361605 709.5080265253782 140.23403930291533 721.6879366002977Q132.98741780221462 733.8678466752172 116.64077392220497 738.7210929319263L80.23982991278172 743.1609838828444Q63.81329833716154 750.4141935184598 55.09338337928057 761.0340555794537Q46.37346842139959 771.6539176404476 46.37346842139959 788.4403588846326Q46.37346842139959 807.6800830066204 58.45332559943199 821.3599157705903Q70.53318277746439 835.0397485345602 97.57283365726471 844.8796028643847L319.451761059463 917.6390201821923Q355.5578710883856 932.1987874358892 377.35761270672083 938.1053694672883Q399.1573543250561 944.0119514986873 413.3971720337868 944.0119514986873Q434.29028482735157 944.0119514986873 445.77015014365315 929.3921362310648Q457.25001545995474 914.7723209634423 461.26325276494026 876.9328369125724Z\"/><path transform=\"translate(3396,0)\" d=\"M942.0499300137162 670.7066145837307Q942.0499300137162 603.2672078460455 897.590488281101 559.854312337935Q853.1310465484858 516.4414168298244 778.2653279602528 516.4414168298244Q703.7462207004428 516.4414168298244 665.4133044406772 557.8809883631766Q627.0803881809115 599.3205598965287 627.0803881809115 667.7332763671875V710.7732486948371Q627.0803881809115 766.2001179978251 596.9800158664584 797.5669698044658Q566.8796435520053 828.9338216111064 514.4922460913658 828.9338216111064Q467.1714664697647 828.9338216111064 429.06425984576344 797.9534639455378Q390.9570532217622 766.9731062799692 368.91010823473334 707.7925675436854Q346.8631632477045 648.6120288074017 346.8631632477045 563.5581559240818Q346.8631632477045 447.5578792318702 385.30322306230664 368.5709781907499Q423.7432828769088 289.5840771496296 490.07005248963833 249.2439298518002Q556.3968221023679 208.9037825539708 640.8102994784713 208.9037825539708Q719.5175366178155 208.9037825539708 774.3844840452075 235.61101359128952Q829.2514314725995 262.3182446286082 865.117752276361 315.95885172486305Q884.2240820303559 333.25198893249035 894.6039412431419 339.7852673344314Q904.9838004559278 346.31854573637247 915.3703719079494 345.5185579434037Q930.4235367849469 345.5185579434037 938.1501009128988 333.45204793289304Q945.8766650408506 321.38553792238235 945.2099780291319 298.399178057909Q939.7831412777305 209.1460253894329 885.629998780787 136.09958292543888Q831.4768562838435 63.053140461444855 738.5639912933111 19.913296304643154Q645.6511263027787 -23.226547852158546 523.411796875298 -23.226547852158546Q386.3455737307668 -23.226547852158546 279.1726668290794 33.66005411744118Q171.999759927392 90.5466560870409 109.92670654132962 194.8665629066527Q47.85365315526724 299.1864697262645 47.85365315526724 442.45304280519485Q47.85365315526724 586.6527172848582 110.12010212987661 700.9858451336622Q172.386551104486 815.3189729824662 285.1461352519691 881.4255367033184Q397.9057193994522 947.5321004241705 549.7451139315963 947.5321004241705Q672.9178865551949 947.5321004241705 760.4441333003342 910.1989095062017Q847.9703800454736 872.865718588233 895.0101550295949 809.9926448576152Q942.0499300137162 747.1195711269975 942.0499300137162 670.7066145837307Z\"/><path transform=\"translate(4368,0)\" d=\"M478.2761482745409 1435.9333943650126V185.41132080554962Q478.2761482745409 148.7716943398118 485.0895442701876 132.9517875202Q491.90294026583433 117.13188070058823 507.783031411469 109.43862549215555L536.9169099926949 99.21198405325413Q564.9034285470843 82.0655680373311 564.9034285470843 52.05257894098759Q564.9034285470843 0 510.7708398401737 0H111.03935384005308Q83.37306965887547 0 67.90661051124334 13.713141683489084Q52.44015136361122 27.42628336697817 52.44015136361122 51.19927164912224Q52.44015136361122 69.37237793207169 61.43342488259077 82.02554891258478Q70.42669840157032 94.67871989309788 88.53321532905102 103.99857991933823L117.52043375372887 113.4385644569993Q132.60053710639477 120.33183187246323 139.71392089501023 135.37841064855456Q146.8273046836257 150.4249894246459 146.8273046836257 185.11796794086695V1232.348926588893Q146.8273046836257 1261.4953100532293 139.34734578058124 1273.255215652287Q131.86738687753677 1285.0151212513447 115.52074299752712 1289.6683553010225L79.86646728217602 1294.308258458972Q63.06660155951977 1301.5614680945873 54.346686601638794 1312.1813301555812Q45.62677164375782 1322.8011922165751 45.62677164375782 1339.9609676077962Q45.62677164375782 1359.200691729784 57.25996459648013 1372.1938574202359Q68.89315754920244 1385.1870231106877 96.91947753727436 1396.0268774405122L317.54500813037157 1472.1996215805411Q353.90454751998186 1486.1194246411324 376.3242590278387 1491.9793363437057Q398.74397053569555 1497.839248046279 419.65028808265924 1497.839248046279Q448.79657796025276 1497.839248046279 463.53636311739683 1480.5528230778873Q478.2761482745409 1463.2663981094956 478.2761482745409 1435.9333943650126ZM447.7563940435648 644.0539013668895 399.11698323488235 699.1865551769733 439.37038411200047 736.8132576495409Q558.929691568017 850.2792529314756 647.7493094876409 898.9123421236873Q736.5689274072647 947.5454313158989 814.4487459287047 947.5454313158989Q929.0750699862838 947.5454313158989 990.7548518888652 875.0323872864246Q1052.4346337914467 802.5193432569504 1066.03469889611 672.5062076747417L1119.9151562526822 186.38472005724907Q1123.3418098986149 151.38502930104733 1129.0352197289467 135.76508992910385Q1134.7286295592785 120.14515055716038 1149.8220922872424 113.25188314169645L1177.6225683614612 103.81189860403538Q1195.542403973639 93.69205078482628 1204.675674237311 81.53221435844898Q1213.8089445009828 69.37237793207169 1213.8089445009828 51.19927164912224Q1213.8089445009828 27.42628336697817 1198.7491446956992 13.713141683489084Q1183.6893448904157 0 1155.1164013668895 0H751.2916357442737Q695.5990315750241 0 695.5990315750241 52.05257894098759Q695.5990315750241 82.34556152671576 724.9455533847213 99.21198405325413L754.5861279293895 109.43862549215555Q770.8529125973582 117.13188070058823 779.3262996412814 132.96514689549804Q787.7996866852045 148.79841309040785 783.5730452463031 184.5180493220687L738.8124682605267 600.9470385685563Q730.905658364296 672.2143684849143 704.7187491841614 706.7746708132327Q678.5318400040269 741.334973141551 624.5447762012482 741.334973141551Q591.8111336231232 741.334973141551 556.5240922011435 725.5280737280846Q521.2370507791638 709.7211743146181 483.67644938081503 676.4139697253704Z\"/><path transform=\"translate(7961,0)\" d=\"M478.2761482745409 1435.9333943650126V185.41132080554962Q478.2761482745409 148.7716943398118 485.0895442701876 132.9517875202Q491.90294026583433 117.13188070058823 507.783031411469 109.43862549215555L536.9169099926949 99.21198405325413Q564.9034285470843 82.0655680373311 564.9034285470843 52.05257894098759Q564.9034285470843 0 510.7708398401737 0H111.03935384005308Q83.37306965887547 0 67.90661051124334 13.713141683489084Q52.44015136361122 27.42628336697817 52.44015136361122 51.19927164912224Q52.44015136361122 69.37237793207169 61.43342488259077 82.02554891258478Q70.42669840157032 94.67871989309788 88.53321532905102 103.99857991933823L117.52043375372887 113.4385644569993Q132.60053710639477 120.33183187246323 139.71392089501023 135.37841064855456Q146.8273046836257 150.4249894246459 146.8273046836257 185.11796794086695V1232.348926588893Q146.8273046836257 1261.4953100532293 139.34734578058124 1273.255215652287Q131.86738687753677 1285.0151212513447 115.52074299752712 1289.6683553010225L79.86646728217602 1294.308258458972Q63.06660155951977 1301.5614680945873 54.346686601638794 1312.1813301555812Q45.62677164375782 1322.8011922165751 45.62677164375782 1339.9609676077962Q45.62677164375782 1359.200691729784 57.25996459648013 1372.1938574202359Q68.89315754920244 1385.1870231106877 96.91947753727436 1396.0268774405122L317.54500813037157 1472.1996215805411Q353.90454751998186 1486.1194246411324 376.3242590278387 1491.9793363437057Q398.74397053569555 1497.839248046279 419.65028808265924 1497.839248046279Q448.79657796025276 1497.839248046279 463.53636311739683 1480.5528230778873Q478.2761482745409 1463.2663981094956 478.2761482745409 1435.9333943650126ZM447.7563940435648 644.0539013668895 399.11698323488235 699.1865551769733 439.37038411200047 736.8132576495409Q558.929691568017 850.2792529314756 647.7493094876409 898.9123421236873Q736.5689274072647 947.5454313158989 814.4487459287047 947.5454313158989Q929.0750699862838 947.5454313158989 990.7548518888652 875.0323872864246Q1052.4346337914467 802.5193432569504 1066.03469889611 672.5062076747417L1119.9151562526822 186.38472005724907Q1123.3418098986149 151.38502930104733 1129.0352197289467 135.76508992910385Q1134.7286295592785 120.14515055716038 1149.8220922872424 113.25188314169645L1177.6225683614612 103.81189860403538Q1195.542403973639 93.69205078482628 1204.675674237311 81.53221435844898Q1213.8089445009828 69.37237793207169 1213.8089445009828 51.19927164912224Q1213.8089445009828 27.42628336697817 1198.7491446956992 13.713141683489084Q1183.6893448904157 0 1155.1164013668895 0H751.2916357442737Q695.5990315750241 0 695.5990315750241 52.05257894098759Q695.5990315750241 82.34556152671576 724.9455533847213 99.21198405325413L754.5861279293895 109.43862549215555Q770.8529125973582 117.13188070058823 779.3262996412814 132.96514689549804Q787.7996866852045 148.79841309040785 783.5730452463031 184.5180493220687L738.8124682605267 600.9470385685563Q730.905658364296 672.2143684849143 704.7187491841614 706.7746708132327Q678.5318400040269 741.334973141551 624.5447762012482 741.334973141551Q591.8111336231232 741.334973141551 556.5240922011435 725.5280737280846Q521.2370507791638 709.7211743146181 483.67644938081503 676.4139697253704Z\"/><path transform=\"translate(5568,0)\" d=\"M480.6095222979784 1435.9333943650126V185.41132080554962Q480.6095222979784 150.4249894246459 488.22290608659387 135.42508097738028Q495.83628987520933 120.42517253011465 510.91639322787523 113.4385644569993L539.676937662065 103.9052392616868Q556.7967854812741 94.58537923544645 565.6967183426023 82.0788846872747Q574.5966512039304 69.57239013910294 574.5966512039304 51.19927164912224Q574.5966512039304 27.42628336697817 559.6301920562983 13.713141683489084Q544.6637329086661 0 515.9974487274885 0H113.37272786349058Q85.70644368231297 0 70.23998453468084 13.713141683489084Q54.77352538704872 27.42628336697817 54.77352538704872 51.19927164912224Q54.77352538704872 69.37237793207169 63.76679890602827 82.02554891258478Q72.76007242500782 94.67871989309788 90.86658935248852 103.99857991933823L119.85380777716637 113.4385644569993Q134.93391112983227 120.33183187246323 142.04729491844773 135.37841064855456Q149.1606787070632 150.4249894246459 149.1606787070632 185.11796794086695V1232.348926588893Q149.1606787070632 1261.4953100532293 141.68071980401874 1273.255215652287Q134.20076090097427 1285.0151212513447 117.85411702096462 1289.6683553010225L82.19984130561352 1294.308258458972Q65.39997558295727 1301.5614680945873 56.680060625076294 1312.1813301555812Q47.96014566719532 1322.8011922165751 47.96014566719532 1339.9609676077962Q47.96014566719532 1359.200691729784 59.59333861991763 1372.1938574202359Q71.22653157263994 1385.1870231106877 99.25285156071186 1396.0268774405122L319.87838215380907 1472.1996215805411Q357.66457518935204 1486.6527498364449 379.5842866972089 1492.245998941362Q401.5039982050657 1497.839248046279 421.1303548142314 1497.839248046279Q450.12995198369026 1497.839248046279 465.36973714083433 1480.5528230778873Q480.6095222979784 1463.2663981094956 480.6095222979784 1435.9333943650126Z\"/><path transform=\"translate(6872,0)\" d=\"M696.5972981825471 106.42470458894968Q582.3172477260232 122.74495524168015 526.117190759629 134.47182454541326Q469.9171337932348 146.19869384914637 452.0837597697973 159.02554077282548Q434.2503857463598 171.8523876965046 434.2503857463598 188.1725528985262Q434.2503857463598 201.98608724027872 444.9438708536327 213.5329427085817Q455.63735596090555 225.07979817688465 475.85100423544645 233.86660970002413L463.8108488023281 249.23987467586994Q347.5321167036891 244.07966797053814 280.1728051789105 216.70643961802125Q212.8134936541319 189.33321126550436 184.37377156689763 148.2735009789467Q155.93404947966337 107.21379069238901 155.93404947966337 59.200830079615116Q155.93404947966337 7.93440755456686 185.56732177734375 -30.06547037512064Q215.20059407502413 -68.06534830480814 292.08042683824897 -94.88535888493061Q368.9602596014738 -121.70536946505308 510.77330159395933 -141.19888102263212Q628.6530590802431 -156.65234293788671 692.979552000761 -173.83922566846013Q757.306044921279 -191.02610839903355 783.0192923992872 -213.2930192053318Q808.7325398772955 -235.55993001163006 808.7325398772955 -267.7334960922599Q808.7325398772955 -301.7072371393442 785.5189363621175 -326.400891110301Q762.3053328469396 -351.0945450812578 710.3516817241907 -363.48140746727586Q658.3980306014419 -375.8682698532939 569.2512198910117 -375.8682698532939Q411.9174837246537 -375.8682698532939 349.31049072369933 -329.2479439266026Q286.70349772274494 -282.6276179999113 286.70349772274494 -206.65393391996622Q286.70349772274494 -174.22651530057192 307.3443713374436 -146.91264729946852Q327.98524495214224 -119.59877929836512 368.2138476520777 -107.14522786438465L351.3202872723341 -83.87850016355515Q178.58698648959398 -98.53212890774012 106.83356323093176 -150.89910278469324Q35.080139972269535 -203.26607666164637 35.080139972269535 -284.6794645190239Q35.080139972269535 -346.5995157882571 82.97340942174196 -392.71965454146266Q130.8666788712144 -438.8397932946682 236.82641560584307 -464.60657796263695Q342.78615234047174 -490.3733626306057 516.9322346970439 -490.3733626306057Q800.3837638348341 -490.3733626306057 946.436234947294 -400.4070723466575Q1092.488706059754 -310.44078206270933 1092.488706059754 -165.38806477934122Q1092.488706059754 -86.2284399420023 1054.648929040879 -32.16860555112362Q1016.8091520220041 21.89122883975506 930.0429166704416 55.10457193851471Q843.2766813188791 88.31791503727436 696.5972981825471 106.42470458894968ZM691.9584895819426 858.9057316109538 764.8375024423003 850.0789640322328Q791.4775887057185 911.758648276329 813.6842643246055 937.8452156595886Q835.8909399434924 963.9317830428481 866.2241308614612 963.9317830428481Q891.9705834984779 963.9317830428481 908.8904964216053 948.718517255038Q925.8104093447328 933.5052514672279 941.0370060242712 914.2986816428602Q956.2636027038097 895.0921118184924 977.1234533712268 879.8788460306823Q997.9833040386438 864.6655802428722 1032.7963134795427 864.6655802428722Q1085.9557836949825 864.6655802428722 1116.3621358275414 902.1985066756606Q1146.7684879601002 939.731433108449 1146.7684879601002 1002.7174308300018Q1146.7684879601002 1073.0901220738888 1104.9687788933516 1112.2164990268648Q1063.169069826603 1151.3428759798408 994.0228328481317 1151.3428759798408Q908.3168896511197 1151.3428759798408 837.8108406588435 1094.2633829787374Q767.3047916665673 1037.183889977634 720.5450447574258 924.1717228218913ZM1016.1688216179609 592.892437338829Q1016.1688216179609 689.9324259459972 962.4223221875727 769.9523612484336Q908.6758227571845 849.9722965508699 806.2629577666521 897.7855704762042Q703.8500927761197 945.5988444015384 556.9709822610021 945.5988444015384Q404.4119189456105 945.5988444015384 294.0458321124315 897.8589025884867Q183.67974527925253 850.118960775435 123.89334676042199 764.5457670092583Q64.10694824159145 678.9725732430816 64.10694824159145 565.6661336272955Q64.10694824159145 467.74617594480515 120.74008219316602 389.2128955088556Q177.37321614474058 310.679615072906 284.27935668826103 265.19297444820404Q391.1854972317815 219.70633382350206 542.2778898105025 219.70633382350206Q683.343677572906 219.70633382350206 789.8498201519251 267.0529471859336Q896.3559627309442 314.3995605483651 956.2623921744525 398.67276652157307Q1016.1688216179609 482.945972494781 1016.1688216179609 592.892437338829ZM502.331534832716 849.5200349912047Q568.2657633498311 854.2666422501206 613.9396691918373 782.913078609854Q659.6135750338435 711.5595149695873 674.880058594048 575.466080725193Q690.8132291659713 455.0524650067091 663.7191682942212 388.6987508162856Q636.625107422471 322.3450366258621 575.4642293304205 317.5984293669462Q532.8903051763773 314.3584570363164 497.3031701669097 345.62527018785477Q461.7160351574421 376.89208333939314 437.40913574397564 439.7988627180457Q413.1022363305092 502.7056420966983 402.0623657256365 594.9456144273281Q392.6224707067013 673.6258886754513 401.42285522818565 729.1928218603134Q410.22323974967003 784.7597550451756 436.13709961250424 815.753246255219Q462.05095947533846 846.7467374652624 502.331534832716 849.5200349912047Z\"/><path transform=\"translate(4368,0)\" d=\"M478.2761482745409 1435.9333943650126V185.41132080554962Q478.2761482745409 148.7716943398118 485.0895442701876 132.9517875202Q491.90294026583433 117.13188070058823 507.783031411469 109.43862549215555L536.9169099926949 99.21198405325413Q564.9034285470843 82.0655680373311 564.9034285470843 52.05257894098759Q564.9034285470843 0 510.7708398401737 0H111.03935384005308Q83.37306965887547 0 67.90661051124334 13.713141683489084Q52.44015136361122 27.42628336697817 52.44015136361122 51.19927164912224Q52.44015136361122 69.37237793207169 61.43342488259077 82.02554891258478Q70.42669840157032 94.67871989309788 88.53321532905102 103.99857991933823L117.52043375372887 113.4385644569993Q132.60053710639477 120.33183187246323 139.71392089501023 135.37841064855456Q146.8273046836257 150.4249894246459 146.8273046836257 185.11796794086695V1232.348926588893Q146.8273046836257 1261.4953100532293 139.34734578058124 1273.255215652287Q131.86738687753677 1285.0151212513447 115.52074299752712 1289.6683553010225L79.86646728217602 1294.308258458972Q63.06660155951977 1301.5614680945873 54.346686601638794 1312.1813301555812Q45.62677164375782 1322.8011922165751 45.62677164375782 1339.9609676077962Q45.62677164375782 1359.200691729784 57.25996459648013 1372.1938574202359Q68.89315754920244 1385.1870231106877 96.91947753727436 1396.0268774405122L317.54500813037157 1472.1996215805411Q353.90454751998186 1486.1194246411324 376.3242590278387 1491.9793363437057Q398.74397053569555 1497.839248046279 419.65028808265924 1497.839248046279Q448.79657796025276 1497.839248046279 463.53636311739683 1480.5528230778873Q478.2761482745409 1463.2663981094956 478.2761482745409 1435.9333943650126ZM447.7563940435648 644.0539013668895 399.11698323488235 699.1865551769733 439.37038411200047 736.8132576495409Q558.929691568017 850.2792529314756 647.7493094876409 898.9123421236873Q736.5689274072647 947.5454313158989 814.4487459287047 947.5454313158989Q929.0750699862838 947.5454313158989 990.7548518888652 875.0323872864246Q1052.4346337914467 802.5193432569504 1066.03469889611 672.5062076747417L1119.9151562526822 186.38472005724907Q1123.3418098986149 151.38502930104733 1129.0352197289467 135.76508992910385Q1134.7286295592785 120.14515055716038 1149.8220922872424 113.25188314169645L1177.6225683614612 103.81189860403538Q1195.542403973639 93.69205078482628 1204.675674237311 81.53221435844898Q1213.8089445009828 69.37237793207169 1213.8089445009828 51.19927164912224Q1213.8089445009828 27.42628336697817 1198.7491446956992 13.713141683489084Q1183.6893448904157 0 1155.1164013668895 0H751.2916357442737Q695.5990315750241 0 695.5990315750241 52.05257894098759Q695.5990315750241 82.34556152671576 724.9455533847213 99.21198405325413L754.5861279293895 109.43862549215555Q770.8529125973582 117.13188070058823 779.3262996412814 132.96514689549804Q787.7996866852045 148.79841309040785 783.5730452463031 184.5180493220687L738.8124682605267 600.9470385685563Q730.905658364296 672.2143684849143 704.7187491841614 706.7746708132327Q678.5318400040269 741.334973141551 624.5447762012482 741.334973141551Q591.8111336231232 741.334973141551 556.5240922011435 725.5280737280846Q521.2370507791638 709.7211743146181 483.67644938081503 676.4139697253704Z\"/><path transform=\"translate(7961,0)\" d=\"M478.2761482745409 1435.9333943650126V185.41132080554962Q478.2761482745409 148.7716943398118 485.0895442701876 132.9517875202Q491.90294026583433 117.13188070058823 507.783031411469 109.43862549215555L536.9169099926949 99.21198405325413Q564.9034285470843 82.0655680373311 564.9034285470843 52.05257894098759Q564.9034285470843 0 510.7708398401737 0H111.03935384005308Q83.37306965887547 0 67.90661051124334 13.713141683489084Q52.44015136361122 27.42628336697817 52.44015136361122 51.19927164912224Q52.44015136361122 69.37237793207169 61.43342488259077 82.02554891258478Q70.42669840157032 94.67871989309788 88.53321532905102 103.99857991933823L117.52043375372887 113.4385644569993Q132.60053710639477 120.33183187246323 139.71392089501023 135.37841064855456Q146.8273046836257 150.4249894246459 146.8273046836257 185.11796794086695V1232.348926588893Q146.8273046836257 1261.4953100532293 139.34734578058124 1273.255215652287Q131.86738687753677 1285.0151212513447 115.52074299752712 1289.6683553010225L79.86646728217602 1294.308258458972Q63.06660155951977 1301.5614680945873 54.346686601638794 1312.1813301555812Q45.62677164375782 1322.8011922165751 45.62677164375782 1339.9609676077962Q45.62677164375782 1359.200691729784 57.25996459648013 1372.1938574202359Q68.89315754920244 1385.1870231106877 96.91947753727436 1396.0268774405122L317.54500813037157 1472.1996215805411Q353.90454751998186 1486.1194246411324 376.3242590278387 1491.9793363437057Q398.74397053569555 1497.839248046279 419.65028808265924 1497.839248046279Q448.79657796025276 1497.839248046279 463.53636311739683 1480.5528230778873Q478.2761482745409 1463.2663981094956 478.2761482745409 1435.9333943650126ZM447.7563940435648 644.0539013668895 399.11698323488235 699.1865551769733 439.37038411200047 736.8132576495409Q558.929691568017 850.2792529314756 647.7493094876409 898.9123421236873Q736.5689274072647 947.5454313158989 814.4487459287047 947.5454313158989Q929.0750699862838 947.5454313158989 990.7548518888652 875.0323872864246Q1052.4346337914467 802.5193432569504 1066.03469889611 672.5062076747417L1119.9151562526822 186.38472005724907Q1123.3418098986149 151.38502930104733 1129.0352197289467 135.76508992910385Q1134.7286295592785 120.14515055716038 1149.8220922872424 113.25188314169645L1177.6225683614612 103.81189860403538Q1195.542403973639 93.69205078482628 1204.675674237311 81.53221435844898Q1213.8089445009828 69.37237793207169 1213.8089445009828 51.19927164912224Q1213.8089445009828 27.42628336697817 1198.7491446956992 13.713141683489084Q1183.6893448904157 0 1155.1164013668895 0H751.2916357442737Q695.5990315750241 0 695.5990315750241 52.05257894098759Q695.5990315750241 82.34556152671576 724.9455533847213 99.21198405325413L754.5861279293895 109.43862549215555Q770.8529125973582 117.13188070058823 779.3262996412814 132.96514689549804Q787.7996866852045 148.79841309040785 783.5730452463031 184.5180493220687L738.8124682605267 600.9470385685563Q730.905658364296 672.2143684849143 704.7187491841614 706.7746708132327Q678.5318400040269 741.334973141551 624.5447762012482 741.334973141551Q591.8111336231232 741.334973141551 556.5240922011435 725.5280737280846Q521.2370507791638 709.7211743146181 483.67644938081503 676.4139697253704Z\"/><g transform=\"translate(1375,0)\"><path d=\"M569.9583024084568 947.4387597665191Q722.4376936852932 947.4387597665191 836.9839652515948 885.4255061857402Q951.5302368178964 823.4122526049614 1015.0233719907701 713.4924169927835Q1078.5165071636438 603.5725813806057 1078.5165071636438 459.34615559875965Q1078.5165071636438 321.89293375611305 1012.3634114600718 213.11974405869842Q946.2103157564998 104.34655436128378 829.1040897630155 40.88666707277298Q711.9978637695312 -22.57322021573782 557.1451383456588 -22.57322021573782Q405.46573486179113 -22.57322021573782 291.0661397278309 39.47335856035352Q176.66654459387064 101.51993733644485 112.76675007864833 211.4730981439352Q48.86695556342602 321.42625895142555 48.86695556342602 465.812675781548Q48.86695556342602 602.9325846359134 115.12004312872887 711.5724430344999Q181.37313069403172 820.2123014330864 298.6193534322083 883.8255305998027Q415.8655761703849 947.4387597665191 569.9583024084568 947.4387597665191ZM637.8381819650531 101.7050439491868Q685.132332354784 110.81177653372288 713.2529593892395 157.7987060584128Q741.3735864236951 204.7856355831027 745.8873120099306 288.76591797173023Q750.4010375961661 372.74620036035776 726.7745222970843 492.70630940794945Q702.6546419262886 614.6131884753704 666.9743493646383 690.973409421742Q631.294056802988 767.3336303681135 586.5867687985301 800.3537487760186Q541.8794807940722 833.3738671839237 491.99859619140625 823.7338094040751Q445.11774007230997 815.3470833301544 416.67711466550827 768.64679646492Q388.23648925870657 721.9465095996857 383.9961059577763 637.8195507787168Q379.75572265684605 553.6925919577479 403.0089038088918 433.3192211911082Q427.7021305337548 311.4790209978819 463.3957682289183 235.16547038033605Q499.0894059240818 158.8519197627902 543.9500358067453 125.77178589254618Q588.8106656894088 92.69165202230215 637.8381819650531 101.7050439491868Z\"/></g><g transform=\"translate(6247,0)\"><path d=\"M478.3029280602932 888.999271646142V185.50466146320105Q478.3029280602932 150.61167073994875 485.9896419271827 135.77841878682375Q493.67635579407215 120.94516683369875 508.14312418550253 113.53190511465073L536.103652343154 103.9052392616868Q553.3568619787693 94.58537923544645 562.6167980954051 82.17222534492612Q571.8767342120409 69.75907145440578 571.8767342120409 51.39928385615349Q571.8767342120409 27.42628336697817 556.103607583791 13.713141683489084Q540.3304809555411 0 513.5041731745005 0H111.78607910126448Q86.05311197787523 0 70.33332112431526 13.713141683489084Q54.61353027075529 27.42628336697817 54.61353027075529 51.39928385615349Q54.61353027075529 69.46571858972311 63.32013061270118 81.97887858375907Q72.02673095464706 94.49203857779503 89.65327473729849 103.9052392616868L118.73383381962776 113.53190511465073Q133.44057454168797 120.85182617604733 140.50730224326253 135.6317423544824Q147.5740299448371 150.4116585329175 147.5740299448371 185.21130859851837V682.1882275342941Q147.5740299448371 710.1479296833277 139.8807442188263 721.7878491170704Q132.1874584928155 733.4277685508132 116.82748372107744 739.4143155887723L81.07986734807491 742.7209057584405Q64.89333658665419 750.3074283823371 55.86675414815545 760.9473010227084Q46.840171709656715 771.5871736630797 46.840171709656715 789.3736149072647Q46.840171709656715 807.9866731762886 58.993358965963125 821.2931717932224Q71.14654622226954 834.5996704101562 97.66620279848576 845.012871094048L329.19817300885916 922.7855908200145Q362.6377262324095 935.3320922851562 383.5841585248709 940.6253678388894Q404.53059081733227 945.9186433926225 425.98356445133686 945.9186433926225Q450.3966105133295 945.9186433926225 464.34976928681135 930.2921626791358Q478.3029280602932 914.6656819656491 478.3029280602932 888.999271646142Z\"/><defs><radialGradient id=\"pl-shadeg\" cx=\"50%\" cy=\"50%\" r=\"50%\"><stop offset=\"0\" stop-color=\"#FFFFFF\" stop-opacity=\".95\"/><stop offset=\".45\" stop-color=\"#FFF6DC\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFF6DC\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"pl-shadec\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#FFF6DC\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\".85\"/></linearGradient></defs><circle cx=\"300\" cy=\"1250\" r=\"330\" fill=\"url(#pl-shadeg)\"/><circle cx=\"300\" cy=\"1250\" r=\"176\" fill=\"#FFF6DC\" stroke=\"currentColor\" stroke-width=\"58\"/><path d=\"M206 1712 L394 1712 L646 1360 L-46 1360 Z\" fill=\"currentColor\"/><circle cx=\"300\" cy=\"1752\" r=\"52\" fill=\"currentColor\"/></g><g transform=\"translate(9161,0)\"><path d=\"M93.60065104067326 807.7736149057746 51.2399438470602 820.1736108362675Q30.826710611581802 828.4668416306376 22.186807453632355 841.5133736133575Q13.546904295682907 854.5599055960774 13.546904295682907 872.5196687802672Q13.546904295682907 895.6659912094474 30.08001383394003 909.7924576811492Q46.61312337219715 923.9189241528511 71.50611409544945 923.9189241528511H125.71977864950895Q141.81312337517738 923.9189241528511 155.806352134794 933.5521781407297Q169.7995808944106 943.1854321286082 188.38594889640808 968.3186108395457L316.1314778625965 1113.5852408856153Q337.23777913302183 1139.358261719346 360.24410481750965 1154.2114001475275Q383.25043050199747 1169.0645385757089 404.143482260406 1169.0645385757089Q430.24978353083134 1169.0645385757089 445.4095589220524 1153.1647603362799Q460.56933431327343 1137.2649820968509 460.56933431327343 1106.118720702827V318.3172599300742Q460.56933431327343 248.79732259362936 486.562731936574 213.71067586541176Q512.5561295598745 178.62402913719416 561.5561621114612 178.62402913719416Q590.1027530953288 178.62402913719416 609.6160514354706 190.15724446997046Q629.1293497756124 201.69045980274677 643.749319665134 218.28366008028388Q658.3692895546556 234.876860357821 671.682545170188 249.790122076869Q684.9958007857203 264.70338379591703 700.0356347709894 271.93015137314796Q714.0354801490903 273.9835034236312 723.2220393940806 263.09697876498103Q732.408598639071 252.21045410633087 731.621909186244 227.83739665150642Q727.6751676499844 158.37149088829756 688.0622172094882 101.79879150539637Q648.449266768992 45.226092122495174 581.2633077017963 11.579800210893154Q514.0773486346006 -22.066491700708866 427.18487874418497 -22.066491700708866Q284.4527335613966 -22.066491700708866 208.09328165650368 47.17305338382721Q131.73382975161076 116.41259846836329 131.73382975161076 260.70497883856297V746.6006591767073Q131.73382975161076 774.5871126279235 122.95389933139086 787.220415443182Q114.17396891117096 799.8537182584405 93.60065104067326 807.7736149057746Z\"/><path d=\"M344.5971883162856 803.2939550727606 346.83719319850206 923.9189241528511H676.822604984045Q703.1289794966578 923.9189241528511 717.7354496307671 912.7857474759221Q732.3419197648764 901.6525707989931 732.3419197648764 879.1195222958922Q732.3419197648764 847.1199861615896 703.1089994348586 825.2069706171751Q673.8760791048408 803.2939550727606 607.3970947265625 803.2939550727606Z\"/></g></g>";
function PorchlightMark() {
  return <svg className="lt-logo" viewBox="0 -1820 9959 2320" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: PORCHLIGHT_MARK }} />;
}

/* ------------------------------------------------------------------ */

function relLum(hex) {
  const n = hex.replace("#", "");
  const ch = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function contrast(a, b) {
  const [hi, lo] = [relLum(a), relLum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function rating(r, large) {
  if (r >= 7) return { label: "AAA", tone: "pass" };
  if (r >= 4.5) return { label: "AA", tone: "pass" };
  if (r >= 3 && large) return { label: "AA large", tone: "pass" };
  return { label: "Fail", tone: "fail" };
}

const DS_BRAND = [
  { name: "Porch amber", hex: "#F1C15F", role: "Top bar, sidebar, main buttons and the open tab. Always with Lamp ink on it, never used as text. Dark mode: #E6B24F.", ink: "#1E1E28" },
  { name: "Night", hex: "#1F2756", role: "Page titles, links, outlines, focus rings and the open item in the sidebar.", ink: "#FFF4DC" },
  { name: "Lamp ink", hex: "#1E1E28", role: "Text and icons on amber.", ink: "#F1C15F" },
  { name: "Ink", hex: "#24242C", role: "Body copy, names, form labels.", ink: "#FFFFFF" },
];
const DS_SURFACES = [
  { name: "Card", hex: "#FFFFFF", note: "Elevated content. Dark mode: #1D2037" },
  { name: "Page", hex: "#F4F3F8", note: "App background. Dark mode: #14162A" },
  { name: "Tint", hex: "#EFEEF5", note: "Chips, hovers, control tracks" },
  { name: "Muted ink", hex: "#40404B", note: "Metadata, helper text" },
];
const DS_SEMANTIC = [
  { name: "Red - Overdue and risk", fg: "#80240F", bg: "#F8ECE7", solid: "#943220", use: "Overdue, risk tags and the risk box on a person’s page. The only tier with a color of its own, so it stays the loudest thing on the page. Dark mode keeps a true red: white on #A8231B." },
  { name: "Ink - Today", fg: "#24242C", bg: "#EFEEF5", solid: "#40404B", use: "Due in under 24 hours. Plain ink with a clock icon, so it never competes with the amber." },
  { name: "Gray - Soon", fg: "#40404B", bg: "#EFEEF5", solid: "#7C7C88", use: "Due in 1 to 3 days, with a calendar icon." },
  { name: "Gray - Later", fg: "#40404B", bg: "#EFEEF5", solid: "#C3C2D1", use: "More than 3 days out. The page tint and muted ink, nothing new." },
  { name: "Night wash - Stable", fg: "#1F2756", bg: "#E9EBF6", solid: "#1F2756", use: "Stable, verified releases, counsel covered. A light wash of Night." },
];
const DS_PAIRS = [
  { fg: "#24242C", bg: "#F4F3F8", use: "Body copy on the page" },
  { fg: "#1F2756", bg: "#F4F3F8", use: "Page titles on the page" },
  { fg: "#1E1E28", bg: "#F1C15F", use: "Wordmark, button label and open tab" },
  { fg: "#FFF4DC", bg: "#1F2756", use: "Open item in the sidebar" },
  { fg: "#1F2756", bg: "#F4F3F8", use: "Edge of the open tab (graphic, 3:1)", large: true },
  { fg: "#40404B", bg: "#F4F3F8", use: "Muted metadata on the page" },
  { fg: "#80240F", bg: "#F8ECE7", use: "Overdue chip and safety note" },
  { fg: "#FFFFFF", bg: "#943220", use: "Overdue icon box" },
  { fg: "#24242C", bg: "#EFEEF5", use: "Today tile" },
  { fg: "#40404B", bg: "#EFEEF5", use: "Soon and Later tiles, tint chips" },
  { fg: "#1F2756", bg: "#E9EBF6", use: "Stable icon, verified status" },
  { fg: "#FFFFFF", bg: "#943220", use: "Top of the risk box" },
  { fg: "#5F1C11", bg: "#FDF0EC", use: "Text in the risk box" },
  { fg: "#80240F", bg: "#FADFD8", use: "Risk tag" },
  { fg: "#80240F", bg: "#FFFFFF", use: "Overdue time on a row" },
  { fg: "#24242C", bg: "#FFFFFF", use: "Today and Soon time on a row" },
  { fg: "#383843", bg: "#F4F3F8", use: "Closed tab, issue under a name" },
  { fg: "#43434E", bg: "#F4F3F8", use: "Date, tab number, captions" },
  { fg: "#4A4A55", bg: "#FFFFFF", use: "Filter option at 0" },
  { fg: "#F1C15F", bg: "#F4F3F8", use: "Never. Amber text on the page", never: true },
  { fg: "#F1C15F", bg: "#FFFFFF", use: "Never. Amber text on white", never: true },
];
const DS_COUNTS = Object.fromEntries(TABS.map((t) => [t.id, [...SEED_ACTIVE, ...STABLE_GENERATED].filter(t.has).length]));
const DS_TYPE = [
  { token: "H1", cls: "lr-h1 text-[#1F2756]", spec: "Fraunces, 26/34, Bold, −0.005em", use: "Page headers, client names", sample: "Aaliyah Rae" },
  { token: "H2", cls: "lr-h2 text-[#24242C]", spec: "Figtree, 19/26, Bold", use: "Section and drawer headers", sample: "Activity timeline" },
  { token: "H3", cls: "lr-h3 text-[#24242C]", spec: "Figtree, 16/22, 650", use: "Card titles, names in lists", sample: "Support circle" },
  { token: "B1", cls: "lr-b1 text-[#24242C]", spec: "Figtree, 16/23, 550", use: "Notes, timeline copy, drawer body", sample: "Confirmed the Rides pickup for the hearing." },
  { token: "B2", cls: "lr-b2 text-[#24242C]", spec: "Figtree, 15/21, 550", use: "Metadata, helper text, descriptions. The smallest size for anything you read.", sample: "Enrolled Mar 2026, #AF39K" },
  { token: "B3", cls: "lr-b3 text-[#40404B]", spec: "Figtree, 13/18, Bold, Uppercase, +0.05em", use: "Column headers and card labels. Use sparingly. Other small labels are 14px.", sample: "Today, 8:42 AM" },
];
const DS_ICONS = [
  ["LayoutGrid", LayoutGrid], ["PhoneCall", PhoneCall], ["MessageSquare", MessageSquare], ["ArrowLeftRight", ArrowLeftRight],
  ["ShieldCheck", ShieldCheck], ["ShieldAlert", ShieldAlert], ["Scale", Scale], ["Home", Home],
  ["Bus", Bus], ["HeartHandshake", HeartHandshake], ["GraduationCap", GraduationCap], ["CloudOff", CloudOff],
];

function DsSection({ eyebrow, title, children, note }) {
  return (
    <section className="mt-10">
      <p className="lr-b3 text-[#40404B]">{eyebrow}</p>
      <h2 className="lr-h2 mt-1 text-[#24242C]">{title}</h2>
      {note && <p className="lr-b1 mt-1 max-w-2xl text-[#40404B]">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function DsTabs() {
  const [tab, setTab] = useState("urgent");
  return (
    <div className="lt-bar" id="lt-ds-panel">
      <CaseTabs tab={tab} counts={DS_COUNTS} onSelect={setTab} panelId="lt-ds-panel" idPrefix="lt-ds-tab" />
    </div>
  );
}

function DesignSystemView() {
  const states = ["rest", "hover", "focus", "disabled"];
  const stateLabel = { rest: "Default", hover: "Hover", focus: "Focus", disabled: "Disabled" };
  return (
    <div className="lr-fade lt-ds">
      <p className="lr-b3 text-[#40404B]">Design system v0.3</p>
      <h1 className="lr-h1 text-[#1F2756]">Design system</h1>
      <p className="lr-b1 mt-2 max-w-2xl text-[#24242C]">
        The tokens, type and components behind Porchlight. Every screen draws from this page. Contrast ratios below are calculated live from the hex values. This page shows the light theme; dark mode uses the paired values in the theme block.
      </p>

      {/* Brand colors */}
      <DsSection eyebrow="Foundations" title="Brand palette">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {DS_BRAND.map((c) => (
            <div key={c.name} className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF]">
              <div className="flex h-24 items-end p-3" style={{ background: c.hex }}>
                <span className="lr-b3" style={{ color: c.ink }}>{c.name}</span>
              </div>
              <div className="p-3">
                <p className="lr-h3 tabular-nums text-[#24242C]">{c.hex}</p>
                <p className="lr-b2 mt-1 text-[#40404B]">{c.role}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {DS_SURFACES.map((c) => (
            <div key={c.name} className="flex items-center gap-3 rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-3">
              <span className="h-9 w-9 shrink-0 rounded-md border border-[rgba(36,36,44,0.12)]" style={{ background: c.swatch || c.hex }} />
              <span className="min-w-0">
                <span className="lr-h3 block text-[#24242C]">{c.name}</span>
                <span className="lr-b2 block truncate tabular-nums text-[#40404B]">{c.hex}</span>
                <span className="lr-b2 block text-[#40404B]">{c.note}</span>
              </span>
            </div>
          ))}
        </div>
      </DsSection>

      {/* Semantic */}
      <DsSection eyebrow="Foundations" title="Time colors" note="One color per time band, each derived from the brand rather than a stock palette. Every band also has its own icon and its status in words, so color is never the only signal. These are the chips and banners on a person’s page. Rows use the tile colors listed under Case row.">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {DS_SEMANTIC.map((t) => (
            <div key={t.name} className="flex items-stretch gap-3 overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF]">
              <span className="w-1.5 shrink-0" style={{ background: t.solid }} aria-hidden="true" />
              <span className="flex flex-1 flex-col gap-1.5 py-3 pr-3">
                <span className="self-start rounded-full px-3 py-1 text-xs font-semibold" style={{ color: t.fg, background: t.bg }}>{t.name}</span>
                <span className="lr-b2 text-[#40404B]">{t.use}</span>
                <span className="lr-b2 tabular-nums text-[#40404B]">Text {t.fg}, Tint {t.bg}, Solid {t.solid}</span>
              </span>
            </div>
          ))}
        </div>
      </DsSection>

      {/* Contrast */}
      <DsSection eyebrow="Accessibility" title="WCAG pairing matrix" note="Porchlight aims for AAA, 7:1, on all text, in light and dark. AA needs 4.5:1 for body text and 3:1 for large text and for icons and edges. Amber is a fill only, always with dark ink on it, never text.">
        <div className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF]">
          <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-[#F4F3F8]">
              <tr className="lr-b3 text-[#40404B]">
                <th className="px-4 py-2.5 font-bold">Sample</th>
                <th className="px-4 py-2.5 font-bold">Pairing</th>
                <th className="px-4 py-2.5 font-bold">Ratio</th>
                <th className="px-4 py-2.5 font-bold">Rating</th>
                <th className="px-4 py-2.5 font-bold">Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(36,36,44,0.08)]">
              {DS_PAIRS.map((p) => {
                const r = contrast(p.fg, p.bg);
                const rt = p.never ? { label: "Fail", tone: "fail" } : rating(r, p.large);
                return (
                  <tr key={p.fg + p.bg} className="lr-b2 text-[#24242C]">
                    <td className="px-4 py-2.5">
                      <span className="inline-flex h-9 w-20 items-center justify-center rounded-md border border-[rgba(36,36,44,0.12)] text-lg font-bold" style={{ color: p.fg, background: p.bg }}>Aa</span>
                    </td>
                    <td className="px-4 py-2.5 tabular-nums">{p.fg} on {p.bg}</td>
                    <td className="px-4 py-2.5 tabular-nums">{r.toFixed(2)}:1</td>
                    <td className="px-4 py-2.5">
                      <span className={cx("rounded-full px-2 py-0.5 text-xs font-semibold", rt.tone === "pass" ? "bg-[#E9EBF6] text-[#1F2756]" : "bg-[#F8ECE7] text-[#80240F]")}>{rt.label}</span>
                    </td>
                    <td className={cx("px-4 py-2.5", p.never && "font-semibold text-[#80240F]")}>{p.use}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
        </div>
      </DsSection>

      {/* Type */}
      <DsSection eyebrow="Foundations" title="Type scale" note="Figtree runs the product, with a plain zero so 20h never reads as 28h. Fraunces is for page titles and the wordmark. Bold is for page titles, overdue times and counts. Names and risk tags are Bold too. Strong text and buttons are 650. Controls you can press, like closed tabs, are 600. Everything else is 550, so no text looks thin.">
        <div className="divide-y divide-[rgba(36,36,44,0.08)] rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF]">
          {DS_TYPE.map((t) => (
            <div key={t.token} className="grid grid-cols-1 items-center gap-2 px-5 py-4 sm:grid-cols-[56px_minmax(0,1fr)_280px] sm:gap-4">
              <span className="lr-b3 text-[#1F2756]">{t.token}</span>
              <span className={t.cls}>{t.sample}</span>
              <span className="lr-b2 text-[#40404B]">{t.spec}<br />{t.use}</span>
            </div>
          ))}
        </div>
      </DsSection>

      {/* CTAs */}
      <DsSection eyebrow="Components" title="Buttons" note="Secondary rests as a Night outline on a white fill with a soft shadow, then fills amber on hover. Primary is amber with dark ink, for committing an action, like Send. Focus rings are 2px Night with a 2px offset.">
        <div className="overflow-x-auto rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF]">
          <div className="min-w-[720px]">
          <div className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] gap-4 border-b border-[rgba(36,36,44,0.08)] bg-[#F4F3F8] px-5 py-2.5">
            <span />
            {states.map((st) => <span key={st} className="lr-b3 text-[#40404B]">{stateLabel[st]}</span>)}
          </div>
          {["primary", "secondary", "ghost"].map((v) => (
            <div key={v} className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] items-center gap-4 bg-[#F4F3F8] px-5 py-4">
              <span className="lr-h3 capitalize text-[#24242C]">{v}</span>
              {states.map((st) => (
                <span key={st}>
                  <span className={cx(CTA.base, CTA[v][st], st === "disabled" && "cursor-not-allowed")} aria-hidden="true">
                    {v === "primary" ? <><Send className="h-4 w-4" /> Send</> : v === "secondary" ? <><MessageSquare className="h-4 w-4" /> Contact</> : <>Cancel</>}
                  </span>
                </span>
              ))}
            </div>
          ))}
          <div className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] items-center gap-4 bg-[#F1C15F] px-5 py-4">
            <span className="lr-h3 text-[#1E1E28]">Amber<br /><span className="lr-b3 text-[#1E1E28]">Main actions</span></span>
            {states.map((st) => (
              <span key={st}>
                <span className={cx(CTA.base, CTA.marigold[st])} aria-hidden="true">
                  <CheckCircle2 className="h-4 w-4" /> Verify release
                </span>
              </span>
            ))}
          </div>
        </div>
        </div>
      </DsSection>

      {/* Triage system */}
      <DsSection eyebrow="Patterns" title="Triage signals" note="Each time band has its own color, icon and time, so nothing depends on color alone. A red tag means someone is at risk. Everyone at risk stays together at the top of the list, survivors first.">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {["overdue", "today", "nearing", "later", "stable"].map((b) => (
            <div key={b} className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF]">
              <div className="p-3">
                <p className="lr-h3 flex items-center gap-2.5 text-[#24242C]">
                  {(() => { const BI = BAND[b].Icon; return <span className={cx("lt-tile", BAND[b].tile)}><BI strokeWidth={b === "stable" ? 3 : 2.25} aria-hidden="true" /></span>; })()}
                  {BAND[b].label}
                </p>
                <p className={cx("mt-2 text-sm tabular-nums", b === "overdue" ? "font-bold" : "font-semibold", BAND[b].time)}>
                  {{ overdue: "2d overdue", today: "12h left", nearing: "2d left", later: "5d left", stable: "Last activity 1w ago" }[b]}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="lt-tag" data-kind="risk" data-icon><ShieldAlert aria-hidden="true" /> Housing at risk</span>
          <span className="lr-b2 text-[#40404B]">A risk. Always red, always first in the list</span>
          <span className="mx-2 h-4 w-px bg-[#C3C2D1]" />
          <span className="lt-tag" data-kind="survivor" data-icon><HeartHandshake aria-hidden="true" /> Survivor</span>
          <span className="lr-b2 text-[#40404B]">A survivor whose deadline isn’t a safety one</span>
          <span className="mx-2 h-4 w-px bg-[#C3C2D1]" />
          <span className="lt-tag" data-kind="state" data-icon><PencilLine aria-hidden="true" /> Draft</span>
          <span className="lr-b2 text-[#40404B]">A note or message that isn’t finished</span>
        </div>
      </DsSection>

      {/* Component specs */}
      <DsSection eyebrow="Components" title="Case row" note="The one row every list uses, inside one white card. The whole row is a single button, reachable with J and K. At least 52px tall on desktop and 66px on tablets.">
        <CaseList people={SEED_ACTIVE.filter((c) => ["AF39K", "CC88Q", "SV27X"].includes(c.code)).sort(sortQueue)} store={{}} onOpen={() => {}} />
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-4 text-sm sm:grid-cols-2">
          {[
            ["Status tile", "36px, 19px icon, 10px corners. 30px with a 17px icon and 9px corners on desktop. Its status word is a tooltip and screen reader text."],
            ["Tile colors", "Overdue white on #943220. Today and Soon are plain gray tiles, told apart by a clock or calendar icon."],
            ["Name", "First initial and last name, Bold 16, or 15 on desktop. Full name only on the person’s page."],
            ["Issue", "The actual event, for anyone who isn’t at risk. 550 at 15px. #383843 on phones, #24242C elsewhere."],
            ["Risk tag", "One phrase that takes the place of the issue: Safety, Housing or Court date at risk. #80240F on #FADFD8 with the shield, Bold 14, 8px corners. The only red tag. People at risk stay at the top of the list in every sort."],
            ["Survivor tag", "Sits beside the risk tag when the person is a survivor but the deadline isn’t a safety one. The sort reads it."],
            ["State tags", "Transfer pending, Queued and Draft, in that order after the others. White, 600 at 14px, 1px border."],
            ["Time", "Plain text at the right edge. Bold when overdue, 650 otherwise."],
            ["Card", "White, 16px corners, 1px lines between rows, no line above the first."],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold text-[#24242C]">{k}</dt><dd className="text-[#40404B]">{v}</dd></div>
          ))}
        </dl>
      </DsSection>

      <DsSection eyebrow="Components" title="Risk box" note="One per page, right under the person’s name. The risk, the time left, the reason in one phrase, any safety note and the next step all go here, and nowhere else on the page. With no risk, the next step sits in the same spot on its own.">
        <div style={{ maxWidth: 480 }}>
          <RiskBox title="Housing at risk" time="3d overdue"><p><b>Housing voucher lapsed</b></p></RiskBox>
        </div>
      </DsSection>

      <DsSection eyebrow="Components" title="Tabs" note="Urgent, This week and Stable. One list shows at a time, and the numbers are always the full totals.">
        <DsTabs />
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-4 text-sm sm:grid-cols-2">
          {[
            ["Size", "44px tabs in a 52px outline. 36px in 44px on desktop."],
            ["Corners", "Outer 16, inner 12. Outer 13, inner 9 on desktop."],
            ["Open tab", "Amber fill with a 1.5px Night edge, dark label and number, both Bold"],
            ["Closed tabs", "No fill. #383843 label, #43434E number, both 600."],
            ["Divider", "1px by 20px, only between two closed tabs"],
            ["Keys", "Left and Right arrows, Home and End"],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold text-[#24242C]">{k}</dt><dd className="text-[#40404B]">{v}</dd></div>
          ))}
        </dl>
      </DsSection>

      <DsSection eyebrow="Components" title="Filter and menus" note="Sheets from the bottom on phones, popovers under or beside their button everywhere else.">
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-4 text-sm sm:grid-cols-2">
          {[
            ["Filter", "Area, Due and Program. One choice in each. Opens with ⌘K or Ctrl K."],
            ["Option", "48px tall, 12px corners, 1.5px #E1E0EA border. Picked: #E5E8F5 fill, Night border and text."],
            ["At 0", "Stays visible in #4A4A55 and can’t be picked"],
            ["Apply", "Nothing changes in the list until “Show 2 people” is pressed"],
            ["Chip", "A filter that’s on shows above the list with an x and a count, like “2 of 5”"],
            ["Sheet", "26px top corners over a dimmed page. In at 240ms, out at 180ms."],
            ["Popover", "400px for Filter, 320px for menus. Grows from its button."],
            ["Menu", "Sort, Demo and account. Arrow keys move, Esc closes."],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold text-[#24242C]">{k}</dt><dd className="text-[#40404B]">{v}</dd></div>
          ))}
        </dl>
      </DsSection>

      <DsSection eyebrow="Components" title="Drawer and toggle">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-4">
            <p className="lr-h3 text-[#24242C]">Drawer</p>
            <div className="mt-3 flex h-40 overflow-hidden rounded-md border border-[rgba(36,36,44,0.12)] bg-[#EFEEF5]" aria-hidden="true">
              <div className="flex-1" />
              <div className="flex w-1/2 flex-col bg-[#FFFFFF] shadow-xl">
                <div className="border-b border-[rgba(36,36,44,0.08)] px-3 py-2"><span className="block h-2 w-16 rounded bg-[#24242C]" /><span className="mt-1 block h-1.5 w-24 rounded bg-[#C3C2D1]" /></div>
                <div className="flex-1 space-y-1.5 p-3"><span className="block h-1.5 w-full rounded bg-[#E3E2EC]" /><span className="block h-1.5 w-4/5 rounded bg-[#E3E2EC]" /><span className="block h-6 w-full rounded border border-[rgba(36,36,44,0.12)]" /></div>
                <div className="flex justify-end gap-1.5 border-t border-[rgba(36,36,44,0.08)] px-3 py-2"><span className="h-4 w-10 rounded bg-[#EFEEF5]" /><span className="h-4 w-14 rounded bg-[#F1C15F]" /></div>
              </div>
            </div>
            <ul className="lr-b2 mt-3 list-disc space-y-1 pl-4 text-[#24242C]">
              <li>Slides in from the right, 460px on desktop, full width on phones.</li>
              <li>Title says the action and the subtitle says who, for example “Contact” above “Terrence Brooks - #CC88Q”.</li>
              <li>Footer stays pinned. Cancel is ghost, the commit is primary and names what happens. Contact says Close, because unfinished writing is kept.</li>
              <li>Esc closes. Focus starts in the first field you need to type in, skipping choices that come preselected, and returns to the row that opened it.</li>
            </ul>
            <p className="lr-h3 mt-5 text-[#24242C]">Draft line</p>
            <div className="mt-3 rounded-md bg-[#F4F3F8] px-3" aria-hidden="true">
              <div className="lt-draft" style={{ marginBottom: 0 }}>
                <span className="lt-draft-on"><PencilLine /> Draft saved</span>
                <span className="lt-discard">Discard</span>
              </div>
            </div>
            <ul className="lr-b2 mt-3 list-disc space-y-1 pl-4 text-[#24242C]">
              <li>44px tall under the Notes or Message box. The space is always there, so nothing jumps.</li>
              <li>Discard closes the panel and shows a toast with Undo for 8 seconds. It waits while the pointer or focus is on it.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-4">
            <p className="lr-h3 text-[#24242C]">Toggle</p>
            <div className="mt-3 flex flex-wrap items-center gap-6 rounded-md bg-[#F4F3F8] p-4">
              {[["On", true, false], ["Off", false, false], ["Disabled", false, true]].map(([lbl, on, dis]) => (
                <span key={lbl} className="flex flex-col items-center gap-1.5">
                  <Switch checked={on} onChange={() => {}} label={`${lbl} example`} disabled={dis} />
                  <span className="lr-b2 text-[#40404B]">{lbl}</span>
                </span>
              ))}
            </div>
            <ul className="lr-b2 mt-3 list-disc space-y-1 pl-4 text-[#24242C]">
              <li>44 by 24 track, 20px knob. Night when on, #7C7C88 when off (3.6:1 on the page).</li>
              <li>The label states the current fact, so it changes with the switch: “Legal release verified” and “Legal release not verified”.</li>
              <li>Anything with legal weight asks for an inline confirmation before it turns on.</li>
              <li>If there’s nothing to act on, hide the toggle and explain why instead of disabling it.</li>
            </ul>
          </div>
        </div>
      </DsSection>

      <DsSection eyebrow="Guidelines" title="Voice and tone" note="Case managers read this between calls, often on a phone. Write like a calm coworker who knows the case.">
        <div className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF]">
          <div className="grid grid-cols-1 divide-y divide-[rgba(36,36,44,0.08)]">
            {[
              ["Say people, not cases", "3 people are urgent", "3 cases flagged"],
              ["Say a risk once, in one phrase", "Housing at risk", "Housing at risk. Housing lapse."],
              ["Name the actual event", "Missed check-in, 2d overdue", "This flag needs attention"],
              ["Sentence case, always", "Activity timeline", "Activity Timeline"],
              ["Say what happens next", "Saved on this device. It syncs when you reconnect.", "Error: offline"],
              ["Protect what a survivor asked us to hide", "Checking in. Reply 1 if you’re okay.", "About your protective order…"],
              ["Labels state facts", "Legal release not verified", "Legal Release & Waiver Verified (switch off)"],
            ].map(([rule, yes, no]) => (
              <div key={rule} className="grid grid-cols-1 gap-2 px-4 py-3 sm:grid-cols-[180px_1fr_1fr] sm:gap-4">
                <span className="text-sm font-semibold text-[#24242C]">{rule}</span>
                <span className="flex items-start gap-1.5 text-sm text-[#1F2756]"><Check className="mt-0.5 h-4 w-4 shrink-0" /> {yes}</span>
                <span className="flex items-start gap-1.5 text-sm text-[#80240F]"><X className="mt-0.5 h-4 w-4 shrink-0" /> <span className="line-through decoration-[#80240F]/40">{no}</span></span>
              </div>
            ))}
          </div>
        </div>
      </DsSection>

      {/* Icons */}
      <DsSection eyebrow="Components" title="Iconography" note="Lucide, outline, 2px stroke, currentColor. 16px inline with text and inside controls. Navigation uses 22px on phones and tablets and 18px on desktop. Every icon sits beside a label or carries an aria-label.">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {[16, 20].map((size) => (
            <div key={size} className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-4">
              <p className="lr-b3 text-[#40404B]">{size}px: {size === 16 ? "inline and controls" : "headers and close buttons"}</p>
              <div className="mt-3 grid grid-cols-6 gap-3">
                {DS_ICONS.map(([name, Icon]) => (
                  <span key={name} title={name} className="flex h-10 items-center justify-center rounded-md bg-[#EFEEF5] text-[#1F2756]">
                    <Icon style={{ width: size, height: size }} strokeWidth={2} aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DsSection>

      {/* Imagery */}
      <DsSection eyebrow="Guidelines" title="Imagery">
        <div className="flex items-start gap-4 rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#1F2756] text-[#F1C15F]"><ImageIcon className="h-5 w-5" /></span>
          <ul className="lr-b1 list-disc space-y-1 pl-4 text-[#24242C]">
            <li>No AI-generated images or illustrations, anywhere.</li>
            <li>Photography is real and free-use (Unsplash, Pexels), showing dignity, connection and support networks.</li>
            <li>No incarceration imagery: bars, handcuffs, chain-link. No pity framing, cold clinical looks or dark filters.</li>
            <li>Inside the product, clients appear as initials on Night. Faces are never needed to do the work.</li>
          </ul>
        </div>
      </DsSection>

      {/* Shape */}
      <DsSection eyebrow="Foundations" title="Shape and elevation">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {[
            ["Control radius", "6px", "Buttons, inputs, chips"],
            ["Card radius", "8px", "Cards, drawers, banners"],
            ["List radius", "16px", "The list card, popovers"],
            ["Sheet radius", "26px", "Sheets on phones, top corners"],
            ["Card border", "1px", "rgba(36,36,44, 0.12)"],
            ["Focus ring", "2px + 2px", "Night ring, offset on the page"],
          ].map(([k, v, n]) => (
            <div key={k} className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-[#FFFFFF] p-4">
              <p className="lr-b3 text-[#40404B]">{k}</p>
              <p className="mt-1 text-[22px] font-bold text-[#1F2756]">{v}</p>
              <p className="lr-b2 mt-1 text-[#40404B]">{n}</p>
            </div>
          ))}
        </div>
      </DsSection>
    </div>
  );
}

const INTAKE_WINDOW = { "Safety at risk": 24, "Housing at risk": 48, "Court date at risk": 48 };
const intakeRisk = (it) => (it.stakes ? STAKES_RANK[it.stakes] : 9);

/* Case managers who can take an intake, best fit first. One press routes it. */
function ManagerPicks({ ranked, onRoute, className }) {
  return (
    <ul className={cx("grid grid-cols-1 gap-1.5", className)}>
      {ranked.map((m) => (
        <li key={m.name}>
          <button onClick={() => onRoute(m)} disabled={m.room <= 0} className="flex w-full items-start justify-between gap-3 rounded-md border border-[color:rgba(var(--ch-ink-c),0.12)] px-3 py-2 text-left hover:border-[color:var(--night)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--night)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-[color:rgba(var(--ch-ink-c),0.12)]">
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[color:var(--ink)]">{m.name}</span>
              <span className="block text-xs text-[color:var(--c-40404b)]">{m.focus}&nbsp;- <span className="whitespace-nowrap">{m.load} of {m.cap}</span></span>
              <span className={cx("mt-0.5 block text-sm", m.room > 0 && m.inTime ? "text-[color:var(--night)]" : "text-[color:var(--c-7a380c)]")}>{m.reason}</span>
            </span>
            {m.best && <span className="shrink-0 rounded bg-[color:var(--night)] px-1.5 py-px text-xs font-semibold text-[color:var(--card)]">Free soonest</span>}
            {m.mostRoom && <span className="shrink-0 rounded bg-[color:var(--c-e9ebf6)] px-1.5 py-px text-xs font-semibold text-[color:var(--night)]">Most room</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

const byIntakeRisk = (list) => list.map((it, i) => ({ it, i })).sort((a, b) => intakeRisk(a.it) - intakeRisk(b.it) || a.i - b.i).map(({ it }) => it);
const intakeRanked = (it) => rankCaseManagers(PILLAR_BY_ID[it.pillar].name, INTAKE_WINDOW[it.stakes] ?? null, it.stakes);

/* Phones: who, the risk or the first thing they need, and when it came in. The rest waits on the person's own page. */
function IntakeList({ list, onOpen }) {
  const groups = [["At risk", list.filter((x) => x.stakes), true], ["Everyone else", list.filter((x) => !x.stakes), false]].filter((g) => g[1].length);
  return groups.map(([title, people, risk]) => (
    <React.Fragment key={title}>
      <h2 className="lt-in" data-risk={risk || undefined}>{title}<span>{people.length}</span></h2>
      <ul className="lt-list">
        {people.map((it) => (
          <li key={it.code}>
            <button type="button" className="lt-row lt-irow" data-intake-row={it.code} onClick={() => onOpen(it.code)}>
              <span className="lt-face" aria-hidden="true">{initials(it)}</span>
              <span data-name className="lt-name">{shortName(it)}</span>
              <span className="lt-mid">
                {!it.stakes && <span className="lt-issue">{it.needs[0]}</span>}
                {it.stakes && <span className="lt-tags"><span className="lt-tag" data-kind="risk" data-icon><ShieldAlert aria-hidden="true" /> {it.stakes}</span></span>}
              </span>
              <span className="lt-time">{it.received.split(",")[0]}</span>
            </button>
          </li>
        ))}
      </ul>
    </React.Fragment>
  ));
}

/* One intake, one screen: the risk, what they need, the notes, the two buttons, then the facts. */
function IntakePage({ it, onBack, onAccept, onRoute }) {
  const hours = INTAKE_WINDOW[it.stakes];
  return (
    <div className="lr-fade mx-auto" style={{ maxWidth: 640 }} data-intake-page={it.code}>
      <button type="button" onClick={onBack} aria-keyshortcuts="Escape" className="lt-ring lr-b3 inline-flex min-h-[44px] items-center gap-2 rounded-md text-[color:var(--ink)] hover:text-[color:var(--night)]">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to intakes
      </button>
      <div className="lt-ihead" style={{ marginTop: 8 }}>
        <span className="lt-face" aria-hidden="true">{initials(it)}</span>
        <div className="min-w-0">
          <h1 className="lr-h1 text-[color:var(--night)]">{fullName(it)}</h1>
          <p>#{it.code}</p>
        </div>
      </div>
      {(it.stakes || it.safetyNote) && (
        <RiskBox title={it.stakes || "Safety note"} note={it.safetyNote}>
          {it.stakes && <p><b>Reach out {/text only/i.test(it.contactPref || "") ? "by text " : ""}within {hours}&nbsp;hours</b></p>}
        </RiskBox>
      )}
      <section className="lt-sec"><h2>Needs</h2><ul>{it.needs.map((n) => <li key={n}>{n}</li>)}</ul></section>
      <section className="lt-sec"><h2>Notes</h2><p>{it.notes}</p></section>
      <div className="lt-acts">
        <button type="button" className="lt-btn lt-ring" onClick={onRoute}>Route</button>
        <button type="button" className="lt-btn lt-ring" data-main="" onClick={onAccept}>Accept</button>
      </div>
      <dl className="lt-facts">
        <div><dt>From</dt><dd>{it.source}</dd></div>
        <div><dt>Received</dt><dd>{it.received}</dd></div>
        <div><dt>Program</dt><dd>{it.program}</dd></div>
        <div><dt>Contact by</dt><dd>{it.contactPref || "Any"}</dd></div>
      </dl>
    </div>
  );
}

function RouteDrawer({ it, onClose, onRoute }) {
  return (
    <Drawer title="Route" subtitle={`${fullName(it)}\u00a0- #${it.code}`} icon={UserPlus} onClose={onClose} footer={<Btn variant="ghost" onClick={onClose}>Cancel</Btn>}>
      <p className="mb-4 text-sm text-[color:var(--c-40404b)]">Pick a case manager. The one free soonest is first.</p>
      <ManagerPicks ranked={intakeRanked(it)} onRoute={onRoute} className="gap-3" />
    </Drawer>
  );
}

function IntakeCard({ it, onAccept, onRoute }) {
  const [open, setOpen] = useState(false);
  const [routing, setRouting] = useState(false);
  const p = PILLAR_BY_ID[it.pillar];
  const ranked = intakeRanked(it);
  return (
    <li className="rounded-md border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)]">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3.5 md:flex-nowrap md:gap-4">
        <Avatar c={it} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
            <span data-name>{shortName(it)}</span>
            <span className="tabular-nums text-xs font-semibold text-[color:var(--c-40404b)]">#{it.code}</span>
            {it.stakes && (
              <span className="lt-tag" data-kind="risk" data-icon><ShieldAlert aria-hidden="true" /> {it.stakes}</span>
            )}
          </p>
          <p className="text-sm text-[color:var(--c-40404b)]">{it.source}&nbsp;- <span className="whitespace-nowrap">{it.received}</span>{it.contactPref ? `\u00a0- ${prefLabel(it.contactPref)}` : ""}</p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-[color:var(--c-efeef5)] px-2.5 py-1 text-xs font-semibold text-[color:var(--ink)] lg:inline-flex"><p.Icon className="h-4 w-4" /> {it.program}</span>
        <div className="flex w-full gap-2 md:w-auto">
          <Btn variant="ghost" className="flex-1 py-1.5 md:flex-none" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "Hide" : "Review"}
          </Btn>
          <Btn variant="secondary" className="flex-1 py-1.5 md:flex-none" aria-expanded={routing} onClick={() => setRouting((r) => !r)}>Route</Btn>
          <Btn className="flex-1 py-1.5 md:flex-none" onClick={onAccept}>Accept</Btn>
        </div>
      </div>
      {open && (
        <div className="lr-rise border-t border-[color:rgba(var(--ch-ink-c),0.08)] px-4 py-4">
          <p className="lr-h3 text-[color:var(--ink)]">{fullName(it)}</p>
          {it.safetyNote && (
            <p className="mt-2 flex items-start gap-2 rounded-md border border-[color:var(--c-e9c3b8)] bg-[color:var(--c-f8ece7)] px-3 py-2 text-sm text-[color:var(--c-6e2014)]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> <span>{it.safetyNote}</span>
            </p>
          )}
          <p className="lr-b3 mt-3 text-[color:var(--c-40404b)]">Referral notes</p>
          <p className="lr-b1 mt-1 text-[color:var(--ink)]">{it.notes}</p>
          <p className="lr-b3 mt-4 text-[color:var(--c-40404b)]">Asking for</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {it.needs.map((n) => <span key={n} className="rounded-full bg-[color:var(--c-efeef5)] px-2.5 py-1 text-xs font-semibold text-[color:var(--ink)]">{n}</span>)}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--c-e9ebf6)] px-2.5 py-1 text-xs font-semibold text-[color:var(--night)]"><p.Icon className="h-4 w-4" /> {p.name}</span>
          </div>
        </div>
      )}
      {routing && (
        <div className="lr-rise border-t border-[color:rgba(var(--ch-ink-c),0.08)] px-4 py-4">
          <p className="lr-b3 text-[color:var(--c-40404b)]">Route to a case manager</p>
          <p className="mt-1 text-sm text-[color:var(--c-40404b)]">{INTAKE_WINDOW[it.stakes] != null && <>First contact is due within {INTAKE_WINDOW[it.stakes]}&nbsp;hours. </>}{rankingNote(INTAKE_WINDOW[it.stakes] ?? null, it.first)}</p>
          <ManagerPicks ranked={ranked} onRoute={onRoute} className="mt-2 sm:grid-cols-2" />
        </div>
      )}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/*  URL state: screen, tab, filter and open person                     */
/* ------------------------------------------------------------------ */

const DUE_PARAM = { overdue: "overdue", today: "today", nearing: "soon", later: "later" };
const HOME_ROUTE = { view: "caseload", code: null, tab: "urgent", area: null, program: null, due: null, intake: null };

/* Anything that doesn't belong together is dropped, like "Overdue" on This week. */
function cleanRoute(r) {
  const n = { ...HOME_ROUTE, ...r };
  if (!VIEW_TITLES[n.view]) n.view = "caseload";
  if (!TABS.some((t) => t.id === n.tab)) n.tab = "urgent";
  if (!DUE_BY_TAB[n.tab].includes(n.due)) n.due = null;
  if (n.program) { const p = programPillar(n.program); if (p) n.area = p.id; else n.program = null; }
  if (!PILLAR_BY_ID[n.area]) n.area = null;
  if (n.view !== "caseload") n.code = null;
  if (n.view !== "intakes") n.intake = null;
  return n;
}
function readRoute() {
  try {
    const q = new URLSearchParams(window.location.search);
    const due = Object.keys(DUE_PARAM).find((k) => DUE_PARAM[k] === q.get("due"));
    return cleanRoute({ view: q.get("view") || "caseload", code: q.get("case"), tab: q.get("tab") || "urgent", area: q.get("area"), program: q.get("program"), due, intake: q.get("intake") });
  } catch { return HOME_ROUTE; }
}
function routeUrl(r) {
  const q = new URLSearchParams();
  if (r.view !== "caseload") { q.set("view", r.view); if (r.intake) q.set("intake", r.intake); }
  else {
    if (r.tab !== "urgent") q.set("tab", r.tab);
    if (r.program) q.set("program", r.program); else if (r.area) q.set("area", r.area);
    if (r.due) q.set("due", DUE_PARAM[r.due]);
    if (r.code) q.set("case", r.code);
  }
  const str = q.toString();
  return str ? `?${str}` : window.location.pathname;
}

/* A toast with a button stays 8 seconds and waits while the pointer or focus is on it. */
const TOAST_ACTION_MS = 8000;
function Toast({ t, onDone }) {
  const [over, setOver] = useState(false);
  const [focused, setFocused] = useState(false);
  const left = useRef(TOAST_ACTION_MS);
  const held = over || focused;
  useEffect(() => {
    if (!t.action || held) return;
    const from = Date.now();
    const timer = setTimeout(() => onDone(t.id), left.current);
    return () => { clearTimeout(timer); left.current = Math.max(1000, left.current - (Date.now() - from)); };
  }, [t, held, onDone]);
  return (
    <div
      className="pointer-events-auto flex items-start gap-2.5 lt-toast rounded-lg px-4 py-3 text-sm shadow-xl lr-rise"
      onPointerEnter={() => setOver(true)}
      onPointerLeave={() => setOver(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {t.tone === "success" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--amber)]" /> : <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--amber)]" />}
      <span className="flex-1">{t.msg}</span>
      {t.action && <button type="button" className="lt-toast-btn" onClick={() => { t.action.run(); onDone(t.id); }}>{t.action.label}</button>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const { view, code: selectedCode, tab } = route;
  const filter = useMemo(() => ({ area: route.area, program: route.program, due: route.due }), [route.area, route.program, route.due]);
  const [query, setQuery] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [mode, setMode] = useState("normal");
  const [filterOpen, setFilterOpen] = useState(null); // null, "open" or "search" (cursor in the program search)
  const [drawer, setDrawer] = useState(null); // { type, preset }
  const [store, setStore] = useState({});
  const [cleared, setCleared] = useState({}); // code -> what replaced the item that was taken care of
  const [intakes, setIntakes] = useState(SEED_INTAKES);
  const [accepted, setAccepted] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [shownN, setShownN] = useState(FIRST_SHOWN);
  const [sortMode, setSortModeRaw] = useState(() => {
    try { const v = window.localStorage.getItem("porchlight.sort"); return SORTS.some((x) => x.id === v) ? v : "urgent"; } catch { return "urgent"; }
  });
  const setSortMode = (v) => {
    setSortModeRaw(v);
    setShownN(FIRST_SHOWN);
    try { window.localStorage.setItem("porchlight.sort", v); } catch { /* storage unavailable */ }
  };
  const [notes, setNotes] = useState(readNotes);
  const [noteDrafts, setNoteDrafts] = useState({});
  const editNotes = useCallback((code, fn) => setNotes((all) => {
    const next = { ...all, [code]: fn(all[code] || []) };
    try { window.localStorage.setItem(NOTES_KEY, JSON.stringify(next)); } catch { /* storage unavailable: notes last until reload */ }
    return next;
  }), []);
  const [consentPulse, setConsentPulse] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const readPref = (k, d) => { try { const v = window.localStorage.getItem(k); return v === null ? d : v === "1"; } catch { return d; } };
  const [shortcutsOn, setShortcutsOnRaw] = useState(() => readPref("porchlight.shortcuts", true));
  const [reduceMotion, setReduceMotionRaw] = useState(() => readPref("porchlight.still", false));
  const savePref = (k, v) => { try { window.localStorage.setItem(k, v ? "1" : "0"); } catch { /* storage unavailable */ } };
  const setShortcutsOn = (v) => { setShortcutsOnRaw(v); savePref("porchlight.shortcuts", v); if (!v) setHelpOpen(false); };
  const setReduceMotion = (v) => { setReduceMotionRaw(v); savePref("porchlight.still", v); };

  const scrollRef = useRef(null);
  const seedCache = useRef({});
  const consentRef = useRef(null);
  const searchRef = useRef(null);
  const offline = mode === "offline";
  const phone = useMedia("(max-width: 767px)");

  /* ---------- data ---------- */
  const withCleared = useCallback((list) => list.map((c) => (cleared[c.code] ? { ...c, ...cleared[c.code] } : c)), [cleared]);
  const allClients = useMemo(() => {
    if (mode === "empty") return [...accepted];
    const base = [...SEED_ACTIVE, ...STABLE_GENERATED];
    return withCleared(mode === "rush" ? [...base, ...RUSH_GENERATED, ...accepted] : [...base, ...accepted]);
  }, [mode, accepted, withCleared]);
  const byCode = useMemo(() => Object.fromEntries(allClients.map((c) => [c.code, c])), [allClients]);
  const modeCounts = useMemo(() => {
    const base = withCleared([...SEED_ACTIVE, ...STABLE_GENERATED, ...accepted]);
    return { normal: base.filter(inUrgent).length, rush: [...base, ...withCleared(RUSH_GENERATED)].filter(inUrgent).length };
  }, [accepted, withCleared]);
  const selected = selectedCode ? byCode[selectedCode] : null;
  const openedIntake = route.intake ? intakes.find((x) => x.code === route.intake) || null : null;

  const getState = useCallback(
    (c) => {
      if (store[c.code]) return store[c.code];
      if (!seedCache.current[c.code]) seedCache.current[c.code] = seedState(c);
      return seedCache.current[c.code];
    },
    [store]
  );
  const update = useCallback((c, fn) => {
    setStore((s) => {
      const cur = s[c.code] || seedCache.current[c.code] || (seedCache.current[c.code] = seedState(c));
      return { ...s, [c.code]: fn(cur) };
    });
  }, []);

  const dropToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  /* action is optional: { label, run }. A toast with a button times itself, see Toast. */
  const toast = useCallback((msg, tone = "default", action) => {
    const id = nextId();
    setToasts((t) => [...t, { id, msg, tone, action }]);
    if (!action) setTimeout(() => dropToast(id), 3800);
  }, [dropToast]);

  const addEntry = useCallback(
    (c, entry) => {
      const e = { id: nextId(), ts: new Date(), author: ME.name, status: offline ? "pending" : "synced", fresh: true, ...entry };
      update(c, (s) => ({ ...s, timeline: [e, ...s.timeline] }));
    },
    [offline, update]
  );

  /* ---------- drafts ---------- */
  const [undoN, setUndoN] = useState(0); // reloads an open Contact panel when Undo brings a draft back
  const focusContact = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!document.querySelector('[role="dialog"]')) document.querySelector("[data-contact-button]")?.focus();
  }));
  const saveDraft = (c, draft) => {
    if (!draft && !getState(c).draft) return;
    update(c, (s) => ({ ...s, draft }));
    /* One draft per person, so a new one takes the place of the one Undo was holding. */
    if (draft) setToasts((t) => (t.some((x) => x.action?.code === c.code) ? t.filter((x) => x.action?.code !== c.code) : t));
  };
  const discardDraft = (c) => {
    const draft = getState(c).draft;
    if (!draft) return;
    update(c, (s) => ({ ...s, draft: null }));
    setDrawer(null);
    toast("Draft discarded.", "default", {
      label: "Undo",
      code: c.code,
      run: () => { update(c, (s) => ({ ...s, draft })); setUndoN((n) => n + 1); focusContact(); },
    });
    focusContact();
  };

  /* ---------- lists ---------- */
  const matchesQuery = (c, q) => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return `${c.first} ${c.last} ${c.code} ${c.issue} ${stakesOf(c) || ""} ${c.programs.join(" ")}`.toLowerCase().includes(s);
  };
  const lastContactH = useCallback(
    (c) => {
      const e = getState(c).timeline.find((x) => x.type === "contact" || x.type === "message");
      return e ? (Date.now() - e.ts.getTime()) / 3600000 : Infinity;
    },
    [getState]
  );
  const comparator = useCallback(
    (fallback) =>
      sortMode === "due" ? sortByDueNext : sortMode === "contact" ? (a, b) => lastContactH(b) - lastContactH(a) || sortQueue(a, b) : fallback,
    [sortMode, lastContactH]
  );
  /* Everyone, split across the three tabs. Tab numbers, Filter counts and Reports all read from here. */
  const byTab = useMemo(
    () => ({
      urgent: allClients.filter(inUrgent).sort(riskFirst(comparator(sortQueue))),
      week: allClients.filter(inWeek).sort(riskFirst(comparator(sortByUrgency))),
      stable: allClients.filter(inStable).sort((a, b) => a.sort - b.sort),
    }),
    [allClients, comparator]
  );
  const counts = useMemo(() => ({ urgent: byTab.urgent.length, week: byTab.week.length, stable: byTab.stable.length }), [byTab]);
  const filtered = useMemo(() => byTab[tab].filter((c) => matchesFilter(c, filter)), [byTab, tab, filter]);
  const upNext = useMemo(() => [...byTab.week].sort(riskFirst((a, b) => a.sort - b.sort)).slice(0, 5), [byTab]);
  const rowNote = (c) => (sortMode === "contact" && c.tier !== "stable" ? fmtAgo(lastContactH(c)) : undefined);
  const flagCounts = useMemo(() => {
    const o = {};
    allClients.forEach((c) => { if (c.tier !== "stable") o[c.pillar] = (o[c.pillar] || 0) + 1; });
    return o;
  }, [allClients]);

  const pendingCount = useMemo(
    () => Object.values(store).reduce((n, s) => n + s.timeline.filter((e) => e.status === "pending").length, 0),
    [store]
  );

  /* ---------- navigation ---------- */
  const routeRef = useRef(route);
  routeRef.current = route;
  const restore = useRef(null); // { top, focus } to put back after the next render
  const saveScroll = () => {
    try { window.history.replaceState({ ...window.history.state, top: scrollRef.current?.scrollTop || 0 }, ""); } catch { /* history unavailable */ }
  };
  const navigate = useCallback((patch, { replace = false } = {}) => {
    const cur = routeRef.current;
    const next = cleanRoute({ ...cur, ...patch });
    const url = routeUrl(next);
    if (url !== routeUrl(cur)) {
      try {
        if (replace) window.history.replaceState(window.history.state, "", url);
        else { saveScroll(); window.history.pushState({ fromList: cur.view === "caseload" && !cur.code, fromIntakes: cur.view === "intakes" && !cur.intake }, "", url); }
      } catch { /* history unavailable, such as inside a sandboxed preview */ }
    }
    restore.current = { top: 0 };
    routeRef.current = next;
    setRoute(next);
  }, []);
  useEffect(() => {
    const onPop = (e) => {
      const from = routeRef.current.code || routeRef.current.intake;
      const next = readRoute();
      restore.current = { top: e.state?.top || 0, focus: from && !next.code && !next.intake ? from : null };
      setDrawer(null);
      setFilterOpen(null);
      setRoute(next);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useLayoutEffect(() => {
    const r = restore.current;
    if (!r) return;
    restore.current = null;
    scrollRef.current?.scrollTo({ top: r.top });
    if (r.focus) document.querySelector(`main [data-case-row="${r.focus}"], main [data-intake-row="${r.focus}"]`)?.focus({ preventScroll: true });
  }, [route]);

  const openClient = (code) => navigate({ view: "caseload", code });
  const backToCaseload = () => {
    setDrawer(null);
    if (window.history.state?.fromList) { window.history.back(); return; }
    const from = selectedCode;
    navigate({ view: "caseload", code: null });
    if (from) restore.current = { top: 0, focus: from };
  };
  const goView = (v) => {
    setQuery("");
    setDrawer(null);
    navigate({ view: v, code: null, intake: null });
  };
  const openIntake = (code) => navigate({ view: "intakes", intake: code });
  const backToIntakes = () => {
    setDrawer(null);
    if (window.history.state?.fromIntakes) { window.history.back(); return; }
    const from = route.intake;
    navigate({ intake: null });
    restore.current = { top: 0, focus: from };
  };
  /* Real links, so opening in a new tab works. A plain click stays in the app. */
  const linkTo = (v) => ({
    href: routeUrl(cleanRoute(v === "caseload" ? { ...route, view: v, code: null } : { view: v })),
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      goView(v);
    },
  });
  const selectTab = (id, viaKeys) => {
    setQuery("");
    navigate({ tab: id }, { replace: viaKeys });
  };
  const applyFilter = (f) => {
    setFilterOpen(null);
    setQuery("");
    setShownN(FIRST_SHOWN);
    navigate(f);
  };
  const clearFilter = () => {
    applyFilter(NO_FILTER);
    requestAnimationFrame(() => document.querySelector("[data-filter-button]")?.focus());
  };
  const openFilter = () => {
    if (!allClients.length) return;
    if (view !== "caseload" || selectedCode) navigate({ view: "caseload", code: null });
    setQuery("");
    setFilterOpen("search");
  };

  useEffect(() => {
    if (selectedCode && !byCode[selectedCode]) navigate({ code: null }, { replace: true });
  }, [byCode, selectedCode, navigate]);

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (drawer || helpOpen) return;
        if (filterOpen) setFilterOpen(null);
        else openFilter();
        return;
      }
      const tag = (e.target.tagName || "").toLowerCase();
      const typing = ["input", "textarea", "select"].includes(tag) || e.target.isContentEditable;
      if (e.key === "Escape") {
        if (helpOpen) setHelpOpen(false);
        else if (filterOpen) setFilterOpen(null);
        else if (drawer) setDrawer(null);
        else if (selectedCode && !typing) backToCaseload();
        else if (openedIntake && !typing) backToIntakes();
        return;
      }
      if (typing || drawer || filterOpen || e.metaKey || e.ctrlKey || e.altKey || !shortcutsOn) return;
      const key = e.key.toLowerCase();
      if (e.key === "?") {
        e.preventDefault();
        setHelpOpen((o) => !o);
        return;
      }
      if (helpOpen) return;
      if (e.key === "/") {
        e.preventDefault();
        /* Desktop has the field on Caseload. Phones and tablets have the Search screen. */
        if (window.matchMedia("(min-width: 1280px)").matches) {
          if (view !== "caseload" || selectedCode) goView("caseload");
          requestAnimationFrame(() => searchRef.current?.focus());
        } else goView("search");
        return;
      }
      if ((key === "j" || key === "k") && view === "caseload" && !selectedCode) {
        const rows = [...document.querySelectorAll("main [data-case-row]")];
        if (!rows.length) return;
        e.preventDefault();
        const i = rows.indexOf(document.activeElement);
        const next = i < 0 ? 0 : key === "j" ? Math.min(rows.length - 1, i + 1) : Math.max(0, i - 1);
        rows[next].focus();
        rows[next].scrollIntoView({ block: "nearest" });
        return;
      }
      if (key === "c") {
        if (selectedCode) {
          e.preventDefault();
          setDrawer({ type: "contact" });
        } else if (view === "caseload" && document.activeElement?.dataset?.caseRow) {
          e.preventDefault();
          openClient(document.activeElement.dataset.caseRow);
          setDrawer({ type: "contact" });
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filterOpen, drawer, view, selectedCode, shortcutsOn, helpOpen, route, allClients]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- actions ---------- */
  const changeMode = (next) => {
    if (next === mode) return;
    if (mode === "offline" && pendingCount > 0) {
      setStore((s) => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, { ...v, timeline: v.timeline.map((e) => ({ ...e, status: "synced" })) }])));
      toast(`Back online. Synced ${pendingCount} queued ${pendingCount === 1 ? "change" : "changes"}.`, "success");
    }
    setShownN(FIRST_SHOWN);
    setDrawer(null);
    setMode(next);
    setQuery("");
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: 0 }));
  };

  const acceptIntake = (it) => {
    if (openedIntake) backToIntakes();
    setIntakes((list) => list.filter((x) => x.code !== it.code));
    setAccepted((list) => [
      ...list,
      {
        ...it, tier: "week",
        issue: it.stakes === "Safety at risk" ? "Safety plan intake" : it.stakes === "Housing at risk" ? "Housing placement intake" : "Intake assessment",
        due: it.stakes === "Safety at risk" ? "20h left" : "2d left", sort: it.stakes === "Safety at risk" ? 20 : 48,
        programs: [it.program], enrolled: "Nov 2026",
        legal: false, releaseVerified: false, support: [],
        timeline: [{ ago: 1, type: "system", title: "Accepted to caseload", body: `${it.source}. Intake assessment due within 48 hours.`, author: ME.name }],
      },
    ]);
    toast(`${shortName(it)} added to ${it.stakes ? "Urgent" : "This week"}.`, "success");
  };

  const routeIntake = (it, cm) => {
    setDrawer(null);
    if (openedIntake) backToIntakes();
    setIntakes((list) => list.filter((x) => x.code !== it.code));
    toast(`${shortName(it)} routed to ${cm.name}.`, "success");
  };

  const jumpToConsent = () => {
    setDrawer(null);
    setTimeout(() => {
      consentRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      setConsentPulse(true);
      setTimeout(() => setConsentPulse(false), 1800);
    }, 120);
  };

  /* Tab title follows the screen (A11Y-12). Case detail shows the case ID, never the client's name,
     so a shared screen or browser history doesn't expose who is on the caseload. */
  useEffect(() => {
    const screen = view === "caseload" && selected ? `Case #${selected.code}` : view === "intakes" && openedIntake ? `Intake #${openedIntake.code}` : VIEW_TITLES[view] || "Caseload";
    document.title = `Porchlight - ${screen}`;
  }, [view, selected, openedIntake]);

  /* ---------- render helpers ---------- */
  const navItems = [
    { id: "caseload", label: "Caseload", Icon: LayoutGrid },
    { id: "intakes", label: "Intakes", Icon: Inbox, badge: intakes.length },
    { id: "reports", label: "Reports", Icon: BarChart3 },
    { id: "search", label: "Search", Icon: Search },
  ];
  const navName = (n) => (n.badge ? `${n.label}, ${n.badge} new` : n.label);
  const demo = (place) => <DemoMenu place={place} mode={mode} counts={modeCounts} onMode={changeMode} onDesign={() => goView("design")} />;
  const account = (place) => <AccountMenu place={place} onSettings={() => goView("settings")} onShortcuts={() => setHelpOpen(true)} />;

  const searching = query.trim().length > 0;
  const limit = tab === "urgent" && mode !== "rush" ? Infinity : shownN[tab];
  const visible = filtered.slice(0, limit);
  const leftN = filtered.length - visible.length;
  const upNextOn = tab === "urgent" && !searching && upNext.length > 0;
  const chip = filter.program || (filter.area && PILLAR_BY_ID[filter.area].short);

  /* Search ignores the tab and the filter. The desktop field and the Search screen share this. */
  const searchResults = (q, onClear) => {
    const groups = TABS.map((t) => ({ t, list: byTab[t.id].filter((c) => matchesQuery(c, q)) })).filter((g) => g.list.length);
    const total = groups.reduce((n, g) => n + g.list.length, 0);
    return (
      <section aria-label="Search results">
        <p className="sr-only" aria-live="polite">{people(total)} found</p>
        {groups.map(({ t, list }) => (
          <React.Fragment key={t.id}>
            <h2 className="lt-group">{t.label}<span>{list.length}</span></h2>
            <CaseList people={list} store={store} onOpen={openClient} note={rowNote} />
          </React.Fragment>
        ))}
        {total === 0 && (
          <div className="lt-empty">
            <h2>No matches</h2>
            <p>No one matches “{q.trim()}”.</p>
            <div className="lt-empty-actions"><button type="button" className="lt-btn lt-ring" onClick={onClear}>Clear search</button></div>
          </div>
        )}
      </section>
    );
  };

  return (
    <div className={cx("font-ui lt-app flex w-full overflow-hidden bg-[color:var(--page)] text-[color:var(--ink)] antialiased", reduceMotion && "lr-still")} data-drawer={drawer ? drawer.type : undefined}>
      <GlobalStyles />
      <a href="#lt-main" className="lt-skip" onClick={(e) => { e.preventDefault(); scrollRef.current?.focus(); }}>Skip to content</a>

      {/* ---------------- Tablet rail and desktop sidebar ---------------- */}
      <aside className="lt-side">
        <a {...linkTo("caseload")} className="lt-mark lt-ring" aria-label="Porchlight, go to Caseload" translate="no">
          <span className="lt-side-short">P</span><span className="lt-side-full"><PorchlightMark /></span>
        </a>
        <span className="lt-side-sub lt-side-full" translate="no">Demo</span>
        <nav className="lt-side-nav" aria-label="Primary">
          {navItems.map((n) => (
            <a key={n.id} {...linkTo(n.id)} data-nav={n.id} data-tip={n.label} aria-label={navName(n)} aria-current={view === n.id ? "page" : undefined} className="lt-ring lt-tip">
              <span className="lt-ico"><n.Icon aria-hidden="true" />{n.badge > 0 && <span className="lt-badge">{n.badge}</span>}</span>
              <span className="lt-side-label">{n.label}</span>
              {n.badge > 0 && <span className="lt-side-count">{n.badge}</span>}
            </a>
          ))}
        </nav>
        <div className="lt-side-end">
          <ThemeToggle place="side" />
          {demo("side")}
          {account("side")}
        </div>
      </aside>

      {/* ---------------- Main ---------------- */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="lt-top">
          <a {...linkTo("caseload")} className="lt-mark lt-ring" aria-label="Porchlight, go to Caseload" translate="no"><PorchlightMark /></a>
          <div className="lt-top-right">
            <ThemeToggle place="top" />
            {demo("top")}
            {account("top")}
          </div>
        </header>

        {offline && (
          <div role="status" className="lt-offline flex flex-wrap items-start gap-x-3 border-b border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--c-efeef5)] px-4 py-1.5 text-sm text-[color:var(--ink)] md:px-7">
            <CloudOff className="mt-2 h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 flex-1 basis-60 py-[5px]">You’re offline. Notes and messages will sync when you reconnect. Transfers and consent changes are paused.</span>
            <button onClick={() => toast("Still offline. We’ll retry automatically.")} className="lt-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-md font-semibold text-[color:var(--ink)] hover:underline max-md:ml-7 lg:min-h-[32px]">
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Retry sync
            </button>
          </div>
        )}

        <main id="lt-main" tabIndex={-1} ref={scrollRef} className="flex-1 overflow-y-auto outline-none">
          {/* ================= Caseload ================= */}
          {view === "caseload" && !selected && (
            <div className="lt-home">
              <div className="lt-title">
                <h1 className="lt-h1">Caseload</h1>
                <span className="lt-date">{new Date().toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</span>
                <div className="lt-search">
                  <Search aria-hidden="true" />
                  <input
                    ref={searchRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); if (query) setQuery(""); else e.currentTarget.blur(); } }}
                    placeholder="Search everyone…"
                    aria-label="Search everyone"
                    autoComplete="off"
                    spellCheck={false}
                  />
                  {query ? (
                    <button type="button" className="lt-x lt-ring" onClick={() => { setQuery(""); searchRef.current?.focus(); }} aria-label="Clear search"><X aria-hidden="true" /></button>
                  ) : (
                    <Kbd>/</Kbd>
                  )}
                </div>
              </div>

              {allClients.length === 0 ? (
                <div className="lt-empty">
                  {searching ? (
                    searchResults(query, () => setQuery(""))
                  ) : (
                    <>
                      <h2>No one here yet</h2>
                      <p>People show up here once you accept their intake.</p>
                      <div className="lt-empty-actions">
                        {intakes.length > 0 && <button type="button" className="lt-btn lt-ring" data-main="" onClick={() => goView("intakes")}>Review intakes</button>}
                        <button type="button" className="lt-btn lt-ring" onClick={() => changeMode("normal")}>Load sample caseload</button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="lt-cols" data-upnext={upNextOn ? "" : undefined}>
                  <div className="min-w-0">
                    <div className="lt-bar">
                      <CaseTabs tab={tab} counts={counts} onSelect={selectTab} panelId="lt-panel" />
                      <div className="lt-tools">
                        <SortMenu value={sortMode} onChange={setSortMode} />
                        <FilterButton
                          open={!!filterOpen}
                          searchFirst={filterOpen === "search"}
                          onOpen={() => setFilterOpen("open")}
                          onClose={() => setFilterOpen(null)}
                          tab={tab}
                          list={byTab[tab]}
                          value={filter}
                          onApply={applyFilter}
                        />
                      </div>
                    </div>

                    {searching ? searchResults(query, () => { setQuery(""); searchRef.current?.focus(); }) : (
                      <div role="tabpanel" id="lt-panel" aria-labelledby={`lt-tab-${tab}`}>
                        <h2 className="sr-only">{TABS.find((t) => t.id === tab).label}</h2>
                        {mode === "rush" && tab === "urgent" && filtered.length > 0 && (
                          <div className="lt-next">
                            <h3>Next {Math.min(10, filtered.length)}</h3>
                            <button type="button" className="lt-btn lt-ring" onClick={() => toast("Backup request sent to your supervisor.", "success")}><UserPlus aria-hidden="true" /> Get backup</button>
                          </div>
                        )}
                        {hasFilter(filter) && (
                          <div className="lt-chips">
                            {chip && (
                              <button type="button" className="lt-chip lt-ring" onClick={() => { navigate({ area: null, program: null }); requestAnimationFrame(() => document.querySelector("[data-filter-button]")?.focus()); }} aria-label={`Remove filter ${chip}`}>
                                {chip} <X aria-hidden="true" />
                              </button>
                            )}
                            {filter.due && (
                              <button type="button" className="lt-chip lt-ring" onClick={() => { navigate({ due: null }); requestAnimationFrame(() => document.querySelector("[data-filter-button]")?.focus()); }} aria-label={`Remove filter ${BAND[filter.due].label}`}>
                                {BAND[filter.due].label} <X aria-hidden="true" />
                              </button>
                            )}
                            <span className="lt-of" aria-live="polite">{filtered.length} of {counts[tab]}</span>
                          </div>
                        )}
                        {filtered.length > 0 ? (
                          <CaseList people={visible} store={store} onOpen={openClient} note={rowNote} />
                        ) : hasFilter(filter) && counts[tab] > 0 ? (
                          <div className="lt-empty">
                            <h3>No matches</h3>
                            <div className="lt-empty-actions"><button type="button" className="lt-btn lt-ring" onClick={clearFilter}>Clear filter</button></div>
                          </div>
                        ) : tab === "urgent" ? (
                          <div className="lt-empty">
                            <h3>All clear</h3>
                            <p>No one is urgent right now.</p>
                            <div className="lt-empty-actions"><button type="button" className="lt-btn lt-ring" data-main="" onClick={() => selectTab("week")}>See this week</button></div>
                          </div>
                        ) : (
                          <div className="lt-empty"><h3>{tab === "week" ? "Nothing due this week" : "No one is stable yet"}</h3></div>
                        )}
                        {leftN > 0 && (
                          <div className="lt-more">
                            <button type="button" className="lt-btn lt-ring" onClick={() => setShownN((s) => ({ ...s, [tab]: s[tab] + 12 }))}>Show {Math.min(12, leftN)} more</button>
                            <span className="lt-left">{leftN} left</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {upNextOn && (
                    <section className="lt-upnext" aria-labelledby="lt-upnext-title">
                      <div className="lt-upnext-head">
                        <h2 id="lt-upnext-title">Up next</h2>
                        <a href={routeUrl(cleanRoute({ ...route, tab: "week" }))} className="lt-seeall lt-ring" aria-label="See all, open This week" onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); selectTab("week"); }}><span>See all</span> <ArrowRight aria-hidden="true" /></a>
                      </div>
                      <ul>
                        {upNext.map((c) => (
                          <li key={c.code}>
                            <button type="button" className="lt-up lt-ring" data-up-next={c.code} onClick={() => openClient(c.code)}>
                              <span><span className="lt-up-name">{shortName(c)}</span><span className="lt-up-time">{c.due}</span></span>
                              <span className="lt-up-issue" data-risk={stakesOf(c) ? "" : undefined}>{stakesOf(c) || c.issue}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              )}
            </div>
          )}

          {!(view === "caseload" && !selected) && (
          <div className="mx-auto max-w-[1080px] px-4 pb-28 pt-4 md:px-8 md:pb-16 md:pt-6">
            {/* ================= Client profile ================= */}
            {view === "caseload" && selected && (() => {
              const c = selected;
              const st = getState(c);
              const t = BAND[bandOf(c)];
              const stakes = stakesOf(c);
              const issueLine = (
                <span className="inline-flex flex-wrap items-center gap-2 text-sm text-[color:var(--ink)]">
                  <span className={cx("flex h-6 w-6 items-center justify-center rounded", t.box)}><t.Icon className="h-4 w-4" aria-hidden="true" /></span>
                  {c.issue}
                  <DueChip c={c} />
                </span>
              );
              return (
                <div className="lr-fade">
                  <div className="flex items-center justify-between">
                    <button onClick={backToCaseload} aria-keyshortcuts="Escape" className="inline-flex items-center gap-2 lr-b3 text-[color:var(--ink)] hover:text-[color:var(--night)]">
                      <ArrowLeft className="h-4 w-4" /> Back to caseload
                    </button>
                    <span className={cx("hidden items-center gap-3 text-xs text-[color:var(--c-40404b)]", shortcutsOn && "md:flex")} aria-hidden="true">
                      <span className="flex items-center gap-1"><Kbd>C</Kbd> contact</span>
                      <span className="flex items-center gap-1"><Kbd>esc</Kbd> back</span>
                    </span>
                  </div>

                  <div className="mt-4 border-y border-[color:rgba(var(--ch-ink-c),0.12)] py-6">
                    <div className="flex items-start gap-4 lg:items-center">
                      <Avatar c={c} size="xl" />
                      <div className="flex min-w-0 flex-1 flex-col items-start justify-between gap-0.5 lg:flex-row lg:items-center lg:gap-4">
                        <div className="min-w-0">
                          <h1 className="lr-h1 text-[color:var(--night)]">{fullName(c)}</h1>
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[color:var(--ink)]">
                            <span className="tabular-nums">#{c.code}</span>
                            <span className="hidden h-4 w-px bg-[color:var(--c-c3c2d1)] sm:block" />
                            <span className="hidden sm:inline">Enrolled {c.enrolled}</span>
                            {c.contactPref && (
                              <>
                                <span className="h-4 w-px bg-[color:var(--c-c3c2d1)]" />
                                <span data-contact-pref>{prefLabel(c.contactPref)}</span>
                              </>
                            )}
                          </p>
                        </div>
                        <MyNotesLink notes={notes[c.code] || []} onOpen={() => setDrawer({ type: "notes" })} />
                      </div>
                    </div>
                    <div>
                      {c.tier !== "stable" && !stakes && <div className="mt-4">{issueLine}</div>}
                      {/* Every risk about this person lives in this one box, right under the name. */}
                      {((stakes && c.tier !== "stable") || c.safetyNote) ? (
                        <CaseTop>
                          <RiskBox title={stakes || "Safety note"} time={stakes ? c.due : null} note={c.safetyNote} next={c.nextStep}>
                            {stakes && <p><b>{RISK_REASON[c.issue]}</b></p>}
                            {survivorMarked(c) && <SurvivorMarker />}
                            {(c.more || []).filter((m) => stakesOf(m)).map((m) => (
                              <p key={m.issue} className="lt-risk-also" data-risk-also><b>Also {stakesOf(m).toLowerCase()}</b> - {RISK_REASON[m.issue]}, {m.due}</p>
                            ))}
                          </RiskBox>
                        </CaseTop>
                      ) : c.nextStep && (
                        <CaseTop><NextStep text={c.nextStep} alone /></CaseTop>
                      )}
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <Btn variant="primary" className="lt-main-act min-h-[44px]" data-contact-button title={st.draft ? `Finish ${draftWord(st.draft)} (C)` : `Contact ${c.first} (C)`} aria-keyshortcuts="C" onClick={() => setDrawer({ type: "contact" })}>
                          {st.draft ? <><PencilLine className="h-4 w-4" /> Finish {draftWord(st.draft)}</> : <><MessageSquare className="h-4 w-4" /> Contact {c.first}</>}
                        </Btn>
                        <Btn variant="secondary" className="min-h-[44px]" onClick={() => setDrawer({ type: "transfer", preset: isTopPriority(c) ? "handoff" : undefined })} disabled={!!st.transferTo}>
                          <ArrowLeftRight className="h-4 w-4" /> {st.transferTo ? "Transfer requested" : "Transfer"}
                        </Btn>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {c.legal ? (
                        <span title={`A Legal Aid attorney is assigned for ${(c.legalReason || "a legal matter").toLowerCase()}. The program pays, ${c.first} doesn’t.`} className="inline-flex items-center gap-1.5 rounded-[14px] border border-[color:color-mix(in_srgb,var(--night)_20.0%,transparent)] bg-[color:var(--c-e9ebf6)] px-3 py-1 text-xs font-semibold text-[color:var(--night)]">
                          <Scale className="h-4 w-4 shrink-0" /> Legal Aid counsel&nbsp;- {c.legalReason || "Legal matter"}&nbsp;- Covered by the program
                        </span>
                      ) : st.legalReferral ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--card)] px-3 py-1 text-xs font-semibold text-[color:var(--c-40404b)]">
                          <Clock className="h-4 w-4" /> Legal Aid referral pending
                        </span>
                      ) : (
                        <button
                          onClick={() => { update(c, (s) => ({ ...s, legalReferral: true })); addEntry(c, { type: "legal", title: "Referred to Legal Aid", body: "Referral sent for a counsel intake. Covered by the program if accepted." }); toast("Referral sent to Legal Aid.", "success"); }}
                          className="inline-flex items-center gap-1.5 rounded-[14px] border border-dashed border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--card)] px-3 py-1 text-xs font-semibold text-[color:var(--c-40404b)] hover:border-[color:color-mix(in_srgb,var(--night)_40.0%,transparent)] hover:text-[color:var(--night)]"
                        >
                          <Scale className="h-4 w-4" /> No counsel assigned&nbsp;- Refer to Legal Aid
                        </button>
                      )}
                      <span className="basis-full" aria-hidden="true" />
                      {c.programs.map((pr) => {
                        const p = programPillar(pr);
                        const inCtx = filter.program ? filter.program === pr : !!filter.area && p?.id === filter.area;
                        return (
                          <span
                            key={pr}
                            title={p?.name}
                            className={cx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold", inCtx ? "border-[color:var(--night)] bg-[color:var(--amber)] text-[color:var(--ink-on-amber)]" : "border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] text-[color:var(--ink)]")}
                          >
                            {p && <p.Icon className="h-4 w-4" />} {pr}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {st.transferTo && (
                    <div className="mt-4 flex items-center gap-2 rounded-md border border-[color:rgba(var(--ch-ink-c),0.22)] bg-[color:var(--page)] px-4 py-2.5 text-sm text-[color:var(--ink)]">
                      <ArrowLeftRight className="h-4 w-4" /> Transfer to {st.transferTo} is waiting for their acceptance. {c.first} stays with you until then.
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <section className="rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] p-6 lg:col-span-2">
                      <div className="mb-5 flex items-center justify-between">
                        <h2 className="lr-h3 text-[color:var(--ink)]">Activity timeline</h2>
                        <button onClick={() => setDrawer({ type: "contact" })} className="text-sm font-semibold text-[color:var(--night)] hover:underline">+ Message or log a call</button>
                      </div>
                      <Timeline entries={st.timeline} />
                    </section>

                    <div className="space-y-6">
                      <SupportCircleCard
                        client={c}
                        state={st}
                        offline={offline}
                        cardRef={consentRef}
                        highlight={consentPulse}
                        onShare={(name) => setDrawer({ type: "contact", preset: name })}
                        onVerify={(v) => {
                          update(c, (s) => ({ ...s, releaseVerified: v }));
                          addEntry(c, v
                            ? { type: "consent", title: "Legal release verified", body: "Form R-7 reviewed. Support circle updates are now allowed within the listed scopes." }
                            : { type: "consent", title: "Release marked unverified", body: "Support circle updates are blocked until the release is verified again." });
                          toast(v ? "Release verified. Support circle unlocked." : "Support circle updates blocked.", v ? "success" : "default");
                        }}
                      />
                      <section className="rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] p-5 text-sm">
                        <p className="lr-b3 text-[color:var(--c-40404b)]">Case details</p>
                        <dl className="mt-3 space-y-2">
                          <div className="flex justify-between"><dt className="text-[color:var(--c-40404b)]">Area</dt><dd className="font-semibold">{PILLAR_BY_ID[c.pillar].name}</dd></div>
                          <div className="flex justify-between"><dt className="text-[color:var(--c-40404b)]">Case manager</dt><dd className="font-semibold">{ME.name}</dd></div>
                          <div className="flex justify-between"><dt className="text-[color:var(--c-40404b)]">Status</dt><dd className="font-semibold">{st.transferTo ? "Transfer pending" : "Active"}</dd></div>
                          <div className="flex justify-between gap-3"><dt className="text-[color:var(--c-40404b)]">Priority</dt><dd className="text-right font-semibold">{isTopPriority(c) ? "Urgent" : c.tier === "stable" ? "Stable" : t.label}</dd></div>
                          <div className="flex justify-between"><dt className="text-[color:var(--c-40404b)]">Enrolled</dt><dd className="font-semibold">{c.enrolled}</dd></div>
                          <div className="flex justify-between"><dt className="text-[color:var(--c-40404b)]">Contact</dt><dd className="font-semibold">{c.contactPref || "Any"}</dd></div>
                        </dl>
                      </section>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ================= Intakes ================= */}
            {view === "intakes" && openedIntake && (
              <IntakePage it={openedIntake} onBack={backToIntakes} onAccept={() => acceptIntake(openedIntake)} onRoute={() => setDrawer({ type: "route" })} />
            )}
            {view === "intakes" && !openedIntake && (
              <div className="lr-fade">
                <h1 className="lr-h1 text-[color:var(--night)]">Intakes</h1>
                {!phone && <p className="lr-b2 mt-1 text-[color:var(--c-40404b)]">New referrals waiting on a case manager. People at risk first, then newest.</p>}
                {intakes.length === 0 ? (
                  <div className="mt-10 flex flex-col items-center text-center">
                    <CheckCircle2 className="h-8 w-8 text-[color:var(--night)]" />
                    <p className="mt-3 text-sm font-semibold">All caught up</p>
                    <p className="text-sm text-[color:var(--c-40404b)]">Accepted referrals are on your caseload.</p>
                    <Btn variant="secondary" className="mt-4" onClick={() => goView("caseload")}>Go to caseload</Btn>
                  </div>
                ) : phone ? (
                  <div className="mt-5"><IntakeList list={byIntakeRisk(intakes)} onOpen={openIntake} /></div>
                ) : (
                  <ul className="mt-5 space-y-2.5">
                    {byIntakeRisk(intakes).map((it) => (
                      <IntakeCard key={it.code} it={it} onAccept={() => acceptIntake(it)} onRoute={(cm) => routeIntake(it, cm)} />
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* ================= Reports ================= */}
            {view === "reports" && (
              <div className="lr-fade">
                <p className="lr-b3 text-[color:var(--c-40404b)]">Workload</p>
                <h1 className="lr-h1 text-[color:var(--night)]">Reports</h1>
                <p className="lr-b2 mt-1 text-[color:var(--c-40404b)]">Workload view for {ME.name}</p>
                {(() => {
                  const scope = allClients;
                  const withCircle = scope.filter((c) => c.support.length > 0);
                  const verifiedN = withCircle.filter((c) => getState(c).releaseVerified).length;
                  const tiles = [
                    { label: "Active clients", value: scope.length },
                    { label: "Urgent", value: counts.urgent },
                    { label: "This week", value: counts.week },
                    { label: "Releases verified", value: withCircle.length ? `${verifiedN}/${withCircle.length}` : "0" },
                  ];
                  const max = Math.max(1, ...PILLARS.map((p) => flagCounts[p.id] || 0));
                  return (
                    <>
                      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {tiles.map((tl) => (
                          <div key={tl.label} className="rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] p-4">
                            <p className="text-xs text-[color:var(--c-40404b)]">{tl.label}</p>
                            <p className="mt-1 text-2xl font-semibold tabular-nums text-[color:var(--ink)]">{tl.value}</p>
                          </div>
                        ))}
                      </div>
                      <section className="mt-6 rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] p-6">
                        <h2 className="lr-h3 text-[color:var(--ink)]">Open items by area</h2>
                        <p className="text-sm text-[color:var(--c-40404b)]">Urgent and This week, across the 6 program areas</p>
                        <ul className="mt-5 space-y-3">
                          {PILLARS.map((p) => {
                            const n = flagCounts[p.id] || 0;
                            return (
                              <li key={p.id} className="grid grid-cols-[96px_1fr_32px] items-center gap-3 text-sm sm:grid-cols-[180px_1fr_32px]">
                                <span className="flex items-center gap-2 text-[color:var(--ink)]"><p.Icon className="h-4 w-4 text-[color:var(--c-40404b)]" /> {p.short}</span>
                                <span className="h-2.5 overflow-hidden rounded-full bg-[color:var(--c-efeef5)]">
                                  <span className="block h-full rounded-full bg-[color:var(--night)]" style={{ width: `${(n / max) * 100}%` }} />
                                </span>
                                <span className="text-right tabular-nums text-[color:var(--c-40404b)]">{n}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </section>
                    </>
                  );
                })()}
              </div>
            )}

            {/* ================= Design System ================= */}
            {view === "design" && <DesignSystemView />}

            {/* ================= Settings ================= */}
            {view === "settings" && (
              <SettingsView
                sortMode={sortMode}
                onSort={setSortMode}
                shortcutsOn={shortcutsOn}
                onShortcuts={setShortcutsOn}
                reduceMotion={reduceMotion}
                onReduceMotion={setReduceMotion}
              />
            )}

            {/* ================= Search ================= */}
            {view === "search" && (
              <div className="lr-fade">
                <h1 className="lr-h1 text-[color:var(--night)]">Search</h1>
                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--c-4a4a55)]" />
                  <input
                    autoFocus
                    aria-label="Search everyone"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Name, case ID, issue or program…"
                    className="w-full rounded-lg border border-[color:rgba(var(--ch-ink-c),0.12)] bg-[color:var(--card)] py-3 pl-11 pr-4 text-base focus:border-[color:var(--night)] focus:outline-none focus:ring-2 focus:ring-[color:color-mix(in_srgb,var(--night)_15.0%,transparent)]"
                  />
                </div>
                <p className="mt-2 text-sm text-[color:var(--c-40404b)]">Searches everyone.</p>
                {searchQ.trim() && <div className="mt-4">{searchResults(searchQ, () => setSearchQ(""))}</div>}
              </div>
            )}
          </div>
          )}
        </main>
      </div>

      {/* ---------------- Bottom nav (phones) ---------------- */}
      <nav className="lt-bottom" aria-label="Primary mobile">
        <ul>
          {navItems.map((n) => (
            <li key={n.id}>
              <a {...linkTo(n.id)} aria-label={navName(n)} aria-current={view === n.id ? "page" : undefined} className="lt-ring">
                {view === n.id && <span className="lt-edge" aria-hidden="true" />}
                <span className="lt-ico"><n.Icon aria-hidden="true" />{n.badge > 0 && <span className="lt-badge">{n.badge}</span>}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ---------------- Overlays ---------------- */}
      <div id="lt-overlays" />
      <ShortcutHelp open={helpOpen} on={shortcutsOn} onClose={() => setHelpOpen(false)} />

      {selected && drawer?.type === "contact" && (
        <ContactDrawer
          key={`${drawer.preset || "contact"}-${undoN}`}
          client={selected}
          state={getState(selected)}
          offline={offline}
          preset={drawer.preset}
          onClose={() => setDrawer(null)}
          onJumpToConsent={jumpToConsent}
          onDraft={(d) => saveDraft(selected, d)}
          onDiscard={() => discardDraft(selected)}
          onSend={({ log, logType, outcome, to, channel, body, note, followUp }) => {
            saveDraft(selected, null);
            if (log) {
              const fu2 = followUp ? `\nFollow-up set for ${new Date(followUp + "T12:00:00").toLocaleDateString([], { month: "short", day: "numeric" })}.` : "";
              addEntry(selected, { type: "contact", title: `${logType} with ${to.name}: ${outcome}`, body: body + fu2 });
              if (outcome === "Reached" && selected.tier !== "stable") { setDrawer({ type: "clear" }); return; }
              setDrawer(null);
              toast(offline ? "Saved on this device. It syncs when you reconnect." : `${logType} logged to the timeline.`, offline ? "default" : "success");
              return;
            }
            const fu = followUp ? `\nFollow-up set for ${new Date(followUp + "T12:00:00").toLocaleDateString([], { month: "short", day: "numeric" })}.` : "";
            const internal = note ? `\n\nCare team note: ${note}` : "";
            addEntry(selected, { type: "message", title: `${channel} to ${to.name}`, body: body + internal + fu });
            setDrawer(null);
            toast(offline ? `Queued for ${to.name}. Logged on this device until you reconnect.` : `Sent to ${to.name} and logged to the timeline.`, offline ? "default" : "success");
          }}
        />
      )}
      {selected && drawer?.type === "clear" && (
        <ClearDrawer
          client={selected}
          onClose={() => { setDrawer(null); toast(offline ? "Saved on this device. It syncs when you reconnect." : "Logged to the timeline.", offline ? "default" : "success"); }}
          onClear={() => {
            const c = selected;
            const label = `${thingOf(c)} taken care of`;
            const over = clearedOf(c);
            const after = { ...c, ...over };
            const before = cleared[c.code];
            const eid = nextId();
            setCleared((m) => ({ ...m, [c.code]: over }));
            addEntry(c, { id: eid, type: "system", title: label, body: after.tier === "stable" ? "Nothing else is open." : `Still open: ${stakesOf(after) || after.issue}, ${after.due}.` });
            setDrawer(null);
            const where = tabName(after);
            toast(where === tabName(c) ? `${label}. ${c.first} stays in ${where}.` : `${c.first} moved to ${where}.`, "success", {
              label: "Undo",
              code: `clear-${c.code}`,
              run: () => {
                setCleared((m) => { const n = { ...m }; if (before) n[c.code] = before; else delete n[c.code]; return n; });
                update(c, (s) => ({ ...s, timeline: s.timeline.filter((e) => e.id !== eid) }));
              },
            });
          }}
        />
      )}
      {selected && drawer?.type === "notes" && (() => {
        const code = selected.code;
        const mine = notes[code] || [];
        return (
          <NotesDrawer
            notes={mine}
            draft={noteDrafts[code] || ""}
            onDraft={(v) => setNoteDrafts((d) => ({ ...d, [code]: v }))}
            onClose={() => setDrawer(null)}
            onAdd={(text) => { editNotes(code, (l) => [{ id: nextId(), text, at: Date.now(), done: false }, ...l]); toast("Note added. Only you can see it.", "success"); }}
            onSave={(id, text) => editNotes(code, (l) => l.map((n) => (n.id === id ? { ...n, text, edited: true } : n)))}
            onToggle={(id) => editNotes(code, (l) => l.map((n) => (n.id === id ? { ...n, done: !n.done } : n)))}
            onDelete={(id) => {
              const at = mine.findIndex((n) => n.id === id);
              const gone = mine[at];
              editNotes(code, (l) => l.filter((n) => n.id !== id));
              toast("Note deleted.", "default", { label: "Undo", run: () => editNotes(code, (l) => { const c2 = [...l]; c2.splice(Math.min(at, c2.length), 0, gone); return c2; }) });
            }}
          />
        );
      })()}
      {openedIntake && drawer?.type === "route" && (
        <RouteDrawer it={openedIntake} onClose={() => setDrawer(null)} onRoute={(cm) => routeIntake(openedIntake, cm)} />
      )}
      {selected && drawer?.type === "transfer" && (
        <TransferDrawer
          client={selected}
          offline={offline}
          preset={drawer.preset}
          myNotes={(notes[selected.code] || []).length}
          onClose={() => setDrawer(null)}
          onTransfer={({ to, reason, note, warm }) => {
            update(selected, (s) => ({ ...s, transferTo: to }));
            addEntry(selected, {
              type: "transfer",
              title: `Transfer requested to ${to}`,
              body: `Reason: ${reason}.${warm ? " Warm handoff requested." : ""}${note ? `\n${note}` : ""}`,
            });
            setDrawer(null);
            toast(`Transfer request sent to ${to}.`, "success");
          }}
        />
      )}

      {/* Toasts */}
      <div className="lt-toasts pointer-events-none fixed bottom-24 left-4 right-4 z-[60] flex flex-col gap-2 md:bottom-5 md:left-auto md:right-5 md:w-[360px]" aria-live="polite">
        {toasts.map((t) => <Toast key={t.id} t={t} onDone={dropToast} />)}
      </div>
    </div>
  );
}