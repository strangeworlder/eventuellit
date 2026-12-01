import{j as o}from"./jsx-runtime-u17CrQMm.js";import{P as n}from"./ProgressClock-CJPmZbZN.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const c={title:"Suunnittelujarjestelma/Pelimekaniikka/ProgressClock",component:n,tags:["autodocs"],argTypes:{segmentsTotal:{control:"select",options:[null,4,6,8,10,12]},segmentsFilled:{control:{type:"number",min:0,max:12}},pendingTicks:{control:{type:"number",min:0,max:5}},category:{control:"select",options:["tutkimus","projekti"]},size:{control:"select",options:["sm","md","lg"]}}},e={name:"Projekti (6 osaa)",args:{segmentsTotal:6,segmentsFilled:3,pendingTicks:1,category:"projekti",size:"lg",label:"Navigointikilpien korjaus"}},s={name:"Tutkimus (8 osaa)",args:{segmentsTotal:8,segmentsFilled:5,category:"tutkimus",size:"lg",label:"Korruptoituneiden datalevyjen purku"}},t={name:"Odottaa pelinjohtajan mitoitusta",args:{segmentsTotal:null,segmentsFilled:2,category:"tutkimus",size:"lg",label:"Hätätaajuuden alkuperä"}},a={name:"Kaikki kellokoot ja tilat",render:()=>o.jsxs("div",{className:"flex flex-wrap items-center gap-6 p-4",children:[o.jsx(n,{segmentsTotal:4,segmentsFilled:2,category:"projekti",size:"md",label:"4 osaa"}),o.jsx(n,{segmentsTotal:6,segmentsFilled:4,category:"tutkimus",size:"md",label:"6 osaa"}),o.jsx(n,{segmentsTotal:8,segmentsFilled:8,category:"projekti",size:"md",label:"Valmis (8)"}),o.jsx(n,{segmentsTotal:10,segmentsFilled:3,category:"tutkimus",size:"md",label:"10 osaa"}),o.jsx(n,{segmentsTotal:12,segmentsFilled:7,category:"projekti",size:"md",label:"12 osaa"}),o.jsx(n,{segmentsTotal:null,segmentsFilled:3,category:"tutkimus",size:"md",label:"Mitoittamaton"})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const ProjektiKuusiOsaa = () => (
  <ProgressClock
    segmentsTotal={6}
    segmentsFilled={3}
    pendingTicks={1}
    category="projekti"
    size="lg"
    label="Navigointikilpien korjaus"
  />
);
`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const TutkimusKahdeksanOsaa = () => (
  <ProgressClock
    segmentsTotal={8}
    segmentsFilled={5}
    category="tutkimus"
    size="lg"
    label="Korruptoituneiden datalevyjen purku"
  />
);
`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const OdottaaMitoitusta = () => (
  <ProgressClock
    segmentsTotal={null}
    segmentsFilled={2}
    category="tutkimus"
    size="lg"
    label="Hätätaajuuden alkuperä"
  />
);
`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const KokoValikoima = () => (
  <div className="flex flex-wrap items-center gap-6 p-4">
    <ProgressClock
      segmentsTotal={4}
      segmentsFilled={2}
      category="projekti"
      size="md"
      label="4 osaa"
    />
    <ProgressClock
      segmentsTotal={6}
      segmentsFilled={4}
      category="tutkimus"
      size="md"
      label="6 osaa"
    />
    <ProgressClock
      segmentsTotal={8}
      segmentsFilled={8}
      category="projekti"
      size="md"
      label="Valmis (8)"
    />
    <ProgressClock
      segmentsTotal={10}
      segmentsFilled={3}
      category="tutkimus"
      size="md"
      label="10 osaa"
    />
    <ProgressClock
      segmentsTotal={12}
      segmentsFilled={7}
      category="projekti"
      size="md"
      label="12 osaa"
    />
    <ProgressClock
      segmentsTotal={null}
      segmentsFilled={3}
      category="tutkimus"
      size="md"
      label="Mitoittamaton"
    />
  </div>
);
`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Projekti (6 osaa)",
  args: {
    segmentsTotal: 6,
    segmentsFilled: 3,
    pendingTicks: 1,
    category: "projekti",
    size: "lg",
    label: "Navigointikilpien korjaus"
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Tutkimus (8 osaa)",
  args: {
    segmentsTotal: 8,
    segmentsFilled: 5,
    category: "tutkimus",
    size: "lg",
    label: "Korruptoituneiden datalevyjen purku"
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Odottaa pelinjohtajan mitoitusta",
  args: {
    segmentsTotal: null,
    segmentsFilled: 2,
    category: "tutkimus",
    size: "lg",
    label: "Hätätaajuuden alkuperä"
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Kaikki kellokoot ja tilat",
  render: () => <div className="flex flex-wrap items-center gap-6 p-4">\r
      <ProgressClock segmentsTotal={4} segmentsFilled={2} category="projekti" size="md" label="4 osaa" />\r
      <ProgressClock segmentsTotal={6} segmentsFilled={4} category="tutkimus" size="md" label="6 osaa" />\r
      <ProgressClock segmentsTotal={8} segmentsFilled={8} category="projekti" size="md" label="Valmis (8)" />\r
      <ProgressClock segmentsTotal={10} segmentsFilled={3} category="tutkimus" size="md" label="10 osaa" />\r
      <ProgressClock segmentsTotal={12} segmentsFilled={7} category="projekti" size="md" label="12 osaa" />\r
      <ProgressClock segmentsTotal={null} segmentsFilled={3} category="tutkimus" size="md" label="Mitoittamaton" />\r
    </div>
}`,...a.parameters?.docs?.source}}};const u=["ProjektiKuusiOsaa","TutkimusKahdeksanOsaa","OdottaaMitoitusta","KokoValikoima"];export{a as KokoValikoima,t as OdottaaMitoitusta,e as ProjektiKuusiOsaa,s as TutkimusKahdeksanOsaa,u as __namedExportsOrder,c as default};
