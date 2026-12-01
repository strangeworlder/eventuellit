import{j as a}from"./jsx-runtime-u17CrQMm.js";import{B as k}from"./Badge-Bxem0tgE.js";import{T as t}from"./Table-tLF-5VFy.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";const f={title:"Suunnittelujarjestelma/Molekyylit/Table",component:t,tags:["autodocs"],parameters:{layout:"padded"},args:{columns:[],data:[]},argTypes:{variant:{control:"select",options:["default","compact"]},striped:{control:"boolean"},stickyHeader:{control:"boolean"},theme:{control:"select",options:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},c=[{taito:"Taistelutaidot",taso:"Mestari",noppa:"3d6",bonus:"+4"},{taito:"Loitsiminen",taso:"Edistynyt",noppa:"2d8",bonus:"+2"},{taito:"Hiiviskely",taso:"Asiantuntija",noppa:"2d6",bonus:"+3"},{taito:"Karisma",taso:"Noviisi",noppa:"1d6",bonus:"+1"},{taito:"Parantaminen",taso:"Edistynyt",noppa:"2d6",bonus:"+2"}],m=[{key:"taito",header:"Taito"},{key:"taso",header:"Taso"},{key:"noppa",header:"Noppa",align:"center"},{key:"bonus",header:"Bonus",align:"right"}],u=[{istunto:"Varjojen portti",paivamaara:"12.1.2025",pelaajat:4,kesto:"3h 20min"},{istunto:"Kadonnut kaupunki",paivamaara:"26.1.2025",pelaajat:3,kesto:"2h 50min"},{istunto:"Veren velka",paivamaara:"9.2.2025",pelaajat:4,kesto:"4h 05min"},{istunto:"Kultainen naamio",paivamaara:"23.2.2025",pelaajat:5,kesto:"3h 40min"},{istunto:"Viimeinen rituaali",paivamaara:"9.3.2025",pelaajat:4,kesto:"3h 15min"},{istunto:"Haaveiden laakso",paivamaara:"23.3.2025",pelaajat:3,kesto:"2h 30min"}],g=[{varuste:"Pitkämiekka",tyyppi:"Ase",paino:1.5,hinta:150,maara:1},{varuste:"Ketjupaita",tyyppi:"Panssari",paino:8,hinta:400,maara:1},{varuste:"Parannus­juoma",tyyppi:"Juoma",paino:.3,hinta:50,maara:3},{varuste:"Pitkä jousi",tyyppi:"Ase",paino:.9,hinta:120,maara:1},{varuste:"Nuolet (20 kpl)",tyyppi:"Ammus",paino:.5,hinta:25,maara:2}],h=e=>e==="Mestari"?"highlight-solid":e==="Asiantuntija"?"solid":e==="Edistynyt"?"outline":"ghost",n={render:()=>a.jsx(t,{columns:m,data:c})},r={render:()=>a.jsx(t,{columns:m,data:c,variant:"compact"})},s={render:()=>a.jsx(t,{columns:[{key:"istunto",header:"Istunto"},{key:"paivamaara",header:"Päivämäärä"},{key:"pelaajat",header:"Pelaajat",align:"center"},{key:"kesto",header:"Kesto",align:"right"}],data:u,striped:!0})},o={render:()=>a.jsx(t,{columns:[{key:"istunto",header:"Istunto"},{key:"paivamaara",header:"Päivämäärä"},{key:"pelaajat",header:"Pelaajat",align:"center"},{key:"kesto",header:"Kesto",align:"right"}],data:[...u,...u.map(e=>({...e,istunto:`${e.istunto} II`}))],stickyHeader:!0,striped:!0,className:"max-h-52"})},i={render:()=>a.jsx(t,{columns:[{key:"varuste",header:"Varuste"},{key:"tyyppi",header:"Tyyppi"},{key:"paino",header:"Paino (kg)",align:"right"},{key:"hinta",header:"Hinta (gp)",align:"right"},{key:"maara",header:"Määrä",align:"right"}],data:g})},l={render:()=>a.jsx(t,{columns:m,data:c,caption:"Hahmon taidot ja niihin liittyvät bonukset"})},d={render:()=>a.jsx(t,{columns:[{key:"taito",header:"Taito"},{key:"taso",header:"Taso",render:e=>a.jsx(k,{variant:h(String(e)),children:String(e)})},{key:"noppa",header:"Noppa",align:"center"},{key:"bonus",header:"Bonus",align:"right"}],data:c})},p={tags:["!manifest"],render:()=>a.jsxs("div",{className:"flex flex-col gap-8",children:[a.jsxs("div",{className:"flex flex-col gap-2",children:[a.jsx("p",{className:"text-text-muted text-xs uppercase tracking-wider",children:"Default"}),a.jsx(t,{columns:m,data:c.slice(0,3)})]}),a.jsxs("div",{className:"flex flex-col gap-2",children:[a.jsx("p",{className:"text-text-muted text-xs uppercase tracking-wider",children:"Compact + Striped"}),a.jsx(t,{columns:m,data:c,variant:"compact",striped:!0})]}),a.jsxs("div",{className:"flex flex-col gap-2",children:[a.jsx("p",{className:"text-text-muted text-xs uppercase tracking-wider",children:"With Custom Renderer"}),a.jsx(t,{columns:[{key:"taito",header:"Taito"},{key:"taso",header:"Taso",render:e=>a.jsx(k,{variant:h(String(e)),children:String(e)})},{key:"noppa",header:"Noppa",align:"center"},{key:"bonus",header:"Bonus",align:"right"}],data:c})]})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Default = () => (
  <Table<SkillRow> columns={skillColumns} data={skillData} />
);
`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Compact = () => (
  <Table<SkillRow> columns={skillColumns} data={skillData} variant="compact" />
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Striped = () => (
  <Table<EpisodeRow>
    columns={[
      { key: "istunto", header: "Istunto" },
      { key: "paivamaara", header: "Päivämäärä" },
      { key: "pelaajat", header: "Pelaajat", align: "center" },
      { key: "kesto", header: "Kesto", align: "right" },
    ]}
    data={episodeData}
    striped
  />
);
`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const StickyHeader = () => (
  <Table<EpisodeRow>
    columns={[
      { key: "istunto", header: "Istunto" },
      { key: "paivamaara", header: "Päivämäärä" },
      { key: "pelaajat", header: "Pelaajat", align: "center" },
      { key: "kesto", header: "Kesto", align: "right" },
    ]}
    data={[
      ...episodeData,
      ...episodeData.map((r) => ({ ...r, istunto: \`\${r.istunto} II\` })),
    ]}
    stickyHeader
    striped
    className="max-h-52"
  />
);
`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const NumericColumns = () => (
  <Table<EquipmentRow>
    columns={[
      { key: "varuste", header: "Varuste" },
      { key: "tyyppi", header: "Tyyppi" },
      { key: "paino", header: "Paino (kg)", align: "right" },
      { key: "hinta", header: "Hinta (gp)", align: "right" },
      { key: "maara", header: "Määrä", align: "right" },
    ]}
    data={equipmentData}
  />
);
`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const WithCaption = () => (
  <Table<SkillRow>
    columns={skillColumns}
    data={skillData}
    caption="Hahmon taidot ja niihin liittyvät bonukset"
  />
);
`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const WithCustomRenderer = () => (
  <Table<SkillRow>
    columns={[
      { key: "taito", header: "Taito" },
      {
        key: "taso",
        header: "Taso",
        render: (value) => (
          <Badge variant={tasoBadgeVariant(String(value))}>
            {String(value)}
          </Badge>
        ),
      },
      { key: "noppa", header: "Noppa", align: "center" },
      { key: "bonus", header: "Bonus", align: "right" },
    ]}
    data={skillData}
  />
);
`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const AllVariants = () => (
  <div className="flex flex-col gap-8">
    <div className="flex flex-col gap-2">
      <p className="text-text-muted text-xs uppercase tracking-wider">
        Default
      </p>
      <Table<SkillRow> columns={skillColumns} data={skillData.slice(0, 3)} />
    </div>
    <div className="flex flex-col gap-2">
      <p className="text-text-muted text-xs uppercase tracking-wider">
        Compact + Striped
      </p>
      <Table<SkillRow>
        columns={skillColumns}
        data={skillData}
        variant="compact"
        striped
      />
    </div>
    <div className="flex flex-col gap-2">
      <p className="text-text-muted text-xs uppercase tracking-wider">
        With Custom Renderer
      </p>
      <Table<SkillRow>
        columns={[
          { key: "taito", header: "Taito" },
          {
            key: "taso",
            header: "Taso",
            render: (value) => (
              <Badge variant={tasoBadgeVariant(String(value))}>
                {String(value)}
              </Badge>
            ),
          },
          { key: "noppa", header: "Noppa", align: "center" },
          { key: "bonus", header: "Bonus", align: "right" },
        ]}
        data={skillData}
      />
    </div>
  </div>
);
`,...p.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Table<SkillRow> columns={skillColumns} data={skillData} />
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <Table<SkillRow> columns={skillColumns} data={skillData} variant="compact" />
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Table<EpisodeRow> columns={[{
    key: "istunto",
    header: "Istunto"
  }, {
    key: "paivamaara",
    header: "Päivämäärä"
  }, {
    key: "pelaajat",
    header: "Pelaajat",
    align: "center"
  }, {
    key: "kesto",
    header: "Kesto",
    align: "right"
  }]} data={episodeData} striped />
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Table<EpisodeRow> columns={[{
    key: "istunto",
    header: "Istunto"
  }, {
    key: "paivamaara",
    header: "Päivämäärä"
  }, {
    key: "pelaajat",
    header: "Pelaajat",
    align: "center"
  }, {
    key: "kesto",
    header: "Kesto",
    align: "right"
  }]} data={[...episodeData, ...episodeData.map(r => ({
    ...r,
    istunto: \`\${r.istunto} II\`
  }))]} stickyHeader striped className="max-h-52" />
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Table<EquipmentRow> columns={[{
    key: "varuste",
    header: "Varuste"
  }, {
    key: "tyyppi",
    header: "Tyyppi"
  }, {
    key: "paino",
    header: "Paino (kg)",
    align: "right"
  }, {
    key: "hinta",
    header: "Hinta (gp)",
    align: "right"
  }, {
    key: "maara",
    header: "Määrä",
    align: "right"
  }]} data={equipmentData} />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Table<SkillRow> columns={skillColumns} data={skillData} caption="Hahmon taidot ja niihin liittyvät bonukset" />
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Table<SkillRow> columns={[{
    key: "taito",
    header: "Taito"
  }, {
    key: "taso",
    header: "Taso",
    render: value => <Badge variant={tasoBadgeVariant(String(value))}>{String(value)}</Badge>
  }, {
    key: "noppa",
    header: "Noppa",
    align: "center"
  }, {
    key: "bonus",
    header: "Bonus",
    align: "right"
  }]} data={skillData} />
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  render: () => <div className="flex flex-col gap-8">\r
      <div className="flex flex-col gap-2">\r
        <p className="text-text-muted text-xs uppercase tracking-wider">Default</p>\r
        <Table<SkillRow> columns={skillColumns} data={skillData.slice(0, 3)} />\r
      </div>\r
      <div className="flex flex-col gap-2">\r
        <p className="text-text-muted text-xs uppercase tracking-wider">Compact + Striped</p>\r
        <Table<SkillRow> columns={skillColumns} data={skillData} variant="compact" striped />\r
      </div>\r
      <div className="flex flex-col gap-2">\r
        <p className="text-text-muted text-xs uppercase tracking-wider">With Custom Renderer</p>\r
        <Table<SkillRow> columns={[{
        key: "taito",
        header: "Taito"
      }, {
        key: "taso",
        header: "Taso",
        render: value => <Badge variant={tasoBadgeVariant(String(value))}>{String(value)}</Badge>
      }, {
        key: "noppa",
        header: "Noppa",
        align: "center"
      }, {
        key: "bonus",
        header: "Bonus",
        align: "right"
      }]} data={skillData} />\r
      </div>\r
    </div>
}`,...p.parameters?.docs?.source}}};const N=["Default","Compact","Striped","StickyHeader","NumericColumns","WithCaption","WithCustomRenderer","AllVariants"];export{p as AllVariants,r as Compact,n as Default,i as NumericColumns,o as StickyHeader,s as Striped,l as WithCaption,d as WithCustomRenderer,N as __namedExportsOrder,f as default};
