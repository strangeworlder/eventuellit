import{j as e}from"./jsx-runtime-u17CrQMm.js";import{B as l}from"./Button-BtuI7zOG.js";import{C as g,c as x}from"./Card-BI01hpMb.js";import{b as j,H as o,a as y}from"./Heading-Blr4uC14.js";import{I as c}from"./Icon-Cor-yAyC.js";import{I as f}from"./Input-ClRJmq83.js";import{S as r}from"./Layout-C3RpJKq_.js";import{L as d}from"./Link-Dk2CcKZG.js";import{N as u}from"./NoticePanel-pTk_eaTU.js";import{T as m}from"./Text-DrkO5D3k.js";import{R as P}from"./iframe-BIqWFfWk.js";import{c as N}from"./utils-Cybe0lA3.js";import{M as S}from"./chunk-LFPYN7LY-Dj2cEN85.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./FieldError-BNdiUCXb.js";import"./FieldLabel-Cxj0SzdE.js";import"./useObscuredGlitch-CeMxNpW3.js";import"./preload-helper-PPVm8Dsz.js";const i=P.forwardRef(({children:s,className:p,theme:h,...k},v)=>e.jsx(j.Provider,{value:1,children:e.jsx("div",{ref:v,"data-theme":h,className:N("flex flex-col items-center justify-center min-h-[80vh] py-12 px-4 bg-[var(--theme-bg)] text-[var(--theme-text)] animate-in fade-in slide-in-from-bottom-8 duration-700",p),...k,children:e.jsx(r,{gap:8,align:"center",className:"w-full max-w-md",children:s})})}));i.displayName="UtilityPage";i.__docgenInfo={description:`Centered viewport layout for utility pages (login, verify, error, etc.).
Sets heading context to h1. Content is vertically and horizontally centered
with a constrained width and entry animation. Use instead of Page + Hero
when the page is a single-purpose interaction, not a content page.

@summary centered utility page layout (login, verify, error); sets h1 context; max-w-md`,methods:[],displayName:"UtilityPage",props:{theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Theme override"}}};const D={title:"Suunnittelujarjestelma/Sivupohjat/UtilityPage",component:i,parameters:{layout:"fullscreen"},decorators:[s=>e.jsx(S,{children:e.jsx(s,{})})],tags:["autodocs"]},t={render:()=>e.jsxs(i,{children:[e.jsx(c,{name:"login",variant:"branded"}),e.jsx(o,{className:"text-center",children:"Kirjaudu sisään"}),e.jsx(g,{variant:"outline",className:"w-full",children:e.jsx(x,{children:e.jsxs(r,{gap:6,children:[e.jsx(f,{label:"Sähköpostiosoite",type:"email",placeholder:"sähköposti@esimerkki.fi"}),e.jsx(l,{children:"Lähetä linkki"})]})})}),e.jsxs(r,{gap:2,align:"center",children:[e.jsx(m,{variant:"caption",className:"text-center",children:"Kirjautuminen käyttää välttämätöntä evästettä istunnon ylläpitämiseksi."}),e.jsx(d,{href:"/",children:"Palaa etusivulle"})]})]})},n={render:()=>e.jsxs(i,{children:[e.jsx(c,{name:"circle-check",variant:"branded"}),e.jsx(o,{className:"text-center",children:"Tarkista sähköpostisi"}),e.jsx(u,{variant:"success",title:"Linkki lähetetty",children:e.jsx(m,{variant:"lead",children:"Jos sähköpostiosoite on järjestelmässämme, olemme lähettäneet sinulle kirjautumislinkin. Tarkista sähköpostisi."})}),e.jsx(d,{href:"/",children:"Palaa etusivulle"})]})},a={render:()=>e.jsxs(i,{children:[e.jsx(c,{name:"alert-triangle",variant:"branded"}),e.jsx(o,{className:"text-center",children:"Jokin meni pieleen"}),e.jsx(u,{variant:"error",title:"Virhe",children:e.jsx(m,{children:"Kirjautumislinkki on virheellinen tai vanhentunut."})}),e.jsx(y,{children:e.jsxs(r,{direction:"row",gap:4,children:[e.jsx(l,{children:"Yritä uudelleen"}),e.jsx(l,{variant:"outline",children:"Palaa etusivulle"})]})})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Kirjautuminen = () => (
  <UtilityPage>
    <Icon name="login" variant="branded" />
    <Heading className="text-center">Kirjaudu sisään</Heading>
    <Card variant="outline" className="w-full">
      <CardContent>
        <Stack gap={6}>
          <Input
            label="Sähköpostiosoite"
            type="email"
            placeholder="sähköposti@esimerkki.fi"
          />
          <Button>Lähetä linkki</Button>
        </Stack>
      </CardContent>
    </Card>
    <Stack gap={2} align="center">
      <Text variant="caption" className="text-center">
        Kirjautuminen käyttää välttämätöntä evästettä istunnon ylläpitämiseksi.
      </Text>
      <Link href="/">Palaa etusivulle</Link>
    </Stack>
  </UtilityPage>
);
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Onnistuminen = () => (
  <UtilityPage>
    <Icon name="circle-check" variant="branded" />
    <Heading className="text-center">Tarkista sähköpostisi</Heading>
    <NoticePanel variant="success" title="Linkki lähetetty">
      <Text variant="lead">
        Jos sähköpostiosoite on järjestelmässämme, olemme lähettäneet sinulle
        kirjautumislinkin. Tarkista sähköpostisi.
      </Text>
    </NoticePanel>
    <Link href="/">Palaa etusivulle</Link>
  </UtilityPage>
);
`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Virhe = () => (
  <UtilityPage>
    <Icon name="alert-triangle" variant="branded" />
    <Heading className="text-center">Jokin meni pieleen</Heading>
    <NoticePanel variant="error" title="Virhe">
      <Text>Kirjautumislinkki on virheellinen tai vanhentunut.</Text>
    </NoticePanel>
    <HeadingLevelProvider>
      <Stack direction="row" gap={4}>
        <Button>Yritä uudelleen</Button>
        <Button variant="outline">Palaa etusivulle</Button>
      </Stack>
    </HeadingLevelProvider>
  </UtilityPage>
);
`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <UtilityPage>\r
      <Icon name="login" variant="branded" />\r
      <Heading className="text-center">Kirjaudu sisään</Heading>\r
      <Card variant="outline" className="w-full">\r
        <CardContent>\r
          <Stack gap={6}>\r
            <Input label="Sähköpostiosoite" type="email" placeholder="sähköposti@esimerkki.fi" />\r
            <Button>Lähetä linkki</Button>\r
          </Stack>\r
        </CardContent>\r
      </Card>\r
      <Stack gap={2} align="center">\r
        <Text variant="caption" className="text-center">\r
          Kirjautuminen käyttää välttämätöntä evästettä istunnon ylläpitämiseksi.\r
        </Text>\r
        <Link href="/">Palaa etusivulle</Link>\r
      </Stack>\r
    </UtilityPage>
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <UtilityPage>\r
      <Icon name="circle-check" variant="branded" />\r
      <Heading className="text-center">Tarkista sähköpostisi</Heading>\r
      <NoticePanel variant="success" title="Linkki lähetetty">\r
        <Text variant="lead">\r
          Jos sähköpostiosoite on järjestelmässämme, olemme lähettäneet sinulle kirjautumislinkin.\r
          Tarkista sähköpostisi.\r
        </Text>\r
      </NoticePanel>\r
      <Link href="/">Palaa etusivulle</Link>\r
    </UtilityPage>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <UtilityPage>\r
      <Icon name="alert-triangle" variant="branded" />\r
      <Heading className="text-center">Jokin meni pieleen</Heading>\r
      <NoticePanel variant="error" title="Virhe">\r
        <Text>Kirjautumislinkki on virheellinen tai vanhentunut.</Text>\r
      </NoticePanel>\r
      <HeadingLevelProvider>\r
        <Stack direction="row" gap={4}>\r
          <Button>Yritä uudelleen</Button>\r
          <Button variant="outline">Palaa etusivulle</Button>\r
        </Stack>\r
      </HeadingLevelProvider>\r
    </UtilityPage>
}`,...a.parameters?.docs?.source}}};const F=["Kirjautuminen","Onnistuminen","Virhe"];export{t as Kirjautuminen,n as Onnistuminen,a as Virhe,F as __namedExportsOrder,D as default};
