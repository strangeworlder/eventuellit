import{C as n}from"./CommentEntry-BsJIkq9p.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Text-DrkO5D3k.js";import"./utils-Cybe0lA3.js";const l={title:"Suunnittelujarjestelma/Atomit/CommentEntry",component:n,tags:["autodocs"],argTypes:{anonymous:{control:"boolean"}}},a={args:{author:"Kaisa K.",anonymous:!1,timestamp:new Date(Date.now()-480*1e3).toISOString(),children:"Tämä operaatio kuulostaa erittäin riskialttiilta — kannatan silti."}},t={args:{author:"Nimetön",anonymous:!0,timestamp:new Date(Date.now()-2700*1e3).toISOString(),children:"En usko, että meillä on resursseja tähän vielä. Ehkä seuraavalla kerralla."}},e={name:"Vanha kommentti",args:{author:"Pekka V.",anonymous:!1,timestamp:new Date(Date.now()-72*3600*1e3).toISOString(),children:"Kiinnostava kohde. Täytyy miettiä strategiaa."}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Nimetty = () => (
  <CommentEntry
    author="Kaisa K."
    anonymous={false}
    timestamp={new Date(Date.now() - 8 * 60 * 1000).toISOString()}
  >
    Tämä operaatio kuulostaa erittäin riskialttiilta — kannatan silti.
  </CommentEntry>
);
`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Anonyymi = () => (
  <CommentEntry
    author="Nimetön"
    anonymous
    timestamp={new Date(Date.now() - 45 * 60 * 1000).toISOString()}
  >
    En usko, että meillä on resursseja tähän vielä. Ehkä seuraavalla kerralla.
  </CommentEntry>
);
`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Vanha = () => (
  <CommentEntry
    author="Pekka V."
    anonymous={false}
    timestamp={new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString()}
  >
    Kiinnostava kohde. Täytyy miettiä strategiaa.
  </CommentEntry>
);
`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    author: "Kaisa K.",
    anonymous: false,
    timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    children: "Tämä operaatio kuulostaa erittäin riskialttiilta — kannatan silti."
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    author: "Nimetön",
    anonymous: true,
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    children: "En usko, että meillä on resursseja tähän vielä. Ehkä seuraavalla kerralla."
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Vanha kommentti",
  args: {
    author: "Pekka V.",
    anonymous: false,
    timestamp: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    children: "Kiinnostava kohde. Täytyy miettiä strategiaa."
  }
}`,...e.parameters?.docs?.source}}};const c=["Nimetty","Anonyymi","Vanha"];export{t as Anonyymi,a as Nimetty,e as Vanha,c as __namedExportsOrder,l as default};
