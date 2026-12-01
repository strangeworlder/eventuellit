import{j as i}from"./jsx-runtime-u17CrQMm.js";import{H as c}from"./Hero-DQxfsi8j.js";import{T as n}from"./Text-DrkO5D3k.js";/* empty css               */import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Heading-Blr4uC14.js";import"./utils-Cybe0lA3.js";import"./ImageElement-DcJQzXAi.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";import"./Button-BtuI7zOG.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Theme-dzNtKhPL.js";const b={title:"Suunnittelujarjestelma/Organismit/Hero",component:c,parameters:{layout:"padded"},argTypes:{title:{control:"text"},description:{control:"text"},backgroundImageSrc:{control:"text"},backgroundImageAlt:{control:"text"},theme:{control:"select",options:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark","royal","royal-dark"]}}},e={args:{title:"Kynnyksen kiertorata",description:"Nestemäisen avaruuden virtaukset, kuplat ja analoginen telemetria.",children:i.jsx(n,{variant:"muted",className:"mt-2",children:"Lisäsisältöä, joka näkyy otsikon ja kuvauksen alapuolella."})}},t={args:{title:"Asetukset"}},a={args:{title:"Syväluotaus",description:"Korostusteemainen ohjaamonäkymä tummalla sinisellä pohjalla.",theme:"accent-dark"}},r={args:{title:"Arkistokatsaus",description:"Vaalea teema säilyttää kontrastin ja kolmiulotteisen kappaleen erottuvuuden.",theme:"inverted"}},s={args:{title:"Mekaaninen sääntökirja",description:"Perusmekaniikat ja konfliktien kulku",backgroundImageSrc:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23022c43'/%3E%3Cstop offset='1' stop-color='%230d5f7f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g)'/%3E%3Ccircle cx='260' cy='120' r='90' fill='%23d95b43' fill-opacity='.9'/%3E%3Ccircle cx='1280' cy='90' r='70' fill='%23f0f3bd' fill-opacity='.7'/%3E%3C/svg%3E",backgroundImageAlt:"",children:i.jsx(n,{variant:"muted",className:"mt-2",children:"Hero näyttää taustakuvan ja teksti pysyy luettavana peitekerroksen ansiosta."})}},o={args:{title:"Maailma",backgroundImageSrc:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g2' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%230b132b'/%3E%3Cstop offset='1' stop-color='%231c2541'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g2)'/%3E%3Ccircle cx='320' cy='100' r='72' fill='%23f4d35e' fill-opacity='.75'/%3E%3C/svg%3E",backgroundImageAlt:"",children:i.jsx(n,{variant:"muted",className:"mt-2",children:"Tämä näkymä varmistaa, että minimikorkeus pysyy samana ilman kuvausta."})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => (
  <Hero
    title="Kynnyksen kiertorata"
    description="Nestemäisen avaruuden virtaukset, kuplat ja analoginen telemetria."
  >
    (
    <Text variant="muted" className="mt-2">
      Lisäsisältöä, joka näkyy otsikon ja kuvauksen alapuolella.
    </Text>
    )
  </Hero>
);
`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const WithoutDescription = () => <Hero title="Asetukset" />;
`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const AccentDarkTheme = () => (
  <Hero
    title="Syväluotaus"
    description="Korostusteemainen ohjaamonäkymä tummalla sinisellä pohjalla."
    theme="accent-dark"
  />
);
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const InvertedTheme = () => (
  <Hero
    title="Arkistokatsaus"
    description="Vaalea teema säilyttää kontrastin ja kolmiulotteisen kappaleen erottuvuuden."
    theme="inverted"
  />
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const WithBackgroundImage = () => (
  <Hero
    title="Mekaaninen sääntökirja"
    description="Perusmekaniikat ja konfliktien kulku"
    backgroundImageSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23022c43'/%3E%3Cstop offset='1' stop-color='%230d5f7f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g)'/%3E%3Ccircle cx='260' cy='120' r='90' fill='%23d95b43' fill-opacity='.9'/%3E%3Ccircle cx='1280' cy='90' r='70' fill='%23f0f3bd' fill-opacity='.7'/%3E%3C/svg%3E"
    backgroundImageAlt=""
  >
    (
    <Text variant="muted" className="mt-2">
      Hero näyttää taustakuvan ja teksti pysyy luettavana peitekerroksen
      ansiosta.
    </Text>
    )
  </Hero>
);
`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const WithBackgroundImageWithoutDescription = () => (
  <Hero
    title="Maailma"
    backgroundImageSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g2' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%230b132b'/%3E%3Cstop offset='1' stop-color='%231c2541'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g2)'/%3E%3Ccircle cx='320' cy='100' r='72' fill='%23f4d35e' fill-opacity='.75'/%3E%3C/svg%3E"
    backgroundImageAlt=""
  >
    (
    <Text variant="muted" className="mt-2">
      Tämä näkymä varmistaa, että minimikorkeus pysyy samana ilman kuvausta.
    </Text>
    )
  </Hero>
);
`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Kynnyksen kiertorata",
    description: "Nestemäisen avaruuden virtaukset, kuplat ja analoginen telemetria.",
    children: <Text variant="muted" className="mt-2">\r
        Lisäsisältöä, joka näkyy otsikon ja kuvauksen alapuolella.\r
      </Text>
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Asetukset"
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Syväluotaus",
    description: "Korostusteemainen ohjaamonäkymä tummalla sinisellä pohjalla.",
    theme: "accent-dark"
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Arkistokatsaus",
    description: "Vaalea teema säilyttää kontrastin ja kolmiulotteisen kappaleen erottuvuuden.",
    theme: "inverted"
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Mekaaninen sääntökirja",
    description: "Perusmekaniikat ja konfliktien kulku",
    backgroundImageSrc: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23022c43'/%3E%3Cstop offset='1' stop-color='%230d5f7f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g)'/%3E%3Ccircle cx='260' cy='120' r='90' fill='%23d95b43' fill-opacity='.9'/%3E%3Ccircle cx='1280' cy='90' r='70' fill='%23f0f3bd' fill-opacity='.7'/%3E%3C/svg%3E",
    backgroundImageAlt: "",
    children: <Text variant="muted" className="mt-2">\r
        Hero näyttää taustakuvan ja teksti pysyy luettavana peitekerroksen ansiosta.\r
      </Text>
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Maailma",
    backgroundImageSrc: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g2' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%230b132b'/%3E%3Cstop offset='1' stop-color='%231c2541'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g2)'/%3E%3Ccircle cx='320' cy='100' r='72' fill='%23f4d35e' fill-opacity='.75'/%3E%3C/svg%3E",
    backgroundImageAlt: "",
    children: <Text variant="muted" className="mt-2">\r
        Tämä näkymä varmistaa, että minimikorkeus pysyy samana ilman kuvausta.\r
      </Text>
  }
}`,...o.parameters?.docs?.source}}};const T=["Default","WithoutDescription","AccentDarkTheme","InvertedTheme","WithBackgroundImage","WithBackgroundImageWithoutDescription"];export{a as AccentDarkTheme,e as Default,r as InvertedTheme,s as WithBackgroundImage,o as WithBackgroundImageWithoutDescription,t as WithoutDescription,T as __namedExportsOrder,b as default};
