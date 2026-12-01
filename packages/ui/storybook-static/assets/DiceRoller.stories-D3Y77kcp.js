import{j as a}from"./jsx-runtime-u17CrQMm.js";import{R as p}from"./iframe-BIqWFfWk.js";import{B as b}from"./Button-BtuI7zOG.js";import{D as T}from"./DiceIcon-BtUSjqjQ.js";import{c as D}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";const R={n4:4,n6:6,n8:8,n10:10,n12:12,n20:20},n=p.forwardRef(({className:m,diceType:t="n10",count:s=1,label:l,onRoll:c,...u},d)=>{const i=p.useId(),f=()=>{if(c){const g=parseInt(t.replace("n",""),10)||10,h=Array.from({length:s},()=>Math.floor(Math.random()*g)+1);c(h)}},y=R[t]??10;return a.jsxs("div",{ref:d,className:D("flex flex-col gap-3 mt-4",m),...u,children:[l&&a.jsx("label",{htmlFor:i,className:"text-sm font-black text-[var(--theme-secondary)] uppercase tracking-widest",children:l}),a.jsxs(b,{id:i,onClick:f,size:"lg",variant:"outline",children:[a.jsx(T,{faces:y,size:"lg",active:!0}),a.jsxs("span",{children:["Heitä ",s,t]})]})]})});n.displayName="DiceRoller";n.__docgenInfo={description:`Simple one-click dice-roll widget. Shows the die face and a roll button; fires \`onRoll\` with results.
Use for quick standalone rolls. For full pool allocation use DicePoolAllocator.

@summary one-click roll widget; diceType n6/n10/n20, count, onRoll callback; for full pools use DicePoolAllocator`,methods:[],displayName:"DiceRoller",props:{diceType:{required:!1,tsType:{name:"union",raw:'"n6" | "n10" | "n20"',elements:[{name:"literal",value:'"n6"'},{name:"literal",value:'"n10"'},{name:"literal",value:'"n20"'}]},description:"",defaultValue:{value:'"n10"',computed:!1}},count:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},onRoll:{required:!1,tsType:{name:"signature",type:"function",raw:"(result: number[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"number"}],raw:"number[]"},name:"result"}],return:{name:"void"}}},description:""}}};const I={title:"Suunnittelujarjestelma/Pelimekaniikka/DiceRoller",component:n,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{onRoll:{action:"noppatulos"}}},e={args:{label:"Toimintotesti",count:2,diceType:"n10"}},o={args:{label:"Epätoivoinen yritys",count:1,diceType:"n20"}},r={args:{label:"Varusteheitto",count:3,diceType:"n6"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const DefaultAction = () => (
  <DiceRoller label="Toimintotesti" count={2} diceType="n10" />
);
`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const HighStakes = () => (
  <DiceRoller label="Epätoivoinen yritys" count={1} diceType="n20" />
);
`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const N6Noppa = () => (
  <DiceRoller label="Varusteheitto" count={3} diceType="n6" />
);
`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Toimintotesti",
    count: 2,
    diceType: "n10"
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Epätoivoinen yritys",
    count: 1,
    diceType: "n20"
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Varusteheitto",
    count: 3,
    diceType: "n6"
  }
}`,...r.parameters?.docs?.source}}};const q=["DefaultAction","HighStakes","N6Noppa"];export{e as DefaultAction,o as HighStakes,r as N6Noppa,q as __namedExportsOrder,I as default};
