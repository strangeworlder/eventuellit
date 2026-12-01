import{C as n}from"./Checkbox-CNInnkER.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldDescription-B-IUI0Ww.js";import"./utils-Cybe0lA3.js";import"./FieldError-BNdiUCXb.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./useObscuredGlitch-CeMxNpW3.js";const v={title:"Suunnittelujarjestelma/Molekyylit/Checkbox",component:n,parameters:{layout:"centered"},tags:["autodocs"]},e={args:{label:"Hyväksy ehdot"}},s={args:{label:"Muista minut",description:"Pidä kirjautuminen voimassa 30 päivää."}},a={args:{label:"Aktiivinen",description:"Tämä asetus on käytössä.",defaultChecked:!0}},r={args:{label:"Hyväksy ehdot",error:"Sinun on hyväksyttävä ehdot jatkaaksesi."}},t={args:{label:"Estetty valinta",description:"Tätä ei voi muuttaa.",disabled:!0,defaultChecked:!0}},o={name:"Piilotettu",args:{label:"Salainen valinta",description:"Ei näkyvissä oleva asetus.",obscured:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => <Checkbox label="Hyväksy ehdot" />;
`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const WithDescription = () => (
  <Checkbox
    label="Muista minut"
    description="Pidä kirjautuminen voimassa 30 päivää."
  />
);
`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Checked = () => (
  <Checkbox
    label="Aktiivinen"
    description="Tämä asetus on käytössä."
    defaultChecked
  />
);
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const WithError = () => (
  <Checkbox
    label="Hyväksy ehdot"
    error="Sinun on hyväksyttävä ehdot jatkaaksesi."
  />
);
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Disabled = () => (
  <Checkbox
    label="Estetty valinta"
    description="Tätä ei voi muuttaa."
    disabled
    defaultChecked
  />
);
`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Obscured = () => (
  <Checkbox
    label="Salainen valinta"
    description="Ei näkyvissä oleva asetus."
    obscured
  />
);
`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Hyväksy ehdot"
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Muista minut",
    description: "Pidä kirjautuminen voimassa 30 päivää."
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Aktiivinen",
    description: "Tämä asetus on käytössä.",
    defaultChecked: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Hyväksy ehdot",
    error: "Sinun on hyväksyttävä ehdot jatkaaksesi."
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Estetty valinta",
    description: "Tätä ei voi muuttaa.",
    disabled: true,
    defaultChecked: true
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu",
  args: {
    label: "Salainen valinta",
    description: "Ei näkyvissä oleva asetus.",
    obscured: true
  }
}`,...o.parameters?.docs?.source}}};const h=["Default","WithDescription","Checked","WithError","Disabled","Obscured"];export{a as Checked,e as Default,t as Disabled,o as Obscured,s as WithDescription,r as WithError,h as __namedExportsOrder,v as default};
