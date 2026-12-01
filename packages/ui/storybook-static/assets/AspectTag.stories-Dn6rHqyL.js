import{j as a}from"./jsx-runtime-u17CrQMm.js";import{A as e}from"./AspectTag-CU7AppxH.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";const S={title:"Suunnittelujarjestelma/Atomit/AspectTag",component:e,parameters:{layout:"padded"}},r={args:{text:"Palovamma",variant:"harm",healed:!1}},n={args:{text:"Murtuma",variant:"harm",healed:!0}},s={args:{text:"Hakkerointi",variant:"skill"}},i={args:{text:"Navigointi",variant:"skill",isCustom:!0}},o={args:{text:"Kapinan riveissä taistellut",variant:"skill",locked:!0}},c={args:{text:"Kuilu",variant:"anchor"}},m={args:{text:"Kipu",variant:"anchor",onSelect:()=>{}}},l={args:{text:"Shokki",variant:"harm",healed:!1,onRemove:()=>{},onToggleHeal:()=>{}}},p={args:{text:"Palovamma",variant:"harm",healed:!0,onRemove:()=>{},onToggleHeal:()=>{}}},d={args:{text:"Lääketiede",variant:"skill",onRemove:()=>{}}},v={args:{text:"Pekablo",variant:"name"}},x={args:{text:"Marisorja",variant:"name",onSelect:()=>{}}},g={render:()=>a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Villergo",variant:"name",onSelect:()=>{}}),a.jsx(e,{text:"Kaisabell",variant:"name",onSelect:()=>{}}),a.jsx(e,{text:"Haltiago",variant:"name",onSelect:()=>{}}),a.jsx(e,{text:"Annelicia",variant:"name",onSelect:()=>{}}),a.jsx(e,{text:"Inariano",variant:"name",onSelect:()=>{}})]})},u={render:()=>a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Palovamma",variant:"harm",onRemove:()=>{},onToggleHeal:()=>{}}),a.jsx(e,{text:"Murtuma",variant:"harm",healed:!0,onRemove:()=>{},onToggleHeal:()=>{}}),a.jsx(e,{text:"Shokki",variant:"harm",onRemove:()=>{},onToggleHeal:()=>{}}),a.jsx(e,{text:"Haava",variant:"harm",healed:!0,onRemove:()=>{},onToggleHeal:()=>{}})]})},h={render:()=>a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Hakkerointi",variant:"skill"}),a.jsx(e,{text:"Lääketiede",variant:"skill"}),a.jsx(e,{text:"Navigointi",variant:"skill",isCustom:!0})]})},t={tags:["!manifest"],render:()=>a.jsxs("div",{className:"flex flex-col gap-6 max-w-lg",children:[a.jsxs("div",{children:[a.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading",children:"Harmit (aktiivinen)"}),a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Palovamma",variant:"harm",onRemove:()=>{},onToggleHeal:()=>{}}),a.jsx(e,{text:"Shokki",variant:"harm"}),a.jsx(e,{text:"Murtuma",variant:"harm",onRemove:()=>{},onToggleHeal:()=>{}})]})]}),a.jsxs("div",{children:[a.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading",children:"Harmit (parannettu)"}),a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Haava",variant:"harm",healed:!0,onRemove:()=>{},onToggleHeal:()=>{}}),a.jsx(e,{text:"Nyrjähdys",variant:"harm",healed:!0})]})]}),a.jsxs("div",{children:[a.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading",children:"Taidot"}),a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Hakkerointi",variant:"skill"}),a.jsx(e,{text:"Lääketiede",variant:"skill",onRemove:()=>{}}),a.jsx(e,{text:"Navigointi",variant:"skill",isCustom:!0})]})]}),a.jsxs("div",{children:[a.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading",children:"Ankkurit"}),a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Kuilu",variant:"anchor"}),a.jsx(e,{text:"Kipu",variant:"anchor",onSelect:()=>{}}),a.jsx(e,{text:"Malmi",variant:"anchor"})]})]}),a.jsxs("div",{children:[a.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading",children:"Nimiehdotukset"}),a.jsxs("div",{className:"flex flex-wrap gap-2",children:[a.jsx(e,{text:"Villergo",variant:"name",onSelect:()=>{}}),a.jsx(e,{text:"Kaisabell",variant:"name",onSelect:()=>{}}),a.jsx(e,{text:"Haltiago",variant:"name",onSelect:()=>{}})]})]})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const AktiivinenHarmi = () => (
  <AspectTag text="Palovamma" variant="harm" healed={false} />
);
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const ParannettuHarmi = () => (
  <AspectTag text="Murtuma" variant="harm" healed />
);
`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Taito = () => <AspectTag text="Hakkerointi" variant="skill" />;
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const OmaTaito = () => <AspectTag text="Navigointi" variant="skill" isCustom />;
`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const LukittuTaito = () => (
  <AspectTag text="Kapinan riveissä taistellut" variant="skill" locked />
);
`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const AnkkuriTaito = () => <AspectTag text="Kuilu" variant="anchor" />;
`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const ValittavaAnkkuri = () => (
  <AspectTag text="Kipu" variant="anchor" onSelect={() => {}} />
);
`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const MuokattavaHarmi = () => (
  <AspectTag
    text="Shokki"
    variant="harm"
    healed={false}
    onRemove={() => {}}
    onToggleHeal={() => {}}
  />
);
`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const MuokattavaParannettu = () => (
  <AspectTag
    text="Palovamma"
    variant="harm"
    healed
    onRemove={() => {}}
    onToggleHeal={() => {}}
  />
);
`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const PoistettavaTaito = () => (
  <AspectTag text="Lääketiede" variant="skill" onRemove={() => {}} />
);
`,...d.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{code:`const NimiEhdotus = () => <AspectTag text="Pekablo" variant="name" />;
`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{code:`const ValittavaNimi = () => (
  <AspectTag text="Marisorja" variant="name" onSelect={() => {}} />
);
`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{code:`const NimiEhdotusLista = () => (
  <div className="flex flex-wrap gap-2">
    <AspectTag text="Villergo" variant="name" onSelect={() => {}} />
    <AspectTag text="Kaisabell" variant="name" onSelect={() => {}} />
    <AspectTag text="Haltiago" variant="name" onSelect={() => {}} />
    <AspectTag text="Annelicia" variant="name" onSelect={() => {}} />
    <AspectTag text="Inariano" variant="name" onSelect={() => {}} />
  </div>
);
`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const HarmiLista = () => (
  <div className="flex flex-wrap gap-2">
    <AspectTag
      text="Palovamma"
      variant="harm"
      onRemove={() => {}}
      onToggleHeal={() => {}}
    />
    <AspectTag
      text="Murtuma"
      variant="harm"
      healed
      onRemove={() => {}}
      onToggleHeal={() => {}}
    />
    <AspectTag
      text="Shokki"
      variant="harm"
      onRemove={() => {}}
      onToggleHeal={() => {}}
    />
    <AspectTag
      text="Haava"
      variant="harm"
      healed
      onRemove={() => {}}
      onToggleHeal={() => {}}
    />
  </div>
);
`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{code:`const TaitoLista = () => (
  <div className="flex flex-wrap gap-2">
    <AspectTag text="Hakkerointi" variant="skill" />
    <AspectTag text="Lääketiede" variant="skill" />
    <AspectTag text="Navigointi" variant="skill" isCustom />
  </div>
);
`,...h.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const KaikkiVariantit = () => (
  <div className="flex flex-col gap-6 max-w-lg">
    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">
        Harmit (aktiivinen)
      </p>
      <div className="flex flex-wrap gap-2">
        <AspectTag
          text="Palovamma"
          variant="harm"
          onRemove={() => {}}
          onToggleHeal={() => {}}
        />
        <AspectTag text="Shokki" variant="harm" />
        <AspectTag
          text="Murtuma"
          variant="harm"
          onRemove={() => {}}
          onToggleHeal={() => {}}
        />
      </div>
    </div>

    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">
        Harmit (parannettu)
      </p>
      <div className="flex flex-wrap gap-2">
        <AspectTag
          text="Haava"
          variant="harm"
          healed
          onRemove={() => {}}
          onToggleHeal={() => {}}
        />
        <AspectTag text="Nyrjähdys" variant="harm" healed />
      </div>
    </div>

    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">
        Taidot
      </p>
      <div className="flex flex-wrap gap-2">
        <AspectTag text="Hakkerointi" variant="skill" />
        <AspectTag text="Lääketiede" variant="skill" onRemove={() => {}} />
        <AspectTag text="Navigointi" variant="skill" isCustom />
      </div>
    </div>

    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">
        Ankkurit
      </p>
      <div className="flex flex-wrap gap-2">
        <AspectTag text="Kuilu" variant="anchor" />
        <AspectTag text="Kipu" variant="anchor" onSelect={() => {}} />
        <AspectTag text="Malmi" variant="anchor" />
      </div>
    </div>

    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">
        Nimiehdotukset
      </p>
      <div className="flex flex-wrap gap-2">
        <AspectTag text="Villergo" variant="name" onSelect={() => {}} />
        <AspectTag text="Kaisabell" variant="name" onSelect={() => {}} />
        <AspectTag text="Haltiago" variant="name" onSelect={() => {}} />
      </div>
    </div>
  </div>
);
`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Palovamma",
    variant: "harm",
    healed: false
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Murtuma",
    variant: "harm",
    healed: true
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Hakkerointi",
    variant: "skill"
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Navigointi",
    variant: "skill",
    isCustom: true
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Kapinan riveissä taistellut",
    variant: "skill",
    locked: true
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Kuilu",
    variant: "anchor"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Kipu",
    variant: "anchor",
    onSelect: () => {}
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Shokki",
    variant: "harm",
    healed: false,
    onRemove: () => {},
    onToggleHeal: () => {}
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Palovamma",
    variant: "harm",
    healed: true,
    onRemove: () => {},
    onToggleHeal: () => {}
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Lääketiede",
    variant: "skill",
    onRemove: () => {}
  }
}`,...d.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Pekablo",
    variant: "name"
  }
}`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Marisorja",
    variant: "name",
    onSelect: () => {}
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-2">\r
      <AspectTag text="Villergo" variant="name" onSelect={() => {}} />\r
      <AspectTag text="Kaisabell" variant="name" onSelect={() => {}} />\r
      <AspectTag text="Haltiago" variant="name" onSelect={() => {}} />\r
      <AspectTag text="Annelicia" variant="name" onSelect={() => {}} />\r
      <AspectTag text="Inariano" variant="name" onSelect={() => {}} />\r
    </div>
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-2">\r
      <AspectTag text="Palovamma" variant="harm" onRemove={() => {}} onToggleHeal={() => {}} />\r
      <AspectTag text="Murtuma" variant="harm" healed onRemove={() => {}} onToggleHeal={() => {}} />\r
      <AspectTag text="Shokki" variant="harm" onRemove={() => {}} onToggleHeal={() => {}} />\r
      <AspectTag text="Haava" variant="harm" healed onRemove={() => {}} onToggleHeal={() => {}} />\r
    </div>
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-2">\r
      <AspectTag text="Hakkerointi" variant="skill" />\r
      <AspectTag text="Lääketiede" variant="skill" />\r
      <AspectTag text="Navigointi" variant="skill" isCustom />\r
    </div>
}`,...h.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  render: () => <div className="flex flex-col gap-6 max-w-lg">\r
      <div>\r
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">\r
          Harmit (aktiivinen)\r
        </p>\r
        <div className="flex flex-wrap gap-2">\r
          <AspectTag text="Palovamma" variant="harm" onRemove={() => {}} onToggleHeal={() => {}} />\r
          <AspectTag text="Shokki" variant="harm" />\r
          <AspectTag text="Murtuma" variant="harm" onRemove={() => {}} onToggleHeal={() => {}} />\r
        </div>\r
      </div>\r
\r
      <div>\r
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">\r
          Harmit (parannettu)\r
        </p>\r
        <div className="flex flex-wrap gap-2">\r
          <AspectTag text="Haava" variant="harm" healed onRemove={() => {}} onToggleHeal={() => {}} />\r
          <AspectTag text="Nyrjähdys" variant="harm" healed />\r
        </div>\r
      </div>\r
\r
      <div>\r
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">\r
          Taidot\r
        </p>\r
        <div className="flex flex-wrap gap-2">\r
          <AspectTag text="Hakkerointi" variant="skill" />\r
          <AspectTag text="Lääketiede" variant="skill" onRemove={() => {}} />\r
          <AspectTag text="Navigointi" variant="skill" isCustom />\r
        </div>\r
      </div>\r
\r
      <div>\r
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">\r
          Ankkurit\r
        </p>\r
        <div className="flex flex-wrap gap-2">\r
          <AspectTag text="Kuilu" variant="anchor" />\r
          <AspectTag text="Kipu" variant="anchor" onSelect={() => {}} />\r
          <AspectTag text="Malmi" variant="anchor" />\r
        </div>\r
      </div>\r
\r
      <div>\r
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-2 font-heading">\r
          Nimiehdotukset\r
        </p>\r
        <div className="flex flex-wrap gap-2">\r
          <AspectTag text="Villergo" variant="name" onSelect={() => {}} />\r
          <AspectTag text="Kaisabell" variant="name" onSelect={() => {}} />\r
          <AspectTag text="Haltiago" variant="name" onSelect={() => {}} />\r
        </div>\r
      </div>\r
    </div>
}`,...t.parameters?.docs?.source},description:{story:"All variants side-by-side for visual comparison",...t.parameters?.docs?.description}}};const j=["AktiivinenHarmi","ParannettuHarmi","Taito","OmaTaito","LukittuTaito","AnkkuriTaito","ValittavaAnkkuri","MuokattavaHarmi","MuokattavaParannettu","PoistettavaTaito","NimiEhdotus","ValittavaNimi","NimiEhdotusLista","HarmiLista","TaitoLista","KaikkiVariantit"];export{r as AktiivinenHarmi,c as AnkkuriTaito,u as HarmiLista,t as KaikkiVariantit,o as LukittuTaito,l as MuokattavaHarmi,p as MuokattavaParannettu,v as NimiEhdotus,g as NimiEhdotusLista,i as OmaTaito,n as ParannettuHarmi,d as PoistettavaTaito,s as Taito,h as TaitoLista,m as ValittavaAnkkuri,x as ValittavaNimi,j as __namedExportsOrder,S as default};
