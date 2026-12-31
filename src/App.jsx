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
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Brand tokens (LoopRoots Rebrand Guide v.01)                        */
/*  Pine #252E63 · Slate #24242C · Ivory #FFF4DC · Marigold #F4B740      */
/* ------------------------------------------------------------------ */

/* Compiled rules for every custom-value Tailwind class in this file (brand colors, exact sizes).
   Shipped inline so the brand renders even where Tailwind can't generate arbitrary values,
   such as previews that load a fixed Tailwind stylesheet. Regenerate if classes change. */
const BRAND_UTILITIES = String.raw`.left-\[15px\]{left:15px}.z-\[60\]{z-index:60}.h-\[calc\(100\%-24px\)\]{height:calc(100% - 24px)}.min-h-\[44px\]{min-height:44px}.min-w-\[15rem\]{min-width:15rem}.min-w-\[640px\]{min-width:640px}.min-w-\[720px\]{min-width:720px}.max-w-\[1080px\]{max-width:1080px}.max-w-\[460px\]{max-width:460px}.grid-cols-\[120px_repeat\(4\2c minmax\(0\2c 1fr\)\)\]{grid-template-columns:120px repeat(4,minmax(0,1fr))}.grid-cols-\[96px_1fr_32px\]{grid-template-columns:96px 1fr 32px}.divide-\[rgba\(52\2c 52\2c 52\2c 0\.08\)\] > :not([hidden]) ~ :not([hidden]){border-color:rgba(36,36,44,0.08)}.rounded-\[14px\]{border-radius:14px}.border-\[1\.5px\]{border-width:1.5px}.border-\[\#252E63\]{--tw-border-opacity:1;border-color:rgb(37 46 99 / var(--tw-border-opacity, 1))}.border-\[\#252E63\]\/20{border-color:rgb(37 46 99 / 0.2)}.border-\[\#24242C\]{--tw-border-opacity:1;border-color:rgb(36 36 44 / var(--tw-border-opacity, 1))}.border-\[\#CFC8B6\]{--tw-border-opacity:1;border-color:rgb(207 200 182 / var(--tw-border-opacity, 1))}.border-\[\#E9C3B8\]{--tw-border-opacity:1;border-color:rgb(233 195 184 / var(--tw-border-opacity, 1))}.border-\[\#EBC39F\]{--tw-border-opacity:1;border-color:rgb(235 195 159 / var(--tw-border-opacity, 1))}.border-\[\#F1D9A0\]{--tw-border-opacity:1;border-color:rgb(241 217 160 / var(--tw-border-opacity, 1))}.border-\[rgba\(52\2c 52\2c 52\2c 0\.08\)\]{border-color:rgba(36,36,44,0.08)}.border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]{border-color:rgba(36,36,44,0.12)}.border-\[rgba\(52\2c 52\2c 52\2c 0\.22\)\]{border-color:rgba(36,36,44,0.22)}.bg-\[\#252E63\]{--tw-bg-opacity:1;background-color:rgb(37 46 99 / var(--tw-bg-opacity, 1))}.bg-\[\#252E63\]\/\[0\.04\]{background-color:rgb(37 46 99 / 0.04)}.bg-\[\#252E63\]\/\[0\.07\]{background-color:rgb(37 46 99 / 0.07)}.bg-\[\#252E63\]\/\[0\.08\]{background-color:rgb(37 46 99 / 0.08)}.bg-\[\#313B78\]{--tw-bg-opacity:1;background-color:rgb(49 59 120 / var(--tw-bg-opacity, 1))}.bg-\[\#24242C\]{--tw-bg-opacity:1;background-color:rgb(36 36 44 / var(--tw-bg-opacity, 1))}.bg-\[\#24242C\]\/35{background-color:rgb(36 36 44 / 0.35)}.bg-\[\#7C7C88\]{--tw-bg-opacity:1;background-color:rgb(124 124 136 / var(--tw-bg-opacity, 1))}.bg-\[\#943220\]{--tw-bg-opacity:1;background-color:rgb(148 50 32 / var(--tw-bg-opacity, 1))}.bg-\[\#943220\]{--tw-bg-opacity:1;background-color:rgb(148 50 32 / var(--tw-bg-opacity, 1))}.bg-\[\#C9651F\]{--tw-bg-opacity:1;background-color:rgb(201 101 31 / var(--tw-bg-opacity, 1))}.bg-\[\#C9C2B0\]{--tw-bg-opacity:1;background-color:rgb(201 194 176 / var(--tw-bg-opacity, 1))}.bg-\[\#E7E1D0\]{--tw-bg-opacity:1;background-color:rgb(231 225 208 / var(--tw-bg-opacity, 1))}.bg-\[\#E9EBF6\]{--tw-bg-opacity:1;background-color:rgb(233 235 246 / var(--tw-bg-opacity, 1))}.bg-\[\#F4B740\]{--tw-bg-opacity:1;background-color:rgb(244 183 64 / var(--tw-bg-opacity, 1))}.bg-\[\#F4B740\]\/35{background-color:rgb(244 183 64 / 0.35)}.bg-\[\#F0EEE8\]{--tw-bg-opacity:1;background-color:rgb(240 238 232 / var(--tw-bg-opacity, 1))}.bg-\[\#F7C766\]{--tw-bg-opacity:1;background-color:rgb(247 199 102 / var(--tw-bg-opacity, 1))}.bg-\[\#F5F3EE\]{--tw-bg-opacity:1;background-color:rgb(245 243 238 / var(--tw-bg-opacity, 1))}.bg-\[\#F8ECE7\]{--tw-bg-opacity:1;background-color:rgb(248 236 231 / var(--tw-bg-opacity, 1))}.bg-\[\#F9EADC\]{--tw-bg-opacity:1;background-color:rgb(249 234 220 / var(--tw-bg-opacity, 1))}.bg-\[\#FAEBDD\]{--tw-bg-opacity:1;background-color:rgb(250 235 221 / var(--tw-bg-opacity, 1))}.bg-\[\#FBEFCF\]{--tw-bg-opacity:1;background-color:rgb(251 239 207 / var(--tw-bg-opacity, 1))}.bg-\[\#FCF0D2\]{--tw-bg-opacity:1;background-color:rgb(252 240 210 / var(--tw-bg-opacity, 1))}.bg-\[\#FFFBF2\]{--tw-bg-opacity:1;background-color:rgb(255 251 242 / var(--tw-bg-opacity, 1))}.bg-\[rgba\(52\2c 52\2c 52\2c 0\.14\)\]{background-color:rgba(36,36,44,0.14)}.py-\[5px\]{padding-top:5px;padding-bottom:5px}.text-\[22px\]{font-size:22px}.text-\[\#252E63\]{--tw-text-opacity:1;color:rgb(37 46 99 / var(--tw-text-opacity, 1))}.text-\[\#24242C\]{--tw-text-opacity:1;color:rgb(36 36 44 / var(--tw-text-opacity, 1))}.text-\[\#40404B\]{--tw-text-opacity:1;color:rgb(64 64 75 / var(--tw-text-opacity, 1))}.text-\[\#43434E\]{--tw-text-opacity:1;color:rgb(67 67 78 / var(--tw-text-opacity, 1))}.text-\[\#5E4400\]{--tw-text-opacity:1;color:rgb(94 68 0 / var(--tw-text-opacity, 1))}.text-\[\#4A4A55\]{--tw-text-opacity:1;color:rgb(74 74 85 / var(--tw-text-opacity, 1))}.text-\[\#6E2014\]{--tw-text-opacity:1;color:rgb(110 32 20 / var(--tw-text-opacity, 1))}.text-\[\#634700\]{--tw-text-opacity:1;color:rgb(99 71 0 / var(--tw-text-opacity, 1))}.text-\[\#7A380C\]{--tw-text-opacity:1;color:rgb(122 56 12 / var(--tw-text-opacity, 1))}.text-\[\#80240F\]{--tw-text-opacity:1;color:rgb(128 36 15 / var(--tw-text-opacity, 1))}.text-\[\#80240F\]{--tw-text-opacity:1;color:rgb(128 36 15 / var(--tw-text-opacity, 1))}.text-\[\#803205\]{--tw-text-opacity:1;color:rgb(128 50 5 / var(--tw-text-opacity, 1))}.text-\[\#803205\]{--tw-text-opacity:1;color:rgb(128 50 5 / var(--tw-text-opacity, 1))}.text-\[\#F4B740\]{--tw-text-opacity:1;color:rgb(244 183 64 / var(--tw-text-opacity, 1))}.text-\[\#FFF4DC\]{--tw-text-opacity:1;color:rgb(255 244 220 / var(--tw-text-opacity, 1))}.text-\[\#FFF4DC\]\/70{color:rgb(255 244 220 / 0.7)}.text-\[\#FFF4DC\]\/75{color:rgb(255 244 220 / 0.75)}.decoration-\[\#80240F\]\/40{text-decoration-color:rgb(128 36 15 / 0.4)}.accent-\[\#252E63\]{accent-color:#252E63}.shadow-\[0_0_0_3px_rgba\(0\2c 62\2c 7\2c 0\.12\)\]{--tw-shadow:0 0 0 3px rgba(37,46,99,0.12);--tw-shadow-colored:0 0 0 3px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\[0_1px_2px_rgba\(52\2c 52\2c 52\2c 0\.10\)\2c inset_0_-1px_0_rgba\(52\2c 52\2c 52\2c 0\.06\)\]{--tw-shadow:0 1px 2px rgba(36,36,44,0.10),inset 0 -1px 0 rgba(36,36,44,0.06);--tw-shadow-colored:0 1px 2px var(--tw-shadow-color), inset 0 -1px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-\[0_2px_6px_rgba\(0\2c 62\2c 7\2c 0\.22\)\]{--tw-shadow:0 2px 6px rgba(37,46,99,0.22);--tw-shadow-colored:0 2px 6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.ring-\[\#252E63\]{--tw-ring-opacity:1;--tw-ring-color:rgb(37 46 99 / var(--tw-ring-opacity, 1))}.ring-\[\#E9C3B8\]{--tw-ring-opacity:1;--tw-ring-color:rgb(233 195 184 / var(--tw-ring-opacity, 1))}.ring-\[\#EBC39F\]{--tw-ring-opacity:1;--tw-ring-color:rgb(235 195 159 / var(--tw-ring-opacity, 1))}.ring-\[\#F4B740\]{--tw-ring-opacity:1;--tw-ring-color:rgb(244 183 64 / var(--tw-ring-opacity, 1))}.ring-\[\#F1D9A0\]{--tw-ring-opacity:1;--tw-ring-color:rgb(241 217 160 / var(--tw-ring-opacity, 1))}.ring-offset-\[\#252E63\]{--tw-ring-offset-color:#252E63}.ring-offset-\[\#FFFBF2\]{--tw-ring-offset-color:#FFFBF2}.placeholder\:text-\[\#4A4A55\]::placeholder{--tw-text-opacity:1;color:rgb(74 74 85 / var(--tw-text-opacity, 1))}.hover\:border-\[\#252E63\]:hover{--tw-border-opacity:1;border-color:rgb(37 46 99 / var(--tw-border-opacity, 1))}.hover\:border-\[\#252E63\]\/40:hover{border-color:rgb(37 46 99 / 0.4)}.hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]:hover{border-color:rgba(36,36,44,0.12)}.hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.28\)\]:hover{border-color:rgba(36,36,44,0.28)}.hover\:bg-\[\#252E63\]\/\[0\.03\]:hover{background-color:rgb(37 46 99 / 0.03)}.hover\:bg-\[\#313B78\]:hover{--tw-bg-opacity:1;background-color:rgb(49 59 120 / var(--tw-bg-opacity, 1))}.hover\:bg-\[\#F0EEE8\]:hover{--tw-bg-opacity:1;background-color:rgb(240 238 232 / var(--tw-bg-opacity, 1))}.hover\:bg-\[\#F7C766\]:hover{--tw-bg-opacity:1;background-color:rgb(247 199 102 / var(--tw-bg-opacity, 1))}.hover\:bg-\[\#F3F1EC\]:hover{--tw-bg-opacity:1;background-color:rgb(243 241 236 / var(--tw-bg-opacity, 1))}.hover\:text-\[\#252E63\]:hover{--tw-text-opacity:1;color:rgb(37 46 99 / var(--tw-text-opacity, 1))}.hover\:text-\[\#24242C\]:hover{--tw-text-opacity:1;color:rgb(36 36 44 / var(--tw-text-opacity, 1))}.focus\:border-\[\#252E63\]:focus{--tw-border-opacity:1;border-color:rgb(37 46 99 / var(--tw-border-opacity, 1))}.focus\:ring-\[\#252E63\]\/15:focus{--tw-ring-color:rgb(37 46 99 / 0.15)}.focus\:ring-\[\#252E63\]\/20:focus{--tw-ring-color:rgb(37 46 99 / 0.2)}.focus-visible\:ring-\[\#252E63\]:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(37 46 99 / var(--tw-ring-opacity, 1))}.focus-visible\:ring-\[\#F4B740\]:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(244 183 64 / var(--tw-ring-opacity, 1))}.focus-visible\:ring-offset-\[\#252E63\]:focus-visible{--tw-ring-offset-color:#252E63}.focus-visible\:ring-offset-\[\#FFFBF2\]:focus-visible{--tw-ring-offset-color:#FFFBF2}.active\:bg-\[\#1B2250\]:active{--tw-bg-opacity:1;background-color:rgb(27 34 80 / var(--tw-bg-opacity, 1))}.enabled\:hover\:bg-\[\#252E63\]:hover:enabled{--tw-bg-opacity:1;background-color:rgb(37 46 99 / var(--tw-bg-opacity, 1))}.enabled\:hover\:text-\[\#FFF4DC\]:hover:enabled{--tw-text-opacity:1;color:rgb(255 244 220 / var(--tw-text-opacity, 1))}.enabled\:hover\:shadow-\[0_2px_6px_rgba\(0\2c 62\2c 7\2c 0\.22\)\]:hover:enabled{--tw-shadow:0 2px 6px rgba(37,46,99,0.22);--tw-shadow-colored:0 2px 6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.enabled\:active\:bg-\[\#1B2250\]:active:enabled{--tw-bg-opacity:1;background-color:rgb(27 34 80 / var(--tw-bg-opacity, 1))}.disabled\:border-\[\#CFC8B6\]:disabled{--tw-border-opacity:1;border-color:rgb(207 200 182 / var(--tw-border-opacity, 1))}.disabled\:bg-\[\#E7E1D0\]:disabled{--tw-bg-opacity:1;background-color:rgb(231 225 208 / var(--tw-bg-opacity, 1))}.disabled\:bg-\[\#F4B740\]\/35:disabled{background-color:rgb(244 183 64 / 0.35)}.disabled\:bg-\[\#F5F3EE\]:disabled{--tw-bg-opacity:1;background-color:rgb(245 243 238 / var(--tw-bg-opacity, 1))}.disabled\:text-\[\#4A4A55\]:disabled{--tw-text-opacity:1;color:rgb(74 74 85 / var(--tw-text-opacity, 1))}.disabled\:text-\[\#FFF4DC\]\/70:disabled{color:rgb(255 244 220 / 0.7)}.disabled\:hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]:hover:disabled{border-color:rgba(36,36,44,0.12)}@media (min-width:640px){.sm\:grid-cols-\[180px_1fr_1fr\]{grid-template-columns:180px 1fr 1fr}.sm\:grid-cols-\[180px_1fr_32px\]{grid-template-columns:180px 1fr 32px}.sm\:grid-cols-\[56px_minmax\(0\2c 1fr\)_280px\]{grid-template-columns:56px minmax(0,1fr) 280px}.sm\:pl-\[120px\]{padding-left:120px}}@media (min-width:768px){.md\:w-\[360px\]{width:360px}}@media (min-width:1024px){.lg\:min-h-\[32px\]{min-height:32px}}`;

