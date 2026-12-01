import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-BIqWFfWk.js";import{A as t}from"./AnchoredTooltip-DqTzyBfT.js";import{B as n}from"./Button-BtuI7zOG.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";const y={title:"Suunnittelujarjestelma/Molekyylit/AnchoredTooltip",component:t,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{placement:{control:"select",options:["right","left","top","bottom","bottom-left","bottom-right","top-left","top-right"]},variant:{control:"select",options:["default","button-loading","station-description"]},theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},s={render:r=>e.jsxs("div",{className:"group relative flex items-center p-16",children:[e.jsx(n,{size:"sm",children:"Vie hiiri päälle"}),e.jsx(t,{...r,children:"Lisätietoja tästä toiminnosta"})]}),args:{placement:"right"}},i={render:r=>e.jsxs("div",{className:"group relative flex items-center p-16",children:[e.jsx(n,{size:"sm",children:"Vie hiiri päälle"}),e.jsx(t,{...r,children:"Edellinen vaihe"})]}),args:{placement:"left"}},o={render:r=>e.jsxs("div",{className:"group relative flex items-center p-16",children:[e.jsx(n,{size:"sm",children:"Vie hiiri päälle"}),e.jsx(t,{...r,children:"Tärkeä huomautus"})]}),args:{placement:"top"}},a={render:r=>e.jsxs("div",{className:"group relative flex items-center p-16",children:[e.jsx(n,{size:"sm",children:"Vie hiiri päälle"}),e.jsx(t,{...r,children:"Avaa lisäasetukset"})]}),args:{placement:"bottom"}},l={render:()=>e.jsxs("div",{className:"grid grid-cols-2 gap-16 p-16",children:[e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Oikea"}),e.jsx(t,{placement:"right",children:"Oikealla puolella"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Vasen"}),e.jsx(t,{placement:"left",children:"Vasemmalla puolella"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Ylös"}),e.jsx(t,{placement:"top",children:"Yläpuolella"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Alas"}),e.jsx(t,{placement:"bottom",children:"Alapuolella"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Alas-vasen"}),e.jsx(t,{placement:"bottom-left",children:"Ala-vasen kulma"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Alas-oikea"}),e.jsx(t,{placement:"bottom-right",children:"Ala-oikea kulma"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Ylös-vasen"}),e.jsx(t,{placement:"top-left",children:"Ylä-vasen kulma"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Ylös-oikea"}),e.jsx(t,{placement:"top-right",children:"Ylä-oikea kulma"})]})]})},c={render:()=>e.jsxs("div",{className:"flex flex-col gap-16 items-center p-16",children:[e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",children:"Oletus"}),e.jsx(t,{placement:"right",variant:"default",children:"Oletustyyli — yleinen lisätieto"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",loading:!0,children:"Lataa"}),e.jsx(t,{placement:"right",variant:"button-loading",children:"Toiminto käynnissä — odota…"})]}),e.jsxs("div",{className:"group relative flex items-center justify-center",children:[e.jsx(n,{size:"sm",variant:"outline",children:"Asema"}),e.jsx(t,{placement:"right",variant:"station-description",children:"Seula — Kynnyksen kauppasatama ja solmupiste."})]})]})},p={render:()=>{const[r,m]=u.useState(!0);return e.jsx("div",{className:"flex flex-col items-center gap-6 p-16",children:e.jsxs("div",{className:"relative flex items-center justify-center",children:[e.jsxs(n,{size:"sm",onClick:()=>m(d=>!d),children:[r?"Piilota":"Näytä"," tooltip"]}),e.jsxs(t,{placement:"right",isOpen:r,children:["Tämä tooltip on hallitusti auki (",r?"näkyvissä":"piilotettu",")"]})]})})}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Oikealla = () => (
  <div className="group relative flex items-center p-16">
    <Button size="sm">Vie hiiri päälle</Button>
    <AnchoredTooltip placement="right">
      Lisätietoja tästä toiminnosta
    </AnchoredTooltip>
  </div>
);
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Vasemmalla = () => (
  <div className="group relative flex items-center p-16">
    <Button size="sm">Vie hiiri päälle</Button>
    <AnchoredTooltip placement="left">Edellinen vaihe</AnchoredTooltip>
  </div>
);
`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Ylapuolella = () => (
  <div className="group relative flex items-center p-16">
    <Button size="sm">Vie hiiri päälle</Button>
    <AnchoredTooltip placement="top">Tärkeä huomautus</AnchoredTooltip>
  </div>
);
`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Alapuolella = () => (
  <div className="group relative flex items-center p-16">
    <Button size="sm">Vie hiiri päälle</Button>
    <AnchoredTooltip placement="bottom">Avaa lisäasetukset</AnchoredTooltip>
  </div>
);
`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const KaikkiSuunnat = () => (
  <div className="grid grid-cols-2 gap-16 p-16">
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Oikea</Button>
      <AnchoredTooltip placement="right">Oikealla puolella</AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Vasen</Button>
      <AnchoredTooltip placement="left">Vasemmalla puolella</AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Ylös</Button>
      <AnchoredTooltip placement="top">Yläpuolella</AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Alas</Button>
      <AnchoredTooltip placement="bottom">Alapuolella</AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Alas-vasen</Button>
      <AnchoredTooltip placement="bottom-left">Ala-vasen kulma</AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Alas-oikea</Button>
      <AnchoredTooltip placement="bottom-right">
        Ala-oikea kulma
      </AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Ylös-vasen</Button>
      <AnchoredTooltip placement="top-left">Ylä-vasen kulma</AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Ylös-oikea</Button>
      <AnchoredTooltip placement="top-right">Ylä-oikea kulma</AnchoredTooltip>
    </div>
  </div>
);
`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const Variantit = () => (
  <div className="flex flex-col gap-16 items-center p-16">
    <div className="group relative flex items-center justify-center">
      <Button size="sm">Oletus</Button>
      <AnchoredTooltip placement="right" variant="default">
        Oletustyyli — yleinen lisätieto
      </AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm" loading>
        Lataa
      </Button>
      <AnchoredTooltip placement="right" variant="button-loading">
        Toiminto käynnissä — odota…
      </AnchoredTooltip>
    </div>
    <div className="group relative flex items-center justify-center">
      <Button size="sm" variant="outline">
        Asema
      </Button>
      <AnchoredTooltip placement="right" variant="station-description">
        Seula — Kynnyksen kauppasatama ja solmupiste.
      </AnchoredTooltip>
    </div>
  </div>
);
`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const Hallittu = () => {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-col items-center gap-6 p-16">
      <div className="relative flex items-center justify-center">
        <Button size="sm" onClick={() => setOpen((v) => !v)}>
          {open ? "Piilota" : "Näytä"} tooltip
        </Button>
        <AnchoredTooltip placement="right" isOpen={open}>
          Tämä tooltip on hallitusti auki ({open ? "näkyvissä" : "piilotettu"})
        </AnchoredTooltip>
      </div>
    </div>
  );
};
`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div className="group relative flex items-center p-16">\r
      <Button size="sm">Vie hiiri päälle</Button>\r
      <AnchoredTooltip {...args}>Lisätietoja tästä toiminnosta</AnchoredTooltip>\r
    </div>,
  args: {
    placement: "right"
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="group relative flex items-center p-16">\r
      <Button size="sm">Vie hiiri päälle</Button>\r
      <AnchoredTooltip {...args}>Edellinen vaihe</AnchoredTooltip>\r
    </div>,
  args: {
    placement: "left"
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <div className="group relative flex items-center p-16">\r
      <Button size="sm">Vie hiiri päälle</Button>\r
      <AnchoredTooltip {...args}>Tärkeä huomautus</AnchoredTooltip>\r
    </div>,
  args: {
    placement: "top"
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <div className="group relative flex items-center p-16">\r
      <Button size="sm">Vie hiiri päälle</Button>\r
      <AnchoredTooltip {...args}>Avaa lisäasetukset</AnchoredTooltip>\r
    </div>,
  args: {
    placement: "bottom"
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-2 gap-16 p-16">\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Oikea</Button>\r
        <AnchoredTooltip placement="right">Oikealla puolella</AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Vasen</Button>\r
        <AnchoredTooltip placement="left">Vasemmalla puolella</AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Ylös</Button>\r
        <AnchoredTooltip placement="top">Yläpuolella</AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Alas</Button>\r
        <AnchoredTooltip placement="bottom">Alapuolella</AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Alas-vasen</Button>\r
        <AnchoredTooltip placement="bottom-left">Ala-vasen kulma</AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Alas-oikea</Button>\r
        <AnchoredTooltip placement="bottom-right">Ala-oikea kulma</AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Ylös-vasen</Button>\r
        <AnchoredTooltip placement="top-left">Ylä-vasen kulma</AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Ylös-oikea</Button>\r
        <AnchoredTooltip placement="top-right">Ylä-oikea kulma</AnchoredTooltip>\r
      </div>\r
    </div>
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-16 items-center p-16">\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm">Oletus</Button>\r
        <AnchoredTooltip placement="right" variant="default">\r
          Oletustyyli — yleinen lisätieto\r
        </AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm" loading>\r
          Lataa\r
        </Button>\r
        <AnchoredTooltip placement="right" variant="button-loading">\r
          Toiminto käynnissä — odota…\r
        </AnchoredTooltip>\r
      </div>\r
      <div className="group relative flex items-center justify-center">\r
        <Button size="sm" variant="outline">\r
          Asema\r
        </Button>\r
        <AnchoredTooltip placement="right" variant="station-description">\r
          Seula — Kynnyksen kauppasatama ja solmupiste.\r
        </AnchoredTooltip>\r
      </div>\r
    </div>
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(true);
    return <div className="flex flex-col items-center gap-6 p-16">\r
        <div className="relative flex items-center justify-center">\r
          <Button size="sm" onClick={() => setOpen(v => !v)}>\r
            {open ? "Piilota" : "Näytä"} tooltip\r
          </Button>\r
          <AnchoredTooltip placement="right" isOpen={open}>\r
            Tämä tooltip on hallitusti auki ({open ? "näkyvissä" : "piilotettu"})\r
          </AnchoredTooltip>\r
        </div>\r
      </div>;
  }
}`,...p.parameters?.docs?.source}}};const k=["Oikealla","Vasemmalla","Ylapuolella","Alapuolella","KaikkiSuunnat","Variantit","Hallittu"];export{a as Alapuolella,p as Hallittu,l as KaikkiSuunnat,s as Oikealla,c as Variantit,i as Vasemmalla,o as Ylapuolella,k as __namedExportsOrder,y as default};
