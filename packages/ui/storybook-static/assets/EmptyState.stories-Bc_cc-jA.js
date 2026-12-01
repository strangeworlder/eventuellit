import{j as a}from"./jsx-runtime-u17CrQMm.js";import{B as d}from"./Button-BtuI7zOG.js";import{R as p}from"./iframe-BIqWFfWk.js";import{S as u}from"./Layout-C3RpJKq_.js";import{T as o}from"./Text-DrkO5D3k.js";import{c as h}from"./utils-Cybe0lA3.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./preload-helper-PPVm8Dsz.js";const r=p.forwardRef(({title:m,description:n,action:s,className:l,theme:i},c)=>a.jsx("div",{ref:c,"data-theme":i,className:h("flex flex-col items-center justify-center text-center py-12 px-4 font-sans text-[var(--theme-text)]",l),children:a.jsxs(u,{gap:3,align:"center",className:"max-w-md",children:[a.jsx(o,{variant:"bold",theme:i,className:"text-center",children:m}),n!=null&&n!==""&&a.jsx(o,{variant:"muted",theme:i,className:"text-center",children:n}),s?a.jsx("div",{className:"pt-2",children:s}):null]})}));r.displayName="EmptyState";r.__docgenInfo={description:"Centered empty / zero-results pattern with consistent spacing and typography.",methods:[],displayName:"EmptyState",props:{title:{required:!0,tsType:{name:"string"},description:"Short heading"},description:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Supporting text or custom node"},action:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Primary action (e.g. Button)"},className:{required:!1,tsType:{name:"string"},description:""},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};const R={title:"Suunnittelujarjestelma/Molekyylit/EmptyState",component:r,parameters:{layout:"centered"},tags:["autodocs"]},e={args:{title:"Ei kohteita",description:"Lisää ensimmäinen kohde aloittaaksesi."}},t={args:{title:"Ei hahmoja",description:"Luo ensimmäinen hahmosi."},render:()=>a.jsx(r,{title:"Ei hahmoja",description:"Luo ensimmäinen hahmosi.",action:a.jsx(d,{children:"Luo hahmo"})})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Oletus = () => (
  <EmptyState
    title="Ei kohteita"
    description="Lisää ensimmäinen kohde aloittaaksesi."
  />
);
`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Toiminnolla = () => (
  <EmptyState
    title="Ei hahmoja"
    description="Luo ensimmäinen hahmosi."
    action={<Button>Luo hahmo</Button>}
  />
);
`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Ei kohteita",
    description: "Lisää ensimmäinen kohde aloittaaksesi."
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Ei hahmoja",
    description: "Luo ensimmäinen hahmosi."
  },
  render: () => <EmptyState title="Ei hahmoja" description="Luo ensimmäinen hahmosi." action={<Button>Luo hahmo</Button>} />
}`,...t.parameters?.docs?.source}}};const L=["Oletus","Toiminnolla"];export{e as Oletus,t as Toiminnolla,L as __namedExportsOrder,R as default};
