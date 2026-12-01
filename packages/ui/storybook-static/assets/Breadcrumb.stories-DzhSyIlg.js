import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as g}from"./iframe-BIqWFfWk.js";import{I as c}from"./Icon-Cor-yAyC.js";import{c as p}from"./utils-Cybe0lA3.js";import{L as u,M as f}from"./chunk-LFPYN7LY-Dj2cEN85.js";import"./preload-helper-PPVm8Dsz.js";const l=g.forwardRef(({items:a,theme:b,className:h,...y},v)=>{if(a.length===0)return null;const i=a.length>=2?a[a.length-2]:null;return e.jsxs("nav",{ref:v,"aria-label":"Breadcrumb","data-theme":b,className:p("font-sans",h),...y,children:[a.length>=3&&i?.to&&e.jsx("ol",{className:"tablet:hidden flex items-center gap-1","aria-label":"Breadcrumb (lyhyt)",children:e.jsxs("li",{className:"flex items-center gap-1",children:[e.jsx(c,{name:"chevron-left",size:14,className:"text-text-subtle flex-shrink-0"}),e.jsx(u,{to:i.to,className:"text-sm text-text-muted hover:text-[var(--theme-text)] transition-colors duration-200 font-medium",children:i.label})]})}),e.jsx("ol",{className:p("flex items-center gap-1 flex-wrap",a.length>=3&&"hidden tablet:flex"),"aria-label":"Breadcrumb (täysi)",children:a.map((o,d)=>{const m=d===a.length-1,x=d===0;return e.jsxs("li",{className:"flex items-center gap-1",children:[!x&&e.jsx(c,{name:"chevron-right",size:12,className:"text-text-subtle flex-shrink-0","aria-hidden":"true"}),m||!o.to?e.jsx("span",{className:"text-sm text-[var(--theme-text)] font-semibold","aria-current":m?"page":void 0,children:o.label}):e.jsx(u,{to:o.to,className:"text-sm text-text-muted hover:text-[var(--theme-text)] transition-colors duration-200",children:o.label})]},`${o.label}-${d}`)})})]})});l.displayName="Breadcrumb";l.__docgenInfo={description:`Hierarchical navigation trail showing the user's location within the app.
The last item is always rendered as plain text (current page); earlier items link upward.

Responsive: on desktop the full trail is shown (\`Maailma > Kynnys > Seula\`).
On mobile (below \`tablet\`) with 3+ items, collapses to a single back-link to the direct parent.

@summary breadcrumb navigation trail; last item is current page (no link); collapses on mobile`,methods:[],displayName:"Breadcrumb",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"BreadcrumbItem"}],raw:"BreadcrumbItem[]"},description:"Ordered list of segments from root to current page."},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};const M={title:"Suunnittelujarjestelma/Molekyylit/Breadcrumb",component:l,parameters:{layout:"padded"},tags:["autodocs"],decorators:[a=>e.jsx(f,{children:e.jsx("div",{className:"bg-[var(--theme-bg)] text-[var(--theme-text)] p-8 min-h-24",children:e.jsx(a,{})})})]},r={render:()=>e.jsx(l,{items:[{label:"Maailma",to:"/world"},{label:"Kynnys",to:"/world/kynnys"},{label:"Seula"}]})},t={render:()=>e.jsx(l,{items:[{label:"Säännöt",to:"/ruleset"},{label:"Johdanto"}]})},n={render:()=>e.jsx(l,{items:[{label:"Maailma"}]})},s={render:()=>e.jsx("div",{"data-theme":"inverted",className:"bg-[var(--theme-bg)] p-8 rounded-sm",children:e.jsx(l,{items:[{label:"Maailma",to:"/world"},{label:"Kynnys",to:"/world/kynnys"},{label:"Katedraali"}]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Default = () => (
  <Breadcrumb
    items={[
      { label: "Maailma", to: "/world" },
      { label: "Kynnys", to: "/world/kynnys" },
      { label: "Seula" },
    ]}
  />
);
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const TwoLevels = () => (
  <Breadcrumb
    items={[{ label: "Säännöt", to: "/ruleset" }, { label: "Johdanto" }]}
  />
);
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const SingleLevel = () => <Breadcrumb items={[{ label: "Maailma" }]} />;
`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const InvertedTheme = () => (
  <div data-theme="inverted" className="bg-[var(--theme-bg)] p-8 rounded-sm">
    <Breadcrumb
      items={[
        { label: "Maailma", to: "/world" },
        { label: "Kynnys", to: "/world/kynnys" },
        { label: "Katedraali" },
      ]}
    />
  </div>
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <Breadcrumb items={[{
    label: "Maailma",
    to: "/world"
  }, {
    label: "Kynnys",
    to: "/world/kynnys"
  }, {
    label: "Seula"
  }]} />
}`,...r.parameters?.docs?.source},description:{story:`Three-level breadcrumb trail. On desktop the full path is shown.\r
On mobile (resize below 700px) it collapses to a single back-link to the direct parent.`,...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Breadcrumb items={[{
    label: "Säännöt",
    to: "/ruleset"
  }, {
    label: "Johdanto"
  }]} />
}`,...t.parameters?.docs?.source},description:{story:"Two-level breadcrumb. Does not collapse on mobile since there is only one parent level.",...t.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Breadcrumb items={[{
    label: "Maailma"
  }]} />
}`,...n.parameters?.docs?.source},description:{story:"Single-level breadcrumb for the current top-level page — no links, just the current location.",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div data-theme="inverted" className="bg-[var(--theme-bg)] p-8 rounded-sm">\r
      <Breadcrumb items={[{
      label: "Maailma",
      to: "/world"
    }, {
      label: "Kynnys",
      to: "/world/kynnys"
    }, {
      label: "Katedraali"
    }]} />\r
    </div>
}`,...s.parameters?.docs?.source},description:{story:"Breadcrumb rendered on an inverted (light) theme surface.",...s.parameters?.docs?.description}}};const T=["Default","TwoLevels","SingleLevel","InvertedTheme"];export{r as Default,s as InvertedTheme,n as SingleLevel,t as TwoLevels,T as __namedExportsOrder,M as default};
