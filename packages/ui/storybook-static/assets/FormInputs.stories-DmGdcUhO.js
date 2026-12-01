import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-BIqWFfWk.js";import{C as r}from"./Checkbox-CNInnkER.js";import{I as l}from"./Input-ClRJmq83.js";import{R as i,a}from"./RadioGroup-BZxmnKPW.js";import{S as o}from"./Select-Dv1A8LZI.js";import{S as s}from"./Switch-DTSc0T2F.js";import{T as n}from"./TextArea-DC_6jyjf.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldDescription-B-IUI0Ww.js";import"./utils-Cybe0lA3.js";import"./FieldError-BNdiUCXb.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./useObscuredGlitch-CeMxNpW3.js";import"./FieldLabel-Cxj0SzdE.js";const A={title:"Suunnittelujarjestelma/Molekyylit/FormInputs",parameters:{layout:"padded"}},t={tags:["!manifest"],render:()=>{const[c,h]=d.useState("expert"),[u,p]=d.useState(!1);return e.jsxs("div",{className:"max-w-2xl mx-auto space-y-8",children:[e.jsx("h2",{className:"text-2xl font-heading font-bold mb-6",children:"Lomake-elementit"}),e.jsx("section",{children:e.jsx(l,{label:"Tekstikenttä",placeholder:"Kirjoita tähän..."})}),e.jsx("section",{children:e.jsx(n,{label:"Tekstialue",placeholder:"Pidempi teksti...",className:"h-24"})}),e.jsx("section",{children:e.jsx(n,{label:"Koodieditori",placeholder:"### Markdown...",variant:"monospace",className:"h-24"})}),e.jsx("section",{children:e.jsx(o,{label:"Pudotusvalikko",placeholder:"Valitse...",options:[{value:"a",label:"Vaihtoehto A"},{value:"b",label:"Vaihtoehto B"},{value:"c",label:"Vaihtoehto C"}]})}),e.jsx("section",{children:e.jsx(r,{label:"Valintaruutu",description:"Valinnallinen kuvaus valintaruudulle."})}),e.jsx("section",{children:e.jsxs(i,{name:"showcase-radio",label:"Radiopainikkeet",value:c,onValueChange:h,children:[e.jsx(a,{value:"expert",label:"Vaihtoehto 1",description:"Ensimmäinen vaihtoehto."}),e.jsx(a,{value:"soldier",label:"Vaihtoehto 2",description:"Toinen vaihtoehto."}),e.jsx(a,{value:"monk",label:"Estetty",disabled:!0})]})}),e.jsx("section",{children:e.jsx(s,{label:"Kytkin",description:"Päälle tai pois.",checked:u,onChange:m=>p(m.target.checked)})}),e.jsxs("div",{className:"border-t-2 border-[var(--theme-secondary)]/20 pt-8 mt-8",children:[e.jsx("h3",{className:"text-lg font-heading font-bold mb-4 text-[var(--theme-accent)]",children:"Virhetilat"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(l,{label:"Virheellinen",error:"Kenttä on pakollinen."}),e.jsx(n,{label:"Virheellinen",error:"Kenttä on pakollinen.",className:"h-16"}),e.jsx(o,{label:"Virheellinen",error:"Valinta on pakollinen.",options:[{value:"a",label:"A"}]}),e.jsx(r,{label:"Virheellinen",error:"Hyväksy ehdot."}),e.jsxs(i,{name:"error-radio",label:"Virheellinen",error:"Valinta puuttuu.",children:[e.jsx(a,{value:"a",label:"A"}),e.jsx(a,{value:"b",label:"B"})]}),e.jsx(s,{label:"Virheellinen",error:"Asetus vaaditaan."})]})]}),e.jsxs("div",{className:"border-t-2 border-[var(--theme-secondary)]/20 pt-8 mt-8",children:[e.jsx("h3",{className:"text-lg font-heading font-bold mb-4 text-[var(--theme-secondary)]",children:"Piilotettu"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(l,{label:"Tekstikenttä",placeholder:"Ei näkyvissä...",obscured:!0}),e.jsx(n,{label:"Tekstialue",placeholder:"Pidempi teksti...",className:"h-24",obscured:!0}),e.jsx(o,{label:"Pudotusvalikko",options:[{value:"a",label:"Vaihtoehto A"},{value:"b",label:"Vaihtoehto B"}],obscured:!0}),e.jsx(r,{label:"Valintaruutu",description:"Valinnallinen kuvaus.",obscured:!0}),e.jsxs(i,{name:"obscured-radio",label:"Radiopainikkeet",obscured:!0,children:[e.jsx(a,{value:"a",label:"Vaihtoehto 1",description:"Ensimmäinen."}),e.jsx(a,{value:"b",label:"Vaihtoehto 2",description:"Toinen."})]}),e.jsx(s,{label:"Kytkin",description:"Ei näkyvissä.",obscured:!0})]})]})]})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  render: () => {
    const [radioValue, setRadioValue] = useState("expert");
    const [switchChecked, setSwitchChecked] = useState(false);
    return <div className="max-w-2xl mx-auto space-y-8">\r
        <h2 className="text-2xl font-heading font-bold mb-6">Lomake-elementit</h2>\r
