import{j as e}from"./jsx-runtime-u17CrQMm.js";import{G as o}from"./GameTerm-C7n_ktjc.js";import{T as c}from"./Text-DrkO5D3k.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const u={title:"Suunnittelujarjestelma/Atomit/GameTerm",component:o,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","accent","emphasis","label"]}}},a={args:{children:"Sisupiste"},render:n=>e.jsxs(c,{children:["Heitä yksi ",e.jsx(o,{...n})," lisää."]})},r={args:{variant:"emphasis",children:"n20"},render:n=>e.jsxs(c,{children:["Vahinkoa heitetään yhdellä ",e.jsx(o,{...n})," nopalla."]})},s={args:{variant:"accent",children:"5n10"},render:n=>e.jsxs(c,{children:["Noppapoolisi koko on ",e.jsx(o,{...n}),"."]})},t={args:{variant:"label",children:"Tyypit:"},render:n=>e.jsx("ul",{className:"list-none space-y-4",children:e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-[var(--theme-accent)] mr-3 font-bold",children:"▶"}),e.jsxs("div",{children:[e.jsx(o,{...n}),e.jsx("span",{className:"text-lg ml-2 text-[var(--theme-text)]",children:"Sotilas tai Ekspertti."})]})]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Default = (args) => (
  <Text>Heitä yksi {<GameTerm {...args} />} lisää.</Text>
);
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const PrimaryVariant = (args) => (
  <Text>Vahinkoa heitetään yhdellä {<GameTerm {...args} />} nopalla.</Text>
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const AccentVariant = (args) => (
  <Text>Noppapoolisi koko on {<GameTerm {...args} />}.</Text>
);
`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const LabelVariant = () => (
  <ul className="list-none space-y-4">
    <li className="flex items-start">
      <span className="text-[var(--theme-accent)] mr-3 font-bold">▶</span>
      <div>
        <GameTerm variant="label">Tyypit:</GameTerm>
        <span className="text-lg ml-2 text-[var(--theme-text)]">
          Sotilas tai Ekspertti.
        </span>
      </div>
    </li>
  </ul>
);
`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Sisupiste"
  },
  render: args => <Text>Heitä yksi {<GameTerm {...args} />} lisää.</Text>
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "emphasis",
    children: "n20"
  },
  render: args => <Text>Vahinkoa heitetään yhdellä {<GameTerm {...args} />} nopalla.</Text>
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "accent",
    children: "5n10"
  },
  render: args => <Text>Noppapoolisi koko on {<GameTerm {...args} />}.</Text>
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "label",
    children: "Tyypit:"
  },
  render: args => <ul className="list-none space-y-4">\r
      <li className="flex items-start">\r
        <span className="text-[var(--theme-accent)] mr-3 font-bold">▶</span>\r
        <div>\r
          <GameTerm {...args} />\r
          <span className="text-lg ml-2 text-[var(--theme-text)]">Sotilas tai Ekspertti.</span>\r
        </div>\r
      </li>\r
    </ul>
}`,...t.parameters?.docs?.source}}};const h=["Default","PrimaryVariant","AccentVariant","LabelVariant"];export{s as AccentVariant,a as Default,t as LabelVariant,r as PrimaryVariant,h as __namedExportsOrder,u as default};
