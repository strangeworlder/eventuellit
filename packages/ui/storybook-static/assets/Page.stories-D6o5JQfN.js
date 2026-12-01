import{j as e}from"./jsx-runtime-u17CrQMm.js";import{C as m,a as f,b as P,c as p}from"./Card-BI01hpMb.js";import{b as j,a as x,H as y}from"./Heading-Blr4uC14.js";import{H as g}from"./Hero-DQxfsi8j.js";import{R as v}from"./iframe-BIqWFfWk.js";import{c as h}from"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./ImageElement-DcJQzXAi.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";import"./Button-BtuI7zOG.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Text-DrkO5D3k.js";import"./preload-helper-PPVm8Dsz.js";const s=v.forwardRef(({children:d,className:o,theme:l,...c},u)=>e.jsx(j.Provider,{value:1,children:e.jsx("div",{ref:u,"data-theme":l,className:h("w-full max-w-[1280px] mx-auto animate-in fade-in duration-500 bg-[var(--theme-bg)] text-[var(--theme-text)]",o),...c,children:d})}));s.displayName="Page";const r=v.forwardRef(({children:d,className:o,...l},c)=>e.jsx("div",{ref:c,className:h("px-4 tablet:px-0 pt-6 tablet:pt-8 space-y-8 pb-16 animate-in fade-in duration-500",o),...l,children:d}));r.displayName="PageBody";const k=v.forwardRef(({children:d,sticky:o,className:l,...c},u)=>e.jsx("aside",{ref:u,className:h("space-y-8 pt-6",o&&"desktop:sticky desktop:top-0 desktop:self-start",l),...c,children:d}));k.displayName="PageAside";s.__docgenInfo={description:"Top-level content wrapper for each tab view. Sets max-width (1280px), centres content,\nand resets the heading level context to h1. Always use as the outermost content container\ninside `TabsContent` from the `Tabs` component. Compose with PageBody and PageAside for two-column layouts.\n\n@summary outermost content container inside TabsContent (Tabs); compose with PageBody and PageAside",methods:[],displayName:"Page",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};r.__docgenInfo={description:"PageBody provides standardized padding, spacing, and fade-in animation for\nthe main content area below Hero within a Page. Use this instead of manually\napplying `px-4 space-y-8 animate-in fade-in` on wrapper divs.",methods:[],displayName:"PageBody",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};k.__docgenInfo={description:`PageAside is a semantic sidebar companion to PageBody.
Place it as a sibling to the main content inside a PageBody grid.

@example
\`\`\`tsx
<PageBody className="grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8">
  <div>...main content...</div>
  <PageAside sticky>...sidebar content...</PageAside>
</PageBody>
\`\`\``,methods:[],displayName:"PageAside",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},sticky:{required:!1,tsType:{name:"boolean"},description:"When true, sticks to the top on desktop so it stays in view while scrolling"}}};const q={title:"Suunnittelujarjestelma/Sivupohjat/Page",component:s,parameters:{layout:"fullscreen"},tags:["autodocs"]},a={render:()=>e.jsxs("div",{className:"min-h-screen bg-background text-text flex flex-col justify-start",children:[e.jsx("div",{className:"w-full h-16 border-b border-primary/20 bg-background/50 flex items-center px-4 mb-4",children:"Header Navigation Simulation"}),e.jsxs(s,{children:[e.jsx(g,{title:"Sivun otsikko",description:"Lyhyt kuvaus sivun sisällöstä."}),e.jsx(r,{children:e.jsx("p",{className:"text-text/90 leading-relaxed max-w-3xl",children:"This component enforces a minimum width of 95vw, maximum width of 1280px, and 100% relative width with consistent padding. It's designed to live snugly within TabsContent containers across the different microfrontends."})})]})]})},n={render:()=>e.jsx("div",{className:"min-h-screen bg-background text-text",children:e.jsxs(s,{children:[e.jsx(g,{title:"Maailman Historiaa",description:"Tutki kampanjan maailmaa, sijainteja ja hahmoja."}),e.jsx(r,{children:e.jsxs(x,{children:[e.jsxs("section",{className:"space-y-4",children:[e.jsx(y,{children:"Ensimmäinen osio"}),e.jsx("p",{className:"text-text/80 leading-relaxed",children:"PageBody huolehtii vaakasuuntaisesta täytteestä, pystysuuntaisesta tilasta osioiden välillä ja sisääntuloanimaatiosta automaattisesti."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx(y,{children:"Toinen osio"}),e.jsx("p",{className:"text-text/80 leading-relaxed",children:"Ei tarvita manuaalista px-4, space-y-8 tai animate-in fade-in -luokkia. PageBody tarjoaa ne kaikki valmiina."})]})]})})]})})},t={render:()=>e.jsx("div",{className:"min-h-screen bg-background text-text",children:e.jsxs(s,{children:[e.jsx(g,{title:"Korttinäkymä"}),e.jsxs(r,{children:[e.jsxs(m,{variant:"surface",children:[e.jsx(f,{children:e.jsx(P,{children:"Top Section"})}),e.jsx(p,{children:"Important introductory info."})]}),e.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-6",children:[e.jsx(m,{variant:"outline",children:e.jsx(p,{className:"h-48 flex items-center justify-center",children:"Grid Item 1"})}),e.jsx(m,{variant:"outline",children:e.jsx(p,{className:"h-48 flex items-center justify-center",children:"Grid Item 2"})}),e.jsx(m,{variant:"outline",children:e.jsx(p,{className:"h-48 flex items-center justify-center",children:"Grid Item 3"})})]})]})]})})},i={render:()=>e.jsx("div",{className:"min-h-screen bg-background text-text",children:e.jsxs(s,{children:[e.jsx(g,{title:"Artikkeli sivupalkin kanssa",description:"Hero pysyy täysleveänä. PageAside pysyy mountattuna navigoinnin yli."}),e.jsxs(r,{className:"grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8",children:[e.jsx(x,{children:e.jsxs("div",{className:"space-y-6",children:[e.jsx(y,{children:"Pääsisältö"}),e.jsx("p",{className:"text-text/80 leading-relaxed",children:"Tämä sarake sisältää artikkelin pääsisällön. Se uudelleenmountautuu navigoinnin yhteydessä, mikä mahdollistaa sisääntuloanimaatiot."}),e.jsx("p",{className:"text-text/80 leading-relaxed",children:"PageBody-gridi luo kaksi saraketta desktop-koossa: 2fr vasemmalle ja 1fr oikealle. Mobiilissa sarakkeet pinotaan."})]})}),e.jsx(k,{sticky:!0,children:e.jsx(x,{children:e.jsxs(m,{variant:"outline",children:[e.jsx(f,{children:e.jsx(P,{children:"Sivupalkki"})}),e.jsx(p,{children:e.jsx("p",{className:"text-sm leading-relaxed",children:"PageAside on semanttinen aside-elementti. Sticky-prop pitää sen näkyvissä vierittäessä desktop-koossa."})})]})})})]})]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Default = () => (
  <div className="min-h-screen bg-background text-text flex flex-col justify-start">
    <div className="w-full h-16 border-b border-primary/20 bg-background/50 flex items-center px-4 mb-4">
      Header Navigation Simulation
    </div>
    <Page>
      <Hero
        title="Sivun otsikko"
        description="Lyhyt kuvaus sivun sisällöstä."
      />
      <PageBody>
        <p className="text-text/90 leading-relaxed max-w-3xl">
          This component enforces a minimum width of 95vw, maximum width of
          1280px, and 100% relative width with consistent padding. It's designed
          to live snugly within TabsContent containers across the different
          microfrontends.
        </p>
      </PageBody>
    </Page>
  </div>
);
`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const WithHeroAndBody = () => (
  <div className="min-h-screen bg-background text-text">
    <Page>
      <Hero
        title="Maailman Historiaa"
        description="Tutki kampanjan maailmaa, sijainteja ja hahmoja."
      />
      <PageBody>
        <HeadingLevelProvider>
          <section className="space-y-4">
            <Heading>Ensimmäinen osio</Heading>
            <p className="text-text/80 leading-relaxed">
              PageBody huolehtii vaakasuuntaisesta täytteestä, pystysuuntaisesta
              tilasta osioiden välillä ja sisääntuloanimaatiosta
              automaattisesti.
            </p>
          </section>

          <section className="space-y-4">
            <Heading>Toinen osio</Heading>
            <p className="text-text/80 leading-relaxed">
              Ei tarvita manuaalista px-4, space-y-8 tai animate-in fade-in
              -luokkia. PageBody tarjoaa ne kaikki valmiina.
            </p>
          </section>
        </HeadingLevelProvider>
      </PageBody>
    </Page>
  </div>
);
`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const WithStackedContent = () => (
  <div className="min-h-screen bg-background text-text">
    <Page>
      <Hero title="Korttinäkymä" />
      <PageBody>
        <Card variant="surface">
          <CardHeader>
            <CardTitle>Top Section</CardTitle>
          </CardHeader>
          <CardContent>Important introductory info.</CardContent>
        </Card>

        <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-6">
          <Card variant="outline">
            <CardContent className="h-48 flex items-center justify-center">
              Grid Item 1
            </CardContent>
          </Card>
          <Card variant="outline">
            <CardContent className="h-48 flex items-center justify-center">
              Grid Item 2
            </CardContent>
          </Card>
          <Card variant="outline">
            <CardContent className="h-48 flex items-center justify-center">
              Grid Item 3
            </CardContent>
          </Card>
        </div>
      </PageBody>
    </Page>
  </div>
);
`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const WithPageAside = () => (
  <div className="min-h-screen bg-background text-text">
    <Page>
      <Hero
        title="Artikkeli sivupalkin kanssa"
        description="Hero pysyy täysleveänä. PageAside pysyy mountattuna navigoinnin yli."
      />
      <PageBody className="grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8">
        <HeadingLevelProvider>
          <div className="space-y-6">
            <Heading>Pääsisältö</Heading>
            <p className="text-text/80 leading-relaxed">
              Tämä sarake sisältää artikkelin pääsisällön. Se
              uudelleenmountautuu navigoinnin yhteydessä, mikä mahdollistaa
              sisääntuloanimaatiot.
            </p>
            <p className="text-text/80 leading-relaxed">
              PageBody-gridi luo kaksi saraketta desktop-koossa: 2fr vasemmalle
              ja 1fr oikealle. Mobiilissa sarakkeet pinotaan.
            </p>
          </div>
        </HeadingLevelProvider>

        <PageAside sticky>
          <HeadingLevelProvider>
            <Card variant="outline">
              <CardHeader>
                <CardTitle>Sivupalkki</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">
                  PageAside on semanttinen aside-elementti. Sticky-prop pitää
                  sen näkyvissä vierittäessä desktop-koossa.
                </p>
              </CardContent>
            </Card>
          </HeadingLevelProvider>
        </PageAside>
      </PageBody>
    </Page>
  </div>
);
`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div className="min-h-screen bg-background text-text flex flex-col justify-start">\r
      <div className="w-full h-16 border-b border-primary/20 bg-background/50 flex items-center px-4 mb-4">\r
        Header Navigation Simulation\r
      </div>\r
      <Page>\r
        <Hero title="Sivun otsikko" description="Lyhyt kuvaus sivun sisällöstä." />\r
        <PageBody>\r
          <p className="text-text/90 leading-relaxed max-w-3xl">\r
            This component enforces a minimum width of 95vw, maximum width of 1280px, and 100%\r
            relative width with consistent padding. It's designed to live snugly within TabsContent\r
            containers across the different microfrontends.\r
          </p>\r
        </PageBody>\r
      </Page>\r
    </div>
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div className="min-h-screen bg-background text-text">\r
      <Page>\r
        <Hero title="Maailman Historiaa" description="Tutki kampanjan maailmaa, sijainteja ja hahmoja." />\r
        <PageBody>\r
          <HeadingLevelProvider>\r
            <section className="space-y-4">\r
              <Heading>Ensimmäinen osio</Heading>\r
              <p className="text-text/80 leading-relaxed">\r
                PageBody huolehtii vaakasuuntaisesta täytteestä, pystysuuntaisesta tilasta osioiden\r
                välillä ja sisääntuloanimaatiosta automaattisesti.\r
              </p>\r
            </section>\r
\r
            <section className="space-y-4">\r
              <Heading>Toinen osio</Heading>\r
              <p className="text-text/80 leading-relaxed">\r
                Ei tarvita manuaalista px-4, space-y-8 tai animate-in fade-in -luokkia. PageBody\r
                tarjoaa ne kaikki valmiina.\r
              </p>\r
            </section>\r
          </HeadingLevelProvider>\r
        </PageBody>\r
      </Page>\r
    </div>
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div className="min-h-screen bg-background text-text">\r
      <Page>\r
        <Hero title="Korttinäkymä" />\r
        <PageBody>\r
          <Card variant="surface">\r
            <CardHeader>\r
              <CardTitle>Top Section</CardTitle>\r
            </CardHeader>\r
            <CardContent>Important introductory info.</CardContent>\r
          </Card>\r
\r
          <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-6">\r
            <Card variant="outline">\r
              <CardContent className="h-48 flex items-center justify-center">\r
                Grid Item 1\r
              </CardContent>\r
            </Card>\r
            <Card variant="outline">\r
              <CardContent className="h-48 flex items-center justify-center">\r
                Grid Item 2\r
              </CardContent>\r
            </Card>\r
            <Card variant="outline">\r
              <CardContent className="h-48 flex items-center justify-center">\r
                Grid Item 3\r
              </CardContent>\r
            </Card>\r
          </div>\r
        </PageBody>\r
      </Page>\r
    </div>
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="min-h-screen bg-background text-text">\r
      <Page>\r
        <Hero title="Artikkeli sivupalkin kanssa" description="Hero pysyy täysleveänä. PageAside pysyy mountattuna navigoinnin yli." />\r
        <PageBody className="grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8">\r
          <HeadingLevelProvider>\r
            <div className="space-y-6">\r
              <Heading>Pääsisältö</Heading>\r
              <p className="text-text/80 leading-relaxed">\r
                Tämä sarake sisältää artikkelin pääsisällön. Se uudelleenmountautuu navigoinnin\r
                yhteydessä, mikä mahdollistaa sisääntuloanimaatiot.\r
              </p>\r
              <p className="text-text/80 leading-relaxed">\r
                PageBody-gridi luo kaksi saraketta desktop-koossa: 2fr vasemmalle ja 1fr oikealle.\r
                Mobiilissa sarakkeet pinotaan.\r
              </p>\r
            </div>\r
          </HeadingLevelProvider>\r
\r
          <PageAside sticky>\r
            <HeadingLevelProvider>\r
              <Card variant="outline">\r
                <CardHeader>\r
                  <CardTitle>Sivupalkki</CardTitle>\r
                </CardHeader>\r
                <CardContent>\r
                  <p className="text-sm leading-relaxed">\r
                    PageAside on semanttinen aside-elementti. Sticky-prop pitää sen näkyvissä\r
                    vierittäessä desktop-koossa.\r
                  </p>\r
                </CardContent>\r
              </Card>\r
            </HeadingLevelProvider>\r
          </PageAside>\r
        </PageBody>\r
      </Page>\r
    </div>
}`,...i.parameters?.docs?.source}}};const D=["Default","WithHeroAndBody","WithStackedContent","WithPageAside"];export{a as Default,n as WithHeroAndBody,i as WithPageAside,t as WithStackedContent,D as __namedExportsOrder,q as default};
