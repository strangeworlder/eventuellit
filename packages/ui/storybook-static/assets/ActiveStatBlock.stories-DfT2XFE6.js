import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as N,r as q}from"./iframe-BIqWFfWk.js";import{B as b}from"./Button-BtuI7zOG.js";import{a as A,H as z}from"./Heading-Blr4uC14.js";import{I as v}from"./Icon-Cor-yAyC.js";import{u as P,T as K,p as C}from"./Theme-dzNtKhPL.js";import{c as f}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";const p=N.forwardRef(({className:a,label:r,value:m,maxValue:h,icon:d,onIncrement:x,onDecrement:T,minAllowed:S=0,maxAllowed:w=1/0,variant:c="outline",theme:g,...j},I)=>{const V=P(),k=g??V,y=c==="surface"?C[k]:g,B=y??k;return e.jsx(K.Provider,{value:B,children:e.jsxs("div",{ref:I,"data-theme":y,"data-variant":c,className:f("flex flex-col p-6 rounded-xl shadow-sm gap-3 transition-all duration-200 relative overflow-hidden",{"ds-luminous-surface text-[var(--theme-text)]":c==="surface","ds-luminous-surface border-[var(--theme-secondary)] text-[var(--theme-secondary)]":c==="outline","bg-[var(--theme-bg)] text-[var(--theme-accent)] border-b-4 border-b-[var(--theme-accent)] border-t-0 border-l-0 border-r-0":c==="highlight"},a),...j,children:[e.jsxs(A,{children:[e.jsxs("div",{className:f("flex items-center gap-3 pb-3 border-b border-b-[var(--theme-border-soft)]",{"border-b-[var(--theme-secondary)]":c==="outline","border-b-[var(--theme-accent)]":c==="highlight"}),children:[d&&e.jsx(v,{name:d,size:24,className:"shrink-0"}),e.jsx(z,{children:r})]}),e.jsxs("div",{className:"flex items-center justify-between mt-1",children:[e.jsx(b,{variant:"outline",size:"icon",onClick:T,disabled:m<=S,"aria-label":`Vähennä ${r}`,children:e.jsx(v,{name:"minus",size:16})}),e.jsxs("div",{className:"flex items-baseline gap-1 mx-4",children:[e.jsx("span",{className:"text-4xl text-[var(--theme-text)] font-heading font-black leading-none",children:m}),h!==void 0&&e.jsxs("span",{className:"text-lg font-bold leading-none",children:["/ ",h]})]}),e.jsx(b,{variant:"outline",size:"icon",onClick:x,disabled:m>=(h??w),"aria-label":`Lisää ${r}`,children:e.jsx(v,{name:"plus",size:16})})]})]}),d&&e.jsx(v,{name:d,size:128,className:"-top-6 -left-6 absolute opacity-5"})]})})});p.displayName="ActiveStatBlock";p.__docgenInfo={description:`Interactive stat tile with +/− increment/decrement buttons.
Use when the stat value changes during play (e.g. Sisu, HP).
For read-only display use StatBlock instead.

