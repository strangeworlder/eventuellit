import{j as e}from"./jsx-runtime-u17CrQMm.js";import{useMDXComponents as t}from"./index-pdsFXGr4.js";import{M as a}from"./blocks-7UQvGmHH.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";function s(i){const n={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",ul:"ul",...t(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Suunnittelujarjestelma/Perustat/Animaatiot",summary:"Motion tokens, framer-motion conventions, and animation guidelines — when to animate, how fast, and which easing to use."}),`
`,e.jsx(n.h1,{id:"animaatiot--liike-motion--animation",children:"Animaatiot & Liike (Motion & Animation)"}),`
`,e.jsx(n.p,{children:"Motion in this design system is intentional, purposeful, and token-driven. Animations reinforce spatial relationships, confirm interactions, and add ambient life — they never distract."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"motion-tokens",children:"Motion Tokens"}),`
`,e.jsxs(n.p,{children:["All duration and easing values are CSS custom properties defined in ",e.jsx(n.code,{children:"styles.css"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* Duration */
--motion-duration-instant:  75ms   /* micro-feedback: active/pressed state */
--motion-duration-fast:    150ms   /* tooltips, small state changes */
--motion-duration-base:    250ms   /* standard transitions */
--motion-duration-slow:    400ms   /* layout shifts, expanding panels */
--motion-duration-enter:   500ms   /* page/panel enter animations */

/* Easing */
--motion-easing-default: cubic-bezier(0.4, 0, 0.2, 1)   /* standard — ease-in-out feel */
--motion-easing-in:      cubic-bezier(0.4, 0, 1, 1)      /* exit animations */
--motion-easing-out:     cubic-bezier(0, 0, 0.2, 1)      /* enter animations */
--motion-easing-spring:  cubic-bezier(0.34, 1.56, 0.64, 1) /* springy, playful */
`})}),`
`,e.jsx(n.h3,{id:"usage-in-components",children:"Usage in components"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// CSS transition using tokens
className="transition-all duration-[var(--motion-duration-base)] ease-[var(--motion-easing-default)]"

// Tailwind shorthand where available
className="transition-all duration-250"
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"animation-layers",children:"Animation Layers"}),`
`,e.jsx(n.h3,{id:"1-micro-interactions-tailwind-css-transitions",children:"1. Micro-interactions (Tailwind CSS transitions)"}),`
`,e.jsx(n.p,{children:"Small, immediate feedback on state changes. Applied via utility classes."}),`
`,e.jsxs(n.p,{children:[`| Component | Effect |
|---|---|
| Button | `,e.jsx(n.code,{children:"hover:-translate-y-0.5"}),", ",e.jsx(n.code,{children:"active:scale-[0.98]"}),` |
| Card (interactive) | hover border shift, subtle lift |
| DiceIcon | `,e.jsx(n.code,{children:"hover:scale-[1.08] hover:rotate-[-4deg]"}),", ambient ",e.jsx(n.code,{children:"dice-glow"}),` pulse (4s active / 6s inactive), edge-lighting SVG gradients |
| AspectTag | hover scale + translate, harm pulse |
| TopNav / Tabs slime indicator | SVG metaball gooey field (`,e.jsx(n.code,{children:"SlimeIndicator"})," + ",e.jsx(n.code,{children:"usePillIndicator"}),"): minimalist weighted cursor gravity & slosh on ",e.jsx(n.code,{children:"mousemove"}),"; tab switch oozes into a randomized organic puddle, curves onto a slow settle, and maintains subtle micro-motion |"]}),`
`,e.jsxs(n.h3,{id:"2-enterexit-animations-tailwind-animate-in",children:["2. Enter/exit animations (Tailwind ",e.jsx(n.code,{children:"animate-in"}),")"]}),`
`,e.jsx(n.p,{children:"Used for content that appears or disappears:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Page content entrance
className="animate-in fade-in duration-[var(--motion-duration-enter)]"

// Modal/dialog content
className="animate-in zoom-in-95 fade-in duration-[var(--motion-duration-fast)]"

// Tab panel content
className="animate-in fade-in duration-[var(--motion-duration-base)]"
`})}),`
`,e.jsx(n.h3,{id:"3-ambient-animations-css-keyframes",children:"3. Ambient animations (CSS keyframes)"}),`
`,e.jsxs(n.p,{children:["Continuous, low-intensity effects that suggest life without demanding attention. Defined in ",e.jsx(n.code,{children:"styles.css"}),"."]}),`
`,e.jsxs(n.p,{children:[`| Animation | Component | Effect |
|---|---|---|
| `,e.jsx(n.code,{children:"breath-glow"})," | ",e.jsx(n.code,{children:"Heading"}),` h1 | Character-by-character glow pulse |
| `,e.jsx(n.code,{children:"fluorescent-flicker"})," | ",e.jsx(n.code,{children:"Heading"}),` h1 | Occasional single-char opacity flicker |
| `,e.jsx(n.code,{children:"aspect-pulse"})," | ",e.jsx(n.code,{children:"AspectTag"}),` harm | Warm red glow pulse on active harm tags |
| `,e.jsx(n.code,{children:"obscured-glitch"})," | Obscured fields | Clipping/color glitch on hidden content |"]}),`
`,e.jsx(n.h3,{id:"4-complex-scene-animations-framer-motion",children:"4. Complex scene animations (Framer Motion)"}),`
`,e.jsx(n.p,{children:"Reserved for high-fidelity animated interactions:"}),`
`,e.jsxs(n.p,{children:[`| Component | Animation |
|---|---|
| `,e.jsx(n.code,{children:"StationConnections"}),` | Scene pan + hero die spring on navigation |
| `,e.jsx(n.code,{children:"HeroCanvas"}),` | Liquid-space currents, drifting bubbles, 3D icosahedron rotation, and orbital telemetry loop |
| `,e.jsx(n.code,{children:"OldHeroCanvas"})," | Legacy canvas starfield and planet parallax loop |"]}),`
`,e.jsx(n.p,{children:"Framer Motion is used directly in these components — not abstracted — because the animation logic is tightly coupled to the component's state machine."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"design-rules",children:"Design Rules"}),`
`,e.jsx(n.h3,{id:"use-motion-to-explain-not-impress",children:"Use motion to explain, not impress"}),`
`,e.jsxs(n.p,{children:["Every animation should answer: ",e.jsx(n.em,{children:'"What changed, and where did it go?"'}),". Motion that doesn't answer this question should be removed."]}),`
`,e.jsx(n.h3,{id:"keep-it-fast-for-ui-feedback",children:"Keep it fast for UI feedback"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Press feedback: ≤ 75ms (",e.jsx(n.code,{children:"instant"}),")"]}),`
`,e.jsxs(n.li,{children:["Hover states: ≤ 150ms (",e.jsx(n.code,{children:"fast"}),")"]}),`
`,e.jsxs(n.li,{children:["Panel opens/closes: 250–400ms (",e.jsx(n.code,{children:"base"}),"/",e.jsx(n.code,{children:"slow"}),")"]}),`
`,e.jsxs(n.li,{children:["Full page transitions: ≤ 500ms (",e.jsx(n.code,{children:"enter"}),")"]}),`
`]}),`
`,e.jsx(n.h3,{id:"ambient-animations-are-the-exception",children:"Ambient animations are the exception"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"breath-glow"})," and ",e.jsx(n.code,{children:"fluorescent-flicker"})," effects on ",e.jsx(n.code,{children:"Heading h1"})," are intentional brand moments — they shouldn't be applied broadly. Only the main page title (",e.jsx(n.code,{children:"h1"}),") gets this treatment."]}),`
`,e.jsx(n.h3,{id:"respect-reduced-motion",children:"Respect reduced motion"}),`
`,e.jsxs(n.p,{children:["For users who have ",e.jsx(n.code,{children:"prefers-reduced-motion: reduce"})," set:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`@media (prefers-reduced-motion: reduce) {
  /* Cancel ambient loops */
  .breath-char { animation: none; }
  .flicker-char { animation: none; }
  
  /* Shorten transitions */
  * { transition-duration: 0.01ms !important; }
}
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"keyframes-reference",children:"Keyframes Reference"}),`
`,e.jsxs(n.p,{children:["These are defined in ",e.jsx(n.code,{children:"styles.css"})," and available globally:"]}),`
`,e.jsxs(n.p,{children:[`| Keyframe | Class | Description |
|---|---|---|
| `,e.jsx(n.code,{children:"breath-glow"})," | ",e.jsx(n.code,{children:".breath-char"}),` | Slow glow ripple across heading characters |
| `,e.jsx(n.code,{children:"fluorescent-flicker"})," | ",e.jsx(n.code,{children:".flicker-char"}),` | Neon tube flicker on individual characters |
| `,e.jsx(n.code,{children:"aspect-pulse"})," | Applied in ",e.jsx(n.code,{children:"AspectTag.tsx"}),` | Red glow pulse for active harm aspects |
| `,e.jsx(n.code,{children:"dice-glow"})," | Applied in ",e.jsx(n.code,{children:"DiceIcon.tsx"}),` | Ambient drop-shadow pulse for active dice (4s cycle) |
| `,e.jsx(n.code,{children:"dice-glow-inactive"})," | Applied in ",e.jsx(n.code,{children:"DiceIcon.tsx"}),` | Subtle drop-shadow breath for inactive dice (6s cycle) |
| `,e.jsx(n.code,{children:"glitch-paths"})," | ",e.jsx(n.code,{children:".obscured-glitch > span"}),` | Random clip-path jumping |
| `,e.jsx(n.code,{children:"glitch-movement"})," | ",e.jsx(n.code,{children:".obscured-glitch::before/after"}),` | Positional offset of glitch echoes |
| `,e.jsx(n.code,{children:"glitch-opacity"}),` | Combined with above | Opacity flickering of glitch layers |
| `,e.jsx(n.code,{children:"glitch-font"})," | Combined with above | Color/blur/weight variation of glitch echoes |"]})]})}function p(i={}){const{wrapper:n}={...t(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(s,{...i})}):s(i)}export{p as default};
