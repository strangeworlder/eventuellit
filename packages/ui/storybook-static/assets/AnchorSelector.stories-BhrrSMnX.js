import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as G,r as h}from"./iframe-BIqWFfWk.js";import{d as R,g as f,A as U}from"./anchors-DD4dYha8.js";import{B as w}from"./Badge-Bxem0tgE.js";import{B as b}from"./Button-BtuI7zOG.js";import{I as y}from"./Icon-Cor-yAyC.js";import{N as S}from"./NoticePanel-pTk_eaTU.js";import{u as F}from"./ObscuredWrapper-DA4NzhZJ.js";import{u as J,T as E}from"./Theme-dzNtKhPL.js";import{o as s,c as q}from"./utils-Cybe0lA3.js";import{C as Q,a as X,b as Y,c as Z}from"./Card-BI01hpMb.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Heading-Blr4uC14.js";import"./useSurfaceSpotlight-D8XSmKC-.js";function $(r){const n=r.length;return n<=10?1:n<=20?2:3}const i=G.forwardRef(({className:r,selectedAnchorId:n=null,onSelectAnchor:v,claimedAnchorIds:k=[],lockedAnchorId:g=null,options:C,onReroll:N,allowReroll:H=!0,title:A,description:I,theme:D,obscured:z,showNotice:B=!0,...O},P)=>{const T=J(),j=D??(T!=="base"?T:"inverted"),_=F(),a=!!(z||_),[M,L]=h.useState(()=>C??R(5,k)),K=C??M,W=h.useCallback(()=>{if(a)return;const l=R(5,k);L(l),N&&N(l)},[k,N,a]),t=h.useMemo(()=>g?f(g):n?f(n):null,[g,n]);return g?e.jsx(E.Provider,{value:j,children:e.jsxs("div",{ref:P,"data-theme":j,"aria-hidden":a?"true":void 0,className:q("space-y-4 font-sans text-[var(--theme-text)]",a&&"obscured-wrapper select-none pointer-events-none",r),...O,children:[B&&e.jsx(S,{variant:"info",title:"Pelaajakohtainen ankkuri",children:e.jsxs("p",{className:"text-sm text-text-muted leading-relaxed",children:["Pelaajakohtainen ankkurisi on lukittu käyttäjätiliisi ja se periytyy automaattisesti"," ",e.jsx("strong",{className:"text-[var(--theme-text)]",children:"kaikille hahmoillesi"}),"."]})}),t?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs(b,{size:"sm",variant:"solid",disabled:!0,className:"text-left justify-start",children:[e.jsx(y,{name:"anchor",size:14,className:"shrink-0"}),e.jsx("span",{children:a?s(t.name):t.name})]}),e.jsx(w,{variant:"solid",children:"Lukittu ankkuri"})]}),e.jsxs("div",{className:"rounded-sm border border-[var(--theme-border-medium)] bg-[var(--theme-surface-tint)] p-4 space-y-3",children:[t.description&&e.jsx("p",{className:"text-sm text-text-muted leading-relaxed italic border-l-2 border-[var(--theme-border-medium)] pl-3",children:a?s(t.description):t.description}),e.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"rounded-sm border border-[var(--theme-border-soft)] bg-[var(--theme-bg)] p-3.5 space-y-1.5 border-l-[3px] border-l-[var(--theme-secondary)]",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[var(--theme-secondary)]"}),e.jsx("span",{className:"text-2xs font-mono uppercase tracking-wider text-[var(--theme-secondary)] font-semibold",children:"Polariteetti A"})]}),e.jsx("h5",{className:"font-heading text-sm font-bold uppercase tracking-wide text-[var(--theme-text)]",children:a?s(t.polarityA.title):t.polarityA.title}),e.jsx("p",{className:"text-xs text-text-muted leading-relaxed",children:a?s(t.polarityA.description):t.polarityA.description})]}),e.jsxs("div",{className:"rounded-sm border border-[var(--theme-border-soft)] bg-[var(--theme-bg)] p-3.5 space-y-1.5 border-l-[3px] border-l-[var(--theme-accent)]",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]"}),e.jsx("span",{className:"text-2xs font-mono uppercase tracking-wider text-[var(--theme-accent)] font-semibold",children:"Polariteetti B"})]}),e.jsx("h5",{className:"font-heading text-sm font-bold uppercase tracking-wide text-[var(--theme-text)]",children:a?s(t.polarityB.title):t.polarityB.title}),e.jsx("p",{className:"text-xs text-text-muted leading-relaxed",children:a?s(t.polarityB.description):t.polarityB.description})]})]})]})]}):e.jsxs("p",{className:"text-sm text-text-muted",children:["Ankkuria ei löytynyt tunnuksella (",g,")."]})]})}):e.jsx(E.Provider,{value:j,children:e.jsxs("div",{ref:P,"data-theme":j,"aria-hidden":a?"true":void 0,className:q("space-y-4 font-sans text-[var(--theme-text)]",a&&"obscured-wrapper select-none pointer-events-none",r),...O,children:[(A||I)&&e.jsxs("div",{className:"space-y-1 border-b border-[var(--theme-border-soft)] pb-2",children:[A&&e.jsx("h3",{className:"font-heading text-base font-bold text-[var(--theme-text)] uppercase tracking-wide",children:A}),I&&e.jsx("p",{className:"text-xs text-text-muted",children:I})]}),K.length===0?e.jsx(S,{variant:"info",title:"Ei vapaita ankkureita",children:e.jsx("p",{className:"text-sm text-text-muted",children:"Kaikki ankkurit ovat varattuja."})}):e.jsxs("div",{className:"space-y-4",children:[B&&e.jsx(S,{variant:"info",title:"Pysyvä pelaajakohtainen valinta",children:e.jsxs("p",{className:"text-sm text-text-muted leading-relaxed",children:["Ankkuri sidotaan käyttäjätiliisi ja se tulee voimaan"," ",e.jsx("strong",{className:"text-[var(--theme-text)]",children:"kaikille hahmoillesi"})," (sekä nykyisille että tuleville). Valintaa ei voi muuttaa myöhemmin, ja valitsemasi ankkuri on uniikki – se varataan vain sinulle."]})}),e.jsxs("div",{className:"flex flex-wrap gap-2.5",children:[K.map(l=>{const V=n===l.id;return e.jsxs(b,{size:"sm",variant:V?"solid":"outline",disabled:a,className:"text-left justify-start",style:{flexGrow:$(l.name),flexBasis:0,minWidth:"fit-content"},onClick:()=>{a||v?.(V?null:l.id)},children:[e.jsx(y,{name:"anchor",size:14,className:"shrink-0"}),e.jsx("span",{children:a?s(l.name):l.name})]},l.id)}),H&&e.jsxs(b,{size:"sm",variant:"outline",disabled:a,className:"border-dashed text-text-muted hover:text-[var(--theme-text)] shrink-0",onClick:W,title:"Arvo 5 uutta vaihtoehtoa vapaista ankkureista",children:[e.jsx(y,{name:"dice5",size:14,className:"shrink-0"}),e.jsx("span",{children:"Arvo uudet 5"})]})]}),t&&e.jsxs("div",{className:"rounded-sm border border-[var(--theme-border-medium)] bg-[var(--theme-surface-tint)] p-4 space-y-3 animate-in fade-in duration-200",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-[var(--theme-border-soft)] pb-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[e.jsx("span",{className:"w-6 h-6 rounded flex items-center justify-center shrink-0 bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)]",children:e.jsx(y,{name:"anchor",size:13})}),e.jsx("h4",{className:"font-heading text-sm font-bold uppercase tracking-wide text-[var(--theme-text)] truncate",children:a?s(t.name):t.name}),e.jsx("span",{className:"text-2xs font-mono uppercase tracking-wider text-text-muted hidden phone:inline",children:"(Ankkuritaito)"})]}),e.jsxs(b,{variant:"ghost",size:"compact",disabled:a,className:"text-xs text-text-muted hover:text-[var(--theme-primary)]",onClick:()=>{a||v?.(null)},children:[e.jsx(y,{name:"x",size:13}),"Poista valinta"]})]}),t.description&&e.jsx("p",{className:"text-sm text-text-muted leading-relaxed italic border-l-2 border-[var(--theme-border-medium)] pl-3",children:a?s(t.description):t.description}),e.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-3 pt-1",children:[e.jsxs("div",{className:"rounded-sm border border-[var(--theme-border-soft)] bg-[var(--theme-bg)] p-3.5 space-y-1.5 border-l-[3px] border-l-[var(--theme-secondary)]",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[var(--theme-secondary)]"}),e.jsx("span",{className:"text-2xs font-mono uppercase tracking-wider text-[var(--theme-secondary)] font-semibold",children:"Polariteetti A"})]}),e.jsx("h5",{className:"font-heading text-sm font-bold uppercase tracking-wide text-[var(--theme-text)]",children:a?s(t.polarityA.title):t.polarityA.title}),e.jsx("p",{className:"text-xs text-text-muted leading-relaxed",children:a?s(t.polarityA.description):t.polarityA.description})]}),e.jsxs("div",{className:"rounded-sm border border-[var(--theme-border-soft)] bg-[var(--theme-bg)] p-3.5 space-y-1.5 border-l-[3px] border-l-[var(--theme-accent)]",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]"}),e.jsx("span",{className:"text-2xs font-mono uppercase tracking-wider text-[var(--theme-accent)] font-semibold",children:"Polariteetti B"})]}),e.jsx("h5",{className:"font-heading text-sm font-bold uppercase tracking-wide text-[var(--theme-text)]",children:a?s(t.polarityB.title):t.polarityB.title}),e.jsx("p",{className:"text-xs text-text-muted leading-relaxed",children:a?s(t.polarityB.description):t.polarityB.description})]})]})]})]})]})})});i.displayName="AnchorSelector";i.__docgenInfo={description:`Organism for drawing and selecting a player-specific Anchor skill.
Sister component to skill selection (SkillMasonry): presents options as compact,
responsive skill buttons. When an anchor is selected, its hauntological flavor text
and dual operational polarities unfold side-by-side (rinnakkain).

Uses the inverted theme by default to signal its hauntological, out-of-time origin.
Supports obscured mode for unrevealed or hidden content.

@summary Skill-like selector for anchor skills with progressive disclosure of dual polarities`,methods:[],displayName:"AnchorSelector",props:{selectedAnchorId:{required:!1,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:"Currently selected anchor ID (null if none selected)",defaultValue:{value:"null",computed:!1}},onSelectAnchor:{required:!1,tsType:{name:"signature",type:"function",raw:"(anchorId: string | null) => void",signature:{arguments:[{type:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},name:"anchorId"}],return:{name:"void"}}},description:"Callback fired when an anchor is selected or deselected"},claimedAnchorIds:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"List of already claimed anchor IDs excluded from draws",defaultValue:{value:"[]",computed:!1}},lockedAnchorId:{required:!1,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:"If the player already has a locked anchor, pass its ID to display locked state",defaultValue:{value:"null",computed:!1}},options:{required:!1,tsType:{name:"Array",elements:[{name:"AnchorCard"}],raw:"AnchorCardData[]"},description:"Explicit list of 5 options to display (if omitted, drawn automatically)"},onReroll:{required:!1,tsType:{name:"signature",type:"function",raw:"(newOptions: AnchorCardData[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"AnchorCard"}],raw:"AnchorCardData[]"},name:"newOptions"}],return:{name:"void"}}},description:"Callback fired when a new 5-card batch is rerolled"},allowReroll:{required:!1,tsType:{name:"boolean"},description:"Whether the reroll button is allowed (defaults to true)",defaultValue:{value:"true",computed:!1}},title:{required:!1,tsType:{name:"string"},description:"Optional custom heading title"},description:{required:!1,tsType:{name:"string"},description:"Optional custom helper description"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:'Theme context override (defaults to "inverted")'},obscured:{required:!1,tsType:{name:"boolean"},description:"When true, blurs and disables the selector with an obscured visual effect"},showNotice:{required:!1,tsType:{name:"boolean"},description:"Whether to show the explanatory notice panel about permanence and player scope (defaults to true)",defaultValue:{value:"true",computed:!1}}},composes:["Omit"]};const he={title:"Suunnittelujarjestelma/Pelimekaniikka/AnchorSelector",component:i,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`\`AnchorSelector\` on interaktiivinen pelimekaniikkaorganismi pelaajakohtaisen\r
Tarot-ankkurin arpomiseen, tarkasteluun ja valintaan.\r

Ominaisuudet:\r
- 5 satunnaista vapaana olevaa vaihtoehtoa 78 kortin Thoth Tarot -pakasta.\r
- "Arvo uudet 5" -painike uusien korttien arpomiseen vapaasta pakasta.\r
- Muiden pelaajien varaamien korttien ehdoton poissulku.\r
- Rinnakkaiset polariteetit (Koan ja Anti-koan) aukeavat heti kortin valinnan yhteydessä.\r
- Pysyvä lukittu tila palaaville pelaajille, joiden tilille ankkuri on jo sidottu.\r
- Oletuksena \`inverted\`-teema hauntologisen taustan merkiksi.`}}}},o={name:"Oletusvalitsin (5 vapaata)",render:()=>{const[r,n]=h.useState(null);return e.jsxs("div",{className:"max-w-3xl mx-auto space-y-4",children:[e.jsx(i,{selectedAnchorId:r,onSelectAnchor:n}),r&&e.jsxs("div",{className:"p-3 border border-[var(--theme-border-medium)] rounded bg-[var(--theme-surface-tint)] text-xs font-mono text-text-muted",children:["Valittu ankkuri-tunnus:"," ",e.jsx("span",{className:"text-[var(--theme-primary)] font-bold",children:r})]})]})}},d={name:"Hahmogeneraattorin sisällä (Inverted Card)",render:()=>{const[r,n]=h.useState("kuilu");return e.jsx("div",{className:"max-w-3xl mx-auto p-4 bg-[var(--theme-bg)]",children:e.jsxs(Q,{variant:"outline",theme:"inverted",children:[e.jsx(X,{children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx(Y,{children:"Pelaajan Ankkuri"}),e.jsx("p",{className:"text-xs text-text-muted mt-0.5",children:"Pysyvä pelaajakohtainen valinta – sitoutuu tiliisi ja vaikuttaa kaikkiin hahmoihisi"})]}),r?e.jsx(w,{variant:"solid",className:"text-2xs py-0 px-2",children:"Valittu"}):e.jsx(w,{variant:"outline",className:"text-2xs py-0 px-2",children:"Valitse 1"})]})}),e.jsx(Z,{children:e.jsx(i,{theme:"inverted",selectedAnchorId:r,onSelectAnchor:n})})]})})}},c={name:"Esivalittu: Kuilu",render:()=>{const[r,n]=h.useState("kuilu");return e.jsx("div",{className:"max-w-3xl mx-auto",children:e.jsx(i,{selectedAnchorId:r,onSelectAnchor:n})})}},m={name:"Pelaajalle lukittu: Kipu",args:{lockedAnchorId:"kipu"},render:r=>e.jsx("div",{className:"max-w-3xl mx-auto",children:e.jsx(i,{...r})})},u={name:"Varatut ankkurit suodatettu (15 kpl)",render:()=>{const[r,n]=h.useState(null),v=U.slice(0,15).map(k=>k.id);return e.jsxs("div",{className:"max-w-3xl mx-auto space-y-4",children:[e.jsxs("div",{className:"text-xs text-text-muted font-mono bg-[var(--theme-surface-tint)] p-2 rounded border border-[var(--theme-border-soft)]",children:["Pöydässä varatut ankkurit (eivät voi tulla arvontaan): ",v.join(", ")]}),e.jsx(i,{selectedAnchorId:r,onSelectAnchor:n,claimedAnchorIds:v})]})}},p={name:"Esimerkkivalikoima (Kuilu, Kipinä, Sopu, Kipu, Malmi)",render:()=>{const[r,n]=h.useState("kipu"),v=[f("kuilu"),f("kipina"),f("sopu"),f("kipu"),f("malmi")].filter(k=>!!k);return e.jsx("div",{className:"max-w-3xl mx-auto",children:e.jsx(i,{options:v,selectedAnchorId:r,onSelectAnchor:n,allowReroll:!1,description:"Esimerkki kiinteästä viiden ankkurin valikoimasta."})})}},x={name:"Obscured (sumennettu)",args:{obscured:!0},render:r=>e.jsx("div",{className:"max-w-3xl mx-auto",children:e.jsx(i,{...r})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Oletus = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <AnchorSelector
        selectedAnchorId={selectedId}
        onSelectAnchor={setSelectedId}
      />
      {selectedId && (
        <div className="p-3 border border-[var(--theme-border-medium)] rounded bg-[var(--theme-surface-tint)] text-xs font-mono text-text-muted">
          Valittu ankkuri-tunnus:{" "}
          <span className="text-[var(--theme-primary)] font-bold">
            {selectedId}
          </span>
        </div>
      )}
    </div>
  );
};
`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const GeneraattorinKonteksti = () => {
  const [selectedId, setSelectedId] = useState<string | null>("kuilu");

  return (
    <div className="max-w-3xl mx-auto p-4 bg-[var(--theme-bg)]">
      <Card variant="outline" theme="inverted">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Pelaajan Ankkuri</CardTitle>
              <p className="text-xs text-text-muted mt-0.5">
                Pysyvä pelaajakohtainen valinta – sitoutuu tiliisi ja vaikuttaa
                kaikkiin hahmoihisi
              </p>
            </div>
            {selectedId ? (
              <Badge variant="solid" className="text-2xs py-0 px-2">
                Valittu
              </Badge>
            ) : (
              <Badge variant="outline" className="text-2xs py-0 px-2">
                Valitse 1
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <AnchorSelector
            theme="inverted"
            selectedAnchorId={selectedId}
            onSelectAnchor={setSelectedId}
          />
        </CardContent>
      </Card>
    </div>
  );
};
`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const EsivalittuKuilu = () => {
  const [selectedId, setSelectedId] = useState<string | null>("kuilu");

  return (
    <div className="max-w-3xl mx-auto">
      <AnchorSelector
        selectedAnchorId={selectedId}
        onSelectAnchor={setSelectedId}
      />
    </div>
  );
};
`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const PelaajalleLukittu = () => (
  <div className="max-w-3xl mx-auto">
    <AnchorSelector lockedAnchorId="kipu" />
  </div>
);
`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const VaratutAnkkuritSuodatettu = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const claimedIds = ANCHOR_CARDS.slice(0, 15).map((c) => c.id);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="text-xs text-text-muted font-mono bg-[var(--theme-surface-tint)] p-2 rounded border border-[var(--theme-border-soft)]">
        Pöydässä varatut ankkurit (eivät voi tulla arvontaan):{" "}
        {claimedIds.join(", ")}
      </div>
      <AnchorSelector
        selectedAnchorId={selectedId}
        onSelectAnchor={setSelectedId}
        claimedAnchorIds={claimedIds}
      />
    </div>
  );
};
`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const Esimerkkivalikoima = () => {
  const [selectedId, setSelectedId] = useState<string | null>("kipu");
  const sampleBatch = [
    getAnchorById("kuilu"),
    getAnchorById("kipina"),
    getAnchorById("sopu"),
    getAnchorById("kipu"),
    getAnchorById("malmi"),
  ].filter((c): c is (typeof ANCHOR_CARDS)[number] => Boolean(c));

  return (
    <div className="max-w-3xl mx-auto">
      <AnchorSelector
        options={sampleBatch}
        selectedAnchorId={selectedId}
        onSelectAnchor={setSelectedId}
        allowReroll={false}
        description="Esimerkki kiinteästä viiden ankkurin valikoimasta."
      />
    </div>
  );
};
`,...p.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{code:`const Obscured = () => (
  <div className="max-w-3xl mx-auto">
    <AnchorSelector obscured />
  </div>
);
`,...x.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Oletusvalitsin (5 vapaata)",
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    return <div className="max-w-3xl mx-auto space-y-4">\r
        <AnchorSelector selectedAnchorId={selectedId} onSelectAnchor={setSelectedId} />\r
        {selectedId && <div className="p-3 border border-[var(--theme-border-medium)] rounded bg-[var(--theme-surface-tint)] text-xs font-mono text-text-muted">\r
            Valittu ankkuri-tunnus:{" "}\r
            <span className="text-[var(--theme-primary)] font-bold">{selectedId}</span>\r
          </div>}\r
      </div>;
  }
}`,...o.parameters?.docs?.source},description:{story:`Oletusvalitsin:\r
Arpoo 5 vapaata korttia 78 kortin pakasta. Korttia klikkaamalla sen kuvaus ja\r
rinnakkaiset polariteetit (Koan ja Anti-koan) avautuvat heti näkyviin.`,...o.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Hahmogeneraattorin sisällä (Inverted Card)",
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>("kuilu");
    return <div className="max-w-3xl mx-auto p-4 bg-[var(--theme-bg)]">\r
        <Card variant="outline" theme="inverted">\r
          <CardHeader>\r
            <div className="flex items-center justify-between">\r
              <div>\r
                <CardTitle>Pelaajan Ankkuri</CardTitle>\r
                <p className="text-xs text-text-muted mt-0.5">\r
                  Pysyvä pelaajakohtainen valinta – sitoutuu tiliisi ja vaikuttaa kaikkiin\r
                  hahmoihisi\r
                </p>\r
              </div>\r
              {selectedId ? <Badge variant="solid" className="text-2xs py-0 px-2">\r
                  Valittu\r
                </Badge> : <Badge variant="outline" className="text-2xs py-0 px-2">\r
                  Valitse 1\r
                </Badge>}\r
            </div>\r
          </CardHeader>\r
          <CardContent>\r
            <AnchorSelector theme="inverted" selectedAnchorId={selectedId} onSelectAnchor={setSelectedId} />\r
          </CardContent>\r
        </Card>\r
      </div>;
  }
}`,...d.parameters?.docs?.source},description:{story:'Todellinen hahmogeneraattorin konteksti:\r\nRenderöityy `<Card variant="outline" theme="inverted">` -kortin sisällä vaiheessa 6 (Taidot),\r\ntäsmälleen kuten oikeassa hahmonluontisovelluksessa.',...d.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Esivalittu: Kuilu",
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>("kuilu");
    return <div className="max-w-3xl mx-auto">\r
        <AnchorSelector selectedAnchorId={selectedId} onSelectAnchor={setSelectedId} />\r
      </div>;
  }
}`,...c.parameters?.docs?.source},description:{story:`Esivalittu ankkuri:\r
Valitsin aukeaa tilassa, jossa ankkuri on jo valittu (esim. Kuilu).`,...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Pelaajalle lukittu: Kipu",
  args: {
    lockedAnchorId: "kipu"
  },
  render: args => <div className="max-w-3xl mx-auto">\r
      <AnchorSelector {...args} />\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:`Palaavalle pelaajalle lukittu ankkuri:\r
