import{j as r}from"./jsx-runtime-u17CrQMm.js";import{U as o}from"./UrgencyIndicator-D-nBXaSA.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";const l={title:"Suunnittelujarjestelma/Atomit/UrgencyIndicator",component:o,tags:["autodocs"],argTypes:{urgency:{control:"select",options:["kriittinen","normaali","joustava"]},size:{control:"select",options:["default","compact"]}}},e={name:"Aikakriittinen",args:{urgency:"kriittinen"}},a={args:{urgency:"normaali"}},n={args:{urgency:"joustava"}},c={args:{urgency:"kriittinen",size:"compact"}},s={render:()=>r.jsxs("div",{className:"flex flex-col gap-4 p-4",children:[r.jsxs("div",{className:"flex flex-wrap gap-3",children:[r.jsx(o,{urgency:"kriittinen"}),r.jsx(o,{urgency:"normaali"}),r.jsx(o,{urgency:"joustava"})]}),r.jsxs("div",{className:"flex flex-wrap gap-3",children:[r.jsx(o,{urgency:"kriittinen",size:"compact"}),r.jsx(o,{urgency:"normaali",size:"compact"}),r.jsx(o,{urgency:"joustava",size:"compact"})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Kriittinen = () => <UrgencyIndicator urgency="kriittinen" />;
`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Normaali = () => <UrgencyIndicator urgency="normaali" />;
`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Joustava = () => <UrgencyIndicator urgency="joustava" />;
`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const Kompakti = () => <UrgencyIndicator urgency="kriittinen" size="compact" />;
`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const KaikkiTasot = () => (
  <div className="flex flex-col gap-4 p-4">
    <div className="flex flex-wrap gap-3">
      <UrgencyIndicator urgency="kriittinen" />
      <UrgencyIndicator urgency="normaali" />
      <UrgencyIndicator urgency="joustava" />
    </div>
    <div className="flex flex-wrap gap-3">
      <UrgencyIndicator urgency="kriittinen" size="compact" />
      <UrgencyIndicator urgency="normaali" size="compact" />
      <UrgencyIndicator urgency="joustava" size="compact" />
    </div>
  </div>
);
`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Aikakriittinen",
  args: {
    urgency: "kriittinen"
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    urgency: "normaali"
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    urgency: "joustava"
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    urgency: "kriittinen",
    size: "compact"
  }
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4 p-4">\r
      <div className="flex flex-wrap gap-3">\r
        <UrgencyIndicator urgency="kriittinen" />\r
        <UrgencyIndicator urgency="normaali" />\r
        <UrgencyIndicator urgency="joustava" />\r
      </div>\r
      <div className="flex flex-wrap gap-3">\r
        <UrgencyIndicator urgency="kriittinen" size="compact" />\r
        <UrgencyIndicator urgency="normaali" size="compact" />\r
        <UrgencyIndicator urgency="joustava" size="compact" />\r
      </div>\r
    </div>
}`,...s.parameters?.docs?.source}}};const y=["Kriittinen","Normaali","Joustava","Kompakti","KaikkiTasot"];export{n as Joustava,s as KaikkiTasot,c as Kompakti,e as Kriittinen,a as Normaali,y as __namedExportsOrder,l as default};
