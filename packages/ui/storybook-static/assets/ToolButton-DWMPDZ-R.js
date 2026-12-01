import{j as t}from"./jsx-runtime-u17CrQMm.js";import{R as u}from"./iframe-BIqWFfWk.js";import{a as p,H as f}from"./Heading-Blr4uC14.js";import{c as i}from"./utils-Cybe0lA3.js";import{I as v}from"./Icon-Cor-yAyC.js";const m=u.forwardRef(({className:r,title:e,actions:a,variant:o="default",headingClassName:s,children:l,...d},c)=>{const n=e||a;return t.jsx("section",{ref:c,className:i("flex flex-col mt-8 gap-4",r),...d,children:t.jsxs(p,{children:[n&&t.jsxs("div",{className:i("flex flex-row items-center justify-between gap-3",o==="bordered"&&"relative pb-3 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[linear-gradient(90deg,var(--theme-divider-fade)_0%,var(--theme-border-soft)_45%,transparent_100%)]"),children:[e&&t.jsx(f,{className:i(s),children:e}),a&&t.jsx("div",{className:"flex items-center gap-2 shrink-0",children:a})]}),l]})})});m.displayName="TextSection";m.__docgenInfo={description:`A reusable \`<section>\` container that optionally renders an auto-levelled heading.
Use to group paragraphs in long-form content with consistent vertical rhythm.

Use \`variant="bordered"\` with the \`actions\` slot for article-length content that needs
a visible section boundary and inline utility controls (edit, publish, hide) without
the heavy container treatment of a Card.

@summary section container with optional auto-levelled heading; use in long-form article content`,methods:[],displayName:"TextSection",props:{title:{required:!1,tsType:{name:"string"},description:""},actions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Optional utility controls rendered inline with the title (e.g. ToolButtons for edit/publish).\nOnly rendered when `title` is also provided."},variant:{required:!1,tsType:{name:"union",raw:'"default" | "bordered"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"bordered"'}]},description:"`default` – plain section with no border (original behaviour).\n`bordered` – adds a subtle bottom separator under the heading row, giving article-level\nstructure without the full visual weight of a Card.",defaultValue:{value:'"default"',computed:!1}},headingClassName:{required:!1,tsType:{name:"string"},description:""}}};const h=u.forwardRef(({className:r,loading:e=!1,loadingMessage:a,theme:o,disabled:s,children:l,...d},c)=>{const n=s||e;return t.jsxs("button",{ref:c,"data-theme":o,disabled:n,"aria-busy":e||void 0,"aria-label":e&&a?a:void 0,className:i("font-sans inline-flex cursor-pointer items-center gap-1.5 rounded-md ds-btn-outline px-3 py-1 text-xs font-medium tracking-wide text-text-muted transition-all duration-150",!n&&"hover:text-[var(--theme-text)] active:text-[var(--theme-text)] active:scale-[0.98]","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)]",n&&"opacity-40 grayscale-[40%] cursor-not-allowed pointer-events-none shadow-none",r),...d,children:[e&&t.jsx(v,{name:"loader2",size:14,className:"animate-spin shrink-0","aria-hidden":"true"}),l]})});h.displayName="ToolButton";h.__docgenInfo={description:`Lightweight utility control for edit/manage actions on content surfaces.
Use when the button is a tool — not a call to action.

Contrasts with \`Button\`, which uses bold uppercase tracking suited for CTAs like "Tallenna"
or "Liity peliin". \`ToolButton\` uses normal-case, reduced weight, and minimal visual chrome
so it reads as part of the content UI rather than as a primary interaction target.

Typical uses: "Muokkaa", "Piilota", "Julkaise".
For persistent on/off state, prefer \`ToggleButton\` instead.
For navigation or sidebar items, prefer \`Button variant="ghost-subtle"\`.

@summary lightweight utility control for content actions (Muokkaa, Piilota, Julkaise)`,methods:[],displayName:"ToolButton",props:{loading:{required:!1,tsType:{name:"boolean"},description:"When true, shows a spinner and disables interaction.",defaultValue:{value:"false",computed:!1}},loadingMessage:{required:!1,tsType:{name:"string"},description:"Optional message shown as tooltip text while loading."},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};export{h as T,m as a};