Kun pelaajalla on jo pelattuja pelejä ja vakiintunut ankkuri (esim. Kipu),\r
valitsin esittää suoraan pysyvän ankkurin ja sen polariteetit lukittuna.`,...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Varatut ankkurit suodatettu (15 kpl)",
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const claimedIds = ANCHOR_CARDS.slice(0, 15).map(c => c.id);
    return <div className="max-w-3xl mx-auto space-y-4">\r
        <div className="text-xs text-text-muted font-mono bg-[var(--theme-surface-tint)] p-2 rounded border border-[var(--theme-border-soft)]">\r
          Pöydässä varatut ankkurit (eivät voi tulla arvontaan): {claimedIds.join(", ")}\r
        </div>\r
        <AnchorSelector selectedAnchorId={selectedId} onSelectAnchor={setSelectedId} claimedAnchorIds={claimedIds} />\r
      </div>;
  }
}`,...u.parameters?.docs?.source},description:{story:`Pöydässä varatut ankkurit suodatettu:\r
Simuloi tilannetta, jossa 15 ankkuria on jo varattu muille pelaajille.\r
Nämä 15 ankkuria eivät voi koskaan tulla valikoimaan.`,...u.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Esimerkkivalikoima (Kuilu, Kipinä, Sopu, Kipu, Malmi)",
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>("kipu");
    const sampleBatch = [getAnchorById("kuilu"), getAnchorById("kipina"), getAnchorById("sopu"), getAnchorById("kipu"), getAnchorById("malmi")].filter((c): c is (typeof ANCHOR_CARDS)[number] => Boolean(c));
    return <div className="max-w-3xl mx-auto">\r
        <AnchorSelector options={sampleBatch} selectedAnchorId={selectedId} onSelectAnchor={setSelectedId} allowReroll={false} description="Esimerkki kiinteästä viiden ankkurin valikoimasta." />\r
      </div>;
  }
}`,...p.parameters?.docs?.source},description:{story:`Esimerkkivalikoima (kiinteä erä):\r
Kuilu, Kipinä, Sopu, Kipu ja Malmi.`,...p.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Obscured (sumennettu)",
  args: {
    obscured: true
  },
  render: args => <div className="max-w-3xl mx-auto">\r
      <AnchorSelector {...args} />\r
    </div>
}`,...x.parameters?.docs?.source},description:{story:`Obscured-tila:\r
Valitsin sumennettuna ja poiskytkettynä ennen kuin edeltävä luontivaihe on suoritettu.`,...x.parameters?.docs?.description}}};const ve=["Oletus","GeneraattorinKonteksti","EsivalittuKuilu","PelaajalleLukittu","VaratutAnkkuritSuodatettu","Esimerkkivalikoima","Obscured"];export{p as Esimerkkivalikoima,c as EsivalittuKuilu,d as GeneraattorinKonteksti,x as Obscured,o as Oletus,m as PelaajalleLukittu,u as VaratutAnkkuritSuodatettu,ve as __namedExportsOrder,he as default};
