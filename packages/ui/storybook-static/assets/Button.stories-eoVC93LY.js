import{j as a}from"./jsx-runtime-u17CrQMm.js";import{B as e}from"./Button-BtuI7zOG.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";const V={title:"Suunnittelujarjestelma/Atomit/Button",component:e,parameters:{layout:"centered"},tags:["autodocs"]},n={args:{variant:"solid",children:"Hyökkää"}},t={args:{variant:"outline",children:"Puolusta"}},s={args:{variant:"danger",children:"Tuhoa"}},r={args:{variant:"ghost-subtle",children:"Peruuta"}},i={args:{variant:"ghost-subtle",size:"nav",justify:"start",children:"Sääntökirja"},parameters:{layout:"padded"},decorators:[N=>a.jsx("div",{className:"w-64 bg-background border border-border p-2 rounded-md",children:a.jsx(N,{})})]},o={name:"Ei käytössä (primary)",args:{variant:"solid",disabled:!0,children:"Ei käytössä"}},d={name:"Ei käytössä (secondary)",args:{variant:"outline",disabled:!0,children:"Ei käytössä"}},l={name:"Ei käytössä (danger)",args:{variant:"danger",disabled:!0,children:"Ei käytössä"}},c={name:"Ei käytössä (ghost-secondary)",args:{variant:"ghost-subtle",disabled:!0,children:"Ei käytössä"}},u={name:"Piilotettu",args:{obscured:!0,children:"Lähetä raportti"}},m={name:"Tiivis (GM-työkalut)",render:()=>a.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[a.jsx(e,{size:"compact",variant:"solid",children:"Tallenna"}),a.jsx(e,{size:"compact",variant:"outline",children:"Peruuta"}),a.jsx(e,{size:"compact",variant:"danger",children:"Poista"}),a.jsx(e,{size:"compact",variant:"ghost-subtle",children:"Lisää"})]})},p={name:"Tiivis vs. oletus",tags:["!manifest"],render:()=>a.jsxs("div",{className:"flex flex-col gap-4",children:[a.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[a.jsx(e,{size:"default",variant:"solid",children:"Oletus"}),a.jsx(e,{size:"sm",variant:"solid",children:"Pieni"}),a.jsx(e,{size:"compact",variant:"solid",children:"Tiivis"})]}),a.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[a.jsx(e,{size:"default",variant:"outline",children:"Oletus"}),a.jsx(e,{size:"sm",variant:"outline",children:"Pieni"}),a.jsx(e,{size:"compact",variant:"outline",children:"Tiivis"})]})]})},v={name:"Piilotettu (koot)",tags:["!manifest"],render:()=>a.jsxs("div",{className:"flex flex-wrap items-end gap-4",children:[a.jsx(e,{obscured:!0,size:"sm",children:"Pieni"}),a.jsx(e,{obscured:!0,size:"default",children:"Oletus"}),a.jsx(e,{obscured:!0,size:"lg",children:"Suuri painike"})]})},g={name:"Monirivi",render:()=>a.jsxs("div",{className:"flex flex-col gap-6 max-w-xs",children:[a.jsx(e,{children:"Lyhyt teksti"}),a.jsx(e,{children:"Pidempi teksti joka menee kahdelle riville tässä painikkeessa"}),a.jsx(e,{size:"sm",children:"Pieni painike jolla on pitkä teksti monella rivillä esimerkkinä"}),a.jsx(e,{size:"lg",children:"Suuri painike jossa on erityisen pitkä teksti joka vaatii useamman rivin näytöllä"})]})},x={name:"Monirivi (kaikki variantit)",tags:["!manifest"],render:()=>a.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-4 max-w-2xl",children:[a.jsx(e,{variant:"solid",children:"Ensisijainen painike jonka teksti on pitkä ja menee monelle riville"}),a.jsx(e,{variant:"outline",children:"Toissijainen painike jonka teksti on pitkä ja menee monelle riville"}),a.jsx(e,{variant:"danger",children:"Vaarapainike jonka teksti on pitkä ja menee monelle riville"}),a.jsx(e,{variant:"ghost-subtle",children:"Haamupainike jonka teksti on pitkä ja menee monelle riville"})]})},h={name:"Ladataan (primary)",args:{variant:"solid",loading:!0,loadingMessage:"Tallennus on kaynnissa, odota hetki",children:"Tallennetaan..."}},k={name:"Ladataan (secondary)",args:{variant:"outline",loading:!0,children:"Ladataan..."}},B={name:"Ladataan (danger)",args:{variant:"danger",loading:!0,loadingMessage:"Poisto on kaynnissa, odota hetki",children:"Poistetaan..."}},j={name:"Ladataan (suuri)",args:{variant:"solid",size:"lg",loading:!0,children:"Tallennetaan hahmoa..."}},b={name:"Kaikki tilat",tags:["!manifest"],render:()=>a.jsxs("div",{className:"flex flex-col gap-8",children:[a.jsxs("div",{className:"space-y-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50",children:"Oletus"}),a.jsxs("div",{className:"flex flex-wrap gap-4",children:[a.jsx(e,{variant:"solid",children:"Ensisijainen"}),a.jsx(e,{variant:"outline",children:"Toissijainen"}),a.jsx(e,{variant:"danger",children:"Vaara"}),a.jsx(e,{variant:"ghost-subtle",children:"Haamu"})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50",children:"Ei käytössä"}),a.jsxs("div",{className:"flex flex-wrap gap-4",children:[a.jsx(e,{variant:"solid",disabled:!0,children:"Ensisijainen"}),a.jsx(e,{variant:"outline",disabled:!0,children:"Toissijainen"}),a.jsx(e,{variant:"danger",disabled:!0,children:"Vaara"}),a.jsx(e,{variant:"ghost-subtle",disabled:!0,children:"Haamu"})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50",children:"Ladataan"}),a.jsxs("div",{className:"flex flex-wrap gap-4",children:[a.jsx(e,{variant:"solid",loading:!0,children:"Ensisijainen"}),a.jsx(e,{variant:"outline",loading:!0,children:"Toissijainen"}),a.jsx(e,{variant:"danger",loading:!0,children:"Vaara"}),a.jsx(e,{variant:"ghost-subtle",loading:!0,children:"Haamu"})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50",children:"Piilotettu"}),a.jsxs("div",{className:"flex flex-wrap gap-4",children:[a.jsx(e,{variant:"solid",obscured:!0,children:"Ensisijainen"}),a.jsx(e,{variant:"outline",obscured:!0,children:"Toissijainen"}),a.jsx(e,{variant:"danger",obscured:!0,children:"Vaara"}),a.jsx(e,{variant:"ghost-subtle",obscured:!0,children:"Haamu"})]})]})]})},y={name:"Vaara (monikanavainen vihje)",render:()=>a.jsxs("div",{className:"flex flex-col gap-4",children:[a.jsx("p",{className:"text-sm opacity-80 max-w-[48ch]",children:"Vaarapainikkeessa on varoitusikoni, valaistu reunaviiste ja erottuva huomioväri, jotta merkitys ei perustu pelkkään väriin."}),a.jsxs("div",{className:"flex flex-wrap gap-4",children:[a.jsx(e,{variant:"solid",children:"Tallenna"}),a.jsx(e,{variant:"outline",children:"Peruuta"}),a.jsx(e,{variant:"danger",children:"Poista hahmo"}),a.jsx(e,{variant:"danger",loading:!0,loadingMessage:"Poisto on kaynnissa, odota hetki",children:"Poistetaan..."})]})]})},f={name:"Latausvihje teemoissa",tags:["!manifest"],parameters:{layout:"padded"},render:()=>a.jsx("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-4",children:["base","inverted","secondary-dark","accent-dark"].map(N=>a.jsxs("div",{"data-theme":N,className:"rounded-xl border border-[var(--theme-secondary)]/30 p-4 space-y-3 bg-[var(--theme-bg)] text-[var(--theme-text)]",children:[a.jsx("p",{className:"text-xs uppercase tracking-widest opacity-70",children:N}),a.jsx(e,{theme:N,variant:"danger",loading:!0,loadingMessage:"Toiminto on kaynnissa, odota hetki",children:"Kriittinen toiminto"})]},N))})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Primary = () => <Button variant="solid">Hyökkää</Button>;
`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Secondary = () => <Button variant="outline">Puolusta</Button>;
`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Danger = () => <Button variant="danger">Tuhoa</Button>;
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const GhostSecondary = () => <Button variant="ghost-subtle">Peruuta</Button>;
`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const NavButton = () => (
  <Button variant="ghost-subtle" size="nav" justify="start">
    Sääntökirja
  </Button>
);
`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const DisabledPrimary = () => (
  <Button variant="solid" disabled>
    Ei käytössä
  </Button>
);
`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const DisabledSecondary = () => (
  <Button variant="outline" disabled>
    Ei käytössä
  </Button>
);
`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const DisabledDanger = () => (
  <Button variant="danger" disabled>
    Ei käytössä
  </Button>
);
`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const DisabledGhostSecondary = () => (
  <Button variant="ghost-subtle" disabled>
    Ei käytössä
  </Button>
);
`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const Obscured = () => <Button obscured>Lähetä raportti</Button>;
`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const CompactSize = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button size="compact" variant="solid">
      Tallenna
    </Button>
    <Button size="compact" variant="outline">
      Peruuta
    </Button>
    <Button size="compact" variant="danger">
      Poista
    </Button>
    <Button size="compact" variant="ghost-subtle">
      Lisää
    </Button>
  </div>
);
`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const CompactVsDefault = () => (
  <div className="flex flex-col gap-4">
    <div className="flex flex-wrap items-center gap-3">
      <Button size="default" variant="solid">
        Oletus
      </Button>
      <Button size="sm" variant="solid">
        Pieni
      </Button>
      <Button size="compact" variant="solid">
        Tiivis
      </Button>
    </div>
    <div className="flex flex-wrap items-center gap-3">
      <Button size="default" variant="outline">
        Oletus
      </Button>
      <Button size="sm" variant="outline">
        Pieni
      </Button>
      <Button size="compact" variant="outline">
        Tiivis
      </Button>
    </div>
  </div>
);
`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{code:`const ObscuredAllSizes = () => (
  <div className="flex flex-wrap items-end gap-4">
    <Button obscured size="sm">
      Pieni
    </Button>
    <Button obscured size="default">
      Oletus
    </Button>
    <Button obscured size="lg">
      Suuri painike
    </Button>
  </div>
);
`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{code:`const Multiline = () => (
  <div className="flex flex-col gap-6 max-w-xs">
    <Button>Lyhyt teksti</Button>
    <Button>
      Pidempi teksti joka menee kahdelle riville tässä painikkeessa
    </Button>
    <Button size="sm">
      Pieni painike jolla on pitkä teksti monella rivillä esimerkkinä
    </Button>
    <Button size="lg">
      Suuri painike jossa on erityisen pitkä teksti joka vaatii useamman rivin
      näytöllä
    </Button>
  </div>
);
`,...g.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{code:`const MultilineAllVariants = () => (
  <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4 max-w-2xl">
    <Button variant="solid">
      Ensisijainen painike jonka teksti on pitkä ja menee monelle riville
    </Button>
    <Button variant="outline">
      Toissijainen painike jonka teksti on pitkä ja menee monelle riville
    </Button>
    <Button variant="danger">
      Vaarapainike jonka teksti on pitkä ja menee monelle riville
    </Button>
    <Button variant="ghost-subtle">
      Haamupainike jonka teksti on pitkä ja menee monelle riville
    </Button>
  </div>
);
`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{code:`const LoadingPrimary = () => (
  <Button
    variant="solid"
    loading
    loadingMessage="Tallennus on kaynnissa, odota hetki"
  >
    Tallennetaan...
  </Button>
);
`,...h.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{code:`const LoadingSecondary = () => (
  <Button variant="outline" loading>
    Ladataan...
  </Button>
);
`,...k.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{code:`const LoadingDanger = () => (
  <Button
    variant="danger"
    loading
    loadingMessage="Poisto on kaynnissa, odota hetki"
  >
    Poistetaan...
  </Button>
);
`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{code:`const LoadingLarge = () => (
  <Button variant="solid" size="lg" loading>
    Tallennetaan hahmoa...
  </Button>
);
`,...j.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{code:`const AllStates = () => (
  <div className="flex flex-col gap-8">
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">
        Oletus
      </p>
      <div className="flex flex-wrap gap-4">
        <Button variant="solid">Ensisijainen</Button>
        <Button variant="outline">Toissijainen</Button>
        <Button variant="danger">Vaara</Button>
        <Button variant="ghost-subtle">Haamu</Button>
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">
        Ei käytössä
      </p>
      <div className="flex flex-wrap gap-4">
        <Button variant="solid" disabled>
          Ensisijainen
        </Button>
        <Button variant="outline" disabled>
          Toissijainen
        </Button>
        <Button variant="danger" disabled>
          Vaara
        </Button>
        <Button variant="ghost-subtle" disabled>
          Haamu
        </Button>
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">
        Ladataan
      </p>
      <div className="flex flex-wrap gap-4">
        <Button variant="solid" loading>
          Ensisijainen
        </Button>
        <Button variant="outline" loading>
          Toissijainen
        </Button>
        <Button variant="danger" loading>
          Vaara
        </Button>
        <Button variant="ghost-subtle" loading>
          Haamu
        </Button>
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">
        Piilotettu
      </p>
      <div className="flex flex-wrap gap-4">
        <Button variant="solid" obscured>
          Ensisijainen
        </Button>
        <Button variant="outline" obscured>
          Toissijainen
        </Button>
        <Button variant="danger" obscured>
          Vaara
        </Button>
        <Button variant="ghost-subtle" obscured>
          Haamu
        </Button>
      </div>
    </div>
  </div>
);
`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{code:`const DangerDistinct = () => (
  <div className="flex flex-col gap-4">
    <p className="text-sm opacity-80 max-w-[48ch]">
      Vaarapainikkeessa on varoitusikoni, valaistu reunaviiste ja erottuva
      huomioväri, jotta merkitys ei perustu pelkkään väriin.
    </p>
    <div className="flex flex-wrap gap-4">
      <Button variant="solid">Tallenna</Button>
      <Button variant="outline">Peruuta</Button>
      <Button variant="danger">Poista hahmo</Button>
      <Button
        variant="danger"
        loading
        loadingMessage="Poisto on kaynnissa, odota hetki"
      >
        Poistetaan...
      </Button>
    </div>
  </div>
);
`,...y.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{code:`const LoadingTooltipByTheme = () => (
  <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
    {(["base", "inverted", "secondary-dark", "accent-dark"] as const).map(
      (theme) => (
        <div
          key={theme}
          data-theme={theme}
          className="rounded-xl border border-[var(--theme-secondary)]/30 p-4 space-y-3 bg-[var(--theme-bg)] text-[var(--theme-text)]"
        >
          <p className="text-xs uppercase tracking-widest opacity-70">
            {theme}
          </p>
          <Button
            theme={theme}
            variant="danger"
            loading
            loadingMessage="Toiminto on kaynnissa, odota hetki"
          >
            Kriittinen toiminto
          </Button>
        </div>
      ),
    )}
  </div>
);
`,...f.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "solid",
    children: "Hyökkää"
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline",
    children: "Puolusta"
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger",
    children: "Tuhoa"
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost-subtle",
    children: "Peruuta"
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost-subtle",
    size: "nav",
    justify: "start",
    children: "Sääntökirja"
  },
  parameters: {
    layout: "padded"
  },
  decorators: [Story => <div className="w-64 bg-background border border-border p-2 rounded-md">\r
        <Story />\r
      </div>]
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Ei käytössä (primary)",
  args: {
    variant: "solid",
    disabled: true,
    children: "Ei käytössä"
  }
}`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Ei käytössä (secondary)",
  args: {
    variant: "outline",
    disabled: true,
    children: "Ei käytössä"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Ei käytössä (danger)",
  args: {
    variant: "danger",
    disabled: true,
    children: "Ei käytössä"
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Ei käytössä (ghost-secondary)",
  args: {
    variant: "ghost-subtle",
    disabled: true,
    children: "Ei käytössä"
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu",
  args: {
    obscured: true,
    children: "Lähetä raportti"
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Tiivis (GM-työkalut)",
  render: () => <div className="flex flex-wrap items-center gap-3">\r
      <Button size="compact" variant="solid">\r
        Tallenna\r
      </Button>\r
      <Button size="compact" variant="outline">\r
        Peruuta\r
      </Button>\r
      <Button size="compact" variant="danger">\r
        Poista\r
      </Button>\r
      <Button size="compact" variant="ghost-subtle">\r
        Lisää\r
      </Button>\r
    </div>
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Tiivis vs. oletus",
  tags: ["!manifest"],
  render: () => <div className="flex flex-col gap-4">\r
      <div className="flex flex-wrap items-center gap-3">\r
        <Button size="default" variant="solid">\r
          Oletus\r
        </Button>\r
        <Button size="sm" variant="solid">\r
          Pieni\r
        </Button>\r
        <Button size="compact" variant="solid">\r
          Tiivis\r
        </Button>\r
      </div>\r
      <div className="flex flex-wrap items-center gap-3">\r
        <Button size="default" variant="outline">\r
          Oletus\r
        </Button>\r
        <Button size="sm" variant="outline">\r
          Pieni\r
        </Button>\r
        <Button size="compact" variant="outline">\r
          Tiivis\r
        </Button>\r
      </div>\r
    </div>
}`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu (koot)",
  tags: ["!manifest"],
  render: () => <div className="flex flex-wrap items-end gap-4">\r
      <Button obscured size="sm">\r
        Pieni\r
      </Button>\r
      <Button obscured size="default">\r
        Oletus\r
      </Button>\r
      <Button obscured size="lg">\r
        Suuri painike\r
      </Button>\r
    </div>
}`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Monirivi",
  render: () => <div className="flex flex-col gap-6 max-w-xs">\r
      <Button>Lyhyt teksti</Button>\r
      <Button>Pidempi teksti joka menee kahdelle riville tässä painikkeessa</Button>\r
      <Button size="sm">Pieni painike jolla on pitkä teksti monella rivillä esimerkkinä</Button>\r
      <Button size="lg">\r
        Suuri painike jossa on erityisen pitkä teksti joka vaatii useamman rivin näytöllä\r
      </Button>\r
    </div>
}`,...g.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Monirivi (kaikki variantit)",
  tags: ["!manifest"],
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4 max-w-2xl">\r
      <Button variant="solid">\r
        Ensisijainen painike jonka teksti on pitkä ja menee monelle riville\r
      </Button>\r
      <Button variant="outline">\r
        Toissijainen painike jonka teksti on pitkä ja menee monelle riville\r
      </Button>\r
      <Button variant="danger">Vaarapainike jonka teksti on pitkä ja menee monelle riville</Button>\r
      <Button variant="ghost-subtle">\r
        Haamupainike jonka teksti on pitkä ja menee monelle riville\r
      </Button>\r
    </div>
}`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Ladataan (primary)",
  args: {
    variant: "solid",
    loading: true,
    loadingMessage: "Tallennus on kaynnissa, odota hetki",
    children: "Tallennetaan..."
  }
}`,...h.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Ladataan (secondary)",
  args: {
    variant: "outline",
    loading: true,
    children: "Ladataan..."
  }
}`,...k.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "Ladataan (danger)",
  args: {
    variant: "danger",
    loading: true,
    loadingMessage: "Poisto on kaynnissa, odota hetki",
    children: "Poistetaan..."
  }
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Ladataan (suuri)",
  args: {
    variant: "solid",
    size: "lg",
    loading: true,
    children: "Tallennetaan hahmoa..."
  }
}`,...j.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Kaikki tilat",
  tags: ["!manifest"],
  render: () => <div className="flex flex-col gap-8">\r
      <div className="space-y-2">\r
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">\r
          Oletus\r
        </p>\r
        <div className="flex flex-wrap gap-4">\r
          <Button variant="solid">Ensisijainen</Button>\r
          <Button variant="outline">Toissijainen</Button>\r
          <Button variant="danger">Vaara</Button>\r
          <Button variant="ghost-subtle">Haamu</Button>\r
        </div>\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">\r
          Ei käytössä\r
        </p>\r
        <div className="flex flex-wrap gap-4">\r
          <Button variant="solid" disabled>\r
            Ensisijainen\r
          </Button>\r
          <Button variant="outline" disabled>\r
            Toissijainen\r
          </Button>\r
          <Button variant="danger" disabled>\r
            Vaara\r
          </Button>\r
          <Button variant="ghost-subtle" disabled>\r
            Haamu\r
          </Button>\r
        </div>\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">\r
          Ladataan\r
        </p>\r
        <div className="flex flex-wrap gap-4">\r
          <Button variant="solid" loading>\r
            Ensisijainen\r
          </Button>\r
          <Button variant="outline" loading>\r
            Toissijainen\r
          </Button>\r
          <Button variant="danger" loading>\r
            Vaara\r
          </Button>\r
          <Button variant="ghost-subtle" loading>\r
            Haamu\r
          </Button>\r
        </div>\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]/50">\r
          Piilotettu\r
        </p>\r
        <div className="flex flex-wrap gap-4">\r
          <Button variant="solid" obscured>\r
            Ensisijainen\r
          </Button>\r
          <Button variant="outline" obscured>\r
            Toissijainen\r
          </Button>\r
          <Button variant="danger" obscured>\r
            Vaara\r
          </Button>\r
          <Button variant="ghost-subtle" obscured>\r
            Haamu\r
          </Button>\r
        </div>\r
      </div>\r
    </div>
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Vaara (monikanavainen vihje)",
  render: () => <div className="flex flex-col gap-4">\r
      <p className="text-sm opacity-80 max-w-[48ch]">\r
        Vaarapainikkeessa on varoitusikoni, valaistu reunaviiste ja erottuva huomioväri, jotta\r
        merkitys ei perustu pelkkään väriin.\r
      </p>\r
      <div className="flex flex-wrap gap-4">\r
        <Button variant="solid">Tallenna</Button>\r
        <Button variant="outline">Peruuta</Button>\r
        <Button variant="danger">Poista hahmo</Button>\r
        <Button variant="danger" loading loadingMessage="Poisto on kaynnissa, odota hetki">\r
          Poistetaan...\r
        </Button>\r
      </div>\r
    </div>
}`,...y.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Latausvihje teemoissa",
  tags: ["!manifest"],
  parameters: {
    layout: "padded"
  },
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">\r
      {(["base", "inverted", "secondary-dark", "accent-dark"] as const).map(theme => <div key={theme} data-theme={theme} className="rounded-xl border border-[var(--theme-secondary)]/30 p-4 space-y-3 bg-[var(--theme-bg)] text-[var(--theme-text)]">\r
          <p className="text-xs uppercase tracking-widest opacity-70">{theme}</p>\r
          <Button theme={theme} variant="danger" loading loadingMessage="Toiminto on kaynnissa, odota hetki">\r
            Kriittinen toiminto\r
          </Button>\r
        </div>)}\r
    </div>
}`,...f.parameters?.docs?.source}}};const M=["Primary","Secondary","Danger","GhostSecondary","NavButton","DisabledPrimary","DisabledSecondary","DisabledDanger","DisabledGhostSecondary","Obscured","CompactSize","CompactVsDefault","ObscuredAllSizes","Multiline","MultilineAllVariants","LoadingPrimary","LoadingSecondary","LoadingDanger","LoadingLarge","AllStates","DangerDistinct","LoadingTooltipByTheme"];export{b as AllStates,m as CompactSize,p as CompactVsDefault,s as Danger,y as DangerDistinct,l as DisabledDanger,c as DisabledGhostSecondary,o as DisabledPrimary,d as DisabledSecondary,r as GhostSecondary,B as LoadingDanger,j as LoadingLarge,h as LoadingPrimary,k as LoadingSecondary,f as LoadingTooltipByTheme,g as Multiline,x as MultilineAllVariants,i as NavButton,u as Obscured,v as ObscuredAllSizes,n as Primary,t as Secondary,M as __namedExportsOrder,V as default};