@summary interactive stat tile with +/− controls; use StatBlock for read-only display`,methods:[],displayName:"ActiveStatBlock",props:{label:{required:!0,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"number"},description:""},maxValue:{required:!1,tsType:{name:"number"},description:""},icon:{required:!1,tsType:{name:"union",raw:"keyof typeof lucideIcons | CustomIconName",elements:[{name:"union",raw:"keyof typeof lucideIcons",elements:[{name:"literal",value:"anchor"},{name:"literal",value:'"book-marked"'},{name:"literal",value:"calendar"},{name:"literal",value:'"corner-down-left"'},{name:"literal",value:"hash"},{name:"literal",value:"compass"},{name:"literal",value:"download"},{name:"literal",value:"home"},{name:"literal",value:"inbox"},{name:"literal",value:"info"},{name:"literal",value:'"heart-pulse"'},{name:"literal",value:"link"},{name:"literal",value:"lock"},{name:"literal",value:"pencil"},{name:"literal",value:"send"},{name:"literal",value:'"shield-alert"'},{name:"literal",value:"search"},{name:"literal",value:"dice5"},{name:"literal",value:"book"},{name:"literal",value:"globe"},{name:"literal",value:"loader2"},{name:"literal",value:'"log-in"'},{name:"literal",value:'"log-out"'},{name:"literal",value:"map"},{name:"literal",value:"menu"},{name:"literal",value:"minus"},{name:"literal",value:"settings"},{name:"literal",value:"shield"},{name:"literal",value:'"trash-2"'},{name:"literal",value:"upload"},{name:"literal",value:"user"},{name:"literal",value:'"user-circle"'},{name:"literal",value:'"user-plus"'},{name:"literal",value:"zap"}]},{name:"union",raw:`| "alert-triangle"
| "arrow-right"
| "check-square"
| "check"
| "chevron-down"
| "chevron-left"
| "chevron-right"
| "chevron-up"
| "circle-check"
| "circle-x"
| "clock"
| "file-cabinet"
| "file-folder"
| "file-text"
| "flame"
| "gear"
| "link"
| "list-checks"
| "login"
| "logout"
| "mask"
| "player-character"
| "plus"
| "rulebook"
| "sparkles"
| "world"
| "x"`,elements:[{name:"literal",value:'"alert-triangle"'},{name:"literal",value:'"arrow-right"'},{name:"literal",value:'"check-square"'},{name:"literal",value:'"check"'},{name:"literal",value:'"chevron-down"'},{name:"literal",value:'"chevron-left"'},{name:"literal",value:'"chevron-right"'},{name:"literal",value:'"chevron-up"'},{name:"literal",value:'"circle-check"'},{name:"literal",value:'"circle-x"'},{name:"literal",value:'"clock"'},{name:"literal",value:'"file-cabinet"'},{name:"literal",value:'"file-folder"'},{name:"literal",value:'"file-text"'},{name:"literal",value:'"flame"'},{name:"literal",value:'"gear"'},{name:"literal",value:'"link"'},{name:"literal",value:'"list-checks"'},{name:"literal",value:'"login"'},{name:"literal",value:'"logout"'},{name:"literal",value:'"mask"'},{name:"literal",value:'"player-character"'},{name:"literal",value:'"plus"'},{name:"literal",value:'"rulebook"'},{name:"literal",value:'"sparkles"'},{name:"literal",value:'"world"'},{name:"literal",value:'"x"'}]}]},description:""},onIncrement:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onDecrement:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minAllowed:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},maxAllowed:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"Infinity",computed:!0}},variant:{required:!1,tsType:{name:"union",raw:'"surface" | "outline" | "highlight"',elements:[{name:"literal",value:'"surface"'},{name:"literal",value:'"outline"'},{name:"literal",value:'"highlight"'}]},description:"",defaultValue:{value:'"outline"',computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};const O={title:"Suunnittelujarjestelma/Molekyylit/ActiveStatBlock",component:p,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","accent"]},theme:{control:"select",options:["base","red","blue","green","yellow","purple","primary","secondary","accent","primary-dark","secondary-dark","accent-dark"]},value:{control:"number"},maxValue:{control:"number"},minAllowed:{control:"number"},maxAllowed:{control:"number"}}},u=a=>{const[r,m]=q.useState(a.value||0);return e.jsx(p,{...a,value:r,onIncrement:()=>m(r+1),onDecrement:()=>m(r-1)})},l={render:a=>e.jsx(u,{...a}),args:{label:"Terveys",value:10,maxValue:20,icon:"zap"}},n={render:a=>e.jsx(u,{...a}),args:{label:"Panssari",value:5,icon:"rulebook"}},t={render:a=>e.jsx(u,{...a}),args:{label:"Kestävyys",value:100,maxValue:100}},s={render:a=>e.jsx(u,{...a}),args:{label:"Taikapisteet",value:15,maxValue:50,variant:"highlight",icon:"sparkles"}},i={render:a=>e.jsx(u,{...a}),args:{label:"Kesto",value:8,maxValue:12,variant:"surface",icon:"shield"}},o={tags:["!manifest"],render:()=>{const a=["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"];return e.jsx("div",{className:"grid grid-cols-2 desktop:grid-cols-4 gap-4",children:a.map(r=>e.jsx(u,{theme:r,label:r,value:10,maxValue:20,icon:"sparkles"},r))})},args:{label:"Teema",value:10}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const Default = () => (
  <InteractiveStatBlock label="Terveys" value={10} maxValue={20} icon="zap" />
);
`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const NoMaxValue = () => (
  <InteractiveStatBlock label="Panssari" value={5} icon="rulebook" />
);
`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const WithoutIcon = () => (
  <InteractiveStatBlock label="Kestävyys" value={100} maxValue={100} />
);
`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Accent = () => (
  <InteractiveStatBlock
    label="Taikapisteet"
    value={15}
    maxValue={50}
    variant="highlight"
    icon="sparkles"
  />
);
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Primary = () => (
  <InteractiveStatBlock
    label="Kesto"
    value={8}
    maxValue={12}
    variant="surface"
    icon="shield"
  />
);
`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const ThemeShowcase = () => {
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
    <div className="grid grid-cols-2 desktop:grid-cols-4 gap-4">
      {themes.map((theme) => (
        <InteractiveStatBlock
          key={theme}
          theme={theme as Theme}
          label={theme}
          value={10}
          maxValue={20}
          icon="sparkles"
        />
      ))}
    </div>
  );
};
`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveStatBlock {...args} />,
  args: {
    label: "Terveys",
    value: 10,
    maxValue: 20,
    icon: "zap"
  }
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveStatBlock {...args} />,
  args: {
    label: "Panssari",
    value: 5,
    icon: "rulebook"
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveStatBlock {...args} />,
  args: {
    label: "Kestävyys",
    value: 100,
    maxValue: 100
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveStatBlock {...args} />,
  args: {
    label: "Taikapisteet",
    value: 15,
    maxValue: 50,
    variant: "highlight",
    icon: "sparkles"
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveStatBlock {...args} />,
  args: {
    label: "Kesto",
    value: 8,
    maxValue: 12,
    variant: "surface",
    icon: "shield"
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  render: () => {
    const themes = ["base", "inverted", "primary-light", "primary-dark", "secondary-light", "secondary-dark", "accent-light", "accent-dark"];
    return <div className="grid grid-cols-2 desktop:grid-cols-4 gap-4">\r
        {themes.map(theme => <InteractiveStatBlock key={theme} theme={theme as Theme} label={theme} value={10} maxValue={20} icon="sparkles" />)}\r
      </div>;
  },
  args: {
    label: "Teema",
    value: 10
  }
}`,...o.parameters?.docs?.source}}};const U=["Default","NoMaxValue","WithoutIcon","Accent","Primary","ThemeShowcase"];export{s as Accent,l as Default,n as NoMaxValue,i as Primary,o as ThemeShowcase,t as WithoutIcon,U as __namedExportsOrder,O as default};
