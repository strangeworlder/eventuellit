import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as T,r as w}from"./iframe-BIqWFfWk.js";import{a as I}from"./AttributeCard-CeJmFSc3.js";import{B as y}from"./Button-BtuI7zOG.js";import{D as E}from"./DiceIcon-BtUSjqjQ.js";import{a as F,H as P}from"./Heading-Blr4uC14.js";import{I as g}from"./Icon-Cor-yAyC.js";import{c as V}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./Card-BI01hpMb.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./StatBlock-kQcQ_9Tg.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";const m=T.forwardRef(({className:a,label:c,value:o,maxValue:i,subAttributes:k,onIncrement:p,onDecrement:b,minAllowed:h=0,maxAllowed:f=1/0,...N},j)=>{const K=!!(p||b);return e.jsx("div",{ref:j,className:V("flex flex-col rounded-xl shadow-sm transition-all duration-200 relative overflow-hidden","bg-transparent text-[var(--theme-secondary)] border border-[var(--theme-secondary)]",a),...N,children:e.jsxs(F,{children:[e.jsx("div",{className:V("px-6 pt-5 pb-3 border-b border-[var(--theme-border-soft)]"),children:e.jsx(P,{children:c})}),e.jsxs("div",{className:"flex items-stretch",children:[e.jsx("div",{className:"flex flex-col justify-center gap-3 px-5 py-4 flex-shrink-0",children:k.map(d=>{const x=I(d.diceValue);return e.jsxs("div",{className:"flex flex-col gap-1",children:[e.jsx("span",{className:"text-xs font-bold text-text-muted uppercase tracking-wider",children:d.label}),e.jsx("div",{className:"flex flex-wrap gap-1 min-h-[1.5rem] items-center",children:x.length>0?x.map((v,A)=>e.jsx(E,{faces:v,size:"sm",active:!1},`${d.label}-${v}-${A}`)):e.jsx("span",{className:"text-[10px] italic text-text-subtle font-bold uppercase tracking-tighter",children:"Ei noppia"})})]},d.label)})}),e.jsx("div",{className:"w-px bg-[var(--theme-secondary)]/20 my-3"}),e.jsxs("div",{className:"flex flex-col items-center justify-center flex-1 px-6 py-4 gap-2",children:[e.jsxs("div",{className:"flex items-baseline gap-1",children:[e.jsx("span",{className:"text-5xl text-[var(--theme-text)] font-heading font-black leading-none tabular-nums",children:o}),i!==void 0&&e.jsxs("span",{className:"text-lg font-bold leading-none",children:["/ ",i]})]}),K&&e.jsxs("div",{className:"flex items-center gap-3 mt-1",children:[e.jsx(y,{variant:"outline",size:"icon",onClick:b,disabled:o<=h,"aria-label":`Vähennä ${c}`,children:e.jsx(g,{name:"minus",size:16})}),e.jsx(y,{variant:"outline",size:"icon",onClick:p,disabled:o>=(i??f),"aria-label":`Lisää ${c}`,children:e.jsx(g,{name:"plus",size:16})})]})]})]})]})})});m.displayName="EnduranceBlock";m.__docgenInfo={description:`A composite Kesto (endurance) block that displays:
- Left side: sub-attributes with passive (non-interactive) dice icons
- Right side: the Kesto value with increment/decrement controls

