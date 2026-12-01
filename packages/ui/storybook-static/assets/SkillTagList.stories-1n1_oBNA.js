import{j as k}from"./jsx-runtime-u17CrQMm.js";import{r as S}from"./iframe-BIqWFfWk.js";import{S as c}from"./SkillTagList-CMC1Wuex.js";import"./preload-helper-PPVm8Dsz.js";import"./AspectTag-CU7AppxH.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";import"./Button-BtuI7zOG.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Checkbox-CNInnkER.js";import"./FieldDescription-B-IUI0Ww.js";import"./FieldError-BNdiUCXb.js";import"./useObscuredGlitch-CeMxNpW3.js";import"./Input-ClRJmq83.js";import"./FieldLabel-Cxj0SzdE.js";const w={title:"Suunnittelujarjestelma/Organismit/SkillTagList",component:c,tags:["autodocs"],parameters:{layout:"padded"}},g=[{id:1,name:"Hakkerointi"},{id:2,name:"Lääketiede"},{id:3,name:"Navigointi",isCustom:!0},{id:4,name:"Tarkkuusammunta"},{id:5,name:"Kapinan riveissä taistellut",locked:!0}],n={name:"Vain luku",args:{items:g,readOnly:!0}},r={name:"Muokattava (täysi CRUD)",args:{items:g},render:d=>{const[u,a]=S.useState([...d.items]);let p=100;return k.jsx(c,{items:u,onItemEdit:(e,t)=>{a(o=>o.map(s=>s.id===e?{...s,name:t}:s))},onItemRemove:e=>{a(t=>t.filter(o=>o.id!==e))},onItemAdd:e=>{a(t=>[...t,{id:++p,name:e}])}})}},i={name:"Muokkaus ilman lisäystä",args:{items:g},render:d=>{const[u,a]=S.useState([...d.items]);return k.jsx(c,{items:u,showCustomToggle:!0,onItemEdit:(p,e,t)=>{a(o=>o.map(s=>s.id===p?{...s,name:e,isCustom:t??s.isCustom}:s))}})}},m={name:"Tyhjä lista",args:{items:[]}},l={name:"Tyhjä + lisäys",args:{items:[]},render:d=>{const[u,a]=S.useState([...d.items]);let p=1;return k.jsx(c,{items:u,onItemEdit:(e,t)=>{a(o=>o.map(s=>s.id===e?{...s,name:t}:s))},onItemAdd:e=>{a(t=>[...t,{id:++p,name:e}])}})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const VainLuku = () => <SkillTagList items={sampleSkills} readOnly />;
`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Muokattava = (args) => {
  const [skills, setSkills] = useState<SkillTagItem[]>([...args.items]);
  let nextId = 100;

  return (
    <SkillTagList
      items={skills}
      onItemEdit={(id, name) => {
        setSkills((prev) =>
          prev.map((s) => (s.id === id ? { ...s, name } : s)),
        );
      }}
      onItemRemove={(id) => {
        setSkills((prev) => prev.filter((s) => s.id !== id));
      }}
      onItemAdd={(name) => {
        setSkills((prev) => [...prev, { id: ++nextId, name }]);
      }}
    />
  );
};
`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const MuokkausIlmanLisaysta = (args) => {
  const [skills, setSkills] = useState<SkillTagItem[]>([...args.items]);

  return (
    <SkillTagList
      items={skills}
      showCustomToggle
      onItemEdit={(id, name, isCustom) => {
        setSkills((prev) =>
          prev.map((s) =>
            s.id === id ? { ...s, name, isCustom: isCustom ?? s.isCustom } : s,
          ),
        );
      }}
    />
  );
};
`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const Tyhja = () => <SkillTagList items={[]} />;
`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const TyhjaLisaysmahdollisuudella = (args) => {
  const [skills, setSkills] = useState<SkillTagItem[]>([...args.items]);
  let nextId = 1;

  return (
    <SkillTagList
      items={skills}
      onItemEdit={(id, name) => {
        setSkills((prev) =>
          prev.map((s) => (s.id === id ? { ...s, name } : s)),
        );
      }}
      onItemAdd={(name) => {
        setSkills((prev) => [...prev, { id: ++nextId, name }]);
      }}
    />
  );
};
`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Vain luku",
  args: {
    items: sampleSkills,
    readOnly: true
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Muokattava (täysi CRUD)",
  args: {
    items: sampleSkills
  },
  render: args => {
    const [skills, setSkills] = useState<SkillTagItem[]>([...args.items]);
    let nextId = 100;
    return <SkillTagList items={skills} onItemEdit={(id, name) => {
      setSkills(prev => prev.map(s => s.id === id ? {
        ...s,
        name
      } : s));
    }} onItemRemove={id => {
      setSkills(prev => prev.filter(s => s.id !== id));
    }} onItemAdd={name => {
      setSkills(prev => [...prev, {
        id: ++nextId,
        name
      }]);
    }} />;
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Muokkaus ilman lisäystä",
  args: {
    items: sampleSkills
  },
  render: args => {
    const [skills, setSkills] = useState<SkillTagItem[]>([...args.items]);
    return <SkillTagList items={skills} showCustomToggle onItemEdit={(id, name, isCustom) => {
      setSkills(prev => prev.map(s => s.id === id ? {
        ...s,
        name,
        isCustom: isCustom ?? s.isCustom
      } : s));
    }} />;
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Tyhjä lista",
  args: {
    items: []
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Tyhjä + lisäys",
  args: {
    items: []
  },
  render: args => {
    const [skills, setSkills] = useState<SkillTagItem[]>([...args.items]);
    let nextId = 1;
    return <SkillTagList items={skills} onItemEdit={(id, name) => {
      setSkills(prev => prev.map(s => s.id === id ? {
        ...s,
        name
      } : s));
    }} onItemAdd={name => {
      setSkills(prev => [...prev, {
        id: ++nextId,
        name
      }]);
    }} />;
  }
}`,...l.parameters?.docs?.source}}};const D=["VainLuku","Muokattava","MuokkausIlmanLisaysta","Tyhja","TyhjaLisaysmahdollisuudella"];export{r as Muokattava,i as MuokkausIlmanLisaysta,m as Tyhja,l as TyhjaLisaysmahdollisuudella,n as VainLuku,D as __namedExportsOrder,w as default};
