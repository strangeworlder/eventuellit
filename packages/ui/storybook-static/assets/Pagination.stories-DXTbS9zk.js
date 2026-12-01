import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as h}from"./iframe-BIqWFfWk.js";import{B as d}from"./Button-BtuI7zOG.js";import{c as v}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";const m=h.forwardRef(({className:e,currentPage:a,totalPages:n,onPageChange:g,theme:P,...x},y)=>{const f=(()=>{if(n<=7)return Array.from({length:n},(p,c)=>c+1);const t=[1];return a<=4?t.push(2,3,4,5,"ellipsis",n):a>=n-3?t.push("ellipsis",n-4,n-3,n-2,n-1,n):t.push("ellipsis",a-1,a,a+1,"ellipsis",n),t})(),j=a>1,k=a<n;return r.jsxs("nav",{ref:y,"data-theme":P,"aria-label":"Sivunvaihto",className:v("flex items-center gap-1 font-sans",e),...x,children:[r.jsx(d,{variant:"chevron",chevronDirection:"left",onClick:()=>g(a-1),disabled:!j,"aria-label":"Edellinen sivu"}),f.map((t,p)=>{if(t==="ellipsis"){const C=`ellipsis-${p}`;return r.jsx("span",{className:"flex items-center justify-center w-8 h-8 text-[var(--theme-text-subtle)] text-[length:var(--font-size-sm)] select-none","aria-hidden":!0,children:"…"},C)}const c=t===a;return r.jsx(d,{variant:c?"ghost":"ghost-subtle",size:"icon",onClick:()=>g(t),"aria-label":`Sivu ${t}`,"aria-current":c?"page":void 0,className:v("w-8 h-8 min-w-0 text-[length:var(--font-size-sm)]",c&&"bg-[var(--theme-surface-tint)] text-[var(--theme-text)] font-bold"),children:t},t)}),r.jsx(d,{variant:"chevron",chevronDirection:"right",onClick:()=>g(a+1),disabled:!k,"aria-label":"Seuraava sivu"})]})});m.displayName="Pagination";m.__docgenInfo={description:`Page navigation control. Shows previous/next buttons and numbered page indicators
with ellipsis collapsing for large page counts.

@summary page navigation; shows prev/next + page numbers with ellipsis; accessible nav`,methods:[],displayName:"Pagination",props:{currentPage:{required:!0,tsType:{name:"number"},description:"Current active page (1-indexed)"},totalPages:{required:!0,tsType:{name:"number"},description:"Total number of pages"},onPageChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:"Callback when page changes"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Optional theme override"}}};const q={title:"Suunnittelujarjestelma/Molekyylit/Pagination",component:m,parameters:{layout:"centered"}};function u(e){const[a,n]=h.useState(e.currentPage);return r.jsxs("div",{className:"flex flex-col items-center gap-4",children:[r.jsx(m,{...e,currentPage:a,onPageChange:n}),r.jsxs("p",{className:"text-[var(--theme-text-muted)] text-sm font-sans",children:["Sivu ",a," / ",e.totalPages]})]})}const s={name:"Oletus (5 sivua)",render:e=>r.jsx(u,{...e}),args:{currentPage:1,totalPages:5,onPageChange:()=>{}}},i={name:"Paljon sivuja (pisteet näkyvissä)",render:e=>r.jsx(u,{...e}),args:{currentPage:8,totalPages:20,onPageChange:()=>{}}},o={name:"Yksi sivu (painikkeet poistettu käytöstä)",render:e=>r.jsx(u,{...e}),args:{currentPage:1,totalPages:1,onPageChange:()=>{}}},l={name:"Viimeinen sivu",render:e=>r.jsx(u,{...e}),args:{currentPage:10,totalPages:10,onPageChange:()=>{}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Oletus = () => (
  <ControlledPagination
    currentPage={1}
    totalPages={5}
    onPageChange={() => {}}
  />
);
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const PaljonSivuja = () => (
  <ControlledPagination
    currentPage={8}
    totalPages={20}
    onPageChange={() => {}}
  />
);
`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const YksiSivu = () => (
  <ControlledPagination
    currentPage={1}
    totalPages={1}
    onPageChange={() => {}}
  />
);
`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const ViimeinenSivu = () => (
  <ControlledPagination
    currentPage={10}
    totalPages={10}
    onPageChange={() => {}}
  />
);
`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Oletus (5 sivua)",
  render: args => <ControlledPagination {...args} />,
  args: {
    currentPage: 1,
    totalPages: 5,
    onPageChange: () => {}
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Paljon sivuja (pisteet näkyvissä)",
  render: args => <ControlledPagination {...args} />,
  args: {
    currentPage: 8,
    totalPages: 20,
    onPageChange: () => {}
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Yksi sivu (painikkeet poistettu käytöstä)",
  render: args => <ControlledPagination {...args} />,
  args: {
    currentPage: 1,
    totalPages: 1,
    onPageChange: () => {}
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Viimeinen sivu",
  render: args => <ControlledPagination {...args} />,
  args: {
    currentPage: 10,
    totalPages: 10,
    onPageChange: () => {}
  }
}`,...l.parameters?.docs?.source}}};const E=["Oletus","PaljonSivuja","YksiSivu","ViimeinenSivu"];export{s as Oletus,i as PaljonSivuja,l as ViimeinenSivu,o as YksiSivu,E as __namedExportsOrder,q as default};
