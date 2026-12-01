import{j as e}from"./jsx-runtime-u17CrQMm.js";import{useMDXComponents as t}from"./index-pdsFXGr4.js";import{M as r}from"./blocks-7UQvGmHH.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";function i(s){const n={blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Suunnittelujarjestelma/Perustat/Suunnitteluperiaatteet",summary:"Core design rules: semantic intent over pixels, token-first, WCAG AA accessibility, Finnish UI text, component contract, and multi-app federation."}),`
`,e.jsx(n.h1,{id:"suunnitteluperiaatteet",children:"Suunnitteluperiaatteet"}),`
`,e.jsx(n.p,{children:"These principles guide every decision made in this design system — what we build, why we build it, and how we evaluate trade-offs."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"1-purpose-over-pixels",children:"1. Purpose over Pixels"}),`
`,e.jsxs(n.p,{children:["Components expose ",e.jsx(n.strong,{children:"semantic intent"}),", not visual measurements."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// ✅ Correct — choose the purpose\r
<Button size="lg" variant="solid">Tallenna</Button>\r
<Text variant="lead">Tervetuloa kampanjaan.</Text>\r
<Card variant="callout">...</Card>\r
\r
// ❌ Wrong — fighting with pixels\r
<button className="px-8 py-4 text-xl w-full">Tallenna</button>\r
<p className="text-[1.25rem] leading-normal font-light">Tervetuloa...</p>
`})}),`
`,e.jsxs(n.p,{children:["When you pick ",e.jsx(n.code,{children:'variant="lead"'})," you are saying ",e.jsx(n.em,{children:"what the content is"}),", not ",e.jsx(n.em,{children:"how big it should be"}),". This lets us change visual scales globally without hunting down every component."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"2-token-first-utility-last",children:"2. Token-First, Utility-Last"}),`
`,e.jsxs(n.p,{children:["Every color, size, shadow, and animation lives in a ",e.jsx(n.strong,{children:"CSS custom property"})," defined in ",e.jsx(n.code,{children:"styles.css"}),". Tailwind utilities are the delivery mechanism — not the source of truth."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* ✅ Defined once, works everywhere */\r
--motion-duration-base: 250ms;\r
--shadow-overlay: 0 10px 15px -3px rgb(0 0 0 / 0.6);\r
\r
/* Used in components as: */\r
transition-all duration-[var(--motion-duration-base)]\r
shadow-[var(--shadow-overlay)]
`})}),`
`,e.jsx(n.p,{children:"If a value appears more than once across components, it becomes a token."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"3-accessibility-is-non-negotiable",children:"3. Accessibility is Non-Negotiable"}),`
`,e.jsxs(n.p,{children:["WCAG AA compliance is ",e.jsx(n.strong,{children:"built into the token system"}),", not bolted on afterward."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["All 8 themes have ",e.jsx(n.strong,{children:"pre-verified contrast ratios"})," documented inline in ",e.jsx(n.code,{children:"styles.css"})]}),`
`,e.jsx(n.li,{children:"No opacity modifiers on text (they break contrast guarantees)"}),`
`,e.jsx(n.li,{children:"Interactive components include keyboard navigation, focus rings, and ARIA semantics by default"}),`
`,e.jsx(n.li,{children:"Danger/destructive actions use icon + text, never color alone"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"4-finnish-by-default",children:"4. Finnish by Default"}),`
`,e.jsx(n.p,{children:"All user-facing text is in Finnish. No English labels, even in parentheses or tooltips."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// ✅\r
<Button aria-label="Sulje">...</Button>\r
<Switch label="Näytä piilotetut" />\r
\r
// ❌\r
<Button aria-label="Close">...</Button>\r
<Switch label="Show hidden (Näytä piilotetut)" />
`})}),`
`,e.jsx(n.p,{children:"This applies to: button labels, form labels, error messages, ARIA labels, empty state text, loading messages, and Storybook story args."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"5-component-contract",children:"5. Component Contract"}),`
`,e.jsxs(n.p,{children:["Every new ",e.jsx(n.code,{children:"@repo/ui"})," component must:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.code,{children:"React.forwardRef"})," with a typed ref"]}),`
`,e.jsxs(n.li,{children:["Set ",e.jsx(n.code,{children:"ComponentName.displayName"})]}),`
`,e.jsxs(n.li,{children:["Accept an optional ",e.jsx(n.code,{children:"theme?: Theme"})," prop"]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.code,{children:"font-sans"})," on the root element"]}),`
`,e.jsxs(n.li,{children:["Use token-scale values only — no arbitrary ",e.jsx(n.code,{children:"p-[18px]"})]}),`
`,e.jsxs(n.li,{children:["Have a Storybook story with ",e.jsx(n.code,{children:'tags: ["autodocs"]'})]}),`
`,e.jsx(n.li,{children:"Follow atomic design placement (Atom → Molecule → Organism)"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"6-one-source-multiple-surfaces",children:"6. One Source, Multiple Surfaces"}),`
`,e.jsxs(n.p,{children:["The design system serves a ",e.jsx(n.strong,{children:"federated micro-frontend"})," architecture. Five apps share this package. Design decisions must hold up in every app context, including:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Different route roots (host, world, ruleset, episodes, generator)"}),`
`,e.jsx(n.li,{children:"Portal-rendered overlays that escape the React tree"}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"data-theme"})," scopes that can nest and override"]}),`
`]}),`
`,e.jsxs(n.p,{children:["This is why portals must preserve theme context, and why components use ",e.jsx(n.code,{children:"var(--theme-*)"})," instead of hardcoded colors."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"7-storybook-is-the-source-of-truth-for-design",children:"7. Storybook is the Source of Truth for Design"}),`
`,e.jsx(n.p,{children:"Every component variant, state, and theme permutation is demonstrated in Storybook. If it isn't in Storybook, it doesn't officially exist."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Perustat"})," — foundational tokens (colors, typography, spacing, themes)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Atomit"})," — smallest building blocks (Button, Text, Icon, Badge)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Molekyylit"})," — composed from atoms (Card, TopNav, Tabs, Input, ImageElement)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Organismit"})," — complex layout components (Page, Sidebar, Drawer, Dialog)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Pelimekaniikka"})," — game-specific domain components (DicePoolAllocator, StationConnections, StatBlock)"]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"8-operational-vs-informative-density",children:"8. Operational vs. Informative Density"}),`
`,e.jsxs(n.p,{children:["Components express their ",e.jsx(n.strong,{children:"purpose through density"}),". This is a first-class design axis — not a cosmetic choice."]}),`
`,e.jsx(n.h3,{id:"operational-tiivistetty",children:"Operational (tiivistetty)"}),`
`,e.jsxs(n.p,{children:["Used for ",e.jsx(n.strong,{children:"action-oriented surfaces"})," where the user is making a decision or performing a task. Key signals:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"rounded-md"})," border-radius (angular — signals precision, readiness)"]}),`
`,e.jsxs(n.li,{children:["Tighter padding (",e.jsx(n.code,{children:"p-3"})," / ",e.jsx(n.code,{children:"px-3 py-2.5"})," instead of ",e.jsx(n.code,{children:"p-4 tablet:p-6"}),")"]}),`
`,e.jsxs(n.li,{children:["Named CSS grid layout with explicit rows (",e.jsx(n.code,{children:"meta"})," / ",e.jsx(n.code,{children:"body"}),") for cross-card alignment"]}),`
`,e.jsxs(n.li,{children:["Reduced gap between group items (",e.jsx(n.code,{children:"gap-3"})," not ",e.jsx(n.code,{children:"gap-4"}),")"]}),`
`,e.jsx(n.li,{children:"Glows and selection feedback are slightly more contained (smaller shadow spread)"}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Examples:"})," ",e.jsx(n.code,{children:"SelectionCard"}),", ",e.jsx(n.code,{children:"SelectionCardMeta"}),", ",e.jsx(n.code,{children:"SelectionCardBody"})]}),`
`,e.jsx(n.h3,{id:"informative-väljä",children:"Informative (väljä)"}),`
`,e.jsxs(n.p,{children:["Used for ",e.jsx(n.strong,{children:"content surfaces"})," where the user is reading, exploring, or reviewing. Key signals:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"rounded-xl"})," border-radius (softer — signals openness, invitation)"]}),`
`,e.jsxs(n.li,{children:["Generous padding (",e.jsx(n.code,{children:"p-4 tablet:p-6"})," and up)"]}),`
`,e.jsx(n.li,{children:"Free-form layout — content drives height, no grid rows imposed"}),`
`,e.jsx(n.li,{children:"Larger gap between group items"}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Examples:"})," ",e.jsx(n.code,{children:"Card"})," (surface/outline/callout variants), ",e.jsx(n.code,{children:"EntityCard"}),", ",e.jsx(n.code,{children:"AttributeCard"})]}),`
`,e.jsx(n.h3,{id:"rule",children:"Rule"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Before adding padding or border-radius to a new component, decide its density tier first."}),`\r
Operational components must never use `,e.jsx(n.code,{children:"rounded-xl"}),". Informative components must never use ",e.jsx(n.code,{children:"rounded-sm"})," or ",e.jsx(n.code,{children:"rounded-none"})," unless deliberately expressing a brutalist/set-piece intent."]}),`
`]})]})}function p(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{p as default};
