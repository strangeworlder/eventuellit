import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as h}from"./iframe-BIqWFfWk.js";import{I as S}from"./Icon-Cor-yAyC.js";import{c as f}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";function x(l){const d=typeof l=="string"?new Date(l):l,p=Math.max(0,d.getTime()-Date.now()),c=Math.floor(p/1e3);return{days:Math.floor(c/86400),hours:Math.floor(c%86400/3600),minutes:Math.floor(c%3600/60),seconds:c%60,totalMs:p}}const a=h.forwardRef(({className:l,deadline:d,expiredLabel:p="Päättynyt",urgentThresholdHours:c=24,size:u="default",theme:D,...k},j)=>{const[t,C]=h.useState(()=>x(d));h.useEffect(()=>{C(x(d));const g=setInterval(()=>{C(x(d))},1e3);return()=>clearInterval(g)},[d]);const N=t.totalMs===0,T=!N&&t.totalMs<c*36e5;if(N)return e.jsxs("div",{ref:j,"data-theme":D,className:f("font-sans inline-flex items-center gap-1.5 text-[var(--theme-text-subtle)]",u==="compact"?"text-xs":"text-sm",l),...k,children:[e.jsx(S,{name:"clock",size:u==="compact"?16:22,"aria-hidden":!0}),e.jsx("span",{className:"font-heading font-bold uppercase tracking-widest",children:p})]});const m=[];return t.days>0&&m.push({value:t.days,label:"pv"}),m.push({value:t.hours,label:"t"}),m.push({value:t.minutes,label:"min"}),t.days===0&&m.push({value:t.seconds,label:"s"}),e.jsxs("div",{ref:j,"data-theme":D,className:f("font-sans inline-flex items-center gap-2",T?"text-[var(--theme-primary)] animate-[aspect-pulse_3s_ease-in-out_infinite]":"text-[var(--theme-secondary)]",l),...k,children:[e.jsx(S,{name:"clock",size:u==="compact"?16:22,className:"shrink-0","aria-hidden":!0}),e.jsx("span",{className:"inline-flex items-baseline gap-1",children:m.map(({value:g,label:b})=>e.jsxs("span",{className:"inline-flex items-baseline gap-0.5",children:[e.jsx("span",{className:f("font-heading font-black tabular-nums",u==="compact"?"text-sm":"text-base"),children:String(g).padStart(2,"0")}),e.jsx("span",{className:f("font-heading uppercase tracking-widest opacity-70",u==="compact"?"text-[0.6rem]":"text-xs"),children:b})]},b))})]})});a.displayName="CountdownDisplay";a.__docgenInfo={description:`Live-updating countdown timer showing time remaining until a deadline.
Escalates to urgent styling when below \`urgentThresholdHours\`.

@summary live countdown to deadline; escalates to primary color when urgent`,methods:[],displayName:"CountdownDisplay",props:{deadline:{required:!0,tsType:{name:"union",raw:"Date | string",elements:[{name:"Date"},{name:"string"}]},description:"The target deadline as a Date or ISO string."},expiredLabel:{required:!1,tsType:{name:"string"},description:'Label shown when the deadline has passed. Defaults to "Päättynyt".',defaultValue:{value:'"Päättynyt"',computed:!1}},urgentThresholdHours:{required:!1,tsType:{name:"number"},description:"Hours threshold below which styling escalates to urgent. Defaults to 24.",defaultValue:{value:"24",computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"default" | "compact"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"compact"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};const w=new Date(Date.now()+2*3600*1e3).toISOString(),y=new Date(Date.now()+72*3600*1e3).toISOString(),v=new Date(Date.now()-1e3).toISOString(),_={title:"Suunnittelujarjestelma/Atomit/CountdownDisplay",component:a,tags:["autodocs"],argTypes:{size:{control:"select",options:["default","compact"]}}},n={args:{deadline:y}},s={name:"Kiireellinen (alle 24 t)",args:{deadline:w}},r={name:"Päättynyt",args:{deadline:v}},o={args:{deadline:y,size:"compact"}},i={render:()=>e.jsxs("div",{className:"flex flex-col gap-4 p-4",children:[e.jsx(a,{deadline:y}),e.jsx(a,{deadline:w}),e.jsx(a,{deadline:v}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx(a,{deadline:y,size:"compact"}),e.jsx(a,{deadline:w,size:"compact"}),e.jsx(a,{deadline:v,size:"compact"})]})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Normaali = () => <CountdownDisplay deadline={future3d} />;
`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Kiireellinen = () => <CountdownDisplay deadline={future2h} />;
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Paattynyt = () => <CountdownDisplay deadline={past} />;
`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Kompakti = () => <CountdownDisplay deadline={future3d} size="compact" />;
`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const KaikkiTilat = () => (
  <div className="flex flex-col gap-4 p-4">
    <CountdownDisplay deadline={future3d} />
    <CountdownDisplay deadline={future2h} />
    <CountdownDisplay deadline={past} />
    <div className="flex gap-4">
      <CountdownDisplay deadline={future3d} size="compact" />
      <CountdownDisplay deadline={future2h} size="compact" />
      <CountdownDisplay deadline={past} size="compact" />
    </div>
  </div>
);
`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    deadline: future3d
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Kiireellinen (alle 24 t)",
  args: {
    deadline: future2h
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Päättynyt",
  args: {
    deadline: past
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    deadline: future3d,
    size: "compact"
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4 p-4">\r
      <CountdownDisplay deadline={future3d} />\r
      <CountdownDisplay deadline={future2h} />\r
      <CountdownDisplay deadline={past} />\r
      <div className="flex gap-4">\r
        <CountdownDisplay deadline={future3d} size="compact" />\r
        <CountdownDisplay deadline={future2h} size="compact" />\r
        <CountdownDisplay deadline={past} size="compact" />\r
      </div>\r
    </div>
}`,...i.parameters?.docs?.source}}};const L=["Normaali","Kiireellinen","Paattynyt","Kompakti","KaikkiTilat"];export{i as KaikkiTilat,s as Kiireellinen,o as Kompakti,n as Normaali,r as Paattynyt,L as __namedExportsOrder,_ as default};
