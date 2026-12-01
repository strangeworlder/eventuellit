import{j as o}from"./jsx-runtime-u17CrQMm.js";import{R as l}from"./iframe-BIqWFfWk.js";import{c as d}from"./utils-Cybe0lA3.js";const t=l.forwardRef(({className:a,pressed:e,theme:n,children:r,...i},s)=>o.jsx("button",{ref:s,"data-theme":n,"aria-pressed":e,className:d("font-sans inline-flex items-center justify-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide cursor-pointer transition-all duration-150 active:scale-[0.98]","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)]","disabled:opacity-40 disabled:grayscale-[40%] disabled:pointer-events-none disabled:shadow-none",e?"ds-control-checked text-[var(--theme-secondary-foreground)]":"ds-btn-outline text-text-muted hover:text-[var(--theme-text)]",a),...i,children:r}));t.displayName="ToggleButton";t.__docgenInfo={description:`A two-state toggle button that communicates its pressed state visually.
Uses the secondary colour token when active and a muted outline when inactive.
Sets \`aria-pressed\` following the WAI-ARIA toggle button pattern.
For a full-width on/off toggle with a label use Switch instead.

@summary compact pressed/unpressed toggle button with aria-pressed; for labelled toggles use Switch`,methods:[],displayName:"ToggleButton",props:{pressed:{required:!0,tsType:{name:"boolean"},description:"Whether the button is currently in the pressed/active state"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};export{t as T};
