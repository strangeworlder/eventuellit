import{j as c}from"./jsx-runtime-u17CrQMm.js";import{S as l}from"./StatBlock-kQcQ_9Tg.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Heading-Blr4uC14.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./Theme-dzNtKhPL.js";const b={title:"Suunnittelujarjestelma/Molekyylit/StatBlock",component:l,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","accent"]},theme:{control:"select",options:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]},value:{control:"number"},maxValue:{control:"number"}}},e={args:{label:"Terveys",value:10,maxValue:20,icon:"zap"}},a={args:{label:"Krediitit",value:15420,icon:"sparkles"}},r={args:{label:"Taso",value:5,icon:"player-character"}},s={args:{label:"Kokemus",value:750,maxValue:1e3,variant:"highlight",icon:"sparkles"}},t={args:{label:"Sisu",value:3,maxValue:6,variant:"surface",icon:"shield"}},n={tags:["!manifest"],args:{label:"Teema",value:0},render:()=>{const m=["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"];return c.jsx("div",{className:"grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-4 min-w-[300px] mobile:min-w-[600px] desktop:min-w-[1000px]",children:m.map(o=>c.jsx(l,{theme:o,label:o,value:Math.floor(Math.random()*50)+10,maxValue:100,icon:"zap"},o))})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => (
  <StatBlock label="Terveys" value={10} maxValue={20} icon="zap" />
);
`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const LargeNumbers = () => (
  <StatBlock label="Krediitit" value={15420} icon="sparkles" />
);
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const WithoutMax = () => (
  <StatBlock label="Taso" value={5} icon="player-character" />
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Accent = () => (
  <StatBlock
    label="Kokemus"
    value={750}
    maxValue={1000}
    variant="highlight"
    icon="sparkles"
  />
);
`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Primary = () => (
  <StatBlock
    label="Sisu"
    value={3}
    maxValue={6}
    variant="surface"
    icon="shield"
  />
);
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const ThemeShowcase = () => {
  const themes = [
    "base",
    "inverted",
    "primary-light",
    "primary-dark",
    "secondary-light",
    "secondary-dark",
    "accent-light",
    "accent-dark",
  ];

  return (
    <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-4 min-w-[300px] mobile:min-w-[600px] desktop:min-w-[1000px]">
      {themes.map((theme) => (
        <StatBlock
          key={theme}
          theme={theme as Theme}
          label={theme}
          value={Math.floor(Math.random() * 50) + 10}
          maxValue={100}
          icon="zap"
        />
      ))}
    </div>
  );
};
`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Terveys",
    value: 10,
    maxValue: 20,
    icon: "zap"
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Krediitit",
    value: 15420,
    icon: "sparkles"
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Taso",
    value: 5,
    icon: "player-character"
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Kokemus",
    value: 750,
    maxValue: 1000,
    variant: "highlight",
    icon: "sparkles"
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Sisu",
    value: 3,
    maxValue: 6,
    variant: "surface",
    icon: "shield"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  args: {
    label: "Teema",
    value: 0
  },
  render: () => {
    const themes = ["base", "inverted", "primary-light", "primary-dark", "secondary-light", "secondary-dark", "accent-light", "accent-dark"];
    return <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-4 min-w-[300px] mobile:min-w-[600px] desktop:min-w-[1000px]">\r
        {themes.map(theme => <StatBlock key={theme} theme={theme as Theme} label={theme} value={Math.floor(Math.random() * 50) + 10} maxValue={100} icon="zap" />)}\r
      </div>;
  }
}`,...n.parameters?.docs?.source}}};const y=["Default","LargeNumbers","WithoutMax","Accent","Primary","ThemeShowcase"];export{s as Accent,e as Default,a as LargeNumbers,t as Primary,n as ThemeShowcase,r as WithoutMax,y as __namedExportsOrder,b as default};
