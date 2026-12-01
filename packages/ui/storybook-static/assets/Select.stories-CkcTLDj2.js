import{j as i}from"./jsx-runtime-u17CrQMm.js";import{S as p}from"./Select-Dv1A8LZI.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldError-BNdiUCXb.js";import"./utils-Cybe0lA3.js";import"./FieldLabel-Cxj0SzdE.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./useObscuredGlitch-CeMxNpW3.js";const k={title:"Suunnittelujarjestelma/Molekyylit/Select",component:p,parameters:{layout:"centered"},tags:["autodocs"]},e=[{value:"active",label:"Aktiivinen"},{value:"completed",label:"Arkistoitu"},{value:"planned",label:"Tulossa"}],a={args:{options:e}},t={args:{label:"Tila",options:e}},s={args:{label:"Tila",placeholder:"Valitse tila...",options:e,defaultValue:""}},r={args:{label:"Tila",options:e,error:"Tila on pakollinen."}},o={name:"Piilotettu",args:{label:"Salainen valinta",options:e,obscured:!0}},n={name:"Kompakti",args:{label:"Tila",options:e,size:"compact"}},l={name:"Kompakti (paikkamerkkiteksti)",args:{label:"Tila",placeholder:"Valitse tila...",options:e,size:"compact",defaultValue:""}},c={name:"Kokovertailu (default vs compact)",tags:["!manifest"],args:{options:e},render:()=>i.jsxs("div",{className:"flex flex-col gap-6 w-56",children:[i.jsxs("div",{children:[i.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Default"}),i.jsx(p,{label:"Tila",options:e,defaultValue:"active"})]}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading",children:"Compact"}),i.jsx(p,{label:"Tila",options:e,size:"compact",defaultValue:"active"})]})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Default = () => <Select options={statusOptions} />;
`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const WithLabel = () => <Select label="Tila" options={statusOptions} />;
`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const WithPlaceholder = () => (
  <Select
    label="Tila"
    placeholder="Valitse tila..."
    options={statusOptions}
    defaultValue=""
  />
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const WithError = () => (
  <Select label="Tila" options={statusOptions} error="Tila on pakollinen." />
);
`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Obscured = () => (
  <Select label="Salainen valinta" options={statusOptions} obscured />
);
`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Compact = () => (
  <Select label="Tila" options={statusOptions} size="compact" />
);
`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const CompactWithPlaceholder = () => (
  <Select
    label="Tila"
    placeholder="Valitse tila..."
    options={statusOptions}
    size="compact"
    defaultValue=""
  />
);
`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const KokoVertailu = () => (
  <div className="flex flex-col gap-6 w-56">
    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
        Default
      </p>
      <Select label="Tila" options={statusOptions} defaultValue="active" />
    </div>
    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">
        Compact
      </p>
      <Select
        label="Tila"
        options={statusOptions}
        size="compact"
        defaultValue="active"
      />
    </div>
  </div>
);
`,...c.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    options: statusOptions
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Tila",
    options: statusOptions
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Tila",
    placeholder: "Valitse tila...",
    options: statusOptions,
    defaultValue: ""
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Tila",
    options: statusOptions,
    error: "Tila on pakollinen."
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu",
  args: {
    label: "Salainen valinta",
    options: statusOptions,
    obscured: true
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Kompakti",
  args: {
    label: "Tila",
    options: statusOptions,
    size: "compact"
  }
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Kompakti (paikkamerkkiteksti)",
  args: {
    label: "Tila",
    placeholder: "Valitse tila...",
    options: statusOptions,
    size: "compact",
    defaultValue: ""
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Kokovertailu (default vs compact)",
  tags: ["!manifest"],
  args: {
    options: statusOptions
  },
  render: () => <div className="flex flex-col gap-6 w-56">\r
      <div>\r
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
          Default\r
        </p>\r
        <Select label="Tila" options={statusOptions} defaultValue="active" />\r
      </div>\r
      <div>\r
        <p className="text-xs uppercase tracking-widest text-[var(--theme-text)]/40 mb-3 font-heading">\r
          Compact\r
        </p>\r
        <Select label="Tila" options={statusOptions} size="compact" defaultValue="active" />\r
      </div>\r
    </div>
}`,...c.parameters?.docs?.source}}};const S=["Default","WithLabel","WithPlaceholder","WithError","Obscured","Compact","CompactWithPlaceholder","KokoVertailu"];export{n as Compact,l as CompactWithPlaceholder,a as Default,c as KokoVertailu,o as Obscured,r as WithError,t as WithLabel,s as WithPlaceholder,S as __namedExportsOrder,k as default};
