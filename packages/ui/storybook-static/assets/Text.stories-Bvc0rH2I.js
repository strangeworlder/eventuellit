import{j as t}from"./jsx-runtime-u17CrQMm.js";import{T as e}from"./Text-DrkO5D3k.js";/* empty css               */import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const d={title:"Suunnittelujarjestelma/Atomit/Text",component:e,parameters:{layout:"centered"},args:{variant:"body",children:"Eventuellit on episodinen roolipelijarjestelma, jossa valinnat vaikuttavat seuraavan jakson asetelmiin."},argTypes:{variant:{control:"select",options:["body","small","lead","muted","bold","label","caption","overline","kicker","timestamp","body-relaxed","node","station-node"]}}},a={},i={render:()=>t.jsxs("div",{className:"flex max-w-3xl flex-col gap-4",children:[t.jsx(e,{variant:"lead",children:"Johdanto: Tämä kappale toimii ingressina."}),t.jsx(e,{variant:"body",children:"Perusteksti kuvaa tilanteen selkeasti ja neutraalisti."}),t.jsx(e,{variant:"bold",children:"Korostettu teksti nostaa esiin yhden tarkean huomiokohdan."}),t.jsx(e,{variant:"muted",children:"Hillitty teksti sopii taustatiedolle, joka ei saa varastaa huomiota."}),t.jsx(e,{variant:"small",children:"Pieni teksti toimii lisahuomautuksissa."}),t.jsx(e,{variant:"label",children:"Osion otsikko"}),t.jsx(e,{variant:"caption",children:"Metatiedot ja alaviitteet, kuten päivämäärä tai lähde."}),t.jsx(e,{variant:"overline",children:"Yläotsikko / kicker"}),t.jsx(e,{variant:"kicker",children:"Pieni osion nimi"}),t.jsx(e,{variant:"timestamp",children:"3 min sitten"}),t.jsx(e,{variant:"body-relaxed",children:"Rentoutunut riviväli sopii pitkiin kappaleisiin ja artikkeleihin, joissa luettavuus on tärkeää."}),t.jsxs("div",{className:"flex gap-6 items-start",children:[t.jsxs("div",{className:"flex flex-col items-center gap-1",children:[t.jsx(e,{variant:"node",className:"text-center max-w-16",children:"Lyhyt"}),t.jsx(e,{variant:"caption",className:"text-text-subtle",children:"node"})]}),t.jsxs("div",{className:"flex flex-col items-center gap-1",children:[t.jsx(e,{variant:"station-node",children:"Pohjoisinen Solmukohta"}),t.jsx(e,{variant:"caption",className:"text-text-subtle",children:"station-node"})]})]})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Oletus = () => (
  <Text variant="body">
    Eventuellit on episodinen roolipelijarjestelma, jossa valinnat vaikuttavat
    seuraavan jakson asetelmiin.
  </Text>
);
`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Variantit = () => (
  <div className="flex max-w-3xl flex-col gap-4">
    <Text variant="lead">Johdanto: Tämä kappale toimii ingressina.</Text>
    <Text variant="body">
      Perusteksti kuvaa tilanteen selkeasti ja neutraalisti.
    </Text>
    <Text variant="bold">
      Korostettu teksti nostaa esiin yhden tarkean huomiokohdan.
    </Text>
    <Text variant="muted">
      Hillitty teksti sopii taustatiedolle, joka ei saa varastaa huomiota.
    </Text>
    <Text variant="small">Pieni teksti toimii lisahuomautuksissa.</Text>
    <Text variant="label">Osion otsikko</Text>
    <Text variant="caption">
      Metatiedot ja alaviitteet, kuten päivämäärä tai lähde.
    </Text>
    <Text variant="overline">Yläotsikko / kicker</Text>
    <Text variant="kicker">Pieni osion nimi</Text>
    <Text variant="timestamp">3 min sitten</Text>
    <Text variant="body-relaxed">
      Rentoutunut riviväli sopii pitkiin kappaleisiin ja artikkeleihin, joissa
      luettavuus on tärkeää.
    </Text>
    <div className="flex gap-6 items-start">
      <div className="flex flex-col items-center gap-1">
        <Text variant="node" className="text-center max-w-16">
          Lyhyt
        </Text>
        <Text variant="caption" className="text-text-subtle">
          node
        </Text>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Text variant="station-node">Pohjoisinen Solmukohta</Text>
        <Text variant="caption" className="text-text-subtle">
          station-node
        </Text>
      </div>
    </div>
  </div>
);
`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex max-w-3xl flex-col gap-4">\r
      <Text variant="lead">Johdanto: Tämä kappale toimii ingressina.</Text>\r
      <Text variant="body">Perusteksti kuvaa tilanteen selkeasti ja neutraalisti.</Text>\r
      <Text variant="bold">Korostettu teksti nostaa esiin yhden tarkean huomiokohdan.</Text>\r
      <Text variant="muted">\r
        Hillitty teksti sopii taustatiedolle, joka ei saa varastaa huomiota.\r
      </Text>\r
      <Text variant="small">Pieni teksti toimii lisahuomautuksissa.</Text>\r
      <Text variant="label">Osion otsikko</Text>\r
      <Text variant="caption">Metatiedot ja alaviitteet, kuten päivämäärä tai lähde.</Text>\r
      <Text variant="overline">Yläotsikko / kicker</Text>\r
      <Text variant="kicker">Pieni osion nimi</Text>\r
      <Text variant="timestamp">3 min sitten</Text>\r
      <Text variant="body-relaxed">\r
        Rentoutunut riviväli sopii pitkiin kappaleisiin ja artikkeleihin, joissa luettavuus on\r
        tärkeää.\r
      </Text>\r
      <div className="flex gap-6 items-start">\r
        <div className="flex flex-col items-center gap-1">\r
          <Text variant="node" className="text-center max-w-16">\r
            Lyhyt\r
          </Text>\r
          <Text variant="caption" className="text-text-subtle">\r
            node\r
          </Text>\r
        </div>\r
        <div className="flex flex-col items-center gap-1">\r
          <Text variant="station-node">Pohjoisinen Solmukohta</Text>\r
          <Text variant="caption" className="text-text-subtle">\r
            station-node\r
          </Text>\r
        </div>\r
      </div>\r
    </div>
}`,...i.parameters?.docs?.source}}};const m=["Oletus","Variantit"];export{a as Oletus,i as Variantit,m as __namedExportsOrder,d as default};
