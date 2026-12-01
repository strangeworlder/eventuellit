import{j as i}from"./jsx-runtime-u17CrQMm.js";import{I as l}from"./Input-ClRJmq83.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldError-BNdiUCXb.js";import"./utils-Cybe0lA3.js";import"./FieldLabel-Cxj0SzdE.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./useObscuredGlitch-CeMxNpW3.js";const S={title:"Suunnittelujarjestelma/Molekyylit/Input",component:l,parameters:{layout:"centered"},tags:["autodocs"]},e={args:{placeholder:"Kirjoita tähän..."}},r={args:{label:"Hahmon Nimi",placeholder:"Esim. Kaelen"}},a={args:{label:"Koodi",placeholder:"Syötä koodi",error:"Koodi on virheellinen."}},o={name:"Piilotettu",args:{label:"Salainen kenttä",placeholder:"Ei näkyvissä...",obscured:!0}},s={name:"Tiivis (GM-työkalut)",args:{size:"compact",placeholder:"Kirjoita tähän..."}},t={name:"Tiivis, otsikolla",args:{size:"compact",label:"Nimi",placeholder:"Esim. Kaelen"}},c={name:"Tiivis, virheellä",args:{size:"compact",label:"Koodi",placeholder:"Syötä koodi",error:"Koodi on virheellinen."}},n={name:"Tiivis vs. oletus",tags:["!manifest"],render:()=>i.jsxs("div",{className:"flex flex-col gap-6 w-72",children:[i.jsx(l,{placeholder:"Oletus",label:"Oletus"}),i.jsx(l,{size:"compact",placeholder:"Tiivis",label:"Tiivis"})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => <Input placeholder="Kirjoita tähän..." />;
`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const WithLabel = () => (
  <Input label="Hahmon Nimi" placeholder="Esim. Kaelen" />
);
`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const WithError = () => (
  <Input
    label="Koodi"
    placeholder="Syötä koodi"
    error="Koodi on virheellinen."
  />
);
`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Obscured = () => (
  <Input label="Salainen kenttä" placeholder="Ei näkyvissä..." obscured />
);
`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Compact = () => <Input size="compact" placeholder="Kirjoita tähän..." />;
`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const CompactWithLabel = () => (
  <Input size="compact" label="Nimi" placeholder="Esim. Kaelen" />
);
`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const CompactWithError = () => (
  <Input
    size="compact"
    label="Koodi"
    placeholder="Syötä koodi"
    error="Koodi on virheellinen."
  />
);
`,...c.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const CompactVsDefault = () => (
  <div className="flex flex-col gap-6 w-72">
    <Input placeholder="Oletus" label="Oletus" />
    <Input size="compact" placeholder="Tiivis" label="Tiivis" />
  </div>
);
`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Kirjoita tähän..."
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Hahmon Nimi",
    placeholder: "Esim. Kaelen"
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Koodi",
    placeholder: "Syötä koodi",
    error: "Koodi on virheellinen."
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu",
  args: {
    label: "Salainen kenttä",
    placeholder: "Ei näkyvissä...",
    obscured: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Tiivis (GM-työkalut)",
  args: {
    size: "compact",
    placeholder: "Kirjoita tähän..."
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Tiivis, otsikolla",
  args: {
    size: "compact",
    label: "Nimi",
    placeholder: "Esim. Kaelen"
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Tiivis, virheellä",
  args: {
    size: "compact",
    label: "Koodi",
    placeholder: "Syötä koodi",
    error: "Koodi on virheellinen."
  }
}`,...c.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Tiivis vs. oletus",
  tags: ["!manifest"],
  render: () => <div className="flex flex-col gap-6 w-72">\r
      <Input placeholder="Oletus" label="Oletus" />\r
      <Input size="compact" placeholder="Tiivis" label="Tiivis" />\r
    </div>
}`,...n.parameters?.docs?.source}}};const f=["Default","WithLabel","WithError","Obscured","Compact","CompactWithLabel","CompactWithError","CompactVsDefault"];export{s as Compact,n as CompactVsDefault,c as CompactWithError,t as CompactWithLabel,e as Default,o as Obscured,a as WithError,r as WithLabel,f as __namedExportsOrder,S as default};
