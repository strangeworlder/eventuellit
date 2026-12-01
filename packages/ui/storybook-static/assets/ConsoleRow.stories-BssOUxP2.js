import{j as n}from"./jsx-runtime-u17CrQMm.js";import{B as a}from"./Badge-Bxem0tgE.js";import{C as i}from"./ConsoleButton-BmmUwVlw.js";import{C as e}from"./ConsoleRow-DqYygxmF.js";import{P as s}from"./ProgressClock-CJPmZbZN.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";import"./ObscuredWrapper-DA4NzhZJ.js";const v={title:"Suunnittelujarjestelma/Konsoli/ConsoleRow",component:e,tags:["autodocs"]},t={render:()=>n.jsxs("div",{className:"space-y-2.5 max-w-lg p-4",children:[n.jsx(e,{statusTone:"active",code:"Hytti B-04 · Oma",title:"Miehistöhytti B-04",subtitle:"Kaino Kivi · Teknikko",badge:n.jsx(a,{variant:"highlight",children:"Oma hytti"}),actions:n.jsx(i,{variant:"secondary",size:"compact",children:"Avaa"})}),n.jsx(e,{statusTone:"normal",code:"Projekti · Konehuone",title:"Keulan navigointikilpien kalibrointi",subtitle:"Aseta väliaikanoppia (OK 13)",leading:n.jsx(s,{segmentsTotal:6,segmentsFilled:2,category:"projekti",size:"sm"}),actions:n.jsxs("div",{className:"flex items-center gap-1",children:[n.jsx(i,{variant:"outline",size:"compact",children:"-"}),n.jsx(i,{variant:"outline",size:"compact",children:"+"})]})}),n.jsx(e,{statusTone:"warning",code:"Harmi · Lepo",title:"Palovamma vasemmassa käsivarressa",subtitle:"1 noppa parantaa suoraan",badge:n.jsx(a,{variant:"solid",children:"Aktiivinen"})}),n.jsx(e,{statusTone:"locked",code:"PJ-lukittu omistus",title:"Messinkinen tyhjiökompassi",subtitle:"+1n20 suunnistukseen myrskyssä",badge:n.jsx(a,{variant:"highlight-solid",icon:"lock",children:"Lukittu"})})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Tilat = () => (
  <div className="space-y-2.5 max-w-lg p-4">
    <ConsoleRow
      statusTone="active"
      code="Hytti B-04 · Oma"
      title="Miehistöhytti B-04"
      subtitle="Kaino Kivi · Teknikko"
      badge={<Badge variant="highlight">Oma hytti</Badge>}
      actions={
        <ConsoleButton variant="secondary" size="compact">
          Avaa
        </ConsoleButton>
      }
    />
    <ConsoleRow
      statusTone="normal"
      code="Projekti · Konehuone"
      title="Keulan navigointikilpien kalibrointi"
      subtitle="Aseta väliaikanoppia (OK 13)"
      leading={
        <ProgressClock
          segmentsTotal={6}
          segmentsFilled={2}
          category="projekti"
          size="sm"
        />
      }
      actions={
        <div className="flex items-center gap-1">
          <ConsoleButton variant="outline" size="compact">
            -
          </ConsoleButton>
          <ConsoleButton variant="outline" size="compact">
            +
          </ConsoleButton>
        </div>
      }
    />
    <ConsoleRow
      statusTone="warning"
      code="Harmi · Lepo"
      title="Palovamma vasemmassa käsivarressa"
      subtitle="1 noppa parantaa suoraan"
      badge={<Badge variant="solid">Aktiivinen</Badge>}
    />
    <ConsoleRow
      statusTone="locked"
      code="PJ-lukittu omistus"
      title="Messinkinen tyhjiökompassi"
      subtitle="+1n20 suunnistukseen myrskyssä"
      badge={
        <Badge variant="highlight-solid" icon="lock">
          Lukittu
        </Badge>
      }
    />
  </div>
);
`,...t.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-2.5 max-w-lg p-4">\r
      <ConsoleRow statusTone="active" code="Hytti B-04 · Oma" title="Miehistöhytti B-04" subtitle="Kaino Kivi · Teknikko" badge={<Badge variant="highlight">Oma hytti</Badge>} actions={<ConsoleButton variant="secondary" size="compact">\r
            Avaa\r
          </ConsoleButton>} />\r
      <ConsoleRow statusTone="normal" code="Projekti · Konehuone" title="Keulan navigointikilpien kalibrointi" subtitle="Aseta väliaikanoppia (OK 13)" leading={<ProgressClock segmentsTotal={6} segmentsFilled={2} category="projekti" size="sm" />} actions={<div className="flex items-center gap-1">\r
            <ConsoleButton variant="outline" size="compact">\r
              -\r
            </ConsoleButton>\r
            <ConsoleButton variant="outline" size="compact">\r
              +\r
            </ConsoleButton>\r
          </div>} />\r
      <ConsoleRow statusTone="warning" code="Harmi · Lepo" title="Palovamma vasemmassa käsivarressa" subtitle="1 noppa parantaa suoraan" badge={<Badge variant="solid">Aktiivinen</Badge>} />\r
      <ConsoleRow statusTone="locked" code="PJ-lukittu omistus" title="Messinkinen tyhjiökompassi" subtitle="+1n20 suunnistukseen myrskyssä" badge={<Badge variant="highlight-solid" icon="lock">\r
            Lukittu\r
          </Badge>} />\r
    </div>
}`,...t.parameters?.docs?.source}}};const h=["Tilat"];export{t as Tilat,h as __namedExportsOrder,v as default};
