import{j as e}from"./jsx-runtime-u17CrQMm.js";import{I as s,c as l,i as u,l as v}from"./Icon-Cor-yAyC.js";/* empty css               */import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const g=Object.keys(u),p=Object.keys(v),y={title:"Suunnittelujarjestelma/Atomit/Icon",component:s,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Yhtenäinen kuvakekomponentti, joka yhdistää Lucide React -kirjaston ja temaattiset kustomoidut SVG-sprite-kuvakkeet saman API:n taakse. Käytä aina `<Icon>` suoraan — älä tuo Lucide- tai CustomIcon-komponentteja erikseen."}}},args:{name:"sparkles",size:24,variant:"default"},argTypes:{name:{control:"select",options:g,description:"Kuvakkeen nimi — Lucide-nimi tai kustomoidun SVG-spriten nimi."},size:{control:{type:"range",min:12,max:64,step:2},description:"Kuvakkeen koko pikseleinä. Branded-variantti ohittaa tämän."},variant:{control:"select",options:["default","branded"],description:"Visuaalinen tyyli. `branded` renderöi kuvakkeen ympyränmuotoisessa kehyksessä hehkuefektillä."}}},r={},t={args:{name:"log-in",variant:"branded"}},n={args:{name:"world",variant:"branded"}},o={render:()=>e.jsx("div",{className:"flex items-end gap-6",children:[14,18,24,32,48].map(a=>e.jsxs("div",{className:"flex flex-col items-center gap-2",children:[e.jsx(s,{name:"sparkles",size:a}),e.jsxs("span",{className:"text-xs opacity-60",children:[a,"px"]})]},a))})},i={render:()=>e.jsx("div",{className:"grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4",children:l.map(a=>e.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-primary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]",children:[e.jsx(s,{name:a,size:22}),e.jsx("span",{className:"text-xs opacity-80 font-mono",children:a})]},a))})},d={render:()=>e.jsx("div",{className:"grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4",children:p.map(a=>e.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-secondary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]",children:[e.jsx(s,{name:a,size:22}),e.jsx("span",{className:"text-xs opacity-80 font-mono",children:a})]},a))})},c={render:()=>e.jsxs("div",{className:"flex flex-col gap-8",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-heading font-bold uppercase tracking-widest mb-3 opacity-60",children:["Kustomoidut (",l.length,")"]}),e.jsx("div",{className:"grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4",children:l.map(a=>e.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-primary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]",children:[e.jsx(s,{name:a,size:22}),e.jsx("span",{className:"text-xs opacity-80 font-mono",children:a})]},a))})]}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-heading font-bold uppercase tracking-widest mb-3 opacity-60",children:["Lucide (",p.length,")"]}),e.jsx("div",{className:"grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4",children:p.map(a=>e.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-secondary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]",children:[e.jsx(s,{name:a,size:22}),e.jsx("span",{className:"text-xs opacity-80 font-mono",children:a})]},a))})]})]})},m={render:()=>e.jsxs("div",{className:"flex items-center gap-6",children:[e.jsx(s,{name:"log-in",variant:"branded"}),e.jsx(s,{name:"world",variant:"branded"}),e.jsx(s,{name:"sparkles",variant:"branded"}),e.jsx(s,{name:"shield",variant:"branded"}),e.jsx(s,{name:"player-character",variant:"branded"})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Esikatselu = () => <Icon name="sparkles" size={24} variant="default" />;
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Koristeltu = () => <Icon name="log-in" size={24} variant="branded" />;
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const KoristeltuKustomoitu = () => (
  <Icon name="world" size={24} variant="branded" />
);
`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Kokovalikoima = () => (
  <div className="flex items-end gap-6">
    {[14, 18, 24, 32, 48].map((s) => (
      <div key={s} className="flex flex-col items-center gap-2">
        <Icon name="sparkles" size={s} />
        <span className="text-xs opacity-60">{s}px</span>
      </div>
    ))}
  </div>
);
`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const KustomoidutKuvakkeet = () => (
  <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">
    {customIconNames.map((name) => (
      <div
        key={name}
        className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-primary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]"
      >
        <Icon name={name} size={22} />
        <span className="text-xs opacity-80 font-mono">{name}</span>
      </div>
    ))}
  </div>
);
`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const LucideKuvakkeet = () => (
  <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">
    {lucideIconNameList.map((name) => (
      <div
        key={name}
        className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-secondary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]"
      >
        <Icon name={name} size={22} />
        <span className="text-xs opacity-80 font-mono">{name}</span>
      </div>
    ))}
  </div>
);
`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const KaikkiKuvakkeet = () => (
  <div className="flex flex-col gap-8">
    <div>
      <h3 className="text-sm font-heading font-bold uppercase tracking-widest mb-3 opacity-60">
        Kustomoidut ({customIconNames.length})
      </h3>
      <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">
        {customIconNames.map((name) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-primary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]"
          >
            <Icon name={name} size={22} />
            <span className="text-xs opacity-80 font-mono">{name}</span>
          </div>
        ))}
      </div>
    </div>
    <div>
      <h3 className="text-sm font-heading font-bold uppercase tracking-widest mb-3 opacity-60">
        Lucide ({lucideIconNameList.length})
      </h3>
      <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">
        {lucideIconNameList.map((name) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-secondary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]"
          >
            <Icon name={name} size={22} />
            <span className="text-xs opacity-80 font-mono">{name}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const BrandedVertailu = () => (
  <div className="flex items-center gap-6">
    <Icon name="log-in" variant="branded" />
    <Icon name="world" variant="branded" />
    <Icon name="sparkles" variant="branded" />
    <Icon name="shield" variant="branded" />
    <Icon name="player-character" variant="branded" />
  </div>
);
`,...m.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source},description:{story:"Oletuskuvake ilman varianttia — pelkkä SVG-elementti.",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: "log-in",
    variant: "branded"
  }
}`,...t.parameters?.docs?.source},description:{story:"Branded-variantti: suuri pyöreä kehys hehkuefektillä, käytössä apusivuilla.",...t.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: "world",
    variant: "branded"
  }
}`,...n.parameters?.docs?.source},description:{story:"Branded-variantti kustomoidulla SVG-kuvakkeella.",...n.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-end gap-6">\r
      {[14, 18, 24, 32, 48].map(s => <div key={s} className="flex flex-col items-center gap-2">\r
          <Icon name="sparkles" size={s} />\r
          <span className="text-xs opacity-60">{s}px</span>\r
        </div>)}\r
    </div>
}`,...o.parameters?.docs?.source},description:{story:"Vertailu eri kuvakekokojen välillä.",...o.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">\r
      {customIconNames.map(name => <div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-primary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]">\r
          <Icon name={name} size={22} />\r
          <span className="text-xs opacity-80 font-mono">{name}</span>\r
        </div>)}\r
    </div>
}`,...i.parameters?.docs?.source},description:{story:"Kaikki kustomoidut SVG-sprite-kuvakkeet.",...i.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">\r
      {lucideIconNameList.map(name => <div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-secondary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]">\r
          <Icon name={name} size={22} />\r
          <span className="text-xs opacity-80 font-mono">{name}</span>\r
        </div>)}\r
    </div>
}`,...d.parameters?.docs?.source},description:{story:"Kaikki Lucide React -kuvakkeet.",...d.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-8">\r
      <div>\r
        <h3 className="text-sm font-heading font-bold uppercase tracking-widest mb-3 opacity-60">\r
          Kustomoidut ({customIconNames.length})\r
        </h3>\r
        <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">\r
          {customIconNames.map(name => <div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-primary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]">\r
              <Icon name={name} size={22} />\r
              <span className="text-xs opacity-80 font-mono">{name}</span>\r
            </div>)}\r
        </div>\r
      </div>\r
      <div>\r
        <h3 className="text-sm font-heading font-bold uppercase tracking-widest mb-3 opacity-60">\r
          Lucide ({lucideIconNameList.length})\r
        </h3>\r
        <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-6 gap-4">\r
          {lucideIconNameList.map(name => <div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-[var(--theme-secondary)]/25 p-3 bg-[var(--theme-bg)] text-[var(--theme-text)]">\r
              <Icon name={name} size={22} />\r
              <span className="text-xs opacity-80 font-mono">{name}</span>\r
            </div>)}\r
        </div>\r
      </div>\r
    </div>
}`,...c.parameters?.docs?.source},description:{story:"Täydellinen kuvakekartta — kustomoidut ja Lucide yhdessä.",...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-6">\r
      <Icon name="log-in" variant="branded" />\r
      <Icon name="world" variant="branded" />\r
      <Icon name="sparkles" variant="branded" />\r
      <Icon name="shield" variant="branded" />\r
      <Icon name="player-character" variant="branded" />\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:"Branded-variantti eri kuvakkeilla rinnakkain.",...m.parameters?.docs?.description}}};const I=["Esikatselu","Koristeltu","KoristeltuKustomoitu","Kokovalikoima","KustomoidutKuvakkeet","LucideKuvakkeet","KaikkiKuvakkeet","BrandedVertailu"];export{m as BrandedVertailu,r as Esikatselu,c as KaikkiKuvakkeet,o as Kokovalikoima,t as Koristeltu,n as KoristeltuKustomoitu,i as KustomoidutKuvakkeet,d as LucideKuvakkeet,I as __namedExportsOrder,y as default};
