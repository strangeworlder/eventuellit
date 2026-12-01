import{T as o}from"./TextArea-DC_6jyjf.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldError-BNdiUCXb.js";import"./utils-Cybe0lA3.js";import"./FieldLabel-Cxj0SzdE.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./useObscuredGlitch-CeMxNpW3.js";const h={title:"Suunnittelujarjestelma/Molekyylit/TextArea",component:o,parameters:{layout:"centered"},tags:["autodocs"]},a={args:{placeholder:"Kirjoita tähän...",className:"h-32"}},e={args:{label:"Motivaatio",placeholder:"Mikä ajaa hahmoasi eteenpäin?",className:"h-32"}},r={args:{label:"Kuvaus",placeholder:"Kirjoita kuvaus...",error:"Kuvaus on pakollinen.",className:"h-32"}},s={args:{label:"Sisältö (Markdown)",placeholder:`### Otsikko

Kirjoita markdown-sisältöä...`,variant:"monospace",className:"h-64"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Default = () => (
  <TextArea placeholder="Kirjoita tähän..." className="h-32" />
);
`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const WithLabel = () => (
  <TextArea
    label="Motivaatio"
    placeholder="Mikä ajaa hahmoasi eteenpäin?"
    className="h-32"
  />
);
`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const WithError = () => (
  <TextArea
    label="Kuvaus"
    placeholder="Kirjoita kuvaus..."
    error="Kuvaus on pakollinen."
    className="h-32"
  />
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Monospace = () => (
  <TextArea
    label="Sisältö (Markdown)"
    placeholder="### Otsikko\\n\\nKirjoita markdown-sisältöä..."
    variant="monospace"
    className="h-64"
  />
);
`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Kirjoita tähän...",
    className: "h-32"
  }
}`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Motivaatio",
    placeholder: "Mikä ajaa hahmoasi eteenpäin?",
    className: "h-32"
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Kuvaus",
    placeholder: "Kirjoita kuvaus...",
    error: "Kuvaus on pakollinen.",
    className: "h-32"
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Sisältö (Markdown)",
    placeholder: "### Otsikko\\n\\nKirjoita markdown-sisältöä...",
    variant: "monospace",
    className: "h-64"
  }
}`,...s.parameters?.docs?.source}}};const k=["Default","WithLabel","WithError","Monospace"];export{a as Default,s as Monospace,r as WithError,e as WithLabel,k as __namedExportsOrder,h as default};
