import{j as a}from"./jsx-runtime-u17CrQMm.js";import{C as o}from"./ConsoleButton-BmmUwVlw.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";import"./ObscuredWrapper-DA4NzhZJ.js";const p={title:"Suunnittelujarjestelma/Konsoli/ConsoleButton",component:o,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","outline","danger","ghost"]},size:{control:"select",options:["default","lg","compact"]}}},n={args:{variant:"primary",iconLeft:"dice5",children:"Lukitse ja heitä nopat"}},t={render:()=>a.jsxs("div",{className:"flex flex-wrap items-center gap-3 p-4",children:[a.jsx(o,{variant:"primary",iconLeft:"check",children:"Varaa hytti"}),a.jsx(o,{variant:"secondary",iconLeft:"home",children:"Avaa hytti"}),a.jsx(o,{variant:"outline",iconLeft:"pencil",children:"Muokkaa"}),a.jsx(o,{variant:"danger",children:"Vapauta hytti"}),a.jsx(o,{variant:"ghost",children:"Peruuta"}),a.jsx(o,{variant:"primary",loading:!0,children:"Tallennetaan"})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Perus = () => (
  <ConsoleButton variant="primary" iconLeft="dice5">
    Lukitse ja heitä nopat
  </ConsoleButton>
);
`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Variantit = () => (
  <div className="flex flex-wrap items-center gap-3 p-4">
    <ConsoleButton variant="primary" iconLeft="check">
      Varaa hytti
    </ConsoleButton>
    <ConsoleButton variant="secondary" iconLeft="home">
      Avaa hytti
    </ConsoleButton>
    <ConsoleButton variant="outline" iconLeft="pencil">
      Muokkaa
    </ConsoleButton>
    <ConsoleButton variant="danger">Vapauta hytti</ConsoleButton>
    <ConsoleButton variant="ghost">Peruuta</ConsoleButton>
    <ConsoleButton variant="primary" loading>
      Tallennetaan
    </ConsoleButton>
  </div>
);
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    iconLeft: "dice5",
    children: "Lukitse ja heitä nopat"
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3 p-4">\r
      <ConsoleButton variant="primary" iconLeft="check">\r
        Varaa hytti\r
      </ConsoleButton>\r
      <ConsoleButton variant="secondary" iconLeft="home">\r
        Avaa hytti\r
      </ConsoleButton>\r
      <ConsoleButton variant="outline" iconLeft="pencil">\r
        Muokkaa\r
      </ConsoleButton>\r
      <ConsoleButton variant="danger">Vapauta hytti</ConsoleButton>\r
      <ConsoleButton variant="ghost">Peruuta</ConsoleButton>\r
      <ConsoleButton variant="primary" loading>\r
        Tallennetaan\r
      </ConsoleButton>\r
    </div>
}`,...t.parameters?.docs?.source}}};const m=["Perus","Variantit"];export{n as Perus,t as Variantit,m as __namedExportsOrder,p as default};