/* Home, navigation, filter and menus. Exact values live here so every size reads from one place.
   Phone is the base. 768 and up is tablet, 1280 and up is desktop, 1360 and up adds Up next. */
const HOME_CSS = String.raw`
.lt-app{height:100vh;height:100dvh;padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)}
.lt-app button,.lt-app a,.lt-app input,.lt-app select{touch-action:manipulation;-webkit-tap-highlight-color:rgba(37,46,99,.08)}
.lt-num{font-variant-numeric:tabular-nums}
.lt-skip{position:fixed;left:12px;top:-60px;z-index:70;padding:11px 16px;border-radius:10px;background:#FFFFFF;color:#252E63;font-size:15px;line-height:22px;font-weight:650;box-shadow:0 0 0 2px #252E63}
.lt-skip:focus{top:12px;outline:none}
.lt-mark{font-family:'Fraunces',Georgia,serif;font-weight:700;letter-spacing:-.01em;color:#252E63;line-height:1.2}
.lt-ring:focus{outline:none}
.lt-ring:focus-visible{outline:2px solid #252E63;outline-offset:2px}

/* Shell: phone top bar and bottom nav */
.lt-top{display:flex;align-items:center;justify-content:space-between;padding:6px 10px 2px 16px;background:#FFFBF2}
.lt-top .lt-mark{font-size:22px;display:inline-flex;align-items:center;min-height:44px;border-radius:6px}
.lt-top-right{display:flex;align-items:center;gap:4px}
.lt-hit{display:inline-flex;min-width:44px;height:44px;align-items:center;justify-content:center;border-radius:22px}
.lt-demo-pill{display:inline-flex;height:36px;align-items:center;gap:6px;padding:0 13px 0 11px;border-radius:18px;background:#F1EEE4;color:#24242C;font-size:15px;line-height:21px;font-weight:650}
.lt-demo-pill svg{width:16px;height:16px;color:#43434E}
.lt-hit:hover .lt-demo-pill{background:#E9E4D6}
.lt-jm{display:inline-flex;width:36px;height:36px;flex-shrink:0;align-items:center;justify-content:center;border-radius:50%;background:#252E63;color:#F4B740;font-size:14px;line-height:20px;font-weight:700}
.lt-bottom{position:fixed;left:0;right:0;bottom:0;z-index:30;border-top:1px solid rgba(52,52,40,.13);background:#FFFBF2;padding-bottom:env(safe-area-inset-bottom)}
.lt-bottom ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.lt-bottom a{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 2px 8px;color:#383843;font-size:14px;line-height:20px;font-weight:600;white-space:nowrap}
.lt-bottom a[aria-current]{color:#252E63;font-weight:700}
.lt-bottom a:focus-visible{outline-offset:-3px;border-radius:12px}
.lt-bottom svg{width:22px;height:22px}
.lt-edge{position:absolute;top:-1px;left:50%;width:36px;height:3px;margin-left:-18px;border-radius:0 0 3px 3px;background:#F4B740}
.lt-ico{position:relative;display:inline-flex}
.lt-badge{position:absolute;left:calc(100% - 3px);top:-7px;display:inline-flex;min-width:18px;height:18px;align-items:center;justify-content:center;padding:0 5px;border-radius:9px;background:#F4B740;color:#24242C;font-size:12px;line-height:18px;font-weight:700;font-variant-numeric:tabular-nums}

/* Shell: tablet rail and desktop sidebar */
.lt-side{display:none}
.lt-side-label,.lt-side-count{display:none}

/* Page */
.lt-home{padding:4px 16px calc(92px + env(safe-area-inset-bottom))}
.lt-offline~main .lt-home{padding-top:14px}
.lt-title{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}
.lt-h1{font-size:28px;line-height:34px;font-weight:700;letter-spacing:-.01em;color:#252E63}
.lt-date{font-size:15px;line-height:21px;font-weight:600;color:#43434E;white-space:nowrap}
.lt-search{display:none}

/* Tabs */
.lt-tabs{position:relative;display:flex;align-items:center;width:100%;padding:3px;border:1px solid rgba(52,52,40,.13);border-radius:16px}
.lt-tab{position:relative;z-index:1;display:inline-flex;flex:1 1 0;min-width:0;height:44px;align-items:center;justify-content:center;gap:7px;border-radius:12px;color:#383843;font-size:15px;line-height:21px;font-weight:600;white-space:nowrap}
.lt-tab[data-tab=week]{flex-grow:1.18}
.lt-tab:not([aria-selected=true]):hover{background:#F4F1E7;color:#24242C}
.lt-tab:not([aria-selected=true]):active{background:#ECE8DB;color:#24242C}
.lt-tab:focus{outline:none}
.lt-tab:focus-visible{z-index:2;outline:2px solid #252E63;outline-offset:2px}
.lt-tab[aria-selected=true]{color:#FFF4DC;font-weight:700}
.lt-tab-n{color:#43434E;font-weight:600;font-variant-numeric:tabular-nums}
.lt-tab[aria-selected=true] .lt-tab-n{color:#F4B740;font-weight:700}
.lt-hold{display:inline-grid;justify-items:center}
.lt-hold::after{content:attr(data-hold);height:0;overflow:hidden;visibility:hidden;pointer-events:none}
.lt-tab .lt-hold::after{font-weight:700}
.lt-tab .lt-tab-n.lt-hold::after{font-weight:700}
.lt-div{flex:0 0 1px;width:1px;height:20px;background:rgba(52,52,40,.2)}
.lt-div[data-off]{opacity:0}
.lt-fill{position:absolute;inset:3px;pointer-events:none}
.lt-fill i{position:absolute;left:0;top:0;height:100%;background:#252E63;transform-origin:0 0}
.lt-tabs[data-anim] .lt-fill i{transition:transform .18s ease-out}
.lt-tabs[data-anim] .lt-tab,.lt-tabs[data-anim] .lt-tab-n{transition:color .18s ease-out}
.lt-tabs[data-anim] .lt-div{transition:opacity .18s ease-out}
@media (forced-colors:active){.lt-tab[aria-selected=true]{outline:2px solid;outline-offset:-2px}}

/* Sort and Filter */
.lt-tools{position:relative;display:flex;height:44px;align-items:center;justify-content:space-between;margin:4px 0 2px;padding:0 4px}
.lt-tool{display:inline-flex;height:44px;align-items:center;gap:7px;border-radius:8px;color:#24242C;font-size:15px;line-height:21px;font-weight:600;white-space:nowrap}
.lt-tool svg{width:17px;height:17px;color:#43434E}
.lt-tool:hover,.lt-tool:hover svg,.lt-tool[aria-expanded=true],.lt-tool[aria-expanded=true] svg{color:#252E63}
.lt-anchor{position:relative}
.lt-chips{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:36px;margin:2px 0 10px}
.lt-chip{position:relative;display:inline-flex;height:34px;align-items:center;gap:6px;padding:0 9px 0 13px;border-radius:10px;border:1px solid rgba(37,46,99,.22);background:#E5E8F5;color:#252E63;font-size:15px;line-height:21px;font-weight:600}
.lt-chip::before{content:"";position:absolute;inset:-6px 0}
.lt-chip:hover{background:#D8DCF0}
.lt-chip svg{width:16px;height:16px}
.lt-of{color:#43434E;font-size:15px;line-height:21px;font-weight:550;font-variant-numeric:tabular-nums}

/* List and rows */
.lt-list{border-radius:16px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(60,50,20,.08),0 2px 8px rgba(60,50,20,.07)}
.lt-list>li{position:relative}
.lt-list>li+li::before{content:"";position:absolute;z-index:1;left:0;right:0;top:0;height:1px;background:rgba(52,52,40,.11);pointer-events:none}
.lt-row{display:grid;width:100%;grid-template-columns:36px minmax(0,1fr) auto;grid-template-areas:"tile name time" "tile mid mid";column-gap:13px;align-items:start;padding:14px 16px;text-align:left}
.lt-list>li:first-child>.lt-row{border-top-left-radius:16px;border-top-right-radius:16px}
.lt-list>li:last-child>.lt-row{border-bottom-left-radius:16px;border-bottom-right-radius:16px}
.lt-row:hover{background:#FBF8EE}
.lt-row:focus{outline:none}
.lt-row:focus-visible{outline:2px solid #252E63;outline-offset:-2px}
.lt-tile{grid-area:tile;display:inline-flex;width:36px;height:36px;flex-shrink:0;align-items:center;justify-content:center;border-radius:10px}
.lt-tile svg{width:19px;height:19px}
.lt-name{grid-area:name;min-width:0;color:#24242C;font-size:16px;line-height:23px;font-weight:700;overflow-wrap:anywhere}
.lt-mid{grid-area:mid;min-width:0}
.lt-issue{display:block;color:#383843;font-size:15px;line-height:21px;font-weight:550}
.lt-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.lt-time{grid-area:time;font-size:15px;line-height:23px;font-weight:650;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.lt-time[data-band=overdue]{font-weight:700}
.lt-ago{display:none}
.lt-tag{display:inline-flex;flex-shrink:0;align-items:center;gap:6px;padding:2px 9px;border:1px solid rgba(36,36,44,.22);border-radius:8px;background:#FFFFFF;color:#24242C;font-size:14px;line-height:20px;font-weight:650;white-space:nowrap}
.lt-tag svg{width:14px;height:14px;flex-shrink:0}
.lt-tag[data-icon]{padding-left:7px}
.lt-tag[data-kind=risk]{border-color:#DE9C8D;background:#FADFD8;color:#80240F;font-weight:700}
.lt-tag[data-kind=state]{font-weight:600}

/* Risk: the only red box on a page. It sits under the person's name and holds everything about the risk. */
.lt-risk{overflow:hidden;border:1px solid #DE9C8D;border-radius:14px;background:#FDF0EC;color:#5F1C11}
.lt-risk-head{display:flex;align-items:center;gap:10px;padding:11px 16px;background:#943220;color:#FFFFFF;font-size:16px;line-height:23px;font-weight:700}
.lt-risk-head svg{width:20px;height:20px;flex-shrink:0}
.lt-risk-head h2{min-width:0;flex:1 1 auto}
.lt-risk-head span{flex-shrink:0;white-space:nowrap;font-variant-numeric:tabular-nums}
.lt-risk-body{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:14px 16px 16px;font-size:15px;line-height:22px}
.lt-risk-body b{font-weight:700}

/* Intakes on phones: a short list, then one page per person */
.lt-in{margin:0 0 12px;color:#24242C;font-size:16px;line-height:22px;font-weight:700}
.lt-in span{margin-left:6px;font-weight:600;font-variant-numeric:tabular-nums}
.lt-in[data-risk]{color:#80240F}
.lt-list+.lt-in{margin-top:32px}
.lt-irow{grid-template-columns:44px minmax(0,1fr) auto;column-gap:14px;padding:18px 16px}
.lt-face{grid-area:tile;display:inline-flex;width:44px;height:44px;align-items:center;justify-content:center;border-radius:50%;background:#252E63;color:#FFF4DC;font-size:15px;line-height:21px;font-weight:700}
.lt-irow .lt-time{color:#43434E;font-weight:600}
.lt-irow .lt-tags{margin-top:12px}
.lt-ihead{display:flex;align-items:center;gap:14px;margin:20px 0 24px}
.lt-ihead .lt-face{width:52px;height:52px;flex-shrink:0;font-size:18px}
.lt-ihead p{margin-top:2px;color:#43434E;font-size:15px;line-height:21px;font-variant-numeric:tabular-nums}
.lt-sec{margin-top:28px}
.lt-sec h2{margin-bottom:8px;color:#24242C;font-size:16px;line-height:22px;font-weight:700}
.lt-sec p,.lt-sec li{color:#24242C;font-size:16px;line-height:24px}
.lt-sec li+li{margin-top:6px}
.lt-acts{display:flex;gap:12px;margin-top:32px}
.lt-acts .lt-btn{flex:1 1 0;min-height:48px}
.lt-facts{margin-top:32px;border-top:1px solid rgba(52,52,40,.13)}
.lt-facts div{display:flex;justify-content:space-between;gap:20px;padding:13px 0;border-bottom:1px solid rgba(52,52,40,.11);font-size:15px;line-height:21px}
.lt-facts dt{flex-shrink:0;color:#43434E}
.lt-facts dd{color:#24242C;font-weight:650;text-align:right}

/* Drafts: the line under the Contact boxes, and the one toast with a button */
.lt-draft{display:flex;height:44px;align-items:center;justify-content:space-between;gap:12px;margin-bottom:-8px}
.lt-draft>span:first-child{display:flex}
.lt-draft-on{display:inline-flex;align-items:center;gap:8px;color:#383843;font-size:15px;line-height:21px;font-weight:550}
.lt-draft-on svg{width:16px;height:16px;flex-shrink:0;color:#43434E}
.lt-discard{display:inline-flex;height:44px;align-items:center;margin-right:-10px;padding:0 10px;border-radius:8px;color:#24242C;font-size:15px;line-height:21px;font-weight:650}
button.lt-discard:hover{background:#F4F1E7}
button.lt-discard:active{background:#ECE8DB}
.lt-toast-btn{display:inline-flex;flex-shrink:0;height:44px;align-items:center;margin:-12px -10px -12px 0;padding:0 10px;border-radius:8px;color:#F4B740;font-size:15px;line-height:21px;font-weight:650}
.lt-toast-btn:hover{color:#FFF4DC}
.lt-toast-btn:focus{outline:none}
.lt-toast-btn:focus-visible{outline:2px solid #F4B740;outline-offset:-4px}

.lt-more{display:flex;align-items:center;gap:14px;margin-top:14px}
.lt-left{color:#43434E;font-size:15px;line-height:21px;font-weight:550;font-variant-numeric:tabular-nums}
.lt-next{display:flex;min-height:44px;align-items:center;justify-content:space-between;gap:12px;margin:6px 0 10px}
.lt-next h3{color:#24242C;font-size:20px;line-height:26px;font-weight:650}
.lt-group{margin:20px 0 8px;color:#24242C;font-size:16px;line-height:22px;font-weight:650}
.lt-group:first-child{margin-top:4px}
.lt-group span{margin-left:6px;color:#43434E;font-weight:550;font-variant-numeric:tabular-nums}
.lt-empty{display:flex;flex-direction:column;align-items:center;padding:44px 20px;text-align:center}
.lt-empty h2,.lt-empty h3{color:#24242C;font-size:20px;line-height:26px;font-weight:650}
.lt-empty p{max-width:340px;margin-top:6px;color:#383843;font-size:15px;line-height:21px;font-weight:550}
.lt-empty-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:20px}

/* Buttons used on Caseload, in Filter and in the menus */
.lt-btn{position:relative;display:inline-flex;min-height:44px;align-items:center;justify-content:center;gap:8px;padding:0 16px;border-radius:12px;border:1.5px solid #252E63;background:#FFFFFF;color:#252E63;font-size:15px;line-height:21px;font-weight:650;white-space:nowrap}
.lt-btn svg{width:18px;height:18px}
.lt-btn:hover{background:#EEF0F8}
.lt-btn:active{background:#E5E8F5}
.lt-btn:active,.lt-hit:active,.lt-chip:active{transform:scale(.98)}
.lt-btn[data-main]{background:#252E63;color:#FFF4DC}
.lt-btn[data-main]:hover{background:#313B78}
.lt-btn[data-main]:active{background:#1B2250}
.lt-btn[data-plain]{border-color:transparent;background:transparent;color:#24242C}
.lt-btn[data-plain]:hover{background:#F4F1E7}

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
.lt-panel{z-index:41;display:flex;flex-direction:column;background:#FFFBF2;color:#24242C;overscroll-behavior:contain}
.lt-panel:focus{outline:none}
.lt-panel[data-as=sheet]{position:fixed;left:0;right:0;bottom:0;max-height:calc(100dvh - 40px);border-radius:26px 26px 0 0;padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -8px 32px rgba(60,50,20,.18);animation:lt-up .24s ease-out}
.lt-panel[data-as=sheet][data-closing]{animation:lt-down .18s ease-in forwards}
.lt-scrim[data-as=sheet]{background:rgba(52,52,40,.42);animation:lt-dim .24s ease-out}
.lt-scrim[data-as=sheet][data-closing]{animation:lt-undim .18s ease-in forwards}
.lt-panel[data-as=pop]{position:absolute;border-radius:16px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(60,50,20,.1),0 4px 12px rgba(60,50,20,.08),0 16px 40px rgba(60,50,20,.16);animation:lt-in .24s ease-out}
.lt-panel[data-as=pop][data-closing]{animation:lt-out .18s ease-in forwards}
.lt-panel[data-as=pop][data-at=below-left]{left:0;top:calc(100% + 4px);transform-origin:0 0}
.lt-panel[data-as=pop][data-at=below-right]{right:0;top:calc(100% + 4px);transform-origin:100% 0}
.lt-panel[data-as=pop][data-at=beside]{left:calc(100% + 10px);bottom:0;transform-origin:0 100%}
.lt-menu{width:320px;max-width:calc(100vw - 32px)}
.lt-panel[data-as=sheet].lt-menu{width:auto;max-width:none}
.lt-sheet-head{display:flex;align-items:center;justify-content:space-between;padding:12px 10px 4px 20px}
.lt-sheet-title{color:#252E63;font-size:21px;line-height:28px;font-weight:700}
.lt-sheet-title:focus{outline:none}
.lt-x{display:inline-flex;width:44px;height:44px;align-items:center;justify-content:center;border-radius:12px;color:#43434E}
.lt-x:hover{background:#F4F1E7;color:#24242C}
.lt-x svg{width:20px;height:20px}
.lt-menu-list{padding:6px}
.lt-item{display:flex;width:100%;min-height:44px;align-items:flex-start;gap:12px;padding:10px 12px;border-radius:10px;text-align:left;color:#24242C}
.lt-item:hover{background:#F4F1E7}
.lt-item:focus{outline:none}
.lt-item:focus-visible{outline:2px solid #252E63;outline-offset:-2px}
.lt-item>svg{width:18px;height:18px;margin-top:2px;flex-shrink:0;color:#43434E}
.lt-item[aria-checked=true]>svg{color:#252E63}
.lt-item b{display:block;font-size:15px;line-height:21px;font-weight:650}
.lt-item small{display:block;color:#383843;font-size:15px;line-height:21px;font-weight:550}
.lt-rule{height:1px;margin:6px 12px;background:rgba(52,52,40,.11)}
.lt-foot-note{padding:2px 18px 16px;color:#383843;font-size:15px;line-height:21px;font-weight:550}
.lt-modal{position:fixed;left:50%;top:50%;width:min(400px,calc(100vw - 32px));max-height:calc(100dvh - 32px);margin:0;translate:-50% -50%;overflow-y:auto;border-radius:16px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(60,50,20,.1),0 16px 40px rgba(60,50,20,.2);animation:lt-in .24s ease-out}
.lt-modal[data-closing]{animation:lt-out .18s ease-in forwards}

/* Filter */
.lt-filter[data-as=pop]{width:400px}
.lt-filter-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 20px 16px}
.lt-flabel{display:block;margin:14px 0 8px;color:#24242C;font-size:15px;line-height:21px;font-weight:650}
.lt-flabel:first-child{margin-top:4px}
.lt-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.lt-due{display:flex;flex-wrap:wrap;gap:8px}
.lt-due .lt-opt{flex:1 1 auto}
.lt-opt{display:flex;min-width:0;height:48px;align-items:center;gap:9px;padding:0 12px;border:1.5px solid #E7E3D6;border-radius:12px;background:#FFFFFF;color:#24242C;font-size:15px;line-height:21px;font-weight:600;text-align:left}
.lt-opt svg{width:18px;height:18px;flex-shrink:0;color:#43434E}
.lt-opt span:last-child{margin-left:auto;color:#4A4A55;font-variant-numeric:tabular-nums}
.lt-opt:hover:not(:disabled):not([aria-pressed=true]){border-color:#CFC9B8;background:#FBF8EE}
.lt-opt[aria-pressed=true],.lt-opt[aria-pressed=true] svg,.lt-opt[aria-pressed=true] span:last-child{color:#252E63}
.lt-opt[aria-pressed=true]{border-color:#252E63;background:#E5E8F5;font-weight:700}
.lt-opt:disabled{color:#4A4A55;cursor:not-allowed}
.lt-opt:disabled svg{color:#4A4A55}
.lt-psearch{position:relative}
.lt-psearch svg{position:absolute;left:13px;top:15px;width:18px;height:18px;color:#43434E;pointer-events:none}
.lt-psearch input{width:100%;height:48px;padding:0 12px 0 40px;border:1.5px solid #E7E3D6;border-radius:12px;background:#FFFFFF;color:#24242C;font-size:16px;line-height:23px;font-weight:550}
.lt-psearch input::placeholder,.lt-search input::placeholder{color:#4A4A55;opacity:1}
.lt-psearch input:focus{outline:2px solid #252E63;outline-offset:-1px;border-color:#252E63}
.lt-plist{margin-top:8px;border:1.5px solid #E7E3D6;border-radius:12px;background:#FFFFFF;padding:4px}
.lt-pgroup{padding:10px 10px 4px;color:#43434E;font-size:14px;line-height:20px;font-weight:550}
.lt-popt{display:flex;min-height:44px;align-items:center;gap:8px;padding:0 10px;border-radius:8px;font-size:15px;line-height:21px;font-weight:600;cursor:pointer}
.lt-popt[data-active]{background:#F4F1E7}
.lt-popt[aria-selected=true]{background:#E5E8F5;color:#252E63;font-weight:700}
.lt-popt[aria-selected=true][data-active]{background:#D8DCF0}
.lt-popt[aria-disabled=true]{color:#4A4A55;cursor:not-allowed}
.lt-popt svg{width:17px;height:17px}
.lt-popt span:last-child{margin-left:auto;color:#4A4A55;font-variant-numeric:tabular-nums}
.lt-popt[aria-selected=true] span:last-child{color:#252E63}
.lt-filter-foot{display:flex;gap:10px;padding:12px 20px 16px;border-top:1px solid rgba(52,52,40,.11)}
.lt-filter-foot .lt-btn{min-height:48px}
.lt-filter-foot .lt-btn[data-main]{flex:1 1 auto}

/* Tablet */
@media (min-width:768px){
.lt-top,.lt-bottom{display:none}
.lt-offline~main .lt-home{padding-top:24px}
.lt-side{position:relative;z-index:20;display:flex;width:76px;flex-shrink:0;flex-direction:column;align-items:center;padding:20px 0 16px;border-right:1px solid rgba(52,52,40,.13);background:#FFFBF2}
.lt-side .lt-mark{display:inline-flex;width:48px;height:44px;align-items:center;justify-content:center;border-radius:12px;font-size:23px}
.lt-side-nav{display:flex;flex-direction:column;gap:6px;margin-top:16px}
.lt-side-nav a,.lt-side-demo,.lt-side-me{position:relative;display:flex;width:48px;height:48px;align-items:center;justify-content:center;border-radius:14px;color:#383843;font-size:15px;line-height:21px;font-weight:600}
.lt-side-nav svg,.lt-side-demo svg{width:22px;height:22px;color:#5A5A66}
.lt-side-nav a:hover,.lt-side-demo:hover,.lt-side-me:hover{background:#F4F1E7;color:#24242C}
.lt-side-nav a[aria-current],.lt-side-nav a[aria-current] svg{color:#252E63}
.lt-side-nav a[aria-current]{background:#E5E8F5;font-weight:700}
.lt-side-end{display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:auto}
.lt-side-full,.lt-side-extra{display:none}
.lt-tip::after{content:attr(data-tip);position:absolute;left:calc(100% + 8px);top:50%;z-index:5;padding:5px 10px;border-radius:8px;background:#24242C;color:#FFFBF2;font-size:14px;line-height:20px;font-weight:550;white-space:nowrap;opacity:0;visibility:hidden;transform:translateY(-50%);pointer-events:none;transition:opacity .15s ease-out,visibility 0s linear .15s}
.lt-tip:hover::after,.lt-tip:focus-visible::after{opacity:1;visibility:visible;transition:opacity .15s ease-out .4s,visibility 0s linear .4s}
.lt-tip:focus-visible::after{transition-delay:0s}
.lt-tip[aria-expanded=true]::after{opacity:0;visibility:hidden}
.lt-home{padding:24px 28px 40px}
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
.lt-issue{flex:0 0 auto;width:clamp(192px,calc(100% - 156px),206px);max-width:100%;color:#24242C}
.lt-tags{margin-top:0}
.lt-time{flex:0 0 auto;min-width:96px;line-height:21px}
.lt-ago{display:block;color:#43434E;font-size:14px;line-height:20px;font-weight:550}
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
.lt-side-sub{display:block!important;padding:0 10px;color:#43434E;font-size:14px;line-height:20px;font-weight:550}
.lt-side-nav{gap:4px;margin-top:20px}
.lt-side-nav a{width:auto;height:40px;justify-content:flex-start;gap:11px;padding:0 10px;border-radius:10px}
.lt-side-nav svg{width:18px;height:18px}
.lt-side-nav a[data-nav=search]{display:none}
.lt-side-label{display:inline}
.lt-side .lt-badge{display:none}
.lt-side-count{display:inline-block;margin-left:auto;padding:0 8px;border-radius:7px;background:#FBEFCF;color:#5E4400;font-size:15px;line-height:24px;font-weight:700;font-variant-numeric:tabular-nums}
.lt-side-end{align-items:stretch;gap:8px}
.lt-side-demo{width:100%;height:auto;justify-content:flex-start;padding:9px 12px 10px;border-radius:12px;background:#F4F1E7;text-align:left;white-space:nowrap}
.lt-side-demo:hover{background:#ECE8DB}
.lt-side-demo svg{display:none}
.lt-side-extra{display:block;min-width:0}
.lt-side-extra b{display:block;color:#24242C;font-size:15px;line-height:21px;font-weight:650}
.lt-side-extra small{display:block;color:#43434E;font-size:14px;line-height:20px;font-weight:550}
.lt-side-me{width:100%;height:48px;justify-content:flex-start;gap:10px;padding:0 10px 0 8px;border-radius:12px;text-align:left}
.lt-side-me .lt-jm{width:32px;height:32px}
.lt-side-me .lt-dots{display:block;width:18px;height:18px;margin-left:auto;color:#5A5A66}
.lt-tip::after{display:none}
.lt-panel[data-as=pop][data-at=beside]{left:0;bottom:calc(100% + 8px)}
.lt-home{max-width:1320px;margin:0 auto;padding:24px 48px 40px}
.lt-title{min-height:40px;align-items:center;justify-content:flex-start;gap:12px;margin-bottom:14px}
.lt-h1{font-size:26px;line-height:34px}
.lt-date{position:relative;top:3px}
.lt-search{position:relative;display:block;width:280px;margin-left:auto}
.lt-search>svg{position:absolute;left:12px;top:11px;width:18px;height:18px;color:#43434E;pointer-events:none}
.lt-search input{width:100%;height:40px;padding:0 40px 0 38px;border:1px solid rgba(52,52,40,.2);border-radius:10px;background:#FFFFFF;color:#24242C;font-size:16px;line-height:23px;font-weight:550}
.lt-search input:focus{outline:2px solid #252E63;outline-offset:-1px;border-color:#252E63}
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
.lt-upnext-head h2{color:#24242C;font-size:16px;line-height:22px;font-weight:650}
.lt-seeall{display:inline-flex;height:44px;align-items:center;gap:6px;border-radius:8px;color:#252E63;font-size:15px;line-height:21px;font-weight:650}
.lt-seeall svg{width:17px;height:17px}
.lt-seeall:hover span{text-decoration:underline;text-underline-offset:3px}
.lt-upnext ul{position:relative}
.lt-upnext ul::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(52,52,40,.2)}
.lt-up{display:flex;width:100%;height:52px;flex-direction:column;justify-content:center;border-radius:8px;text-align:left;font-size:15px;line-height:21px}
.lt-up:hover .lt-up-name{color:#252E63;text-decoration:underline;text-underline-offset:3px}
.lt-up:focus-visible{outline-offset:-1px}
.lt-up>span{display:flex;justify-content:space-between;gap:10px}
.lt-up-name{color:#24242C;font-weight:650}
.lt-up-time{color:#43434E;font-weight:550;font-variant-numeric:tabular-nums;white-space:nowrap}
.lt-up-issue{color:#383843;font-weight:550}
.lt-up-issue[data-risk]{color:#80240F;font-weight:700}
}

/* Touch screens have no hover, so a tapped row or tab shouldn't stay tinted */
@media (hover:none){.lt-row:not(:active):hover,.lt-tab:not([aria-selected=true]):not(:active):hover{background:transparent}.lt-tab:not([aria-selected=true]):not(:active):hover{color:#383843}}

/* Less motion: the device setting or the switch in Settings */
@media (prefers-reduced-motion:reduce){.lt-panel,.lt-scrim,.lt-modal{animation:lt-dim .12s ease-out!important}.lt-panel[data-closing],.lt-scrim[data-closing],.lt-modal[data-closing]{visibility:hidden;animation:none!important}.lt-tabs .lt-fill i,.lt-tabs .lt-tab,.lt-tabs .lt-tab-n,.lt-tabs .lt-div{transition:none!important}.lt-btn:active,.lt-hit:active,.lt-chip:active{transform:none}}
.lr-still .lt-panel,.lr-still .lt-scrim,.lr-still .lt-modal{animation:none!important}
.lr-still [data-closing]{visibility:hidden}
.lr-still .lt-btn:active,.lr-still .lt-hit:active,.lr-still .lt-chip:active{transform:none}
`;

