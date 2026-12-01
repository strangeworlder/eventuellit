import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as P,r as h}from"./iframe-BIqWFfWk.js";import{D as w}from"./DiceIcon-BtUSjqjQ.js";import{a as I,H as N}from"./Heading-Blr4uC14.js";import{c as b}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";const x=P.forwardRef(({className:m,dice:s,removedIds:d=[],onDieToggle:t,readOnly:r=!1,label:u,...D},S)=>{const k=h.useMemo(()=>new Set(d),[d]),y=s.length-k.size,j=h.useMemo(()=>{const c=new Map;for(const l of s){const p=c.get(l.faces)??[];p.push(l),c.set(l.faces,p)}return[...c.entries()].sort(([l],[p])=>l==="swirl"?1:p==="swirl"?-1:l-p)},[s]),T=c=>{r||!t||t(c)};return e.jsx("div",{ref:S,className:b("flex flex-col p-6 rounded-xl shadow-sm gap-3 transition-all duration-200 relative overflow-hidden","bg-transparent text-[var(--theme-secondary)] border border-[var(--theme-secondary)]",m),...D,children:e.jsxs(I,{children:[e.jsxs("div",{className:b("flex items-center justify-between gap-3 pb-3 border-b border-current/20","border-b-[var(--theme-secondary)]"),children:[u&&e.jsx(N,{children:u}),e.jsxs("div",{className:"flex items-baseline gap-1",children:[e.jsx("span",{className:"text-4xl text-[var(--theme-text)] font-heading font-black leading-none tabular-nums",children:y}),e.jsxs("span",{className:"text-lg font-bold leading-none",children:["/ ",s.length]})]})]}),e.jsx("div",{className:"flex flex-wrap gap-6 mt-1",children:j.map(([c,l],p)=>e.jsxs("div",{className:"flex items-center gap-1.5",children:[p>0&&e.jsx("div",{className:"w-px h-8 bg-[var(--theme-secondary)]/20 mr-2"}),e.jsxs("span",{className:"text-xs font-mono text-text-subtle mr-1 select-none",children:["d",c]}),l.map(f=>{const v=k.has(f.id);return e.jsxs("button",{type:"button",disabled:r,onClick:()=>T(f.id),className:b("relative rounded-md p-0.5 transition-all duration-400 ease-in focus-visible:outline-2 focus-visible:outline-[var(--theme-primary)]",!r&&"cursor-pointer hover:scale-110 hover:duration-200 hover:ease-out",r&&"cursor-default",v&&"opacity-30 scale-90",!v&&"hover:drop-shadow-md"),"aria-label":`d${f.faces}${v?" (poistettu)":" (aktiivinen)"}`,title:r?void 0:v?"Palauta noppa":"Poista noppa",children:[e.jsx(w,{faces:f.faces,size:"lg",active:!v}),v&&e.jsx("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none",children:e.jsx("div",{className:"w-[120%] h-0.5 bg-[var(--theme-text)]/50 rotate-[-30deg] rounded-full"})})]},f.id)})]},c))}),s.length===0&&e.jsx("p",{className:"text-sm text-text-subtle italic text-center py-4",children:"— Ei noppia —"}),s.length>0&&y===0&&e.jsx("p",{className:"text-xs text-text-subtle italic text-center mt-3",children:"Kaikki nopat käytetty"})]})})});x.displayName="DicePoolTracker";x.__docgenInfo={description:`A visual dice-pool tracker that renders individual \`DiceIcon\` elements.
Each die can be toggled between active (remaining) and removed (spent) states.

The component groups dice by face count and renders them in ascending order
(d4s first, d20s last). Designed for tracking Sisu pools but generic enough
for any dice-pool mechanic.

