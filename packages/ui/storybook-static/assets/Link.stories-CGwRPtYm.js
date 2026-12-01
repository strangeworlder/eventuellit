import{j as a}from"./jsx-runtime-u17CrQMm.js";import{L as n}from"./Link-Dk2CcKZG.js";import{T as o}from"./Text-DrkO5D3k.js";import{B as i}from"./chunk-LFPYN7LY-Dj2cEN85.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const f={title:"Suunnittelujarjestelma/Atomit/Link",component:n,parameters:{layout:"padded"},tags:["autodocs"],decorators:[s=>a.jsx(i,{children:a.jsx(s,{})})]},e={args:{href:"#",children:"Click here for more information"}},r={args:{href:"https://example.com",external:!0,children:"External Link"}},t={render:()=>a.jsxs(o,{children:["This is a paragraph with an ",a.jsx(n,{href:"#",children:"inline link"})," inside of it to demonstrate text flow."]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => <Link href="#">Click here for more information</Link>;
`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const External = () => (
  <Link href="https://example.com" external>
    External Link
  </Link>
);
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const InlineText = () => (
  <Text>
    This is a paragraph with an <Link href="#">inline link</Link> inside of it
    to demonstrate text flow.
  </Text>
);
`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    href: "#",
    children: "Click here for more information"
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    href: "https://example.com",
    external: true,
    children: "External Link"
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Text>\r
      This is a paragraph with an <Link href="#">inline link</Link> inside of it to demonstrate text\r
      flow.\r
    </Text>
}`,...t.parameters?.docs?.source}}};const u=["Default","External","InlineText"];export{e as Default,r as External,t as InlineText,u as __namedExportsOrder,f as default};
