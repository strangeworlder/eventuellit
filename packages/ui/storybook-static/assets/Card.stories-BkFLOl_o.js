import{j as e}from"./jsx-runtime-u17CrQMm.js";import{B as h}from"./Button-BtuI7zOG.js";import{C as r,a as n,b as t,c as a,d as p,e as v}from"./Card-BI01hpMb.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Heading-Blr4uC14.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";const K={title:"Suunnittelujarjestelma/Organismit/Card",component:r,parameters:{layout:"centered",docs:{description:{component:'The `Card` component is a flexible container for grouping related content and actions.\r\nIt is built with a subcomponent architecture (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`)\r\nto provide maximum flexibility while maintaining consistent spacing and styling.\r\n\nThe Card\'s `variant` prop controls which **semantic pattern** is used:\r\n- **`surface`** (default): Solid `--theme-primary` background with inverted text. Matches the "Primary Component" pattern from the design system themes.\r\n- **`outline`**: Light bordered surface card with soft border and shadow. For non-semantic grouping.\r\n- **`highlight`**: Theme background with `--theme-accent` text and a thick bottom accent border. Matches the "Accent Notifier" pattern.\r\n- **`callout`**: Left-accented callout block for game mechanics.\r\n\n> **Note:** `Card` is intended for bounded areas of related content (like character stats, rule blocks, or interactive widgets).\r\n> It should **not** be used as a primary page or tab layout wrapper. For main layouts, use semantic HTML tags (`<div>`, `<main>`) with a `<HeadingLevelProvider>`.'}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["surface","outline","highlight","interactive","callout"],description:"Semantic visual style variant of the card."},theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"],description:"Theme context to apply to the card and all nested subcomponents."},iconName:{control:"select",options:[void 0,"sparkles","dice5","rulebook","chevron-left","chevron-right"],description:"Optional icon to render in the CardHeader."},iconVariant:{control:"select",options:["primary","secondary","accent"],description:"The color variant for the icon container."}}},s={args:{className:"w-[350px]",variant:"surface"},render:i=>e.jsxs(r,{...i,children:[e.jsxs(n,{children:[e.jsx(t,{children:"Hahmon tiedot"}),e.jsx(p,{children:"Ominaisuudet ja tila"})]}),e.jsxs(a,{children:[e.jsxs("div",{className:"flex justify-between items-center py-2 border-b border-current/10",children:[e.jsx("span",{className:"font-bold",children:"Voima"}),e.jsx("span",{children:"16 (+3)"})]}),e.jsxs("div",{className:"flex justify-between items-center py-2 border-b border-current/10",children:[e.jsx("span",{className:"font-bold",children:"Ketteryys"}),e.jsx("span",{children:"14 (+2)"})]}),e.jsxs("div",{className:"flex justify-between items-center py-2",children:[e.jsx("span",{className:"font-bold",children:"Kestävyys"}),e.jsx("span",{children:"15 (+2)"})]})]}),e.jsxs(v,{className:"flex justify-between",children:[e.jsx(h,{variant:"outline",children:"Peruuta"}),e.jsx(h,{variant:"solid",children:"Tallenna"})]})]})},d={render:()=>e.jsx("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-6 w-full max-w-4xl",children:["surface","outline","highlight","interactive","callout"].map(i=>e.jsxs(r,{variant:i,children:[e.jsx(n,{children:e.jsx(t,{className:"capitalize",children:i})}),e.jsxs(a,{children:["Tämä kortti käyttää ",e.jsx("strong",{children:i}),"-varianttia."]})]},i))})},o={render:()=>e.jsxs("div",{className:"grid grid-cols-1 mobile:grid-cols-2 gap-4 max-w-xl",children:[e.jsxs(r,{variant:"interactive",className:"cursor-pointer",children:[e.jsxs(n,{children:[e.jsx(t,{children:"Seula"}),e.jsx(p,{children:"Järjestys 1 — Matala jännite"})]}),e.jsx(a,{children:"Kynnyksen kauppasatama ja solmupiste. Vie hiiri päälle."})]}),e.jsxs(r,{variant:"interactive",className:"cursor-pointer",children:[e.jsxs(n,{children:[e.jsx(t,{children:"Kuiskaus"}),e.jsx(p,{children:"Järjestys 10 — Murtunut"})]}),e.jsx(a,{children:"Informaatioverkostojen solmukohta — kaikki kulkee tästä."})]})]})},l={render:()=>e.jsxs("div",{className:"flex flex-col gap-6 w-[350px]",children:[e.jsxs(r,{variant:"outline",children:[e.jsx(n,{children:e.jsx(t,{children:"Oletusvälitys"})}),e.jsx(a,{variant:"default",children:e.jsx("div",{className:"bg-[var(--theme-primary)]/10 h-16 w-full rounded flex items-center justify-center text-sm font-semibold",children:"Oletus"})})]}),e.jsxs(r,{variant:"outline",children:[e.jsx(n,{children:e.jsx(t,{children:"Tiivis välitys"})}),e.jsx(a,{variant:"dense",children:e.jsx("div",{className:"bg-[var(--theme-primary)]/10 h-16 w-full rounded flex items-center justify-center text-sm font-semibold",children:"Tiivis"})})]}),e.jsx(r,{variant:"callout",children:e.jsxs(a,{variant:"rule",children:[e.jsx("strong",{children:"Sääntö:"})," CardContent-variantti ",e.jsx("code",{children:"rule"})," soveltuu peli­mekaniikan korostuksiin — tiheämpi sisäinen välitys, kapiteeli-kirjasintyyli."]})})]})},c={render:()=>e.jsxs(r,{variant:"callout",className:"max-w-xl",children:[e.jsx(n,{children:e.jsx(t,{children:"Kriittinen osuma"})}),e.jsxs(a,{variant:"rule",children:["Kun teet kriittisen osuman, heität hyökkäyksesi vahinkopisteet kahdesti ja lasket ne yhteen. Lisää tähän normaalit modifikaattorit.",e.jsx("br",{}),e.jsx("br",{}),"Kriittinen osuma syntyy, kun hyökkäysheiton tulos on luonnollinen 20."]})]})},m={render:()=>e.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-3 gap-6 w-full max-w-5xl",children:[e.jsxs(r,{iconName:"dice5",iconVariant:"primary",children:[e.jsx(n,{children:e.jsx(t,{children:"Hahmopaja"})}),e.jsx(a,{children:"Ensisijainen kuvake (noppa)"})]}),e.jsxs(r,{iconName:"rulebook",iconVariant:"secondary",children:[e.jsx(n,{children:e.jsx(t,{children:"Sääntökirja"})}),e.jsx(a,{children:"Toissijainen kuvake (kirja)"})]}),e.jsxs(r,{iconName:"sparkles",iconVariant:"accent",children:[e.jsx(n,{children:e.jsx(t,{children:"Uudet ominaisuudet"})}),e.jsx(a,{children:"Korostuskuvake (kipinät)"})]})]})},u={parameters:{layout:"padded"},render:()=>e.jsx("div",{className:"grid grid-cols-1 mobile:grid-cols-2 desktop:grid-cols-3 x-wide:grid-cols-4 gap-4 w-full",children:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"].map((i,C)=>e.jsxs(r,{theme:i,iconName:C%2===0?"dice5":"rulebook",iconVariant:C%3===0?"primary":C%3===1?"secondary":"accent",children:[e.jsxs(n,{children:[e.jsx(t,{children:i}),e.jsx(p,{children:"Theme Example"})]}),e.jsx(a,{children:e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{children:"Progress"}),e.jsx("span",{className:"font-bold",children:"80%"})]}),e.jsx("div",{className:"h-2 w-full bg-current/20 rounded-full overflow-hidden",children:e.jsx("div",{className:"h-full bg-[var(--theme-bg)]",style:{width:"80%"}})})]})}),e.jsx(v,{className:"flex justify-end border-t border-current/10 pt-4 mt-2",children:e.jsx(h,{children:"Action"})})]},i))})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Default = () => (
  <Card className="w-[350px]" variant="surface">
    <CardHeader>
      <CardTitle>Hahmon tiedot</CardTitle>
      <CardDescription>Ominaisuudet ja tila</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="flex justify-between items-center py-2 border-b border-current/10">
        <span className="font-bold">Voima</span>
        <span>16 (+3)</span>
      </div>
      <div className="flex justify-between items-center py-2 border-b border-current/10">
        <span className="font-bold">Ketteryys</span>
        <span>14 (+2)</span>
      </div>
      <div className="flex justify-between items-center py-2">
        <span className="font-bold">Kestävyys</span>
        <span>15 (+2)</span>
      </div>
    </CardContent>
    <CardFooter className="flex justify-between">
      <Button variant="outline">Peruuta</Button>
      <Button variant="solid">Tallenna</Button>
    </CardFooter>
  </Card>
);
`,...s.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const Variants = () => (
  <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6 w-full max-w-4xl">
    {(
      ["surface", "outline", "highlight", "interactive", "callout"] as const
    ).map((variant) => (
      <Card key={variant} variant={variant}>
        <CardHeader>
          <CardTitle className="capitalize">{variant}</CardTitle>
        </CardHeader>
        <CardContent>
          Tämä kortti käyttää <strong>{variant}</strong>-varianttia.
        </CardContent>
      </Card>
    ))}
  </div>
);
`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Interaktiivinen = () => (
  <div className="grid grid-cols-1 mobile:grid-cols-2 gap-4 max-w-xl">
    <Card variant="interactive" className="cursor-pointer">
      <CardHeader>
        <CardTitle>Seula</CardTitle>
        <CardDescription>Järjestys 1 — Matala jännite</CardDescription>
      </CardHeader>
      <CardContent>
        Kynnyksen kauppasatama ja solmupiste. Vie hiiri päälle.
      </CardContent>
    </Card>
    <Card variant="interactive" className="cursor-pointer">
      <CardHeader>
        <CardTitle>Kuiskaus</CardTitle>
        <CardDescription>Järjestys 10 — Murtunut</CardDescription>
      </CardHeader>
      <CardContent>
        Informaatioverkostojen solmukohta — kaikki kulkee tästä.
      </CardContent>
    </Card>
  </div>
);
`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const ContentDensity = () => (
  <div className="flex flex-col gap-6 w-[350px]">
    <Card variant="outline">
      <CardHeader>
        <CardTitle>Oletusvälitys</CardTitle>
      </CardHeader>
      <CardContent variant="default">
        <div className="bg-[var(--theme-primary)]/10 h-16 w-full rounded flex items-center justify-center text-sm font-semibold">
          Oletus
        </div>
      </CardContent>
    </Card>

    <Card variant="outline">
      <CardHeader>
        <CardTitle>Tiivis välitys</CardTitle>
      </CardHeader>
      <CardContent variant="dense">
        <div className="bg-[var(--theme-primary)]/10 h-16 w-full rounded flex items-center justify-center text-sm font-semibold">
          Tiivis
        </div>
      </CardContent>
    </Card>

    <Card variant="callout">
      <CardContent variant="rule">
        <strong>Sääntö:</strong> CardContent-variantti <code>rule</code>{" "}
        soveltuu peli&shy;mekaniikan korostuksiin — tiheämpi sisäinen välitys,
        kapiteeli-kirjasintyyli.
      </CardContent>
    </Card>
  </div>
);
`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const RuleBlock = () => (
  <Card variant="callout" className="max-w-xl">
    <CardHeader>
      <CardTitle>Kriittinen osuma</CardTitle>
    </CardHeader>
    <CardContent variant="rule">
      Kun teet kriittisen osuman, heität hyökkäyksesi vahinkopisteet kahdesti ja
      lasket ne yhteen. Lisää tähän normaalit modifikaattorit.
      <br />
      <br />
      Kriittinen osuma syntyy, kun hyökkäysheiton tulos on luonnollinen 20.
    </CardContent>
  </Card>
);
`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const Icons = () => (
  <div className="grid grid-cols-1 tablet:grid-cols-3 gap-6 w-full max-w-5xl">
    <Card iconName="dice5" iconVariant="primary">
      <CardHeader>
        <CardTitle>Hahmopaja</CardTitle>
      </CardHeader>
      <CardContent>Ensisijainen kuvake (noppa)</CardContent>
    </Card>

    <Card iconName="rulebook" iconVariant="secondary">
      <CardHeader>
        <CardTitle>Sääntökirja</CardTitle>
      </CardHeader>
      <CardContent>Toissijainen kuvake (kirja)</CardContent>
    </Card>

    <Card iconName="sparkles" iconVariant="accent">
      <CardHeader>
        <CardTitle>Uudet ominaisuudet</CardTitle>
      </CardHeader>
      <CardContent>Korostuskuvake (kipinät)</CardContent>
    </Card>
  </div>
);
`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const Themes = () => (
  <div className="grid grid-cols-1 mobile:grid-cols-2 desktop:grid-cols-3 x-wide:grid-cols-4 gap-4 w-full">
    {(
      [
        "base",
        "inverted",
        "primary-light",
        "primary-dark",
        "secondary-light",
        "secondary-dark",
        "accent-light",
        "accent-dark",
      ] as const
    ).map((theme, idx) => (
      <Card
        key={theme}
        theme={theme}
        iconName={idx % 2 === 0 ? "dice5" : "rulebook"}
        iconVariant={
          idx % 3 === 0 ? "primary" : idx % 3 === 1 ? "secondary" : "accent"
        }
      >
        <CardHeader>
          <CardTitle>{theme}</CardTitle>
          <CardDescription>Theme Example</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span className="font-bold">80%</span>
            </div>
            <div className="h-2 w-full bg-current/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--theme-bg)]"
                style={{ width: "80%" }}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end border-t border-current/10 pt-4 mt-2">
          <Button>Action</Button>
        </CardFooter>
      </Card>
    ))}
  </div>
);
`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    className: "w-[350px]",
    variant: "surface"
  },
  render: args => <Card {...args}>\r
      <CardHeader>\r
        <CardTitle>Hahmon tiedot</CardTitle>\r
        <CardDescription>Ominaisuudet ja tila</CardDescription>\r
      </CardHeader>\r
      <CardContent>\r
        <div className="flex justify-between items-center py-2 border-b border-current/10">\r
          <span className="font-bold">Voima</span>\r
          <span>16 (+3)</span>\r
        </div>\r
        <div className="flex justify-between items-center py-2 border-b border-current/10">\r
          <span className="font-bold">Ketteryys</span>\r
          <span>14 (+2)</span>\r
        </div>\r
        <div className="flex justify-between items-center py-2">\r
          <span className="font-bold">Kestävyys</span>\r
          <span>15 (+2)</span>\r
        </div>\r
      </CardContent>\r
      <CardFooter className="flex justify-between">\r
        <Button variant="outline">Peruuta</Button>\r
        <Button variant="solid">Tallenna</Button>\r
      </CardFooter>\r
    </Card>
}`,...s.parameters?.docs?.source},description:{story:'The default Card uses the **primary** variant: a solid `--theme-primary` background\r\nwith inverted text, matching the "Primary Component" pattern from the design system themes.',...s.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6 w-full max-w-4xl">\r
      {(["surface", "outline", "highlight", "interactive", "callout"] as const).map(variant => <Card key={variant} variant={variant}>\r
          <CardHeader>\r
            <CardTitle className="capitalize">{variant}</CardTitle>\r
          </CardHeader>\r
          <CardContent>\r
            Tämä kortti käyttää <strong>{variant}</strong>-varianttia.\r
          </CardContent>\r
        </Card>)}\r
    </div>
}`,...d.parameters?.docs?.source},description:{story:`All semantic visual variants. Each matches a distinct design system pattern:\r
- **Primary**: Solid fill, inverted text — for primary actions and content.\r
- **Outline**: Soft bordered surface — for non-semantic grouping.\r
- **Accent**: Bottom accent border — for highlights, notifications, active states.\r
- **Rule**: Left-accented callout — for game mechanics and rules.`,...d.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 mobile:grid-cols-2 gap-4 max-w-xl">\r
      <Card variant="interactive" className="cursor-pointer">\r
        <CardHeader>\r
          <CardTitle>Seula</CardTitle>\r
          <CardDescription>Järjestys 1 — Matala jännite</CardDescription>\r
        </CardHeader>\r
        <CardContent>Kynnyksen kauppasatama ja solmupiste. Vie hiiri päälle.</CardContent>\r
      </Card>\r
      <Card variant="interactive" className="cursor-pointer">\r
        <CardHeader>\r
          <CardTitle>Kuiskaus</CardTitle>\r
          <CardDescription>Järjestys 10 — Murtunut</CardDescription>\r
        </CardHeader>\r
        <CardContent>Informaatioverkostojen solmukohta — kaikki kulkee tästä.</CardContent>\r
      </Card>\r
    </div>
}`,...o.parameters?.docs?.source},description:{story:`Interaktiivinen kortti reagoi hover- ja klikkaustilaan kohoamalla ja hehkumalla.\r
Käytä tätä varianttia navigoitavissa sisältökorteissa, kuten asemalistauksissa.`,...o.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-6 w-[350px]">\r
      <Card variant="outline">\r
        <CardHeader>\r
          <CardTitle>Oletusvälitys</CardTitle>\r
        </CardHeader>\r
        <CardContent variant="default">\r
          <div className="bg-[var(--theme-primary)]/10 h-16 w-full rounded flex items-center justify-center text-sm font-semibold">\r
            Oletus\r
          </div>\r
        </CardContent>\r
      </Card>\r
\r
      <Card variant="outline">\r
        <CardHeader>\r
          <CardTitle>Tiivis välitys</CardTitle>\r
        </CardHeader>\r
        <CardContent variant="dense">\r
          <div className="bg-[var(--theme-primary)]/10 h-16 w-full rounded flex items-center justify-center text-sm font-semibold">\r
            Tiivis\r
          </div>\r
        </CardContent>\r
      </Card>\r
\r
      <Card variant="callout">\r
        <CardContent variant="rule">\r
          <strong>Sääntö:</strong> CardContent-variantti <code>rule</code> soveltuu\r
          peli&shy;mekaniikan korostuksiin — tiheämpi sisäinen välitys, kapiteeli-kirjasintyyli.\r
        </CardContent>\r
      </Card>\r
    </div>
}`,...l.parameters?.docs?.source},description:{story:"Demonstrates the different density options available for `CardContent`.",...l.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Card variant="callout" className="max-w-xl">\r
      <CardHeader>\r
        <CardTitle>Kriittinen osuma</CardTitle>\r
      </CardHeader>\r
      <CardContent variant="rule">\r
        Kun teet kriittisen osuman, heität hyökkäyksesi vahinkopisteet kahdesti ja lasket ne yhteen.\r
        Lisää tähän normaalit modifikaattorit.\r
        <br />\r
        <br />\r
        Kriittinen osuma syntyy, kun hyökkäysheiton tulos on luonnollinen 20.\r
      </CardContent>\r
    </Card>
}`,...c.parameters?.docs?.source},description:{story:"The 'rule' variant is specifically tailored for presenting game mechanics or important callouts.\r\nBy using the 'rule' variant on `Card` and `CardContent`, we get a highly stylized block.",...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-3 gap-6 w-full max-w-5xl">\r
      <Card iconName="dice5" iconVariant="primary">\r
        <CardHeader>\r
          <CardTitle>Hahmopaja</CardTitle>\r
        </CardHeader>\r
        <CardContent>Ensisijainen kuvake (noppa)</CardContent>\r
      </Card>\r
\r
      <Card iconName="rulebook" iconVariant="secondary">\r
        <CardHeader>\r
          <CardTitle>Sääntökirja</CardTitle>\r
        </CardHeader>\r
        <CardContent>Toissijainen kuvake (kirja)</CardContent>\r
      </Card>\r
\r
      <Card iconName="sparkles" iconVariant="accent">\r
        <CardHeader>\r
          <CardTitle>Uudet ominaisuudet</CardTitle>\r
        </CardHeader>\r
        <CardContent>Korostuskuvake (kipinät)</CardContent>\r
      </Card>\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:"Demonstrates the built-in icon support. Icons automatically scale on hover\r\nand adapt their colors based on the `iconVariant` and current theme.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "padded"
  },
  render: () => <div className="grid grid-cols-1 mobile:grid-cols-2 desktop:grid-cols-3 x-wide:grid-cols-4 gap-4 w-full">\r
      {(["base", "inverted", "primary-light", "primary-dark", "secondary-light", "secondary-dark", "accent-light", "accent-dark"] as const).map((theme, idx) => <Card key={theme} theme={theme} iconName={idx % 2 === 0 ? "dice5" : "rulebook"} iconVariant={idx % 3 === 0 ? "primary" : idx % 3 === 1 ? "secondary" : "accent"}>\r
          <CardHeader>\r
            <CardTitle>{theme}</CardTitle>\r
            <CardDescription>Theme Example</CardDescription>\r
          </CardHeader>\r
          <CardContent>\r
            <div className="space-y-2">\r
              <div className="flex justify-between text-sm">\r
                <span>Progress</span>\r
                <span className="font-bold">80%</span>\r
              </div>\r
              <div className="h-2 w-full bg-current/20 rounded-full overflow-hidden">\r
                <div className="h-full bg-[var(--theme-bg)]" style={{
              width: "80%"
            }} />\r
              </div>\r
            </div>\r
          </CardContent>\r
          <CardFooter className="flex justify-end border-t border-current/10 pt-4 mt-2">\r
            <Button>Action</Button>\r
          </CardFooter>\r
        </Card>)}\r
    </div>
}`,...u.parameters?.docs?.source},description:{story:"Cards can be themed via `data-theme` using the `theme` prop.\r\nThis changes the CSS variables used within the Card, automatically recoloring text, borders, backgrounds, and shadows.\r\nNotice how each Card adapts its primary variant to the theme's primary color.",...u.parameters?.docs?.description}}};const S=["Default","Variants","Interaktiivinen","ContentDensity","RuleBlock","Icons","Themes"];export{l as ContentDensity,s as Default,m as Icons,o as Interaktiivinen,c as RuleBlock,u as Themes,d as Variants,S as __namedExportsOrder,K as default};
