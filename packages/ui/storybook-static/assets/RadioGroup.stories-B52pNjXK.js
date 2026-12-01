import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as p}from"./iframe-BIqWFfWk.js";import{R as d,a}from"./RadioGroup-BZxmnKPW.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldDescription-B-IUI0Ww.js";import"./utils-Cybe0lA3.js";import"./FieldError-BNdiUCXb.js";import"./FieldLabel-Cxj0SzdE.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./useObscuredGlitch-CeMxNpW3.js";const g={title:"Suunnittelujarjestelma/Molekyylit/RadioGroup",component:d,parameters:{layout:"centered"},tags:["autodocs"]},r={args:{name:"archetype",label:"Arkkityyppi"},render:n=>{const[l,u]=p.useState("expert");return e.jsxs(d,{...n,value:l,onValueChange:u,children:[e.jsx(a,{value:"expert",label:"Ekspertti",description:"Sisu: 3n6, Taidot: 3"}),e.jsx(a,{value:"soldier",label:"Sotilas",description:"Sisu: 3n8, Taidot: 2"}),e.jsx(a,{value:"monk",label:"Munkki",description:"Sisu: 3n4, Taidot: 2",disabled:!0})]})}},o={args:{name:"sex",label:"Sukupuoli",orientation:"horizontal"},render:n=>{const[l,u]=p.useState("none");return e.jsxs(d,{...n,value:l,onValueChange:u,children:[e.jsx(a,{value:"male",label:"Mies"}),e.jsx(a,{value:"female",label:"Nainen"}),e.jsx(a,{value:"non-binary",label:"Ei-binäärinen"}),e.jsx(a,{value:"none",label:"Ei määritelty"})]})}},t={args:{name:"status",label:"Tila",error:"Valinta on pakollinen."},render:n=>{const[l,u]=p.useState(void 0);return e.jsxs(d,{...n,value:l,onValueChange:u,children:[e.jsx(a,{value:"active",label:"Aktiivinen"}),e.jsx(a,{value:"planned",label:"Tulossa"}),e.jsx(a,{value:"completed",label:"Arkistoitu"})]})}},i={name:"Piilotettu (koko ryhmä)",args:{name:"obscured-radio",label:"Salainen valinta",obscured:!0},render:n=>e.jsxs(d,{...n,children:[e.jsx(a,{value:"a",label:"Vaihtoehto A",description:"Ensimmäinen vaihtoehto."}),e.jsx(a,{value:"b",label:"Vaihtoehto B",description:"Toinen vaihtoehto."})]})},s={name:"Piilotettu (yksittäinen)",args:{name:"partial-obscured",label:"Arkkityyppi"},render:n=>{const[l,u]=p.useState("expert");return e.jsxs(d,{...n,value:l,onValueChange:u,children:[e.jsx(a,{value:"expert",label:"Ekspertti",description:"Sisu: 3n6, Taidot: 3"}),e.jsx(a,{value:"soldier",label:"Sotilas",description:"Sisu: 3n8, Taidot: 2"}),e.jsx(a,{value:"monk",label:"Munkki",description:"Sisu: 3n4, Taidot: 2",obscured:!0})]})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Vertical = () => {
  const [value, setValue] = useState("expert");

  return (
    <RadioGroup
      name="archetype"
      label="Arkkityyppi"
      value={value}
      onValueChange={setValue}
    >
      <RadioGroupItem
        value="expert"
        label="Ekspertti"
        description="Sisu: 3n6, Taidot: 3"
      />
      <RadioGroupItem
        value="soldier"
        label="Sotilas"
        description="Sisu: 3n8, Taidot: 2"
      />
      <RadioGroupItem
        value="monk"
        label="Munkki"
        description="Sisu: 3n4, Taidot: 2"
        disabled
      />
    </RadioGroup>
  );
};
`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Horizontal = () => {
  const [value, setValue] = useState("none");

  return (
    <RadioGroup
      name="sex"
      label="Sukupuoli"
      orientation="horizontal"
      value={value}
      onValueChange={setValue}
    >
      <RadioGroupItem value="male" label="Mies" />
      <RadioGroupItem value="female" label="Nainen" />
      <RadioGroupItem value="non-binary" label="Ei-binäärinen" />
      <RadioGroupItem value="none" label="Ei määritelty" />
    </RadioGroup>
  );
};
`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const WithError = () => {
  const [value, setValue] = useState<string | undefined>(undefined);

  return (
    <RadioGroup
      name="status"
      label="Tila"
      error="Valinta on pakollinen."
      value={value}
      onValueChange={setValue}
    >
      <RadioGroupItem value="active" label="Aktiivinen" />
      <RadioGroupItem value="planned" label="Tulossa" />
      <RadioGroupItem value="completed" label="Arkistoitu" />
    </RadioGroup>
  );
};
`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Obscured = () => (
  <RadioGroup name="obscured-radio" label="Salainen valinta" obscured>
    <RadioGroupItem
      value="a"
      label="Vaihtoehto A"
      description="Ensimmäinen vaihtoehto."
    />
    <RadioGroupItem
      value="b"
      label="Vaihtoehto B"
      description="Toinen vaihtoehto."
    />
  </RadioGroup>
);
`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const ObscuredItem = () => {
  const [value, setValue] = useState("expert");

  return (
    <RadioGroup
      name="partial-obscured"
      label="Arkkityyppi"
      value={value}
      onValueChange={setValue}
    >
      <RadioGroupItem
        value="expert"
        label="Ekspertti"
        description="Sisu: 3n6, Taidot: 3"
      />
      <RadioGroupItem
        value="soldier"
        label="Sotilas"
        description="Sisu: 3n8, Taidot: 2"
      />
      <RadioGroupItem
        value="monk"
        label="Munkki"
        description="Sisu: 3n4, Taidot: 2"
        obscured
      />
    </RadioGroup>
  );
};
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: "archetype",
    label: "Arkkityyppi"
  },
  render: args => {
    const [value, setValue] = useState("expert");
    return <RadioGroup {...args} value={value} onValueChange={setValue}>\r
        <RadioGroupItem value="expert" label="Ekspertti" description="Sisu: 3n6, Taidot: 3" />\r
        <RadioGroupItem value="soldier" label="Sotilas" description="Sisu: 3n8, Taidot: 2" />\r
        <RadioGroupItem value="monk" label="Munkki" description="Sisu: 3n4, Taidot: 2" disabled />\r
      </RadioGroup>;
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: "sex",
    label: "Sukupuoli",
    orientation: "horizontal"
  },
  render: args => {
    const [value, setValue] = useState("none");
    return <RadioGroup {...args} value={value} onValueChange={setValue}>\r
        <RadioGroupItem value="male" label="Mies" />\r
        <RadioGroupItem value="female" label="Nainen" />\r
        <RadioGroupItem value="non-binary" label="Ei-binäärinen" />\r
        <RadioGroupItem value="none" label="Ei määritelty" />\r
      </RadioGroup>;
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: "status",
    label: "Tila",
    error: "Valinta on pakollinen."
  },
  render: args => {
    const [value, setValue] = useState<string | undefined>(undefined);
    return <RadioGroup {...args} value={value} onValueChange={setValue}>\r
        <RadioGroupItem value="active" label="Aktiivinen" />\r
        <RadioGroupItem value="planned" label="Tulossa" />\r
        <RadioGroupItem value="completed" label="Arkistoitu" />\r
      </RadioGroup>;
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu (koko ryhmä)",
  args: {
    name: "obscured-radio",
    label: "Salainen valinta",
    obscured: true
  },
  render: args => <RadioGroup {...args}>\r
      <RadioGroupItem value="a" label="Vaihtoehto A" description="Ensimmäinen vaihtoehto." />\r
      <RadioGroupItem value="b" label="Vaihtoehto B" description="Toinen vaihtoehto." />\r
    </RadioGroup>
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu (yksittäinen)",
  args: {
    name: "partial-obscured",
    label: "Arkkityyppi"
  },
  render: args => {
    const [value, setValue] = useState("expert");
    return <RadioGroup {...args} value={value} onValueChange={setValue}>\r
        <RadioGroupItem value="expert" label="Ekspertti" description="Sisu: 3n6, Taidot: 3" />\r
        <RadioGroupItem value="soldier" label="Sotilas" description="Sisu: 3n8, Taidot: 2" />\r
        <RadioGroupItem value="monk" label="Munkki" description="Sisu: 3n4, Taidot: 2" obscured />\r
      </RadioGroup>;
  }
}`,...s.parameters?.docs?.source}}};const x=["Vertical","Horizontal","WithError","Obscured","ObscuredItem"];export{o as Horizontal,i as Obscured,s as ObscuredItem,r as Vertical,t as WithError,x as __namedExportsOrder,g as default};
