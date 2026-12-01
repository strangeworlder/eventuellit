import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as q,r as v}from"./iframe-BIqWFfWk.js";import{B as y}from"./Button-BtuI7zOG.js";import{D as L}from"./DiceIcon-BtUSjqjQ.js";import{a as b,H as f}from"./Heading-Blr4uC14.js";import{I as k}from"./Icon-Cor-yAyC.js";import{u as M,p as I}from"./Theme-dzNtKhPL.js";import{T as K}from"./ToggleButton-CpFNIhWJ.js";import{c as w}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";const c=q.forwardRef(({className:m,maxDice:o,axes:d,attributeDie:h,onAllocationChange:u,availableDiceLabel:D="Käytettävissä olevat nopat",theme:j,...T},N)=>{const A=M(),S=I[j??A],[l,x]=v.useState(()=>{const t={};for(const a of d)t[a]=0;return t}),[g,P]=v.useState(null),R=Object.values(l).reduce((t,a)=>t+a,0),p=o-R,V=t=>{p>0&&x(a=>{const i={...a,[t]:(a[t]||0)+1};return u?.(i),i})},C=t=>{(l[t]||0)>0&&x(a=>{const i={...a,[t]:(a[t]||0)-1};return u?.(i),i})};return e.jsx("div",{ref:N,"data-theme":S,className:w("rounded-xl bg-[var(--theme-bg)] shadow-md ring-1 ring-current/10 relative overflow-hidden",m),...T,children:e.jsxs(b,{children:[e.jsx("div",{className:"absolute top-0 right-0 w-40 h-40 bg-[var(--theme-primary)]/8 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"}),e.jsxs("div",{className:"flex flex-nowrap justify-between items-end border-b border-current/20 px-6 pt-6 pb-4 relative z-10 gap-4",children:[e.jsxs("div",{className:"w-full mobile:w-auto",children:[e.jsx(f,{children:"Toiminnan Luonne"}),e.jsx("p",{className:"text-text-muted text-sm font-medium mt-1",children:"Jaa nopat vaadittujen ominaisuuksien kesken."})]}),e.jsxs("div",{className:"text-left mobile:text-right shrink-0",children:[e.jsxs("span",{className:"block text-5xl font-heading font-black text-[var(--theme-text)] leading-none",children:[p,e.jsxs("span",{className:"text-2xl text-text-subtle font-light",children:[" / ",o]})]}),e.jsx("span",{className:"text-xs text-[var(--theme-primary)] font-bold uppercase tracking-widest mt-1.5 block",children:D})]})]}),e.jsx("div",{className:"px-6 pb-6 pt-2 relative z-10",children:e.jsx(b,{children:d.map((t,a)=>e.jsxs("div",{className:w("flex flex-wrap items-center justify-between py-4 gap-4",a<d.length-1&&"border-b border-current/10"),children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 w-full desktop:w-auto flex-1 min-w-[200px]",children:[e.jsx(f,{className:"min-w-[120px]",children:t}),e.jsxs("div",{className:"flex flex-wrap gap-2 items-center flex-1 min-h-[40px]",children:[Array.from({length:50},(i,z)=>`${t}-token-${z+1}`).slice(0,l[t]||0).map(i=>e.jsx(L,{faces:20,size:"md",active:!0,className:"-rotate-3 hover:rotate-0 transition-transform"},i)),(l[t]||0)===0&&e.jsx("span",{className:"text-sm text-text-subtle italic whitespace-nowrap",children:"— Ei noppia —"})]})]}),e.jsxs("div",{className:"flex items-center gap-3 shrink-0",children:[h&&e.jsxs(K,{pressed:g===t,onClick:()=>P(g===t?null:t),children:["+1",h]}),e.jsxs("div",{className:"flex gap-1.5",children:[e.jsx(y,{variant:"outline",size:"icon",onClick:()=>C(t),disabled:(l[t]||0)===0,"aria-label":`Poista noppa kohteesta ${t}`,children:e.jsx(k,{name:"minus",size:16})}),e.jsx(y,{variant:"outline",size:"icon",onClick:()=>V(t),disabled:p===0,"aria-label":`Lisää noppa kohteeseen ${t}`,children:e.jsx(k,{name:"plus",size:16})})]})]})]},t))})})]})})});c.displayName="DicePoolAllocator";c.__docgenInfo={description:`An interactive dice pool allocation widget. Players distribute a fixed pool of d20s
across named action axes, with an optional attribute die toggle per axis.

@summary pre-roll: distribute a d20 pool across action axes; use DicePoolTracker for tracking spent dice

Follows the **primary component** pattern from the design system — it swaps to a
contrasting \`data-theme\` based on its parent theme context (via \`primaryThemeMap\`),
so that all children inherit correct contrast automatically from the CSS theme system.

The \`theme\` prop overrides the inherited context theme before the primary swap is applied.`,methods:[],displayName:"DicePoolAllocator",props:{maxDice:{required:!0,tsType:{name:"number"},description:""},availableDiceLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Käytettävissä olevat nopat"',computed:!1}},onAllocationChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(allocation: Record<string, number>) => void",signature:{arguments:[{type:{name:"Record",elements:[{name:"string"},{name:"number"}],raw:"Record<string, number>"},name:"allocation"}],return:{name:"void"}}},description:""},axes:{required:!0,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},attributeDie:{required:!1,tsType:{name:"union",raw:'"n4" | "n6" | "n8" | "n10" | "n12" | null',elements:[{name:"literal",value:'"n4"'},{name:"literal",value:'"n6"'},{name:"literal",value:'"n8"'},{name:"literal",value:'"n10"'},{name:"literal",value:'"n12"'},{name:"null"}]},description:""},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"The theme context to apply, which modifies the component's CSS variables."}}};const Y={title:"Suunnittelujarjestelma/Pelimekaniikka/DicePoolAllocator",component:c,parameters:{layout:"centered",docs:{description:{component:"`DicePoolAllocator` is an interactive dice-pool widget for distributing a fixed pool\r\nof d20s across named action axes, with an optional attribute die toggle per axis.\r\n\nIt follows the **primary component** pattern from the design system: it resolves its\r\ndisplayed `data-theme` via `primaryThemeMap` based on the inherited parent theme context,\r\nensuring accessible contrast on any background without manual colour overrides.\r\n\nThe `theme` prop overrides the inherited context before the primary swap is applied —\r\nuseful when placing the widget inside a layout that doesn't participate in the theme tree."}}},tags:["autodocs"],argTypes:{theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"],description:"Theme context to apply. Resolved via primaryThemeMap before rendering."},maxDice:{control:"number",description:"Total number of d20s in the pool."},attributeDie:{control:"select",options:[null,"n4","n6","n8","n10","n12"],description:"Optional attribute die toggle shown per axis."},availableDiceLabel:{control:"text",description:"Label shown below the remaining dice counter."}}},r={args:{maxDice:5,axes:["Nopea","Äänetön","Tarkka"],attributeDie:"n8"}},n={args:{maxDice:4,axes:["Vahva","Sulava","Varovainen"],attributeDie:"n6",theme:"primary-dark"}},s={tags:["!manifest"],args:{maxDice:3,axes:[]},render:()=>{const m=["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"];return e.jsx("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-8",children:m.map(o=>e.jsxs("div",{children:[e.jsx("p",{className:"font-bold text-center mb-2",children:o}),e.jsx(c,{theme:o,maxDice:3,axes:["Voima","Ketteryys"],attributeDie:"n4"})]},o))})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Default = () => (
  <DicePoolAllocator
    maxDice={5}
    axes={["Nopea", "Äänetön", "Tarkka"]}
    attributeDie="n8"
  />
);
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const CustomTheme = () => (
  <DicePoolAllocator
    maxDice={4}
    axes={["Vahva", "Sulava", "Varovainen"]}
    attributeDie="n6"
    theme="primary-dark"
  />
);
`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const ThemeShowcase = () => {
  const themes = [
    "base",
    "inverted",
    "primary-light",
    "primary-dark",
    "secondary-light",
    "secondary-dark",
    "accent-light",
    "accent-dark",
  ] as const;

  return (
    <div className="grid grid-cols-1 tablet:grid-cols-2 gap-8">
      {themes.map((theme) => (
        <div key={theme}>
          <p className="font-bold text-center mb-2">{theme}</p>
          <DicePoolAllocator
            theme={theme}
            maxDice={3}
            axes={["Voima", "Ketteryys"]}
            attributeDie="n4"
          />
        </div>
      ))}
    </div>
  );
};
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    maxDice: 5,
    axes: ["Nopea", "Äänetön", "Tarkka"],
    attributeDie: "n8"
  }
}`,...r.parameters?.docs?.source},description:{story:"The default allocation widget with three axes and an attribute die.\r\nNotice how the component resolves its own theme via `primaryThemeMap` —\r\non the default (base) background, it swaps to `primary-dark`.",...r.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    maxDice: 4,
    axes: ["Vahva", "Sulava", "Varovainen"],
    attributeDie: "n6",
    theme: "primary-dark"
  }
}`,...n.parameters?.docs?.source},description:{story:"Demonstrates the effect of an explicit `theme` prop.\r\nThe `primary-dark` context causes the allocator to swap to `secondary-light`.",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  args: {
    maxDice: 3,
    axes: []
  },
  render: () => {
    const themes = ["base", "inverted", "primary-light", "primary-dark", "secondary-light", "secondary-dark", "accent-light", "accent-dark"] as const;
    return <div className="grid grid-cols-1 tablet:grid-cols-2 gap-8">\r
        {themes.map(theme => <div key={theme}>\r
            <p className="font-bold text-center mb-2">{theme}</p>\r
            <DicePoolAllocator theme={theme} maxDice={3} axes={["Voima", "Ketteryys"]} attributeDie="n4" />\r
          </div>)}\r
      </div>;
  }
}`,...s.parameters?.docs?.source},description:{story:"Renders the allocator across every theme context to verify the `primaryThemeMap`\r\nswap produces accessible colour contrast in all combinations.",...s.parameters?.docs?.description}}};const Z=["Default","CustomTheme","ThemeShowcase"];export{n as CustomTheme,r as Default,s as ThemeShowcase,Z as __namedExportsOrder,Y as default};
