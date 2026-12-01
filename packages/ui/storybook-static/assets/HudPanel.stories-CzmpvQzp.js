import{j as a}from"./jsx-runtime-u17CrQMm.js";import{B as i}from"./Badge-Bxem0tgE.js";import{H as s}from"./HudPanel-u1p3qtYJ.js";import{T as n}from"./Text-DrkO5D3k.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";const v={title:"Suunnittelujarjestelma/Konsoli/HudPanel",component:s,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","accent","alert","locked"]},compact:{control:"boolean"},theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark","royal","royal-dark"]}}},t={args:{headerCode:"KANSI-02 // HYTTI-B3",title:"Miehistöhytti",statusSlot:a.jsx(i,{variant:"outline",children:"Varattu"}),children:a.jsx(n,{variant:"small",children:"Seinän nelivärinäyttö rätisee hiljaa. Työpöydälle on pultattu muistikirja ja messinkinen taskulamppu."})}},e={render:()=>a.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-6 max-w-4xl",children:[a.jsx(s,{variant:"default",headerCode:"KANSI-01 // SILTA",title:"Peruskehys",statusSlot:a.jsx(i,{variant:"outline",children:"Toiminnassa"}),children:a.jsx(n,{variant:"small",children:"Vakiotason alusjärjestelmän paneeli."})}),a.jsx(s,{variant:"accent",headerCode:"OMISTUS // PJ-LUKITTU",title:"Korostettu kehys",statusSlot:a.jsx(i,{variant:"highlight",icon:"lock",children:"Lukittu"}),children:a.jsx(n,{variant:"small",children:"Pelinjohtajan pelimekaanisella huomiolla lukittu osio."})}),a.jsx(s,{variant:"alert",headerCode:"KANSI-03 // KONEHUONE",title:"Hälytysvaste",statusSlot:a.jsx(i,{variant:"solid",children:"Vaurio"}),children:a.jsx(n,{variant:"small",children:"Navigointikilpien diagnostiikka ilmoittaa ylikuormituksesta."})}),a.jsx(s,{variant:"locked",headerCode:"KANSI-04 // SINETÖITY",title:"Suljettu osasto",statusSlot:a.jsx(i,{variant:"ghost",children:"Paineistamaton"}),footer:a.jsx(n,{variant:"caption",children:"Avaaminen edellyttää laipion ohituskoodia."}),children:a.jsx(n,{variant:"muted",className:"text-sm",children:"Osaston telemetria ei ole käytettävissä."})})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Perus = () => (
  <HudPanel
    headerCode="KANSI-02 // HYTTI-B3"
    title="Miehistöhytti"
    statusSlot={<Badge variant="outline">Varattu</Badge>}
  >
    (
    <Text variant="small">
      Seinän nelivärinäyttö rätisee hiljaa. Työpöydälle on pultattu muistikirja
      ja messinkinen taskulamppu.
    </Text>
    )
  </HudPanel>
);
`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const KaikkiTilat = () => (
  <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6 max-w-4xl">
    <HudPanel
      variant="default"
      headerCode="KANSI-01 // SILTA"
      title="Peruskehys"
      statusSlot={<Badge variant="outline">Toiminnassa</Badge>}
    >
      <Text variant="small">Vakiotason alusjärjestelmän paneeli.</Text>
    </HudPanel>
    <HudPanel
      variant="accent"
      headerCode="OMISTUS // PJ-LUKITTU"
      title="Korostettu kehys"
      statusSlot={
        <Badge variant="highlight" icon="lock">
          Lukittu
        </Badge>
      }
    >
      <Text variant="small">
        Pelinjohtajan pelimekaanisella huomiolla lukittu osio.
      </Text>
    </HudPanel>
    <HudPanel
      variant="alert"
      headerCode="KANSI-03 // KONEHUONE"
      title="Hälytysvaste"
      statusSlot={<Badge variant="solid">Vaurio</Badge>}
    >
      <Text variant="small">
        Navigointikilpien diagnostiikka ilmoittaa ylikuormituksesta.
      </Text>
    </HudPanel>
    <HudPanel
      variant="locked"
      headerCode="KANSI-04 // SINETÖITY"
      title="Suljettu osasto"
      statusSlot={<Badge variant="ghost">Paineistamaton</Badge>}
      footer={
        <Text variant="caption">
          Avaaminen edellyttää laipion ohituskoodia.
        </Text>
      }
    >
      <Text variant="muted" className="text-sm">
        Osaston telemetria ei ole käytettävissä.
      </Text>
    </HudPanel>
  </div>
);
`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    headerCode: "KANSI-02 // HYTTI-B3",
    title: "Miehistöhytti",
    statusSlot: <Badge variant="outline">Varattu</Badge>,
    children: <Text variant="small">\r
        Seinän nelivärinäyttö rätisee hiljaa. Työpöydälle on pultattu muistikirja ja messinkinen\r
        taskulamppu.\r
      </Text>
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6 max-w-4xl">\r
      <HudPanel variant="default" headerCode="KANSI-01 // SILTA" title="Peruskehys" statusSlot={<Badge variant="outline">Toiminnassa</Badge>}>\r
        <Text variant="small">Vakiotason alusjärjestelmän paneeli.</Text>\r
      </HudPanel>\r
      <HudPanel variant="accent" headerCode="OMISTUS // PJ-LUKITTU" title="Korostettu kehys" statusSlot={<Badge variant="highlight" icon="lock">\r
            Lukittu\r
          </Badge>}>\r
        <Text variant="small">Pelinjohtajan pelimekaanisella huomiolla lukittu osio.</Text>\r
      </HudPanel>\r
      <HudPanel variant="alert" headerCode="KANSI-03 // KONEHUONE" title="Hälytysvaste" statusSlot={<Badge variant="solid">Vaurio</Badge>}>\r
        <Text variant="small">Navigointikilpien diagnostiikka ilmoittaa ylikuormituksesta.</Text>\r
      </HudPanel>\r
      <HudPanel variant="locked" headerCode="KANSI-04 // SINETÖITY" title="Suljettu osasto" statusSlot={<Badge variant="ghost">Paineistamaton</Badge>} footer={<Text variant="caption">Avaaminen edellyttää laipion ohituskoodia.</Text>}>\r
        <Text variant="muted" className="text-sm">\r
          Osaston telemetria ei ole käytettävissä.\r
        </Text>\r
      </HudPanel>\r
    </div>
}`,...e.parameters?.docs?.source}}};const k=["Perus","KaikkiTilat"];export{e as KaikkiTilat,t as Perus,k as __namedExportsOrder,v as default};
