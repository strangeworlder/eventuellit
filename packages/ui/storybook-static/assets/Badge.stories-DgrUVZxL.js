import{j as o}from"./jsx-runtime-u17CrQMm.js";import{B as c}from"./Badge-Bxem0tgE.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";const v={title:"Suunnittelujarjestelma/Atomit/Badge",component:c,tags:["autodocs"],argTypes:{variant:{control:"select",options:["solid","outline","highlight","highlight-solid","ghost"]},theme:{control:"select",options:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},e={args:{variant:"solid",children:"Tervetuloa seikkailuun",icon:"sparkles"}},a={args:{variant:"outline",children:"Sääntökirja",icon:"rulebook"}},r={args:{variant:"highlight",children:"Hahmopaja",icon:"player-character"}},s={args:{variant:"outline",children:"Päivitys saatavilla"}},n={args:{variant:"highlight-solid",children:"Aktiivinen"}},t={args:{variant:"ghost",children:"Vierailija",icon:"user-circle"}},i={render:d=>o.jsxs("div",{className:"flex flex-col gap-4 p-4",children:[o.jsxs("div",{className:"flex gap-2","data-theme":"base",children:[o.jsx(c,{...d,theme:"base",children:"Perusteema"}),o.jsx(c,{...d,theme:"inverted",children:"Käänteinen teema"})]}),o.jsxs("div",{className:"flex gap-2","data-theme":"primary-dark",children:[o.jsx(c,{...d,theme:"primary-dark",children:"Tumma pääteema"}),o.jsx(c,{...d,theme:"secondary-dark",children:"Tumma sivuteema"})]})]}),args:{variant:"solid",icon:"sparkles"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Haamu = () => (
  <Badge variant="ghost" icon="user-circle">
    Vierailija
  </Badge>
);
`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const WithDifferentThemes = () => (
  <div className="flex flex-col gap-4 p-4">
    <div className="flex gap-2" data-theme="base">
      <Badge variant="solid" icon="sparkles" theme="base">
        Perusteema
      </Badge>
      <Badge variant="solid" icon="sparkles" theme="inverted">
        Käänteinen teema
      </Badge>
    </div>
    <div className="flex gap-2" data-theme="primary-dark">
      <Badge variant="solid" icon="sparkles" theme="primary-dark">
        Tumma pääteema
      </Badge>
      <Badge variant="solid" icon="sparkles" theme="secondary-dark">
        Tumma sivuteema
      </Badge>
    </div>
  </div>
);
`,...i.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Primary = () => (
  <Badge variant="solid" icon="sparkles">
    Tervetuloa seikkailuun
  </Badge>
);
`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Secondary = () => (
  <Badge variant="outline" icon="rulebook">
    Sääntökirja
  </Badge>
);
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Accent = () => (
  <Badge variant="highlight" icon="player-character">
    Hahmopaja
  </Badge>
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Outline = () => <Badge variant="outline">Päivitys saatavilla</Badge>;
`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const AccentSolid = () => <Badge variant="highlight-solid">Aktiivinen</Badge>;
`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "solid",
    children: "Tervetuloa seikkailuun",
    icon: "sparkles"
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline",
    children: "Sääntökirja",
    icon: "rulebook"
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "highlight",
    children: "Hahmopaja",
    icon: "player-character"
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline",
    children: "Päivitys saatavilla"
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "highlight-solid",
    children: "Aktiivinen"
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost",
    children: "Vierailija",
    icon: "user-circle"
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="flex flex-col gap-4 p-4">\r
      <div className="flex gap-2" data-theme="base">\r
        <Badge {...args} theme="base">\r
          Perusteema\r
        </Badge>\r
        <Badge {...args} theme="inverted">\r
          Käänteinen teema\r
        </Badge>\r
      </div>\r
      <div className="flex gap-2" data-theme="primary-dark">\r
        <Badge {...args} theme="primary-dark">\r
          Tumma pääteema\r
        </Badge>\r
        <Badge {...args} theme="secondary-dark">\r
          Tumma sivuteema\r
        </Badge>\r
      </div>\r
    </div>,
  args: {
    variant: "solid",
    icon: "sparkles"
  }
}`,...i.parameters?.docs?.source}}};const k=["Primary","Secondary","Accent","Outline","AccentSolid","Haamu","WithDifferentThemes"];export{r as Accent,n as AccentSolid,t as Haamu,s as Outline,e as Primary,a as Secondary,i as WithDifferentThemes,k as __namedExportsOrder,v as default};
