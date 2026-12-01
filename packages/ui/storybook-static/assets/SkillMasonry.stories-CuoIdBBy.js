import{j as f}from"./jsx-runtime-u17CrQMm.js";import{r as h}from"./iframe-BIqWFfWk.js";import{B as M}from"./Button-BtuI7zOG.js";import{c as x}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";function R(e){const t=h.useRef(new Map);return h.useMemo(()=>{const s=new Map;for(const i of e){const a=String(i),l=t.current.get(a);if(l)s.set(a,l);else{const o=Math.random()*36,C=25+Math.random()*20,S={"--glitch-delay":`-${o.toFixed(2)}s`,"--glitch-duration":`${C.toFixed(2)}s`};s.set(a,S)}}return t.current=s,s},[e])}function B(e){const t=e.length;return t<=10?1:t<=20?2:3}function O(e){const t=[...e].sort((o,C)=>o.name.length-C.name.length),s=[];let i=0,a=t.length-1,l=!0;for(;i<=a;){const o=l?t[a--]:t[i++];o&&s.push(o),l=!l}return s}const j=h.forwardRef(function({skills:t,onSkillClick:s,sort:i="none",showCustomButton:a=!1,isCustomSelected:l=!1,onCustomClick:o,customButtonLabel:C="Oma taito...",className:S,...b},T){const y=h.useMemo(()=>{let n=t.map(g=>({...g}));return i==="alphabetical"?n.sort((g,L)=>g.name.localeCompare(L.name,"fi")):i==="optimal"&&(n=O(n)),a&&n.push({id:"__custom__",name:C,_custom:!0}),n},[t,a,C,i]),w=R(y.map(n=>n.id));return f.jsx("div",{ref:T,className:x("flex flex-wrap gap-3",S),...b,children:y.map(n=>{const g=n._custom===!0;return f.jsx(M,{size:"sm",variant:g?l?"solid":"outline":n.selected?"solid":"outline",disabled:g?!1:n.disabled,className:"text-left justify-start",style:{flexGrow:B(n.name),flexBasis:0,minWidth:"fit-content",...w.get(String(n.id))},onClick:()=>{g?o?.():s(n)},children:n.name},String(n.id))})})});j.displayName="SkillMasonry";j.__docgenInfo={description:"",methods:[],displayName:"SkillMasonry",props:{skills:{required:!0,tsType:{name:"Array",elements:[{name:"SkillItem"}],raw:"SkillItem[]"},description:"Array of skill items to render"},onSkillClick:{required:!0,tsType:{name:"signature",type:"function",raw:"(skill: SkillItem) => void",signature:{arguments:[{type:{name:"SkillItem"},name:"skill"}],return:{name:"void"}}},description:"Triggered when a skill is clicked"},sort:{required:!1,tsType:{name:"union",raw:'"none" | "alphabetical" | "optimal"',elements:[{name:"literal",value:'"none"'},{name:"literal",value:'"alphabetical"'},{name:"literal",value:'"optimal"'}]},description:"How to order items before layout.\n- `'none'` (default): keep original order\n- `'alphabetical'`: sort A → Z by name\n- `'optimal'`: interleave long and short names for the most compact flex-wrap packing",defaultValue:{value:'"none"',computed:!1}},showCustomButton:{required:!1,tsType:{name:"boolean"},description:"Whether the custom skill button should be shown",defaultValue:{value:"false",computed:!1}},isCustomSelected:{required:!1,tsType:{name:"boolean"},description:"Whether the custom skill button is currently selected",defaultValue:{value:"false",computed:!1}},onCustomClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Triggered when the custom button is clicked"},customButtonLabel:{required:!1,tsType:{name:"string"},description:"Text for the custom button",defaultValue:{value:'"Oma taito..."',computed:!1}}}};const W={title:"Suunnittelujarjestelma/Organismit/SkillMasonry",component:j,tags:["autodocs"],parameters:{layout:"padded"}},r={name:"Oletusasettelu",args:{skills:[{id:"1",name:"Hakkerointi"},{id:"2",name:"Lääketiede"},{id:"3",name:"Tarkkuusammunta"},{id:"4",name:"Lähitaistelu"},{id:"5",name:"Räjähdysaineet"},{id:"6",name:"Tiedustelu"}],onSkillClick:e=>console.log("Clicked:",e.name)}},u={name:"Masonry-tiivistys (eri pituudet)",args:{skills:[{id:"1",name:"Hakkerointi"},{id:"2",name:"Koneiden korjaus ja purkaminen"},{id:"3",name:"Lääketiede",selected:!0},{id:"4",name:"Avaruuslentojen hallinta ja navigointi"},{id:"5",name:"Tiedustelu"},{id:"6",name:"Neuvottelu ja suostuttelu muiden kanssa"},{id:"7",name:"Taistelutaktiikka ja sotilastiedustelun perusteet"},{id:"8",name:"Räjähdysaineet"},{id:"9",name:"Lähitaistelu",disabled:!0}],showCustomButton:!0,customButtonLabel:"Oma taito...",onSkillClick:e=>console.log("Clicked:",e.name),onCustomClick:()=>console.log("Clicked custom skill")}},m={name:"Valintoja tehty",args:{skills:[{id:"1",name:"Hakkerointi",selected:!0},{id:"2",name:"Lääketiede"},{id:"3",name:"Tarkkuusammunta",disabled:!0},{id:"4",name:"Lähitaistelu"},{id:"5",name:"Räjähdysaineet",disabled:!0},{id:"6",name:"Neuvottelu ja suostuttelu",selected:!0}],showCustomButton:!0,isCustomSelected:!1,onSkillClick:e=>console.log("Clicked:",e.name),onCustomClick:()=>console.log("Clicked custom skill")}},d={name:"Oma taito valittu",args:{skills:[{id:"1",name:"Avaruuslentojen hallinta ja navigointi (pitkä taito)"},{id:"2",name:"Tiedustelu"},{id:"3",name:"Neuvottelu ja suostuttelu"},{id:"4",name:"Räjähdysaineet"}],showCustomButton:!0,isCustomSelected:!0,onSkillClick:e=>console.log("Clicked:",e.name),onCustomClick:()=>console.log("Clicked custom skill")}},c={name:"Vähän taitoja",args:{skills:[{id:"1",name:"Hakkerointi"},{id:"2",name:"Lääketiede"}],onSkillClick:e=>console.log("Clicked:",e.name)}},v=[{id:"1",name:"Hakkerointi"},{id:"2",name:"Koneiden korjaus ja purkaminen"},{id:"3",name:"Lääketiede"},{id:"4",name:"Avaruuslentojen hallinta ja navigointi"},{id:"5",name:"Tiedustelu"},{id:"6",name:"Neuvottelu"},{id:"7",name:"Taistelutaktiikka ja sotilastiedustelun perusteet"},{id:"8",name:"Räjähdysaineet"},{id:"9",name:"Lähitaistelu"}],k={name:"Järjestys: aakkosjärjestys",args:{skills:v,sort:"alphabetical",onSkillClick:e=>console.log("Clicked:",e.name)}},p={name:"Järjestys: optimaalinen tiivistys",args:{skills:v,sort:"optimal",onSkillClick:e=>console.log("Clicked:",e.name)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Default = () => (
  <SkillMasonry
    skills={[
      { id: "1", name: "Hakkerointi" },
      { id: "2", name: "Lääketiede" },
      { id: "3", name: "Tarkkuusammunta" },
      { id: "4", name: "Lähitaistelu" },
      { id: "5", name: "Räjähdysaineet" },
      { id: "6", name: "Tiedustelu" },
    ]}
    onSkillClick={(skill) => console.log("Clicked:", skill.name)}
  />
);
`,...r.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const MasonryPacking = () => (
  <SkillMasonry
    skills={[
      { id: "1", name: "Hakkerointi" },
      { id: "2", name: "Koneiden korjaus ja purkaminen" },
      { id: "3", name: "Lääketiede", selected: true },
      { id: "4", name: "Avaruuslentojen hallinta ja navigointi" },
      { id: "5", name: "Tiedustelu" },
      { id: "6", name: "Neuvottelu ja suostuttelu muiden kanssa" },
      { id: "7", name: "Taistelutaktiikka ja sotilastiedustelun perusteet" },
      { id: "8", name: "Räjähdysaineet" },
      { id: "9", name: "Lähitaistelu", disabled: true },
    ]}
    showCustomButton
    customButtonLabel="Oma taito..."
    onSkillClick={(skill) => console.log("Clicked:", skill.name)}
    onCustomClick={() => console.log("Clicked custom skill")}
  />
);
`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const WithSelections = () => (
  <SkillMasonry
    skills={[
      { id: "1", name: "Hakkerointi", selected: true },
      { id: "2", name: "Lääketiede" },
      { id: "3", name: "Tarkkuusammunta", disabled: true },
      { id: "4", name: "Lähitaistelu" },
      { id: "5", name: "Räjähdysaineet", disabled: true },
      { id: "6", name: "Neuvottelu ja suostuttelu", selected: true },
    ]}
    showCustomButton
    isCustomSelected={false}
    onSkillClick={(skill) => console.log("Clicked:", skill.name)}
    onCustomClick={() => console.log("Clicked custom skill")}
  />
);
`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const CustomSelected = () => (
  <SkillMasonry
    skills={[
      { id: "1", name: "Avaruuslentojen hallinta ja navigointi (pitkä taito)" },
      { id: "2", name: "Tiedustelu" },
      { id: "3", name: "Neuvottelu ja suostuttelu" },
      { id: "4", name: "Räjähdysaineet" },
    ]}
    showCustomButton
    isCustomSelected
    onSkillClick={(skill) => console.log("Clicked:", skill.name)}
    onCustomClick={() => console.log("Clicked custom skill")}
  />
);
`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const FewItems = () => (
  <SkillMasonry
    skills={[
      { id: "1", name: "Hakkerointi" },
      { id: "2", name: "Lääketiede" },
    ]}
    onSkillClick={(skill) => console.log("Clicked:", skill.name)}
  />
);
`,...c.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{code:`const SortAlphabetical = () => (
  <SkillMasonry
    skills={sortDemoSkills}
    sort="alphabetical"
    onSkillClick={(skill) => console.log("Clicked:", skill.name)}
  />
);
`,...k.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const SortOptimal = () => (
  <SkillMasonry
    skills={sortDemoSkills}
    sort="optimal"
    onSkillClick={(skill) => console.log("Clicked:", skill.name)}
  />
);
`,...p.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Oletusasettelu",
  args: {
    skills: [{
      id: "1",
      name: "Hakkerointi"
    }, {
      id: "2",
      name: "Lääketiede"
    }, {
      id: "3",
      name: "Tarkkuusammunta"
    }, {
      id: "4",
      name: "Lähitaistelu"
    }, {
      id: "5",
      name: "Räjähdysaineet"
    }, {
      id: "6",
      name: "Tiedustelu"
    }],
    onSkillClick: skill => console.log("Clicked:", skill.name)
  }
}`,...r.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Masonry-tiivistys (eri pituudet)",
  args: {
    skills: [{
      id: "1",
      name: "Hakkerointi"
    }, {
      id: "2",
      name: "Koneiden korjaus ja purkaminen"
    }, {
      id: "3",
      name: "Lääketiede",
      selected: true
    }, {
      id: "4",
      name: "Avaruuslentojen hallinta ja navigointi"
    }, {
      id: "5",
      name: "Tiedustelu"
    }, {
      id: "6",
      name: "Neuvottelu ja suostuttelu muiden kanssa"
    }, {
      id: "7",
      name: "Taistelutaktiikka ja sotilastiedustelun perusteet"
    }, {
      id: "8",
      name: "Räjähdysaineet"
    }, {
      id: "9",
      name: "Lähitaistelu",
      disabled: true
    }],
    showCustomButton: true,
    customButtonLabel: "Oma taito...",
    onSkillClick: skill => console.log("Clicked:", skill.name),
    onCustomClick: () => console.log("Clicked custom skill")
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Valintoja tehty",
  args: {
    skills: [{
      id: "1",
      name: "Hakkerointi",
      selected: true
    }, {
      id: "2",
      name: "Lääketiede"
    }, {
      id: "3",
      name: "Tarkkuusammunta",
      disabled: true
    }, {
      id: "4",
      name: "Lähitaistelu"
    }, {
      id: "5",
      name: "Räjähdysaineet",
      disabled: true
    }, {
      id: "6",
      name: "Neuvottelu ja suostuttelu",
      selected: true
    }],
    showCustomButton: true,
    isCustomSelected: false,
    onSkillClick: skill => console.log("Clicked:", skill.name),
    onCustomClick: () => console.log("Clicked custom skill")
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Oma taito valittu",
  args: {
    skills: [{
      id: "1",
      name: "Avaruuslentojen hallinta ja navigointi (pitkä taito)"
    }, {
      id: "2",
      name: "Tiedustelu"
    }, {
      id: "3",
      name: "Neuvottelu ja suostuttelu"
    }, {
      id: "4",
      name: "Räjähdysaineet"
    }],
    showCustomButton: true,
    isCustomSelected: true,
    onSkillClick: skill => console.log("Clicked:", skill.name),
    onCustomClick: () => console.log("Clicked custom skill")
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Vähän taitoja",
  args: {
    skills: [{
      id: "1",
      name: "Hakkerointi"
    }, {
      id: "2",
      name: "Lääketiede"
    }],
    onSkillClick: skill => console.log("Clicked:", skill.name)
  }
}`,...c.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Järjestys: aakkosjärjestys",
  args: {
    skills: sortDemoSkills,
    sort: "alphabetical",
    onSkillClick: skill => console.log("Clicked:", skill.name)
  }
}`,...k.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Järjestys: optimaalinen tiivistys",
  args: {
    skills: sortDemoSkills,
    sort: "optimal",
    onSkillClick: skill => console.log("Clicked:", skill.name)
  }
}`,...p.parameters?.docs?.source}}};const F=["Default","MasonryPacking","WithSelections","CustomSelected","FewItems","SortAlphabetical","SortOptimal"];export{d as CustomSelected,r as Default,c as FewItems,u as MasonryPacking,k as SortAlphabetical,p as SortOptimal,m as WithSelections,F as __namedExportsOrder,W as default};
