import{j as e}from"./jsx-runtime-u17CrQMm.js";import{useMDXComponents as i}from"./index-pdsFXGr4.js";import{M as t}from"./blocks-7UQvGmHH.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";function s(r){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Suunnittelujarjestelma/Perustat/Saavutettavuus",summary:"WCAG AA requirements, keyboard navigation patterns, ARIA usage, focus management, and color-contrast guarantees built into the token system."}),`
`,e.jsx(n.h1,{id:"saavutettavuusohjeet-accessibility-guidelines",children:"Saavutettavuusohjeet (Accessibility Guidelines)"}),`
`,e.jsxs(n.p,{children:["This design system targets ",e.jsx(n.strong,{children:"WCAG 2.1 AA"})," compliance. Accessibility is built into the component layer — consumers should not need to add ARIA attributes manually for standard patterns."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"color-contrast",children:"Color Contrast"}),`
`,e.jsxs(n.p,{children:["All theme tokens are pre-verified at WCAG AA. Contrast ratios are documented inline in ",e.jsx(n.code,{children:"styles.css"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* base theme — bg=#0f0f13 */\r
--theme-text-muted:       var(--color-secondary-400); /* #35bbb4, 8.1:1 ✅ */\r
--theme-text-subtle:      var(--color-secondary-500); /* #278b86, 4.7:1 ✅ */\r
--theme-text-placeholder: var(--color-secondary-700); /* #1c6360, 3.9:1 ✅ (placeholders: 3:1) */
`})}),`
`,e.jsx(n.h3,{id:"rules-that-protect-contrast",children:"Rules that protect contrast"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Never"})," use opacity modifiers on text (",e.jsx(n.code,{children:"text-[var(--theme-text)]/50"}),", ",e.jsx(n.code,{children:"opacity-60"}),")"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Never"})," use ",e.jsx(n.code,{children:"color-mix()"})," on text outside decorative contexts"]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.code,{children:"text-text-muted"}),", ",e.jsx(n.code,{children:"text-text-subtle"}),", ",e.jsx(n.code,{children:"text-text-placeholder"})," — not ad hoc color utilities"]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"keyboard-navigation",children:"Keyboard Navigation"}),`
`,e.jsx(n.h3,{id:"what-is-implemented-automatically",children:"What is implemented automatically"}),`
`,e.jsxs(n.p,{children:[`| Component | Keyboard behavior |\r
|---|---|\r
| `,e.jsx(n.strong,{children:"Button"}),` | Enter/Space activates, Tab navigates |\r
| `,e.jsx(n.strong,{children:"TopNav"})," / ",e.jsx(n.strong,{children:"TopNavLink"}),` | Standard link focus order (Tab / Shift+Tab); no roving tabindex |\r
| `,e.jsx(n.strong,{children:"Tabs"})," (",e.jsx(n.code,{children:"TabsList"})," + ",e.jsx(n.code,{children:"TabsTrigger"}),`) | Arrow keys move between tabs, Home/End jump to first/last |\r
| `,e.jsx(n.strong,{children:"RadioGroup"}),` | Arrow keys move between options |\r
| `,e.jsx(n.strong,{children:"Switch"}),` | Space toggles |\r
| `,e.jsx(n.strong,{children:"Select"}),` | Native browser keyboard support |\r
| `,e.jsx(n.strong,{children:"Dialog"}),` | Escape closes, Tab/Shift+Tab cycle within, focus returns on close |\r
| `,e.jsx(n.strong,{children:"Drawer"}),` | Escape closes (via backdrop keydown), focus trapped inside when open |\r
| `,e.jsx(n.strong,{children:"ImageElement modal"})," | Escape closes, focus moves to close button on open |"]}),`
`,e.jsx(n.h3,{id:"focus-rings",children:"Focus rings"}),`
`,e.jsxs(n.p,{children:["All interactive elements use a visible ",e.jsx(n.code,{children:"focus-visible:ring-2"})," ring with ",e.jsx(n.code,{children:"--theme-secondary"})," color and ",e.jsx(n.code,{children:"ring-offset-[var(--theme-bg)]"}),". This provides high contrast in all themes."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"aria-patterns",children:"ARIA Patterns"}),`
`,e.jsx(n.h3,{id:"implemented-components",children:"Implemented components"}),`
`,e.jsxs(n.p,{children:[`| Component | ARIA roles / attributes |\r
|---|---|\r
| `,e.jsx(n.strong,{children:"TopNav"})," | Native ",e.jsx(n.code,{children:"<nav>"})," landmark; optional ",e.jsx(n.code,{children:"aria-label"}),"; active route on ",e.jsx(n.code,{children:"TopNavLink"})," via ",e.jsx(n.code,{children:'aria-current="page"'})," (from ",e.jsx(n.code,{children:"NavLink"}),`) |\r
| `,e.jsx(n.strong,{children:"Tabs"})," | ",e.jsx(n.code,{children:'role="tablist"'}),", ",e.jsx(n.code,{children:'role="tab"'}),", ",e.jsx(n.code,{children:'role="tabpanel"'}),", ",e.jsx(n.code,{children:"aria-selected"}),", ",e.jsx(n.code,{children:"aria-controls"}),", ",e.jsx(n.code,{children:"aria-labelledby"}),` |\r
| `,e.jsx(n.strong,{children:"Switch"})," | ",e.jsx(n.code,{children:'role="switch"'}),", ",e.jsx(n.code,{children:"aria-checked"}),` |\r
| `,e.jsx(n.strong,{children:"RadioGroup"})," | ",e.jsx(n.code,{children:'role="radiogroup"'}),", native inputs with ",e.jsx(n.code,{children:"sr-only"}),` visuals |\r
| `,e.jsx(n.strong,{children:"Button (loading)"})," | ",e.jsx(n.code,{children:"aria-busy"}),", ",e.jsx(n.code,{children:"aria-describedby"}),` pointing to loading tooltip |\r
| `,e.jsx(n.strong,{children:"Dialog"})," | ",e.jsx(n.code,{children:'role="dialog"'}),", ",e.jsx(n.code,{children:"aria-modal"}),", ",e.jsx(n.code,{children:"aria-labelledby"}),", ",e.jsx(n.code,{children:"aria-describedby"}),` |\r
| `,e.jsx(n.strong,{children:"Toast"})," | ",e.jsx(n.code,{children:'role="alert"'}),", ",e.jsx(n.code,{children:'aria-live="polite"'}),", ",e.jsx(n.code,{children:"aria-atomic"}),` |\r
| `,e.jsx(n.strong,{children:"AnchoredTooltip"})," | ",e.jsx(n.code,{children:'role="tooltip"'}),` |\r
| `,e.jsx(n.strong,{children:"ToggleButton"})," | ",e.jsx(n.code,{children:"aria-pressed"}),` |\r
| `,e.jsx(n.strong,{children:"ArticleProgressNavigator"})," | ",e.jsx(n.code,{children:"aria-label"}),", ",e.jsx(n.code,{children:"aria-current"}),` on active marker |\r
| `,e.jsx(n.strong,{children:"ObscuredWrapper"}),' | Screen-reader announcement "Sisältö piilotettu" + ',e.jsx(n.code,{children:"aria-hidden"})," on visual content |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"forms",children:"Forms"}),`
`,e.jsxs(n.p,{children:["Always use the DS form components — they wire ",e.jsx(n.code,{children:"label"}),"/",e.jsx(n.code,{children:"htmlFor"}),", error associations, and ARIA attributes automatically:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// ✅ Correct — label and error are auto-wired\r
<Input label="Hahmon nimi" error={errors.name?.message} />\r
<Select label="Luokka" options={classes} />\r
<Checkbox label="Hyväksy ehdot" />\r
\r
// ❌ Wrong — no label association, no error announcement\r
<input className="..." />
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"images",children:"Images"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Informative image — always provide meaningful alt text\r
<ImageElement src="hero.jpg" alt="Tornin varjo lankeaa aavikkokaupungille" />\r
\r
// Decorative image — empty alt, aria-hidden\r
<ImageElement src="texture.jpg" alt="" aria-hidden="true" />
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"reduced-motion",children:"Reduced Motion"}),`
`,e.jsxs(n.p,{children:["The design system respects ",e.jsx(n.code,{children:"prefers-reduced-motion"}),". Complex animations (Framer Motion, CSS keyframes) should be wrapped or use the media query:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`@media (prefers-reduced-motion: reduce) {\r
  .animated-element {\r
    animation: none;\r
    transition: none;\r
  }\r
}
`})}),`
`,e.jsxs(n.p,{children:["Motion tokens are defined in ",e.jsx(n.code,{children:"styles.css"})," to make this centrally manageable."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"obscured-content",children:"Obscured Content"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"ObscuredWrapper"}),' is used for the "spoiler mechanic" — content intentionally hidden from players. When ',e.jsx(n.code,{children:"revealed={false}"}),":"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Visual tree receives ",e.jsx(n.code,{children:'aria-hidden="true"'})," (blurred content is hidden from AT)"]}),`
`,e.jsxs(n.li,{children:["A ",e.jsx(n.code,{children:"sr-only"}),' span announces "Sisältö piilotettu" to screen readers']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"pointer-events: none"})," prevents all interaction"]}),`
`]}),`
`,e.jsx(n.p,{children:"This ensures screen reader users know the section exists and is intentionally hidden, rather than experiencing an unexplained gap in content."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"testing-accessibility",children:"Testing Accessibility"}),`
`,e.jsx(n.p,{children:"Recommended tools:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"axe DevTools"})," browser extension — automated WCAG checks"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"NVDA / JAWS"})," (Windows), ",e.jsx(n.strong,{children:"VoiceOver"})," (macOS/iOS) — manual screen reader testing"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Keyboard-only navigation"})," — tab through every interactive element and verify logical focus order"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Colour Contrast Analyzer"})," — verify new custom colors before adding them"]}),`
`]})]})}function j(r={}){const{wrapper:n}={...i(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(s,{...r})}):s(r)}export{j as default};
