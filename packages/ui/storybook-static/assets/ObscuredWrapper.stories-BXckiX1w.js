import{j as e}from"./jsx-runtime-u17CrQMm.js";import{B as n}from"./Button-BtuI7zOG.js";import{a as s,H as l}from"./Heading-Blr4uC14.js";import{I as o}from"./Input-ClRJmq83.js";import{O as i}from"./ObscuredWrapper-DA4NzhZJ.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./FieldError-BNdiUCXb.js";import"./FieldLabel-Cxj0SzdE.js";import"./useObscuredGlitch-CeMxNpW3.js";const P={title:"Suunnittelujarjestelma/Molekyylit/ObscuredWrapper",component:i,argTypes:{revealed:{control:"boolean"}}},a={name:"Piilotettu",args:{revealed:!1},render:t=>e.jsx(s,{children:e.jsx(i,{...t,children:e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{children:"Arkkityyppi"}),e.jsx("p",{className:"text-sm",children:"Valitse hahmosi arkkityyppi alta."}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx(n,{variant:"outline",children:"Ekspertti"}),e.jsx(n,{variant:"outline",children:"Sotilas"})]}),e.jsx(o,{label:"Hahmon nimi",placeholder:"Syötä nimi...",value:"",onChange:()=>{}})]})})})},r={name:"Paljastettu",args:{revealed:!0},render:t=>e.jsx(s,{children:e.jsx(i,{...t,children:e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{children:"Arkkityyppi"}),e.jsx("p",{className:"text-sm",children:"Valitse hahmosi arkkityyppi alta."}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx(n,{variant:"outline",children:"Ekspertti"}),e.jsx(n,{variant:"outline",children:"Sotilas"})]}),e.jsx(o,{label:"Hahmon nimi",placeholder:"Syötä nimi...",value:"",onChange:()=>{}})]})})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Piilotettu = () => (
  <HeadingLevelProvider>
    <ObscuredWrapper revealed={false}>
      <div className="space-y-4">
        <Heading>Arkkityyppi</Heading>
        <p className="text-sm">Valitse hahmosi arkkityyppi alta.</p>
        <div className="flex gap-3">
          <Button variant="outline">Ekspertti</Button>
          <Button variant="outline">Sotilas</Button>
        </div>
        <Input
          label="Hahmon nimi"
          placeholder="Syötä nimi..."
          value=""
          onChange={() => {}}
        />
      </div>
    </ObscuredWrapper>
  </HeadingLevelProvider>
);
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Paljastettu = () => (
  <HeadingLevelProvider>
    <ObscuredWrapper revealed>
      <div className="space-y-4">
        <Heading>Arkkityyppi</Heading>
        <p className="text-sm">Valitse hahmosi arkkityyppi alta.</p>
        <div className="flex gap-3">
          <Button variant="outline">Ekspertti</Button>
          <Button variant="outline">Sotilas</Button>
        </div>
        <Input
          label="Hahmon nimi"
          placeholder="Syötä nimi..."
          value=""
          onChange={() => {}}
        />
      </div>
    </ObscuredWrapper>
  </HeadingLevelProvider>
);
`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu",
  args: {
    revealed: false
  },
  render: args => <HeadingLevelProvider>\r
      <ObscuredWrapper {...args}>\r
        <div className="space-y-4">\r
          <Heading>Arkkityyppi</Heading>\r
          <p className="text-sm">Valitse hahmosi arkkityyppi alta.</p>\r
          <div className="flex gap-3">\r
            <Button variant="outline">Ekspertti</Button>\r
            <Button variant="outline">Sotilas</Button>\r
          </div>\r
          <Input label="Hahmon nimi" placeholder="Syötä nimi..." value="" onChange={() => {}} />\r
        </div>\r
      </ObscuredWrapper>\r
    </HeadingLevelProvider>
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Paljastettu",
  args: {
    revealed: true
  },
  render: args => <HeadingLevelProvider>\r
      <ObscuredWrapper {...args}>\r
        <div className="space-y-4">\r
          <Heading>Arkkityyppi</Heading>\r
          <p className="text-sm">Valitse hahmosi arkkityyppi alta.</p>\r
          <div className="flex gap-3">\r
            <Button variant="outline">Ekspertti</Button>\r
            <Button variant="outline">Sotilas</Button>\r
          </div>\r
          <Input label="Hahmon nimi" placeholder="Syötä nimi..." value="" onChange={() => {}} />\r
        </div>\r
      </ObscuredWrapper>\r
    </HeadingLevelProvider>
}`,...r.parameters?.docs?.source}}};const B=["Piilotettu","Paljastettu"];export{r as Paljastettu,a as Piilotettu,B as __namedExportsOrder,P as default};
