import{j as h}from"./jsx-runtime-u17CrQMm.js";import{r as l}from"./iframe-BIqWFfWk.js";import{S as u}from"./Switch-DTSc0T2F.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldDescription-B-IUI0Ww.js";import"./utils-Cybe0lA3.js";import"./FieldError-BNdiUCXb.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./useObscuredGlitch-CeMxNpW3.js";const f={title:"Suunnittelujarjestelma/Molekyylit/Switch",component:u,parameters:{layout:"centered"},tags:["autodocs"]},e={args:{label:"Ilmoitukset"},render:c=>{const[o,i]=l.useState(!1);return h.jsx(u,{...c,checked:o,onChange:d=>i(d.target.checked)})}},s={args:{label:"Pimeä tila",description:"Vähentää silmien rasitusta hämärässä ympäristössä."},render:c=>{const[o,i]=l.useState(!1);return h.jsx(u,{...c,checked:o,onChange:d=>i(d.target.checked)})}},t={args:{label:"Aktiivinen",description:"Tämä asetus on käytössä."},render:c=>{const[o,i]=l.useState(!0);return h.jsx(u,{...c,checked:o,onChange:d=>i(d.target.checked)})}},a={args:{label:"Lukittu asetus",description:"Tätä ei voi muuttaa.",disabled:!0,checked:!0}},r={name:"Piilotettu",args:{label:"Salainen asetus",description:"Ei näkyvissä oleva kytkin.",obscured:!0}},n={args:{label:"Suoratoistolupa",description:"Salli automaattinen suoratoisto pelisessioissa.",error:"Asetus vaatii tilin vahvistamisen ennen kuin se voidaan ottaa käyttöön."},render:c=>{const[o,i]=l.useState(!1);return h.jsx(u,{...c,checked:o,onChange:d=>i(d.target.checked)})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Switch
      label="Ilmoitukset"
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};
`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const WithDescription = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Switch
      label="Pimeä tila"
      description="Vähentää silmien rasitusta hämärässä ympäristössä."
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};
`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Checked = () => {
  const [checked, setChecked] = useState(true);

  return (
    <Switch
      label="Aktiivinen"
      description="Tämä asetus on käytössä."
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};
`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Disabled = () => (
  <Switch
    label="Lukittu asetus"
    description="Tätä ei voi muuttaa."
    disabled
    checked
  />
);
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Obscured = () => (
  <Switch
    label="Salainen asetus"
    description="Ei näkyvissä oleva kytkin."
    obscured
  />
);
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Virheellinen = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Switch
      label="Suoratoistolupa"
      description="Salli automaattinen suoratoisto pelisessioissa."
      error="Asetus vaatii tilin vahvistamisen ennen kuin se voidaan ottaa käyttöön."
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};
`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Ilmoitukset"
  },
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Switch {...args} checked={checked} onChange={e => setChecked(e.target.checked)} />;
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pimeä tila",
    description: "Vähentää silmien rasitusta hämärässä ympäristössä."
  },
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Switch {...args} checked={checked} onChange={e => setChecked(e.target.checked)} />;
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Aktiivinen",
    description: "Tämä asetus on käytössä."
  },
  render: args => {
    const [checked, setChecked] = useState(true);
    return <Switch {...args} checked={checked} onChange={e => setChecked(e.target.checked)} />;
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Lukittu asetus",
    description: "Tätä ei voi muuttaa.",
    disabled: true,
    checked: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu",
  args: {
    label: "Salainen asetus",
    description: "Ei näkyvissä oleva kytkin.",
    obscured: true
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Suoratoistolupa",
    description: "Salli automaattinen suoratoisto pelisessioissa.",
    error: "Asetus vaatii tilin vahvistamisen ennen kuin se voidaan ottaa käyttöön."
  },
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Switch {...args} checked={checked} onChange={e => setChecked(e.target.checked)} />;
  }
}`,...n.parameters?.docs?.source}}};const w=["Default","WithDescription","Checked","Disabled","Obscured","Virheellinen"];export{t as Checked,e as Default,a as Disabled,r as Obscured,n as Virheellinen,s as WithDescription,w as __namedExportsOrder,f as default};
