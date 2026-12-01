import{j as a}from"./jsx-runtime-u17CrQMm.js";import{S as r}from"./Separator-Dmk9VcDI.js";import{T as e}from"./Text-DrkO5D3k.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const u={title:"Suunnittelujarjestelma/Atomit/Separator",component:r,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["soft","medium","strong","gradient"]},orientation:{control:"select",options:["horizontal","vertical"]},decorative:{control:"boolean"}}},t={args:{variant:"soft"},render:m=>a.jsxs("div",{className:"max-w-md space-y-4",children:[a.jsx(e,{children:"Ensimmäinen osio — perusteelliset säännöt."}),a.jsx(r,{...m}),a.jsx(e,{children:"Toinen osio — lisäsäännöt ja poikkeukset."})]})},n={args:{variant:"medium"},render:m=>a.jsxs("div",{className:"max-w-md space-y-4",children:[a.jsx(e,{children:"Hahmon ominaisuudet"}),a.jsx(r,{...m}),a.jsx(e,{children:"Hahmon varusteet"})]})},s={args:{variant:"strong"},render:m=>a.jsxs("div",{className:"max-w-md space-y-4",children:[a.jsx(e,{variant:"bold",children:"Luku 1: Maailma"}),a.jsx(r,{...m}),a.jsx(e,{variant:"bold",children:"Luku 2: Hahmot"})]})},i={render:()=>a.jsxs("div",{className:"flex items-center gap-4 h-12",children:[a.jsx(e,{variant:"small",children:"Hahmo"}),a.jsx(r,{orientation:"vertical",variant:"medium"}),a.jsx(e,{variant:"small",children:"Varusteet"}),a.jsx(r,{orientation:"vertical",variant:"medium"}),a.jsx(e,{variant:"small",children:"Historia"})]})},o={tags:["!manifest"],render:()=>a.jsxs("div",{className:"max-w-md space-y-8",children:[a.jsxs("div",{className:"space-y-3",children:[a.jsx(e,{variant:"label",children:"Pehmeä"}),a.jsx(r,{variant:"soft"}),a.jsx(e,{variant:"caption",children:"Hienovarainen erottaja samankaltaisten osioiden välillä."})]}),a.jsxs("div",{className:"space-y-3",children:[a.jsx(e,{variant:"label",children:"Keski"}),a.jsx(r,{variant:"medium"}),a.jsx(e,{variant:"caption",children:"Selkeämpi jako eri sisältöalueiden välillä."})]}),a.jsxs("div",{className:"space-y-3",children:[a.jsx(e,{variant:"label",children:"Vahva"}),a.jsx(r,{variant:"strong"}),a.jsx(e,{variant:"caption",children:"Korostava erottaja päälohkojen tai lukujen välissä."})]}),a.jsxs("div",{className:"space-y-3",children:[a.jsx(e,{variant:"label",children:"Liukuväri"}),a.jsx(r,{variant:"gradient"}),a.jsx(e,{variant:"caption",children:"Hienovaraisesti poispäin häipyvä osioerotin."})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Pehmeä = () => (
  <div className="max-w-md space-y-4">
    <Text>Ensimmäinen osio — perusteelliset säännöt.</Text>
    <Separator variant="soft" />
    <Text>Toinen osio — lisäsäännöt ja poikkeukset.</Text>
  </div>
);
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Keski = () => (
  <div className="max-w-md space-y-4">
    <Text>Hahmon ominaisuudet</Text>
    <Separator variant="medium" />
    <Text>Hahmon varusteet</Text>
  </div>
);
`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Vahva = () => (
  <div className="max-w-md space-y-4">
    <Text variant="bold">Luku 1: Maailma</Text>
    <Separator variant="strong" />
    <Text variant="bold">Luku 2: Hahmot</Text>
  </div>
);
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Pystysuora = () => (
  <div className="flex items-center gap-4 h-12">
    <Text variant="small">Hahmo</Text>
    <Separator orientation="vertical" variant="medium" />
    <Text variant="small">Varusteet</Text>
    <Separator orientation="vertical" variant="medium" />
    <Text variant="small">Historia</Text>
  </div>
);
`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const KaikkiVariantit = () => (
  <div className="max-w-md space-y-8">
    <div className="space-y-3">
      <Text variant="label">Pehmeä</Text>
      <Separator variant="soft" />
      <Text variant="caption">
        Hienovarainen erottaja samankaltaisten osioiden välillä.
      </Text>
    </div>
    <div className="space-y-3">
      <Text variant="label">Keski</Text>
      <Separator variant="medium" />
      <Text variant="caption">Selkeämpi jako eri sisältöalueiden välillä.</Text>
    </div>
    <div className="space-y-3">
      <Text variant="label">Vahva</Text>
      <Separator variant="strong" />
      <Text variant="caption">
        Korostava erottaja päälohkojen tai lukujen välissä.
      </Text>
    </div>
    <div className="space-y-3">
      <Text variant="label">Liukuväri</Text>
      <Separator variant="gradient" />
      <Text variant="caption">
        Hienovaraisesti poispäin häipyvä osioerotin.
      </Text>
    </div>
  </div>
);
`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "soft"
  },
  render: args => <div className="max-w-md space-y-4">\r
      <Text>Ensimmäinen osio — perusteelliset säännöt.</Text>\r
      <Separator {...args} />\r
      <Text>Toinen osio — lisäsäännöt ja poikkeukset.</Text>\r
    </div>
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "medium"
  },
  render: args => <div className="max-w-md space-y-4">\r
      <Text>Hahmon ominaisuudet</Text>\r
      <Separator {...args} />\r
      <Text>Hahmon varusteet</Text>\r
    </div>
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "strong"
  },
  render: args => <div className="max-w-md space-y-4">\r
      <Text variant="bold">Luku 1: Maailma</Text>\r
      <Separator {...args} />\r
      <Text variant="bold">Luku 2: Hahmot</Text>\r
    </div>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-4 h-12">\r
      <Text variant="small">Hahmo</Text>\r
      <Separator orientation="vertical" variant="medium" />\r
      <Text variant="small">Varusteet</Text>\r
      <Separator orientation="vertical" variant="medium" />\r
      <Text variant="small">Historia</Text>\r
    </div>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  render: () => <div className="max-w-md space-y-8">\r
      <div className="space-y-3">\r
        <Text variant="label">Pehmeä</Text>\r
        <Separator variant="soft" />\r
        <Text variant="caption">Hienovarainen erottaja samankaltaisten osioiden välillä.</Text>\r
      </div>\r
      <div className="space-y-3">\r
        <Text variant="label">Keski</Text>\r
        <Separator variant="medium" />\r
        <Text variant="caption">Selkeämpi jako eri sisältöalueiden välillä.</Text>\r
      </div>\r
      <div className="space-y-3">\r
        <Text variant="label">Vahva</Text>\r
        <Separator variant="strong" />\r
        <Text variant="caption">Korostava erottaja päälohkojen tai lukujen välissä.</Text>\r
      </div>\r
      <div className="space-y-3">\r
        <Text variant="label">Liukuväri</Text>\r
        <Separator variant="gradient" />\r
        <Text variant="caption">Hienovaraisesti poispäin häipyvä osioerotin.</Text>\r
      </div>\r
    </div>
}`,...o.parameters?.docs?.source}}};const T=["Pehmeä","Keski","Vahva","Pystysuora","KaikkiVariantit"];export{o as KaikkiVariantit,n as Keski,t as Pehmeä,i as Pystysuora,s as Vahva,T as __namedExportsOrder,u as default};
