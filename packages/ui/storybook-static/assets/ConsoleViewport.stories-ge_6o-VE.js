import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as r}from"./iframe-BIqWFfWk.js";import{B as c}from"./Badge-Bxem0tgE.js";import{C as p}from"./ConsoleButton-BmmUwVlw.js";import{C as d,a as o}from"./ConsoleDock-CsLXt9o9.js";import{C as t}from"./ConsolePill-Bp-ARmSj.js";import{C as m}from"./ConsoleRow-DqYygxmF.js";import{C as u}from"./ConsoleSheet-BAmxz4Xx.js";import{C as l}from"./ConsoleViewport-DcXyQXvf.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";import"./ObscuredWrapper-DA4NzhZJ.js";const P={title:"Suunnittelujarjestelma/Konsoli/ConsoleViewport",component:l,tags:["autodocs"],parameters:{layout:"fullscreen"}},s={render:()=>{const[i,n]=r.useState(!0);return e.jsx("div",{className:"h-screen w-full",children:e.jsx(l,{className:"h-full",stageMode:"canvas",topBar:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(t,{tone:"secondary",icon:"anchor",children:"Aamunkoi"}),e.jsx(t,{tone:"alert",icon:"shield-alert",children:"Suojakilvet vajaateholla"})]}),e.jsx(t,{tone:"neutral",icon:"dice5",children:"5 / 5 n20"})]}),stage:e.jsx("div",{className:"h-full flex items-center justify-center px-6",children:e.jsx("div",{className:"text-center font-heading text-sm font-semibold tracking-wide text-text-muted border border-dashed border-[var(--theme-border-medium)] p-8 rounded-[4px]",children:"2.5D-poikkileikkaus aluksen rungosta (4 kantta)"})}),overlay:e.jsx(u,{open:i,headerCode:"Kansi 1",title:"Komentosilta",subtitle:"Yläkansi",statusSlot:e.jsx(c,{variant:"outline",children:"Sensorit toiminnassa"}),onClose:()=>n(!1),footer:e.jsx("div",{className:"flex justify-end",children:e.jsx(p,{variant:"primary",size:"compact",children:"Tarkastele kelloja"})}),children:e.jsx(m,{code:"Kansi 1",title:"Sensoriseinä ja ruoripääte",subtitle:"Keulaseinän kuusitoistavärinen näyttö piirtää tyhjiöluokan anturiviivat."})}),dock:e.jsxs(d,{utilityBar:e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx(t,{active:!0,onClick:()=>n(!0),children:"Kaikki"}),e.jsx(t,{onClick:()=>n(!0),children:"Kansi 1"}),e.jsx(t,{onClick:()=>n(!0),children:"Kansi 2"})]}),children:[e.jsx(o,{icon:"compass",label:"Alus",active:!0,onClick:()=>n(!0)}),e.jsx(o,{icon:"home",label:"Oma hytti",onClick:()=>n(!0)}),e.jsx(o,{icon:"dice5",label:"Väliaika",badge:"5",onClick:()=>n(!0)})]})})})}},a={render:()=>{const[i,n]=r.useState(!0);return e.jsx("div",{className:"h-screen w-full","data-theme":"inverted",children:e.jsx(l,{className:"h-full",theme:"inverted",stageMode:"canvas",topBar:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(t,{tone:"secondary",icon:"anchor",children:"Aamunkoi"}),e.jsx("span",{className:"font-sans text-xs tablet:text-sm text-text-muted",children:"Asemien välisessä varjossa"})]}),e.jsx(t,{tone:"neutral",icon:"dice5",children:"5 / 5 n20"})]}),stage:e.jsx("div",{className:"h-full flex items-center justify-center px-6",children:e.jsx("div",{className:"text-center font-heading text-sm font-semibold tracking-wide text-text-muted border border-dashed border-[var(--theme-border-medium)] p-8 rounded-[4px]",children:"Vaalea nestemäinen tausta ja luettava typografia"})}),overlay:e.jsx(u,{open:i,headerCode:"Kansi 2 · Siipi B",title:"Hytti B-04",statusSlot:e.jsx(c,{variant:"outline",children:"Vapaa"}),onClose:()=>n(!1),children:e.jsx(m,{code:"Varusteet",title:"Valoputkisto ja seinäkaappi",subtitle:"Hytin kalusto on ehjä ja valmiina miehistölle."})}),dock:e.jsxs(d,{utilityBar:e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx(t,{active:!0,onClick:()=>n(!0),children:"Kaikki"}),e.jsx(t,{onClick:()=>n(!0),children:"Kansi 1"})]}),children:[e.jsx(o,{icon:"compass",label:"Alus",active:!0,onClick:()=>n(!0)}),e.jsx(o,{icon:"home",label:"Oma hytti",onClick:()=>n(!0)})]})})})}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Pelikentta = () => {
  const [sheetOpen, setSheetOpen] = React.useState(true);
  return (
    <div className="h-screen w-full">
      <ConsoleViewport
        className="h-full"
        stageMode="canvas"
        topBar={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ConsolePill tone="secondary" icon="anchor">
                Aamunkoi
              </ConsolePill>
              <ConsolePill tone="alert" icon="shield-alert">
                Suojakilvet vajaateholla
              </ConsolePill>
            </div>
            <ConsolePill tone="neutral" icon="dice5">
              5 / 5 n20
            </ConsolePill>
          </div>
        }
        stage={
          <div className="h-full flex items-center justify-center px-6">
            <div className="text-center font-heading text-sm font-semibold tracking-wide text-text-muted border border-dashed border-[var(--theme-border-medium)] p-8 rounded-[4px]">
              2.5D-poikkileikkaus aluksen rungosta (4 kantta)
            </div>
          </div>
        }
        overlay={
          <ConsoleSheet
            open={sheetOpen}
            headerCode="Kansi 1"
            title="Komentosilta"
            subtitle="Yläkansi"
            statusSlot={<Badge variant="outline">Sensorit toiminnassa</Badge>}
            onClose={() => setSheetOpen(false)}
            footer={
              <div className="flex justify-end">
                <ConsoleButton variant="primary" size="compact">
                  Tarkastele kelloja
                </ConsoleButton>
              </div>
            }
          >
            <ConsoleRow
              code="Kansi 1"
              title="Sensoriseinä ja ruoripääte"
              subtitle="Keulaseinän kuusitoistavärinen näyttö piirtää tyhjiöluokan anturiviivat."
            />
          </ConsoleSheet>
        }
        dock={
          <ConsoleDock
            utilityBar={
              <div className="flex items-center gap-1.5">
                <ConsolePill active onClick={() => setSheetOpen(true)}>
                  Kaikki
                </ConsolePill>
                <ConsolePill onClick={() => setSheetOpen(true)}>
                  Kansi 1
                </ConsolePill>
                <ConsolePill onClick={() => setSheetOpen(true)}>
                  Kansi 2
                </ConsolePill>
              </div>
            }
          >
            <ConsoleDockItem
              icon="compass"
              label="Alus"
              active
              onClick={() => setSheetOpen(true)}
            />
            <ConsoleDockItem
              icon="home"
              label="Oma hytti"
              onClick={() => setSheetOpen(true)}
            />
            <ConsoleDockItem
              icon="dice5"
              label="Väliaika"
              badge="5"
              onClick={() => setSheetOpen(true)}
            />
          </ConsoleDock>
        }
      />
    </div>
  );
};
`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const VaaleaTeema = () => {
  const [sheetOpen, setSheetOpen] = React.useState(true);
  return (
    <div className="h-screen w-full" data-theme="inverted">
      <ConsoleViewport
        className="h-full"
        theme="inverted"
        stageMode="canvas"
        topBar={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ConsolePill tone="secondary" icon="anchor">
                Aamunkoi
              </ConsolePill>
              <span className="font-sans text-xs tablet:text-sm text-text-muted">
                Asemien välisessä varjossa
              </span>
            </div>
            <ConsolePill tone="neutral" icon="dice5">
              5 / 5 n20
            </ConsolePill>
          </div>
        }
        stage={
          <div className="h-full flex items-center justify-center px-6">
            <div className="text-center font-heading text-sm font-semibold tracking-wide text-text-muted border border-dashed border-[var(--theme-border-medium)] p-8 rounded-[4px]">
              Vaalea nestemäinen tausta ja luettava typografia
            </div>
          </div>
        }
        overlay={
          <ConsoleSheet
            open={sheetOpen}
            headerCode="Kansi 2 · Siipi B"
            title="Hytti B-04"
            statusSlot={<Badge variant="outline">Vapaa</Badge>}
            onClose={() => setSheetOpen(false)}
          >
            <ConsoleRow
              code="Varusteet"
              title="Valoputkisto ja seinäkaappi"
              subtitle="Hytin kalusto on ehjä ja valmiina miehistölle."
            />
          </ConsoleSheet>
        }
        dock={
          <ConsoleDock
            utilityBar={
              <div className="flex items-center gap-1.5">
                <ConsolePill active onClick={() => setSheetOpen(true)}>
                  Kaikki
                </ConsolePill>
                <ConsolePill onClick={() => setSheetOpen(true)}>
                  Kansi 1
                </ConsolePill>
              </div>
            }
          >
            <ConsoleDockItem
              icon="compass"
              label="Alus"
              active
              onClick={() => setSheetOpen(true)}
            />
            <ConsoleDockItem
              icon="home"
              label="Oma hytti"
              onClick={() => setSheetOpen(true)}
            />
          </ConsoleDock>
        }
      />
    </div>
  );
};
`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [sheetOpen, setSheetOpen] = React.useState(true);
    return <div className="h-screen w-full">\r
        <ConsoleViewport className="h-full" stageMode="canvas" topBar={<div className="flex flex-wrap items-center justify-between gap-2">\r
              <div className="flex items-center gap-2">\r
                <ConsolePill tone="secondary" icon="anchor">\r
                  Aamunkoi\r
                </ConsolePill>\r
                <ConsolePill tone="alert" icon="shield-alert">\r
                  Suojakilvet vajaateholla\r
                </ConsolePill>\r
              </div>\r
              <ConsolePill tone="neutral" icon="dice5">\r
                5 / 5 n20\r
              </ConsolePill>\r
            </div>} stage={<div className="h-full flex items-center justify-center px-6">\r
              <div className="text-center font-heading text-sm font-semibold tracking-wide text-text-muted border border-dashed border-[var(--theme-border-medium)] p-8 rounded-[4px]">\r
                2.5D-poikkileikkaus aluksen rungosta (4 kantta)\r
              </div>\r
            </div>} overlay={<ConsoleSheet open={sheetOpen} headerCode="Kansi 1" title="Komentosilta" subtitle="Yläkansi" statusSlot={<Badge variant="outline">Sensorit toiminnassa</Badge>} onClose={() => setSheetOpen(false)} footer={<div className="flex justify-end">\r
                  <ConsoleButton variant="primary" size="compact">\r
                    Tarkastele kelloja\r
                  </ConsoleButton>\r
                </div>}>\r
              <ConsoleRow code="Kansi 1" title="Sensoriseinä ja ruoripääte" subtitle="Keulaseinän kuusitoistavärinen näyttö piirtää tyhjiöluokan anturiviivat." />\r
            </ConsoleSheet>} dock={<ConsoleDock utilityBar={<div className="flex items-center gap-1.5">\r
                  <ConsolePill active onClick={() => setSheetOpen(true)}>\r
                    Kaikki\r
                  </ConsolePill>\r
                  <ConsolePill onClick={() => setSheetOpen(true)}>Kansi 1</ConsolePill>\r
                  <ConsolePill onClick={() => setSheetOpen(true)}>Kansi 2</ConsolePill>\r
                </div>}>\r
              <ConsoleDockItem icon="compass" label="Alus" active onClick={() => setSheetOpen(true)} />\r
              <ConsoleDockItem icon="home" label="Oma hytti" onClick={() => setSheetOpen(true)} />\r
              <ConsoleDockItem icon="dice5" label="Väliaika" badge="5" onClick={() => setSheetOpen(true)} />\r
            </ConsoleDock>} />\r
      </div>;
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [sheetOpen, setSheetOpen] = React.useState(true);
    return <div className="h-screen w-full" data-theme="inverted">\r
        <ConsoleViewport className="h-full" theme="inverted" stageMode="canvas" topBar={<div className="flex flex-wrap items-center justify-between gap-2">\r
              <div className="flex items-center gap-2">\r
                <ConsolePill tone="secondary" icon="anchor">\r
                  Aamunkoi\r
                </ConsolePill>\r
                <span className="font-sans text-xs tablet:text-sm text-text-muted">\r
                  Asemien välisessä varjossa\r
                </span>\r
              </div>\r
              <ConsolePill tone="neutral" icon="dice5">\r
                5 / 5 n20\r
              </ConsolePill>\r
            </div>} stage={<div className="h-full flex items-center justify-center px-6">\r
              <div className="text-center font-heading text-sm font-semibold tracking-wide text-text-muted border border-dashed border-[var(--theme-border-medium)] p-8 rounded-[4px]">\r
                Vaalea nestemäinen tausta ja luettava typografia\r
              </div>\r
            </div>} overlay={<ConsoleSheet open={sheetOpen} headerCode="Kansi 2 · Siipi B" title="Hytti B-04" statusSlot={<Badge variant="outline">Vapaa</Badge>} onClose={() => setSheetOpen(false)}>\r
              <ConsoleRow code="Varusteet" title="Valoputkisto ja seinäkaappi" subtitle="Hytin kalusto on ehjä ja valmiina miehistölle." />\r
            </ConsoleSheet>} dock={<ConsoleDock utilityBar={<div className="flex items-center gap-1.5">\r
                  <ConsolePill active onClick={() => setSheetOpen(true)}>\r
                    Kaikki\r
                  </ConsolePill>\r
                  <ConsolePill onClick={() => setSheetOpen(true)}>Kansi 1</ConsolePill>\r
                </div>}>\r
              <ConsoleDockItem icon="compass" label="Alus" active onClick={() => setSheetOpen(true)} />\r
              <ConsoleDockItem icon="home" label="Oma hytti" onClick={() => setSheetOpen(true)} />\r
            </ConsoleDock>} />\r
      </div>;
  }
}`,...a.parameters?.docs?.source}}};const w=["Pelikentta","VaaleaTeema"];export{s as Pelikentta,a as VaaleaTeema,w as __namedExportsOrder,P as default};