\r
        {/* Input */}\r
        <section>\r
          <Input label="Tekstikenttä" placeholder="Kirjoita tähän..." />\r
        </section>\r
\r
        {/* TextArea */}\r
        <section>\r
          <TextArea label="Tekstialue" placeholder="Pidempi teksti..." className="h-24" />\r
        </section>\r
\r
        {/* TextArea monospace */}\r
        <section>\r
          <TextArea label="Koodieditori" placeholder="### Markdown..." variant="monospace" className="h-24" />\r
        </section>\r
\r
        {/* Select */}\r
        <section>\r
          <Select label="Pudotusvalikko" placeholder="Valitse..." options={[{
          value: "a",
          label: "Vaihtoehto A"
        }, {
          value: "b",
          label: "Vaihtoehto B"
        }, {
          value: "c",
          label: "Vaihtoehto C"
        }]} />\r
        </section>\r
\r
        {/* Checkbox */}\r
        <section>\r
          <Checkbox label="Valintaruutu" description="Valinnallinen kuvaus valintaruudulle." />\r
        </section>\r
\r
        {/* RadioGroup */}\r
        <section>\r
          <RadioGroup name="showcase-radio" label="Radiopainikkeet" value={radioValue} onValueChange={setRadioValue}>\r
            <RadioGroupItem value="expert" label="Vaihtoehto 1" description="Ensimmäinen vaihtoehto." />\r
            <RadioGroupItem value="soldier" label="Vaihtoehto 2" description="Toinen vaihtoehto." />\r
            <RadioGroupItem value="monk" label="Estetty" disabled />\r
          </RadioGroup>\r
        </section>\r
\r
        {/* Switch */}\r
        <section>\r
          <Switch label="Kytkin" description="Päälle tai pois." checked={switchChecked} onChange={e => setSwitchChecked(e.target.checked)} />\r
        </section>\r
\r
        {/* Error states */}\r
        <div className="border-t-2 border-[var(--theme-secondary)]/20 pt-8 mt-8">\r
          <h3 className="text-lg font-heading font-bold mb-4 text-[var(--theme-accent)]">\r
            Virhetilat\r
          </h3>\r
          <div className="space-y-6">\r
            <Input label="Virheellinen" error="Kenttä on pakollinen." />\r
            <TextArea label="Virheellinen" error="Kenttä on pakollinen." className="h-16" />\r
            <Select label="Virheellinen" error="Valinta on pakollinen." options={[{
            value: "a",
            label: "A"
          }]} />\r
            <Checkbox label="Virheellinen" error="Hyväksy ehdot." />\r
            <RadioGroup name="error-radio" label="Virheellinen" error="Valinta puuttuu.">\r
              <RadioGroupItem value="a" label="A" />\r
              <RadioGroupItem value="b" label="B" />\r
            </RadioGroup>\r
            <Switch label="Virheellinen" error="Asetus vaaditaan." />\r
          </div>\r
        </div>\r
        {/* Obscured states */}\r
        <div className="border-t-2 border-[var(--theme-secondary)]/20 pt-8 mt-8">\r
          <h3 className="text-lg font-heading font-bold mb-4 text-[var(--theme-secondary)]">\r
            Piilotettu\r
          </h3>\r
          <div className="space-y-6">\r
            <Input label="Tekstikenttä" placeholder="Ei näkyvissä..." obscured />\r
            <TextArea label="Tekstialue" placeholder="Pidempi teksti..." className="h-24" obscured />\r
            <Select label="Pudotusvalikko" options={[{
            value: "a",
            label: "Vaihtoehto A"
          }, {
            value: "b",
            label: "Vaihtoehto B"
          }]} obscured />\r
            <Checkbox label="Valintaruutu" description="Valinnallinen kuvaus." obscured />\r
            <RadioGroup name="obscured-radio" label="Radiopainikkeet" obscured>\r
              <RadioGroupItem value="a" label="Vaihtoehto 1" description="Ensimmäinen." />\r
              <RadioGroupItem value="b" label="Vaihtoehto 2" description="Toinen." />\r
            </RadioGroup>\r
            <Switch label="Kytkin" description="Ei näkyvissä." obscured />\r
          </div>\r
        </div>\r
      </div>;
  }
}`,...t.parameters?.docs?.source},description:{story:`Showcase of all form input components rendered side-by-side\r
for visual harmony verification.`,...t.parameters?.docs?.description}}};const G=["Kaikki"];export{t as Kaikki,G as __namedExportsOrder,A as default};
