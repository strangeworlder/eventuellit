import{j as a}from"./jsx-runtime-u17CrQMm.js";import{I as o}from"./Icon-Cor-yAyC.js";import{N as r}from"./NavButton-eXxERncH.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";import"./Button-BtuI7zOG.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";const h={title:"Suunnittelujarjestelma/Molekyylit/NavButton",component:r,parameters:{layout:"centered"},tags:["autodocs"]},s={args:{variant:"ghost-subtle",size:"nav",children:"Oma sivu"}},e={args:{variant:"ghost-subtle",size:"nav",showBadge:!0,children:"Oma sivu"}},t={args:{variant:"ghost",showBadge:!0,children:"Ilmoitukset"}},n={render:()=>a.jsxs("div",{className:"w-64 space-y-1 p-2 bg-[var(--theme-bg)] rounded-md",children:[a.jsx(r,{variant:"ghost-subtle",size:"nav",justify:"start",children:a.jsxs("span",{className:"flex items-center gap-3",children:[a.jsx(o,{name:"rulebook",size:20}),a.jsx("span",{children:"Sääntökirja"})]})}),a.jsx(r,{variant:"ghost",size:"nav",justify:"start",showBadge:!0,children:a.jsxs("span",{className:"flex items-center gap-3",children:[a.jsx(o,{name:"list-checks",size:20}),a.jsx("span",{children:"Oma sivu"})]})}),a.jsx(r,{variant:"ghost-subtle",size:"nav",justify:"start",children:a.jsxs("span",{className:"flex items-center gap-3",children:[a.jsx(o,{name:"file-cabinet",size:20}),a.jsx("span",{children:"Jaksot"})]})})]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Default = () => (
  <NavButton variant="ghost-subtle" size="nav">
    Oma sivu
  </NavButton>
);
`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const WithBadge = () => (
  <NavButton variant="ghost-subtle" size="nav" showBadge>
    Oma sivu
  </NavButton>
);
`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const GhostWithBadge = () => (
  <NavButton variant="ghost" showBadge>
    Ilmoitukset
  </NavButton>
);
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const NavSizeWithBadge = () => (
  <div className="w-64 space-y-1 p-2 bg-[var(--theme-bg)] rounded-md">
    <NavButton variant="ghost-subtle" size="nav" justify="start">
      <span className="flex items-center gap-3">
        <Icon name="rulebook" size={20} />
        <span>Sääntökirja</span>
      </span>
    </NavButton>
    <NavButton variant="ghost" size="nav" justify="start" showBadge>
      <span className="flex items-center gap-3">
        <Icon name="list-checks" size={20} />
        <span>Oma sivu</span>
      </span>
    </NavButton>
    <NavButton variant="ghost-subtle" size="nav" justify="start">
      <span className="flex items-center gap-3">
        <Icon name="file-cabinet" size={20} />
        <span>Jaksot</span>
      </span>
    </NavButton>
  </div>
);
`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost-subtle",
    size: "nav",
    children: "Oma sivu"
  }
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost-subtle",
    size: "nav",
    showBadge: true,
    children: "Oma sivu"
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost",
    showBadge: true,
    children: "Ilmoitukset"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-64 space-y-1 p-2 bg-[var(--theme-bg)] rounded-md">\r
      <NavButton variant="ghost-subtle" size="nav" justify="start">\r
        <span className="flex items-center gap-3">\r
          <Icon name="rulebook" size={20} />\r
          <span>Sääntökirja</span>\r
        </span>\r
      </NavButton>\r
      <NavButton variant="ghost" size="nav" justify="start" showBadge>\r
        <span className="flex items-center gap-3">\r
          <Icon name="list-checks" size={20} />\r
          <span>Oma sivu</span>\r
        </span>\r
      </NavButton>\r
      <NavButton variant="ghost-subtle" size="nav" justify="start">\r
        <span className="flex items-center gap-3">\r
          <Icon name="file-cabinet" size={20} />\r
          <span>Jaksot</span>\r
        </span>\r
      </NavButton>\r
    </div>
}`,...n.parameters?.docs?.source}}};const B=["Default","WithBadge","GhostWithBadge","NavSizeWithBadge"];export{s as Default,t as GhostWithBadge,n as NavSizeWithBadge,e as WithBadge,B as __namedExportsOrder,h as default};
