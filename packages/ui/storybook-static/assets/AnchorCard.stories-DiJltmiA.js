import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as P,r as E}from"./iframe-BIqWFfWk.js";import{g as x}from"./anchors-DD4dYha8.js";import{B as W}from"./Badge-Bxem0tgE.js";import{B as z}from"./Button-BtuI7zOG.js";import{I as F}from"./Icon-Cor-yAyC.js";import{u as L}from"./ObscuredWrapper-DA4NzhZJ.js";import{u as D}from"./Theme-dzNtKhPL.js";import{c as j,o as v}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";const f=P.forwardRef(({className:b,anchor:a,selected:k=!1,onSelect:h,selectLabel:A="Valitse ankkuri",compact:I=!1,actions:C,theme:M,obscured:V,...T},O)=>{const _=D(),B=M??_,R=L(),r=!!(V||R);return e.jsxs("div",{ref:O,"data-theme":B,"aria-hidden":r?"true":void 0,className:j("font-sans rounded-md border transition-all duration-200","bg-[var(--theme-surface)]",k?"border-[var(--theme-primary)] shadow-[0_0_16px_color-mix(in_srgb,var(--theme-primary)_35%,transparent)] ring-1 ring-[var(--theme-primary)]":"border-[var(--theme-border-medium)] shadow-sm hover:border-[var(--theme-primary)]/60 hover:shadow-[0_0_12px_color-mix(in_srgb,var(--theme-primary)_20%,transparent)]",r&&"obscured-wrapper select-none pointer-events-none",b),...T,children:[e.jsxs("div",{className:"flex items-center justify-between gap-4 p-4 border-b border-[var(--theme-border-soft)]",children:[e.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[e.jsx("span",{className:j("inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0",k?"bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)]":"bg-[var(--theme-primary)]/15 text-[var(--theme-primary)]"),children:e.jsx(F,{name:"anchor",size:16})}),e.jsx("div",{className:"min-w-0",children:e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("h3",{className:"font-heading text-base tablet:text-lg font-bold tracking-wide uppercase text-[var(--theme-text)] truncate",children:r?v(a.name):a.name}),e.jsx(W,{variant:"outline",children:"Ankkuri"})]})})]}),e.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[C,h&&e.jsx(z,{variant:k?"solid":"outline",size:"sm",disabled:r,onClick:q=>{q.stopPropagation(),h()},children:k?"Valittu":A})]})]}),e.jsxs("div",{className:"p-4 space-y-4",children:[!I&&a.description&&e.jsx("p",{className:"text-sm text-text-muted leading-relaxed italic border-l-2 border-[var(--theme-border-medium)] pl-3",children:r?v(a.description):a.description}),e.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-4 pt-1",children:[e.jsxs("div",{className:j("rounded-md p-3.5 space-y-1.5 transition-colors border","bg-[var(--theme-primary)]/8 border-[var(--theme-border-soft)] border-l-[3px] border-l-[var(--theme-primary)]"),children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[var(--theme-primary)]"}),e.jsx("span",{className:"font-heading text-xs font-bold uppercase tracking-wider text-[var(--theme-primary)]",children:r?v(a.polarityA.title):a.polarityA.title})]}),e.jsx("p",{className:"text-sm text-[var(--theme-text)] leading-snug",children:r?v(a.polarityA.description):a.polarityA.description})]}),e.jsxs("div",{className:j("rounded-md p-3.5 space-y-1.5 transition-colors border","bg-[var(--theme-secondary)]/8 border-[var(--theme-border-soft)] border-l-[3px] border-l-[var(--theme-secondary)]"),children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[var(--theme-secondary)]"}),e.jsx("span",{className:"font-heading text-xs font-bold uppercase tracking-wider text-[var(--theme-secondary)]",children:r?v(a.polarityB.title):a.polarityB.title})]}),e.jsx("p",{className:"text-sm text-[var(--theme-text)] leading-snug",children:r?v(a.polarityB.description):a.polarityB.description})]})]})]})]})});f.displayName="AnchorCard";f.__docgenInfo={description:`Organism representing a player-specific Anchor skill with dual operational polarities.
Features side-by-side (rinnakkain) presentation of its two opposing operational polarities.
Supports obscured mode for unrevealed or hidden content.

@summary Anchor card display with side-by-side dual polarities`,methods:[],displayName:"AnchorCard",props:{anchor:{required:!0,tsType:{name:"AnchorCardData"},description:"The anchor card data containing name, polarities, and description"},selected:{required:!1,tsType:{name:"boolean"},description:"Whether this card is currently selected",defaultValue:{value:"false",computed:!1}},onSelect:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Callback fired when the card or select button is clicked"},selectLabel:{required:!1,tsType:{name:"string"},description:'Custom selection button label (defaults to "Valitse ankkuri")',defaultValue:{value:'"Valitse ankkuri"',computed:!1}},compact:{required:!1,tsType:{name:"boolean"},description:"Whether to render a compact inline view",defaultValue:{value:"false",computed:!1}},actions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Additional action elements rendered in the card header/footer"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Theme context override"},obscured:{required:!1,tsType:{name:"boolean"},description:"When true, blurs and disables the card with an obscured visual effect"}}};const te={title:"Suunnittelujarjestelma/Pelimekaniikka/AnchorCard",component:f,tags:["autodocs"],parameters:{layout:"padded"}},y={id:"kuilu",name:"Kuilu",internalRef:"Atu 0: The Fool",arcana:"major",description:"Painoton huimaus ja äänetön keveys. Tyhjyys lakkaa olemasta pudotus silloin, kun jalat unohtavat kiinteän aineen.",polarityA:{title:"Syöksy",description:"Putoaminen ilman pohjaa."},polarityB:{title:"Pysähdys",description:"Liikkumattomuus romahduksen keskellä."}},g=x("kuilu")??y,K=x("kipina")??y,N=x("sopu")??y,S=x("kipu")??y,w=x("malmi")??y,H=x("seppa")??y,t={name:"Kuilu",args:{anchor:g}},s={name:"Valittu ankkuri",args:{anchor:g,selected:!0}},n={name:"Sauvat: Kipinä",args:{anchor:K}},o={name:"Maljat: Sopu",args:{anchor:N}},i={name:"Miekat: Kipu",args:{anchor:S}},c={name:"Kiekot: Malmi",args:{anchor:w}},d={name:"Kiekot: Seppä (Kuningas)",args:{anchor:H}},m={name:"Inverted-teemassa",args:{anchor:g,theme:"inverted",selected:!0},render:b=>e.jsx("div",{"data-theme":"inverted",className:"p-6 rounded-md bg-[var(--theme-bg)] text-[var(--theme-text)] max-w-2xl",children:e.jsx(f,{...b})})},l={name:"Kompakti tila",args:{anchor:S,compact:!0}},p={name:"Interaktiivinen valinta",args:{anchor:g},render:()=>{const[b,a]=E.useState("kuilu"),k=[g,K,N,S,w];return e.jsxs("div",{className:"space-y-4 max-w-2xl",children:[e.jsx("p",{className:"text-sm text-text-muted",children:"Klikkaa ankkuria valitaksesi sen:"}),e.jsx("div",{className:"space-y-3",children:k.map(h=>e.jsx(f,{anchor:h,selected:b===h.id,onSelect:()=>a(h.id)},h.id))})]})}},u={name:"Obscured (sumennettu)",args:{anchor:g,obscured:!0}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Oletus = () => <AnchorCard anchor={kuilu} />;
`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Valittu = () => <AnchorCard anchor={kuilu} selected />;
`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const SauvatKipina = () => <AnchorCard anchor={kipina} />;
`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const MaljatSopu = () => <AnchorCard anchor={sopu} />;
`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const MiekatKipu = () => <AnchorCard anchor={kipu} />;
`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const KiekotMalmi = () => <AnchorCard anchor={malmi} />;
`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const KiekotSeppa = () => <AnchorCard anchor={seppa} />;
`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const InvertedTeema = () => (
  <div
    data-theme="inverted"
    className="p-6 rounded-md bg-[var(--theme-bg)] text-[var(--theme-text)] max-w-2xl"
  >
    <AnchorCard anchor={kuilu} theme="inverted" selected />
  </div>
);
`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const Kompakti = () => <AnchorCard anchor={kipu} compact />;
`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const ValittavaVuorovaikutus = () => {
  const [selectedId, setSelectedId] = useState<string | null>("kuilu");
  const options = [kuilu, kipina, sopu, kipu, malmi];

  return (
    <div className="space-y-4 max-w-2xl">
      <p className="text-sm text-text-muted">
        Klikkaa ankkuria valitaksesi sen:
      </p>
      <div className="space-y-3">
        {options.map((anchor) => (
          <AnchorCard
            key={anchor.id}
            anchor={anchor}
            selected={selectedId === anchor.id}
            onSelect={() => setSelectedId(anchor.id)}
          />
        ))}
      </div>
    </div>
  );
};
`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const Obscured = () => <AnchorCard anchor={kuilu} obscured />;
`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Kuilu",
  args: {
    anchor: kuilu
  }
}`,...t.parameters?.docs?.source},description:{story:"Oletusankkuri: Kuilu",...t.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Valittu ankkuri",
  args: {
    anchor: kuilu,
    selected: true
  }
}`,...s.parameters?.docs?.source},description:{story:"Valittu tila korostusreunuksella",...s.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Sauvat: Kipinä",
  args: {
    anchor: kipina
  }
}`,...n.parameters?.docs?.source},description:{story:"Sauvat: Kipinä (Tuli / Kineettisyys)",...n.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Maljat: Sopu",
  args: {
    anchor: sopu
  }
}`,...o.parameters?.docs?.source},description:{story:"Maljat: Sopu (Vesi / Intuitio)",...o.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Miekat: Kipu",
  args: {
    anchor: kipu
  }
}`,...i.parameters?.docs?.source},description:{story:"Miekat: Kipu (Ilma / Konflikti)",...i.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Kiekot: Malmi",
  args: {
    anchor: malmi
  }
}`,...c.parameters?.docs?.source},description:{story:"Kiekot: Malmi (Maa / Materia)",...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Kiekot: Seppä (Kuningas)",
  args: {
    anchor: seppa
  }
}`,...d.parameters?.docs?.source},description:{story:"Kiekot: Seppä (Hovikortti)",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Inverted-teemassa",
  args: {
    anchor: kuilu,
    theme: "inverted",
    selected: true
  },
  render: args => <div data-theme="inverted" className="p-6 rounded-md bg-[var(--theme-bg)] text-[var(--theme-text)] max-w-2xl">\r
      <AnchorCard {...args} />\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:"Inverted-teema (hahmolomakkeen ja -generaattorin tumma tausta)",...m.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Kompakti tila",
  args: {
    anchor: kipu,
    compact: true
  }
}`,...l.parameters?.docs?.source},description:{story:"Kompakti esitystapa ilman taustatarinaa",...l.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Interaktiivinen valinta",
  args: {
    anchor: kuilu
  },
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>("kuilu");
    const options = [kuilu, kipina, sopu, kipu, malmi];
    return <div className="space-y-4 max-w-2xl">\r
        <p className="text-sm text-text-muted">Klikkaa ankkuria valitaksesi sen:</p>\r
        <div className="space-y-3">\r
          {options.map(anchor => <AnchorCard key={anchor.id} anchor={anchor} selected={selectedId === anchor.id} onSelect={() => setSelectedId(anchor.id)} />)}\r
        </div>\r
      </div>;
  }
}`,...p.parameters?.docs?.source},description:{story:"Interaktiivinen valintaryhmä todellisilla ankkureilla",...p.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Obscured (sumennettu)",
  args: {
    anchor: kuilu,
    obscured: true
  }
}`,...u.parameters?.docs?.source},description:{story:"Obscured-tila (sisältö sumennettu ja lukittu ennen paljastusta)",...u.parameters?.docs?.description}}};const se=["Oletus","Valittu","SauvatKipina","MaljatSopu","MiekatKipu","KiekotMalmi","KiekotSeppa","InvertedTeema","Kompakti","ValittavaVuorovaikutus","Obscured"];export{m as InvertedTeema,c as KiekotMalmi,d as KiekotSeppa,l as Kompakti,o as MaljatSopu,i as MiekatKipu,u as Obscured,t as Oletus,n as SauvatKipina,p as ValittavaVuorovaikutus,s as Valittu,se as __namedExportsOrder,te as default};
