import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as i}from"./iframe-BIqWFfWk.js";import{T as o}from"./ToggleButton-CpFNIhWJ.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const x={title:"Suunnittelujarjestelma/Atomit/ToggleButton",component:o,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{pressed:{control:"boolean"},theme:{control:"select",options:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},t={args:{pressed:!0,children:"+1n6"}},n={args:{pressed:!1,children:"+1n6"}},e={render:r=>{const[c,d]=i.useState(r.pressed);return a.jsx(o,{...r,pressed:c,onClick:()=>d(p=>!p),children:"+1n6"})},args:{pressed:!1}},s={render:()=>a.jsx("div",{className:"flex flex-col gap-4 p-4",children:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"].map(r=>a.jsxs("div",{className:"flex items-center gap-4 p-3 rounded-sm","data-theme":r,children:[a.jsx("span",{className:"text-xs text-[var(--theme-text)]/60 w-32 font-mono",children:r}),a.jsx(o,{pressed:!1,theme:r,children:"+1n8"}),a.jsx(o,{pressed:!0,theme:r,children:"+1n8"})]},r))}),args:{pressed:!1}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Aktiivinen = () => <ToggleButton pressed>+1n6</ToggleButton>;
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Passiivinen = () => <ToggleButton pressed={false}>+1n6</ToggleButton>;
`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Interaktiivinen = () => {
  const [pressed, setPressed] = useState(args.pressed);

  return (
    <ToggleButton pressed={pressed} onClick={() => setPressed((p) => !p)}>
      +1n6
    </ToggleButton>
  );
};
`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Teemat = () => (
  <div className="flex flex-col gap-4 p-4">
    {(
      [
        "base",
        "inverted",
        "primary-light",
        "primary-dark",
        "secondary-light",
        "secondary-dark",
        "accent-light",
        "accent-dark",
      ] as const
    ).map((t) => (
      <div
        key={t}
        className="flex items-center gap-4 p-3 rounded-sm"
        data-theme={t}
      >
        <span className="text-xs text-[var(--theme-text)]/60 w-32 font-mono">
          {t}
        </span>
        <ToggleButton pressed={false} theme={t}>
          +1n8
        </ToggleButton>
        <ToggleButton pressed={true} theme={t}>
          +1n8
        </ToggleButton>
      </div>
    ))}
  </div>
);
`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: true,
    children: "+1n6"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: false,
    children: "+1n6"
  }
}`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [pressed, setPressed] = useState(args.pressed);
    return <ToggleButton {...args} pressed={pressed} onClick={() => setPressed(p => !p)}>\r
        +1n6\r
      </ToggleButton>;
  },
  args: {
    pressed: false
  }
}`,...e.parameters?.docs?.source},description:{story:"Interactive controlled example — click to toggle",...e.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4 p-4">\r
      {(["base", "inverted", "primary-light", "primary-dark", "secondary-light", "secondary-dark", "accent-light", "accent-dark"] as const).map(t => <div key={t} className="flex items-center gap-4 p-3 rounded-sm" data-theme={t}>\r
          <span className="text-xs text-[var(--theme-text)]/60 w-32 font-mono">{t}</span>\r
          <ToggleButton pressed={false} theme={t}>\r
            +1n8\r
          </ToggleButton>\r
          <ToggleButton pressed={true} theme={t}>\r
            +1n8\r
          </ToggleButton>\r
        </div>)}\r
    </div>,
  args: {
    pressed: false
  }
}`,...s.parameters?.docs?.source},description:{story:"Side-by-side comparison across themes",...s.parameters?.docs?.description}}};const v=["Aktiivinen","Passiivinen","Interaktiivinen","Teemat"];export{t as Aktiivinen,e as Interaktiivinen,n as Passiivinen,s as Teemat,v as __namedExportsOrder,x as default};
