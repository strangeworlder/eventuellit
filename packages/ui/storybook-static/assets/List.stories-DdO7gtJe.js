import{j as e}from"./jsx-runtime-u17CrQMm.js";import{L as a,a as i}from"./List-C659Fe9q.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const L={title:"Suunnittelujarjestelma/Molekyylit/List",component:a,parameters:{layout:"padded"},tags:["autodocs"]},t={args:{as:"ul"},render:n=>e.jsxs(a,{...n,children:[e.jsx(i,{children:"First item"}),e.jsx(i,{children:"Second item"}),e.jsx(i,{children:"Third item"})]})},s={args:{as:"ol"},render:n=>e.jsxs(a,{...n,children:[e.jsx(i,{children:"First step"}),e.jsx(i,{children:"Second step"}),e.jsx(i,{children:"Third step"})]})},r={args:{as:"ul",variant:"unbulleted"},render:n=>e.jsxs(a,{...n,children:[e.jsx(i,{children:"Item without bullets"}),e.jsx(i,{children:"Another item"})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Unordered = () => (
  <List as="ul">
    <ListItem>First item</ListItem>
    <ListItem>Second item</ListItem>
    <ListItem>Third item</ListItem>
  </List>
);
`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Ordered = () => (
  <List as="ol">
    <ListItem>First step</ListItem>
    <ListItem>Second step</ListItem>
    <ListItem>Third step</ListItem>
  </List>
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Unbulleted = () => (
  <List as="ul" variant="unbulleted">
    <ListItem>Item without bullets</ListItem>
    <ListItem>Another item</ListItem>
  </List>
);
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    as: "ul"
  },
  render: args => <List {...args}>\r
      <ListItem>First item</ListItem>\r
      <ListItem>Second item</ListItem>\r
      <ListItem>Third item</ListItem>\r
    </List>
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    as: "ol"
  },
  render: args => <List {...args}>\r
      <ListItem>First step</ListItem>\r
      <ListItem>Second step</ListItem>\r
      <ListItem>Third step</ListItem>\r
    </List>
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    as: "ul",
    variant: "unbulleted"
  },
  render: args => <List {...args}>\r
      <ListItem>Item without bullets</ListItem>\r
      <ListItem>Another item</ListItem>\r
    </List>
}`,...r.parameters?.docs?.source}}};const p=["Unordered","Ordered","Unbulleted"];export{s as Ordered,r as Unbulleted,t as Unordered,p as __namedExportsOrder,L as default};
