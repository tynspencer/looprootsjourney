import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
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
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  CloudOff,
  Command,
  CornerDownLeft,
  CornerUpLeft,
  FileText,
  GraduationCap,
  HeartHandshake,
  Home,
  Inbox,
  LayoutGrid,
  Lock,
  MessageSquare,
  MoreHorizontal,
  Palette,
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
/*  Pine #003E07 · Slate #343434 · Ivory #FFF8E3 · Marigold #ECB748      */
/* ------------------------------------------------------------------ */

/* Compiled rules for every custom-value Tailwind class in this file (brand colors, exact sizes).
   Shipped inline so the brand renders even where Tailwind can't generate arbitrary values,
   such as previews that load a fixed Tailwind stylesheet. Regenerate if classes change. */
const BRAND_UTILITIES = String.raw`.left-\[15px\]{left:15px}.z-\[60\]{z-index:60}.ml-\[38px\]{margin-left:38px}.h-\[3px\]{height:3px}.h-\[calc\(100\%-24px\)\]{height:calc(100% - 24px)}.max-h-\[52vh\]{max-height:52vh}.w-\[232px\]{width:232px}.w-\[3px\]{width:3px}.min-w-\[15rem\]{min-width:15rem}.min-w-\[640px\]{min-width:640px}.min-w-\[720px\]{min-width:720px}.max-w-\[1080px\]{max-width:1080px}.max-w-\[360px\]{max-width:360px}.max-w-\[460px\]{max-width:460px}.max-w-\[calc\(100\%\+2rem\)\]{max-width:calc(100% + 2rem)}.grid-cols-\[120px_repeat\(4\2c minmax\(0\2c 1fr\)\)\]{grid-template-columns:120px repeat(4,minmax(0,1fr))}.grid-cols-\[96px_1fr_32px\]{grid-template-columns:96px 1fr 32px}.divide-\[rgba\(52\2c 52\2c 52\2c 0\.08\)\]>:not([hidden])~:not([hidden]){border-color:rgba(52,52,52,.08)}.border-\[1\.5px\]{border-width:1.5px}.rounded-\[14px\]{border-radius:14px}.border-\[\#003E07\]{--tw-border-opacity:1;border-color:rgb(0 62 7/var(--tw-border-opacity,1))}.border-\[\#003E07\]\/20{border-color:rgba(0,62,7,.2)}.border-\[\#003E07\]\/30{border-color:rgba(0,62,7,.3)}.border-\[\#343434\]{--tw-border-opacity:1;border-color:rgb(52 52 52/var(--tw-border-opacity,1))}.border-\[\#343434\]\/15{border-color:rgba(52,52,52,.15)}.border-\[\#CFC8B6\]{--tw-border-opacity:1;border-color:rgb(207 200 182/var(--tw-border-opacity,1))}.border-\[\#E9C3B8\]{--tw-border-opacity:1;border-color:rgb(233 195 184/var(--tw-border-opacity,1))}.border-\[\#EBC39F\]{--tw-border-opacity:1;border-color:rgb(235 195 159/var(--tw-border-opacity,1))}.border-\[\#EED796\]{--tw-border-opacity:1;border-color:rgb(238 215 150/var(--tw-border-opacity,1))}.border-\[\#FFF8E3\]\/25{border-color:rgba(255,248,227,.25)}.border-\[rgba\(52\2c 52\2c 52\2c 0\.08\)\]{border-color:rgba(52,52,52,.08)}.border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]{border-color:rgba(52,52,52,.12)}.border-\[rgba\(52\2c 52\2c 52\2c 0\.22\)\]{border-color:rgba(52,52,52,.22)}.bg-\[\#003E07\]{--tw-bg-opacity:1;background-color:rgb(0 62 7/var(--tw-bg-opacity,1))}.bg-\[\#003E07\]\/\[0\.04\]{background-color:rgba(0,62,7,.04)}.bg-\[\#003E07\]\/\[0\.07\]{background-color:rgba(0,62,7,.07)}.bg-\[\#003E07\]\/\[0\.08\]{background-color:rgba(0,62,7,.08)}.bg-\[\#0B5214\]{--tw-bg-opacity:1;background-color:rgb(11 82 20/var(--tw-bg-opacity,1))}.bg-\[\#343434\]{--tw-bg-opacity:1;background-color:rgb(52 52 52/var(--tw-bg-opacity,1))}.bg-\[\#343434\]\/35{background-color:rgba(52,52,52,.35)}.bg-\[\#343434\]\/45{background-color:rgba(52,52,52,.45)}.bg-\[\#8A8578\]{--tw-bg-opacity:1;background-color:rgb(138 133 120/var(--tw-bg-opacity,1))}.bg-\[\#A33A24\]{--tw-bg-opacity:1;background-color:rgb(163 58 36/var(--tw-bg-opacity,1))}.bg-\[\#C9651F\]{--tw-bg-opacity:1;background-color:rgb(201 101 31/var(--tw-bg-opacity,1))}.bg-\[\#C9C2B0\]{--tw-bg-opacity:1;background-color:rgb(201 194 176/var(--tw-bg-opacity,1))}.bg-\[\#E7E1D0\]{--tw-bg-opacity:1;background-color:rgb(231 225 208/var(--tw-bg-opacity,1))}.bg-\[\#E8F1E6\]{--tw-bg-opacity:1;background-color:rgb(232 241 230/var(--tw-bg-opacity,1))}.bg-\[\#ECB748\]{--tw-bg-opacity:1;background-color:rgb(236 183 72/var(--tw-bg-opacity,1))}.bg-\[\#ECB748\]\/35{background-color:rgba(236,183,72,.35)}.bg-\[\#F0EEE8\]{--tw-bg-opacity:1;background-color:rgb(240 238 232/var(--tw-bg-opacity,1))}.bg-\[\#F3C969\]{--tw-bg-opacity:1;background-color:rgb(243 201 105/var(--tw-bg-opacity,1))}.bg-\[\#F5F3EE\]{--tw-bg-opacity:1;background-color:rgb(245 243 238/var(--tw-bg-opacity,1))}.bg-\[\#F8ECE7\]{--tw-bg-opacity:1;background-color:rgb(248 236 231/var(--tw-bg-opacity,1))}.bg-\[\#FAEBDD\]{--tw-bg-opacity:1;background-color:rgb(250 235 221/var(--tw-bg-opacity,1))}.bg-\[\#FBF1D3\]{--tw-bg-opacity:1;background-color:rgb(251 241 211/var(--tw-bg-opacity,1))}.bg-\[\#FFFDF7\]{--tw-bg-opacity:1;background-color:rgb(255 253 247/var(--tw-bg-opacity,1))}.bg-\[rgba\(52\2c 52\2c 52\2c 0\.14\)\]{background-color:rgba(52,52,52,.14)}.pb-\[env\(safe-area-inset-bottom\)\]{padding-bottom:env(safe-area-inset-bottom)}.pl-\[60px\]{padding-left:60px}.pt-\[12vh\]{padding-top:12vh}.text-\[18px\]{font-size:18px}.text-\[20px\]{font-size:20px}.text-\[22px\]{font-size:22px}.text-\[24px\]{font-size:24px}.tracking-\[-0\.01em\]{letter-spacing:-.01em}.text-\[\#003E07\]{--tw-text-opacity:1;color:rgb(0 62 7/var(--tw-text-opacity,1))}.text-\[\#343434\]{--tw-text-opacity:1;color:rgb(52 52 52/var(--tw-text-opacity,1))}.text-\[\#5A5650\]{--tw-text-opacity:1;color:rgb(90 86 80/var(--tw-text-opacity,1))}.text-\[\#5E4507\]{--tw-text-opacity:1;color:rgb(94 69 7/var(--tw-text-opacity,1))}.text-\[\#6B665C\]{--tw-text-opacity:1;color:rgb(107 102 92/var(--tw-text-opacity,1))}.text-\[\#6E2014\]{--tw-text-opacity:1;color:rgb(110 32 20/var(--tw-text-opacity,1))}.text-\[\#6F5208\]{--tw-text-opacity:1;color:rgb(111 82 8/var(--tw-text-opacity,1))}.text-\[\#7F3B0E\]{--tw-text-opacity:1;color:rgb(127 59 14/var(--tw-text-opacity,1))}.text-\[\#8E2A1A\]{--tw-text-opacity:1;color:rgb(142 42 26/var(--tw-text-opacity,1))}.text-\[\#A94F14\]{--tw-text-opacity:1;color:rgb(169 79 20/var(--tw-text-opacity,1))}.text-\[\#B5AE9D\]{--tw-text-opacity:1;color:rgb(181 174 157/var(--tw-text-opacity,1))}.text-\[\#ECB748\]{--tw-text-opacity:1;color:rgb(236 183 72/var(--tw-text-opacity,1))}.text-\[\#FFF8E3\]{--tw-text-opacity:1;color:rgb(255 248 227/var(--tw-text-opacity,1))}.text-\[\#FFF8E3\]\/50{color:rgba(255,248,227,.5)}.text-\[\#FFF8E3\]\/70{color:rgba(255,248,227,.7)}.text-\[\#FFF8E3\]\/75{color:rgba(255,248,227,.75)}.text-\[\#FFF8E3\]\/80{color:rgba(255,248,227,.8)}.text-\[\#FFF8E3\]\/85{color:rgba(255,248,227,.85)}.decoration-\[\#8E2A1A\]\/40{text-decoration-color:rgba(142,42,26,.4)}.accent-\[\#003E07\]{accent-color:#003e07}.shadow-\[0_0_0_3px_rgba\(0\2c 62\2c 7\2c 0\.12\)\]{--tw-shadow:0 0 0 3px rgba(0,62,7,.12);--tw-shadow-colored:0 0 0 3px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\[0_1px_2px_rgba\(16\2c 24\2c 40\2c 0\.04\)\]{--tw-shadow:0 1px 2px rgba(16,24,40,.04);--tw-shadow-colored:0 1px 2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\[0_1px_2px_rgba\(52\2c 52\2c 52\2c 0\.10\)\2c inset_0_-1px_0_rgba\(52\2c 52\2c 52\2c 0\.06\)\]{--tw-shadow:0 1px 2px rgba(52,52,52,.1),inset 0 -1px 0 rgba(52,52,52,.06);--tw-shadow-colored:0 1px 2px var(--tw-shadow-color),inset 0 -1px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\[0_2px_6px_rgba\(0\2c 62\2c 7\2c 0\.22\)\]{--tw-shadow:0 2px 6px rgba(0,62,7,.22);--tw-shadow-colored:0 2px 6px var(--tw-shadow-color)}.shadow-\[0_2px_6px_rgba\(0\2c 62\2c 7\2c 0\.22\)\],.shadow-none{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.ring-\[\#003E07\]{--tw-ring-opacity:1;--tw-ring-color:rgb(0 62 7/var(--tw-ring-opacity,1))}.ring-\[\#343434\]\/30{--tw-ring-color:rgba(52,52,52,.3)}.ring-\[\#E9C3B8\]{--tw-ring-opacity:1;--tw-ring-color:rgb(233 195 184/var(--tw-ring-opacity,1))}.ring-\[\#EBC39F\]{--tw-ring-opacity:1;--tw-ring-color:rgb(235 195 159/var(--tw-ring-opacity,1))}.ring-\[\#ECB748\]{--tw-ring-opacity:1;--tw-ring-color:rgb(236 183 72/var(--tw-ring-opacity,1))}.ring-\[\#EED796\]{--tw-ring-opacity:1;--tw-ring-color:rgb(238 215 150/var(--tw-ring-opacity,1))}.ring-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]{--tw-ring-color:rgba(52,52,52,.12)}.ring-offset-\[\#003E07\]{--tw-ring-offset-color:#003e07}.ring-offset-\[\#FFFDF7\]{--tw-ring-offset-color:#fffdf7}.placeholder\:text-\[\#6B665C\]::-moz-placeholder{--tw-text-opacity:1;color:rgb(107 102 92/var(--tw-text-opacity,1))}.placeholder\:text-\[\#6B665C\]::placeholder{--tw-text-opacity:1;color:rgb(107 102 92/var(--tw-text-opacity,1))}.hover\:border-\[\#003E07\]:hover{--tw-border-opacity:1;border-color:rgb(0 62 7/var(--tw-border-opacity,1))}.hover\:border-\[\#003E07\]\/40:hover{border-color:rgba(0,62,7,.4)}.hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]:hover{border-color:rgba(52,52,52,.12)}.hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.28\)\]:hover{border-color:rgba(52,52,52,.28)}.hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.4\)\]:hover{border-color:rgba(52,52,52,.4)}.hover\:bg-\[\#003E07\]\/\[0\.03\]:hover{background-color:rgba(0,62,7,.03)}.hover\:bg-\[\#0B5214\]:hover{--tw-bg-opacity:1;background-color:rgb(11 82 20/var(--tw-bg-opacity,1))}.hover\:bg-\[\#ECE9E2\]:hover{--tw-bg-opacity:1;background-color:rgb(236 233 226/var(--tw-bg-opacity,1))}.hover\:bg-\[\#F0EEE8\]:hover{--tw-bg-opacity:1;background-color:rgb(240 238 232/var(--tw-bg-opacity,1))}.hover\:bg-\[\#F3C969\]:hover{--tw-bg-opacity:1;background-color:rgb(243 201 105/var(--tw-bg-opacity,1))}.hover\:bg-\[\#F3F1EC\]:hover{--tw-bg-opacity:1;background-color:rgb(243 241 236/var(--tw-bg-opacity,1))}.hover\:text-\[\#003E07\]:hover{--tw-text-opacity:1;color:rgb(0 62 7/var(--tw-text-opacity,1))}.hover\:text-\[\#343434\]:hover{--tw-text-opacity:1;color:rgb(52 52 52/var(--tw-text-opacity,1))}.hover\:text-\[\#FFF8E3\]:hover{--tw-text-opacity:1;color:rgb(255 248 227/var(--tw-text-opacity,1))}.focus\:border-\[\#003E07\]:focus{--tw-border-opacity:1;border-color:rgb(0 62 7/var(--tw-border-opacity,1))}.focus\:ring-\[\#003E07\]\/15:focus{--tw-ring-color:rgba(0,62,7,.15)}.focus\:ring-\[\#003E07\]\/20:focus{--tw-ring-color:rgba(0,62,7,.2)}.focus-visible\:ring-\[\#003E07\]:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(0 62 7/var(--tw-ring-opacity,1))}.focus-visible\:ring-\[\#ECB748\]:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(236 183 72/var(--tw-ring-opacity,1))}.focus-visible\:ring-offset-\[\#003E07\]:focus-visible{--tw-ring-offset-color:#003e07}.focus-visible\:ring-offset-\[\#FFFDF7\]:focus-visible{--tw-ring-offset-color:#fffdf7}.active\:bg-\[\#002D05\]:active{--tw-bg-opacity:1;background-color:rgb(0 45 5/var(--tw-bg-opacity,1))}.enabled\:hover\:bg-\[\#003E07\]:hover:enabled{--tw-bg-opacity:1;background-color:rgb(0 62 7/var(--tw-bg-opacity,1))}.enabled\:hover\:text-\[\#FFF8E3\]:hover:enabled{--tw-text-opacity:1;color:rgb(255 248 227/var(--tw-text-opacity,1))}.enabled\:hover\:shadow-\[0_2px_6px_rgba\(0\2c 62\2c 7\2c 0\.22\)\]:hover:enabled{--tw-shadow:0 2px 6px rgba(0,62,7,.22);--tw-shadow-colored:0 2px 6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.enabled\:active\:bg-\[\#002D05\]:active:enabled{--tw-bg-opacity:1;background-color:rgb(0 45 5/var(--tw-bg-opacity,1))}.disabled\:border-\[\#CFC8B6\]:disabled{--tw-border-opacity:1;border-color:rgb(207 200 182/var(--tw-border-opacity,1))}.disabled\:bg-\[\#E7E1D0\]:disabled{--tw-bg-opacity:1;background-color:rgb(231 225 208/var(--tw-bg-opacity,1))}.disabled\:bg-\[\#ECB748\]\/35:disabled{background-color:rgba(236,183,72,.35)}.disabled\:bg-\[\#F5F3EE\]:disabled{--tw-bg-opacity:1;background-color:rgb(245 243 238/var(--tw-bg-opacity,1))}.disabled\:text-\[\#6B665C\]:disabled{--tw-text-opacity:1;color:rgb(107 102 92/var(--tw-text-opacity,1))}.disabled\:text-\[\#FFF8E3\]\/70:disabled{color:rgba(255,248,227,.7)}.disabled\:hover\:border-\[rgba\(52\2c 52\2c 52\2c 0\.12\)\]:hover:disabled{border-color:rgba(52,52,52,.12)}.group:hover .group-hover\:text-\[\#343434\]{--tw-text-opacity:1;color:rgb(52 52 52/var(--tw-text-opacity,1))}@media (max-width:419.98px){.max-\[419px\]\:sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.max-\[419px\]\:pr-1\.5{padding-right:.375rem}}@media (min-width:640px){.sm\:grid-cols-\[180px_1fr_1fr\]{grid-template-columns:180px 1fr 1fr}.sm\:grid-cols-\[180px_1fr_32px\]{grid-template-columns:180px 1fr 32px}.sm\:grid-cols-\[56px_minmax\(0\2c 1fr\)_280px\]{grid-template-columns:56px minmax(0,1fr) 280px}.sm\:pl-\[120px\]{padding-left:120px}}@media (min-width:768px){.md\:w-\[360px\]{width:360px}.md\:text-\[\#343434\]{--tw-text-opacity:1;color:rgb(52 52 52/var(--tw-text-opacity,1))}}`;

const GlobalStyles = () => (
  <style>{`
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');
.font-ui{font-family:'Montserrat',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:500}
.font-display{font-family:'Playfair Display',Georgia,serif} /* LoopRoots wordmark only */
.lr-h1{font-family:'Montserrat',ui-sans-serif,system-ui,sans-serif;font-size:26px;line-height:34px;font-weight:700;letter-spacing:-0.01em}
.lr-h2{font-family:'Montserrat',ui-sans-serif,system-ui,sans-serif;font-size:19px;line-height:26px;font-weight:700}
.lr-h3{font-family:'Montserrat',ui-sans-serif,system-ui,sans-serif;font-size:16px;line-height:22px;font-weight:600}
.lr-b1{font-family:'Montserrat',ui-sans-serif,system-ui,sans-serif;font-size:16px;line-height:23px;font-weight:500}
.lr-b2{font-family:'Montserrat',ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:21px;font-weight:500}
.lr-b3{font-family:'Montserrat',ui-sans-serif,system-ui,sans-serif;font-size:13px;line-height:18px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em}
/* Type floor (TYP-01): reading text 15px, small labels 13px. Mirrors tailwind.config.js for previews that load a fixed Tailwind build. */
.text-xs{font-size:13px;line-height:18px}.text-sm{font-size:15px;line-height:21px}.text-base{font-size:16px;line-height:23px}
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
` + BRAND_UTILITIES}</style>
);

/* ------------------------------------------------------------------ */
/*  LoopRoots Journey taxonomy: 16 legacy initiatives -> 6 pillars     */
/* ------------------------------------------------------------------ */