const GlobalStyles = () => (
  <style>{`
@import url('https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400..800&family=Fraunces:opsz,wght,SOFT@9..144,600..700,50&display=swap');
.font-ui{font-family:'Atkinson Hyperlegible Next',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:550}
.lt-h1,.lr-h1,.lt-sheet-title{font-family:'Fraunces',Georgia,serif;font-weight:700;letter-spacing:-.005em}.lt-mark,.lt-h1,.lr-h1,.lt-sheet-title{font-variation-settings:'SOFT' 50,'opsz' 72}
.font-display{font-family:'Fraunces',Georgia,serif} /* wordmark only */
.lr-h1{font-family:'Atkinson Hyperlegible Next',ui-sans-serif,system-ui,sans-serif;font-size:26px;line-height:34px;font-weight:700;letter-spacing:-0.01em}
.lr-h2{font-family:'Atkinson Hyperlegible Next',ui-sans-serif,system-ui,sans-serif;font-size:19px;line-height:26px;font-weight:700}
.lr-h3{font-family:'Atkinson Hyperlegible Next',ui-sans-serif,system-ui,sans-serif;font-size:16px;line-height:22px;font-weight:650}
.lr-b1{font-family:'Atkinson Hyperlegible Next',ui-sans-serif,system-ui,sans-serif;font-size:16px;line-height:23px;font-weight:550}
.lr-b2{font-family:'Atkinson Hyperlegible Next',ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:21px;font-weight:550}
.lr-b3{font-family:'Atkinson Hyperlegible Next',ui-sans-serif,system-ui,sans-serif;font-size:13px;line-height:18px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em}
/* Type floor (TYP-01): reading text 15px, small labels 14px. Mirrors tailwind.config.js for previews that load a fixed Tailwind build. */
.text-xs{font-size:14px;line-height:20px}.text-sm{font-size:15px;line-height:21px}.text-base{font-size:16px;line-height:23px}
/* Montserrat runs light, so text starts at 550, controls at 600 and strong text at 650 */
.font-semibold{font-weight:650}
/* TYP-04, TYP-05, TYP-13 */
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-synthesis:none}
h1,h2,h3,.lr-h1,.lr-h2,.lr-h3{text-wrap:balance}p,li{text-wrap:pretty}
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
  overdue: { rank: 0, label: "Overdue", Icon: AlertCircle, tile: "bg-[#943220] text-white", time: "text-[#80240F]", bar: "bg-[#943220]", box: "bg-[#943220] text-white", due: "text-[#80240F]", pill: "bg-[#F8ECE7] text-[#80240F] ring-1 ring-inset ring-[#E9C3B8]", chip: "border-[#E9C3B8] bg-[#F8ECE7] text-[#80240F]" },
  today: { rank: 1, label: "Today", Icon: Clock, tile: "bg-[#F9EADC] text-[#803205]", time: "text-[#803205]", bar: "bg-[#C9651F]", box: "bg-[#FAEBDD] text-[#803205]", due: "text-[#7A380C]", pill: "bg-[#FAEBDD] text-[#7A380C] ring-1 ring-inset ring-[#EBC39F]", chip: "border-[#EBC39F] bg-[#FAEBDD] text-[#7A380C]" },
  nearing: { rank: 2, label: "Soon", Icon: CalendarClock, tile: "bg-[#FBEFCF] text-[#5E4400]", time: "text-[#5E4400]", bar: "bg-[#F4B740]", box: "bg-[#FCF0D2] text-[#634700]", due: "text-[#634700]", pill: "bg-[#FCF0D2] text-[#634700] ring-1 ring-inset ring-[#F1D9A0]", chip: "border-[#F1D9A0] bg-[#FCF0D2] text-[#634700]" },
  later: { rank: 3, label: "Later", Icon: CalendarDays, tile: "bg-[#F5F3EE] text-[#40404B]", time: "text-[#43434E]", bar: "bg-[#C9C2B0]", box: "bg-[#F5F3EE] text-[#40404B]", due: "text-[#40404B]", pill: "bg-[#F5F3EE] text-[#40404B]", chip: "" },
  stable: { rank: 4, label: "Stable", Icon: Check, tile: "bg-[#E9EBF6] text-[#252E63]", time: "text-[#43434E]", bar: "bg-[#252E63]", box: "bg-[#E9EBF6] text-[#252E63]", due: "text-[#40404B]", pill: "text-[#40404B]", chip: "" },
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

const TABS = [{ id: "urgent", label: "Urgent", has: inUrgent }, { id: "week", label: "This week", has: inWeek }, { id: "stable", label: "Stable", has: inStable }];
const DUE_BY_TAB = { urgent: ["overdue", "today", "nearing"], week: ["nearing", "later"], stable: [] };
const FIRST_SHOWN = { urgent: 10, week: Infinity, stable: 12 };

const CASE_MANAGERS = [
  { name: "R. Okoye", focus: "Housing & Shelter", load: 31, cap: 34, freeIn: 3 },
  { name: "S. Lindqvist", focus: "Legal & Survivor Advocacy", load: 27, cap: 32, freeIn: 1 },
  { name: "D. Harper", focus: "Wellness, Family & Youth", load: 38, cap: 38, freeIn: 26 },
  { name: "M. Castillo", focus: "Transit & Mobility", load: 22, cap: 35, freeIn: 0.5 },
];
const fmtFree = (h) => (h < 1 ? "free now" : h < 24 ? `free in ${Math.round(h)}h` : "free tomorrow");

/* Recommend who can take a case: they need room, and for anything inside the save window
   they need to be free before the deadline. Focus match breaks ties. Every pick says why. */
/* One sentence that explains the ranking, shared by Route and Transfer so they never disagree. */
function rankingNote(hoursLeft, who) {
  const rule = "A matching focus picks between them, then whoever has more room.";
  if (hoursLeft == null) return `Ranked by room on their caseload. ${rule}`;
  if (hoursLeft < 0) return `${who} is already overdue, so anyone with room who’s free in the next 2 hours qualifies. ${rule}`;
  return `Anyone with room who’s free in the next ${Math.round(hoursLeft)}h qualifies. ${rule}`;
}

function rankCaseManagers(pillarName, hoursLeft, stakes = null) {
  const survivor = stakes === "Safety at risk";
  const window = hoursLeft == null ? Infinity : hoursLeft < 0 ? 2 : hoursLeft;
  const scored = CASE_MANAGERS.map((m) => {
    const room = m.cap - m.load;
    const inTime = m.freeIn <= window;
    const fit = m.focus === pillarName || (survivor && /Survivor/.test(m.focus));
    return { ...m, room, inTime, fit, score: (room > 0 ? 100 : 0) + (inTime ? 50 : 0) + (fit ? 20 : 0) + room };
  }).sort((a, b) => b.score - a.score);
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

const SEED_ACTIVE = [
  {
    code: "CC88Q", first: "Terrence", last: "Brooks", tier: "critical", issue: "Housing lapse", due: "3d overdue", sort: -72,
    pillar: "housing", program: "Emergency Housing", programs: ["Emergency Housing", "Housing Support", "Food Pantry"],
    enrolled: "Jan 2026", legal: true, legalReason: "Lease and voucher dispute", contactPref: "Call", releaseVerified: true,
    nextStep: "Call Housing Support about a voucher extension, then reach Terrence by phone or text.",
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
  { id: "urgent", label: "Most urgent", desc: "Safety, housing and legal first. Then deadlines you can still meet today, then overdue, then the next 3 days. Survivors go first at each step." },
  { id: "due", label: "Due next", desc: "People at risk first. Then the soonest deadline, then overdue." },
  { id: "contact", label: "Last contact", desc: "People at risk first. Then whoever hasn’t heard from you in the longest time." },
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
    { ago: (1 + (hashCode(c.code) % 21)) * D + (hashCode(c.code) % 9) * H, type: "contact", title: "Phone call: Reached", body: `Routine check-in. ${c.first} is on track with ${c.program}.`, author: ME.name },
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
  const s = size === "xl" ? "h-14 w-14 text-lg sm:h-24 sm:w-24 sm:text-2xl" : size === "sm" ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm";
  return (
    <span className={cx("inline-flex shrink-0 items-center justify-center rounded-full bg-[#252E63] font-semibold", size === "xl" ? "text-[#F4B740]" : "text-[#FFF4DC]", s)}>
      {initials(c)}
    </span>
  );
}

/* CTA matrix (LoopRoots v0.1). Marigold is only ever placed on Pine or Slate surfaces. */
const CTA = {
  base: "inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none disabled:cursor-not-allowed",
  primary: {
    rest: "bg-[#252E63] text-[#FFF4DC]",
    hover: "bg-[#313B78] text-[#FFF4DC]",
    focus: "bg-[#252E63] text-[#FFF4DC] ring-2 ring-[#252E63] ring-offset-2 ring-offset-[#FFFBF2]",
    disabled: "bg-[#E7E1D0] text-[#4A4A55]",
    live: "hover:bg-[#313B78] active:bg-[#1B2250] focus-visible:ring-2 focus-visible:ring-[#252E63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF2] disabled:bg-[#E7E1D0] disabled:text-[#4A4A55]",
  },
  secondary: {
    rest: "border-[1.5px] border-[#252E63] bg-white text-[#252E63] shadow-[0_1px_2px_rgba(36,36,44,0.10),inset_0_-1px_0_rgba(36,36,44,0.06)]",
    hover: "border-[1.5px] border-[#252E63] bg-[#252E63] text-[#FFF4DC] shadow-[0_2px_6px_rgba(37,46,99,0.22)]",
    focus: "border-[1.5px] border-[#252E63] bg-white text-[#252E63] shadow-[0_1px_2px_rgba(36,36,44,0.10),inset_0_-1px_0_rgba(36,36,44,0.06)] ring-2 ring-[#252E63] ring-offset-2 ring-offset-[#FFFBF2]",
    disabled: "border-[1.5px] border-[#CFC8B6] bg-[#F5F3EE] text-[#4A4A55] shadow-none",
    live: "enabled:hover:bg-[#252E63] enabled:hover:text-[#FFF4DC] enabled:hover:shadow-[0_2px_6px_rgba(37,46,99,0.22)] enabled:active:bg-[#1B2250] focus-visible:ring-2 focus-visible:ring-[#252E63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF2] disabled:border-[#CFC8B6] disabled:bg-[#F5F3EE] disabled:text-[#4A4A55] disabled:shadow-none",
  },
  ghost: {
    rest: "text-[#24242C]",
    hover: "bg-[#F0EEE8] text-[#24242C]",
    focus: "text-[#24242C] ring-2 ring-[#252E63] ring-offset-2 ring-offset-[#FFFBF2]",
    disabled: "text-[#4A4A55]",
    live: "hover:bg-[#F0EEE8] focus-visible:ring-2 focus-visible:ring-[#252E63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF2] disabled:text-[#4A4A55]",
  },
  marigold: {
    rest: "bg-[#F4B740] text-[#252E63]",
    hover: "bg-[#F7C766] text-[#252E63]",
    focus: "bg-[#F4B740] text-[#252E63] ring-2 ring-[#F4B740] ring-offset-2 ring-offset-[#252E63]",
    disabled: "bg-[#F4B740]/35 text-[#FFF4DC]/70",
    live: "hover:bg-[#F7C766] focus-visible:ring-2 focus-visible:ring-[#F4B740] focus-visible:ring-offset-2 focus-visible:ring-offset-[#252E63] disabled:bg-[#F4B740]/35 disabled:text-[#FFF4DC]/70",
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
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#252E63] disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "bg-[#252E63]" : "bg-[#7C7C88]"
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
        style={{ transform: checked ? "translateX(20px)" : "translateX(0px)" }}
      />
    </button>
  );
}

function Kbd({ children }) {
  return <kbd className="whitespace-nowrap rounded border border-[rgba(36,36,44,0.22)] bg-[#FFFBF2] px-1.5 py-0.5 font-ui text-xs font-semibold text-[#40404B]">{children}</kbd>;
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
function RiskBox({ title, time, note, children }) {
  return (
    <section className="lt-risk" data-risk-box aria-label="Risk">
      <div className="lt-risk-head"><ShieldAlert aria-hidden="true" /><h2>{title}</h2>{time && <span>{time}</span>}</div>
      <div className="lt-risk-body">
        {children}
        {note && <p>{note}</p>}
      </div>
    </section>
  );
}

function DraftTag({ draft }) {
  const what = `Unfinished ${draftWord(draft)}`;
  return (
    <span className="lt-tag" data-kind="state" data-icon data-draft-tag title={what}>
      <PencilLine aria-hidden="true" /> Draft<span className="sr-only">, {what}</span>
    </span>
  );
}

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
          {c.due}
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
      <div className="absolute inset-0 bg-[#24242C]/35 lr-fade" onClick={onClose} />
      <aside ref={ref} tabIndex={-1} onKeyDown={(e) => trapTab(e, ref.current)} role="dialog" aria-modal="true" aria-label={title} className="outline-none relative flex h-full w-full max-w-[460px] flex-col border-l border-[rgba(36,36,44,0.12)] bg-white shadow-2xl lr-slide">
        <header className="flex items-start gap-3 border-b border-[rgba(36,36,44,0.12)] px-6 py-5">
          <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-md bg-[#252E63]/[0.08] text-[#252E63]"><Icon className="h-4 w-4" /></span>
          <div className="flex-1">
            <h2 className="lr-h2 text-[#252E63]">{title}</h2>
            {subtitle && <p className="lr-b2 text-[#40404B]">{subtitle}</p>}
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-[#4A4A55] hover:bg-[#F0EEE8] hover:text-[#24242C]"><X className="h-5 w-5" /></button>
        </header>
        <div data-panel-body className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        <footer className="flex items-center justify-end gap-2 border-t border-[rgba(36,36,44,0.12)] bg-[#FFFBF2] px-6 py-4">{footer}</footer>
      </aside>
    </div>
  );
}

const Label = ({ children, htmlFor }) => (
  <label htmlFor={htmlFor} className="mb-1.5 block lr-b3 text-[#40404B]">{children}</label>
);
const inputCls = "w-full rounded-md border border-[rgba(36,36,44,0.22)] bg-white px-3 py-2 text-base text-[#24242C] placeholder:text-[#4A4A55] focus:border-[#252E63] focus:outline-none focus:ring-2 focus:ring-[#252E63]/20";

function Segmented({ options, value, onChange, disabled = [] }) {
  return (
    <div className="grid gap-1 rounded-lg bg-[#F5F3EE] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          disabled={disabled.includes(o)}
          onClick={() => onChange(o)}
          className={cx("rounded-md px-2 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:text-[#4A4A55] disabled:line-through", value === o ? "bg-white text-[#252E63] shadow-sm" : "text-[#40404B] hover:text-[#24242C]")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function OfflineNote() {
  return (
    <div className="mb-4 flex items-start gap-2 rounded-md border border-[rgba(36,36,44,0.22)] bg-[#FFFBF2] px-3 py-2.5 text-sm text-[#24242C]">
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
  const [to, setTo] = useState(saved?.to ?? initial); // a draft keeps its person, even if the release was taken back
  const pref = (client.contactPref || "").toLowerCase();
  const prefersCall = /call/.test(pref) && !/text/.test(pref);
  const [mode, setMode] = useState(saved?.mode ?? (prefersCall && preset == null ? "Log" : "Message"));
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
  const firstName = toObj?.id === "client" ? client.first : toObj?.name.split(" ")[0];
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
        {(client.safetyNote || client.contactPref) && (
          <div className={cx("flex items-start gap-2 rounded-md border px-3 py-2.5 text-sm", client.safetyNote ? "border-[#E9C3B8] bg-[#F8ECE7] text-[#6E2014]" : "border-[rgba(36,36,44,0.12)] bg-[#F5F3EE] text-[#24242C]")}>
            {client.safetyNote ? <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> : <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#40404B]" />}
            <span>
              <span className="block font-semibold">{prefersCall && !client.safetyNote ? `Call ${client.first} first, then log how it went here.` : `${client.first} prefers ${(client.contactPref || "any contact").toLowerCase()}.`}</span>
              {client.safetyNote}
            </span>
          </div>
        )}
        <Segmented options={["Message", "Log a call or visit"]} value={mode === "Log" ? "Log a call or visit" : mode} onChange={(v) => setMode(v === "Message" ? "Message" : "Log")} />
        <p className="-mt-3 text-sm text-[#40404B]">{logging ? "Calls and visits happen outside the app. Record what happened here so the next person knows." : "Write and send from here. It’s logged to the timeline automatically."}</p>
        <div>
          <Label>{logging ? "Who you spoke with" : "To"}</Label>
          <ul className="space-y-1.5">
            {recipients.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  disabled={!r.allowed}
                  onClick={() => setTo(r.id)}
                  className={cx(
                    "flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition",
                    to === r.id ? "border-[#252E63] bg-[#252E63]/[0.04]" : "border-[rgba(36,36,44,0.12)] hover:border-[rgba(36,36,44,0.28)]",
                    !r.allowed && "cursor-not-allowed bg-[#FFFBF2] opacity-70 hover:border-[rgba(36,36,44,0.12)]"
                  )}
                >
                  <span className={cx("flex h-4 w-4 items-center justify-center rounded-full border", to === r.id ? "border-[#252E63]" : "border-[rgba(36,36,44,0.22)]")}>
                    {to === r.id && <span className="h-2 w-2 rounded-full bg-[#252E63]" />}
                  </span>
                  <span className="flex-1">
                    <span className="lr-b2 block text-[#24242C]">{r.name}</span>
                    <span className="block text-xs text-[#40404B]">{r.rel}</span>
                  </span>
                  {!r.allowed && <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#634700]"><Lock className="h-4 w-4" /> Release needed</span>}
                </button>
              </li>
            ))}
          </ul>
          {!state.releaseVerified && client.support.length > 0 && (
            <p className="mt-2 text-sm text-[#40404B]">
              Support circle contacts unlock once the legal release is verified.{" "}
              <button onClick={onJumpToConsent} className="font-semibold text-[#252E63] underline underline-offset-2">Review release</button>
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
                  <button key={o} type="button" onClick={() => setOutcome(o)} aria-pressed={outcome === o} className={cx("rounded-full border px-2.5 py-1 text-xs font-semibold transition", outcome === o ? "border-[#252E63] bg-[#252E63] text-[#FFF4DC]" : "border-[rgba(36,36,44,0.12)] bg-white text-[#24242C] hover:border-[#252E63]/40")}>{o}</button>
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
              <p className="mt-1.5 text-sm text-[#40404B]">{textOnly ? `${client.first} asked for text only, so email and portal are off.` : `${CHANNELS.find((c) => c.id === channel).hint}.`}</p>
            </div>

            <div>
              <Label htmlFor="contact-msg">Message</Label>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {Object.entries(templates).map(([k, v]) => (
                  <button key={k} type="button" onClick={() => setBody(v)} className="rounded-full border border-[rgba(36,36,44,0.12)] bg-white px-2.5 py-1 text-xs font-semibold text-[#24242C] hover:border-[#252E63]/40 hover:bg-[#252E63]/[0.03]">{k}</button>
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
              <p className="mt-1.5 flex justify-between text-xs text-[#4A4A55]"><span>{body.length}/480</span><span className="hidden md:inline"><Kbd>⌘</Kbd> <Kbd>↵</Kbd> to send</span></p>
              <DraftLine on={drafted} onDiscard={onDiscard} />
            </div>
          </>
        )}

        <div className="rounded-lg border border-[rgba(36,36,44,0.12)]">
          <p className="lr-b3 border-b border-[rgba(36,36,44,0.08)] px-3 py-2 text-[#40404B]">For the care team</p>
          <div className="space-y-3 p-3">
            {!logging && <div className="flex items-center justify-between">
              <span>
                <span className="lr-b2 block text-[#24242C]">Add an internal note</span>
                <span className="block text-sm text-[#40404B]">Saved to the timeline. Never sent to {toObj?.name || client.first}.</span>
              </span>
              <Switch checked={noteOn} onChange={setNoteOn} label="Add an internal note" />
            </div>}
            {!logging && noteOn && (
              <textarea id="contact-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What the next person should know…" className={cx(inputCls, "resize-none")} aria-label="Internal note" />
            )}
            <div className={cx("flex items-center justify-between", !logging && "border-t border-[rgba(36,36,44,0.08)] pt-3")}>
              <span className="lr-b2 text-[#24242C]">Schedule a follow-up</span>
              <Switch checked={followUp} onChange={setFollowUp} label="Schedule a follow-up" />
            </div>
            {followUp && <input type="date" value={followDate} onChange={(e) => setFollowDate(e.target.value)} className={inputCls} aria-label="Follow-up date" />}
          </div>
        </div>
      </div>
    </Drawer>
  );
}

function TransferDrawer({ client, offline, preset, onClose, onTransfer }) {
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
        <div className="mb-4 flex items-start gap-2 rounded-md border border-[#F1D9A0] bg-[#FCF0D2] px-3 py-2.5 text-sm text-[#634700]">
          <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
          Transfers reassign the record, so they need a live connection. Log a contact instead and transfer once you’re back online.
        </div>
      )}
      <div className="space-y-5">
        <div>
          <Label>Receiving case manager</Label>
          <p className="-mt-1 mb-2 text-sm text-[#40404B]">{rankingNote(hoursLeft, client.first)}</p>
          <ul className="space-y-1.5">
            {ranked.map((m) => (
              <li key={m.name}>
                <button
                  type="button"
                  disabled={offline}
                  onClick={() => setTo(m.name)}
                  className={cx("flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition disabled:opacity-60", to === m.name ? "border-[#252E63] bg-[#252E63]/[0.04]" : "border-[rgba(36,36,44,0.12)] hover:border-[rgba(36,36,44,0.28)]")}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F3EE] text-xs font-semibold text-[#24242C]">{m.name.replace(". ", "")[0]}{m.name.split(" ")[1][0]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[#24242C]">
                      {m.name}
                      {m.best && <span className="rounded bg-[#252E63] px-1.5 py-px text-xs font-semibold text-[#FFF4DC]">Best fit</span>}
                      {m.mostRoom && <span className="rounded bg-[#252E63]/[0.07] px-1.5 py-px text-xs font-semibold text-[#252E63]">Most room</span>}
                    </span>
                    <span className="block text-xs text-[#40404B]">{m.focus}</span>
                    <span className={cx("mt-0.5 block text-sm", m.room > 0 && m.inTime ? "text-[#252E63]" : "text-[#7A380C]")}>{m.reason}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs tabular-nums text-[#40404B]">{m.load} of {m.cap}</span>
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
        <label className="flex items-start gap-3 rounded-lg border border-[rgba(36,36,44,0.12)] p-3">
          <input type="checkbox" checked={warm} onChange={(e) => setWarm(e.target.checked)} disabled={offline} className="mt-0.5 h-4 w-4 accent-[#252E63]" />
          <span>
            <span className="block text-sm font-semibold text-[#24242C]">Warm handoff</span>
            <span className="block text-sm text-[#40404B]">Schedule a three-way intro so {client.first} meets their new case manager with you there.</span>
          </span>
        </label>
        <p className="text-sm text-[#40404B]">{client.first} stays on your caseload until the receiving case manager accepts.</p>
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
    <section ref={cardRef} className={cx("rounded-lg border bg-white p-5 transition-shadow", highlight ? "border-[#252E63] shadow-[0_0_0_3px_rgba(37,46,99,0.12)]" : "border-[rgba(36,36,44,0.12)]")}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="lr-h3 text-[#24242C]">Support circle</h3>
          <p className="mt-0.5 text-sm text-[#40404B]">People {client.first} has authorized us to update. Managed through Family Support Network.</p>
        </div>
        <Users className="h-4 w-4 shrink-0 text-[#4A4A55]" />
      </div>

      {client.support.length > 0 && (
        <div className={cx("mt-4 flex items-center justify-between gap-3 rounded-md px-3 py-2.5", verified ? "bg-[#E9EBF6]" : "bg-[#FCF0D2]")}>
          <span className="flex items-center gap-2 text-sm font-semibold text-[#24242C]">
            {verified ? <ShieldCheck className="h-4 w-4 text-[#252E63]" /> : <ShieldAlert className="h-4 w-4 text-[#634700]" />}
            {verified ? "Legal release verified" : "Legal release not verified"}
          </span>
          <Switch checked={verified} onChange={toggle} label="Legal release verified" disabled={offline} />
        </div>
      )}
      {offline && client.support.length > 0 && <p className="mt-2 text-sm text-[#40404B]">Consent changes need a live connection.</p>}

      {confirming && !verified && (
        <div className="mt-3 rounded-md border border-[rgba(36,36,44,0.12)] p-3 lr-rise">
          <label className="flex items-start gap-2 text-sm text-[#24242C]">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#252E63]" />
            I reviewed the signed release and waiver on file (Form R-7, signed by {client.first}) and it covers the scopes listed below.
          </label>
          <div className="mt-3 flex justify-end gap-2">
            <Btn variant="ghost" className="px-2.5 py-1.5" onClick={() => setConfirming(false)}>Cancel</Btn>
            <Btn className="px-2.5 py-1.5" disabled={!checked} onClick={() => { onVerify(true); setConfirming(false); }}>Confirm verification</Btn>
          </div>
        </div>
      )}

      {!verified && !confirming && client.support.length > 0 && (
        <p className="mt-3 text-sm text-[#634700]">
          Updates to this circle are blocked. Verify the signed release before sharing anything about {client.first}.
        </p>
      )}

      {client.support.length === 0 ? (
        <div className="mt-4 rounded-md border border-dashed border-[rgba(36,36,44,0.22)] px-3 py-3 text-sm text-[#40404B]">
          <p className="text-sm font-semibold text-[#24242C]">No one authorized yet</p>
          <p className="mt-0.5">{client.first} can add people from the client app. Each person needs a signed release (Form R-7) before we share anything.</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[rgba(36,36,44,0.08)]">
          {client.support.map((s) => (
            <li key={s.name} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#24242C]">{s.name}</p>
                  <p className="text-xs text-[#40404B]">{s.rel}</p>
                  <p className="mt-1 tabular-nums text-sm text-[#40404B]">{verified ? s.phone : `(•••) •••-${s.phone.slice(-4)}`}</p>
                </div>
                <button
                  onClick={() => verified && onShare(s.name)}
                  disabled={!verified}
                  title={verified ? "Share an update" : "Blocked until the release is verified"}
                  className={cx(
                    "inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition",
                    verified ? "border-[rgba(36,36,44,0.22)] text-[#24242C] hover:bg-[#F3F1EC]" : "cursor-not-allowed border-[rgba(36,36,44,0.12)] bg-[#FFFBF2] text-[#4A4A55]"
                  )}
                >
                  {verified ? <Send className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                  Share update
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {s.scope.map((sc) => (
                  <span key={sc} className="rounded bg-[#F5F3EE] px-1.5 py-0.5 text-xs font-semibold text-[#40404B]">{sc}</span>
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
            {!last && <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-[rgba(36,36,44,0.14)]" aria-hidden="true" />}
            <span className={cx("relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-white", e.fresh ? "bg-[#252E63] text-[#FFF4DC]" : "bg-[#F5F3EE] text-[#40404B]")}>
              <Icon className="h-4 w-4" />
            </span>
            <div className={cx("min-w-0 flex-1 rounded-md", e.fresh && "-mx-2 -my-1 bg-[#F5F3EE] px-2 py-1")}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="lr-h3 text-[#24242C]">{e.title}</p>
                {e.fresh && <span className="rounded bg-[#252E63] px-1.5 py-px lr-b3 text-[#FFF4DC]">New</span>}
                {e.status === "pending" && (
                  <span className="inline-flex items-center gap-1 rounded border border-[rgba(36,36,44,0.22)] bg-white px-1.5 py-px lr-b3 text-[#40404B]">
                    <CloudOff className="h-4 w-4" /> Queued
                  </span>
                )}
              </div>
              {e.body && <p className="lr-b1 mt-0.5 whitespace-pre-line text-[#24242C]">{e.body}</p>}
              <p className="lr-b3 mt-1.5 text-[#40404B]">{fmtStamp(e.ts)}&nbsp;- {e.author}</p>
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
            <li key={label} className="flex items-center justify-between gap-3 text-sm text-[#24242C]">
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
    <div className="flex flex-col gap-3 border-b border-[rgba(36,36,44,0.08)] py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-md">
        <p className="text-sm font-semibold text-[#24242C]">{title}</p>
        <p className="mt-0.5 text-sm text-[#40404B]">{desc}</p>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SettingsView({ sortMode, onSort, shortcutsOn, onShortcuts, reduceMotion, onReduceMotion }) {
  return (
    <div className="lr-fade max-w-2xl">
      <h1 className="lr-h1 text-[#252E63]">Settings</h1>
      <p className="lr-b2 mt-1 text-[#40404B]">Saved on this device. Account, notification and team settings would sit here in the full product.</p>
      <section className="mt-5 rounded-lg border border-[rgba(36,36,44,0.12)] bg-white px-5" aria-label="Caseload settings">
        <SettingsRow title="Default sort" desc="How your caseload is ordered when you open it.">
          <select
            value={sortMode}
            onChange={(e) => onSort(e.target.value)}
            aria-label="Default sort"
            className="rounded-md border border-[rgba(36,36,44,0.12)] bg-white px-2.5 py-1.5 text-base font-semibold text-[#24242C] focus:border-[#252E63] focus:outline-none focus:ring-2 focus:ring-[#252E63]/15"
          >
            {SORTS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </SettingsRow>
        <SettingsRow title="Keyboard shortcuts" desc="J and K to move, C to contact, / to search, ? for the full list. ⌘K and Esc always work.">
          <Switch checked={shortcutsOn} onChange={onShortcuts} label="Keyboard shortcuts" />
        </SettingsRow>
        <SettingsRow title="Reduce motion" desc="Turns off drawer slides and fades. Your device setting is respected either way.">
          <Switch checked={reduceMotion} onChange={onReduceMotion} label="Reduce motion" />
        </SettingsRow>
      </section>
      <section className="mt-4 rounded-lg border border-dashed border-[rgba(36,36,44,0.22)] bg-[#F5F3EE] px-5 py-4" aria-label="Planned settings">
        <p className="text-sm font-semibold text-[#24242C]">Coming with the full product</p>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-[#40404B]">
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
/*  LoopRoots v0.1 Design System (live reference page)                 */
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
  { name: "Loop Ivory", hex: "#FFF4DC", role: "Text and labels on Pine and Slate. Not used as a page background.", ink: "#24242C" },
  { name: "Loop Pine", hex: "#252E63", role: "Main buttons, the open tab, page titles.", ink: "#FFF4DC" },
  { name: "Loop Marigold", hex: "#F4B740", role: "The number in the open tab and count badges. As text, on Pine or Slate only.", ink: "#252E63" },
  { name: "Loop Slate", hex: "#24242C", role: "Body copy, names, form labels.", ink: "#FFF4DC" },
];
const DS_SURFACES = [
  { name: "Card", hex: "#FFFFFF", note: "Elevated content" },
  { name: "Canvas", hex: "#FFFBF2", note: "App background and sidebar" },
  { name: "Tint", hex: "#F5F3EE", note: "Chips, hovers, control tracks" },
  { name: "Muted ink", hex: "#40404B", note: "Metadata, helper text" },
];
const DS_SEMANTIC = [
  { name: "Ember - Overdue", fg: "#80240F", bg: "#F8ECE7", solid: "#943220", use: "Overdue, risk tags, and the risk box on a person’s page. A red pulled toward Slate so it sits with Pine." },
  { name: "Copper - Today", fg: "#7A380C", bg: "#FAEBDD", solid: "#C9651F", use: "Due in under 24 hours. Warmed toward the Ivory canvas." },
  { name: "Gold - Soon", fg: "#634700", bg: "#FCF0D2", solid: "#F4B740", use: "Due in 1 to 3 days. Also marks a support circle that stays locked until the legal release is verified. Marigold deepened until it passes as text." },
  { name: "Stone - Later", fg: "#40404B", bg: "#F5F3EE", solid: "#C9C2B0", use: "More than 3 days out. The canvas tint and muted ink, nothing new." },
  { name: "Pine wash - Stable", fg: "#252E63", bg: "#E9EBF6", solid: "#252E63", use: "Stable, verified releases, counsel covered. A 9% wash of Pine." },
];
const DS_PAIRS = [
  { fg: "#24242C", bg: "#FFFBF2", use: "Body copy on canvas" },
  { fg: "#252E63", bg: "#FFFBF2", use: "H1 headers on canvas" },
  { fg: "#FFF4DC", bg: "#252E63", use: "Main button label, open tab" },
  { fg: "#F4B740", bg: "#252E63", use: "Number in the open tab", large: true },
  { fg: "#F4B740", bg: "#24242C", use: "Marigold accents on Slate", large: true },
  { fg: "#252E63", bg: "#F4B740", use: "Marigold CTA label" },
  { fg: "#40404B", bg: "#FFFBF2", use: "Muted metadata on canvas" },
  { fg: "#80240F", bg: "#F8ECE7", use: "Overdue chip and safety note" },
  { fg: "#FFFFFF", bg: "#943220", use: "Overdue icon box" },
  { fg: "#7A380C", bg: "#FAEBDD", use: "Today chip" },
  { fg: "#803205", bg: "#FAEBDD", use: "Today icon (graphic, 3:1)", large: true },
  { fg: "#634700", bg: "#FCF0D2", use: "Soon chip, locked support circle" },
  { fg: "#40404B", bg: "#F5F3EE", use: "Later chip, tint chips" },
  { fg: "#252E63", bg: "#E9EBF6", use: "Stable icon, verified status" },
  { fg: "#FFFFFF", bg: "#943220", use: "Top of the risk box" },
  { fg: "#5F1C11", bg: "#FDF0EC", use: "Text in the risk box" },
  { fg: "#80240F", bg: "#FADFD8", use: "Risk tag" },
  { fg: "#80240F", bg: "#FFFFFF", use: "Overdue time on a row" },
  { fg: "#803205", bg: "#FFFFFF", use: "Today time on a row" },
  { fg: "#5E4400", bg: "#FBEFCF", use: "Soon tile, Intakes count" },
  { fg: "#383843", bg: "#FFFBF2", use: "Closed tab, issue under a name" },
  { fg: "#43434E", bg: "#FFFBF2", use: "Date, tab number, captions" },
  { fg: "#4A4A55", bg: "#FFFFFF", use: "Filter option at 0" },
  { fg: "#F4B740", bg: "#FFFBF2", use: "Never. Marigold text on the canvas", never: true },
  { fg: "#F4B740", bg: "#FFFFFF", use: "Never. Marigold text on white", never: true },
];
const DS_COUNTS = Object.fromEntries(TABS.map((t) => [t.id, [...SEED_ACTIVE, ...STABLE_GENERATED].filter(t.has).length]));
const DS_TYPE = [
  { token: "H1", cls: "lr-h1 text-[#252E63]", spec: "Montserrat, 26/34, Bold, −0.01em", use: "Page headers, client names", sample: "Aaliyah Rae" },
  { token: "H2", cls: "lr-h2 text-[#24242C]", spec: "Montserrat, 19/26, Bold", use: "Section and drawer headers", sample: "Activity timeline" },
  { token: "H3", cls: "lr-h3 text-[#24242C]", spec: "Montserrat, 16/22, 650", use: "Card titles, names in lists", sample: "Support circle" },
  { token: "B1", cls: "lr-b1 text-[#24242C]", spec: "Montserrat, 16/23, 550", use: "Notes, timeline copy, drawer body", sample: "Confirmed the Rides pickup for the hearing." },
  { token: "B2", cls: "lr-b2 text-[#24242C]", spec: "Montserrat, 15/21, 550", use: "Metadata, helper text, descriptions. The smallest size for anything you read.", sample: "Enrolled Mar 2026, #AF39K" },
  { token: "B3", cls: "lr-b3 text-[#40404B]", spec: "Montserrat, 13/18, Bold, Uppercase, +0.05em", use: "Column headers and card labels. Use sparingly. Other small labels are 14px.", sample: "Today, 8:42 AM" },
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
    <div className="lr-fade">
      <p className="lr-b3 text-[#40404B]">Design system v0.3</p>
      <h1 className="lr-h1 text-[#252E63]">Design system</h1>
      <p className="lr-b1 mt-2 max-w-2xl text-[#24242C]">
        The tokens, type and components behind Porchlight. Every screen draws from this page. Contrast ratios below are calculated live from the hex values.
      </p>

      {/* Brand colors */}
      <DsSection eyebrow="Foundations" title="Brand palette">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {DS_BRAND.map((c) => (
            <div key={c.name} className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-white">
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
            <div key={c.name} className="flex items-center gap-3 rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-3">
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
            <div key={t.name} className="flex items-stretch gap-3 overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-white">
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
      <DsSection eyebrow="Accessibility" title="WCAG pairing matrix" note="AA needs 4.5:1 for body text and 3:1 for large text (24px, or 19px bold). Marigold passes AA on Pine and Slate, and the brand still keeps it to numerals, badges, indicator bars and icons there.">
        <div className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-white">
          <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-[#FFFBF2]">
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
                      <span className={cx("rounded-full px-2 py-0.5 text-xs font-semibold", rt.tone === "pass" ? "bg-[#E9EBF6] text-[#252E63]" : "bg-[#F8ECE7] text-[#80240F]")}>{rt.label}</span>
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
      <DsSection eyebrow="Foundations" title="Type scale" note="Montserrat runs the whole product. Bold is for page titles, overdue times and counts. Names and risk tags are Bold too. Strong text and buttons are 650. Controls you can press, like closed tabs, are 600. Everything else is 550, because Montserrat looks thin below that. Playfair Display is kept for the wordmark only.">
        <div className="divide-y divide-[rgba(36,36,44,0.08)] rounded-lg border border-[rgba(36,36,44,0.12)] bg-white">
          {DS_TYPE.map((t) => (
            <div key={t.token} className="grid grid-cols-1 items-center gap-2 px-5 py-4 sm:grid-cols-[56px_minmax(0,1fr)_280px] sm:gap-4">
              <span className="lr-b3 text-[#252E63]">{t.token}</span>
              <span className={t.cls}>{t.sample}</span>
              <span className="lr-b2 text-[#40404B]">{t.spec}<br />{t.use}</span>
            </div>
          ))}
        </div>
      </DsSection>

      {/* CTAs */}
      <DsSection eyebrow="Components" title="Buttons" note="Secondary rests as a Pine outline on a white fill with a soft shadow, then fills Pine on hover. Primary is reserved for committing an action, like Send. Focus rings are 2px Pine with a 2px offset.">
        <div className="overflow-x-auto rounded-lg border border-[rgba(36,36,44,0.12)] bg-white">
          <div className="min-w-[720px]">
          <div className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] gap-4 border-b border-[rgba(36,36,44,0.08)] bg-[#FFFBF2] px-5 py-2.5">
            <span />
            {states.map((st) => <span key={st} className="lr-b3 text-[#40404B]">{stateLabel[st]}</span>)}
          </div>
          {["primary", "secondary", "ghost"].map((v) => (
            <div key={v} className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] items-center gap-4 bg-[#FFFBF2] px-5 py-4">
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
          <div className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] items-center gap-4 bg-[#252E63] px-5 py-4">
            <span className="lr-h3 text-[#FFF4DC]">Marigold<br /><span className="lr-b3 text-[#FFF4DC]/75">Pine only</span></span>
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
            <div key={b} className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-white">
              <div className="p-3">
                <p className="lr-h3 flex items-center gap-2.5 text-[#24242C]">
                  {(() => { const BI = BAND[b].Icon; return <span className={cx("lt-tile", BAND[b].tile)}><BI strokeWidth={b === "stable" ? 3 : 2.25} aria-hidden="true" /></span>; })()}
                  {BAND[b].label}
                </p>
                <p className={cx("mt-2 text-sm tabular-nums", b === "overdue" ? "font-bold" : "font-semibold", BAND[b].time)}>
                  {{ overdue: "2d overdue", today: "12h left", nearing: "2d left", later: "5d left", stable: "1w ago" }[b]}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="lt-tag" data-kind="risk" data-icon><ShieldAlert aria-hidden="true" /> Housing at risk</span>
          <span className="lr-b2 text-[#40404B]">A risk. Always red, always first in the list</span>
          <span className="mx-2 h-4 w-px bg-[#C9C2B0]" />
          <span className="lt-tag" data-kind="survivor" data-icon><HeartHandshake aria-hidden="true" /> Survivor</span>
          <span className="lr-b2 text-[#40404B]">A survivor whose deadline isn’t a safety one</span>
          <span className="mx-2 h-4 w-px bg-[#C9C2B0]" />
          <span className="lt-tag" data-kind="state" data-icon><PencilLine aria-hidden="true" /> Draft</span>
          <span className="lr-b2 text-[#40404B]">A note or message that isn’t finished</span>
        </div>
      </DsSection>

      {/* Component specs */}
      <DsSection eyebrow="Components" title="Case row" note="The one row every list uses, inside one white card. The whole row is a single button, reachable with J and K. At least 52px tall on desktop and 66px on tablets.">
        <CaseList people={SEED_ACTIVE.filter((c) => ["AF39K", "CC88Q", "SV27X"].includes(c.code)).sort(sortQueue)} store={{}} onOpen={() => {}} />
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4 text-sm sm:grid-cols-2">
          {[
            ["Status tile", "36px, 19px icon, 10px corners. 30px with a 17px icon and 9px corners on desktop. Its status word is a tooltip and screen reader text."],
            ["Tile colors", "Overdue white on #943220. Today #803205 on #F9EADC. Soon #5E4400 on #FBEFCF."],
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

      <DsSection eyebrow="Components" title="Risk box" note="One per page, right under the person’s name. The risk, the time left, the reason in one phrase and any safety note all go here, and nowhere else on the page.">
        <div style={{ maxWidth: 480 }}>
          <RiskBox title="Housing at risk" time="3d overdue"><p><b>Housing voucher lapsed</b></p></RiskBox>
        </div>
      </DsSection>

      <DsSection eyebrow="Components" title="Tabs" note="Urgent, This week and Stable. One list shows at a time, and the numbers are always the full totals.">
        <DsTabs />
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4 text-sm sm:grid-cols-2">
          {[
            ["Size", "44px tabs in a 52px outline. 36px in 44px on desktop."],
            ["Corners", "Outer 16, inner 12. Outer 13, inner 9 on desktop."],
            ["Open tab", "Pine fill, Ivory label and Marigold number, both Bold"],
            ["Closed tabs", "No fill. #383843 label, #43434E number, both 600."],
            ["Divider", "1px by 20px, only between two closed tabs"],
            ["Keys", "Left and Right arrows, Home and End"],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold text-[#24242C]">{k}</dt><dd className="text-[#40404B]">{v}</dd></div>
          ))}
        </dl>
      </DsSection>

      <DsSection eyebrow="Components" title="Filter and menus" note="Sheets from the bottom on phones, popovers under or beside their button everywhere else.">
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4 text-sm sm:grid-cols-2">
          {[
            ["Filter", "Area, Due and Program. One choice in each. Opens with ⌘K or Ctrl K."],
            ["Option", "48px tall, 12px corners, 1.5px #E7E3D6 border. Picked: #E5E8F5 fill, Pine border and text."],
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
          <div className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4">
            <p className="lr-h3 text-[#24242C]">Drawer</p>
            <div className="mt-3 flex h-40 overflow-hidden rounded-md border border-[rgba(36,36,44,0.12)] bg-[#F5F3EE]" aria-hidden="true">
              <div className="flex-1" />
              <div className="flex w-1/2 flex-col bg-white shadow-xl">
                <div className="border-b border-[rgba(36,36,44,0.08)] px-3 py-2"><span className="block h-2 w-16 rounded bg-[#24242C]" /><span className="mt-1 block h-1.5 w-24 rounded bg-[#C9C2B0]" /></div>
                <div className="flex-1 space-y-1.5 p-3"><span className="block h-1.5 w-full rounded bg-[#E7E1D0]" /><span className="block h-1.5 w-4/5 rounded bg-[#E7E1D0]" /><span className="block h-6 w-full rounded border border-[rgba(36,36,44,0.12)]" /></div>
                <div className="flex justify-end gap-1.5 border-t border-[rgba(36,36,44,0.08)] px-3 py-2"><span className="h-4 w-10 rounded bg-[#F5F3EE]" /><span className="h-4 w-14 rounded bg-[#252E63]" /></div>
              </div>
            </div>
            <ul className="lr-b2 mt-3 list-disc space-y-1 pl-4 text-[#24242C]">
              <li>Slides in from the right, 460px on desktop, full width on phones.</li>
              <li>Title says the action and the subtitle says who, for example “Contact” above “Terrence Brooks - #CC88Q”.</li>
              <li>Footer stays pinned. Cancel is ghost, the commit is primary and names what happens. Contact says Close, because unfinished writing is kept.</li>
              <li>Esc closes. Focus starts in the first field you need to type in, skipping choices that come preselected, and returns to the row that opened it.</li>
            </ul>
            <p className="lr-h3 mt-5 text-[#24242C]">Draft line</p>
            <div className="mt-3 rounded-md bg-[#FFFBF2] px-3" aria-hidden="true">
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
          <div className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4">
            <p className="lr-h3 text-[#24242C]">Toggle</p>
            <div className="mt-3 flex flex-wrap items-center gap-6 rounded-md bg-[#FFFBF2] p-4">
              {[["On", true, false], ["Off", false, false], ["Disabled", false, true]].map(([lbl, on, dis]) => (
                <span key={lbl} className="flex flex-col items-center gap-1.5">
                  <Switch checked={on} onChange={() => {}} label={`${lbl} example`} disabled={dis} />
                  <span className="lr-b2 text-[#40404B]">{lbl}</span>
                </span>
              ))}
            </div>
            <ul className="lr-b2 mt-3 list-disc space-y-1 pl-4 text-[#24242C]">
              <li>44 by 24 track, 20px knob. Pine when on, #7C7C88 when off (3.6:1 on canvas).</li>
              <li>The label states the current fact, so it changes with the switch: “Legal release verified” and “Legal release not verified”.</li>
              <li>Anything with legal weight asks for an inline confirmation before it turns on.</li>
              <li>If there’s nothing to act on, hide the toggle and explain why instead of disabling it.</li>
            </ul>
          </div>
        </div>
      </DsSection>

      <DsSection eyebrow="Guidelines" title="Voice and tone" note="Case managers read this between calls, often on a phone. Write like a calm coworker who knows the case.">
        <div className="overflow-hidden rounded-lg border border-[rgba(36,36,44,0.12)] bg-white">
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
                <span className="flex items-start gap-1.5 text-sm text-[#252E63]"><Check className="mt-0.5 h-4 w-4 shrink-0" /> {yes}</span>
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
            <div key={size} className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4">
              <p className="lr-b3 text-[#40404B]">{size}px: {size === 16 ? "inline and controls" : "headers and close buttons"}</p>
              <div className="mt-3 grid grid-cols-6 gap-3">
                {DS_ICONS.map(([name, Icon]) => (
                  <span key={name} title={name} className="flex h-10 items-center justify-center rounded-md bg-[#F5F3EE] text-[#252E63]">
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
        <div className="flex items-start gap-4 rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#252E63] text-[#F4B740]"><ImageIcon className="h-5 w-5" /></span>
          <ul className="lr-b1 list-disc space-y-1 pl-4 text-[#24242C]">
            <li>No AI-generated images or illustrations, anywhere.</li>
            <li>Photography is real and free-use (Unsplash, Pexels), showing dignity, connection and support networks.</li>
            <li>No incarceration imagery: bars, handcuffs, chain-link. No pity framing, cold clinical looks or dark filters.</li>
            <li>Inside the product, clients appear as initials on Pine. Faces are never needed to do the work.</li>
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
            ["Focus ring", "2px + 2px", "Pine ring, offset on canvas"],
          ].map(([k, v, n]) => (
            <div key={k} className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4">
              <p className="lr-b3 text-[#40404B]">{k}</p>
              <p className="mt-1 text-[22px] font-bold text-[#252E63]">{v}</p>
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
          <button onClick={() => onRoute(m)} disabled={m.room <= 0} className="flex w-full items-start justify-between gap-3 rounded-md border border-[rgba(36,36,44,0.12)] px-3 py-2 text-left hover:border-[#252E63] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#252E63] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-[rgba(36,36,44,0.12)]">
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[#24242C]">{m.name}</span>
              <span className="block text-xs text-[#40404B]">{m.focus}&nbsp;- <span className="whitespace-nowrap">{m.load} of {m.cap}</span></span>
              <span className={cx("mt-0.5 block text-sm", m.room > 0 && m.inTime ? "text-[#252E63]" : "text-[#7A380C]")}>{m.reason}</span>
            </span>
            {m.best && <span className="shrink-0 rounded bg-[#252E63] px-1.5 py-px text-xs font-semibold text-[#FFF4DC]">Best fit</span>}
            {m.mostRoom && <span className="shrink-0 rounded bg-[#E9EBF6] px-1.5 py-px text-xs font-semibold text-[#252E63]">Most room</span>}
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
      <button type="button" onClick={onBack} aria-keyshortcuts="Escape" className="lt-ring lr-b3 inline-flex min-h-[44px] items-center gap-2 rounded-md text-[#24242C] hover:text-[#252E63]">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to intakes
      </button>
      <div className="lt-ihead" style={{ marginTop: 8 }}>
        <span className="lt-face" aria-hidden="true">{initials(it)}</span>
        <div className="min-w-0">
          <h1 className="lr-h1 text-[#252E63]">{fullName(it)}</h1>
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
      <p className="mb-4 text-sm text-[#40404B]">Pick a case manager. Best fit is first.</p>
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
    <li className="rounded-md border border-[rgba(36,36,44,0.12)] bg-white">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3.5 md:flex-nowrap md:gap-4">
        <Avatar c={it} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
            <span data-name>{shortName(it)}</span>
            <span className="tabular-nums text-xs font-semibold text-[#40404B]">#{it.code}</span>
            {it.stakes && (
              <span className="lt-tag" data-kind="risk" data-icon><ShieldAlert aria-hidden="true" /> {it.stakes}</span>
            )}
          </p>
          <p className="text-sm text-[#40404B]">{it.source}&nbsp;- <span className="whitespace-nowrap">{it.received}</span>{it.contactPref ? `\u00a0- Prefers ${it.contactPref.toLowerCase()}` : ""}</p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-[#F5F3EE] px-2.5 py-1 text-xs font-semibold text-[#24242C] lg:inline-flex"><p.Icon className="h-4 w-4" /> {it.program}</span>
        <div className="flex w-full gap-2 md:w-auto">
          <Btn variant="ghost" className="flex-1 py-1.5 md:flex-none" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "Hide" : "Review"}
          </Btn>
          <Btn variant="secondary" className="flex-1 py-1.5 md:flex-none" aria-expanded={routing} onClick={() => setRouting((r) => !r)}>Route</Btn>
          <Btn className="flex-1 py-1.5 md:flex-none" onClick={onAccept}>Accept</Btn>
        </div>
      </div>
      {open && (
        <div className="lr-rise border-t border-[rgba(36,36,44,0.08)] px-4 py-4">
          <p className="lr-h3 text-[#24242C]">{fullName(it)}</p>
          {it.safetyNote && (
            <p className="mt-2 flex items-start gap-2 rounded-md border border-[#E9C3B8] bg-[#F8ECE7] px-3 py-2 text-sm text-[#6E2014]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> <span>{it.safetyNote}</span>
            </p>
          )}
          <p className="lr-b3 mt-3 text-[#40404B]">Referral notes</p>
          <p className="lr-b1 mt-1 text-[#24242C]">{it.notes}</p>
          <p className="lr-b3 mt-4 text-[#40404B]">Asking for</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {it.needs.map((n) => <span key={n} className="rounded-full bg-[#F5F3EE] px-2.5 py-1 text-xs font-semibold text-[#24242C]">{n}</span>)}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EBF6] px-2.5 py-1 text-xs font-semibold text-[#252E63]"><p.Icon className="h-4 w-4" /> {p.name}</span>
          </div>
        </div>
      )}
      {routing && (
        <div className="lr-rise border-t border-[rgba(36,36,44,0.08)] px-4 py-4">
          <p className="lr-b3 text-[#40404B]">Route to a case manager</p>
          <p className="mt-1 text-sm text-[#40404B]">{INTAKE_WINDOW[it.stakes] != null && <>First contact is due within {INTAKE_WINDOW[it.stakes]}&nbsp;hours. </>}{rankingNote(INTAKE_WINDOW[it.stakes] ?? null, it.first)}</p>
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
      className="pointer-events-auto flex items-start gap-2.5 rounded-lg bg-[#252E63] px-4 py-3 text-sm text-[#FFF4DC] shadow-xl lr-rise"
      onPointerEnter={() => setOver(true)}
      onPointerLeave={() => setOver(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {t.tone === "success" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4B740]" /> : <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4B740]" />}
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
  const allClients = useMemo(() => {
    if (mode === "empty") return [...accepted];
    const base = [...SEED_ACTIVE, ...STABLE_GENERATED];
    return mode === "rush" ? [...base, ...RUSH_GENERATED, ...accepted] : [...base, ...accepted];
  }, [mode, accepted]);
  const byCode = useMemo(() => Object.fromEntries(allClients.map((c) => [c.code, c])), [allClients]);
  const modeCounts = useMemo(() => {
    const base = [...SEED_ACTIVE, ...STABLE_GENERATED, ...accepted];
    return { normal: base.filter(inUrgent).length, rush: [...base, ...RUSH_GENERATED].filter(inUrgent).length };
  }, [accepted]);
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
    <div className={cx("font-ui lt-app flex w-full overflow-hidden bg-[#FFFBF2] text-[#24242C] antialiased", reduceMotion && "lr-still")}>
      <GlobalStyles />
      <a href="#lt-main" className="lt-skip" onClick={(e) => { e.preventDefault(); scrollRef.current?.focus(); }}>Skip to content</a>

      {/* ---------------- Tablet rail and desktop sidebar ---------------- */}
      <aside className="lt-side">
        <a {...linkTo("caseload")} className="lt-mark lt-ring" aria-label="Porchlight, go to Caseload" translate="no">
          <span className="lt-side-short">P</span><span className="lt-side-full">Porchlight</span>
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
          {demo("side")}
          {account("side")}
        </div>
      </aside>

      {/* ---------------- Main ---------------- */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="lt-top">
          <a {...linkTo("caseload")} className="lt-mark lt-ring" aria-label="Porchlight, go to Caseload" translate="no">Porchlight</a>
          <div className="lt-top-right">
            {demo("top")}
            {account("top")}
          </div>
        </header>

        {offline && (
          <div role="status" className="lt-offline flex flex-wrap items-start gap-x-3 border-b border-[rgba(36,36,44,0.22)] bg-[#F5F3EE] px-4 py-1.5 text-sm text-[#24242C] md:px-7">
            <CloudOff className="mt-2 h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 flex-1 basis-60 py-[5px]">You’re offline. Notes and messages will sync when you reconnect. Transfers and consent changes are paused.</span>
            <button onClick={() => toast("Still offline. We’ll retry automatically.")} className="lt-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-md font-semibold text-[#24242C] hover:underline max-md:ml-7 lg:min-h-[32px]">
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
                <span className="inline-flex flex-wrap items-center gap-2 text-sm text-[#24242C]">
                  <span className={cx("flex h-6 w-6 items-center justify-center rounded", t.box)}><t.Icon className="h-4 w-4" aria-hidden="true" /></span>
                  {c.issue}
                  <DueChip c={c} />
                </span>
              );
              return (
                <div className="lr-fade">
                  <div className="flex items-center justify-between">
                    <button onClick={backToCaseload} aria-keyshortcuts="Escape" className="inline-flex items-center gap-2 lr-b3 text-[#24242C] hover:text-[#252E63]">
                      <ArrowLeft className="h-4 w-4" /> Back to caseload
                    </button>
                    <span className={cx("hidden items-center gap-3 text-xs text-[#40404B]", shortcutsOn && "md:flex")} aria-hidden="true">
                      <span className="flex items-center gap-1"><Kbd>C</Kbd> contact</span>
                      <span className="flex items-center gap-1"><Kbd>esc</Kbd> back</span>
                    </span>
                  </div>

                  <div className="mt-4 border-y border-[rgba(36,36,44,0.12)] py-6">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <Avatar c={c} size="xl" />
                      <div className="flex min-w-0 flex-1 flex-col items-start justify-between gap-3 lg:flex-row lg:items-center lg:gap-4">
                        <div className="min-w-0">
                          <h1 className="lr-h1 text-[#252E63]">{fullName(c)}</h1>
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#24242C]">
                            <span className="tabular-nums">#{c.code}</span>
                            <span className="hidden h-4 w-px bg-[#C9C2B0] sm:block" />
                            <span className="hidden sm:inline">Enrolled {c.enrolled}</span>
                            {c.contactPref && (
                              <>
                                <span className="h-4 w-px bg-[#C9C2B0]" />
                                <span className="inline-flex items-center gap-1"><MessageSquare className="h-4 w-4 text-[#40404B]" /> {c.contactPref}</span>
                              </>
                            )}
                          </p>
                        </div>
                        {c.tier !== "stable" && !stakes && <span className="hidden lg:block">{issueLine}</span>}
                      </div>
                    </div>
                    <div className="sm:pl-[120px]">
                      {c.tier !== "stable" && !stakes && <div className="mt-4 lg:hidden">{issueLine}</div>}
                      {/* Every risk about this person lives in this one box, right under the name. */}
                      {((stakes && c.tier !== "stable") || c.safetyNote) && (
                        <div className="mt-5">
                          <RiskBox title={stakes || "Safety note"} time={stakes ? c.due : null} note={c.safetyNote}>
                            {stakes && <p><b>{RISK_REASON[c.issue]}</b></p>}
                            {survivorMarked(c) && <SurvivorMarker />}
                          </RiskBox>
                        </div>
                      )}
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <Btn variant="secondary" className="min-h-[44px]" data-contact-button title={st.draft ? `Finish ${draftWord(st.draft)} (C)` : "Contact (C)"} aria-keyshortcuts="C" onClick={() => setDrawer({ type: "contact" })}>
                          {st.draft ? <><PencilLine className="h-4 w-4" /> Finish {draftWord(st.draft)}</> : <><MessageSquare className="h-4 w-4" /> Contact</>}
                        </Btn>
                        <Btn variant="secondary" className="min-h-[44px]" onClick={() => setDrawer({ type: "transfer", preset: isTopPriority(c) ? "handoff" : undefined })} disabled={!!st.transferTo}>
                          <ArrowLeftRight className="h-4 w-4" /> {st.transferTo ? "Transfer requested" : "Transfer"}
                        </Btn>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="mt-6 flex flex-wrap items-center gap-2 sm:pl-[120px]">
                      {c.legal ? (
                        <span title={`A Legal Aid attorney is assigned for ${(c.legalReason || "a legal matter").toLowerCase()}. The program pays, ${c.first} doesn’t.`} className="inline-flex items-center gap-1.5 rounded-[14px] border border-[#252E63]/20 bg-[#E9EBF6] px-3 py-1 text-xs font-semibold text-[#252E63]">
                          <Scale className="h-4 w-4 shrink-0" /> Legal Aid counsel&nbsp;- {c.legalReason || "Legal matter"}&nbsp;- Covered by the program
                        </span>
                      ) : st.legalReferral ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(36,36,44,0.22)] bg-white px-3 py-1 text-xs font-semibold text-[#40404B]">
                          <Clock className="h-4 w-4" /> Legal Aid referral pending
                        </span>
                      ) : (
                        <button
                          onClick={() => { update(c, (s) => ({ ...s, legalReferral: true })); addEntry(c, { type: "legal", title: "Referred to Legal Aid", body: "Referral sent for a counsel intake. Covered by the program if accepted." }); toast("Referral sent to Legal Aid.", "success"); }}
                          className="inline-flex items-center gap-1.5 rounded-[14px] border border-dashed border-[rgba(36,36,44,0.22)] bg-white px-3 py-1 text-xs font-semibold text-[#40404B] hover:border-[#252E63]/40 hover:text-[#252E63]"
                        >
                          <Scale className="h-4 w-4" /> No counsel assigned&nbsp;- Refer to Legal Aid
                        </button>
                      )}
                      <span className="mx-1 hidden h-4 w-px bg-[#C9C2B0] lg:block" aria-hidden="true" />
                      {c.programs.map((pr) => {
                        const p = programPillar(pr);
                        const inCtx = filter.program ? filter.program === pr : !!filter.area && p?.id === filter.area;
                        return (
                          <span
                            key={pr}
                            title={p?.name}
                            className={cx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold", inCtx ? "border-[#252E63] bg-[#252E63] text-[#FFF4DC]" : "border-[rgba(36,36,44,0.12)] bg-white text-[#24242C]")}
                          >
                            {p && <p.Icon className="h-4 w-4" />} {pr}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {st.transferTo && (
                    <div className="mt-4 flex items-center gap-2 rounded-md border border-[rgba(36,36,44,0.22)] bg-[#FFFBF2] px-4 py-2.5 text-sm text-[#24242C]">
                      <ArrowLeftRight className="h-4 w-4" /> Transfer to {st.transferTo} is waiting for their acceptance. {c.first} stays with you until then.
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <section className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-6 lg:col-span-2">
                      <div className="mb-5 flex items-center justify-between">
                        <h2 className="lr-h3 text-[#24242C]">Activity timeline</h2>
                        <button onClick={() => setDrawer({ type: "contact" })} className="text-sm font-semibold text-[#252E63] hover:underline">+ Message or log a call</button>
                      </div>
                      <Timeline entries={st.timeline} />
                    </section>

                    <div className="space-y-6">
                      {c.nextStep && (
                        <section className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-5">
                          <p className="lr-b3 text-[#40404B]">Next step</p>
                          <p className="mt-1.5 text-sm text-[#24242C]">{c.nextStep}</p>
                        </section>
                      )}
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
                      <section className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-5 text-sm">
                        <p className="lr-b3 text-[#40404B]">Case details</p>
                        <dl className="mt-3 space-y-2">
                          <div className="flex justify-between"><dt className="text-[#40404B]">Area</dt><dd className="font-semibold">{PILLAR_BY_ID[c.pillar].name}</dd></div>
                          <div className="flex justify-between"><dt className="text-[#40404B]">Case manager</dt><dd className="font-semibold">{ME.name}</dd></div>
                          <div className="flex justify-between"><dt className="text-[#40404B]">Status</dt><dd className="font-semibold">{st.transferTo ? "Transfer pending" : "Active"}</dd></div>
                          <div className="flex justify-between gap-3"><dt className="text-[#40404B]">Priority</dt><dd className="text-right font-semibold">{isTopPriority(c) ? "Urgent" : c.tier === "stable" ? "Stable" : t.label}</dd></div>
                          <div className="flex justify-between"><dt className="text-[#40404B]">Enrolled</dt><dd className="font-semibold">{c.enrolled}</dd></div>
                          <div className="flex justify-between"><dt className="text-[#40404B]">Contact</dt><dd className="font-semibold">{c.contactPref || "Any"}</dd></div>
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
                <h1 className="lr-h1 text-[#252E63]">Intakes</h1>
                {!phone && <p className="lr-b2 mt-1 text-[#40404B]">New referrals waiting on a case manager. People at risk first, then newest.</p>}
                {intakes.length === 0 ? (
                  <div className="mt-10 flex flex-col items-center text-center">
                    <CheckCircle2 className="h-8 w-8 text-[#252E63]" />
                    <p className="mt-3 text-sm font-semibold">All caught up</p>
                    <p className="text-sm text-[#40404B]">Accepted referrals are on your caseload.</p>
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
                <p className="lr-b3 text-[#40404B]">Workload</p>
                <h1 className="lr-h1 text-[#252E63]">Reports</h1>
                <p className="lr-b2 mt-1 text-[#40404B]">Workload view for {ME.name}</p>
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
                          <div key={tl.label} className="rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-4">
                            <p className="text-xs text-[#40404B]">{tl.label}</p>
                            <p className="mt-1 text-2xl font-semibold tabular-nums text-[#24242C]">{tl.value}</p>
                          </div>
                        ))}
                      </div>
                      <section className="mt-6 rounded-lg border border-[rgba(36,36,44,0.12)] bg-white p-6">
                        <h2 className="lr-h3 text-[#24242C]">Open items by area</h2>
                        <p className="text-sm text-[#40404B]">Urgent and This week, across the 6 program areas</p>
                        <ul className="mt-5 space-y-3">
                          {PILLARS.map((p) => {
                            const n = flagCounts[p.id] || 0;
                            return (
                              <li key={p.id} className="grid grid-cols-[96px_1fr_32px] items-center gap-3 text-sm sm:grid-cols-[180px_1fr_32px]">
                                <span className="flex items-center gap-2 text-[#24242C]"><p.Icon className="h-4 w-4 text-[#40404B]" /> {p.short}</span>
                                <span className="h-2.5 overflow-hidden rounded-full bg-[#F5F3EE]">
                                  <span className="block h-full rounded-full bg-[#252E63]" style={{ width: `${(n / max) * 100}%` }} />
                                </span>
                                <span className="text-right tabular-nums text-[#40404B]">{n}</span>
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
                <h1 className="lr-h1 text-[#252E63]">Search</h1>
                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4A55]" />
                  <input
                    autoFocus
                    aria-label="Search everyone"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Name, case ID, issue or program…"
                    className="w-full rounded-lg border border-[rgba(36,36,44,0.12)] bg-white py-3 pl-11 pr-4 text-base focus:border-[#252E63] focus:outline-none focus:ring-2 focus:ring-[#252E63]/15"
                  />
                </div>
                <p className="mt-2 text-sm text-[#40404B]">Searches everyone, even with a filter on.</p>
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
      {openedIntake && drawer?.type === "route" && (
        <RouteDrawer it={openedIntake} onClose={() => setDrawer(null)} onRoute={(cm) => routeIntake(openedIntake, cm)} />
      )}
      {selected && drawer?.type === "transfer" && (
        <TransferDrawer
          client={selected}
          offline={offline}
          preset={drawer.preset}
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
      <div className="pointer-events-none fixed bottom-24 left-4 right-4 z-[60] flex flex-col gap-2 md:bottom-5 md:left-auto md:right-5 md:w-[360px]" aria-live="polite">
        {toasts.map((t) => <Toast key={t.id} t={t} onDone={dropToast} />)}
      </div>
    </div>
  );
}