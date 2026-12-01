import{j as i}from"./jsx-runtime-u17CrQMm.js";import{R as m}from"./iframe-BIqWFfWk.js";import{c as u}from"./utils-Cybe0lA3.js";/* empty css               */import"./preload-helper-PPVm8Dsz.js";const t=m.forwardRef(({className:r,message:l,size:s="default",layout:o="inline",...n},d)=>i.jsx("div",{ref:d,className:u("text-[var(--theme-primary)] animate-pulse uppercase tracking-widest font-black",{"text-xl":s==="default","text-2xl":s==="large","p-8":o==="padded"},r),...n,children:l}));t.displayName="LoadingState";t.__docgenInfo={description:`Standardized full-area loading label for async states across applications.
Use for full-page or full-section loading. For inline element placeholders use Skeleton.

@summary full-area loading label with pulse animation; for element-level placeholders use Skeleton`,methods:[],displayName:"LoadingState",props:{message:{required:!0,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:'"default" | "large"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"large"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},layout:{required:!1,tsType:{name:"union",raw:'"inline" | "padded"',elements:[{name:"literal",value:'"inline"'},{name:"literal",value:'"padded"'}]},description:"",defaultValue:{value:'"inline"',computed:!1}}}};const y={title:"Suunnittelujarjestelma/Atomit/LoadingState",component:t,parameters:{layout:"centered"},args:{message:"Ladataan tietoja...",size:"default",layout:"inline"}},e={},a={args:{message:"Ladataan hahmoa...",size:"large",layout:"padded"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Oletus = () => (
  <LoadingState message="Ladataan tietoja..." size="default" layout="inline" />
);
`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Pehmustettu = () => (
  <LoadingState message="Ladataan hahmoa..." size="large" layout="padded" />
);
`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    message: "Ladataan hahmoa...",
    size: "large",
    layout: "padded"
  }
}`,...a.parameters?.docs?.source}}};const S=["Oletus","Pehmustettu"];export{e as Oletus,a as Pehmustettu,S as __namedExportsOrder,y as default};