const PILLARS = [
  { id: "housing", name: "Housing & Shelter", short: "Housing", Icon: Home, programs: ["LoopHousing", "LoopHome", "Emergency Housing"] },
  { id: "transit", name: "Transit & Mobility", short: "Transit", Icon: Bus, programs: ["LoopRides", "Emergency Flight Assistance"] },
  { id: "food", name: "Food & Essentials", short: "Food", Icon: ShoppingBasket, programs: ["LoopFoods", "Hygiene Bank"] },
  { id: "legal", name: "Legal & Survivor Advocacy", short: "Legal", Icon: Scale, programs: ["LoopLegal", "Survivor Services"] },
  { id: "wellness", name: "Wellness, Family & Youth", short: "Wellness", Icon: HeartHandshake, programs: ["LoopTalk", "Family Support Network", "Youth Services", "Tickets for Kids"] },
  { id: "education", name: "Education & Stipends", short: "Education", Icon: GraduationCap, programs: ["LoopAcademy", "LoopConnect Wallet", "Journey"] },
];
const PILLAR_BY_ID = Object.fromEntries(PILLARS.map((p) => [p.id, p]));
const LEGACY_COUNT = PILLARS.reduce((n, p) => n + p.programs.length, 0);
const programPillar = (program) => PILLARS.find((p) => p.programs.includes(program));

/* Color = time state (one meaning per color). Order inside a color = stakes, then time. No risk scores. */
const BAND = {
  overdue: { rank: 0, label: "Overdue", Icon: AlertCircle, bar: "bg-[#A33A24]", box: "bg-[#A33A24] text-white", due: "text-[#8E2A1A]", pill: "bg-[#F8ECE7] text-[#8E2A1A] ring-1 ring-inset ring-[#E9C3B8]", chip: "border-[#E9C3B8] bg-[#F8ECE7] text-[#8E2A1A]" },
  today: { rank: 1, label: "Within the day", Icon: Clock, bar: "bg-[#C9651F]", box: "bg-[#FAEBDD] text-[#A94F14]", due: "text-[#7F3B0E]", pill: "bg-[#FAEBDD] text-[#7F3B0E] ring-1 ring-inset ring-[#EBC39F]", chip: "border-[#EBC39F] bg-[#FAEBDD] text-[#7F3B0E]" },
  nearing: { rank: 2, label: "Nearing", Icon: CalendarClock, bar: "bg-[#ECB748]", box: "bg-[#FBF1D3] text-[#6F5208]", due: "text-[#6F5208]", pill: "bg-[#FBF1D3] text-[#6F5208] ring-1 ring-inset ring-[#EED796]", chip: "border-[#EED796] bg-[#FBF1D3] text-[#6F5208]" },
  later: { rank: 3, label: "Upcoming", Icon: CalendarDays, bar: "bg-[#C9C2B0]", box: "bg-[#F5F3EE] text-[#5A5650]", due: "text-[#5A5650]", pill: "bg-[#F5F3EE] text-[#5A5650]", chip: "" },
  stable: { rank: 4, label: "Stable", Icon: Check, bar: "bg-[#003E07]", box: "bg-[#E8F1E6] text-[#003E07]", due: "text-[#5A5650]", pill: "text-[#5A5650]", chip: "" },
};
// sort holds hours until due: negative = overdue.
const bandOf = (c) => (c.tier === "stable" ? "stable" : c.sort < 0 ? "overdue" : c.sort < 24 ? "today" : c.sort <= 72 ? "nearing" : "later");
const HIGH_STAKES = {
  "Housing lapse": "Housing at risk",
  "Eviction notice": "Housing at risk",
  "Shelter bed expiring": "Housing at risk",
  "Court date tomorrow": "Legal deadline",
  "Protective order hearing": "Survivor safety",
  "Protective order renewal": "Survivor safety",
  "Lease renewal": "Housing at risk",
  "Counsel unreachable": "Legal deadline",
  "Safety plan intake": "Survivor safety",
  "Housing placement intake": "Housing at risk",
};
/* The tag names what's at stake. Who the person is (a survivor) is a separate marker, and it's what the sort reads. */
const isSurvivor = (c) => c.program === "Survivor Services" || (c.programs || []).includes("Survivor Services") || !!c.safetyNote || c.legalReason === "Protective order";
const stakesOf = (c) => HIGH_STAKES[c.issue] || null;
const survivorMarked = (c) => !!stakesOf(c) && isSurvivor(c) && stakesOf(c) !== "Survivor safety";
const stakesRank = (c) => (stakesOf(c) && isSurvivor(c) ? 0 : STAKES_RANK[stakesOf(c)] ?? 9);

/* Top priority rule: if this falls through, someone could be harmed, lose safety or lose housing.
   These pin to the top of the queue unless there's more than 3 days left to act.
   Survivor safety leads, then housing and legal, then time. */
const PRIORITY_WINDOW_H = 72;
const STAKES_RANK = { "Survivor safety": 0, "Housing at risk": 1, "Legal deadline": 1 };
const STAKES_CONSEQUENCE = {
  "Survivor safety": (n) => `${n}’s safety is at risk`,
  "Housing at risk": (n) => `${n} could lose housing`,
  "Legal deadline": (n) => `${n} could face a warrant or violation`,
};
const isTopPriority = (c) => c.tier !== "stable" && !!stakesOf(c) && c.sort <= PRIORITY_WINDOW_H;
const URGENT_TIERS = ["critical", "high", "elevated"]; // section membership, not color
const BAND_FILTERS = ["overdue", "today", "nearing"];
// One definition of "urgent" and "this week" everywhere counts appear.
const inUrgent = (c) => URGENT_TIERS.includes(c.tier) || isTopPriority(c);
const inWeek = (c) => c.tier === "week" && !isTopPriority(c);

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
  const survivor = stakes === "Survivor safety";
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
    pillar: "housing", program: "Emergency Housing", programs: ["Emergency Housing", "LoopHousing", "LoopFoods"],
    enrolled: "Jan 2026", legal: true, legalReason: "Lease and voucher dispute", contactPref: "Call", releaseVerified: true,
    nextStep: "Call LoopHousing about a voucher extension, then reach Terrence by phone or text.",
    support: [{ name: "Gloria Brooks", rel: "Sister", scope: ["Housing"], phone: "(404) 555-0147" }],
    timeline: [
      { ago: 50 * H, type: "contact", title: "Phone call: No answer", body: "Left a voicemail about the voucher renewal paperwork.", author: ME.name },
      { ago: 72 * H, type: "system", title: "Emergency housing voucher lapsed", body: "Voucher #EH-2231 reached its end date without a renewal on file.", author: "System" },
    ],
  },
  {
    code: "BX21P", first: "Marisol", last: "Rivera", tier: "high", issue: "Missed check-in", due: "2d overdue", sort: -48,
    pillar: "wellness", program: "LoopTalk", programs: ["LoopTalk", "Family Support Network", "Journey"],
    enrolled: "Feb 2026", legal: false, contactPref: "Text", releaseVerified: true,
    nextStep: "Try a text first. Marisol responds faster to SMS than calls.",
    support: [
      { name: "Hector Rivera", rel: "Partner", scope: ["Check-ins", "Family visits"], phone: "(678) 555-0190" },
      { name: "Ana Rivera", rel: "Daughter (adult)", scope: ["Family visits"], phone: "(678) 555-0133" },
    ],
    timeline: [
      { ago: 2 * D, type: "system", title: "Weekly LoopTalk check-in missed", body: "No session logged for the scheduled Monday check-in.", author: "System" },
      { ago: 9 * D, type: "contact", title: "Video: Reached", body: "Good session. Marisol started a new shift schedule and wants evening check-ins.", author: ME.name },
    ],
  },
  {
    code: "AF39K", first: "Aaliyah", last: "Rae", tier: "elevated", issue: "Court date tomorrow", due: "12h left", sort: 12,
    pillar: "legal", program: "LoopLegal", programs: ["LoopLegal", "LoopRides", "Journey", "LoopTalk"],
    enrolled: "Mar 2026", legal: true, legalReason: "Court case", contactPref: "Text", releaseVerified: false,
    nextStep: "Send the court reminder tonight and confirm the LoopRides pickup for 8:15 AM.",
    support: [
      { name: "Denise Rae", rel: "Mother", scope: ["Court dates", "Housing"], phone: "(404) 555-0182" },
      { name: "Marcus Bell", rel: "Mentor, Family Support Network", scope: ["Check-ins"], phone: "(470) 555-0119" },
    ],
    timeline: [
      { ago: 18 * H, type: "legal", title: "LoopLegal confirmed hearing", body: "Counsel (A. Whitmore) will meet Aaliyah at the courthouse 30 minutes before the hearing.", author: "LoopLegal" },
      { ago: 26 * H, type: "contact", title: "Phone call: Reached", body: "Confirmed the LoopRides pickup for the hearing. Aaliyah asked for a reminder text the night before.", author: ME.name },
      { ago: 4 * D, type: "message", title: "SMS to Aaliyah Rae", body: "Your November stipend has loaded in Journey.", author: ME.name },
      { ago: 240 * D, type: "system", title: "Enrolled", body: "Enrolled in LoopLegal, LoopRides, Journey and LoopTalk.", author: "Intake" },
    ],
  },
  {
    code: "FL72M", first: "Darnell", last: "Okafor", tier: "elevated", issue: "Flight unconfirmed", due: "20h left", sort: 20,
    pillar: "transit", program: "Emergency Flight Assistance", programs: ["Emergency Flight Assistance", "LoopRides"],
    enrolled: "Aug 2026", legal: false, contactPref: "Call", releaseVerified: false,
    nextStep: "Confirm the itinerary with the travel desk and share it with Darnell.",
    support: [{ name: "Grace Okafor", rel: "Aunt", scope: ["Travel"], phone: "(770) 555-0164" }],
    timeline: [
      { ago: 30 * H, type: "system", title: "Flight request submitted", body: "ATL to CLE for a family emergency. Awaiting travel desk confirmation.", author: "Intake" },
    ],
  },
  {
    code: "GT55H", first: "Jasmine", last: "Ortiz", tier: "week", issue: "Journey stipend reload", due: "Due in 3d", sort: 72,
    pillar: "education", program: "Journey", programs: ["Journey", "LoopAcademy"], enrolled: "Apr 2026", legal: false, releaseVerified: true,
    support: [{ name: "Luis Ortiz", rel: "Brother", scope: ["Stipends"], phone: "(404) 555-0108" }],
  },
  {
    code: "DD10R", first: "Kevin", last: "Adams", tier: "week", issue: "Benefits renewal", due: "Due in 4d", sort: 96,
    pillar: "education", program: "LoopConnect Wallet", programs: ["LoopConnect Wallet", "LoopFoods"], enrolled: "May 2026", legal: false, releaseVerified: true,
    support: [{ name: "Tanya Adams", rel: "Spouse", scope: ["Benefits"], phone: "(678) 555-0151" }],
  },
  {
    code: "RW08T", first: "Ray", last: "Whitfield", tier: "week", issue: "Ride to job interview", due: "Due in 2d", sort: 48,
    pillar: "transit", program: "LoopRides", programs: ["LoopRides", "LoopAcademy"], enrolled: "Jun 2026", legal: false, releaseVerified: true,
    support: [],
  },
  {
    code: "HB31N", first: "Patrice", last: "Coleman", tier: "week", issue: "Youth Services enrollment", due: "Due in 5d", sort: 120,
    pillar: "wellness", program: "Youth Services", programs: ["Youth Services", "Tickets for Kids", "Family Support Network"], enrolled: "Jul 2026", legal: false, releaseVerified: true,
    support: [{ name: "Jerome Coleman", rel: "Father", scope: ["Youth programs"], phone: "(470) 555-0177" }],
  },
  {
    code: "EE44S", first: "Linh", last: "Nguyen", tier: "week", issue: "Plan review due", due: "Due in 6d", sort: 144,
    pillar: "wellness", program: "Family Support Network", programs: ["Family Support Network", "LoopTalk"], enrolled: "Mar 2026", legal: false, releaseVerified: false,
    support: [{ name: "Bao Nguyen", rel: "Mother", scope: ["Plan reviews"], phone: "(404) 555-0126" }],
  },
  {
    code: "HY17D", first: "Danielle", last: "Simmons", tier: "week", issue: "Hygiene kit pickup", due: "Due in 1d", sort: 24,
    pillar: "food", program: "Hygiene Bank", programs: ["Hygiene Bank", "LoopFoods"], enrolled: "Sep 2026", legal: false, releaseVerified: true,
    support: [],
  },
  {
    code: "SV27X", first: "Keisha", last: "Lawson", tier: "week", issue: "Protective order renewal", due: "Due in 2d", sort: 48,
    pillar: "legal", program: "Survivor Services", programs: ["Survivor Services", "LoopLegal", "Emergency Housing"],
    enrolled: "Oct 2026", legal: true, legalReason: "Protective order", contactPref: "Text only", releaseVerified: true,
    safetyNote: "Use the safe address on file. Never name the protective order in a message.",
    nextStep: "Confirm counsel has the renewal filed and that Keisha’s safe address is still current.",
    support: [{ name: "Tamara Lawson", rel: "Sister", scope: ["Safety check-ins"], phone: "(404) 555-0171" }],
    timeline: [
      { ago: 20 * H, type: "legal", title: "Renewal hearing scheduled", body: "Temporary protective order expires in 2 days. Counsel is preparing the renewal.", author: "LoopLegal" },
      { ago: 6 * D, type: "contact", title: "In person: Reached", body: "Safety plan reviewed. Keisha prefers contact by text only.", author: ME.name },
    ],
  },
  {
    code: "HR52P", first: "Andre", last: "Hughes", tier: "week", issue: "Lease renewal", due: "Due in 5d", sort: 120,
    pillar: "housing", program: "LoopHousing", programs: ["LoopHousing", "LoopFoods"], enrolled: "Jun 2026", legal: false, releaseVerified: true,
    nextStep: "Gather pay stubs for the landlord before Monday.",
    support: [],
  },
  {
    code: "9T2VS", first: "Brian", last: "Samwell", tier: "stable", issue: "On track", due: "1w ago", sort: 7 * 24,
    pillar: "housing", program: "LoopHome", programs: ["LoopHome", "LoopAcademy"], enrolled: "Dec 2025", legal: false, releaseVerified: true,
    support: [{ name: "Carla Samwell", rel: "Wife", scope: ["Housing"], phone: "(770) 555-0102" }],
  },
];

const SEED_INTAKES = [
  { code: "NH62W", first: "Nathaniel", last: "Holloway", source: "Fulton County reentry referral", pillar: "housing", program: "LoopHousing", received: "Today, 7:58 AM", stakes: "Housing at risk", needs: ["Transitional housing", "ID replacement"], notes: "Released last week. Staying with a cousin through Friday and needs a placement after that." },
  { code: "EM19J", first: "Elena", last: "Mendez", source: "Survivor Services partner referral", pillar: "legal", program: "Survivor Services", received: "Yesterday, 4:12 PM", stakes: "Survivor safety", contactPref: "Text only", safetyNote: "Don’t mention the referral source in any message.", needs: ["Protective order support", "Safe housing"], notes: "Referred by a partner advocate. Prefers text only and asked that no messages mention the referral source." },
  { code: "QJ40R", first: "Quincy", last: "Jefferson", source: "Self-referral through the Journey app", pillar: "transit", program: "LoopRides", received: "Yesterday, 11:30 AM", contactPref: "Text", needs: ["Rides to work", "Groceries"], notes: "Started a warehouse job with early shifts and has no transit before 6 AM." },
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
  education: ["Stipend payment failed", "Journey stipend frozen", "Attendance drop"],
};
const FUTURE_ISSUES = new Set(["Court date tomorrow", "Protective order hearing", "Flight unconfirmed", "Shelter bed expiring"]);
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

