import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as h}from"./iframe-BIqWFfWk.js";import{c as u}from"./utils-Cybe0lA3.js";import{T as o}from"./Text-DrkO5D3k.js";import"./preload-helper-PPVm8Dsz.js";const n=h.forwardRef(({className:a,variant:d="inline",theme:l,children:c,...m},p)=>{const v=d==="kbd"?"kbd":"code";return e.jsx(v,{ref:p,"data-theme":l,className:u("font-mono rounded-sm text-[0.875em] leading-none",{"bg-[var(--theme-surface-tint)] text-[var(--theme-text)] px-1.5 py-0.5":d==="inline","bg-[var(--theme-surface-tint)] text-[var(--theme-text)] px-1.5 py-0.5 border border-[var(--theme-border-medium)] shadow-[inset_0_-2px_0_var(--theme-border-medium)]":d==="kbd"},a),...m,children:c})});n.displayName="Code";n.__docgenInfo={description:"Code renders inline monospace text for code snippets, terminal commands,\nfile paths, and keyboard shortcuts.\n\nFor block code (multi-line), use the `<pre><code>` pattern directly or\nthe `MarkdownRenderer` which handles fenced code blocks.",methods:[],displayName:"Code",props:{variant:{required:!1,tsType:{name:"union",raw:'"inline" | "kbd"',elements:[{name:"literal",value:'"inline"'},{name:"literal",value:'"kbd"'}]},description:"Visual style of the code element.\n- `inline` (default): Inline monospace snippet with a tinted background.\n- `kbd`: Keyboard shortcut styling with border.",defaultValue:{value:'"inline"',computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Theme override"}}};const C={title:"Suunnittelujarjestelma/Atomit/Code",component:n,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["inline","kbd"]},theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},r={args:{variant:"inline",children:"noppaPooli.heitä()"},render:a=>e.jsxs(o,{children:["Kutsu ",e.jsx(n,{...a})," aloittaaksesi kierroksen."]})},t={args:{variant:"kbd",children:"Enter"},render:a=>e.jsxs(o,{children:["Vahvista valintasi painamalla ",e.jsx(n,{...a}),"."]})},i={render:()=>e.jsxs("div",{className:"flex flex-col gap-4 max-w-md",children:[e.jsxs(o,{children:["Suorita komento ",e.jsx(n,{variant:"inline",children:"npm run dev"})," käynnistääksesi palvelimen."]}),e.jsxs(o,{children:["Tallenna tiedosto painamalla ",e.jsx(n,{variant:"kbd",children:"Ctrl"})," ",e.jsx(n,{variant:"kbd",children:"S"}),"."]}),e.jsxs(o,{children:["Polku on ",e.jsx(n,{variant:"inline",children:"/apps/host/src/index.tsx"}),"."]})]})},s={parameters:{layout:"padded"},render:()=>e.jsx("div",{className:"grid grid-cols-1 mobile:grid-cols-2 gap-6",children:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"].map(a=>e.jsxs("div",{"data-theme":a,className:"p-4 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border-soft)]",children:[e.jsx(o,{variant:"caption",className:"mb-2",children:a}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(n,{variant:"inline",theme:a,children:"muuttuja"}),e.jsx(n,{variant:"kbd",theme:a,children:"Esc"})]})]},a))})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Koodi = () => (
  <Text>
    Kutsu <Code variant="inline">noppaPooli.heitä()</Code>aloittaaksesi
    kierroksen.
  </Text>
);
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const NappainKomento = () => (
  <Text>
    Vahvista valintasi painamalla <Code variant="kbd">Enter</Code>.
  </Text>
);
`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Moninainen = () => (
  <div className="flex flex-col gap-4 max-w-md">
    <Text>
      Suorita komento <Code variant="inline">npm run dev</Code> käynnistääksesi
      palvelimen.
    </Text>
    <Text>
      Tallenna tiedosto painamalla <Code variant="kbd">Ctrl</Code>{" "}
      <Code variant="kbd">S</Code>.
    </Text>
    <Text>
      Polku on <Code variant="inline">/apps/host/src/index.tsx</Code>.
    </Text>
  </div>
);
`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Teemat = () => (
  <div className="grid grid-cols-1 mobile:grid-cols-2 gap-6">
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
    ).map((theme) => (
      <div
        key={theme}
        data-theme={theme}
        className="p-4 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border-soft)]"
      >
        <Text variant="caption" className="mb-2">
          {theme}
        </Text>
        <div className="flex flex-wrap gap-2">
          <Code variant="inline" theme={theme}>
            muuttuja
          </Code>
          <Code variant="kbd" theme={theme}>
            Esc
          </Code>
        </div>
      </div>
    ))}
  </div>
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "inline",
    children: "noppaPooli.heitä()"
  },
  render: args => <Text>\r
      Kutsu <Code {...args} /> aloittaaksesi kierroksen.\r
    </Text>
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "kbd",
    children: "Enter"
  },
  render: args => <Text>\r
      Vahvista valintasi painamalla <Code {...args} />.\r
    </Text>
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4 max-w-md">\r
      <Text>\r
        Suorita komento <Code variant="inline">npm run dev</Code> käynnistääksesi palvelimen.\r
      </Text>\r
      <Text>\r
        Tallenna tiedosto painamalla <Code variant="kbd">Ctrl</Code> <Code variant="kbd">S</Code>.\r
      </Text>\r
      <Text>\r
        Polku on <Code variant="inline">/apps/host/src/index.tsx</Code>.\r
      </Text>\r
    </div>
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "padded"
  },
  render: () => <div className="grid grid-cols-1 mobile:grid-cols-2 gap-6">\r
      {(["base", "inverted", "primary-light", "primary-dark", "secondary-light", "secondary-dark", "accent-light", "accent-dark"] as const).map(theme => <div key={theme} data-theme={theme} className="p-4 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border-soft)]">\r
          <Text variant="caption" className="mb-2">\r
            {theme}\r
          </Text>\r
          <div className="flex flex-wrap gap-2">\r
            <Code variant="inline" theme={theme}>\r
              muuttuja\r
            </Code>\r
            <Code variant="kbd" theme={theme}>\r
              Esc\r
            </Code>\r
          </div>\r
        </div>)}\r
    </div>
}`,...s.parameters?.docs?.source}}};const T=["Koodi","NappainKomento","Moninainen","Teemat"];export{r as Koodi,i as Moninainen,t as NappainKomento,s as Teemat,T as __namedExportsOrder,C as default};
