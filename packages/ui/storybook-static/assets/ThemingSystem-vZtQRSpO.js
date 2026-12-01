import{j as e}from"./jsx-runtime-u17CrQMm.js";import{useMDXComponents as s}from"./index-pdsFXGr4.js";import{M as a}from"./blocks-7UQvGmHH.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";function r(n){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Suunnittelujarjestelma/Perustat/Teemajärjestelmä",summary:"Three-tier CSS custom property theming: available theme names, data-theme scoping, theme prop usage, and portal theme preservation."}),`
`,e.jsx(t.h1,{id:"teemajärjestelmä-theming-system",children:"Teemajärjestelmä (Theming System)"}),`
`,e.jsxs(t.p,{children:["The design system uses a ",e.jsx(t.strong,{children:"three-tier CSS custom property architecture"})," that enables runtime theme switching without JavaScript."]}),`
`,e.jsx(t.hr,{}),`
`,e.jsx(t.h2,{id:"architecture",children:"Architecture"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{children:`Tier 1 — Raw palette         Tier 2 — Theme scope          Tier 3 — Semantic aliases
─────────────────────        ──────────────────────────    ──────────────────────────
--color-primary-500          [data-theme="base"] {         @theme {
--color-secondary-400          --theme-bg: ...               --color-text-muted:
--color-accent-700             --theme-text: ...               var(--theme-text-muted);
--color-background             --theme-primary: ...          --color-surface-tint:
--color-text                   --theme-text-muted: ...         var(--theme-surface-tint);
                             }                             }
`})}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Tier 1"})," (raw palette) defines all colors at every scale step (50–900). These are constants — they never change."]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Tier 2"})," (theme scope) maps semantic roles to palette values per theme. Each ",e.jsx(t.code,{children:"[data-theme]"})," block defines 14 CSS variables that control colors, subtle surface light, and fade dividers for that scope."]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Tier 3"})," (semantic aliases) bridges the theme variables into Tailwind's ",e.jsx(t.code,{children:"@theme"})," system, making them available as utility classes like ",e.jsx(t.code,{children:"text-text-muted"}),", ",e.jsx(t.code,{children:"bg-surface-tint"}),", ",e.jsx(t.code,{children:"border-border-soft"}),"."]}),`
`,e.jsx(t.hr,{}),`
`,e.jsx(t.h2,{id:"the-10-themes",children:"The 10 Themes"}),`
`,e.jsxs(t.p,{children:["| ",e.jsx(t.code,{children:"data-theme"}),` | Background | Use case |
|---|---|---|
| `,e.jsx(t.code,{children:"base"}),` (default) | Dark (#0f0f13) | Primary app chrome, narrative content |
| `,e.jsx(t.code,{children:"inverted"}),` | Light (#f4f4f0) | High-contrast light sections |
| `,e.jsx(t.code,{children:"primary-light"}),` | Pink-red tint | Feature callouts, primary highlights |
| `,e.jsx(t.code,{children:"primary-dark"}),` | Deep red | Danger areas, dramatic sections |
| `,e.jsx(t.code,{children:"secondary-light"}),` | Teal tint | Info panels, skill sections |
| `,e.jsx(t.code,{children:"secondary-dark"}),` | Deep teal | Map components, environmental text |
| `,e.jsx(t.code,{children:"accent-light"}),` | Blue tint | Accent features, link areas |
| `,e.jsx(t.code,{children:"accent-dark"}),` | Deep blue | Statistical panels, world data |
| `,e.jsx(t.code,{children:"royal"}),` | Dark (#0f0f13) | Royal purple action color, magenta secondary, indigo accent |
| `,e.jsx(t.code,{children:"royal-dark"})," | Deep purple (#3c1d64) | Nested surfaces in the royal theme |"]}),`
`,e.jsx(t.hr,{}),`
`,e.jsx(t.h2,{id:"using-themes",children:"Using Themes"}),`
`,e.jsx(t.h3,{id:"on-a-component",children:"On a component"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-tsx",children:`<Card theme="secondary-dark">
  <CardContent>...</CardContent>
</Card>
`})}),`
`,e.jsx(t.h3,{id:"on-an-html-container",children:"On an HTML container"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-tsx",children:`<div data-theme="primary-light">
  {/* All DS components inside inherit this theme */}
</div>
`})}),`
`,e.jsx(t.h3,{id:"reading-the-current-theme-in-a-component",children:"Reading the current theme in a component"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-tsx",children:`import { useCurrentTheme } from "@repo/ui/components/Theme";

function MyComponent() {
  const theme = useCurrentTheme();
  // theme === "base" | "inverted" | "primary-light" | ...
}
`})}),`
`,e.jsx(t.hr,{}),`
`,e.jsx(t.h2,{id:"portals-and-theme-fidelity",children:"Portals and Theme Fidelity"}),`
`,e.jsxs(t.p,{children:["UI rendered via ",e.jsx(t.code,{children:"ReactDOM.createPortal(..., document.body)"})," escapes the DOM theme inheritance. Always capture the theme before opening a portal:"]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-tsx",children:`const triggerTheme = resolveNearestDataTheme(triggerRef.current);
// Pass to portal content as data-theme
`})}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"Dialog"})," and ",e.jsx(t.code,{children:"Toast"})," components handle this automatically."]}),`
`,e.jsx(t.hr,{}),`
`,e.jsx(t.h2,{id:"token-reference",children:"Token Reference"}),`
`,e.jsx(t.h3,{id:"text-hierarchy-all-themes-wcag-aa-verified",children:"Text hierarchy (all themes WCAG AA verified)"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`--theme-text              /* ≥ 7:1 — primary body text */
--theme-text-muted        /* ≥ 7:1 — labels, secondary info */
--theme-text-subtle       /* ≥ 4.5:1 — captions, hints */
--theme-text-placeholder  /* ≥ 3:1 — form placeholders only */
`})}),`
`,e.jsx(t.h3,{id:"surfaces-borders-and-light",children:"Surfaces, borders, and light"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`--theme-surface-tint    /* hover/active fill on interactive elements */
--theme-surface-wash    /* whisper-subtle directional surface gradient fill */
--theme-edge-light      /* 1px top/left overhead edge highlight on surfaces */
--theme-spotlight       /* pointer-tracking highlight on clickable cards (mouse only) */
--theme-border-soft     /* subtle dividers, card outlines */
--theme-border-medium   /* form controls (input, select, checkbox) */
--theme-divider-fade    /* starting tint for fading gradient separators */
`})}),`
`,e.jsxs(t.p,{children:["Interior ",e.jsx(t.code,{children:"--theme-surface-wash"})," mixes MUST stay subtle enough to preserve at least 7:1 contrast with ",e.jsx(t.code,{children:"--theme-text"})," (and meet WCAG AA 4.5:1 with muted/subtle text tokens) across all light and dark themes."]}),`
`,e.jsx(t.h3,{id:"primary-secondary-accent",children:"Primary, secondary, accent"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`--theme-primary            /* primary action / accent color */
--theme-primary-foreground /* text on primary backgrounds */
--theme-secondary          /* supporting color, muted text role */
--theme-accent             /* tertiary accent */
`})}),`
`,e.jsx(t.hr,{}),`
`,e.jsx(t.h2,{id:"prohibited-patterns",children:"Prohibited Patterns"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-tsx",children:`// ❌ Opacity modifier on text — destroys contrast guarantee
className="text-[var(--theme-text)]/60"
className="opacity-70"

// ❌ color-mix() on text — unpredictable across themes
className="text-[color-mix(in_srgb,var(--theme-text)_60%,transparent)]"

// ❌ Opacity on structural borders — use semantic token
className="border-[var(--theme-secondary)]/40"

// ❌ Opacity on interactive backgrounds — use surface-tint
className="hover:bg-[var(--theme-secondary)]/10"

// ✅ All of the above, corrected:
className="text-text-subtle"            // text at 4.5:1
className="text-text-muted"             // text at 7:1
className="border-[var(--theme-border-soft)]"
className="hover:bg-[var(--theme-surface-tint)]"
`})}),`
`,e.jsx(t.hr,{}),`
`,e.jsx(t.h2,{id:"extending-the-theme-system",children:"Extending the Theme System"}),`
`,e.jsx(t.p,{children:"To add a new theme variant:"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:["Add a ",e.jsx(t.code,{children:'[data-theme="my-theme"]'})," block to ",e.jsx(t.code,{children:"styles.css"})]}),`
`,e.jsxs(t.li,{children:["Define all 14 required ",e.jsx(t.code,{children:"--theme-*"})," variables"]}),`
`,e.jsx(t.li,{children:"Verify WCAG AA contrast for all text tokens (document ratios in comments)"}),`
`,e.jsxs(t.li,{children:["Add ",e.jsx(t.code,{children:'"my-theme"'})," to the ",e.jsx(t.code,{children:"Theme"})," union type in ",e.jsx(t.code,{children:"Theme.tsx"})]}),`
`,e.jsxs(t.li,{children:["Add a preview to ",e.jsx(t.code,{children:"Themes.stories.tsx"})]}),`
`]})]})}function x(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(r,{...n})}):r(n)}export{x as default};
