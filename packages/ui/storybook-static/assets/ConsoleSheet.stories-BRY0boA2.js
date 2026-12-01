import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as l}from"./iframe-BIqWFfWk.js";import{B as i}from"./Badge-Bxem0tgE.js";import{C as n}from"./ConsoleButton-BmmUwVlw.js";import{C as o}from"./ConsoleRow-DqYygxmF.js";import{C as s}from"./ConsoleSheet-BAmxz4Xx.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";import"./ObscuredWrapper-DA4NzhZJ.js";const g={title:"Suunnittelujarjestelma/Konsoli/ConsoleSheet",component:s,tags:["autodocs"]},t={render:()=>{const[r,a]=l.useState(!0);return e.jsxs("div",{className:"relative h-[540px] w-full overflow-hidden border border-[var(--theme-border-soft)] bg-[var(--theme-bg)]",children:[e.jsx("div",{className:"p-4",children:e.jsx(n,{variant:"outline",onClick:()=>a(!0),children:"Avaa paneeli"})}),e.jsxs(s,{open:r,headerCode:"Kansi 2 · Siipi B",title:"Paapuurin miehistösiipi",subtitle:"24 hyttiä · keskikäytävä",statusSlot:e.jsx(i,{variant:"outline",children:"1/24 varattu"}),onClose:()=>a(!1),footer:e.jsx("div",{className:"flex justify-end gap-2",children:e.jsx(n,{variant:"primary",size:"compact",children:"Varaa vapaa hytti"})}),children:[e.jsx(o,{statusTone:"active",code:"Hytti B-01",title:"Miehistöhytti B-01",subtitle:"Kaino Kivi · Teknikko",badge:e.jsx(i,{variant:"highlight",children:"Oma"})}),e.jsx(o,{code:"Hytti B-02",title:"Miehistöhytti B-02",subtitle:"Vapaa perushytti"})]})]})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const KelluvaIkkuna = () => {
  const [open, setOpen] = React.useState(true);
  return (
    <div className="relative h-[540px] w-full overflow-hidden border border-[var(--theme-border-soft)] bg-[var(--theme-bg)]">
      <div className="p-4">
        <ConsoleButton variant="outline" onClick={() => setOpen(true)}>
          Avaa paneeli
        </ConsoleButton>
      </div>
      <ConsoleSheet
        open={open}
        headerCode="Kansi 2 · Siipi B"
        title="Paapuurin miehistösiipi"
        subtitle="24 hyttiä · keskikäytävä"
        statusSlot={<Badge variant="outline">1/24 varattu</Badge>}
        onClose={() => setOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <ConsoleButton variant="primary" size="compact">
              Varaa vapaa hytti
            </ConsoleButton>
          </div>
        }
      >
        <ConsoleRow
          statusTone="active"
          code="Hytti B-01"
          title="Miehistöhytti B-01"
          subtitle="Kaino Kivi · Teknikko"
          badge={<Badge variant="highlight">Oma</Badge>}
        />
        <ConsoleRow
          code="Hytti B-02"
          title="Miehistöhytti B-02"
          subtitle="Vapaa perushytti"
        />
      </ConsoleSheet>
    </div>
  );
};
`,...t.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = React.useState(true);
    return <div className="relative h-[540px] w-full overflow-hidden border border-[var(--theme-border-soft)] bg-[var(--theme-bg)]">\r
        <div className="p-4">\r
          <ConsoleButton variant="outline" onClick={() => setOpen(true)}>\r
            Avaa paneeli\r
          </ConsoleButton>\r
        </div>\r
        <ConsoleSheet open={open} headerCode="Kansi 2 · Siipi B" title="Paapuurin miehistösiipi" subtitle="24 hyttiä · keskikäytävä" statusSlot={<Badge variant="outline">1/24 varattu</Badge>} onClose={() => setOpen(false)} footer={<div className="flex justify-end gap-2">\r
              <ConsoleButton variant="primary" size="compact">\r
                Varaa vapaa hytti\r
              </ConsoleButton>\r
            </div>}>\r
          <ConsoleRow statusTone="active" code="Hytti B-01" title="Miehistöhytti B-01" subtitle="Kaino Kivi · Teknikko" badge={<Badge variant="highlight">Oma</Badge>} />\r
          <ConsoleRow code="Hytti B-02" title="Miehistöhytti B-02" subtitle="Vapaa perushytti" />\r
        </ConsoleSheet>\r
      </div>;
  }
}`,...t.parameters?.docs?.source}}};const f=["KelluvaIkkuna"];export{t as KelluvaIkkuna,f as __namedExportsOrder,g as default};
