import{j as e}from"./jsx-runtime-u17CrQMm.js";import{D as s}from"./DiceIcon-BtUSjqjQ.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const D={title:"Suunnittelujarjestelma/Atomit/DiceIcon",component:s,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{faces:{control:"select",options:[4,6,8,10,12,20,"swirl"]},value:{control:"text"},size:{control:"select",options:["sm","md","lg"]},active:{control:"boolean"}}},c={args:{faces:20}},r={args:{faces:6,active:!0}},n={args:{faces:20},render:()=>e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(s,{faces:20,size:"sm"}),e.jsx(s,{faces:20,size:"md"}),e.jsx(s,{faces:20,size:"lg"})]})},o={args:{faces:20},render:()=>e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(s,{faces:4}),e.jsx(s,{faces:6}),e.jsx(s,{faces:8}),e.jsx(s,{faces:10}),e.jsx(s,{faces:12}),e.jsx(s,{faces:20}),e.jsx(s,{faces:"swirl"})]})},i={args:{faces:20,value:14,size:"lg",active:!0}},t={args:{faces:12,value:"K",size:"lg",active:!0}},l={args:{faces:"swirl",size:"lg",active:!0}},m={args:{faces:20},render:()=>e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(s,{faces:20,value:17,size:"lg",hideValue:!1}),e.jsx(s,{faces:20,value:17,size:"lg",hideValue:!0})]})},a={args:{faces:20},render:()=>{const p=[4,6,8,10,12,20,"swirl"];return e.jsxs("div",{className:"flex flex-col gap-6",children:[e.jsx("div",{className:"flex items-center gap-6",children:p.map(d=>e.jsx(s,{faces:d,size:"lg",active:!0},`active-${d}`))}),e.jsx("div",{className:"flex items-center gap-6",children:p.map(d=>e.jsx(s,{faces:d,size:"lg"},`inactive-${d}`))})]})}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const Default = () => <DiceIcon faces={20} />;
`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Active = () => <DiceIcon faces={6} active />;
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Sizes = () => (
  <div className="flex items-center gap-4">
    <DiceIcon faces={20} size="sm" />
    <DiceIcon faces={20} size="md" />
    <DiceIcon faces={20} size="lg" />
  </div>
);
`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Shapes = () => (
  <div className="flex items-center gap-4">
    <DiceIcon faces={4} />
    <DiceIcon faces={6} />
    <DiceIcon faces={8} />
    <DiceIcon faces={10} />
    <DiceIcon faces={12} />
    <DiceIcon faces={20} />
    <DiceIcon faces="swirl" />
  </div>
);
`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const CustomValue = () => <DiceIcon faces={20} value={14} size="lg" active />;
`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const KirjainArvo = () => <DiceIcon faces={12} value="K" size="lg" active />;
`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const Pyorrepyora = () => <DiceIcon faces="swirl" size="lg" active />;
`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const IlmanArvoa = () => (
  <div className="flex items-center gap-4">
    <DiceIcon faces={20} value={17} size="lg" hideValue={false} />
    <DiceIcon faces={20} value={17} size="lg" hideValue />
  </div>
);
`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const KaikkiTilat = () => {
  const allFaces: (4 | 6 | 8 | 10 | 12 | 20 | "swirl")[] = [
    4,
    6,
    8,
    10,
    12,
    20,
    "swirl",
  ];
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-6">
        {allFaces.map((f) => (
          <DiceIcon key={\`active-\${f}\`} faces={f} size="lg" active />
        ))}
      </div>
      <div className="flex items-center gap-6">
        {allFaces.map((f) => (
          <DiceIcon key={\`inactive-\${f}\`} faces={f} size="lg" />
        ))}
      </div>
    </div>
  );
};
`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 20
  }
}`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 6,
    active: true
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 20
  },
  render: () => <div className="flex items-center gap-4">\r
      <DiceIcon faces={20} size="sm" />\r
      <DiceIcon faces={20} size="md" />\r
      <DiceIcon faces={20} size="lg" />\r
    </div>
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 20
  },
  render: () => <div className="flex items-center gap-4">\r
      <DiceIcon faces={4} />\r
      <DiceIcon faces={6} />\r
      <DiceIcon faces={8} />\r
      <DiceIcon faces={10} />\r
      <DiceIcon faces={12} />\r
      <DiceIcon faces={20} />\r
      <DiceIcon faces="swirl" />\r
    </div>
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 20,
    value: 14,
    size: "lg",
    active: true
  }
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 12,
    value: "K",
    size: "lg",
    active: true
  }
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    faces: "swirl",
    size: "lg",
    active: true
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 20
  },
  render: () => <div className="flex items-center gap-4">\r
      <DiceIcon faces={20} value={17} size="lg" hideValue={false} />\r
      <DiceIcon faces={20} value={17} size="lg" hideValue />\r
    </div>
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    faces: 20
  },
  render: () => {
    const allFaces: (4 | 6 | 8 | 10 | 12 | 20 | "swirl")[] = [4, 6, 8, 10, 12, 20, "swirl"];
    return <div className="flex flex-col gap-6">\r
        <div className="flex items-center gap-6">\r
          {allFaces.map(f => <DiceIcon key={\`active-\${f}\`} faces={f} size="lg" active />)}\r
        </div>\r
        <div className="flex items-center gap-6">\r
          {allFaces.map(f => <DiceIcon key={\`inactive-\${f}\`} faces={f} size="lg" />)}\r
        </div>\r
      </div>;
  }
}`,...a.parameters?.docs?.source},description:{story:"All shapes at lg size, active vs inactive side-by-side",...a.parameters?.docs?.description}}};const I=["Default","Active","Sizes","Shapes","CustomValue","KirjainArvo","Pyorrepyora","IlmanArvoa","KaikkiTilat"];export{r as Active,i as CustomValue,c as Default,m as IlmanArvoa,a as KaikkiTilat,t as KirjainArvo,l as Pyorrepyora,o as Shapes,n as Sizes,I as __namedExportsOrder,D as default};
