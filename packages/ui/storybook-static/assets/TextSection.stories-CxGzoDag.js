import{j as e}from"./jsx-runtime-u17CrQMm.js";import{C as k,a as x,b as v,c as p}from"./Card-BI01hpMb.js";import{M as d}from"./Markdown-tM2t2qsv.js";import{T as m}from"./Text-DrkO5D3k.js";import{a as l,T as u}from"./ToolButton-DWMPDZ-R.js";/* empty css               */import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Heading-Blr4uC14.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./GameTerm-C7n_ktjc.js";import"./Link-Dk2CcKZG.js";import"./chunk-LFPYN7LY-Dj2cEN85.js";import"./List-C659Fe9q.js";import"./Separator-Dmk9VcDI.js";import"./Table-tLF-5VFy.js";const H={title:"Suunnittelujarjestelma/Molekyylit/TextSection",component:l,parameters:{layout:"padded"},tags:["autodocs"],args:{title:"Kuvaus"}},c=`Jakso alkaa tilanteessa, jossa miehistö etsii reittiä nestemäisen avaruuden virtauksista pois ennen kuin huoltoaluksen aikaikkuna sulkeutuu.

Pelaajat saavat tehtäväkseen selvittää, miksi aseman tietoliikenneyhteys on katkennut. Tutkimuksen edetessä he törmäävät merkkeihin siitä, että joku on käynyt asemalla ennen heitä.`,a={args:{title:"Kuvaus",variant:"default"},render:i=>e.jsx("div",{className:"max-w-2xl",children:e.jsx(l,{...i,children:e.jsx(m,{children:"Jakso alkaa tilanteessa, jossa miehistö etsii reittiä nestemäisen avaruuden virtauksista pois ennen kuin huoltoaluksen aikaikkuna sulkeutuu."})})})},n={args:{title:void 0},render:()=>e.jsx("div",{className:"max-w-2xl",children:e.jsx(l,{children:e.jsx(m,{children:"Tätä rakennetta voi käyttää myös pelkkään tekstisisältöön silloin, kun otsikko tulee ylemmältä tasolta."})})})},r={name:"Reunaviivalla (bordered)",args:{title:"Pelinjohtajan kertaus",variant:"bordered"},render:i=>e.jsx("div",{className:"max-w-2xl",children:e.jsx(l,{...i,children:e.jsx(d,{children:c})})})},t={name:"Otsikolla ja toiminnoilla",args:{title:"Jakson yhteenveto",variant:"bordered",actions:e.jsx(u,{children:"Muokkaa"})},render:i=>e.jsx("div",{className:"max-w-2xl",children:e.jsx(l,{...i,children:e.jsx(d,{children:c})})})},s={name:"Useita toimintoja",args:{title:"Pelinjohtajan kertaus",variant:"bordered",actions:e.jsxs(e.Fragment,{children:[e.jsx(u,{children:"Piilota"}),e.jsx(u,{children:"Muokkaa"})]})},render:i=>e.jsx("div",{className:"max-w-2xl",children:e.jsx(l,{...i,children:e.jsx(d,{children:c})})})},o={name:"Kortti vs. tekstiosio (vertailu)",tags:["!manifest"],render:()=>e.jsxs("div",{className:"flex flex-col gap-12 max-w-2xl",children:[e.jsxs("div",{className:"flex flex-col gap-3",children:[e.jsx(m,{variant:"overline",children:'Card variant="outline" — raskas'}),e.jsxs(k,{variant:"outline",children:[e.jsx(x,{children:e.jsx(v,{children:"Pelinjohtajan kertaus"})}),e.jsx(p,{children:e.jsx(d,{children:c})})]})]}),e.jsxs("div",{className:"flex flex-col gap-3",children:[e.jsx(m,{variant:"overline",children:'TextSection variant="bordered" — kevyt'}),e.jsx(l,{title:"Pelinjohtajan kertaus",variant:"bordered",children:e.jsx(d,{children:c})})]})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Otsikolla = () => (
  <div className="max-w-2xl">
    <TextSection title="Kuvaus" variant="default">
      <Text>
        Jakso alkaa tilanteessa, jossa miehistö etsii reittiä nestemäisen
        avaruuden virtauksista pois ennen kuin huoltoaluksen aikaikkuna
        sulkeutuu.
      </Text>
    </TextSection>
  </div>
);
`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const IlmanOtsikkoa = () => (
  <div className="max-w-2xl">
    <TextSection>
      <Text>
        Tätä rakennetta voi käyttää myös pelkkään tekstisisältöön silloin, kun
        otsikko tulee ylemmältä tasolta.
      </Text>
    </TextSection>
  </div>
);
`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Reunaviivalla = () => (
  <div className="max-w-2xl">
    <TextSection title="Pelinjohtajan kertaus" variant="bordered">
      <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>
    </TextSection>
  </div>
);
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const OtsikollaJaToiminnoilla = () => (
  <div className="max-w-2xl">
    <TextSection
      title="Jakson yhteenveto"
      variant="bordered"
      actions={<ToolButton>Muokkaa</ToolButton>}
    >
      <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>
    </TextSection>
  </div>
);
`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const UseitaToimintoja = () => (
  <div className="max-w-2xl">
    <TextSection
      title="Pelinjohtajan kertaus"
      variant="bordered"
      actions={
        <>
          <ToolButton>Piilota</ToolButton>
          <ToolButton>Muokkaa</ToolButton>
        </>
      }
    >
      <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>
    </TextSection>
  </div>
);
`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const KorttiVsOsio = () => (
  <div className="flex flex-col gap-12 max-w-2xl">
    <div className="flex flex-col gap-3">
      <Text variant="overline">Card variant=&quot;outline&quot; — raskas</Text>
      <Card variant="outline">
        <CardHeader>
          <CardTitle>Pelinjohtajan kertaus</CardTitle>
        </CardHeader>
        <CardContent>
          <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>
        </CardContent>
      </Card>
    </div>

    <div className="flex flex-col gap-3">
      <Text variant="overline">
        TextSection variant=&quot;bordered&quot; — kevyt
      </Text>
      <TextSection title="Pelinjohtajan kertaus" variant="bordered">
        <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>
      </TextSection>
    </div>
  </div>
);
`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Kuvaus",
    variant: "default"
  },
  render: args => <div className="max-w-2xl">\r
      <TextSection {...args}>\r
        <Text>\r
          Jakso alkaa tilanteessa, jossa miehistö etsii reittiä nestemäisen avaruuden virtauksista\r
          pois ennen kuin huoltoaluksen aikaikkuna sulkeutuu.\r
        </Text>\r
      </TextSection>\r
    </div>
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined
  },
  render: () => <div className="max-w-2xl">\r
      <TextSection>\r
        <Text>\r
          Tätä rakennetta voi käyttää myös pelkkään tekstisisältöön silloin, kun otsikko tulee\r
          ylemmältä tasolta.\r
        </Text>\r
      </TextSection>\r
    </div>
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Reunaviivalla (bordered)",
  args: {
    title: "Pelinjohtajan kertaus",
    variant: "bordered"
  },
  render: args => <div className="max-w-2xl">\r
      <TextSection {...args}>\r
        <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>\r
      </TextSection>\r
    </div>
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Otsikolla ja toiminnoilla",
  args: {
    title: "Jakson yhteenveto",
    variant: "bordered",
    actions: <ToolButton>Muokkaa</ToolButton>
  },
  render: args => <div className="max-w-2xl">\r
      <TextSection {...args}>\r
        <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>\r
      </TextSection>\r
    </div>
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Useita toimintoja",
  args: {
    title: "Pelinjohtajan kertaus",
    variant: "bordered",
    actions: <>\r
        <ToolButton>Piilota</ToolButton>\r
        <ToolButton>Muokkaa</ToolButton>\r
      </>
  },
  render: args => <div className="max-w-2xl">\r
      <TextSection {...args}>\r
        <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>\r
      </TextSection>\r
    </div>
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Kortti vs. tekstiosio (vertailu)",
  tags: ["!manifest"],
  render: () => <div className="flex flex-col gap-12 max-w-2xl">\r
      <div className="flex flex-col gap-3">\r
        <Text variant="overline">Card variant=&quot;outline&quot; — raskas</Text>\r
        <Card variant="outline">\r
          <CardHeader>\r
            <CardTitle>Pelinjohtajan kertaus</CardTitle>\r
          </CardHeader>\r
          <CardContent>\r
            <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>\r
          </CardContent>\r
        </Card>\r
      </div>\r
\r
      <div className="flex flex-col gap-3">\r
        <Text variant="overline">TextSection variant=&quot;bordered&quot; — kevyt</Text>\r
        <TextSection title="Pelinjohtajan kertaus" variant="bordered">\r
          <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>\r
        </TextSection>\r
      </div>\r
    </div>
}`,...o.parameters?.docs?.source}}};const U=["Otsikolla","IlmanOtsikkoa","Reunaviivalla","OtsikollaJaToiminnoilla","UseitaToimintoja","KorttiVsOsio"];export{n as IlmanOtsikkoa,o as KorttiVsOsio,a as Otsikolla,t as OtsikollaJaToiminnoilla,r as Reunaviivalla,s as UseitaToimintoja,U as __namedExportsOrder,H as default};
