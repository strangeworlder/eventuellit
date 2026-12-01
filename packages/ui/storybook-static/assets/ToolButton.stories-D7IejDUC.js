import{j as a}from"./jsx-runtime-u17CrQMm.js";import{B as u}from"./Button-BtuI7zOG.js";import{M as d}from"./Markdown-tM2t2qsv.js";import{T as r}from"./Text-DrkO5D3k.js";import{T as t,a as c}from"./ToolButton-DWMPDZ-R.js";/* empty css               */import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./GameTerm-C7n_ktjc.js";import"./Heading-Blr4uC14.js";import"./Link-Dk2CcKZG.js";import"./chunk-LFPYN7LY-Dj2cEN85.js";import"./List-C659Fe9q.js";import"./Separator-Dmk9VcDI.js";import"./Table-tLF-5VFy.js";const E={title:"Suunnittelujarjestelma/Atomit/ToolButton",component:t,parameters:{layout:"centered"},tags:["autodocs"],args:{children:"Muokkaa"}},e={args:{children:"Muokkaa"}},n={args:{loading:!0,loadingMessage:"Julkaistaan...",children:"Julkaistaan..."}},o={name:"Ei käytössä",args:{disabled:!0,children:"Muokkaa"}},s={name:"Työkalurivi-esimerkki",parameters:{layout:"padded"},render:()=>a.jsx("div",{className:"max-w-2xl w-full",children:a.jsx(c,{title:"Pelinjohtajan kertaus",variant:"bordered",actions:a.jsxs(a.Fragment,{children:[a.jsx(t,{children:"Piilota"}),a.jsx(t,{children:"Muokkaa"})]}),children:a.jsx(d,{children:`Jakso alkaa tilanteessa, jossa miehistö etsii reittiä nestemäisen avaruuden
virtauksista pois ennen kuin huoltoaluksen aikaikkuna sulkeutuu.