/* Each generated flag gets a timeline event and a next step that match it. */
const ISSUE_COPY = {
  "Housing lapse": { type: "system", title: "Housing voucher lapsed", body: (c) => `${c.first}’s voucher reached its end date without a renewal on file.`, next: (c) => `Call LoopHousing about an extension and reach ${c.first} today.` },
  "Eviction notice": { type: "system", title: "Eviction notice received", body: (c) => `${c.first}’s landlord served an eviction notice.`, next: (c) => `Book a LoopLegal eviction defense consult and confirm ${c.first}’s rental assistance status.` },
  "Shelter bed expiring": { type: "system", title: "Shelter bed expiring", body: (c) => `${c.first}’s shelter stay is ending and no placement is lined up.`, next: () => "Ask the shelter for an extension and line up Emergency Housing as a backup." },
  "Ride no-show": { type: "system", title: "LoopRides pickup missed", body: (c) => `The driver arrived but ${c.first} wasn’t at the pickup point.`, next: (c) => `Reschedule the ride and confirm the pickup spot with ${c.first} by text.` },
  "Flight unconfirmed": { type: "system", title: "Flight request pending", body: () => "The travel desk hasn’t confirmed the itinerary yet.", next: (c) => `Confirm the itinerary with the travel desk and share it with ${c.first}.` },
  "Pantry pickup missed": { type: "system", title: "LoopFoods pickup missed", body: (c) => `${c.first}’s scheduled pantry box wasn’t collected.`, next: () => "Offer delivery or a new pickup window." },
  "Urgent hygiene request": { type: "system", title: "Hygiene Bank request", body: (c) => `${c.first} asked for an urgent hygiene kit.`, next: (c) => `Confirm the nearest pickup site and hours with ${c.first}.` },
  "Court date tomorrow": { type: "legal", title: "Hearing scheduled", body: () => "LoopLegal confirmed the court date.", next: (c) => `Send ${c.first} a reminder tonight and confirm a LoopRides pickup.` },
  "Protective order hearing": { type: "legal", title: "Protective order hearing set", body: () => "Counsel is preparing the filing.", next: (c) => `Confirm counsel has the filing ready and that ${c.first}’s safe address is current.` },
  "Counsel unreachable": { type: "legal", title: "Counsel couldn’t reach client", body: (c) => `LoopLegal tried ${c.first} twice with no answer.`, next: (c) => `Get a current number from ${c.first} and pass it to counsel.` },
  "Missed check-in": { type: "system", title: "Weekly check-in missed", body: () => "No LoopTalk session was logged for the scheduled check-in.", next: (c) => `Text ${c.first} first, then call if there’s no reply by end of day.` },
  "Family visit conflict": { type: "system", title: "Family visit conflict", body: (c) => `${c.first}’s visit time overlaps with a work shift.`, next: () => "Find a new visit time with the Family Support Network." },
  "Youth enrollment lapsed": { type: "system", title: "Youth Services enrollment lapsed", body: () => "The re-enrollment form wasn’t received.", next: (c) => `Send the re-enrollment form and offer to fill it out with ${c.first}.` },
  "Stipend payment failed": { type: "system", title: "Stipend payment failed", body: () => "The LoopConnect Wallet transfer was declined.", next: (c) => `Check account details with ${c.first} and resend the stipend.` },
  "Journey stipend frozen": { type: "system", title: "Journey stipend frozen", body: () => "The stipend paused after a verification flag.", next: (c) => `Clear the verification flag and confirm ${c.first}’s stipend reloads.` },
  "Attendance drop": { type: "system", title: "LoopAcademy attendance dropped", body: (c) => `${c.first} missed three sessions in two weeks.`, next: (c) => `Ask ${c.first} about schedule or transport conflicts.` },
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
          { ago: flaggedAgo, type: copy.type, title: copy.title, body: `${copy.body(who)} ${sort < 0 ? "The deadline passed with no action logged." : `Due ${dueDay}.`}`, author: copy.type === "legal" ? "LoopLegal" : "System" },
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

const SORTS = [
  { id: "urgent", label: "Most urgent", desc: "Safety, housing and legal first. Overdue before upcoming." },
  { id: "due", label: "Due next", desc: "Soonest upcoming deadline first. Overdue follows." },
  { id: "contact", label: "Longest without contact", desc: "Who hasn’t heard from you in the longest." },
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
  const s = size === "xl" ? "h-24 w-24 text-2xl" : size === "sm" ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm";
  return (
    <span className={cx("inline-flex shrink-0 items-center justify-center rounded-full bg-[#003E07] font-semibold", size === "xl" ? "text-[#ECB748]" : "text-[#FFF8E3]", s)}>
      {initials(c)}
    </span>
  );
}

/* CTA matrix (LoopRoots v0.1). Marigold is only ever placed on Pine or Slate surfaces. */
const CTA = {
  base: "inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none disabled:cursor-not-allowed",
  primary: {
    rest: "bg-[#003E07] text-[#FFF8E3]",
    hover: "bg-[#0B5214] text-[#FFF8E3]",
    focus: "bg-[#003E07] text-[#FFF8E3] ring-2 ring-[#003E07] ring-offset-2 ring-offset-[#FFFDF7]",
    disabled: "bg-[#E7E1D0] text-[#6B665C]",
    live: "hover:bg-[#0B5214] active:bg-[#002D05] focus-visible:ring-2 focus-visible:ring-[#003E07] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF7] disabled:bg-[#E7E1D0] disabled:text-[#6B665C]",
  },
  secondary: {
    rest: "border-[1.5px] border-[#003E07] bg-white text-[#003E07] shadow-[0_1px_2px_rgba(52,52,52,0.10),inset_0_-1px_0_rgba(52,52,52,0.06)]",
    hover: "border-[1.5px] border-[#003E07] bg-[#003E07] text-[#FFF8E3] shadow-[0_2px_6px_rgba(0,62,7,0.22)]",
    focus: "border-[1.5px] border-[#003E07] bg-white text-[#003E07] shadow-[0_1px_2px_rgba(52,52,52,0.10),inset_0_-1px_0_rgba(52,52,52,0.06)] ring-2 ring-[#003E07] ring-offset-2 ring-offset-[#FFFDF7]",
    disabled: "border-[1.5px] border-[#CFC8B6] bg-[#F5F3EE] text-[#6B665C] shadow-none",
    live: "enabled:hover:bg-[#003E07] enabled:hover:text-[#FFF8E3] enabled:hover:shadow-[0_2px_6px_rgba(0,62,7,0.22)] enabled:active:bg-[#002D05] focus-visible:ring-2 focus-visible:ring-[#003E07] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF7] disabled:border-[#CFC8B6] disabled:bg-[#F5F3EE] disabled:text-[#6B665C] disabled:shadow-none",
  },
  ghost: {
    rest: "text-[#343434]",
    hover: "bg-[#F0EEE8] text-[#343434]",
    focus: "text-[#343434] ring-2 ring-[#003E07] ring-offset-2 ring-offset-[#FFFDF7]",
    disabled: "text-[#6B665C]",
    live: "hover:bg-[#F0EEE8] focus-visible:ring-2 focus-visible:ring-[#003E07] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF7] disabled:text-[#6B665C]",
  },
  marigold: {
    rest: "bg-[#ECB748] text-[#003E07]",
    hover: "bg-[#F3C969] text-[#003E07]",
    focus: "bg-[#ECB748] text-[#003E07] ring-2 ring-[#ECB748] ring-offset-2 ring-offset-[#003E07]",
    disabled: "bg-[#ECB748]/35 text-[#FFF8E3]/70",
    live: "hover:bg-[#F3C969] focus-visible:ring-2 focus-visible:ring-[#ECB748] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003E07] disabled:bg-[#ECB748]/35 disabled:text-[#FFF8E3]/70",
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
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003E07] disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "bg-[#003E07]" : "bg-[#8A8578]"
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
  return <kbd className="whitespace-nowrap rounded border border-[rgba(52,52,52,0.22)] bg-[#FFFDF7] px-1.5 py-0.5 font-ui text-xs font-semibold text-[#5A5650]">{children}</kbd>;
}

function SectionHeader({ title, count, open, onToggle, right, first }) {
  return (
    <div className={cx("mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2", first ? "mt-4" : "mt-8")}>
      <h2 className="lr-h2 flex shrink-0 items-baseline gap-2 whitespace-nowrap text-[#343434]">
        {title}
        {typeof count === "number" && <span className="text-xs font-medium tabular-nums text-[#5A5650]">({count})</span>}
      </h2>
      <div className="flex min-w-0 max-w-full items-center gap-3">
        {right}
        {onToggle && (
          <button
            onClick={onToggle}
            aria-expanded={open}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-semibold text-[#343434] hover:bg-[#ECE9E2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003E07]"
          >
            {open ? "Show less" : "Show more"} {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        )}
      </div>
    </div>
  );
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
      title={top ? (c.sort < 0 ? `Top priority: ${c.due}, act now` : `Top priority: ${c.due}`) : "High stakes, more than 3 days left"}
      className={cx(
        "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-semibold",
        top ? "border-[#343434] bg-[#343434] text-[#FFF8E3]" : "border-[#343434]/15 bg-white text-[#343434]"
      )}
    >
      {top && <ShieldAlert className="h-4 w-4 text-[#ECB748]" />}
      {stakes}
    </span>
    {survivorMarked(c) && <SurvivorMarker />}
    </>
  );
}

function SurvivorMarker() {
  return (
    <span
      data-survivor-marker
      title="Survivor Services client. Survivors lead inside each time window."
      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#E9C3B8] bg-[#F8ECE7] px-1.5 py-0.5 text-xs font-semibold text-[#6E2014]"
    >
      <HeartHandshake className="h-4 w-4" aria-hidden="true" /> Survivor
    </span>
  );
}

function CaseRow({ c, state, onOpen, ctx, rank, note }) {
  const band = bandOf(c);
  const t = BAND[band];
  const BandIcon = t.Icon;
  const pending = state?.timeline.some((e) => e.status === "pending");
  const ctxProgram = ctx.program && c.programs.includes(ctx.program) ? ctx.program : c.program;
  return (
    <li>
      <button
        onClick={() => onOpen(c.code)}
        data-case-row={c.code}
        className="group relative flex w-full items-center gap-3 overflow-hidden rounded-md border border-[rgba(52,52,52,0.12)] bg-white py-2.5 pl-4 pr-3 text-left shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition hover:border-[rgba(52,52,52,0.28)] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003E07] md:gap-4 md:pl-5 md:pr-4"
      >
        <span className={cx("absolute inset-y-0 left-0 w-1", t.bar)} aria-hidden="true" />
        {rank && <span className="-mr-1 w-5 shrink-0 text-right text-xs tabular-nums text-[#6B665C]">{rank}</span>}
        <span className={cx("flex h-7 w-7 shrink-0 items-center justify-center rounded", t.box)} title={t.label}>
          <BandIcon className="h-4 w-4" strokeWidth={band === "stable" ? 3 : 2.25} aria-hidden="true" />
          <span className="sr-only">{t.label}</span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-4">
          <span className="flex min-w-0 items-center justify-between gap-2 md:contents">
            <span data-name className="min-w-0 truncate text-sm font-semibold text-[#343434] md:w-32 md:shrink-0">{shortName(c)}</span>
            <DueChip c={c} className="md:hidden" />
          </span>
          <span className="hidden w-20 shrink-0 tabular-nums text-xs text-[#5A5650] md:inline">#{c.code}</span>
          <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 md:flex-1">
            <span className="max-w-full shrink-0 truncate text-sm text-[#5A5650] md:text-[#343434]">{c.issue}</span>
            <StakesTag c={c} />
          </span>
        </span>
        <span className="hidden shrink-0 items-center gap-1.5 xl:flex">
          {state?.transferTo && (
            <span className="rounded-full border border-[rgba(52,52,52,0.22)] bg-[#FFFDF7] px-2 py-0.5 text-xs font-semibold text-[#343434]">Transfer pending</span>
          )}
          {pending && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(52,52,52,0.22)] bg-[#FFFDF7] px-2 py-0.5 text-xs font-semibold text-[#5A5650]">
              <CloudOff className="h-4 w-4" /> Queued
            </span>
          )}
          <span className={cx("rounded-full px-2 py-0.5 text-xs font-semibold", ctx.pillar ? "bg-[#003E07]/[0.07] text-[#003E07]" : "bg-[#F5F3EE] text-[#5A5650]")}>
            {ctxProgram}
          </span>
        </span>
        {note && <span className="hidden w-32 shrink-0 text-right text-xs font-semibold text-[#5A5650] md:inline">{note}</span>}
        <span className="hidden w-28 shrink-0 justify-end md:flex"><DueChip c={c} /></span>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#B5AE9D] transition group-hover:text-[#343434]" />
      </button>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/*  Journey pillar switcher (Cmd/Ctrl + K)                             */
/* ------------------------------------------------------------------ */

function OneNavSwitcher({ open, onClose, ctx, onSelect, flagCounts }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) { setQ(""); setActive(0); setTimeout(() => inputRef.current?.focus(), 10); }
  }, [open]);

  const items = useMemo(() => {
    const s = q.trim().toLowerCase();
    const out = [];
    if (!s || "all pillars everything".includes(s)) out.push({ kind: "all", key: "all" });
    PILLARS.forEach((p) => {
      const pm = p.name.toLowerCase().includes(s);
      const progs = p.programs.filter((pr) => !s || pm || pr.toLowerCase().includes(s));
      if (!s || pm || progs.length) {
        out.push({ kind: "pillar", key: p.id, pillar: p });
        progs.forEach((pr) => out.push({ kind: "program", key: `${p.id}:${pr}`, pillar: p, program: pr }));
      }
    });
    return out;
  }, [q]);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const choose = (it) => {
    if (!it) return;
    if (it.kind === "all") onSelect({ pillar: null, program: null });
    else if (it.kind === "pillar") onSelect({ pillar: it.pillar.id, program: null });
    else onSelect({ pillar: it.pillar.id, program: it.program });
  };
  const isCurrent = (it) =>
    (it.kind === "all" && !ctx.pillar) ||
    (it.kind === "pillar" && ctx.pillar === it.pillar.id && !ctx.program) ||
    (it.kind === "program" && ctx.program === it.program);

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); choose(items[active]); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#343434]/45 px-4 pt-[12vh] lr-fade" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Journey program switcher"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[rgba(52,52,52,0.12)] bg-white shadow-2xl lr-pop"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKey}
      >
        <div className="flex items-center gap-3 border-b border-[rgba(52,52,52,0.12)] px-4 py-3">
          <Search className="h-4 w-4 text-[#6B665C]" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Jump to a pillar or program, like LoopRides…"
            className="flex-1 bg-transparent text-base text-[#343434] placeholder:text-[#6B665C] focus:outline-none"
            aria-label="Search pillars and programs"
          />
          <Kbd>esc</Kbd>
        </div>
        <div className="flex items-center justify-between bg-[#F5F3EE] px-4 py-2 lr-b3 text-[#5A5650]">
          <span>LoopRoots Journey</span>
          <span className="normal-case tracking-normal font-semibold">{LEGACY_COUNT} legacy programs → {PILLARS.length} pillars</span>
        </div>
        <ul ref={listRef} className="max-h-[52vh] overflow-y-auto py-1.5" role="listbox">
          {items.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-[#5A5650]">Nothing matches “{q}”. Try a program name.</li>
          )}
          {items.map((it, idx) => {
            const isActive = idx === active;
            const current = isCurrent(it);
            if (it.kind === "all") {
              return (
                <li key={it.key} data-idx={idx} role="option" aria-selected={isActive}>
                  <button onMouseEnter={() => setActive(idx)} onClick={() => choose(it)} className={cx("flex w-full items-center gap-3 px-4 py-2.5 text-left", isActive && "bg-[#F5F3EE]")}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F5F3EE] text-[#343434]"><LayoutGrid className="h-4 w-4" /></span>
                    <span className="flex-1 text-sm font-semibold text-[#343434]">All pillars</span>
                    {current && <Check className="h-4 w-4 text-[#003E07]" />}
                  </button>
                </li>
              );
            }
            if (it.kind === "pillar") {
              const { Icon } = it.pillar;
              return (
                <li key={it.key} data-idx={idx} role="option" aria-selected={isActive} className="mt-1 border-t border-[rgba(52,52,52,0.08)] pt-1">
                  <button onMouseEnter={() => setActive(idx)} onClick={() => choose(it)} className={cx("flex w-full items-center gap-3 px-4 py-2.5 text-left", isActive && "bg-[#F5F3EE]")}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#003E07]/[0.08] text-[#003E07]"><Icon className="h-4 w-4" /></span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-[#343434]">{it.pillar.name}</span>
                      <span className="block text-xs text-[#5A5650]">{it.pillar.programs.length} programs consolidated</span>
                    </span>
                    {flagCounts[it.pillar.id] > 0 && (
                      <span className="rounded-full bg-[#FBF1D3] px-2 py-0.5 text-xs font-semibold text-[#6F5208] ring-1 ring-[#EED796]">{flagCounts[it.pillar.id]} {flagCounts[it.pillar.id] === 1 ? "flag" : "flags"}</span>
                    )}
                    {current && <Check className="h-4 w-4 text-[#003E07]" />}
                  </button>
                </li>
              );
            }
            return (
              <li key={it.key} data-idx={idx} role="option" aria-selected={isActive}>
                <button onMouseEnter={() => setActive(idx)} onClick={() => choose(it)} className={cx("flex w-full items-center gap-3 py-2 pl-[60px] pr-4 text-left", isActive && "bg-[#F5F3EE]")}>
                  <CornerDownLeft className="h-4 w-4 -scale-x-100 text-[#B5AE9D]" />
                  <span className="flex-1 text-sm text-[#343434]">{it.program}</span>
                  <span className="lr-b3 text-[#6B665C]">{it.program === "Journey" ? "Now the app" : "Legacy"}</span>
                  {current && <Check className="h-4 w-4 text-[#003E07]" />}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] px-4 py-2 text-xs text-[#5A5650]">
          <span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> navigate</span>
          <span className="flex items-center gap-1"><Kbd>↵</Kbd> set context</span>
          <span className="ml-auto text-sm">Your place in the caseload is kept</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Slide-over drawer shell                                            */
/* ------------------------------------------------------------------ */

function Drawer({ title, subtitle, icon: Icon, onClose, children, footer }) {
  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-[#343434]/35 lr-fade" onClick={onClose} />
      <aside role="dialog" aria-modal="true" aria-label={title} className="relative flex h-full w-full max-w-[460px] flex-col border-l border-[rgba(52,52,52,0.12)] bg-white shadow-2xl lr-slide">
        <header className="flex items-start gap-3 border-b border-[rgba(52,52,52,0.12)] px-6 py-5">
          <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-md bg-[#003E07]/[0.08] text-[#003E07]"><Icon className="h-4 w-4" /></span>
          <div className="flex-1">
            <h2 className="lr-h2 text-[#003E07]">{title}</h2>
            {subtitle && <p className="lr-b2 text-[#5A5650]">{subtitle}</p>}
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-[#6B665C] hover:bg-[#F0EEE8] hover:text-[#343434]"><X className="h-5 w-5" /></button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        <footer className="flex items-center justify-end gap-2 border-t border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] px-6 py-4">{footer}</footer>
      </aside>
    </div>
  );
}

const Label = ({ children, htmlFor }) => (
  <label htmlFor={htmlFor} className="mb-1.5 block lr-b3 text-[#5A5650]">{children}</label>
);
const inputCls = "w-full rounded-md border border-[rgba(52,52,52,0.22)] bg-white px-3 py-2 text-base text-[#343434] placeholder:text-[#6B665C] focus:border-[#003E07] focus:outline-none focus:ring-2 focus:ring-[#003E07]/20";

function Segmented({ options, value, onChange, disabled = [] }) {
  return (
    <div className="grid gap-1 rounded-lg bg-[#F5F3EE] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          disabled={disabled.includes(o)}
          onClick={() => onChange(o)}
          className={cx("rounded-md px-2 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:text-[#6B665C] disabled:line-through", value === o ? "bg-white text-[#003E07] shadow-sm" : "text-[#5A5650] hover:text-[#343434]")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function OfflineNote() {
  return (
    <div className="mb-4 flex items-start gap-2 rounded-md border border-[rgba(52,52,52,0.22)] bg-[#FFFDF7] px-3 py-2.5 text-sm text-[#343434]">
      <CloudOff className="mt-0.5 h-4 w-4 shrink-0" />
      You’re offline. This saves on your device and syncs to the record when you reconnect.
    </div>
  );
}

const CHANNELS = [
  { id: "SMS", hint: "Text message to their phone" },
  { id: "Email", hint: "Sent to the email on file" },
  { id: "Portal", hint: "Shows up in their Journey app" },
];

/* Message starters match what the person is dealing with. Survivor cases never name the order or the source. */
function contactTemplates(client, name, toCircle) {
  const n = name || client.first;
  if (toCircle) {
    return {
      "General update": `Hi ${n}, this is ${ME.name} from LoopRoots with an update ${client.first} asked us to share. Do you have a few minutes today?`,
      "Ask for help": `Hi ${n}, ${client.first} could use a hand this week. Could you reach out to them when you have a moment?`,
    };
  }
  const issue = (client.issue || "").toLowerCase();
  if (stakesOf(client) === "Survivor safety" || isSurvivor(client)) {
    return {
      "Safe check-in": `Hi ${n}, just checking in. Reply 1 if you’re okay, or 2 if you’d like me to reach out.`,
      "Set a time": `Hi ${n}, can we find a time to talk this week? Reply with a time that’s safe for you.`,
    };
  }
  const byPillar = {
    housing: {
      "Where are you staying": `Hi ${n}, checking on your housing. Can you reply with where you’re staying tonight so I can help line up next steps?`,
      "Documents needed": `Hi ${n}, to keep your housing moving I need your ID and the letter from the housing office. A photo by text works.`,
      Appointment: `Hi ${n}, your housing appointment is coming up. Reply if a LoopRides pickup would help.`,
    },
    legal: {
      "Court reminder": `Hi ${n}, your court date is coming up. Reply if you need a ride or want to go over what to bring.`,
      "Counsel update": `Hi ${n}, your LoopLegal attorney has an update and would like to talk. What time works for you?`,
    },
    transit: {
      "Ride confirmed": `Hi ${n}, your LoopRides pickup is confirmed. The driver will text when they’re 10 minutes out.`,
      "Book a ride": `Hi ${n}, what day and time do you need a ride? I’ll set it up through LoopRides.`,
    },
    food: {
      "Pickup ready": `Hi ${n}, your LoopFoods order is ready. Reply if you need it delivered instead.`,
      "Hygiene kit": `Hi ${n}, a Hygiene Bank kit is set aside for you. When can you grab it?`,
    },
    wellness: {
      "Session reminder": `Hi ${n}, a reminder about your LoopTalk session. Reply if you need to move it.`,
      "Family check": `Hi ${n}, how are things at home this week? I’m here if anything comes up.`,
    },
    education: {
      "Stipend update": `Hi ${n}, your stipend for this period went out. It should show in your LoopConnect Wallet within 2 business days.`,
      "Class reminder": `Hi ${n}, your LoopAcademy class starts soon. Reply if you need a ride or a laptop.`,
    },
  };
  const set = { ...(byPillar[client.pillar] || {}) };
  if (/lapse|eviction|lease/.test(issue) && client.pillar === "housing") set["Lapse plan"] = `Hi ${n}, I saw the ${issue}. I’m working on it today. Can you call me or reply with a good time?`;
  return { ...set, "Check-in": `Hi ${n}, checking in on how this week is going. Reply whenever you can.` };
}

function ContactDrawer({ client, state, offline, preset, onClose, onSend, onJumpToConsent }) {
  const recipients = [
    { id: "client", name: fullName(client), rel: "Client", allowed: true },
    ...client.support.map((s) => ({ id: s.name, name: s.name, rel: s.rel, allowed: state.releaseVerified })),
  ];
  const initial = recipients.find((r) => r.id === preset && r.allowed)?.id || "client";
  const [to, setTo] = useState(initial);
  const pref = (client.contactPref || "").toLowerCase();
  const prefersCall = /call/.test(pref) && !/text/.test(pref);
  const [mode, setMode] = useState(prefersCall && preset == null ? "Log" : "Message");
  const [channel, setChannel] = useState(/email/.test(pref) ? "Email" : /portal/.test(pref) ? "Portal" : "SMS");
  const [logType, setLogType] = useState("Call");
  const [outcome, setOutcome] = useState("Reached");
  const [logNote, setLogNote] = useState("");
  const [body, setBody] = useState("");
  const [noteOn, setNoteOn] = useState(false);
  const [note, setNote] = useState("");
  const [followUp, setFollowUp] = useState(false);
  const [followDate, setFollowDate] = useState("");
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
          <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
          <Btn onClick={send} disabled={!valid}>
            {logging ? <><PhoneCall className="h-4 w-4" />{offline ? "Save on this device" : "Save to timeline"}</> : <><Send className="h-4 w-4" />{offline ? "Queue and log" : "Send and log"}</>}
          </Btn>
        </>
      }
    >
      {offline && <OfflineNote />}
      <div className="space-y-5">
        {(client.safetyNote || client.contactPref) && (
          <div className={cx("flex items-start gap-2 rounded-md border px-3 py-2.5 text-sm", client.safetyNote ? "border-[#E9C3B8] bg-[#F8ECE7] text-[#6E2014]" : "border-[rgba(52,52,52,0.12)] bg-[#F5F3EE] text-[#343434]")}>
            {client.safetyNote ? <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> : <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#5A5650]" />}
            <span>
              <span className="font-semibold">{client.first} prefers: {client.contactPref || "Any"}.</span>
              {prefersCall && !client.safetyNote && <> Call first, then log how it went here.</>}
              {client.safetyNote && <> {client.safetyNote}</>}
            </span>
          </div>
        )}
        <Segmented options={["Message", "Log a call or visit"]} value={mode === "Log" ? "Log a call or visit" : mode} onChange={(v) => setMode(v === "Message" ? "Message" : "Log")} />
        <p className="-mt-3 text-sm text-[#5A5650]">{logging ? "Calls and visits happen outside the app. Record what happened here so the next person knows." : "Write and send from here. It’s logged to the timeline automatically."}</p>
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
                    to === r.id ? "border-[#003E07] bg-[#003E07]/[0.04]" : "border-[rgba(52,52,52,0.12)] hover:border-[rgba(52,52,52,0.28)]",
                    !r.allowed && "cursor-not-allowed bg-[#FFFDF7] opacity-70 hover:border-[rgba(52,52,52,0.12)]"
                  )}
                >
                  <span className={cx("flex h-4 w-4 items-center justify-center rounded-full border", to === r.id ? "border-[#003E07]" : "border-[rgba(52,52,52,0.22)]")}>
                    {to === r.id && <span className="h-2 w-2 rounded-full bg-[#003E07]" />}
                  </span>
                  <span className="flex-1">
                    <span className="lr-b2 block text-[#343434]">{r.name}</span>
                    <span className="block text-xs text-[#5A5650]">{r.rel}</span>
                  </span>
                  {!r.allowed && <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6F5208]"><Lock className="h-4 w-4" /> Release needed</span>}
                </button>
              </li>
            ))}
          </ul>
          {!state.releaseVerified && client.support.length > 0 && (
            <p className="mt-2 text-sm text-[#5A5650]">
              Support circle contacts unlock once the legal release is verified.{" "}
              <button onClick={onJumpToConsent} className="font-semibold text-[#003E07] underline underline-offset-2">Review release</button>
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
                  <button key={o} type="button" onClick={() => setOutcome(o)} aria-pressed={outcome === o} className={cx("rounded-full border px-2.5 py-1 text-xs font-semibold transition", outcome === o ? "border-[#003E07] bg-[#003E07] text-[#FFF8E3]" : "border-[rgba(52,52,52,0.12)] bg-white text-[#343434] hover:border-[#003E07]/40")}>{o}</button>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="log-note">Notes</Label>
              <textarea id="log-note" autoFocus rows={5} value={logNote} onChange={(e) => setLogNote(e.target.value)} placeholder={`What you and ${firstName || client.first} covered, and what happens next…`} className={cx(inputCls, "resize-none")} />
            </div>
          </>
        ) : (
          <>
            <div>
              <Label>Send by</Label>
              <Segmented options={CHANNELS.map((c) => c.id)} value={channel} onChange={setChannel} disabled={blockedChannels} />
              <p className="mt-1.5 text-sm text-[#5A5650]">{textOnly ? `${client.first} asked for text only, so email and portal are off.` : `${CHANNELS.find((c) => c.id === channel).hint}.`}</p>
            </div>

            <div>
              <Label htmlFor="contact-msg">Message</Label>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {Object.entries(templates).map(([k, v]) => (
                  <button key={k} type="button" onClick={() => setBody(v)} className="rounded-full border border-[rgba(52,52,52,0.12)] bg-white px-2.5 py-1 text-xs font-semibold text-[#343434] hover:border-[#003E07]/40 hover:bg-[#003E07]/[0.03]">{k}</button>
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
              <p className="mt-1.5 flex justify-between text-xs text-[#6B665C]"><span>{body.length}/480</span><span className="hidden md:inline"><Kbd>⌘</Kbd> <Kbd>↵</Kbd> to send</span></p>
            </div>
          </>
        )}

        <div className="rounded-lg border border-[rgba(52,52,52,0.12)]">
          <p className="lr-b3 border-b border-[rgba(52,52,52,0.08)] px-3 py-2 text-[#5A5650]">For the care team</p>
          <div className="space-y-3 p-3">
            {!logging && <div className="flex items-center justify-between">
              <span>
                <span className="lr-b2 block text-[#343434]">Add an internal note</span>
                <span className="block text-sm text-[#5A5650]">Saved to the timeline. Never sent to {toObj?.name || client.first}.</span>
              </span>
              <Switch checked={noteOn} onChange={setNoteOn} label="Add an internal note" />
            </div>}
            {!logging && noteOn && (
              <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What the next person should know…" className={cx(inputCls, "resize-none")} aria-label="Internal note" />
            )}
            <div className={cx("flex items-center justify-between", !logging && "border-t border-[rgba(52,52,52,0.08)] pt-3")}>
              <span className="lr-b2 text-[#343434]">Schedule a follow-up</span>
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
  const ranked = rankCaseManagers(pillarName, hoursLeft, isSurvivor(client) ? "Survivor safety" : stakesOf(client));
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
        <div className="mb-4 flex items-start gap-2 rounded-md border border-[#EED796] bg-[#FBF1D3] px-3 py-2.5 text-sm text-[#6F5208]">
          <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
          Transfers reassign the record, so they need a live connection. Log a contact instead and transfer once you’re back online.
        </div>
      )}
      <div className="space-y-5">
        <div>
          <Label>Receiving case manager</Label>
          <p className="-mt-1 mb-2 text-sm text-[#5A5650]">{rankingNote(hoursLeft, client.first)}</p>
          <ul className="space-y-1.5">
            {ranked.map((m) => (
              <li key={m.name}>
                <button
                  type="button"
                  disabled={offline}
                  onClick={() => setTo(m.name)}
                  className={cx("flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition disabled:opacity-60", to === m.name ? "border-[#003E07] bg-[#003E07]/[0.04]" : "border-[rgba(52,52,52,0.12)] hover:border-[rgba(52,52,52,0.28)]")}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F3EE] text-xs font-semibold text-[#343434]">{m.name.replace(". ", "")[0]}{m.name.split(" ")[1][0]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[#343434]">
                      {m.name}
                      {m.best && <span className="rounded bg-[#003E07] px-1.5 py-px text-xs font-semibold text-[#FFF8E3]">Best fit</span>}
                      {m.mostRoom && <span className="rounded bg-[#003E07]/[0.07] px-1.5 py-px text-xs font-semibold text-[#003E07]">Most room</span>}
                    </span>
                    <span className="block text-xs text-[#5A5650]">{m.focus}</span>
                    <span className={cx("mt-0.5 block text-sm", m.room > 0 && m.inTime ? "text-[#003E07]" : "text-[#7F3B0E]")}>{m.reason}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs tabular-nums text-[#5A5650]">{m.load} of {m.cap}</span>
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
        <label className="flex items-start gap-3 rounded-lg border border-[rgba(52,52,52,0.12)] p-3">
          <input type="checkbox" checked={warm} onChange={(e) => setWarm(e.target.checked)} disabled={offline} className="mt-0.5 h-4 w-4 accent-[#003E07]" />
          <span>
            <span className="block text-sm font-semibold text-[#343434]">Warm handoff</span>
            <span className="block text-sm text-[#5A5650]">Schedule a three-way intro so {client.first} meets their new case manager with you there.</span>
          </span>
        </label>
        <p className="text-sm text-[#5A5650]">{client.first} stays on your caseload until the receiving case manager accepts.</p>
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
    <section ref={cardRef} className={cx("rounded-lg border bg-white p-5 transition-shadow", highlight ? "border-[#003E07] shadow-[0_0_0_3px_rgba(0,62,7,0.12)]" : "border-[rgba(52,52,52,0.12)]")}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="lr-h3 text-[#343434]">Support circle</h3>
          <p className="mt-0.5 text-sm text-[#5A5650]">People {client.first} has authorized us to update. Managed through Family Support Network.</p>
        </div>
        <Users className="h-4 w-4 text-[#6B665C]" />
      </div>

      {client.support.length > 0 && (
        <div className={cx("mt-4 flex items-center justify-between gap-3 rounded-md px-3 py-2.5", verified ? "bg-[#E8F1E6]" : "bg-[#FBF1D3]")}>
          <span className="flex items-center gap-2 text-sm font-semibold text-[#343434]">
            {verified ? <ShieldCheck className="h-4 w-4 text-[#003E07]" /> : <ShieldAlert className="h-4 w-4 text-[#6F5208]" />}
            {verified ? "Legal release verified" : "Legal release not verified"}
          </span>
          <Switch checked={verified} onChange={toggle} label="Legal release verified" disabled={offline} />
        </div>
      )}
      {offline && client.support.length > 0 && <p className="mt-2 text-sm text-[#5A5650]">Consent changes need a live connection.</p>}

      {confirming && !verified && (
        <div className="mt-3 rounded-md border border-[rgba(52,52,52,0.12)] p-3 lr-rise">
          <label className="flex items-start gap-2 text-sm text-[#343434]">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#003E07]" />
            I reviewed the signed release and waiver on file (Form LR-7, signed by {client.first}) and it covers the scopes listed below.
          </label>
          <div className="mt-3 flex justify-end gap-2">
            <Btn variant="ghost" className="px-2.5 py-1.5" onClick={() => setConfirming(false)}>Cancel</Btn>
            <Btn className="px-2.5 py-1.5" disabled={!checked} onClick={() => { onVerify(true); setConfirming(false); }}>Confirm verification</Btn>
          </div>
        </div>
      )}

      {!verified && !confirming && client.support.length > 0 && (
        <p className="mt-3 text-sm text-[#6F5208]">
          Updates to this circle are blocked. Verify the signed release before sharing anything about {client.first}.
        </p>
      )}

      {client.support.length === 0 ? (
        <div className="mt-4 rounded-md border border-dashed border-[rgba(52,52,52,0.22)] px-3 py-3 text-sm text-[#5A5650]">
          <p className="text-sm font-semibold text-[#343434]">No one authorized yet</p>
          <p className="mt-0.5">{client.first} can add people from the Journey app. Each person needs a signed release (Form LR-7) before we share anything.</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[rgba(52,52,52,0.08)]">
          {client.support.map((s) => (
            <li key={s.name} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#343434]">{s.name}</p>
                  <p className="text-xs text-[#5A5650]">{s.rel}</p>
                  <p className="mt-1 tabular-nums text-sm text-[#5A5650]">{verified ? s.phone : `(•••) •••-${s.phone.slice(-4)}`}</p>
                </div>
                <button
                  onClick={() => verified && onShare(s.name)}
                  disabled={!verified}
                  title={verified ? "Share an update" : "Blocked until the release is verified"}
                  className={cx(
                    "inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition",
                    verified ? "border-[rgba(52,52,52,0.22)] text-[#343434] hover:bg-[#F3F1EC]" : "cursor-not-allowed border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] text-[#6B665C]"
                  )}
                >
                  {verified ? <Send className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                  Share update
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {s.scope.map((sc) => (
                  <span key={sc} className="rounded bg-[#F5F3EE] px-1.5 py-0.5 text-xs font-semibold text-[#5A5650]">{sc}</span>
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
            {!last && <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-[rgba(52,52,52,0.14)]" aria-hidden="true" />}
            <span className={cx("relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-white", e.fresh ? "bg-[#003E07] text-[#FFF8E3]" : "bg-[#F5F3EE] text-[#5A5650]")}>
              <Icon className="h-4 w-4" />
            </span>
            <div className={cx("min-w-0 flex-1 rounded-md", e.fresh && "-mx-2 -my-1 bg-[#F5F3EE] px-2 py-1")}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="lr-h3 text-[#343434]">{e.title}</p>
                {e.fresh && <span className="rounded bg-[#003E07] px-1.5 py-px lr-b3 text-[#FFF8E3]">New</span>}
                {e.status === "pending" && (
                  <span className="inline-flex items-center gap-1 rounded border border-[rgba(52,52,52,0.22)] bg-white px-1.5 py-px lr-b3 text-[#5A5650]">
                    <CloudOff className="h-4 w-4" /> Queued
                  </span>
                )}
              </div>
              {e.body && <p className="lr-b1 mt-0.5 whitespace-pre-line text-[#343434]">{e.body}</p>}
              <p className="lr-b3 mt-1.5 text-[#5A5650]">{fmtStamp(e.ts)}&nbsp;- {e.author}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/*  Edge-case state switcher                                           */
/* ------------------------------------------------------------------ */

const MODES = [
  { id: "normal", label: "Normal caseload", short: "Normal", desc: (n) => `A typical day, ${n.normal} people need you now`, Icon: LayoutGrid },
  { id: "rush", label: "High-volume rush", short: "Rush", desc: (n) => `${n.rush} people need you at once`, Icon: Zap },
  { id: "offline", label: "Offline sync", short: "Offline", desc: () => "Saves queue on device", Icon: WifiOff },
  { id: "empty", label: "Empty state", short: "Empty", desc: () => "New hire, nothing assigned", Icon: Inbox },
];

/* Keyboard shortcuts live behind "?" so they don't push the list down */
const SHORTCUTS = [
  [["J", "K"], "Move down and up the list"],
  [["Enter"], "Open the selected person"],
  [["C"], "Contact the selected person"],
  [["/"], "Search the caseload"],
  [["⌘K"], "Switch pillar or program"],
  [["Esc"], "Close or go back"],
  [["?"], "Show or hide this list"],
];
function ShortcutHelp({ open, onToggle, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open, onClose]);
  return (
    <div className="relative hidden md:block" ref={ref}>
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-label="Keyboard shortcuts"
        title="Keyboard shortcuts (?)"
        className="flex h-7 w-7 items-center justify-center rounded-md border border-[rgba(52,52,52,0.12)] bg-white text-xs font-bold text-[#343434] hover:border-[rgba(52,52,52,0.28)]"
      >
        ?
      </button>
      {open && (
        <div role="dialog" aria-label="Keyboard shortcuts" className="absolute right-0 z-30 mt-1.5 w-72 rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-3 shadow-xl lr-pop">
          <p className="mb-2 text-sm font-semibold text-[#343434]">Keyboard shortcuts</p>
          <ul className="space-y-1.5">
            {SHORTCUTS.map(([keys, label]) => (
              <li key={label} className="flex items-center justify-between gap-3 text-sm text-[#343434]">
                <span>{label}</span>
                <span className="flex gap-1">{keys.map((k) => <Kbd key={k}>{k}</Kbd>)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 border-t border-[rgba(52,52,52,0.08)] pt-2 text-sm text-[#5A5650]">Turn these off in Settings.</p>
        </div>
      )}
    </div>
  );
}

function SettingsRow({ title, desc, children }) {
  return (
    <div className="flex flex-col gap-3 border-b border-[rgba(52,52,52,0.08)] py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-md">
        <p className="text-sm font-semibold text-[#343434]">{title}</p>
        <p className="mt-0.5 text-sm text-[#5A5650]">{desc}</p>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SettingsView({ sortMode, onSort, shortcutsOn, onShortcuts, reduceMotion, onReduceMotion }) {
  return (
    <div className="lr-fade max-w-2xl">
      <h1 className="lr-h1 text-[#003E07]">Settings</h1>
      <p className="lr-b2 mt-1 text-[#5A5650]">Saved on this device. Account, notification and team settings would sit here in the full product.</p>
      <section className="mt-5 rounded-lg border border-[rgba(52,52,52,0.12)] bg-white px-5" aria-label="Caseload settings">
        <SettingsRow title="Default sort" desc="How your caseload is ordered when you open it.">
          <select
            value={sortMode}
            onChange={(e) => onSort(e.target.value)}
            aria-label="Default sort"
            className="rounded-md border border-[rgba(52,52,52,0.12)] bg-white px-2.5 py-1.5 text-base font-semibold text-[#343434] focus:border-[#003E07] focus:outline-none focus:ring-2 focus:ring-[#003E07]/15"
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
      <section className="mt-4 rounded-lg border border-dashed border-[rgba(52,52,52,0.22)] bg-[#F5F3EE] px-5 py-4" aria-label="Planned settings">
        <p className="text-sm font-semibold text-[#343434]">Coming with the full product</p>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-[#5A5650]">
          <li>Notification times and quiet hours</li>
          <li>Your pillars and caseload cap</li>
          <li>Message signature and default templates</li>
          <li>Out-of-office coverage</li>
        </ul>
      </section>
    </div>
  );
}

function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const cur = SORTS.find((x) => x.id === value);
  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(52,52,52,0.12)] bg-white px-2.5 py-1 text-xs font-semibold text-[#343434] hover:border-[rgba(52,52,52,0.28)]"
      >
        <ArrowUpDown className="h-4 w-4 text-[#5A5650]" />
        <span className="text-[#5A5650]">Sort:</span> {cur.label}
        <ChevronDown className="h-4 w-4 text-[#6B665C]" />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 z-30 mt-1.5 w-72 overflow-hidden rounded-lg border border-[rgba(52,52,52,0.12)] bg-white py-1 shadow-xl lr-pop">
          {SORTS.map((o) => (
            <button
              key={o.id}
              role="menuitemradio"
              aria-checked={value === o.id}
              onClick={() => { onChange(o.id); setOpen(false); }}
              className="flex w-full items-start gap-3 px-3 py-2 text-left hover:bg-[#F3F1EC]"
            >
              <span className="flex-1">
                <span className="block text-sm font-semibold text-[#343434]">
                  {o.label}
                  {o.id === "urgent" && <span className="ml-1.5 rounded bg-[#F5F3EE] px-1 py-px text-xs font-semibold text-[#5A5650]">Default</span>}
                </span>
                <span className="block text-sm text-[#5A5650]">{o.desc}</span>
              </span>
              {value === o.id && <Check className="mt-0.5 h-4 w-4 text-[#003E07]" />}
            </button>
          ))}
          <p className="border-t border-[rgba(52,52,52,0.08)] px-3 py-2 text-xs text-[#6B665C]">Remembered on this device</p>
        </div>
      )}
    </div>
  );
}

function ModeSwitcher({ mode, onChange, counts }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const cur = MODES.find((m) => m.id === mode);
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-md border border-[rgba(52,52,52,0.12)] bg-white px-3 py-1.5 text-xs font-semibold text-[#343434] shadow-sm hover:border-[rgba(52,52,52,0.28)]"
      >
        <SlidersHorizontal className="h-4 w-4 text-[#5A5650]" />
        <span className="hidden text-[#5A5650] sm:inline">State:</span> <span className="hidden sm:inline">{cur.label}</span><span className="sm:hidden">{cur.short}</span>
        <ChevronDown className="h-4 w-4 text-[#6B665C]" />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 z-30 mt-1.5 w-64 overflow-hidden rounded-lg border border-[rgba(52,52,52,0.12)] bg-white py-1 shadow-xl lr-pop">
          <p className="px-3 pb-1 pt-2 lr-b3 text-[#6B665C]">Demo states</p>
          {MODES.map((m) => (
            <button
              key={m.id}
              role="menuitemradio"
              aria-checked={mode === m.id}
              onClick={() => { onChange(m.id); setOpen(false); }}
              className="flex w-full items-start gap-3 px-3 py-2 text-left hover:bg-[#F3F1EC]"
            >
              <m.Icon className={cx("mt-0.5 h-4 w-4", mode === m.id ? "text-[#003E07]" : "text-[#6B665C]")} />
              <span className="flex-1">
                <span className="block text-sm font-semibold text-[#343434]">{m.label}</span>
                <span className="block text-sm text-[#5A5650]">{m.desc(counts)}</span>
              </span>
              {mode === m.id && <Check className="mt-0.5 h-4 w-4 text-[#003E07]" />}
            </button>
          ))}
        </div>
      )}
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
  { name: "Loop Ivory", hex: "#FFF8E3", role: "Text and labels on Pine and Slate. Not used as a page background.", ink: "#343434" },
  { name: "Loop Pine", hex: "#003E07", role: "Primary CTAs, active nav, H1 headers, dark anchor banners.", ink: "#FFF8E3" },
  { name: "Loop Marigold", hex: "#ECB748", role: "Milestones, indicator bars, large numerals. Pine or Slate surfaces only.", ink: "#003E07" },
  { name: "Loop Slate", hex: "#343434", role: "Body copy, form labels, dark summary cards.", ink: "#FFF8E3" },
];
const DS_SURFACES = [
  { name: "Card", hex: "#FFFFFF", note: "Elevated content" },
  { name: "Canvas", hex: "#FFFDF7", note: "App background and sidebar" },
  { name: "Tint", hex: "#F5F3EE", note: "Chips, hovers, control tracks" },
  { name: "Muted ink", hex: "#5A5650", note: "Metadata, helper text" },
];
const DS_SEMANTIC = [
  { name: "Ember - Overdue", fg: "#8E2A1A", bg: "#F8ECE7", solid: "#A33A24", use: "Overdue band, top-priority banners. A red pulled toward Slate so it sits with Pine." },
  { name: "Copper - Within the day", fg: "#7F3B0E", bg: "#FAEBDD", solid: "#C9651F", use: "Due in under 24 hours. Warmed toward the Ivory canvas." },
  { name: "Gold - Nearing", fg: "#6F5208", bg: "#FBF1D3", solid: "#ECB748", use: "Due in 1 to 3 days. Also marks a support circle that stays locked until the legal release is verified. Marigold deepened until it passes as text." },
  { name: "Stone - Upcoming", fg: "#5A5650", bg: "#F5F3EE", solid: "#C9C2B0", use: "More than 3 days out. The canvas tint and muted ink, nothing new." },
  { name: "Pine wash - Stable", fg: "#003E07", bg: "#E8F1E6", solid: "#003E07", use: "Stable, verified releases, counsel covered. A 9% wash of Pine." },
];
const DS_PAIRS = [
  { fg: "#343434", bg: "#FFFDF7", use: "Body copy on canvas" },
  { fg: "#003E07", bg: "#FFFDF7", use: "H1 headers on canvas" },
  { fg: "#FFF8E3", bg: "#003E07", use: "Primary CTA label, anchor banners" },
  { fg: "#ECB748", bg: "#003E07", use: "Marigold numerals on Pine", large: true },
  { fg: "#ECB748", bg: "#343434", use: "Marigold accents on Slate", large: true },
  { fg: "#003E07", bg: "#ECB748", use: "Marigold CTA label" },
  { fg: "#5A5650", bg: "#FFFDF7", use: "Muted metadata on canvas" },
  { fg: "#8E2A1A", bg: "#F8ECE7", use: "Overdue chip and banner text" },
  { fg: "#FFFFFF", bg: "#A33A24", use: "Overdue icon box" },
  { fg: "#7F3B0E", bg: "#FAEBDD", use: "Within the day chip" },
  { fg: "#A94F14", bg: "#FAEBDD", use: "Within the day icon (graphic, 3:1)", large: true },
  { fg: "#6F5208", bg: "#FBF1D3", use: "Nearing chip, locked support circle" },
  { fg: "#5A5650", bg: "#F5F3EE", use: "Upcoming chip, tint chips" },
  { fg: "#003E07", bg: "#E8F1E6", use: "Stable icon, verified status" },
  { fg: "#FFF8E3", bg: "#343434", use: "Top-priority stakes tag" },
  { fg: "#ECB748", bg: "#FFFDF7", use: "Never. Marigold text on the canvas", never: true },
  { fg: "#ECB748", bg: "#FFFFFF", use: "Never. Marigold text on white", never: true },
];
const DS_TYPE = [
  { token: "H1", cls: "lr-h1 text-[#003E07]", spec: "Montserrat, 26/34, Bold, −0.01em", use: "Page headers, client names", sample: "Aaliyah Rae" },
  { token: "H2", cls: "lr-h2 text-[#343434]", spec: "Montserrat, 19/26, Bold", use: "Section and drawer headers", sample: "Needs you now" },
  { token: "H3", cls: "lr-h3 text-[#343434]", spec: "Montserrat, 16/22, SemiBold", use: "Card titles, names in lists", sample: "Support circle" },
  { token: "B1", cls: "lr-b1 text-[#343434]", spec: "Montserrat, 16/23, Medium", use: "Notes, timeline copy, drawer body", sample: "Confirmed the LoopRides pickup for the hearing." },
  { token: "B2", cls: "lr-b2 text-[#343434]", spec: "Montserrat, 15/21, Medium", use: "Metadata, helper text, descriptions. The smallest size for anything you read.", sample: "Enrolled Mar 2026, #AF39K" },
  { token: "B3", cls: "lr-b3 text-[#5A5650]", spec: "Montserrat, 13/18, Bold, Uppercase, +0.05em", use: "Column headers and card labels. Use sparingly. Nothing on screen goes below 13px.", sample: "Today, 8:42 AM" },
];
const DS_ICONS = [
  ["LayoutGrid", LayoutGrid], ["PhoneCall", PhoneCall], ["MessageSquare", MessageSquare], ["ArrowLeftRight", ArrowLeftRight],
  ["ShieldCheck", ShieldCheck], ["ShieldAlert", ShieldAlert], ["Scale", Scale], ["Home", Home],
  ["Bus", Bus], ["HeartHandshake", HeartHandshake], ["GraduationCap", GraduationCap], ["CloudOff", CloudOff],
];

function DsSection({ eyebrow, title, children, note }) {
  return (
    <section className="mt-10">
      <p className="lr-b3 text-[#5A5650]">{eyebrow}</p>
      <h2 className="lr-h2 mt-1 text-[#343434]">{title}</h2>
      {note && <p className="lr-b1 mt-1 max-w-2xl text-[#5A5650]">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function DesignSystemView() {
  const states = ["rest", "hover", "focus", "disabled"];
  const stateLabel = { rest: "Default", hover: "Hover", focus: "Focus", disabled: "Disabled" };
  return (
    <div className="lr-fade">
      <p className="lr-b3 text-[#5A5650]">LoopRoots v0.3</p>
      <h1 className="lr-h1 text-[#003E07]">Design system</h1>
      <p className="lr-b1 mt-2 max-w-2xl text-[#343434]">
        The tokens, type and components behind LoopTroop, taken from the LoopRoots Rebrand Guide. Every screen in LoopTroop draws from this page. Contrast ratios below are calculated live from the hex values.
      </p>

      {/* Brand colors */}
      <DsSection eyebrow="Foundations" title="Brand palette">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {DS_BRAND.map((c) => (
            <div key={c.name} className="overflow-hidden rounded-lg border border-[rgba(52,52,52,0.12)] bg-white">
              <div className="flex h-24 items-end p-3" style={{ background: c.hex }}>
                <span className="lr-b3" style={{ color: c.ink }}>{c.name}</span>
              </div>
              <div className="p-3">
                <p className="lr-h3 tabular-nums text-[#343434]">{c.hex}</p>
                <p className="lr-b2 mt-1 text-[#5A5650]">{c.role}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {DS_SURFACES.map((c) => (
            <div key={c.name} className="flex items-center gap-3 rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-3">
              <span className="h-9 w-9 shrink-0 rounded-md border border-[rgba(52,52,52,0.12)]" style={{ background: c.swatch || c.hex }} />
              <span className="min-w-0">
                <span className="lr-h3 block text-[#343434]">{c.name}</span>
                <span className="lr-b2 block truncate tabular-nums text-[#5A5650]">{c.hex}</span>
                <span className="lr-b2 block text-[#5A5650]">{c.note}</span>
              </span>
            </div>
          ))}
        </div>
      </DsSection>

      {/* Semantic */}
      <DsSection eyebrow="Foundations" title="Time colors" note="One color per time band, each derived from the brand rather than a stock palette. Every band also has its own icon and due chip, so color is never the only signal. Text uses the deep shade of its family; the solid shade is for bars and icon boxes.">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {DS_SEMANTIC.map((t) => (
            <div key={t.name} className="flex items-stretch gap-3 overflow-hidden rounded-lg border border-[rgba(52,52,52,0.12)] bg-white">
              <span className="w-1.5 shrink-0" style={{ background: t.solid }} aria-hidden="true" />
              <span className="flex flex-1 flex-col gap-1.5 py-3 pr-3">
                <span className="self-start rounded-full px-3 py-1 text-xs font-semibold" style={{ color: t.fg, background: t.bg }}>{t.name}</span>
                <span className="lr-b2 text-[#5A5650]">{t.use}</span>
                <span className="lr-b2 tabular-nums text-[#5A5650]">Text {t.fg}, Tint {t.bg}, Solid {t.solid}</span>
              </span>
            </div>
          ))}
        </div>
      </DsSection>

      {/* Contrast */}
      <DsSection eyebrow="Accessibility" title="WCAG pairing matrix" note="AA needs 4.5:1 for body text and 3:1 for large text (24px, or 19px bold). Marigold passes AA on Pine and Slate, and the brand still keeps it to numerals, badges, indicator bars and icons there.">
        <div className="overflow-hidden rounded-lg border border-[rgba(52,52,52,0.12)] bg-white">
          <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-[#FFFDF7]">
              <tr className="lr-b3 text-[#5A5650]">
                <th className="px-4 py-2.5 font-bold">Sample</th>
                <th className="px-4 py-2.5 font-bold">Pairing</th>
                <th className="px-4 py-2.5 font-bold">Ratio</th>
                <th className="px-4 py-2.5 font-bold">Rating</th>
                <th className="px-4 py-2.5 font-bold">Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(52,52,52,0.08)]">
              {DS_PAIRS.map((p) => {
                const r = contrast(p.fg, p.bg);
                const rt = p.never ? { label: "Fail", tone: "fail" } : rating(r, p.large);
                return (
                  <tr key={p.fg + p.bg} className="lr-b2 text-[#343434]">
                    <td className="px-4 py-2.5">
                      <span className="inline-flex h-9 w-20 items-center justify-center rounded-md border border-[rgba(52,52,52,0.12)] text-lg font-bold" style={{ color: p.fg, background: p.bg }}>Aa</span>
                    </td>
                    <td className="px-4 py-2.5 tabular-nums">{p.fg} on {p.bg}</td>
                    <td className="px-4 py-2.5 tabular-nums">{r.toFixed(2)}:1</td>
                    <td className="px-4 py-2.5">
                      <span className={cx("rounded-full px-2 py-0.5 text-xs font-semibold", rt.tone === "pass" ? "bg-[#E8F1E6] text-[#003E07]" : "bg-[#F8ECE7] text-[#8E2A1A]")}>{rt.label}</span>
                    </td>
                    <td className={cx("px-4 py-2.5", p.never && "font-semibold text-[#8E2A1A]")}>{p.use}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
        </div>
      </DsSection>

      {/* Type */}
      <DsSection eyebrow="Foundations" title="Type scale" note="Montserrat runs the whole product. Body copy is Medium so names, headers and numbers in SemiBold and Bold stand out from it, and nothing drops to Regular on the cream canvas. Playfair Display is kept for the LoopRoots wordmark only.">
        <div className="divide-y divide-[rgba(52,52,52,0.08)] rounded-lg border border-[rgba(52,52,52,0.12)] bg-white">
          {DS_TYPE.map((t) => (
            <div key={t.token} className="grid grid-cols-1 items-center gap-2 px-5 py-4 sm:grid-cols-[56px_minmax(0,1fr)_280px] sm:gap-4">
              <span className="lr-b3 text-[#003E07]">{t.token}</span>
              <span className={t.cls}>{t.sample}</span>
              <span className="lr-b2 text-[#5A5650]">{t.spec}<br />{t.use}</span>
            </div>
          ))}
        </div>
      </DsSection>

      {/* CTAs */}
      <DsSection eyebrow="Components" title="Buttons" note="Secondary rests as a Pine outline on a white fill with a soft shadow, then fills Pine on hover. Primary is reserved for committing an action, like Send. Focus rings are 2px Pine with a 2px offset.">
        <div className="overflow-x-auto rounded-lg border border-[rgba(52,52,52,0.12)] bg-white">
          <div className="min-w-[720px]">
          <div className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] gap-4 border-b border-[rgba(52,52,52,0.08)] bg-[#FFFDF7] px-5 py-2.5">
            <span />
            {states.map((st) => <span key={st} className="lr-b3 text-[#5A5650]">{stateLabel[st]}</span>)}
          </div>
          {["primary", "secondary", "ghost"].map((v) => (
            <div key={v} className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] items-center gap-4 bg-[#FFFDF7] px-5 py-4">
              <span className="lr-h3 capitalize text-[#343434]">{v}</span>
              {states.map((st) => (
                <span key={st}>
                  <span className={cx(CTA.base, CTA[v][st], st === "disabled" && "cursor-not-allowed")} aria-hidden="true">
                    {v === "primary" ? <><Send className="h-4 w-4" /> Send</> : v === "secondary" ? <><MessageSquare className="h-4 w-4" /> Contact</> : <>Cancel</>}
                  </span>
                </span>
              ))}
            </div>
          ))}
          <div className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] items-center gap-4 bg-[#003E07] px-5 py-4">
            <span className="lr-h3 text-[#FFF8E3]">Marigold<br /><span className="lr-b3 text-[#FFF8E3]/75">Pine only</span></span>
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
      <DsSection eyebrow="Patterns" title="Triage signals" note="Each time band has its own color, icon and due chip, so nothing depends on color alone. Tags tell stakes. Safety, housing and legal stakes inside 3 days pin to the top, survivors first.">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {["overdue", "today", "nearing", "later", "stable"].map((b) => (
            <div key={b} className="overflow-hidden rounded-lg border border-[rgba(52,52,52,0.12)] bg-white">
              <div className={cx("h-1.5", BAND[b].bar)} />
              <div className="p-3">
                <p className="lr-h3 flex items-center gap-2 text-[#343434]">
                  {(() => { const BI = BAND[b].Icon; return <span className={cx("flex h-6 w-6 items-center justify-center rounded", BAND[b].box)}><BI className="h-4 w-4" aria-hidden="true" /></span>; })()}
                  {BAND[b].label}
                </p>
                <span className={cx("mt-2 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", BAND[b].pill)}>
                  {{ overdue: "2d overdue", today: "12h left", nearing: "Due in 2d", later: "Due in 5d", stable: "1w ago" }[b]}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#343434] bg-[#343434] px-2 py-0.5 text-xs font-semibold text-[#FFF8E3]"><ShieldAlert className="h-4 w-4 text-[#ECB748]" /> Survivor safety</span>
          <span className="lr-b2 text-[#5A5650]">Top priority, inside the 3-day window</span>
          <span className="mx-2 h-4 w-px bg-[#C9C2B0]" />
          <span className="rounded-full border border-[#343434]/15 bg-white px-2 py-0.5 text-xs font-semibold text-[#343434]">Housing at risk</span>
          <span className="lr-b2 text-[#5A5650]">High stakes, more than 3 days left</span>
        </div>
      </DsSection>

      {/* Component specs */}
      <DsSection eyebrow="Components" title="Case row" note="The one row every list uses. The whole row is a single button, 44px minimum height, reachable with J and K.">
        <ul className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] p-4">
          <CaseRow c={SEED_ACTIVE[0]} onOpen={() => {}} ctx={{ pillar: null, program: null }} />
        </ul>
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-4 text-sm sm:grid-cols-2">
          {[
            ["Time bar", "4px, full height, solid shade of the band"],
            ["Band icon", "28px box, 16px icon, tooltip and screen reader label"],
            ["Name", "First initial and last name, SemiBold 14. Full name only on the profile."],
            ["Issue", "The actual event, never a generic flag"],
            ["Stakes tag", "Slate fill when inside 3 days, outline when there’s time"],
            ["Survivor marker", "Sits beside the stakes tag when the person is a survivor but the deadline isn’t a safety one. The sort reads it."],
            ["Due chip", "Band tint with deep text. Stacks under the name below 768px."],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold text-[#343434]">{k}</dt><dd className="text-[#5A5650]">{v}</dd></div>
          ))}
        </dl>
      </DsSection>

      <DsSection eyebrow="Components" title="Drawer and toggle">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-4">
            <p className="lr-h3 text-[#343434]">Drawer</p>
            <div className="mt-3 flex h-40 overflow-hidden rounded-md border border-[rgba(52,52,52,0.12)] bg-[#F5F3EE]" aria-hidden="true">
              <div className="flex-1" />
              <div className="flex w-1/2 flex-col bg-white shadow-xl">
                <div className="border-b border-[rgba(52,52,52,0.08)] px-3 py-2"><span className="block h-2 w-16 rounded bg-[#343434]" /><span className="mt-1 block h-1.5 w-24 rounded bg-[#C9C2B0]" /></div>
                <div className="flex-1 space-y-1.5 p-3"><span className="block h-1.5 w-full rounded bg-[#E7E1D0]" /><span className="block h-1.5 w-4/5 rounded bg-[#E7E1D0]" /><span className="block h-6 w-full rounded border border-[rgba(52,52,52,0.12)]" /></div>
                <div className="flex justify-end gap-1.5 border-t border-[rgba(52,52,52,0.08)] px-3 py-2"><span className="h-4 w-10 rounded bg-[#F5F3EE]" /><span className="h-4 w-14 rounded bg-[#003E07]" /></div>
              </div>
            </div>
            <ul className="lr-b2 mt-3 list-disc space-y-1 pl-4 text-[#343434]">
              <li>Slides in from the right, 460px on desktop, full width on phones.</li>
              <li>Title says the action and the subtitle says who, for example “Contact” above “Terrence Brooks - #CC88Q”.</li>
              <li>Footer stays pinned. Cancel is ghost, the commit is primary and names what happens.</li>
              <li>Esc closes. Focus starts in the first field you need to type in, skipping choices that come preselected, and returns to the row that opened it.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-4">
            <p className="lr-h3 text-[#343434]">Toggle</p>
            <div className="mt-3 flex flex-wrap items-center gap-6 rounded-md bg-[#FFFDF7] p-4">
              {[["On", true, false], ["Off", false, false], ["Disabled", false, true]].map(([lbl, on, dis]) => (
                <span key={lbl} className="flex flex-col items-center gap-1.5">
                  <Switch checked={on} onChange={() => {}} label={`${lbl} example`} disabled={dis} />
                  <span className="lr-b2 text-[#5A5650]">{lbl}</span>
                </span>
              ))}
            </div>
            <ul className="lr-b2 mt-3 list-disc space-y-1 pl-4 text-[#343434]">
              <li>44 by 24 track, 20px knob. Pine when on, #8A8578 when off (3.6:1 on canvas).</li>
              <li>The label states the current fact, so it changes with the switch: “Legal release verified” and “Legal release not verified”.</li>
              <li>Anything with legal weight asks for an inline confirmation before it turns on.</li>
              <li>If there’s nothing to act on, hide the toggle and explain why instead of disabling it.</li>
            </ul>
          </div>
        </div>
      </DsSection>

      <DsSection eyebrow="Guidelines" title="Voice and tone" note="Case managers read this between calls, often on a phone. Write like a calm coworker who knows the case.">
        <div className="overflow-hidden rounded-lg border border-[rgba(52,52,52,0.12)] bg-white">
          <div className="grid grid-cols-1 divide-y divide-[rgba(52,52,52,0.08)]">
            {[
              ["Say people, not cases", "3 people need you now", "3 cases flagged"],
              ["Name the actual event", "Housing lapse, 2d overdue", "This flag needs attention"],
              ["Sentence case, always", "Activity timeline", "Activity Timeline"],
              ["Say what happens next", "Saved on this device. It syncs when you reconnect.", "Error: offline"],
              ["Protect what a survivor asked us to hide", "Checking in. Reply 1 if you’re okay.", "About your protective order…"],
              ["Labels state facts", "Legal release not verified", "Legal Release & Waiver Verified (switch off)"],
            ].map(([rule, yes, no]) => (
              <div key={rule} className="grid grid-cols-1 gap-2 px-4 py-3 sm:grid-cols-[180px_1fr_1fr] sm:gap-4">
                <span className="text-sm font-semibold text-[#343434]">{rule}</span>
                <span className="flex items-start gap-1.5 text-sm text-[#003E07]"><Check className="mt-0.5 h-4 w-4 shrink-0" /> {yes}</span>
                <span className="flex items-start gap-1.5 text-sm text-[#8E2A1A]"><X className="mt-0.5 h-4 w-4 shrink-0" /> <span className="line-through decoration-[#8E2A1A]/40">{no}</span></span>
              </div>
            ))}
          </div>
        </div>
      </DsSection>

      {/* Icons */}
      <DsSection eyebrow="Components" title="Iconography" note="Lucide, outline, 2px stroke, currentColor. 16px inline with text and inside controls. 20px for navigation and empty states. Every icon sits beside a label or carries an aria-label.">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {[16, 20].map((size) => (
            <div key={size} className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-4">
              <p className="lr-b3 text-[#5A5650]">{size}px: {size === 16 ? "inline and controls" : "navigation and empty states"}</p>
              <div className="mt-3 grid grid-cols-6 gap-3">
                {DS_ICONS.map(([name, Icon]) => (
                  <span key={name} title={name} className="flex h-10 items-center justify-center rounded-md bg-[#F5F3EE] text-[#003E07]">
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
        <div className="flex items-start gap-4 rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#003E07] text-[#ECB748]"><ImageIcon className="h-5 w-5" /></span>
          <ul className="lr-b1 list-disc space-y-1 pl-4 text-[#343434]">
            <li>No AI-generated images or illustrations, anywhere.</li>
            <li>Photography is real and free-use (Unsplash, Pexels), showing dignity, connection and support networks.</li>
            <li>No incarceration imagery: bars, handcuffs, chain-link. No pity framing, cold clinical looks or dark filters.</li>
            <li>Inside the product, clients appear as initials on Pine. Faces are never needed to do the work.</li>
          </ul>
        </div>
      </DsSection>

      {/* Shape */}
      <DsSection eyebrow="Foundations" title="Shape and elevation">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ["Control radius", "6px", "Buttons, inputs, chips"],
            ["Card radius", "8px", "Cards, drawers, banners"],
            ["Card border", "1px", "rgba(52, 52, 52, 0.12)"],
            ["Focus ring", "2px + 2px", "Pine ring, offset on canvas"],
          ].map(([k, v, n]) => (
            <div key={k} className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-4">
              <p className="lr-b3 text-[#5A5650]">{k}</p>
              <p className="mt-1 text-[22px] font-bold text-[#003E07]">{v}</p>
              <p className="lr-b2 mt-1 text-[#5A5650]">{n}</p>
            </div>
          ))}
        </div>
      </DsSection>
    </div>
  );
}

const INTAKE_WINDOW = { "Survivor safety": 24, "Housing at risk": 48, "Legal deadline": 48 };
const intakeRisk = (it) => (it.stakes ? STAKES_RANK[it.stakes] : 9);

function IntakeCard({ it, onAccept, onRoute }) {
  const [open, setOpen] = useState(false);
  const [routing, setRouting] = useState(false);
  const p = PILLAR_BY_ID[it.pillar];
  const ranked = rankCaseManagers(p.name, INTAKE_WINDOW[it.stakes] ?? null, it.stakes);
  return (
    <li className="rounded-md border border-[rgba(52,52,52,0.12)] bg-white">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3.5 md:flex-nowrap md:gap-4">
        <Avatar c={it} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
            <span data-name>{shortName(it)}</span>
            <span className="tabular-nums text-xs font-semibold text-[#5A5650]">#{it.code}</span>
            {it.stakes && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#343434] bg-[#343434] px-2 py-0.5 text-xs font-semibold text-[#FFF8E3]">
                <ShieldAlert className="h-4 w-4 text-[#ECB748]" /> {it.stakes}
              </span>
            )}
          </p>
          <p className="text-sm text-[#5A5650]">{it.source}&nbsp;- <span className="whitespace-nowrap">{it.received}</span>{it.contactPref ? `\u00a0- Prefers ${it.contactPref.toLowerCase()}` : ""}</p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-[#F5F3EE] px-2.5 py-1 text-xs font-semibold text-[#343434] lg:inline-flex"><p.Icon className="h-4 w-4" /> {it.program}</span>
        <div className="flex w-full gap-2 md:w-auto">
          <Btn variant="ghost" className="flex-1 py-1.5 md:flex-none" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "Hide" : "Review"}
          </Btn>
          <Btn variant="secondary" className="flex-1 py-1.5 md:flex-none" aria-expanded={routing} onClick={() => setRouting((r) => !r)}>Route</Btn>
          <Btn className="flex-1 py-1.5 md:flex-none" onClick={onAccept}>Accept</Btn>
        </div>
      </div>
      {open && (
        <div className="lr-rise border-t border-[rgba(52,52,52,0.08)] px-4 py-4">
          <p className="lr-h3 text-[#343434]">{fullName(it)}</p>
          {it.safetyNote && (
            <p className="mt-2 flex items-start gap-2 rounded-md border border-[#E9C3B8] bg-[#F8ECE7] px-3 py-2 text-sm text-[#6E2014]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> <span><span className="font-semibold">{it.contactPref}.</span> {it.safetyNote}</span>
            </p>
          )}
          <p className="lr-b3 mt-3 text-[#5A5650]">Referral notes</p>
          <p className="lr-b1 mt-1 text-[#343434]">{it.notes}</p>
          <p className="lr-b3 mt-4 text-[#5A5650]">Asking for</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {it.needs.map((n) => <span key={n} className="rounded-full bg-[#F5F3EE] px-2.5 py-1 text-xs font-semibold text-[#343434]">{n}</span>)}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1E6] px-2.5 py-1 text-xs font-semibold text-[#003E07]"><p.Icon className="h-4 w-4" /> {p.name}</span>
          </div>
        </div>
      )}
      {routing && (
        <div className="lr-rise border-t border-[rgba(52,52,52,0.08)] px-4 py-4">
          <p className="lr-b3 text-[#5A5650]">Route to a case manager</p>
          <p className="mt-1 text-sm text-[#5A5650]">{INTAKE_WINDOW[it.stakes] != null && <>{it.stakes} referrals need first contact within {INTAKE_WINDOW[it.stakes]}h. </>}{rankingNote(INTAKE_WINDOW[it.stakes] ?? null, it.first)}</p>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {ranked.map((m) => (
              <li key={m.name}>
                <button onClick={() => onRoute(m)} disabled={m.room <= 0} className="flex w-full items-start justify-between gap-3 rounded-md border border-[rgba(52,52,52,0.12)] px-3 py-2 text-left hover:border-[#003E07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003E07] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-[rgba(52,52,52,0.12)]">
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[#343434]">{m.name}</span>
                    <span className="block text-xs text-[#5A5650]">{m.focus}&nbsp;- <span className="whitespace-nowrap">{m.load} of {m.cap}</span></span>
                    <span className={cx("mt-0.5 block text-sm", m.room > 0 && m.inTime ? "text-[#003E07]" : "text-[#7F3B0E]")}>{m.reason}</span>
                  </span>
                  {m.best && <span className="shrink-0 rounded bg-[#003E07] px-1.5 py-px text-xs font-semibold text-[#FFF8E3]">Best fit</span>}
                  {m.mostRoom && <span className="shrink-0 rounded bg-[#E8F1E6] px-1.5 py-px text-xs font-semibold text-[#003E07]">Most room</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [view, setView] = useState("caseload");
  const [selectedCode, setSelectedCode] = useState(null);
  const [ctx, setCtx] = useState({ pillar: null, program: null });
  const [query, setQuery] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [mode, setMode] = useState("normal");
  const [bannerOpen, setBannerOpen] = useState(true);
  const [stableOpen, setStableOpen] = useState(false);
  const [weekOpen, setWeekOpen] = useState(true);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [drawer, setDrawer] = useState(null); // { type, preset }
  const [store, setStore] = useState({});
  const [intakes, setIntakes] = useState(SEED_INTAKES);
  const [accepted, setAccepted] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [rushShown, setRushShown] = useState(22);
  const [tierFilter, setTierFilter] = useState(null);
  const [sortMode, setSortModeRaw] = useState(() => {
    try { const v = window.localStorage.getItem("looptroop.sort"); return SORTS.some((x) => x.id === v) ? v : "urgent"; } catch { return "urgent"; }
  });
  const setSortMode = (v) => {
    setSortModeRaw(v);
    setRushShown(22);
    try { window.localStorage.setItem("looptroop.sort", v); } catch { /* storage unavailable */ }
  };
  const [consentPulse, setConsentPulse] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const readPref = (k, d) => { try { const v = window.localStorage.getItem(k); return v === null ? d : v === "1"; } catch { return d; } };
  const [shortcutsOn, setShortcutsOnRaw] = useState(() => readPref("looptroop.shortcuts", true));
  const [reduceMotion, setReduceMotionRaw] = useState(() => readPref("looptroop.still", false));
  const savePref = (k, v) => { try { window.localStorage.setItem(k, v ? "1" : "0"); } catch { /* storage unavailable */ } };
  const setShortcutsOn = (v) => { setShortcutsOnRaw(v); savePref("looptroop.shortcuts", v); if (!v) setHelpOpen(false); };
  const setReduceMotion = (v) => { setReduceMotionRaw(v); savePref("looptroop.still", v); };

  const scrollRef = useRef(null);
  const savedScroll = useRef(0);
  const seedCache = useRef({});
  const consentRef = useRef(null);
  const searchRef = useRef(null);
  const offline = mode === "offline";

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

  const toast = useCallback((msg, tone = "default") => {
    const id = nextId();
    setToasts((t) => [...t, { id, msg, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);

  const addEntry = useCallback(
    (c, entry) => {
      const e = { id: nextId(), ts: new Date(), author: ME.name, status: offline ? "pending" : "synced", fresh: true, ...entry };
      update(c, (s) => ({ ...s, timeline: [e, ...s.timeline] }));
    },
    [offline, update]
  );

  /* ---------- filtering ---------- */
  const matchesCtx = useCallback(
    // Pillar context filters by the flag's owning pillar; program context matches any client enrolled in that program.
    (c) => !ctx.pillar || (ctx.program ? c.programs.includes(ctx.program) : c.pillar === ctx.pillar),
    [ctx]
  );
  const matchesQuery = (c, q) => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return `${c.first} ${c.last} ${c.code} ${c.issue} ${c.programs.join(" ")}`.toLowerCase().includes(s);
  };

  const filtered = useMemo(() => allClients.filter((c) => matchesCtx(c) && matchesQuery(c, query)), [allClients, matchesCtx, query]);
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
  const urgentAll = useMemo(
    () => filtered.filter(inUrgent).sort(comparator(sortQueue)),
    [filtered, comparator]
  );
  const urgent = tierFilter ? urgentAll.filter((c) => bandOf(c) === tierFilter) : urgentAll;
  const week = useMemo(() => filtered.filter(inWeek).sort(comparator(sortByUrgency)), [filtered, comparator]);
  const rowNote = (c) => (sortMode === "contact" ? fmtAgo(lastContactH(c)) : undefined);
  const sortLabel = SORTS.find((x) => x.id === sortMode).label;
  const stable = useMemo(() => filtered.filter((c) => c.tier === "stable").sort((a, b) => a.sort - b.sort), [filtered]);
  const tierCounts = useMemo(() => {
    const o = { overdue: 0, today: 0, nearing: 0 };
    urgentAll.forEach((c) => { const b = bandOf(c); if (b in o) o[b]++; });
    return o;
  }, [urgentAll]);
  const tierTop = useMemo(() => {
    const o = { overdue: 0, today: 0, nearing: 0 };
    urgentAll.forEach((c) => { const b = bandOf(c); if (b in o && isTopPriority(c)) o[b]++; });
    return o;
  }, [urgentAll]);

  const pillarCounts = useMemo(() => {
    const o = { all: 0 };
    allClients.forEach((c) => {
      if (c.tier === "stable" || !matchesQuery(c, query)) return;
      o.all++;
      o[c.pillar] = (o[c.pillar] || 0) + 1;
    });
    return o;
  }, [allClients, query]);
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
  const openClient = (code) => {
    if (scrollRef.current) savedScroll.current = scrollRef.current.scrollTop;
    setSelectedCode(code);
    setView("caseload");
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: 0 }));
  };
  const backToCaseload = () => {
    const from = selectedCode;
    setSelectedCode(null);
    setDrawer(null);
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: savedScroll.current });
      if (from) document.querySelector(`main [data-case-row="${from}"]`)?.focus({ preventScroll: true });
    });
  };
  const goView = (v) => {
    if (v !== "caseload") setQuery("");
    setView(v);
    setSelectedCode(null);
    setDrawer(null);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: 0 }));
  };

  useEffect(() => {
    if (selectedCode && !byCode[selectedCode]) setSelectedCode(null);
  }, [byCode, selectedCode]);

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSwitcherOpen((o) => !o);
        return;
      }
      const tag = (e.target.tagName || "").toLowerCase();
      const typing = ["input", "textarea", "select"].includes(tag) || e.target.isContentEditable;
      if (e.key === "Escape") {
        if (helpOpen) setHelpOpen(false);
        else if (switcherOpen) setSwitcherOpen(false);
        else if (drawer) setDrawer(null);
        else if (selectedCode && !typing) backToCaseload();
        return;
      }
      if (typing || drawer || switcherOpen || e.metaKey || e.ctrlKey || e.altKey || !shortcutsOn) return;
      const key = e.key.toLowerCase();
      if (e.key === "?") {
        e.preventDefault();
        if (view === "caseload" && !selectedCode) setHelpOpen((o) => !o);
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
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
  }, [switcherOpen, drawer, view, selectedCode, shortcutsOn, helpOpen]);

  /* ---------- actions ---------- */
  const ctxLabel = ctx.program || (ctx.pillar ? PILLAR_BY_ID[ctx.pillar].name : "All pillars");

  const selectContext = (next) => {
    setCtx(next);
    setSwitcherOpen(false);
    setRushShown(22);
    const label = next.program || (next.pillar ? PILLAR_BY_ID[next.pillar].name : "All pillars");
    if (selected) toast(`Context set to ${label}. You’re still on ${fullName(selected)}’s profile.`);
    else if (view !== "caseload") toast(`Context set to ${label}.`);
  };

  const changeMode = (next) => {
    if (next === mode) return;
    if (mode === "offline" && pendingCount > 0) {
      setStore((s) => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, { ...v, timeline: v.timeline.map((e) => ({ ...e, status: "synced" })) }])));
      toast(`Back online. Synced ${pendingCount} queued ${pendingCount === 1 ? "change" : "changes"}.`, "success");
    }
    if (next === "rush") { setWeekOpen(false); setStableOpen(false); setRushShown(22); }
    else { setWeekOpen(true); setTierFilter(null); }
    if (next === "offline") toast("Offline mode. New notes and messages will queue on this device.");
    setDrawer(null);
    setMode(next);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: 0 }));
  };

  const acceptIntake = (it) => {
    setIntakes((list) => list.filter((x) => x.code !== it.code));
    setAccepted((list) => [
      ...list,
      {
        ...it, tier: "week",
        issue: it.stakes === "Survivor safety" ? "Safety plan intake" : it.stakes === "Housing at risk" ? "Housing placement intake" : "Intake assessment",
        due: it.stakes === "Survivor safety" ? "Due in 20h" : "Due in 2d", sort: it.stakes === "Survivor safety" ? 20 : 48,
        programs: [it.program], enrolled: "Nov 2026",
        legal: false, releaseVerified: false, support: [],
        timeline: [{ ago: 1, type: "system", title: "Accepted to caseload", body: `${it.source}. Intake assessment due within 48 hours.`, author: ME.name }],
      },
    ]);
    toast(`${shortName(it)} added to ${it.stakes ? "Needs you now" : "This week"}.`, "success");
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
    const screen = view === "caseload" && selected ? `Case #${selected.code}` : VIEW_TITLES[view] || "Caseload";
    document.title = `LoopTroop - ${screen} - LoopRoots`;
  }, [view, selected]);

  /* ---------- render helpers ---------- */
  const navItems = [
    { id: "caseload", label: "Caseload", short: "Cases", Icon: LayoutGrid },
    { id: "intakes", label: "Intakes", Icon: CornerUpLeft, badge: intakes.length },
    { id: "reports", label: "Reports", Icon: BarChart3 },
    { id: "search", label: "Search", Icon: Search },
    { id: "design", label: "Design system", short: "System", Icon: Palette },
  ];

  const ActivePillarIcon = ctx.pillar ? PILLAR_BY_ID[ctx.pillar].Icon : LayoutGrid;

  return (
    <div className={cx("font-ui flex h-screen w-full overflow-hidden bg-[#FFFDF7] text-[#343434] antialiased", reduceMotion && "lr-still")}>
      <GlobalStyles />

      {/* ---------------- Sidebar ---------------- */}
      <aside className="hidden w-[232px] shrink-0 flex-col border-r border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] md:flex">
        <button
          onClick={() => setSwitcherOpen(true)}
          className="group mx-3 mt-4 flex items-center gap-2.5 rounded-lg px-2 py-2 text-left transition hover:bg-[#F3F1EC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003E07]"
          aria-label="Open Journey program switcher"
        >
          <span className="min-w-0 flex-1 leading-tight">
            <span className="font-display block text-[24px] font-semibold leading-8 tracking-[-0.01em] text-[#003E07]">LoopRoots</span>
            <span className="flex items-center gap-1 lr-b3 text-[#5A5650]">
              LoopTroop <ChevronDown className="h-4 w-4 transition group-hover:translate-y-px" />
            </span>
          </span>
        </button>
        <div className="mx-5 mb-4 mt-0.5 flex items-center gap-1.5 text-xs text-[#5A5650]">
          <Kbd>⌘K</Kbd> or <Kbd>Ctrl K</Kbd> to switch pillars
        </div>

        <nav className="flex-1 space-y-1 px-3" aria-label="Primary">
          {navItems.map((n) => {
            const active = view === n.id;
            return (
              <div key={n.id}>
                <button
                  onClick={() => goView(n.id)}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "relative flex w-full items-center gap-3 overflow-hidden rounded-md px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003E07] focus-visible:ring-offset-2",
                    active ? "bg-[#003E07] text-[#FFF8E3]" : "text-[#343434] hover:bg-[#F0EEE8]"
                  )}
                >
                  {active && <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-r bg-[#ECB748]" aria-hidden="true" />}
                  <n.Icon className={cx("h-5 w-5", active ? "text-[#ECB748]" : "text-[#5A5650]")} />
                  <span className="flex-1 text-left">{n.label}</span>
                  {n.badge > 0 && <span className="rounded-full bg-[#ECB748] px-1.5 text-xs font-bold tabular-nums text-[#343434]">{n.badge}</span>}
                </button>
                {n.id === "caseload" && active && selected && (
                  <p className="ml-[38px] mt-0.5 truncate border-l-2 border-[#003E07]/30 pl-2 text-sm text-[#003E07]">{fullName(selected)}</p>
                )}
              </div>
            );
          })}
        </nav>

        <p className="mx-5 mb-2 text-sm text-[#5A5650]">Demo data. Every client, case and phone number here is fictional.</p>
        <div className="px-3 pb-2">
          <button onClick={() => goView("settings")} aria-current={view === "settings" ? "page" : undefined} className={cx("flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold", view === "settings" ? "bg-[#003E07] text-[#FFF8E3]" : "text-[#343434] hover:bg-[#F3F1EC]")}>
            <Settings className={cx("h-4 w-4", view === "settings" ? "text-[#ECB748]" : "text-[#5A5650]")} /> Settings
          </button>
        </div>
        <div className="flex items-center gap-3 border-t border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#003E07] text-xs font-semibold text-[#ECB748]">JM</span>
          <span className="flex-1 leading-tight">
            <span className="block text-sm font-semibold">{ME.name}</span>
            <span className="block text-xs text-[#5A5650]">{ME.role}</span>
          </span>
          <MoreHorizontal className="h-4 w-4 text-[#5A5650]" />
        </div>
      </aside>

      {/* ---------------- Main ---------------- */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Utility bar */}
        <div className="flex items-center gap-2 border-b border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] px-4 py-3 md:gap-3 md:px-8">
          <span className="font-display mr-1 text-[20px] font-semibold leading-none tracking-[-0.01em] text-[#003E07] md:hidden">LoopRoots</span>
          <button
            onClick={() => setSwitcherOpen(true)}
            className="inline-flex min-w-0 max-w-[360px] items-center gap-2 rounded-full border border-[rgba(52,52,52,0.12)] bg-white py-1 pl-1.5 pr-3 text-xs max-[419px]:pr-1.5 font-semibold text-[#343434] shadow-sm hover:border-[rgba(52,52,52,0.28)]"
          >
            <span className={cx("flex h-6 w-6 items-center justify-center rounded-full", ctx.pillar ? "bg-[#003E07] text-[#FFF8E3]" : "bg-[#F5F3EE] text-[#5A5650]")}>
              <ActivePillarIcon className="h-4 w-4" />
            </span>
            <span className="truncate max-[419px]:sr-only">
              {ctx.pillar ? (
                <>
                  {PILLAR_BY_ID[ctx.pillar].short}
                  {ctx.program && <span className="text-[#5A5650]"> › {ctx.program}</span>}
                </>
              ) : (
                "All pillars"
              )}
            </span>
            <span className="hidden md:inline"><Kbd>⌘K</Kbd></span>
          </button>
          {ctx.pillar && (
            <button onClick={() => setCtx({ pillar: null, program: null })} className="rounded-full p-1 text-[#6B665C] hover:bg-[#ECE9E2] hover:text-[#343434]" aria-label="Clear context">
              <X className="h-4 w-4" />
            </button>
          )}
          <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-3">
            {offline && (
              <span className="hidden items-center gap-1.5 rounded-full bg-[#343434] px-2.5 py-1 text-xs font-semibold text-[#FFF8E3] sm:inline-flex">
                <WifiOff className="h-4 w-4" /> Offline{pendingCount > 0 && `, ${pendingCount} queued`}
              </span>
            )}
            <ModeSwitcher mode={mode} onChange={changeMode} counts={modeCounts} />
            <button onClick={() => goView("settings")} aria-label="Settings" className="rounded-md p-1.5 text-[#5A5650] hover:bg-[#F0EEE8] md:hidden"><Settings className="h-5 w-5" /></button>
            <div className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B665C]" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (view !== "caseload" || selectedCode) { setView("caseload"); setSelectedCode(null); setDrawer(null); }
                }}
                placeholder="Search…"
                aria-label="Search caseload"
                className="w-56 rounded-md border border-[rgba(52,52,52,0.12)] bg-white py-1.5 pl-8 pr-8 text-sm placeholder:text-[#6B665C] focus:border-[#003E07] focus:outline-none focus:ring-2 focus:ring-[#003E07]/15"
              />
              {query ? (
                <button onClick={() => setQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6B665C] hover:text-[#343434]" aria-label="Clear search"><X className="h-4 w-4" /></button>
              ) : (
                <span className="absolute right-2 top-1/2 -translate-y-1/2"><Kbd>/</Kbd></span>
              )}
            </div>
          </div>
        </div>

        {/* Mode banners */}
        {offline && (
          <div className="flex items-center gap-3 border-b border-[rgba(52,52,52,0.22)] bg-[#F5F3EE] px-4 py-2 text-sm text-[#343434] md:px-8">
            <CloudOff className="h-4 w-4" />
            <span className="flex-1">
              You’re offline. Notes and messages save on this device{pendingCount > 0 ? ` (${pendingCount} waiting)` : ""} and sync when you reconnect. Transfers and consent changes are paused.
            </span>
            <button onClick={() => toast("Still offline. We’ll retry automatically.")} className="inline-flex items-center gap-1 font-semibold text-[#343434] hover:underline">
              <RefreshCw className="h-4 w-4" /> Retry sync
            </button>
          </div>
        )}

        <main ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1080px] px-4 pb-28 pt-4 md:px-8 md:pb-16 md:pt-5">
            {/* ================= Caseload ================= */}
            {view === "caseload" && !selected && (
              <div className="lr-fade">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <h1 className="lr-h1 text-[#003E07]">Caseload</h1>
                    <span className="lr-b2 text-[#5A5650]">{allClients.length} people</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {mode === "rush" && (
                      <Btn variant="secondary" className="py-1.5" onClick={() => toast("Coverage request sent to your supervisor.", "success")}>
                        <UserPlus className="h-4 w-4" /> Request coverage
                      </Btn>
                    )}
                    {allClients.length > 0 && <SortMenu value={sortMode} onChange={setSortMode} />}
                    {shortcutsOn && <ShortcutHelp open={helpOpen} onToggle={() => setHelpOpen((o) => !o)} onClose={() => setHelpOpen(false)} />}
                  </div>
                </div>

                {/* Dark anchor summary. Tiles split the whole caseload into parts that add up, and ignore search. */}
                {allClients.length > 0 && (() => {
                  const hr = new Date().getHours();
                  const greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
                  const now = allClients.filter(inUrgent);
                  const top = now.filter(isTopPriority);
                  const rest = now.filter((c) => !isTopPriority(c));
                  const od = rest.filter((c) => bandOf(c) === "overdue").length;
                  const td = rest.filter((c) => bandOf(c) === "today").length;
                  const soon = rest.length - od - td;
                  const weekAll = allClients.filter(inWeek).length;
                  const stats = [
                    { label: "Top priority", value: top.length, hint: "Safety, housing or legal stakes inside 3 days" },
                    { label: "Other overdue", value: od, hint: "Overdue, not counting top priority" },
                    { label: "Other due today", value: td, hint: "Due today, not counting top priority" },
                    ...(soon ? [{ label: "Other due soon", value: soon, hint: "Due in 1 to 3 days, not counting top priority" }] : []),
                  ];
                  return (
                    <section className="mt-3 rounded-lg bg-[#003E07] px-5 py-3 text-[#FFF8E3]" aria-label="Caseload summary">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <p className="lr-h3 mr-auto">
                          {greet}, {ME.name}
                          <span className="lr-b2 ml-2 whitespace-nowrap font-medium text-[#FFF8E3]/75">{new Date().toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</span>
                        </p>
                        {bannerOpen && intakes.length > 0 && mode !== "rush" && (
                          <span className="flex items-center gap-1 text-sm">
                            <button onClick={() => goView("intakes")} className="flex items-center gap-2 rounded font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ECB748]">
                              <span className="h-2 w-2 rounded-full bg-[#ECB748]" aria-hidden="true" />
                              {intakes.length} new {intakes.length === 1 ? "referral" : "referrals"} waiting on you
                              <ArrowRight className="h-4 w-4" />
                            </button>
                            <button onClick={() => setBannerOpen(false)} aria-label="Dismiss" className="rounded p-1 text-[#FFF8E3]/70 hover:text-[#FFF8E3]"><X className="h-4 w-4" /></button>
                          </span>
                        )}
                      </div>
                      {/* Phone: the total and this week up top, the parts as one sentence underneath */}
                      <div className="mt-2 sm:hidden">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="flex items-baseline gap-2"><span className="text-[22px] font-bold leading-7 text-[#ECB748] tabular-nums">{now.length}</span><span className="lr-b3 text-[#FFF8E3]">Need you now</span></p>
                          <p className="flex items-baseline gap-2"><span className="text-[22px] font-bold leading-7 text-[#FFF8E3] tabular-nums">{weekAll}</span><span className="lr-b3 text-[#FFF8E3]/80">This week</span></p>
                        </div>
                        <p className="mt-1 text-sm text-[#FFF8E3]/85">= {stats.map((st) => `${st.value} ${st.label.toLowerCase()}`).join(" + ")}</p>
                      </div>
                      <dl className="mt-2 hidden flex-wrap items-end gap-x-5 gap-y-2 sm:flex">
                        {stats.map((st, i) => (
                          <div key={st.label} title={st.hint} className="flex items-baseline gap-2">
                            {i > 0 && <span className="text-[18px] font-semibold text-[#FFF8E3]/50" aria-hidden="true">+</span>}
                            <dd className="text-[22px] font-bold leading-7 text-[#ECB748] tabular-nums">{st.value}</dd>
                            <dt className="lr-b3 text-[#FFF8E3]">{st.label}</dt>
                          </div>
                        ))}
                        <div className="flex items-baseline gap-2 border-l border-[#FFF8E3]/25 pl-5">
                          <span className="mr-1 text-[18px] font-semibold text-[#FFF8E3]/50" aria-hidden="true">=</span>
                          <dd className="text-[22px] font-bold leading-7 text-[#ECB748] tabular-nums">{now.length}</dd>
                          <dt className="lr-b3 text-[#FFF8E3]">Need you now</dt>
                        </div>
                        <div className="ml-auto flex items-baseline gap-2">
                          <dd className="text-[22px] font-bold leading-7 text-[#FFF8E3] tabular-nums">{weekAll}</dd>
                          <dt className="lr-b3 text-[#FFF8E3]/80">This week</dt>
                        </div>
                      </dl>
                    </section>
                  );
                })()}

                {mode === "rush" && (
                  <div className="mt-3 flex items-start gap-3 rounded-md border border-[#EED796] bg-[#FBF1D3] px-4 py-3">
                    <Zap className="mt-0.5 h-4 w-4 text-[#6F5208]" />
                    <div className="flex-1 text-sm text-[#5E4507]">
                      <p className="font-semibold">Rush: {allClients.filter(inUrgent).length} people need you now</p>
                      <p className="max-w-3xl text-sm text-[#6F5208]">Safety, housing and legal stakes come first. Inside each group: deadlines you can still meet today, then overdue, then the next 3 days. Survivors lead inside each window. This week and Stable are collapsed.</p>
                    </div>
                  </div>
                )}

                {/* One filter: pillar chips and ⌘K set the same context. Counts follow the search. */}
                {mode !== "empty" && allClients.length > 0 && (
                  <div className="no-scrollbar -mx-4 mt-3 flex items-center gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                    <button
                      onClick={() => selectContext({ pillar: null, program: null })}
                      className={cx("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition", !ctx.pillar ? "border-[#003E07] bg-[#003E07] text-[#FFF8E3]" : "border-[rgba(52,52,52,0.12)] bg-white text-[#343434] hover:border-[rgba(52,52,52,0.28)]")}
                    >
                      All <span className={cx("text-xs tabular-nums", !ctx.pillar ? "text-[#FFF8E3]/75" : "text-[#5A5650]")}>{pillarCounts.all}</span>
                    </button>
                    {PILLARS.map((p) => {
                      const on = ctx.pillar === p.id;
                      return (
                        <button
                          key={p.id}
                          onClick={() => selectContext({ pillar: on && !ctx.program ? null : p.id, program: null })}
                          className={cx("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition", on ? "border-[#003E07] bg-[#003E07] text-[#FFF8E3]" : "border-[rgba(52,52,52,0.12)] bg-white text-[#343434] hover:border-[rgba(52,52,52,0.28)]")}
                        >
                          <p.Icon className="h-4 w-4" />
                          {p.short}
                          <span className={cx("text-xs tabular-nums", on ? "text-[#FFF8E3]/75" : "text-[#5A5650]")}>{pillarCounts[p.id] || 0}</span>
                        </button>
                      );
                    })}
                    {ctx.program && (
                      <button onClick={() => selectContext({ pillar: ctx.pillar, program: null })} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#003E07] bg-[#E8F1E6] px-3 py-1 text-xs font-semibold text-[#003E07]">
                        {ctx.program} <X className="h-4 w-4" aria-label="Clear program" />
                      </button>
                    )}
                  </div>
                )}
                {(query || ctx.pillar) && allClients.length > 0 && filtered.length > 0 && (
                  <p className="mt-2 text-sm text-[#5A5650]">
                    Showing {filtered.length} of {allClients.length} people{query ? ` matching “${query}”` : ""}{ctx.pillar ? ` in ${ctxLabel}` : ""}.{" "}
                    <button onClick={() => { setQuery(""); setCtx({ pillar: null, program: null }); }} className="font-semibold text-[#003E07] underline underline-offset-2">Clear filters</button>
                  </p>
                )}

                {/* Empty states */}
                {allClients.length === 0 ? (
                  <div className="mt-16 flex flex-col items-center text-center lr-rise">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F3EE] ring-1 ring-[rgba(52,52,52,0.12)]"><Inbox className="h-7 w-7 text-[#003E07]" /></span>
                    <h2 className="lr-h1 mt-5 text-[#003E07]">Your caseload is clear</h2>
                    <p className="mt-2 max-w-sm text-sm text-[#5A5650]">No clients are assigned to you yet. New intakes land here once you accept them.</p>
                    <div className="mt-6 flex gap-2">
                      {intakes.length > 0 && <Btn onClick={() => goView("intakes")}><CornerUpLeft className="h-4 w-4" /> Review intakes ({intakes.length})</Btn>}
                      <Btn variant="secondary" onClick={() => changeMode("normal")}>Load sample caseload</Btn>
                    </div>
                  </div>
                ) : filtered.length === 0 ? (
                  <div className="mt-12 rounded-lg border border-dashed border-[rgba(52,52,52,0.22)] bg-white px-6 py-10 text-center">
                    <Search className="mx-auto h-6 w-6 text-[#6B665C]" />
                    <p className="mt-3 text-sm font-semibold text-[#343434]">No one matches {query ? `“${query}”` : ""}{query && ctx.pillar ? " in " : ""}{ctx.pillar ? ctxLabel : ""}</p>
                    <div className="mt-4 flex justify-center gap-2">
                      {query && <Btn variant="secondary" className="py-1.5" onClick={() => setQuery("")}>Clear search</Btn>}
                      {ctx.pillar && <Btn variant="secondary" className="py-1.5" onClick={() => setCtx({ pillar: null, program: null })}>Show all pillars</Btn>}
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Urgent */}
                    <SectionHeader
                      title="Needs you now"
                      first
                      count={urgentAll.length}
                      right={
                        mode === "rush" && (
                          <div className="no-scrollbar -mx-4 flex max-w-[calc(100%+2rem)] gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:max-w-none sm:px-0">
                            {BAND_FILTERS.filter((t) => tierCounts[t] > 0).map((t) => (
                              <button
                                key={t}
                                title={`All ${tierCounts[t]} ${t === "today" ? "due today" : BAND[t].label.toLowerCase()}, including ${tierTop[t]} top priority`}
                                onClick={() => { setTierFilter(tierFilter === t ? null : t); setRushShown(22); }}
                                className={cx("shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-semibold", BAND[t].chip, tierFilter === t && "ring-2 ring-offset-1 ring-[#343434]/30")}
                              >
                                {t === "today" ? "Today" : BAND[t].label} {tierCounts[t]}{tierTop[t] > 0 && <span className="font-medium opacity-80">, {tierTop[t]} top</span>}
                              </button>
                            ))}
                          </div>
                        )
                      }
                    />
                    {urgent.length === 0 ? (
                      <div className="flex items-center gap-2 rounded-md border border-[rgba(52,52,52,0.12)] bg-white px-4 py-3 text-sm text-[#5A5650]">
                        <CheckCircle2 className="h-4 w-4 text-[#003E07]" /> Nothing urgent here right now.
                      </div>
                    ) : (
                      <>
                        {mode === "rush" ? (
                          <>
                            {sortMode !== "urgent" && urgent.some(isTopPriority) && (
                              <div className="mb-3 flex items-center gap-2 rounded-md border border-[#343434]/15 bg-white px-3 py-2 text-sm text-[#343434]">
                                <ShieldAlert className="h-4 w-4 shrink-0" />
                                <span className="flex-1">
                                  Sorted by {sortLabel.toLowerCase()}. {urgent.filter(isTopPriority).length} top-priority people are mixed in, not pinned.
                                </span>
                                <button onClick={() => setSortMode("urgent")} className="font-semibold text-[#003E07] hover:underline">Back to most urgent</button>
                              </div>
                            )}
                            <div className="mb-2 flex items-center justify-between">
                              <p className="text-sm font-semibold text-[#343434]">
                                {sortMode === "urgent" ? "Start here" : sortLabel}:{" "}
                                <span className="font-semibold text-[#5A5650]">{sortMode === "urgent" ? "your next" : "first"} {Math.min(10, urgent.length)}</span>
                              </p>
                              <p className="text-sm text-[#5A5650]">Refills as you close out people</p>
                            </div>
                            <ul className="space-y-2">
                              {urgent.slice(0, 10).map((c, i) => (
                                <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={ctx} rank={i + 1} note={rowNote(c)} />
                              ))}
                            </ul>
                            {urgent.length > 10 && (
                              <>
                                <div className="my-4 flex items-center gap-3">
                                  <span className="flex-1 border-t border-dashed border-[rgba(52,52,52,0.22)]" />
                                  <span className="text-xs font-semibold text-[#5A5650]">{urgent.length - 10} more in queue</span>
                                  <span className="flex-1 border-t border-dashed border-[rgba(52,52,52,0.22)]" />
                                </div>
                                <ul className="space-y-2 opacity-90">
                                  {urgent.slice(10, rushShown).map((c, i) => (
                                    <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={ctx} rank={i + 11} note={rowNote(c)} />
                                  ))}
                                </ul>
                              </>
                            )}
                          </>
                        ) : sortMode !== "urgent" ? (
                          <>
                            {urgent.some(isTopPriority) && (
                              <div className="mb-2 flex items-center gap-2 rounded-md border border-[#343434]/15 bg-white px-3 py-2 text-sm text-[#343434]">
                                <ShieldAlert className="h-4 w-4 shrink-0" />
                                <span className="flex-1">
                                  Sorted by {sortLabel.toLowerCase()}. {urgent.filter(isTopPriority).length} top-priority {urgent.filter(isTopPriority).length === 1 ? "person is" : "people are"} mixed in below.
                                </span>
                                <button onClick={() => setSortMode("urgent")} className="font-semibold text-[#003E07] hover:underline">Back to most urgent</button>
                              </div>
                            )}
                            <ul className="space-y-2">
                              {urgent.map((c) => (
                                <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={ctx} note={rowNote(c)} />
                              ))}
                            </ul>
                          </>
                        ) : (
                          <>
                            {urgent.some(isTopPriority) && (
                              <p className="mb-2 flex max-w-3xl items-start gap-1.5 text-sm text-[#5A5650]">
                                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#343434]" aria-hidden="true" />
                                <span className="min-w-0 [text-wrap:pretty]"><span className="font-semibold text-[#343434]">Top priority:</span> safety, housing or legal stakes inside 3 days. Deadlines you can still meet today come first, then overdue. Survivors lead inside each window.</span>
                              </p>
                            )}
                            <ul className="space-y-2">
                              {urgent.filter(isTopPriority).map((c) => (
                                <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={ctx} />
                              ))}
                            </ul>
                            {urgent.some(isTopPriority) && urgent.some((c) => !isTopPriority(c)) && (
                              <p className="mb-2 mt-5 text-sm font-semibold text-[#5A5650]">Also needs you</p>
                            )}
                            <ul className="space-y-2">
                              {urgent.filter((c) => !isTopPriority(c)).map((c) => (
                                <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={ctx} />
                              ))}
                            </ul>
                          </>
                        )}
                        {mode === "rush" && urgent.length > rushShown && (
                          <button
                            onClick={() => setRushShown((n) => n + 12)}
                            className="mt-2 w-full rounded-md border border-dashed border-[rgba(52,52,52,0.22)] bg-white py-2 text-sm font-semibold text-[#343434] hover:border-[rgba(52,52,52,0.4)]"
                          >
                            Show 12 more ({urgent.length - rushShown} remaining)
                          </button>
                        )}
                      </>
                    )}

                    {/* This week */}
                    <SectionHeader title="This week" count={week.length} open={weekOpen} onToggle={mode === "rush" ? () => setWeekOpen((o) => !o) : undefined} />
                    {(weekOpen || mode !== "rush") &&
                      (week.length === 0 ? (
                        <p className="rounded-md border border-[rgba(52,52,52,0.12)] bg-white px-4 py-3 text-sm text-[#5A5650]">Nothing due this week.</p>
                      ) : (
                        <ul className="space-y-2">{week.map((c) => <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={ctx} note={rowNote(c)} />)}</ul>
                      ))}

                    {/* Stable */}
                    {stable.length > 0 && (
                      <>
                        <SectionHeader title="Stable" count={stable.length} open={stableOpen} onToggle={() => setStableOpen((o) => !o)} />
                        <ul className="space-y-2">
                          {(stableOpen ? stable : mode === "rush" ? [] : stable.slice(0, 1)).map((c) => (
                            <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={ctx} />
                          ))}
                        </ul>

                      </>
                    )}
                  </>
                )}
              </div>
            )}

            {/* ================= Client profile ================= */}
            {view === "caseload" && selected && (() => {
              const c = selected;
              const st = getState(c);
              const t = BAND[bandOf(c)];
              const stakes = stakesOf(c);
              return (
                <div className="lr-fade">
                  <div className="flex items-center justify-between">
                    <button onClick={backToCaseload} aria-keyshortcuts="Escape" className="inline-flex items-center gap-2 lr-b3 text-[#343434] hover:text-[#003E07]">
                      <ArrowLeft className="h-4 w-4" /> Back to caseload
                    </button>
                    <span className={cx("hidden items-center gap-3 text-xs text-[#5A5650]", shortcutsOn && "md:flex")} aria-hidden="true">
                      <span className="flex items-center gap-1"><Kbd>C</Kbd> contact</span>
                      <span className="flex items-center gap-1"><Kbd>esc</Kbd> back</span>
                    </span>
                  </div>

                  <div className="mt-4 border-y border-[rgba(52,52,52,0.12)] py-6">
                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
                      <Avatar c={c} size="xl" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col items-start justify-between gap-3 lg:flex-row lg:gap-4">
                          <div>
                            <h1 className="lr-h1 text-[#003E07]">{fullName(c)}</h1>
                            <p className="mt-1 flex items-center gap-3 text-sm text-[#343434]">
                              <span className="tabular-nums">#{c.code}</span>
                              <span className="h-4 w-px bg-[#C9C2B0]" />
                              <span>Enrolled {c.enrolled}</span>
                              {c.contactPref && (
                                <>
                                  <span className="h-4 w-px bg-[#C9C2B0]" />
                                  <span className="inline-flex items-center gap-1"><MessageSquare className="h-4 w-4 text-[#5A5650]" /> {c.contactPref}</span>
                                </>
                              )}
                            </p>
                          </div>
                          {c.tier !== "stable" && (
                            <span className="flex min-w-0 flex-col items-start gap-1.5 lg:shrink-0 lg:items-end">
                              <span className="inline-flex flex-wrap items-center gap-2 text-sm text-[#343434]">
                                {(() => { const BI = t.Icon; return <span className={cx("flex h-6 w-6 items-center justify-center rounded", t.box)}><BI className="h-4 w-4" aria-hidden="true" /></span>; })()}
                                {c.issue}
                                <DueChip c={c} />
                              </span>
                              <StakesTag c={c} />
                            </span>
                          )}
                        </div>
                        {c.safetyNote && (
                          <p className="mt-3 flex items-start gap-2 rounded-md border border-[#E9C3B8] bg-[#F8ECE7] px-3 py-2 text-sm text-[#6E2014]">
                            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> <span><span className="font-semibold">Safety note.</span> {c.safetyNote}</span>
                          </p>
                        )}
                        <div className="mt-4 flex flex-wrap gap-2.5">
                          <Btn variant="secondary" title="Contact (C)" aria-keyshortcuts="C" onClick={() => setDrawer({ type: "contact" })}><MessageSquare className="h-4 w-4" /> Contact</Btn>
                          <Btn variant="secondary" onClick={() => setDrawer({ type: "transfer" })} disabled={!!st.transferTo}>
                            <ArrowLeftRight className="h-4 w-4" /> {st.transferTo ? "Transfer requested" : "Transfer"}
                          </Btn>
                        </div>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="mt-6 flex flex-wrap items-center gap-2 sm:pl-[120px]">
                      {c.legal ? (
                        <span title={`A LoopLegal attorney is assigned for ${(c.legalReason || "a legal matter").toLowerCase()}. The Foundation pays, ${c.first} doesn’t.`} className="inline-flex items-center gap-1.5 rounded-[14px] border border-[#003E07]/20 bg-[#E8F1E6] px-3 py-1 text-xs font-semibold text-[#003E07]">
                          <Scale className="h-4 w-4" /> LoopLegal counsel&nbsp;- {c.legalReason || "Legal matter"}&nbsp;- Covered by the Foundation
                        </span>
                      ) : st.legalReferral ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(52,52,52,0.22)] bg-white px-3 py-1 text-xs font-semibold text-[#5A5650]">
                          <Clock className="h-4 w-4" /> LoopLegal referral pending
                        </span>
                      ) : (
                        <button
                          onClick={() => { update(c, (s) => ({ ...s, legalReferral: true })); addEntry(c, { type: "legal", title: "Referred to LoopLegal", body: "Referral sent for a counsel intake. Covered by Foundation if accepted." }); toast("Referral sent to LoopLegal.", "success"); }}
                          className="inline-flex items-center gap-1.5 rounded-[14px] border border-dashed border-[rgba(52,52,52,0.22)] bg-white px-3 py-1 text-xs font-semibold text-[#5A5650] hover:border-[#003E07]/40 hover:text-[#003E07]"
                        >
                          <Scale className="h-4 w-4" /> No counsel assigned&nbsp;- Refer to LoopLegal
                        </button>
                      )}
                      <span className="mx-1 hidden h-4 w-px bg-[#C9C2B0] sm:block" aria-hidden="true" />
                      {c.programs.map((pr) => {
                        const p = programPillar(pr);
                        const inCtx = ctx.pillar && (ctx.program ? ctx.program === pr : p?.id === ctx.pillar);
                        return (
                          <span
                            key={pr}
                            title={p?.name}
                            className={cx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold", inCtx ? "border-[#003E07] bg-[#003E07] text-[#FFF8E3]" : "border-[rgba(52,52,52,0.12)] bg-white text-[#343434]")}
                          >
                            {p && <p.Icon className="h-4 w-4" />} {pr}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {isTopPriority(c) && !st.transferTo && (
                    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-md border border-[#E9C3B8] bg-[#F8ECE7] px-4 py-3 lg:flex-nowrap">
                      <ShieldAlert className="h-5 w-5 shrink-0 text-[#8E2A1A]" />
                      <div className="min-w-[15rem] flex-1">
                        <p className="text-sm font-semibold text-[#6E2014]">Top priority: {STAKES_CONSEQUENCE[stakes](c.first)}</p>
                        <p className="text-sm text-[#6E2014]">This can’t fall through. Act inside the window, or hand it to a case manager with the time and skills to move it now.</p>
                      </div>
                      <Btn variant="secondary" className="w-full shrink-0 py-1.5 sm:w-auto" onClick={() => setDrawer({ type: "transfer", preset: "handoff" })} disabled={offline}>
                        <UserPlus className="h-4 w-4" /> Find someone who can take this now
                      </Btn>
                    </div>
                  )}

                  {st.transferTo && (
                    <div className="mt-4 flex items-center gap-2 rounded-md border border-[rgba(52,52,52,0.22)] bg-[#FFFDF7] px-4 py-2.5 text-sm text-[#343434]">
                      <ArrowLeftRight className="h-4 w-4" /> Transfer to {st.transferTo} is waiting for their acceptance. {c.first} stays with you until then.
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <section className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-6 lg:col-span-2">
                      <div className="mb-5 flex items-center justify-between">
                        <h2 className="lr-h3 text-[#343434]">Activity timeline</h2>
                        <button onClick={() => setDrawer({ type: "contact" })} className="text-sm font-semibold text-[#003E07] hover:underline">+ Message or log a call</button>
                      </div>
                      <Timeline entries={st.timeline} />
                    </section>

                    <div className="space-y-6">
                      {c.nextStep && (
                        <section className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-5">
                          <p className="lr-b3 text-[#5A5650]">Next step</p>
                          <p className="mt-1.5 text-sm text-[#343434]">{c.nextStep}</p>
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
                            ? { type: "consent", title: "Legal release verified", body: "Form LR-7 reviewed. Support circle updates are now allowed within the listed scopes." }
                            : { type: "consent", title: "Release marked unverified", body: "Support circle updates are blocked until the release is verified again." });
                          toast(v ? "Release verified. Support circle unlocked." : "Support circle updates blocked.", v ? "success" : "default");
                        }}
                      />
                      <section className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-5 text-sm">
                        <p className="lr-b3 text-[#5A5650]">Case details</p>
                        <dl className="mt-3 space-y-2">
                          <div className="flex justify-between"><dt className="text-[#5A5650]">Primary pillar</dt><dd className="font-semibold">{PILLAR_BY_ID[c.pillar].name}</dd></div>
                          <div className="flex justify-between"><dt className="text-[#5A5650]">Case manager</dt><dd className="font-semibold">{ME.name}</dd></div>
                          <div className="flex justify-between"><dt className="text-[#5A5650]">Status</dt><dd className="font-semibold">{st.transferTo ? "Transfer pending" : "Active"}</dd></div>
                          <div className="flex justify-between gap-3"><dt className="text-[#5A5650]">Priority</dt><dd className="text-right font-semibold">{isTopPriority(c) ? `Top priority: ${stakes}${survivorMarked(c) ? ", Survivor" : ""}` : c.tier === "stable" ? "Stable" : t.label}</dd></div>
                          <div className="flex justify-between"><dt className="text-[#5A5650]">Contact</dt><dd className="font-semibold">{c.contactPref || "Any"}</dd></div>
                        </dl>
                      </section>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ================= Intakes ================= */}
            {view === "intakes" && (
              <div className="lr-fade">
                <h1 className="lr-h1 text-[#003E07]">Intakes</h1>
                <p className="lr-b2 mt-1 text-[#5A5650]">New referrals waiting on a case manager. Safety and housing risks first, then newest.</p>
                {intakes.length === 0 ? (
                  <div className="mt-10 flex flex-col items-center text-center">
                    <CheckCircle2 className="h-8 w-8 text-[#003E07]" />
                    <p className="mt-3 text-sm font-semibold">All caught up</p>
                    <p className="text-sm text-[#5A5650]">Accepted referrals are on your caseload.</p>
                    <Btn variant="secondary" className="mt-4" onClick={() => goView("caseload")}>Go to caseload</Btn>
                  </div>
                ) : (
                  <ul className="mt-5 space-y-2.5">
                    {[...intakes].map((it, i) => ({ it, i })).sort((a, b) => intakeRisk(a.it) - intakeRisk(b.it) || a.i - b.i).map(({ it }) => (
                      <IntakeCard
                        key={it.code}
                        it={it}
                        onAccept={() => acceptIntake(it)}
                        onRoute={(cm) => {
                          setIntakes((list) => list.filter((x) => x.code !== it.code));
                          toast(`${shortName(it)} routed to ${cm.name}.`, "success");
                        }}
                      />
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* ================= Reports ================= */}
            {view === "reports" && (
              <div className="lr-fade">
                <p className="lr-b3 text-[#5A5650]">Workload</p>
                <h1 className="lr-h1 text-[#003E07]">Reports</h1>
                <p className="lr-b2 mt-1 text-[#5A5650]">Workload view for {ME.name}{ctx.pillar ? `\u00a0- ${ctxLabel}` : ""}</p>
                {(() => {
                  const scope = allClients.filter(matchesCtx);
                  const urgentN = scope.filter(inUrgent).length;
                  const weekN = scope.filter(inWeek).length;
                  const withCircle = scope.filter((c) => c.support.length > 0);
                  const verifiedN = withCircle.filter((c) => getState(c).releaseVerified).length;
                  const tiles = [
                    { label: "Active clients", value: scope.length },
                    { label: "Need you now", value: urgentN },
                    { label: "Due this week", value: weekN },
                    { label: "Releases verified", value: withCircle.length ? `${verifiedN}/${withCircle.length}` : "0" },
                  ];
                  const max = Math.max(1, ...PILLARS.map((p) => flagCounts[p.id] || 0));
                  return (
                    <>
                      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {tiles.map((tl) => (
                          <div key={tl.label} className="rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-4">
                            <p className="text-xs text-[#5A5650]">{tl.label}</p>
                            <p className="mt-1 text-2xl font-semibold tabular-nums text-[#343434]">{tl.value}</p>
                          </div>
                        ))}
                      </div>
                      <section className="mt-6 rounded-lg border border-[rgba(52,52,52,0.12)] bg-white p-6">
                        <h2 className="lr-h3 text-[#343434]">Open items by pillar</h2>
                        <p className="text-sm text-[#5A5650]">Urgent and this-week items across the 6 Journey pillars</p>
                        <ul className="mt-5 space-y-3">
                          {PILLARS.map((p) => {
                            const n = flagCounts[p.id] || 0;
                            return (
                              <li key={p.id} className="grid grid-cols-[96px_1fr_32px] items-center gap-3 text-sm sm:grid-cols-[180px_1fr_32px]">
                                <span className="flex items-center gap-2 text-[#343434]"><p.Icon className="h-4 w-4 text-[#5A5650]" /> {p.short}</span>
                                <span className="h-2.5 overflow-hidden rounded-full bg-[#F5F3EE]">
                                  <span className="block h-full rounded-full bg-[#003E07]" style={{ width: `${(n / max) * 100}%` }} />
                                </span>
                                <span className="text-right tabular-nums text-[#5A5650]">{n}</span>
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
                <p className="lr-b3 text-[#5A5650]">All pillars</p>
                <h1 className="lr-h1 text-[#003E07]">Search</h1>
                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B665C]" />
                  <input
                    autoFocus
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Name, case ID, issue or program…"
                    className="w-full rounded-lg border border-[rgba(52,52,52,0.12)] bg-white py-3 pl-11 pr-4 text-base focus:border-[#003E07] focus:outline-none focus:ring-2 focus:ring-[#003E07]/15"
                  />
                </div>
                <p className="mt-2 text-sm text-[#5A5650]">Searches every pillar, ignoring the current context.</p>
                {searchQ.trim() && (() => {
                  const res = allClients.filter((c) => matchesQuery(c, searchQ)).sort(sortByUrgency);
                  return res.length ? (
                    <ul className="mt-4 space-y-2">{res.slice(0, 40).map((c) => <CaseRow key={c.code} c={c} state={store[c.code]} onOpen={openClient} ctx={{ pillar: null, program: null }} />)}</ul>
                  ) : (
                    <p className="mt-8 text-center text-sm text-[#5A5650]">No clients match “{searchQ}”.</p>
                  );
                })()}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* ---------------- Bottom nav (phones) ---------------- */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[rgba(52,52,52,0.12)] bg-[#FFFDF7] pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Primary mobile">
        <ul className="grid grid-cols-5">
          {navItems.map((n) => {
            const active = view === n.id;
            return (
              <li key={n.id}>
                <button
                  onClick={() => goView(n.id)}
                  aria-current={active ? "page" : undefined}
                  className={cx("relative flex w-full flex-col items-center gap-1 px-1 pb-2 pt-2.5 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#003E07]", active ? "text-[#003E07]" : "text-[#5A5650]")}
                >
                  {active && <span className="absolute inset-x-5 top-0 h-[3px] rounded-b bg-[#ECB748]" aria-hidden="true" />}
                  <span className="relative">
                    <n.Icon className="h-5 w-5" />
                    {n.badge > 0 && <span className="absolute -right-2.5 -top-1.5 rounded-full bg-[#ECB748] px-1 text-xs font-bold leading-4 tabular-nums text-[#343434]">{n.badge}</span>}
                  </span>
                  <span className="max-w-full truncate">{n.short || n.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ---------------- Overlays ---------------- */}
      <OneNavSwitcher open={switcherOpen} onClose={() => setSwitcherOpen(false)} ctx={ctx} onSelect={selectContext} flagCounts={flagCounts} />

      {selected && drawer?.type === "contact" && (
        <ContactDrawer
          key={drawer.preset || "contact"}
          client={selected}
          state={getState(selected)}
          offline={offline}
          preset={drawer.preset}
          onClose={() => setDrawer(null)}
          onJumpToConsent={jumpToConsent}
          onSend={({ log, logType, outcome, to, channel, body, note, followUp }) => {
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
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto flex items-start gap-2.5 rounded-lg bg-[#003E07] px-4 py-3 text-sm text-[#FFF8E3] shadow-xl lr-rise">
            {t.tone === "success" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ECB748]" /> : <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ECB748]" />}
            <span className="flex-1">{t.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}