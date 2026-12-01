import{j as a}from"./jsx-runtime-u17CrQMm.js";import{F as o}from"./FactionBadge-DYOv7ZK2.js";import{S as l}from"./Layout-C3RpJKq_.js";import{M as k}from"./chunk-LFPYN7LY-Dj2cEN85.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";const K={title:"Suunnittelujarjestelma/Molekyylit/FactionBadge",component:o,tags:["autodocs"],decorators:[d=>a.jsx(k,{children:a.jsx(d,{})})],argTypes:{color:{control:"select",options:["primary","secondary","accent"]},variant:{control:"select",options:["inline","card"]}}},e={args:{factionName:"Tuhkan puolue",color:"primary",variant:"inline"}},t={args:{factionName:"KW-konsortio",color:"secondary",variant:"inline"}},c={args:{factionName:"Ekklesia",color:"accent",variant:"inline"}},i={args:{factionName:"Ratasvartio",parentFactionName:"KW-konsortio",color:"secondary",variant:"inline"}},s={args:{factionName:"Pyhän Tragedian lapset",color:"accent",variant:"inline",disrupting:!0}},r={args:{factionName:"Kokemuspuolue",parentFactionName:"Tuhkan puolue × Ekklesia",color:"primary",secondaryColor:"accent",variant:"inline"}},n={args:{factionName:"Kokemuspuolue",color:"primary",secondaryColor:"accent",iconName:"heart-pulse",variant:"card",href:"/world/faktiot/kokemuspuolue"}},m={args:{factionName:"Tuhkan puolue",color:"primary",variant:"card",href:"/world/faktiot/tuhkan-puolue"}},u={args:{factionName:"Ratasvartio",parentFactionName:"KW-konsortio",color:"secondary",variant:"card",href:"/world/faktiot/ratasvartio",disrupting:!0}},p={render:()=>a.jsxs(l,{direction:"column",gap:4,className:"p-4",children:[a.jsxs(l,{gap:2,children:[a.jsx(o,{factionName:"Tuhkan puolue",color:"primary"}),a.jsx(o,{factionName:"KW-konsortio",color:"secondary"}),a.jsx(o,{factionName:"Ekklesia",color:"accent"})]}),a.jsxs(l,{gap:2,children:[a.jsx(o,{factionName:"Muotinvalajat",parentFactionName:"Tuhkan puolue",color:"primary"}),a.jsx(o,{factionName:"Ratasvartio",parentFactionName:"KW-konsortio",color:"secondary"}),a.jsx(o,{factionName:"Verhonkutojat",parentFactionName:"Ekklesia",color:"accent"})]}),a.jsx(l,{gap:2,children:a.jsx(o,{factionName:"Kokemuspuolue",parentFactionName:"Tuhkan puolue × Ekklesia",color:"primary",secondaryColor:"accent"})}),a.jsxs(l,{direction:"column",gap:2,className:"max-w-xs",children:[a.jsx(o,{factionName:"Tuhkan puolue",color:"primary",variant:"card",href:"/world/faktiot/tuhkan-puolue"}),a.jsx(o,{factionName:"Ratasvartio",parentFactionName:"KW-konsortio",color:"secondary",variant:"card",disrupting:!0,href:"/world/faktiot/ratasvartio"}),a.jsx(o,{factionName:"Kokemuspuolue",color:"primary",secondaryColor:"accent",iconName:"heart-pulse",variant:"card",href:"/world/faktiot/kokemuspuolue"})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const TuhkanPuolue = () => (
  <FactionBadge factionName="Tuhkan puolue" color="primary" variant="inline" />
);
`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const KwKonsortio = () => (
  <FactionBadge factionName="KW-konsortio" color="secondary" variant="inline" />
);
`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const Ekklesia = () => (
  <FactionBadge factionName="Ekklesia" color="accent" variant="inline" />
);
`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Subfaction = () => (
  <FactionBadge
    factionName="Ratasvartio"
    parentFactionName="KW-konsortio"
    color="secondary"
    variant="inline"
  />
);
`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const DisruptingFaction = () => (
  <FactionBadge
    factionName="Pyhän Tragedian lapset"
    color="accent"
    variant="inline"
    disrupting
  />
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const HybridFaction = () => (
  <FactionBadge
    factionName="Kokemuspuolue"
    parentFactionName="Tuhkan puolue × Ekklesia"
    color="primary"
    secondaryColor="accent"
    variant="inline"
  />
);
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const HybridCardVariant = () => (
  <FactionBadge
    factionName="Kokemuspuolue"
    color="primary"
    secondaryColor="accent"
    iconName="heart-pulse"
    variant="card"
    href="/world/faktiot/kokemuspuolue"
  />
);
`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const CardVariant = () => (
  <FactionBadge
    factionName="Tuhkan puolue"
    color="primary"
    variant="card"
    href="/world/faktiot/tuhkan-puolue"
  />
);
`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const CardVariantSubfaction = () => (
  <FactionBadge
    factionName="Ratasvartio"
    parentFactionName="KW-konsortio"
    color="secondary"
    variant="card"
    href="/world/faktiot/ratasvartio"
    disrupting
  />
);
`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const AllThree = () => (
  <Stack direction="column" gap={4} className="p-4">
    <Stack gap={2}>
      <FactionBadge factionName="Tuhkan puolue" color="primary" />
      <FactionBadge factionName="KW-konsortio" color="secondary" />
      <FactionBadge factionName="Ekklesia" color="accent" />
    </Stack>
    <Stack gap={2}>
      <FactionBadge
        factionName="Muotinvalajat"
        parentFactionName="Tuhkan puolue"
        color="primary"
      />
      <FactionBadge
        factionName="Ratasvartio"
        parentFactionName="KW-konsortio"
        color="secondary"
      />
      <FactionBadge
        factionName="Verhonkutojat"
        parentFactionName="Ekklesia"
        color="accent"
      />
    </Stack>
    {/* Hybrid faction */}
    <Stack gap={2}>
      <FactionBadge
        factionName="Kokemuspuolue"
        parentFactionName="Tuhkan puolue × Ekklesia"
        color="primary"
        secondaryColor="accent"
      />
    </Stack>
    <Stack direction="column" gap={2} className="max-w-xs">
      <FactionBadge
        factionName="Tuhkan puolue"
        color="primary"
        variant="card"
        href="/world/faktiot/tuhkan-puolue"
      />
      <FactionBadge
        factionName="Ratasvartio"
        parentFactionName="KW-konsortio"
        color="secondary"
        variant="card"
        disrupting
        href="/world/faktiot/ratasvartio"
      />
      <FactionBadge
        factionName="Kokemuspuolue"
        color="primary"
        secondaryColor="accent"
        iconName="heart-pulse"
        variant="card"
        href="/world/faktiot/kokemuspuolue"
      />
    </Stack>
  </Stack>
);
`,...p.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Tuhkan puolue",
    color: "primary",
    variant: "inline"
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "KW-konsortio",
    color: "secondary",
    variant: "inline"
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Ekklesia",
    color: "accent",
    variant: "inline"
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Ratasvartio",
    parentFactionName: "KW-konsortio",
    color: "secondary",
    variant: "inline"
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Pyhän Tragedian lapset",
    color: "accent",
    variant: "inline",
    disrupting: true
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Kokemuspuolue",
    parentFactionName: "Tuhkan puolue × Ekklesia",
    color: "primary",
    secondaryColor: "accent",
    variant: "inline"
  }
}`,...r.parameters?.docs?.source},description:{story:"Hybrid faction — diagonal split dot, dual heritage",...r.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Kokemuspuolue",
    color: "primary",
    secondaryColor: "accent",
    iconName: "heart-pulse",
    variant: "card",
    href: "/world/faktiot/kokemuspuolue"
  }
}`,...n.parameters?.docs?.source},description:{story:"Hybrid faction card variant — gradient left border",...n.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Tuhkan puolue",
    color: "primary",
    variant: "card",
    href: "/world/faktiot/tuhkan-puolue"
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    factionName: "Ratasvartio",
    parentFactionName: "KW-konsortio",
    color: "secondary",
    variant: "card",
    href: "/world/faktiot/ratasvartio",
    disrupting: true
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Stack direction="column" gap={4} className="p-4">\r
      <Stack gap={2}>\r
        <FactionBadge factionName="Tuhkan puolue" color="primary" />\r
        <FactionBadge factionName="KW-konsortio" color="secondary" />\r
        <FactionBadge factionName="Ekklesia" color="accent" />\r
      </Stack>\r
      <Stack gap={2}>\r
        <FactionBadge factionName="Muotinvalajat" parentFactionName="Tuhkan puolue" color="primary" />\r
        <FactionBadge factionName="Ratasvartio" parentFactionName="KW-konsortio" color="secondary" />\r
        <FactionBadge factionName="Verhonkutojat" parentFactionName="Ekklesia" color="accent" />\r
      </Stack>\r
      {/* Hybrid faction */}\r
      <Stack gap={2}>\r
        <FactionBadge factionName="Kokemuspuolue" parentFactionName="Tuhkan puolue × Ekklesia" color="primary" secondaryColor="accent" />\r
      </Stack>\r
      <Stack direction="column" gap={2} className="max-w-xs">\r
        <FactionBadge factionName="Tuhkan puolue" color="primary" variant="card" href="/world/faktiot/tuhkan-puolue" />\r
        <FactionBadge factionName="Ratasvartio" parentFactionName="KW-konsortio" color="secondary" variant="card" disrupting href="/world/faktiot/ratasvartio" />\r
        <FactionBadge factionName="Kokemuspuolue" color="primary" secondaryColor="accent" iconName="heart-pulse" variant="card" href="/world/faktiot/kokemuspuolue" />\r
      </Stack>\r
    </Stack>
}`,...p.parameters?.docs?.source}}};const B=["TuhkanPuolue","KwKonsortio","Ekklesia","Subfaction","DisruptingFaction","HybridFaction","HybridCardVariant","CardVariant","CardVariantSubfaction","AllThree"];export{p as AllThree,m as CardVariant,u as CardVariantSubfaction,s as DisruptingFaction,c as Ekklesia,n as HybridCardVariant,r as HybridFaction,t as KwKonsortio,i as Subfaction,e as TuhkanPuolue,B as __namedExportsOrder,K as default};
