import{j as e}from"./jsx-runtime-u17CrQMm.js";import{B as o}from"./Button-BtuI7zOG.js";import{G as r}from"./GameTerm-C7n_ktjc.js";import{N as s}from"./NoticePanel-pTk_eaTU.js";/* empty css               */import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Heading-Blr4uC14.js";const T={title:"Suunnittelujarjestelma/Molekyylit/NoticePanel",component:s,parameters:{layout:"padded"}},a={args:{variant:"success",title:"Hahmo luotu onnistuneesti!",children:"Hahmosi tallennettiin tietokantaan.",actions:e.jsxs(e.Fragment,{children:[e.jsx(o,{children:"Palaa listaan"}),e.jsx(o,{variant:"outline",children:"Tee uusi hahmo"})]})}},n={args:{variant:"error",title:"Tallennus epäonnistui",children:"Palvelimeen ei saatu yhteyttä. Tarkista verkkoyhteys ja yritä uudelleen.",actions:e.jsx(o,{children:"Yritä uudelleen"})}},t={render:()=>e.jsx(s,{variant:"info",title:"Nopat ja toiminta",children:e.jsxs("p",{className:"text-lg leading-relaxed",children:["Sinulla on"," ",e.jsx(r,{variant:"accent",className:"font-black text-xl",children:"5n20"})," ","oletuksena. Olet ottanut"," ",e.jsx(r,{variant:"emphasis",className:"font-bold",children:"2 harmia"}),", joten noppapoolisi koko on"," ",e.jsx(r,{variant:"emphasis",className:"font-black text-2xl",children:"3"}),"."]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Onnistuminen = () => (
  <NoticePanel
    variant="success"
    title="Hahmo luotu onnistuneesti!"
    actions={
      <>
        <Button>Palaa listaan</Button>
        <Button variant="outline">Tee uusi hahmo</Button>
      </>
    }
  >
    Hahmosi tallennettiin tietokantaan.
  </NoticePanel>
);
`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Virhe = () => (
  <NoticePanel
    variant="error"
    title="Tallennus epäonnistui"
    actions={<Button>Yritä uudelleen</Button>}
  >
    Palvelimeen ei saatu yhteyttä. Tarkista verkkoyhteys ja yritä uudelleen.
  </NoticePanel>
);
`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Tieto = () => (
  <NoticePanel variant="info" title="Nopat ja toiminta">
    <p className="text-lg leading-relaxed">
      Sinulla on{" "}
      <GameTerm variant="accent" className="font-black text-xl">
        5n20
      </GameTerm>{" "}
      oletuksena. Olet ottanut{" "}
      <GameTerm variant="emphasis" className="font-bold">
        2 harmia
      </GameTerm>
      , joten noppapoolisi koko on{" "}
      <GameTerm variant="emphasis" className="font-black text-2xl">
        3
      </GameTerm>
      .
    </p>
  </NoticePanel>
);
`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "success",
    title: "Hahmo luotu onnistuneesti!",
    children: "Hahmosi tallennettiin tietokantaan.",
    actions: <>\r
        <Button>Palaa listaan</Button>\r
        <Button variant="outline">Tee uusi hahmo</Button>\r
      </>
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "error",
    title: "Tallennus epäonnistui",
    children: "Palvelimeen ei saatu yhteyttä. Tarkista verkkoyhteys ja yritä uudelleen.",
    actions: <Button>Yritä uudelleen</Button>
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <NoticePanel variant="info" title="Nopat ja toiminta">\r
      <p className="text-lg leading-relaxed">\r
        Sinulla on{" "}\r
        <GameTerm variant="accent" className="font-black text-xl">\r
          5n20\r
        </GameTerm>{" "}\r
        oletuksena. Olet ottanut{" "}\r
        <GameTerm variant="emphasis" className="font-bold">\r
          2 harmia\r
        </GameTerm>\r
        , joten noppapoolisi koko on{" "}\r
        <GameTerm variant="emphasis" className="font-black text-2xl">\r
          3\r
        </GameTerm>\r
        .\r
      </p>\r
    </NoticePanel>
}`,...t.parameters?.docs?.source}}};const j=["Onnistuminen","Virhe","Tieto"];export{a as Onnistuminen,t as Tieto,n as Virhe,j as __namedExportsOrder,T as default};