@summary during/post-roll: track and toggle individual dice as spent; use DicePoolAllocator for allocation phase`,methods:[],displayName:"DicePoolTracker",props:{dice:{required:!0,tsType:{name:"Array",elements:[{name:"DicePoolDie"}],raw:"DicePoolDie[]"},description:"All dice in the pool (full, unspent pool)"},removedIds:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"IDs of dice that have been removed / spent",defaultValue:{value:"[]",computed:!1}},onDieToggle:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:"Callback when a die is toggled. Receives the die id."},readOnly:{required:!1,tsType:{name:"boolean"},description:"If true, dice cannot be toggled",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Optional heading label"}}};const _={title:"Suunnittelujarjestelma/Pelimekaniikka/DicePoolTracker",component:x,parameters:{layout:"centered",docs:{description:{component:"`DicePoolTracker` renders a pool of dice visually using `DiceIcon`.\r\nEach die can be toggled between active and removed (spent) states.\r\nDice are grouped by face type and sorted in ascending order.\r\n\nDesigned for tracking Sisu pools but generic enough for any dice-pool mechanic."}}},tags:["autodocs"],argTypes:{readOnly:{control:"boolean"},label:{control:"text"}}},g=(m,s,d="")=>Array.from({length:m},(t,r)=>({id:`${d}d${s}-${r}`,faces:s})),n={args:{dice:g(3,6),label:"Sisu"},render:m=>{const[s,d]=h.useState([]);return e.jsx(x,{...m,removedIds:s,onDieToggle:t=>d(r=>r.includes(t)?r.filter(u=>u!==t):[...r,t])})}},a={args:{dice:[...g(3,6,"a"),...g(1,8,"b"),...g(1,12,"c")],label:"Sisu"},render:m=>{const[s,d]=h.useState([]);return e.jsx(x,{...m,removedIds:s,onDieToggle:t=>d(r=>r.includes(t)?r.filter(u=>u!==t):[...r,t])})}},o={args:{dice:g(3,8),removedIds:["d8-1"],label:"Sisu",readOnly:!0}},i={args:{dice:g(3,6),removedIds:["d6-0","d6-1","d6-2"],label:"Sisu",readOnly:!0}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Oletuspooli = () => {
  const [removed, setRemoved] = useState<string[]>([]);

  return (
    <DicePoolTracker
      dice={makeDice(3, 6)}
      label="Sisu"
      removedIds={removed}
      onDieToggle={(id) =>
        setRemoved((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        )
      }
    />
  );
};
`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const SekoitettuPooli = () => {
  const [removed, setRemoved] = useState<string[]>([]);

  return (
    <DicePoolTracker
      dice={[
        ...makeDice(3, 6, "a"),
        ...makeDice(1, 8, "b"),
        ...makeDice(1, 12, "c"),
      ]}
      label="Sisu"
      removedIds={removed}
      onDieToggle={(id) =>
        setRemoved((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        )
      }
    />
  );
};
`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const VainLuku = () => (
  <DicePoolTracker
    dice={makeDice(3, 8)}
    removedIds={["d8-1"]}
    label="Sisu"
    readOnly
  />
);
`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const TyhjaPooli = () => (
  <DicePoolTracker
    dice={makeDice(3, 6)}
    removedIds={["d6-0", "d6-1", "d6-2"]}
    label="Sisu"
    readOnly
  />
);
`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    dice: makeDice(3, 6),
    label: "Sisu"
  },
  render: args => {
    const [removed, setRemoved] = useState<string[]>([]);
    return <DicePoolTracker {...args} removedIds={removed} onDieToggle={id => setRemoved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])} />;
  }
}`,...n.parameters?.docs?.source},description:{story:"Oletuspooli 3×d6, interaktiivinen — klikkaa noppia vaihtaaksesi tilaa.",...n.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    dice: [...makeDice(3, 6, "a"), ...makeDice(1, 8, "b"), ...makeDice(1, 12, "c")],
    label: "Sisu"
  },
  render: args => {
    const [removed, setRemoved] = useState<string[]>([]);
    return <DicePoolTracker {...args} removedIds={removed} onDieToggle={id => setRemoved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])} />;
  }
}`,...a.parameters?.docs?.source},description:{story:"Sekoitettu pooli: 3×d6 + 1×d8 + 1×d12 — näyttää ryhmittelyn eri noppatyypeillä.",...a.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    dice: makeDice(3, 8),
    removedIds: ["d8-1"],
    label: "Sisu",
    readOnly: true
  }
}`,...o.parameters?.docs?.source},description:{story:"Vain luku -tila, osa nopista poistettu.",...o.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    dice: makeDice(3, 6),
    removedIds: ["d6-0", "d6-1", "d6-2"],
    label: "Sisu",
    readOnly: true
  }
}`,...i.parameters?.docs?.source},description:{story:"Kaikki nopat käytetty — näyttää tyhjän tilan viestin.",...i.parameters?.docs?.description}}};const $=["Oletuspooli","SekoitettuPooli","VainLuku","TyhjaPooli"];export{n as Oletuspooli,a as SekoitettuPooli,i as TyhjaPooli,o as VainLuku,$ as __namedExportsOrder,_ as default};
