import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as A,r as o}from"./iframe-BIqWFfWk.js";import{B as F}from"./Button-BtuI7zOG.js";import{F as _}from"./FieldLabel-Cxj0SzdE.js";import{I as X}from"./Input-ClRJmq83.js";import{u as Z}from"./ObscuredWrapper-DA4NzhZJ.js";import{S as ee}from"./Select-Dv1A8LZI.js";import{T as ae}from"./Text-DrkO5D3k.js";import{T as te}from"./TextArea-DC_6jyjf.js";import{u as ne}from"./useObscuredGlitch-CeMxNpW3.js";import{o as T,c as S}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./FieldError-BNdiUCXb.js";function ie(a,n){return n.find(t=>t.value===a)?.label??a}const r=A.forwardRef(function({className:n,label:t,value:s,placeholder:q,multiline:E=!1,readOnly:V=!1,onSave:w,theme:C,obscured:$,saveLabel:B="Tallenna",cancelLabel:K="Peruuta",options:O,selectPlaceholder:H,...Y},z){const J=Z(),i=!!($||J),{glitchStyle:G}=ne(i),[I,P]=A.useState(!1),[R,j]=A.useState(s),L=A.useRef(null);A.useEffect(()=>{I||j(s)},[s,I]);const Q=()=>{V||i||(j(s),P(!0))},W=()=>{w?.(R),P(!1),requestAnimationFrame(()=>L.current?.focus())},M=()=>{j(s),P(!1),requestAnimationFrame(()=>L.current?.focus())},f=O?ie(s,O):s,D=q;return V&&!s?null:V?e.jsxs("div",{ref:z,className:S("font-sans flex flex-col gap-1",n),"data-theme":C,...Y,children:[e.jsx(_,{obscured:i,children:t}),e.jsx(ae,{variant:"small",className:S(E&&"whitespace-pre-wrap",i&&"blur-[5.5px] obscured-glitch select-none"),"data-text":i?T(f):void 0,style:i?G:void 0,children:i?T(f):f})]}):I?e.jsxs("div",{ref:z,className:S("font-sans flex flex-col gap-1",n),"data-theme":C,...Y,children:[e.jsx(_,{obscured:i,children:t}),O?e.jsxs(e.Fragment,{children:[e.jsx(ee,{size:"compact",value:R,options:O,placeholder:H,onChange:l=>{const U=l.target.value;j(U),w?.(U),P(!1),requestAnimationFrame(()=>L.current?.focus())},autoFocus:!0}),e.jsx("div",{className:"flex items-center gap-3 mt-1",children:e.jsx(F,{size:"compact",variant:"ghost-subtle",onClick:M,children:K})})]}):E?e.jsxs(e.Fragment,{children:[e.jsx(te,{size:"compact",value:R,className:"h-20",onChange:l=>j(l.target.value),onKeyDown:l=>{l.key==="Escape"&&M()},autoFocus:!0}),e.jsxs("div",{className:"flex items-center gap-3 mt-1",children:[e.jsx(F,{size:"compact",onClick:W,children:B}),e.jsx(F,{size:"compact",variant:"ghost-subtle",onClick:M,children:K})]})]}):e.jsxs(e.Fragment,{children:[e.jsx(X,{size:"compact",value:R,onChange:l=>j(l.target.value),onKeyDown:l=>{l.key==="Enter"&&W(),l.key==="Escape"&&M()},autoFocus:!0}),e.jsxs("div",{className:"flex items-center gap-3 mt-1",children:[e.jsx(F,{size:"compact",onClick:W,children:B}),e.jsx(F,{size:"compact",variant:"ghost-subtle",onClick:M,children:K})]})]})]}):e.jsxs("div",{ref:z,className:S("font-sans flex flex-col gap-1",i&&"select-none pointer-events-none",n),"data-theme":C,...Y,children:[e.jsx(_,{obscured:i,children:t}),e.jsx("button",{ref:L,type:"button",disabled:i,"aria-label":`Muokkaa kenttää: ${t}`,onClick:Q,"data-text":i?T(f||D||""):void 0,style:i?G:void 0,className:S("text-left bg-transparent border-0 p-0 text-[length:var(--font-size-sm)] text-[var(--theme-text)] cursor-pointer",E&&"whitespace-pre-wrap","hover:text-[var(--theme-secondary)] transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-default)]","rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)]",i&&"obscured-glitch select-none"),children:f?i?e.jsx("span",{className:"blur-[5.5px]",children:T(f)}):f:e.jsx("span",{className:S("italic text-text-placeholder",i&&"blur-[5.5px]"),children:i?T(D??""):D})})]})});r.displayName="EditableField";r.__docgenInfo={description:"Inline editable text field with three states: read-only display, clickable trigger, and edit mode.\n\n- **Read-only + empty:** renders `null` — no DOM emitted.\n- **Read-only + value:** renders `FieldLabel` + static `Text`.\n- **Editable (view):** renders `FieldLabel` + clickable text trigger (or italic placeholder).\n- **Editable (edit):**\n  - Default: `FieldLabel` + `Input` (single-line) or `TextArea` (multiline) + Save/Cancel buttons.\n  - Select mode (`options` prop): `FieldLabel` + compact `Select` + Cancel button.\n    Choosing an option immediately saves and closes — no Save button needed.\n\nIntegrates with `ObscuredWrapper` context. Accepts a `theme` prop for scoped theme overrides.\nUse `multiline` for paragraph fields, `options` for enumerated selection, or omit both for single-line.\n\n@summary inline editable text field with read-only/view/edit states; supports single-line, multiline, and select mode",methods:[],displayName:"EditableField",props:{label:{required:!0,tsType:{name:"string"},description:"Label displayed above the value. Passed to `FieldLabel` — uppercase, tracked, secondary colour."},value:{required:!0,tsType:{name:"string"},description:"Current persisted string value."},placeholder:{required:!1,tsType:{name:"string"},description:"Shown as italic placeholder when `value` is empty and the field is editable."},multiline:{required:!1,tsType:{name:"boolean"},description:"When `true`, renders a `TextArea` (multi-line) in edit mode instead of a single-line `Input`.\nMutually exclusive with `options`.\n@default false",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"Prevents editing. When `true` the field renders static label + text.\nWhen `true` and `value` is empty, the component renders `null`.\n@default false",defaultValue:{value:"false",computed:!1}},onSave:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:`Called with the committed value when the user saves.
Omitting this prop does not break the component — it just prevents saves.`},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Scopes a `data-theme` attribute to the component root element for theme overrides."},obscured:{required:!1,tsType:{name:"boolean"},description:"When `true`, blurs and disables the field with the system glitch effect.\nAlso activated automatically when a parent `ObscuredWrapper` has `revealed={false}`."},saveLabel:{required:!1,tsType:{name:"string"},description:`Finnish label for the save action button.
@default "Tallenna"`,defaultValue:{value:'"Tallenna"',computed:!1}},cancelLabel:{required:!1,tsType:{name:"string"},description:`Finnish label for the cancel action button.
@default "Peruuta"`,defaultValue:{value:'"Peruuta"',computed:!1}},options:{required:!1,tsType:{name:"Array",elements:[{name:"SelectOption"}],raw:"SelectOption[]"},description:"When provided, the field switches to **select mode**: a compact `Select` is rendered in edit\nmode instead of an `Input`. Selecting an option auto-saves and exits edit mode — no explicit\nSave button is shown. Mutually exclusive with `multiline`.\n\nIn view / read-only mode, the selected option's **label** (resolved from this array) is shown\ninstead of the raw `value` string."},selectPlaceholder:{required:!1,tsType:{name:"string"},description:"Placeholder shown as the first disabled option inside the compact `Select` (select mode only)."}}};const ge={title:"Suunnittelujarjestelma/Molekyylit/EditableField",component:r,tags:["autodocs"],parameters:{layout:"padded"}},N=[{value:"male",label:"Mies"},{value:"female",label:"Nainen"},{value:"non-binary",label:"Ei-binäärinen"},{value:"none",label:"Ei määritelty"}],u={name:"Vain luku (arvo asetettu)",args:{label:"Arkkityyppi",value:"Varjo-agentti",readOnly:!0}},d={name:"Vain luku (tyhjä → näkymätön)",args:{label:"Motivaatio",value:""},render:a=>e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{className:"text-sm text-text-muted",children:"Vain luku -tilassa tyhjä kenttä ei renderöi mitään. Alla oleva kenttä on tyhjä:"}),e.jsx(r,{...a,readOnly:!0}),e.jsx("p",{className:"text-sm italic text-text-placeholder",children:"(ei renderöintiä — null)"})]})},c={name:"Muokattava — yksirivinen",args:{label:"Arkkityyppi",value:"Varjo-agentti",placeholder:"Ei arkkityyppiä."},render:a=>{const[n,t]=o.useState(a.value);return e.jsx(r,{...a,value:n,onSave:t})}},p={name:"Muokattava — monirivi",args:{label:"Motivaatio",value:"Löytää kadonneen sisarensa ennen kuin kaupunki suljetaan lopullisesti.",placeholder:"Ei motivaatiota kirjattu.",multiline:!0},render:a=>{const[n,t]=o.useState(a.value);return e.jsx(r,{...a,value:n,onSave:t})}},m={name:"Tyhjä kenttä (paikkamerkkiteksti)",args:{label:"Muistiinpanot",value:"",placeholder:"Ei muistiinpanoja. Klikkaa lisätäksesi.",multiline:!0},render:a=>{const[n,t]=o.useState(a.value);return e.jsx(r,{...a,value:n,onSave:t})}},v={name:"Valintamo — muokattava",args:{label:"Sukupuoli",value:"female",placeholder:"Ei valittu",options:N,selectPlaceholder:"Valitse sukupuoli..."},render:a=>{const[n,t]=o.useState(a.value);return e.jsx(r,{...a,value:n,onSave:t})}},k={name:"Valintamo — tyhjä arvo",args:{label:"Sukupuoli",value:"",placeholder:"Ei valittu",options:N,selectPlaceholder:"Valitse sukupuoli..."},render:a=>{const[n,t]=o.useState(a.value);return e.jsx(r,{...a,value:n,onSave:t})}},h={name:"Valintamo — vain luku",args:{label:"Sukupuoli",value:"non-binary",options:N,readOnly:!0}},x={name:"Valintamo — vain luku, tyhjä → null",args:{label:"Sukupuoli",value:"",options:N,readOnly:!0},render:a=>e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{className:"text-sm text-text-muted",children:"Tyhjä vain luku -kenttä ei renderöi mitään:"}),e.jsx(r,{...a}),e.jsx("p",{className:"text-sm italic text-text-placeholder",children:"(ei renderöintiä — null)"})]})},y={name:"Piilotettuna (obscured)",args:{label:"Salainen identiteetti",value:"Vera Mäkinen, entinen kyberturvallisuusasiantuntija",obscured:!0}},b={name:"Teemayliajo (primary-dark)",args:{label:"Arkkityyppi",value:"Varjo-agentti",placeholder:"Ei arkkityyppiä.",theme:"primary-dark"},render:a=>{const[n,t]=o.useState(a.value);return e.jsx(r,{...a,value:n,onSave:t})}},g={name:"Kaikki tilat",tags:["!manifest"],args:{label:"Kenttä",value:""},render:()=>{const[a,n]=o.useState("Varjo-agentti"),[t,s]=o.useState("Löytää kadonneen sisarensa ennen kuin kaupunki suljetaan lopullisesti."),[q,E]=o.useState(""),[V,w]=o.useState("female");return e.jsxs("div",{className:"flex flex-col gap-8 max-w-sm",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Vain luku (arvo)"}),e.jsx(r,{label:"Arkkityyppi",value:"Varjo-agentti",readOnly:!0})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Muokattava — yksirivinen"}),e.jsx(r,{label:"Arkkityyppi",value:a,placeholder:"Ei arkkityyppiä.",onSave:n})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Muokattava — monirivi"}),e.jsx(r,{label:"Motivaatio",value:t,placeholder:"Ei motivaatiota kirjattu.",onSave:s,multiline:!0})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Tyhjä (paikkamerkkiteksti)"}),e.jsx(r,{label:"Muistiinpanot",value:q,placeholder:"Ei muistiinpanoja.",onSave:E})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Valintamo (select mode)"}),e.jsx(r,{label:"Sukupuoli",value:V,placeholder:"Ei valittu",options:N,selectPlaceholder:"Valitse sukupuoli...",onSave:w})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Piilotettuna"}),e.jsx(r,{label:"Salainen identiteetti",value:"Vera Mäkinen, entinen kyberturvallisuusasiantuntija",obscured:!0})]})]})}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const VainLukuArvo = () => (
  <EditableField label="Arkkityyppi" value="Varjo-agentti" readOnly />
);
`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const VainLukuTyhja = () => (
  <div className="space-y-3">
    <p className="text-sm text-text-muted">
      Vain luku -tilassa tyhjä kenttä ei renderöi mitään. Alla oleva kenttä on
      tyhjä:
    </p>
    <EditableField label="Motivaatio" value="" readOnly />
    <p className="text-sm italic text-text-placeholder">
      (ei renderöintiä — null)
    </p>
  </div>
);
`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const MuokattavaYksirivi = () => {
  const [arvo, setArvo] = useState(args.value);

  return (
    <EditableField
      label="Arkkityyppi"
      placeholder="Ei arkkityyppiä."
      value={arvo}
      onSave={setArvo}
    />
  );
};
`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const MuokattavaMonirivi = () => {
  const [arvo, setArvo] = useState(args.value);

  return (
    <EditableField
      label="Motivaatio"
      placeholder="Ei motivaatiota kirjattu."
      multiline
      value={arvo}
      onSave={setArvo}
    />
  );
};
`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const TyhjaPaikkamerkkitekstilla = () => {
  const [arvo, setArvo] = useState(args.value);

  return (
    <EditableField
      label="Muistiinpanot"
      placeholder="Ei muistiinpanoja. Klikkaa lisätäksesi."
      multiline
      value={arvo}
      onSave={setArvo}
    />
  );
};
`,...m.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{code:`const ValintaModeMuokattava = () => {
  const [arvo, setArvo] = useState(args.value);

  return (
    <EditableField
      label="Sukupuoli"
      placeholder="Ei valittu"
      options={sukupuoliOptions}
      selectPlaceholder="Valitse sukupuoli..."
      value={arvo}
      onSave={setArvo}
    />
  );
};
`,...v.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{code:`const ValintaModetyhjä = () => {
  const [arvo, setArvo] = useState(args.value);

  return (
    <EditableField
      label="Sukupuoli"
      placeholder="Ei valittu"
      options={sukupuoliOptions}
      selectPlaceholder="Valitse sukupuoli..."
      value={arvo}
      onSave={setArvo}
    />
  );
};
`,...k.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{code:`const ValintaModeVainLuku = () => (
  <EditableField
    label="Sukupuoli"
    value="non-binary"
    options={sukupuoliOptions}
    readOnly
  />
);
`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{code:`const ValintaModeVainLukuTyhja = () => (
  <div className="space-y-3">
    <p className="text-sm text-text-muted">
      Tyhjä vain luku -kenttä ei renderöi mitään:
    </p>
    <EditableField
      label="Sukupuoli"
      value=""
      options={sukupuoliOptions}
      readOnly
    />
    <p className="text-sm italic text-text-placeholder">
      (ei renderöintiä — null)
    </p>
  </div>
);
`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{code:`const Piilotettuna = () => (
  <EditableField
    label="Salainen identiteetti"
    value="Vera Mäkinen, entinen kyberturvallisuusasiantuntija"
    obscured
  />
);
`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{code:`const TemaattinenenYliajos = () => {
  const [arvo, setArvo] = useState(args.value);

  return (
    <EditableField
      label="Arkkityyppi"
      placeholder="Ei arkkityyppiä."
      theme="primary-dark"
      value={arvo}
      onSave={setArvo}
    />
  );
};
`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{code:`const KaikkiTilat = () => {
  const [yksiRivi, setYksiRivi] = useState("Varjo-agentti");
  const [moniRivi, setMoniRivi] = useState(
    "Löytää kadonneen sisarensa ennen kuin kaupunki suljetaan lopullisesti.",
  );
  const [tyhja, setTyhja] = useState("");
  const [sukupuoli, setSukupuoli] = useState("female");

  return (
    <div className="flex flex-col gap-8 max-w-sm">
      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
          Vain luku (arvo)
        </p>
        <EditableField label="Arkkityyppi" value="Varjo-agentti" readOnly />
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
          Muokattava — yksirivinen
        </p>
        <EditableField
          label="Arkkityyppi"
          value={yksiRivi}
          placeholder="Ei arkkityyppiä."
          onSave={setYksiRivi}
        />
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
          Muokattava — monirivi
        </p>
        <EditableField
          label="Motivaatio"
          value={moniRivi}
          placeholder="Ei motivaatiota kirjattu."
          onSave={setMoniRivi}
          multiline
        />
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
          Tyhjä (paikkamerkkiteksti)
        </p>
        <EditableField
          label="Muistiinpanot"
          value={tyhja}
          placeholder="Ei muistiinpanoja."
          onSave={setTyhja}
        />
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
          Valintamo (select mode)
        </p>
        <EditableField
          label="Sukupuoli"
          value={sukupuoli}
          placeholder="Ei valittu"
          options={sukupuoliOptions}
          selectPlaceholder="Valitse sukupuoli..."
          onSave={setSukupuoli}
        />
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
          Piilotettuna
        </p>
        <EditableField
          label="Salainen identiteetti"
          value="Vera Mäkinen, entinen kyberturvallisuusasiantuntija"
          obscured
        />
      </div>
    </div>
  );
};
`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Vain luku (arvo asetettu)",
  args: {
    label: "Arkkityyppi",
    value: "Varjo-agentti",
    readOnly: true
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Vain luku (tyhjä → näkymätön)",
  args: {
    label: "Motivaatio",
    value: ""
  },
  render: args => <div className="space-y-3">\r
      <p className="text-sm text-text-muted">\r
        Vain luku -tilassa tyhjä kenttä ei renderöi mitään. Alla oleva kenttä on tyhjä:\r
      </p>\r
      <EditableField {...args} readOnly />\r
      <p className="text-sm italic text-text-placeholder">(ei renderöintiä — null)</p>\r
    </div>
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Muokattava — yksirivinen",
  args: {
    label: "Arkkityyppi",
    value: "Varjo-agentti",
    placeholder: "Ei arkkityyppiä."
  },
  render: args => {
    const [arvo, setArvo] = useState(args.value);
    return <EditableField {...args} value={arvo} onSave={setArvo} />;
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Muokattava — monirivi",
  args: {
    label: "Motivaatio",
    value: "Löytää kadonneen sisarensa ennen kuin kaupunki suljetaan lopullisesti.",
    placeholder: "Ei motivaatiota kirjattu.",
    multiline: true
  },
  render: args => {
    const [arvo, setArvo] = useState(args.value);
    return <EditableField {...args} value={arvo} onSave={setArvo} />;
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Tyhjä kenttä (paikkamerkkiteksti)",
  args: {
    label: "Muistiinpanot",
    value: "",
    placeholder: "Ei muistiinpanoja. Klikkaa lisätäksesi.",
    multiline: true
  },
  render: args => {
    const [arvo, setArvo] = useState(args.value);
    return <EditableField {...args} value={arvo} onSave={setArvo} />;
  }
}`,...m.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Valintamo — muokattava",
  args: {
    label: "Sukupuoli",
    value: "female",
    placeholder: "Ei valittu",
    options: sukupuoliOptions,
    selectPlaceholder: "Valitse sukupuoli..."
  },
  render: args => {
    const [arvo, setArvo] = useState(args.value);
    return <EditableField {...args} value={arvo} onSave={setArvo} />;
  }
}`,...v.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Valintamo — tyhjä arvo",
  args: {
    label: "Sukupuoli",
    value: "",
    placeholder: "Ei valittu",
    options: sukupuoliOptions,
    selectPlaceholder: "Valitse sukupuoli..."
  },
  render: args => {
    const [arvo, setArvo] = useState(args.value);
    return <EditableField {...args} value={arvo} onSave={setArvo} />;
  }
}`,...k.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Valintamo — vain luku",
  args: {
    label: "Sukupuoli",
    value: "non-binary",
    options: sukupuoliOptions,
    readOnly: true
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Valintamo — vain luku, tyhjä → null",
  args: {
    label: "Sukupuoli",
    value: "",
    options: sukupuoliOptions,
    readOnly: true
  },
  render: args => <div className="space-y-3">\r
      <p className="text-sm text-text-muted">Tyhjä vain luku -kenttä ei renderöi mitään:</p>\r
      <EditableField {...args} />\r
      <p className="text-sm italic text-text-placeholder">(ei renderöintiä — null)</p>\r
    </div>
}`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Piilotettuna (obscured)",
  args: {
    label: "Salainen identiteetti",
    value: "Vera Mäkinen, entinen kyberturvallisuusasiantuntija",
    obscured: true
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Teemayliajo (primary-dark)",
  args: {
    label: "Arkkityyppi",
    value: "Varjo-agentti",
    placeholder: "Ei arkkityyppiä.",
    theme: "primary-dark"
  },
  render: args => {
    const [arvo, setArvo] = useState(args.value);
    return <EditableField {...args} value={arvo} onSave={setArvo} />;
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Kaikki tilat",
  tags: ["!manifest"],
  args: {
    label: "Kenttä",
    value: ""
  },
  render: () => {
    const [yksiRivi, setYksiRivi] = useState("Varjo-agentti");
    const [moniRivi, setMoniRivi] = useState("Löytää kadonneen sisarensa ennen kuin kaupunki suljetaan lopullisesti.");
    const [tyhja, setTyhja] = useState("");
    const [sukupuoli, setSukupuoli] = useState("female");
    return <div className="flex flex-col gap-8 max-w-sm">\r
        <div>\r
          <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
            Vain luku (arvo)\r
          </p>\r
          <EditableField label="Arkkityyppi" value="Varjo-agentti" readOnly />\r
        </div>\r
\r
        <div>\r
          <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
            Muokattava — yksirivinen\r
          </p>\r
          <EditableField label="Arkkityyppi" value={yksiRivi} placeholder="Ei arkkityyppiä." onSave={setYksiRivi} />\r
        </div>\r
\r
        <div>\r
          <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
            Muokattava — monirivi\r
          </p>\r
          <EditableField label="Motivaatio" value={moniRivi} placeholder="Ei motivaatiota kirjattu." onSave={setMoniRivi} multiline />\r
        </div>\r
\r
        <div>\r
          <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
            Tyhjä (paikkamerkkiteksti)\r
          </p>\r
          <EditableField label="Muistiinpanot" value={tyhja} placeholder="Ei muistiinpanoja." onSave={setTyhja} />\r
        </div>\r
\r
        <div>\r
          <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
            Valintamo (select mode)\r
          </p>\r
          <EditableField label="Sukupuoli" value={sukupuoli} placeholder="Ei valittu" options={sukupuoliOptions} selectPlaceholder="Valitse sukupuoli..." onSave={setSukupuoli} />\r
        </div>\r
\r
        <div>\r
          <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
            Piilotettuna\r
          </p>\r
          <EditableField label="Salainen identiteetti" value="Vera Mäkinen, entinen kyberturvallisuusasiantuntija" obscured />\r
        </div>\r
      </div>;
  }
}`,...g.parameters?.docs?.source}}};const fe=["VainLukuArvo","VainLukuTyhja","MuokattavaYksirivi","MuokattavaMonirivi","TyhjaPaikkamerkkitekstilla","ValintaModeMuokattava","ValintaModetyhjä","ValintaModeVainLuku","ValintaModeVainLukuTyhja","Piilotettuna","TemaattinenenYliajos","KaikkiTilat"];export{g as KaikkiTilat,p as MuokattavaMonirivi,c as MuokattavaYksirivi,y as Piilotettuna,b as TemaattinenenYliajos,m as TyhjaPaikkamerkkitekstilla,u as VainLukuArvo,d as VainLukuTyhja,v as ValintaModeMuokattava,h as ValintaModeVainLuku,x as ValintaModeVainLukuTyhja,k as ValintaModetyhjä,fe as __namedExportsOrder,ge as default};
