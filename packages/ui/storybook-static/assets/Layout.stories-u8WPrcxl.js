import{j as s}from"./jsx-runtime-u17CrQMm.js";import{S as d,G as l,C as m}from"./Layout-C3RpJKq_.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const g={title:"Suunnittelujarjestelma/Atomit/Layout",component:d,parameters:{layout:"padded"},tags:["autodocs"]};function e({children:a,className:p}){return s.jsx("div",{className:`bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/30 rounded-sm px-4 py-3 text-sm font-semibold text-[var(--theme-text)] ${p??""}`,children:a})}const r={render:()=>s.jsxs(d,{direction:"column",gap:4,className:"max-w-xs",children:[s.jsx(e,{children:"Kohta 1"}),s.jsx(e,{children:"Kohta 2"}),s.jsx(e,{children:"Kohta 3"})]})},o={render:()=>s.jsxs(d,{direction:"row",gap:3,wrap:!0,children:[s.jsx(e,{children:"Ominaisuus"}),s.jsx(e,{children:"Taito"}),s.jsx(e,{children:"Varuste"}),s.jsx(e,{children:"Haitta"}),s.jsx(e,{children:"Etu"})]})},n={render:()=>s.jsxs(d,{direction:"row",gap:4,align:"center",justify:"between",className:"w-full max-w-sm",children:[s.jsx(e,{children:"Vasen"}),s.jsx(e,{className:"py-6",children:"Pitkä"}),s.jsx(e,{children:"Oikea"})]})},i={render:()=>s.jsx(l,{cols:3,gap:4,className:"max-w-lg",children:["Solu 1","Solu 2","Solu 3","Solu 4","Solu 5","Solu 6"].map(a=>s.jsx(e,{children:a},a))})},t={render:()=>s.jsxs(l,{responsive:{base:1,mobile:2,desktop:4},gap:4,className:"w-full",children:[s.jsx(e,{children:"Seula"}),s.jsx(e,{children:"Syke"}),s.jsx(e,{children:"Verso"}),s.jsx(e,{children:"Pesä"})]})},c={parameters:{layout:"fullscreen"},render:()=>s.jsx("div",{className:"space-y-6 py-8 bg-[var(--theme-bg)]",children:["prose","page","wide","full"].map(a=>s.jsx(m,{size:a,padded:!0,children:s.jsxs(e,{children:[s.jsx("span",{className:"font-black uppercase tracking-widest text-xs text-text-subtle mr-2",children:a}),"Säiliö — leveysrajoitus:"," ",a==="prose"?"65ch":a==="page"?"1280px":a==="wide"?"1536px":"rajoittamaton"]})},a))})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Pino = () => (
  <Stack direction="column" gap={4} className="max-w-xs">
    <Boksi>Kohta 1</Boksi>
    <Boksi>Kohta 2</Boksi>
    <Boksi>Kohta 3</Boksi>
  </Stack>
);
`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const RiviPino = () => (
  <Stack direction="row" gap={3} wrap>
    <Boksi>Ominaisuus</Boksi>
    <Boksi>Taito</Boksi>
    <Boksi>Varuste</Boksi>
    <Boksi>Haitta</Boksi>
    <Boksi>Etu</Boksi>
  </Stack>
);
`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const PinoKeskitetty = () => (
  <Stack
    direction="row"
    gap={4}
    align="center"
    justify="between"
    className="w-full max-w-sm"
  >
    <Boksi>Vasen</Boksi>
    <Boksi className="py-6">Pitkä</Boksi>
    <Boksi>Oikea</Boksi>
  </Stack>
);
`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Ruudukko = () => (
  <Grid cols={3} gap={4} className="max-w-lg">
    {["Solu 1", "Solu 2", "Solu 3", "Solu 4", "Solu 5", "Solu 6"].map(
      (solu) => (
        <Boksi key={solu}>{solu}</Boksi>
      ),
    )}
  </Grid>
);
`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const VastaavaRuudukko = () => (
  <Grid
    responsive={{ base: 1, mobile: 2, desktop: 4 }}
    gap={4}
    className="w-full"
  >
    <Boksi>Seula</Boksi>
    <Boksi>Syke</Boksi>
    <Boksi>Verso</Boksi>
    <Boksi>Pesä</Boksi>
  </Grid>
);
`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const Sailio = () => (
  <div className="space-y-6 py-8 bg-[var(--theme-bg)]">
    {(["prose", "page", "wide", "full"] as const).map((size) => (
      <Container key={size} size={size} padded>
        <Boksi>
          <span className="font-black uppercase tracking-widest text-xs text-text-subtle mr-2">
            {size}
          </span>
          Säiliö — leveysrajoitus:{" "}
          {size === "prose"
            ? "65ch"
            : size === "page"
              ? "1280px"
              : size === "wide"
                ? "1536px"
                : "rajoittamaton"}
        </Boksi>
      </Container>
    ))}
  </div>
);
`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <Stack direction="column" gap={4} className="max-w-xs">\r
      <Boksi>Kohta 1</Boksi>\r
      <Boksi>Kohta 2</Boksi>\r
      <Boksi>Kohta 3</Boksi>\r
    </Stack>
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Stack direction="row" gap={3} wrap>\r
      <Boksi>Ominaisuus</Boksi>\r
      <Boksi>Taito</Boksi>\r
      <Boksi>Varuste</Boksi>\r
      <Boksi>Haitta</Boksi>\r
      <Boksi>Etu</Boksi>\r
    </Stack>
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Stack direction="row" gap={4} align="center" justify="between" className="w-full max-w-sm">\r
      <Boksi>Vasen</Boksi>\r
      <Boksi className="py-6">Pitkä</Boksi>\r
      <Boksi>Oikea</Boksi>\r
    </Stack>
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid cols={3} gap={4} className="max-w-lg">\r
      {["Solu 1", "Solu 2", "Solu 3", "Solu 4", "Solu 5", "Solu 6"].map(solu => <Boksi key={solu}>{solu}</Boksi>)}\r
    </Grid>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Grid responsive={{
    base: 1,
    mobile: 2,
    desktop: 4
  }} gap={4} className="w-full">\r
      <Boksi>Seula</Boksi>\r
      <Boksi>Syke</Boksi>\r
      <Boksi>Verso</Boksi>\r
      <Boksi>Pesä</Boksi>\r
    </Grid>
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen"
  },
  render: () => <div className="space-y-6 py-8 bg-[var(--theme-bg)]">\r
      {(["prose", "page", "wide", "full"] as const).map(size => <Container key={size} size={size} padded>\r
          <Boksi>\r
            <span className="font-black uppercase tracking-widest text-xs text-text-subtle mr-2">\r
              {size}\r
            </span>\r
            Säiliö — leveysrajoitus:{" "}\r
            {size === "prose" ? "65ch" : size === "page" ? "1280px" : size === "wide" ? "1536px" : "rajoittamaton"}\r
          </Boksi>\r
        </Container>)}\r
    </div>
}`,...c.parameters?.docs?.source}}};const h=["Pino","RiviPino","PinoKeskitetty","Ruudukko","VastaavaRuudukko","Sailio"];export{r as Pino,n as PinoKeskitetty,o as RiviPino,i as Ruudukko,c as Sailio,t as VastaavaRuudukko,h as __namedExportsOrder,g as default};