Pelaajat saavat tehtäväkseen selvittää, miksi aseman tietoliikenneyhteys on katkennut.`})})})},i={name:"Button vs. ToolButton (vertailu)",tags:["!manifest"],parameters:{layout:"padded"},render:()=>a.jsxs("div",{className:"flex flex-col gap-10 max-w-2xl",children:[a.jsxs("div",{className:"flex flex-col gap-4",children:[a.jsx(r,{variant:"overline",children:'Button variant="outline" — toimintakehote'}),a.jsx(r,{variant:"small",children:"Käytä, kun painike kutsuu käyttäjää tekemään jonkin merkittävän toiminnon. Muodollinen, vahva visuaalinen paino."}),a.jsxs("div",{className:"flex gap-3 flex-wrap",children:[a.jsx(u,{variant:"outline",children:"Muokkaa"}),a.jsx(u,{variant:"outline",children:"Piilota"}),a.jsx(u,{variant:"outline",children:"Julkaise"})]})]}),a.jsxs("div",{className:"flex flex-col gap-4",children:[a.jsx(r,{variant:"overline",children:"ToolButton — toimintatyökalu"}),a.jsx(r,{variant:"small",children:"Käytä, kun painike on apuväline sisällön hallintaan — ei kutsu käyttäjää toimimaan, vaan antaa pääsyn toimintoon. Matala visuaalinen paino, sopii sisältöotsikoiden yhteyteen."}),a.jsxs("div",{className:"flex gap-3 flex-wrap",children:[a.jsx(t,{children:"Muokkaa"}),a.jsx(t,{children:"Piilota"}),a.jsx(t,{children:"Julkaise"})]})]})]})},l={name:"Kaikki tilat",tags:["!manifest"],parameters:{layout:"padded"},render:()=>a.jsxs("div",{className:"flex flex-col gap-6",children:[a.jsxs("div",{className:"space-y-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-text-subtle",children:"Oletus"}),a.jsxs("div",{className:"flex flex-wrap gap-3",children:[a.jsx(t,{children:"Muokkaa"}),a.jsx(t,{children:"Piilota"}),a.jsx(t,{children:"Julkaise"}),a.jsx(t,{children:"Muokkaa omaa kertausta"})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-text-subtle",children:"Ladataan"}),a.jsxs("div",{className:"flex flex-wrap gap-3",children:[a.jsx(t,{loading:!0,loadingMessage:"Julkaistaan...",children:"Julkaistaan..."}),a.jsx(t,{loading:!0,loadingMessage:"Piilotetaan...",children:"Piilotetaan..."})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-text-subtle",children:"Ei käytössä"}),a.jsxs("div",{className:"flex flex-wrap gap-3",children:[a.jsx(t,{disabled:!0,children:"Muokkaa"}),a.jsx(t,{disabled:!0,children:"Piilota"})]})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Oletus = () => <ToolButton>Muokkaa</ToolButton>;
`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Ladataan = () => (
  <ToolButton loading loadingMessage="Julkaistaan...">
    Julkaistaan...
  </ToolButton>
);
`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const EiKaytossa = () => <ToolButton disabled>Muokkaa</ToolButton>;
`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const TyokaluriviEsimerkki = () => (
  <div className="max-w-2xl w-full">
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
      <MarkdownRenderer>
        {\`Jakso alkaa tilanteessa, jossa miehistö etsii reittiä nestemäisen avaruuden
virtauksista pois ennen kuin huoltoaluksen aikaikkuna sulkeutuu.

Pelaajat saavat tehtäväkseen selvittää, miksi aseman tietoliikenneyhteys on katkennut.\`}
      </MarkdownRenderer>
    </TextSection>
  </div>
);
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const ButtonVsToolButton = () => (
  <div className="flex flex-col gap-10 max-w-2xl">
    <div className="flex flex-col gap-4">
      <Text variant="overline">
        Button variant=&quot;outline&quot; — toimintakehote
      </Text>
      <Text variant="small">
        Käytä, kun painike kutsuu käyttäjää tekemään jonkin merkittävän
        toiminnon. Muodollinen, vahva visuaalinen paino.
      </Text>
      <div className="flex gap-3 flex-wrap">
        <Button variant="outline">Muokkaa</Button>
        <Button variant="outline">Piilota</Button>
        <Button variant="outline">Julkaise</Button>
      </div>
    </div>

    <div className="flex flex-col gap-4">
      <Text variant="overline">ToolButton — toimintatyökalu</Text>
      <Text variant="small">
        Käytä, kun painike on apuväline sisällön hallintaan — ei kutsu käyttäjää
        toimimaan, vaan antaa pääsyn toimintoon. Matala visuaalinen paino, sopii
        sisältöotsikoiden yhteyteen.
      </Text>
      <div className="flex gap-3 flex-wrap">
        <ToolButton>Muokkaa</ToolButton>
        <ToolButton>Piilota</ToolButton>
        <ToolButton>Julkaise</ToolButton>
      </div>
    </div>
  </div>
);
`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const KaikkiTilat = () => (
  <div className="flex flex-col gap-6">
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-text-subtle">
        Oletus
      </p>
      <div className="flex flex-wrap gap-3">
        <ToolButton>Muokkaa</ToolButton>
        <ToolButton>Piilota</ToolButton>
        <ToolButton>Julkaise</ToolButton>
        <ToolButton>Muokkaa omaa kertausta</ToolButton>
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-text-subtle">
        Ladataan
      </p>
      <div className="flex flex-wrap gap-3">
        <ToolButton loading loadingMessage="Julkaistaan...">
          Julkaistaan...
        </ToolButton>
        <ToolButton loading loadingMessage="Piilotetaan...">
          Piilotetaan...
        </ToolButton>
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-text-subtle">
        Ei käytössä
      </p>
      <div className="flex flex-wrap gap-3">
        <ToolButton disabled>Muokkaa</ToolButton>
        <ToolButton disabled>Piilota</ToolButton>
      </div>
    </div>
  </div>
);
`,...l.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Muokkaa"
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    loadingMessage: "Julkaistaan...",
    children: "Julkaistaan..."
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Ei käytössä",
  args: {
    disabled: true,
    children: "Muokkaa"
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Työkalurivi-esimerkki",
  parameters: {
    layout: "padded"
  },
  render: () => <div className="max-w-2xl w-full">\r
      <TextSection title="Pelinjohtajan kertaus" variant="bordered" actions={<>\r
            <ToolButton>Piilota</ToolButton>\r
            <ToolButton>Muokkaa</ToolButton>\r
          </>}>\r
        <MarkdownRenderer>\r
          {\`Jakso alkaa tilanteessa, jossa miehistö etsii reittiä nestemäisen avaruuden
virtauksista pois ennen kuin huoltoaluksen aikaikkuna sulkeutuu.

Pelaajat saavat tehtäväkseen selvittää, miksi aseman tietoliikenneyhteys on katkennut.\`}\r
        </MarkdownRenderer>\r
      </TextSection>\r
    </div>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Button vs. ToolButton (vertailu)",
  tags: ["!manifest"],
  parameters: {
    layout: "padded"
  },
  render: () => <div className="flex flex-col gap-10 max-w-2xl">\r
      <div className="flex flex-col gap-4">\r
        <Text variant="overline">Button variant=&quot;outline&quot; — toimintakehote</Text>\r
        <Text variant="small">\r
          Käytä, kun painike kutsuu käyttäjää tekemään jonkin merkittävän toiminnon. Muodollinen,\r
          vahva visuaalinen paino.\r
        </Text>\r
        <div className="flex gap-3 flex-wrap">\r
          <Button variant="outline">Muokkaa</Button>\r
          <Button variant="outline">Piilota</Button>\r
          <Button variant="outline">Julkaise</Button>\r
        </div>\r
      </div>\r
\r
      <div className="flex flex-col gap-4">\r
        <Text variant="overline">ToolButton — toimintatyökalu</Text>\r
        <Text variant="small">\r
          Käytä, kun painike on apuväline sisällön hallintaan — ei kutsu käyttäjää toimimaan, vaan\r
          antaa pääsyn toimintoon. Matala visuaalinen paino, sopii sisältöotsikoiden yhteyteen.\r
        </Text>\r
        <div className="flex gap-3 flex-wrap">\r
          <ToolButton>Muokkaa</ToolButton>\r
          <ToolButton>Piilota</ToolButton>\r
          <ToolButton>Julkaise</ToolButton>\r
        </div>\r
      </div>\r
    </div>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Kaikki tilat",
  tags: ["!manifest"],
  parameters: {
    layout: "padded"
  },
  render: () => <div className="flex flex-col gap-6">\r
      <div className="space-y-2">\r
        <p className="text-xs font-bold uppercase tracking-widest text-text-subtle">Oletus</p>\r
        <div className="flex flex-wrap gap-3">\r
          <ToolButton>Muokkaa</ToolButton>\r
          <ToolButton>Piilota</ToolButton>\r
          <ToolButton>Julkaise</ToolButton>\r
          <ToolButton>Muokkaa omaa kertausta</ToolButton>\r
        </div>\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-bold uppercase tracking-widest text-text-subtle">Ladataan</p>\r
        <div className="flex flex-wrap gap-3">\r
          <ToolButton loading loadingMessage="Julkaistaan...">\r
            Julkaistaan...\r
          </ToolButton>\r
          <ToolButton loading loadingMessage="Piilotetaan...">\r
            Piilotetaan...\r
          </ToolButton>\r
        </div>\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-bold uppercase tracking-widest text-text-subtle">Ei käytössä</p>\r
        <div className="flex flex-wrap gap-3">\r
          <ToolButton disabled>Muokkaa</ToolButton>\r
          <ToolButton disabled>Piilota</ToolButton>\r
        </div>\r
      </div>\r
    </div>
}`,...l.parameters?.docs?.source}}};const S=["Oletus","Ladataan","EiKaytossa","TyokaluriviEsimerkki","ButtonVsToolButton","KaikkiTilat"];export{i as ButtonVsToolButton,o as EiKaytossa,l as KaikkiTilat,n as Ladataan,e as Oletus,s as TyokaluriviEsimerkki,S as __namedExportsOrder,E as default};
