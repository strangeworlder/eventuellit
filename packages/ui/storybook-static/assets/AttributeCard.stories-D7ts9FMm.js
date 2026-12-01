import{j as b}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-BIqWFfWk.js";import{A as v,g as p}from"./AttributeCard-CeJmFSc3.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-BtuI7zOG.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Card-BI01hpMb.js";import"./Heading-Blr4uC14.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./DiceIcon-BtUSjqjQ.js";import"./StatBlock-kQcQ_9Tg.js";const D={title:"Suunnittelujarjestelma/Organismit/AttributeCard",component:v,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","accent"]}}},A=u=>{const[t,m]=d.useState(1),[o,i]=d.useState(0),c=15,l=t+o,y=[{name:"fysiikka",label:"Fysiikka",value:t,onAdd:()=>l<c&&m(t+1),onRemove:()=>t>0&&m(t-1),canAdd:l<c,canRemove:t>0},{name:"nopeus",label:"Nopeus",value:o,onAdd:()=>l<c&&i(o+1),onRemove:()=>o>0&&i(o-1),canAdd:l<c,canRemove:o>0}];return b.jsx(v,{...u,subAttributes:y,score:8+p(t)+p(o)})},e={args:{label:"Keho",score:10,subAttributes:[{name:"fysiikka",label:"Fysiikka",value:1,canRemove:!0,canAdd:!0},{name:"nopeus",label:"Nopeus",value:0,canRemove:!1,canAdd:!0}]}},a={args:{variant:"surface",label:"Keho",score:10,subAttributes:[{name:"fysiikka",label:"Fysiikka",value:1,canRemove:!0,canAdd:!0},{name:"nopeus",label:"Nopeus",value:0,canRemove:!1,canAdd:!0}]}},n={args:{variant:"outline",label:"Mieli",score:8,subAttributes:[{name:"ymmarrys",label:"Ymmärrys",value:0,canRemove:!1,canAdd:!0},{name:"persoona",label:"Persoona",value:0,canRemove:!1,canAdd:!0}]}},r={args:{variant:"highlight",label:"Terä",score:12,subAttributes:[{name:"nakemys",label:"Näkemys",value:2,canRemove:!0,canAdd:!1},{name:"napparyys",label:"Näppäryys",value:0,canRemove:!1,canAdd:!0}]}},s={render:u=>b.jsx(A,{...u}),args:{label:"Keho"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => (
  <AttributeCard
    label="Keho"
    score={10}
    subAttributes={[
      {
        name: "fysiikka",
        label: "Fysiikka",
        value: 1,
        canRemove: true,
        canAdd: true,
      },
      {
        name: "nopeus",
        label: "Nopeus",
        value: 0,
        canRemove: false,
        canAdd: true,
      },
    ]}
  />
);
`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Primary = () => (
  <AttributeCard
    variant="surface"
    label="Keho"
    score={10}
    subAttributes={[
      {
        name: "fysiikka",
        label: "Fysiikka",
        value: 1,
        canRemove: true,
        canAdd: true,
      },
      {
        name: "nopeus",
        label: "Nopeus",
        value: 0,
        canRemove: false,
        canAdd: true,
      },
    ]}
  />
);
`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Secondary = () => (
  <AttributeCard
    variant="outline"
    label="Mieli"
    score={8}
    subAttributes={[
      {
        name: "ymmarrys",
        label: "Ymmärrys",
        value: 0,
        canRemove: false,
        canAdd: true,
      },
      {
        name: "persoona",
        label: "Persoona",
        value: 0,
        canRemove: false,
        canAdd: true,
      },
    ]}
  />
);
`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Accent = () => (
  <AttributeCard
    variant="highlight"
    label="Terä"
    score={12}
    subAttributes={[
      {
        name: "nakemys",
        label: "Näkemys",
        value: 2,
        canRemove: true,
        canAdd: false,
      },
      {
        name: "napparyys",
        label: "Näppäryys",
        value: 0,
        canRemove: false,
        canAdd: true,
      },
    ]}
  />
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Interactive = () => <InteractiveTemplate label="Keho" />;
`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Keho",
    score: 10,
    subAttributes: [{
      name: "fysiikka",
      label: "Fysiikka",
      value: 1,
      canRemove: true,
      canAdd: true
    }, {
      name: "nopeus",
      label: "Nopeus",
      value: 0,
      canRemove: false,
      canAdd: true
    }]
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "surface",
    label: "Keho",
    score: 10,
    subAttributes: [{
      name: "fysiikka",
      label: "Fysiikka",
      value: 1,
      canRemove: true,
      canAdd: true
    }, {
      name: "nopeus",
      label: "Nopeus",
      value: 0,
      canRemove: false,
      canAdd: true
    }]
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline",
    label: "Mieli",
    score: 8,
    subAttributes: [{
      name: "ymmarrys",
      label: "Ymmärrys",
      value: 0,
      canRemove: false,
      canAdd: true
    }, {
      name: "persoona",
      label: "Persoona",
      value: 0,
      canRemove: false,
      canAdd: true
    }]
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "highlight",
    label: "Terä",
    score: 12,
    subAttributes: [{
      name: "nakemys",
      label: "Näkemys",
      value: 2,
      canRemove: true,
      canAdd: false
    }, {
      name: "napparyys",
      label: "Näppäryys",
      value: 0,
      canRemove: false,
      canAdd: true
    }]
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveTemplate {...args} />,
  args: {
    label: "Keho"
  }
}`,...s.parameters?.docs?.source}}};const E=["Default","Primary","Secondary","Accent","Interactive"];export{r as Accent,e as Default,s as Interactive,a as Primary,n as Secondary,E as __namedExportsOrder,D as default};