@summary Kesto (endurance) widget: sub-attribute dice on left, increment/decrement value on right
The right side (Kesto value) is given more visual weight as it is the
primary gameplay-relevant value.`,methods:[],displayName:"EnduranceBlock",props:{label:{required:!0,tsType:{name:"string"},description:'Kesto label (e.g. "Keho")'},value:{required:!0,tsType:{name:"number"},description:"Current Kesto value"},maxValue:{required:!1,tsType:{name:"number"},description:"Maximum Kesto value"},subAttributes:{required:!0,tsType:{name:"Array",elements:[{name:"EnduranceSubAttribute"}],raw:"EnduranceSubAttribute[]"},description:"The two sub-attributes belonging to this Kesto"},onIncrement:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Callback for incrementing the Kesto value"},onDecrement:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Callback for decrementing the Kesto value"},minAllowed:{required:!1,tsType:{name:"number"},description:"Minimum allowed value (locks decrement)",defaultValue:{value:"0",computed:!1}},maxAllowed:{required:!1,tsType:{name:"number"},description:"Maximum allowed value (locks increment)",defaultValue:{value:"Infinity",computed:!0}}}};const J={title:"Suunnittelujarjestelma/Pelimekaniikka/EnduranceBlock",component:m,parameters:{layout:"centered",docs:{description:{component:"`EnduranceBlock` näyttää Keston (Keho, Mieli, Terä) ja sen kaksi\r\nominaisuutta passiivisilla noppaikoneilla. Kesto-arvo on interaktiivinen,\r\nnopat puhtaasti visuaalisia."}}},tags:["autodocs"],argTypes:{value:{control:"number"},maxValue:{control:"number"}}},u=a=>{const[c,o]=w.useState(a.value??10);return e.jsx(m,{...a,value:c,onIncrement:()=>o(i=>i+1),onDecrement:()=>o(i=>i-1)})},s={render:a=>e.jsx(u,{...a}),args:{label:"Keho",value:10,maxValue:12,subAttributes:[{label:"Fysiikka",diceValue:1},{label:"Nopeus",diceValue:1}]}},r={render:a=>e.jsx(u,{...a}),args:{label:"Mieli",value:14,maxValue:14,subAttributes:[{label:"Ymmärrys",diceValue:3},{label:"Persoona",diceValue:3}]}},n={render:a=>e.jsx(u,{...a}),args:{label:"Terä",value:8,maxValue:8,subAttributes:[{label:"Näkemys",diceValue:0},{label:"Näppäryys",diceValue:0}]}},t={args:{label:"Keho",value:9,maxValue:12,subAttributes:[{label:"Fysiikka",diceValue:2},{label:"Nopeus",diceValue:0}]}},l={render:()=>e.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-3 gap-4",style:{width:"900px"},children:[e.jsx(u,{label:"Keho",value:10,maxValue:12,subAttributes:[{label:"Fysiikka",diceValue:1},{label:"Nopeus",diceValue:1}]}),e.jsx(u,{label:"Mieli",value:8,maxValue:10,subAttributes:[{label:"Ymmärrys",diceValue:0},{label:"Persoona",diceValue:1}]}),e.jsx(u,{label:"Terä",value:11,maxValue:12,subAttributes:[{label:"Näkemys",diceValue:2},{label:"Näppäryys",diceValue:0}]})]}),args:{label:"Kestot",value:10,subAttributes:[]}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Oletustila = () => (
  <Interactive
    label="Keho"
    value={10}
    maxValue={12}
    subAttributes={[
      { label: "Fysiikka", diceValue: 1 },
      { label: "Nopeus", diceValue: 1 },
    ]}
  />
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const TaysiPooli = () => (
  <Interactive
    label="Mieli"
    value={14}
    maxValue={14}
    subAttributes={[
      { label: "Ymmärrys", diceValue: 3 },
      { label: "Persoona", diceValue: 3 },
    ]}
  />
);
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const EiNoppia = () => (
  <Interactive
    label="Terä"
    value={8}
    maxValue={8}
    subAttributes={[
      { label: "Näkemys", diceValue: 0 },
      { label: "Näppäryys", diceValue: 0 },
    ]}
  />
);
`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const VainLuku = () => (
  <EnduranceBlock
    label="Keho"
    value={9}
    maxValue={12}
    subAttributes={[
      { label: "Fysiikka", diceValue: 2 },
      { label: "Nopeus", diceValue: 0 },
    ]}
  />
);
`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const KaikkiKestot = () => (
  <div
    className="grid grid-cols-1 tablet:grid-cols-3 gap-4"
    style={{ width: "900px" }}
  >
    <Interactive
      label="Keho"
      value={10}
      maxValue={12}
      subAttributes={[
        { label: "Fysiikka", diceValue: 1 },
        { label: "Nopeus", diceValue: 1 },
      ]}
    />
    <Interactive
      label="Mieli"
      value={8}
      maxValue={10}
      subAttributes={[
        { label: "Ymmärrys", diceValue: 0 },
        { label: "Persoona", diceValue: 1 },
      ]}
    />
    <Interactive
      label="Terä"
      value={11}
      maxValue={12}
      subAttributes={[
        { label: "Näkemys", diceValue: 2 },
        { label: "Näppäryys", diceValue: 0 },
      ]}
    />
  </div>
);
`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <Interactive {...args} />,
  args: {
    label: "Keho",
    value: 10,
    maxValue: 12,
    subAttributes: [{
      label: "Fysiikka",
      diceValue: 1
    }, {
      label: "Nopeus",
      diceValue: 1
    }]
  }
}`,...s.parameters?.docs?.source},description:{story:"Keho oletustilassa — Fysiikka ja Nopeus kumpikin 1 noppa-allokaatio.",...s.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Interactive {...args} />,
  args: {
    label: "Mieli",
    value: 14,
    maxValue: 14,
    subAttributes: [{
      label: "Ymmärrys",
      diceValue: 3
    }, {
      label: "Persoona",
      diceValue: 3
    }]
  }
}`,...r.parameters?.docs?.source},description:{story:"Täysi pooli — molemmat ominaisuudet saaneet 3 noppa-allokaatiota.",...r.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <Interactive {...args} />,
  args: {
    label: "Terä",
    value: 8,
    maxValue: 8,
    subAttributes: [{
      label: "Näkemys",
      diceValue: 0
    }, {
      label: "Näppäryys",
      diceValue: 0
    }]
  }
}`,...n.parameters?.docs?.source},description:{story:"Ei noppia — molemmat ominaisuudet ilman allokaatiota.",...n.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Keho",
    value: 9,
    maxValue: 12,
    subAttributes: [{
      label: "Fysiikka",
      diceValue: 2
    }, {
      label: "Nopeus",
      diceValue: 0
    }]
  }
}`,...t.parameters?.docs?.source},description:{story:"Vain luku -tila ilman kontrolleja.",...t.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-3 gap-4" style={{
    width: "900px"
  }}>\r
      <Interactive label="Keho" value={10} maxValue={12} subAttributes={[{
      label: "Fysiikka",
      diceValue: 1
    }, {
      label: "Nopeus",
      diceValue: 1
    }]} />\r
      <Interactive label="Mieli" value={8} maxValue={10} subAttributes={[{
      label: "Ymmärrys",
      diceValue: 0
    }, {
      label: "Persoona",
      diceValue: 1
    }]} />\r
      <Interactive label="Terä" value={11} maxValue={12} subAttributes={[{
      label: "Näkemys",
      diceValue: 2
    }, {
      label: "Näppäryys",
      diceValue: 0
    }]} />\r
    </div>,
  args: {
    label: "Kestot",
    value: 10,
    subAttributes: []
  }
}`,...l.parameters?.docs?.source},description:{story:"Kaikki kolme Kestoa vierekkäin.",...l.parameters?.docs?.description}}};const Q=["Oletustila","TaysiPooli","EiNoppia","VainLuku","KaikkiKestot"];export{n as EiNoppia,l as KaikkiKestot,s as Oletustila,r as TaysiPooli,t as VainLuku,Q as __namedExportsOrder,J as default};
