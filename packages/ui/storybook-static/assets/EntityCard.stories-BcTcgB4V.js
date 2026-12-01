import{j as a}from"./jsx-runtime-u17CrQMm.js";import{B as u}from"./Badge-Bxem0tgE.js";import{R as G}from"./iframe-BIqWFfWk.js";import{a as x}from"./FactionBadge-DYOv7ZK2.js";import{a as q,H as P}from"./Heading-Blr4uC14.js";import{I as V}from"./Icon-Cor-yAyC.js";import{T as Y}from"./Text-DrkO5D3k.js";import{u as _}from"./useSurfaceSpotlight-D8XSmKC-.js";import{c as E}from"./utils-Cybe0lA3.js";import{L as A,M as h}from"./chunk-LFPYN7LY-Dj2cEN85.js";import{G as C,S as v}from"./Layout-C3RpJKq_.js";import"./preload-helper-PPVm8Dsz.js";const e=G.forwardRef(({name:d,subtitle:y,imageUrl:f,iconName:g,color:N="secondary",secondaryColor:b,parentLabel:j,variant:w="faction",href:k,theme:L,className:T,children:S,onPointerEnter:K,onPointerMove:R,onPointerLeave:W,...M},B)=>{const t=x[N],p=b?x[b]:null,I=w==="npc"?"h-20":"h-24",{attachRef:H,spotlightProps:F}=_(!!k,{onPointerEnter:K,onPointerMove:R,onPointerLeave:W});return a.jsxs("div",{ref:H(B),"data-theme":L,className:E("font-sans rounded-xl overflow-hidden relative group",k?"ds-interactive-surface":"ds-luminous-surface","text-[var(--theme-text)] shadow-md",k&&["cursor-pointer transition-all duration-500 ease-in","hover:shadow-[0_0_20px_color-mix(in_srgb,var(--theme-secondary)_25%,transparent)]","hover:-translate-y-1 hover:duration-300 hover:ease-out","active:translate-y-0 active:shadow-sm active:duration-75"],T),...F,...M,children:[k&&a.jsx(A,{to:k,className:"absolute inset-0 z-10 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2","aria-label":d,tabIndex:0}),a.jsxs("div",{className:E("relative overflow-hidden",I),style:{background:p?`linear-gradient(135deg, color-mix(in srgb, ${t} 22%, transparent) 0%, color-mix(in srgb, ${p} 22%, transparent) 100%)`:`linear-gradient(135deg, color-mix(in srgb, ${t} 18%, transparent), color-mix(in srgb, ${t} 6%, transparent))`},children:[f?a.jsx("img",{src:f,alt:"","aria-hidden":"true",className:"w-full h-full object-cover",style:{opacity:.65}}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"absolute inset-0 flex items-end justify-end p-2 select-none","aria-hidden":"true",children:a.jsx("span",{className:"font-heading font-black leading-none",style:{fontSize:"5rem",color:t,opacity:.08},children:d.charAt(0)})}),g&&a.jsx("div",{className:"absolute inset-0 flex items-center justify-center select-none","aria-hidden":"true",children:a.jsx(V,{name:g,size:w==="npc"?28:36,style:{color:t,opacity:.45}})})]}),a.jsx("div",{className:"absolute bottom-0 left-0 right-0 h-px",style:{background:p?`linear-gradient(90deg, ${t} 0%, ${p} 100%)`:t,backgroundColor:p?void 0:t,opacity:.5}}),j&&a.jsx("div",{className:"absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider font-sans",style:{border:`1px solid ${t}`,color:t,backgroundColor:`color-mix(in srgb, ${t} 14%, transparent)`},children:j})]}),a.jsx(q,{children:a.jsxs("div",{className:"p-4 flex flex-col gap-1.5",children:[a.jsx(P,{variant:"h4",className:"font-bold leading-tight",children:d}),y&&a.jsx(Y,{variant:"body",children:y}),S]})})]})});e.displayName="EntityCard";e.__docgenInfo={description:`Identity card for factions and NPCs. Renders a color-coded visual header zone
(image or ghost-initial placeholder), entity name, subtitle, and optional
parent-faction overlay badge. When href is provided the card is fully clickable
via a stretched RouterLink that sits above the background but below interactive children.

@summary faction/NPC identity card; color header; stretched RouterLink when href set; faction/npc variants`,methods:[],displayName:"EntityCard",props:{name:{required:!0,tsType:{name:"string"},description:"Entity display name"},subtitle:{required:!1,tsType:{name:"string"},description:"Secondary line — faction ethos or NPC role"},imageUrl:{required:!1,tsType:{name:"string"},description:"Optional image URL (portrait or emblem)"},iconName:{required:!1,tsType:{name:"union",raw:"keyof typeof lucideIcons | CustomIconName",elements:[{name:"union",raw:"keyof typeof lucideIcons",elements:[{name:"literal",value:"anchor"},{name:"literal",value:'"book-marked"'},{name:"literal",value:"calendar"},{name:"literal",value:'"corner-down-left"'},{name:"literal",value:"hash"},{name:"literal",value:"compass"},{name:"literal",value:"download"},{name:"literal",value:"home"},{name:"literal",value:"inbox"},{name:"literal",value:"info"},{name:"literal",value:'"heart-pulse"'},{name:"literal",value:"link"},{name:"literal",value:"lock"},{name:"literal",value:"pencil"},{name:"literal",value:"send"},{name:"literal",value:'"shield-alert"'},{name:"literal",value:"search"},{name:"literal",value:"dice5"},{name:"literal",value:"book"},{name:"literal",value:"globe"},{name:"literal",value:"loader2"},{name:"literal",value:'"log-in"'},{name:"literal",value:'"log-out"'},{name:"literal",value:"map"},{name:"literal",value:"menu"},{name:"literal",value:"minus"},{name:"literal",value:"settings"},{name:"literal",value:"shield"},{name:"literal",value:'"trash-2"'},{name:"literal",value:"upload"},{name:"literal",value:"user"},{name:"literal",value:'"user-circle"'},{name:"literal",value:'"user-plus"'},{name:"literal",value:"zap"}]},{name:"union",raw:`| "alert-triangle"
| "arrow-right"
| "check-square"
| "check"
| "chevron-down"
| "chevron-left"
| "chevron-right"
| "chevron-up"
| "circle-check"
| "circle-x"
| "clock"
| "file-cabinet"
| "file-folder"
| "file-text"
| "flame"
| "gear"
| "link"
| "list-checks"
| "login"
| "logout"
| "mask"
| "player-character"
| "plus"
| "rulebook"
| "sparkles"
| "world"
| "x"`,elements:[{name:"literal",value:'"alert-triangle"'},{name:"literal",value:'"arrow-right"'},{name:"literal",value:'"check-square"'},{name:"literal",value:'"check"'},{name:"literal",value:'"chevron-down"'},{name:"literal",value:'"chevron-left"'},{name:"literal",value:'"chevron-right"'},{name:"literal",value:'"chevron-up"'},{name:"literal",value:'"circle-check"'},{name:"literal",value:'"circle-x"'},{name:"literal",value:'"clock"'},{name:"literal",value:'"file-cabinet"'},{name:"literal",value:'"file-folder"'},{name:"literal",value:'"file-text"'},{name:"literal",value:'"flame"'},{name:"literal",value:'"gear"'},{name:"literal",value:'"link"'},{name:"literal",value:'"list-checks"'},{name:"literal",value:'"login"'},{name:"literal",value:'"logout"'},{name:"literal",value:'"mask"'},{name:"literal",value:'"player-character"'},{name:"literal",value:'"plus"'},{name:"literal",value:'"rulebook"'},{name:"literal",value:'"sparkles"'},{name:"literal",value:'"world"'},{name:"literal",value:'"x"'}]}]},description:`Faction icon shown centered in the header zone when no imageUrl is provided.
For the three main factions: flame (Tuhkan puolue), cog (KW-konsortio), drama (Ekklesia).`},color:{required:!1,tsType:{name:"union",raw:'"primary" | "secondary" | "accent"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"accent"'}]},description:"Faction color identity — used for header gradient and accent stripe",defaultValue:{value:'"secondary"',computed:!1}},secondaryColor:{required:!1,tsType:{name:"union",raw:'"primary" | "secondary" | "accent"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"accent"'}]},description:`Secondary color for hybrid factions.
When set, the header shows a diagonal split gradient between both faction colors.
The accent stripe becomes a horizontal gradient.`},parentLabel:{required:!1,tsType:{name:"string"},description:"Overlay badge in the card header (e.g. parent faction name)"},variant:{required:!1,tsType:{name:"union",raw:'"faction" | "npc"',elements:[{name:"literal",value:'"faction"'},{name:"literal",value:'"npc"'}]},description:`faction: wider header with ghost initial letter — for main/sub faction cards.
npc: slightly shorter header — for NPC portrait cards.`,defaultValue:{value:'"faction"',computed:!1}},href:{required:!1,tsType:{name:"string"},description:"Navigation href — makes the whole card a stretched RouterLink"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Theme override"}}};const na={title:"Suunnittelujarjestelma/Molekyylit/EntityCard",component:e,tags:["autodocs"],decorators:[d=>a.jsx(h,{children:a.jsx(d,{})})],argTypes:{color:{control:"select",options:["primary","secondary","accent"]},variant:{control:"select",options:["faction","npc"]}}},r={args:{name:"Tuhkan puolue",subtitle:"Yhteisöllinen vastaliike — vanhan liiton perintö ja Kynnyksen sydän.",color:"primary",variant:"faction",href:"/world/faktiot/tuhkan-puolue"}},o={args:{name:"Ratasvartio",subtitle:"Konsortion erikoisjoukot — kasvottomat kypärät ja rautainen järjestys.",color:"secondary",parentLabel:"KW-konsortio",variant:"npc",href:"/world/faktiot/ratasvartio"}},i={args:{name:"Ekklesia",subtitle:"Teatterinen kirkko — kaaoksen ja kohtalon palvelijat.",color:"accent",imageUrl:"https://picsum.photos/seed/ekklesia/400/200",variant:"faction",href:"/world/faktiot/ekklesia"}},n={args:{name:"Kokemuspuolue",subtitle:"Eletty tieto: yhteisöllinen kokemusliike, joka yhdistää muistin voiman ja merkityksen etsimisen.",color:"primary",secondaryColor:"accent",iconName:"heart-pulse",parentLabel:"Tuhkan puolue × Ekklesia",variant:"faction",href:"/world/faktiot/kokemuspuolue"}},l={args:{name:"KW-konsortio",subtitle:"Suurkonsortio — koneiston isännät ja Kynnyksen taloudellinen selkäranka.",color:"secondary",variant:"faction",href:"/world/faktiot/kw-konsortio"},render:d=>a.jsx(h,{children:a.jsx(e,{...d,className:"max-w-xs",children:a.jsxs(v,{gap:2,className:"mt-1",children:[a.jsx(u,{variant:"ghost",children:"3 alafaktiota"}),a.jsx(u,{variant:"ghost",children:"6 asemaa"})]})})})},s={render:()=>a.jsx(h,{children:a.jsxs("div",{className:"p-6 max-w-2xl mx-auto flex flex-col gap-4",children:[a.jsx("div",{className:"flex justify-center",children:a.jsx(e,{name:"Ekklesia",subtitle:"Teatterinen kirkko — kaaoksen ja kohtalon palvelijat.",color:"accent",href:"/world/faktiot/ekklesia",className:"w-full max-w-xs",children:a.jsxs(v,{gap:2,className:"mt-1",children:[a.jsx(u,{variant:"ghost",children:"3 alafaktiota"}),a.jsx(u,{variant:"ghost",children:"3 asemaa"})]})})}),a.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[a.jsx(e,{name:"Tuhkan puolue",subtitle:"Yhteisöllinen vastaliike — vanhan liiton perintö.",color:"primary",href:"/world/faktiot/tuhkan-puolue",children:a.jsx(v,{gap:2,className:"mt-1",children:a.jsx(u,{variant:"ghost",children:"3 alafaktiota"})})}),a.jsx(e,{name:"KW-konsortio",subtitle:"Suurkonsortio — koneiston isännät.",color:"secondary",href:"/world/faktiot/kw-konsortio",children:a.jsx(v,{gap:2,className:"mt-1",children:a.jsx(u,{variant:"ghost",children:"3 alafaktiota"})})})]})]})})},c={render:()=>a.jsx(h,{children:a.jsxs(C,{cols:3,gap:4,className:"p-6",children:[a.jsx(e,{name:"Tuhkan puolue",subtitle:"Yhteisöllinen vastaliike.",color:"primary",href:"/world/faktiot/tuhkan-puolue"}),a.jsx(e,{name:"KW-konsortio",subtitle:"Suurkonsortio.",color:"secondary",href:"/world/faktiot/kw-konsortio"}),a.jsx(e,{name:"Ekklesia",subtitle:"Teatterinen kirkko.",color:"accent",href:"/world/faktiot/ekklesia"}),a.jsx(e,{name:"Muotinvalajat",subtitle:"Agitaattorit ja propagandistit.",color:"primary",parentLabel:"Tuhkan puolue",variant:"npc",href:"/world/faktiot/muotinvalajat"}),a.jsx(e,{name:"Heimolaiset",subtitle:"Yhteisöllinen kasvuliike.",color:"primary",parentLabel:"Tuhkan puolue",variant:"npc",href:"/world/faktiot/heimolaiset"}),a.jsx(e,{name:"Erottajat",subtitle:"Separatistit.",color:"primary",parentLabel:"Tuhkan puolue",variant:"npc",href:"/world/faktiot/erottajat"}),a.jsx(e,{name:"Ratasvartio",subtitle:"Erikoisjoukot.",color:"secondary",parentLabel:"KW-konsortio",variant:"npc",href:"/world/faktiot/ratasvartio"}),a.jsx(e,{name:"Logiikan Inkvisitio",subtitle:"Ideologinen siivousosasto.",color:"secondary",parentLabel:"KW-konsortio",variant:"npc",href:"/world/faktiot/logiikan-inkvisitio"}),a.jsx(e,{name:"Haaskalinnut",subtitle:"Opportunistit.",color:"secondary",parentLabel:"KW-konsortio",variant:"npc",href:"/world/faktiot/haaskalinnut"}),a.jsx(e,{name:"Kokemuspuolue",subtitle:"Eletty tieto.",color:"primary",secondaryColor:"accent",iconName:"heart-pulse",parentLabel:"Tuhkan puolue × Ekklesia",variant:"faction",href:"/world/faktiot/kokemuspuolue"})]})})},m={render:()=>a.jsx(h,{children:a.jsxs(C,{cols:3,gap:6,className:"p-6 max-w-6xl",children:[a.jsx(e,{name:"Pyrkyri",subtitle:"Tutkimuskeskuksen administraattori",color:"secondary",parentLabel:"KW-konsortio",variant:"npc",href:"/world/hahmot/pyrkyri"}),a.jsx(e,{name:"Komentaja Uppoamaton Kolossi",subtitle:"Enklaavin kenttäkomentaja",color:"secondary",parentLabel:"Ratasvartio",variant:"npc",href:"/world/hahmot/komentaja-uppoamaton-kolossi"}),a.jsx(e,{name:"Tohtori Sydänmies",subtitle:"Johtava erikoissyyttäjä",color:"secondary",parentLabel:"Logiikan Inkvisitio",variant:"npc",href:"/world/hahmot/tohtori-sydanmies"}),a.jsx(e,{name:"Valkohanskainen Verikoira",subtitle:"Erikoistutkinnan jahtikommodori",color:"secondary",parentLabel:"Ratasvartio",variant:"npc",href:"/world/hahmot/valkohanskainen-verikoira"}),a.jsx(e,{name:"Hylätty Shakkikuningatar",subtitle:"Entinen Megapaavi",color:"accent",parentLabel:"Ekklesia",variant:"npc",href:"/world/hahmot/hylatty-shakkikuningatar"}),a.jsx(e,{name:"Keittiömestari Valkoinen",subtitle:"Kartanon keittiömestari ja taloudenhoitaja",color:"primary",parentLabel:"Erottajat",variant:"npc",href:"/world/hahmot/keittiomestari-valkoinen"})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const MainFaction = () => (
  <EntityCard
    name="Tuhkan puolue"
    subtitle="Yhteisöllinen vastaliike — vanhan liiton perintö ja Kynnyksen sydän."
    color="primary"
    variant="faction"
    href="/world/faktiot/tuhkan-puolue"
  />
);
`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Subfaction = () => (
  <EntityCard
    name="Ratasvartio"
    subtitle="Konsortion erikoisjoukot — kasvottomat kypärät ja rautainen järjestys."
    color="secondary"
    parentLabel="KW-konsortio"
    variant="npc"
    href="/world/faktiot/ratasvartio"
  />
);
`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const WithImage = () => (
  <EntityCard
    name="Ekklesia"
    subtitle="Teatterinen kirkko — kaaoksen ja kohtalon palvelijat."
    color="accent"
    imageUrl="https://picsum.photos/seed/ekklesia/400/200"
    variant="faction"
    href="/world/faktiot/ekklesia"
  />
);
`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const HybridFaction = () => (
  <EntityCard
    name="Kokemuspuolue"
    subtitle="Eletty tieto: yhteisöllinen kokemusliike, joka yhdistää muistin voiman ja merkityksen etsimisen."
    color="primary"
    secondaryColor="accent"
    iconName="heart-pulse"
    parentLabel="Tuhkan puolue × Ekklesia"
    variant="faction"
    href="/world/faktiot/kokemuspuolue"
  />
);
`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const WithChildren = () => (
  <MemoryRouter>
    <EntityCard
      name="KW-konsortio"
      subtitle="Suurkonsortio — koneiston isännät ja Kynnyksen taloudellinen selkäranka."
      color="secondary"
      variant="faction"
      href="/world/faktiot/kw-konsortio"
      className="max-w-xs"
    >
      <Stack gap={2} className="mt-1">
        <Badge variant="ghost">3 alafaktiota</Badge>
        <Badge variant="ghost">6 asemaa</Badge>
      </Stack>
    </EntityCard>
  </MemoryRouter>
);
`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const PowerTriad = () => (
  <MemoryRouter>
    <div className="p-6 max-w-2xl mx-auto flex flex-col gap-4">
      <div className="flex justify-center">
        <EntityCard
          name="Ekklesia"
          subtitle="Teatterinen kirkko — kaaoksen ja kohtalon palvelijat."
          color="accent"
          href="/world/faktiot/ekklesia"
          className="w-full max-w-xs"
        >
          <Stack gap={2} className="mt-1">
            <Badge variant="ghost">3 alafaktiota</Badge>
            <Badge variant="ghost">3 asemaa</Badge>
          </Stack>
        </EntityCard>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <EntityCard
          name="Tuhkan puolue"
          subtitle="Yhteisöllinen vastaliike — vanhan liiton perintö."
          color="primary"
          href="/world/faktiot/tuhkan-puolue"
        >
          <Stack gap={2} className="mt-1">
            <Badge variant="ghost">3 alafaktiota</Badge>
          </Stack>
        </EntityCard>
        <EntityCard
          name="KW-konsortio"
          subtitle="Suurkonsortio — koneiston isännät."
          color="secondary"
          href="/world/faktiot/kw-konsortio"
        >
          <Stack gap={2} className="mt-1">
            <Badge variant="ghost">3 alafaktiota</Badge>
          </Stack>
        </EntityCard>
      </div>
    </div>
  </MemoryRouter>
);
`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const AllFaktiotGrid = () => (
  <MemoryRouter>
    <Grid cols={3} gap={4} className="p-6">
      <EntityCard
        name="Tuhkan puolue"
        subtitle="Yhteisöllinen vastaliike."
        color="primary"
        href="/world/faktiot/tuhkan-puolue"
      />
      <EntityCard
        name="KW-konsortio"
        subtitle="Suurkonsortio."
        color="secondary"
        href="/world/faktiot/kw-konsortio"
      />
      <EntityCard
        name="Ekklesia"
        subtitle="Teatterinen kirkko."
        color="accent"
        href="/world/faktiot/ekklesia"
      />
      <EntityCard
        name="Muotinvalajat"
        subtitle="Agitaattorit ja propagandistit."
        color="primary"
        parentLabel="Tuhkan puolue"
        variant="npc"
        href="/world/faktiot/muotinvalajat"
      />
      <EntityCard
        name="Heimolaiset"
        subtitle="Yhteisöllinen kasvuliike."
        color="primary"
        parentLabel="Tuhkan puolue"
        variant="npc"
        href="/world/faktiot/heimolaiset"
      />
      <EntityCard
        name="Erottajat"
        subtitle="Separatistit."
        color="primary"
        parentLabel="Tuhkan puolue"
        variant="npc"
        href="/world/faktiot/erottajat"
      />
      <EntityCard
        name="Ratasvartio"
        subtitle="Erikoisjoukot."
        color="secondary"
        parentLabel="KW-konsortio"
        variant="npc"
        href="/world/faktiot/ratasvartio"
      />
      <EntityCard
        name="Logiikan Inkvisitio"
        subtitle="Ideologinen siivousosasto."
        color="secondary"
        parentLabel="KW-konsortio"
        variant="npc"
        href="/world/faktiot/logiikan-inkvisitio"
      />
      <EntityCard
        name="Haaskalinnut"
        subtitle="Opportunistit."
        color="secondary"
        parentLabel="KW-konsortio"
        variant="npc"
        href="/world/faktiot/haaskalinnut"
      />
      <EntityCard
        name="Kokemuspuolue"
        subtitle="Eletty tieto."
        color="primary"
        secondaryColor="accent"
        iconName="heart-pulse"
        parentLabel="Tuhkan puolue × Ekklesia"
        variant="faction"
        href="/world/faktiot/kokemuspuolue"
      />
    </Grid>
  </MemoryRouter>
);
`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const LongNpcNames = () => (
  <MemoryRouter>
    <Grid cols={3} gap={6} className="p-6 max-w-6xl">
      <EntityCard
        name="Pyrkyri"
        subtitle="Tutkimuskeskuksen administraattori"
        color="secondary"
        parentLabel="KW-konsortio"
        variant="npc"
        href="/world/hahmot/pyrkyri"
      />
      <EntityCard
        name="Komentaja Uppoamaton Kolossi"
        subtitle="Enklaavin kenttäkomentaja"
        color="secondary"
        parentLabel="Ratasvartio"
        variant="npc"
        href="/world/hahmot/komentaja-uppoamaton-kolossi"
      />
      <EntityCard
        name="Tohtori Sydänmies"
        subtitle="Johtava erikoissyyttäjä"
        color="secondary"
        parentLabel="Logiikan Inkvisitio"
        variant="npc"
        href="/world/hahmot/tohtori-sydanmies"
      />
      <EntityCard
        name="Valkohanskainen Verikoira"
        subtitle="Erikoistutkinnan jahtikommodori"
        color="secondary"
        parentLabel="Ratasvartio"
        variant="npc"
        href="/world/hahmot/valkohanskainen-verikoira"
      />
      <EntityCard
        name="Hylätty Shakkikuningatar"
        subtitle="Entinen Megapaavi"
        color="accent"
        parentLabel="Ekklesia"
        variant="npc"
        href="/world/hahmot/hylatty-shakkikuningatar"
      />
      <EntityCard
        name="Keittiömestari Valkoinen"
        subtitle="Kartanon keittiömestari ja taloudenhoitaja"
        color="primary"
        parentLabel="Erottajat"
        variant="npc"
        href="/world/hahmot/keittiomestari-valkoinen"
      />
    </Grid>
  </MemoryRouter>
);
`,...m.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Tuhkan puolue",
    subtitle: "Yhteisöllinen vastaliike — vanhan liiton perintö ja Kynnyksen sydän.",
    color: "primary",
    variant: "faction",
    href: "/world/faktiot/tuhkan-puolue"
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Ratasvartio",
    subtitle: "Konsortion erikoisjoukot — kasvottomat kypärät ja rautainen järjestys.",
    color: "secondary",
    parentLabel: "KW-konsortio",
    variant: "npc",
    href: "/world/faktiot/ratasvartio"
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Ekklesia",
    subtitle: "Teatterinen kirkko — kaaoksen ja kohtalon palvelijat.",
    color: "accent",
    imageUrl: "https://picsum.photos/seed/ekklesia/400/200",
    variant: "faction",
    href: "/world/faktiot/ekklesia"
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Kokemuspuolue",
    subtitle: "Eletty tieto: yhteisöllinen kokemusliike, joka yhdistää muistin voiman ja merkityksen etsimisen.",
    color: "primary",
    secondaryColor: "accent",
    iconName: "heart-pulse",
    parentLabel: "Tuhkan puolue × Ekklesia",
    variant: "faction",
    href: "/world/faktiot/kokemuspuolue"
  }
}`,...n.parameters?.docs?.source},description:{story:"Hybrid faction — diagonal split header gradient with dual identity",...n.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    name: "KW-konsortio",
    subtitle: "Suurkonsortio — koneiston isännät ja Kynnyksen taloudellinen selkäranka.",
    color: "secondary",
    variant: "faction",
    href: "/world/faktiot/kw-konsortio"
  },
  render: args => <MemoryRouter>\r
      <EntityCard {...args} className="max-w-xs">\r
        <Stack gap={2} className="mt-1">\r
          <Badge variant="ghost">3 alafaktiota</Badge>\r
          <Badge variant="ghost">6 asemaa</Badge>\r
        </Stack>\r
      </EntityCard>\r
    </MemoryRouter>
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <MemoryRouter>\r
      <div className="p-6 max-w-2xl mx-auto flex flex-col gap-4">\r
        <div className="flex justify-center">\r
          <EntityCard name="Ekklesia" subtitle="Teatterinen kirkko — kaaoksen ja kohtalon palvelijat." color="accent" href="/world/faktiot/ekklesia" className="w-full max-w-xs">\r
            <Stack gap={2} className="mt-1">\r
              <Badge variant="ghost">3 alafaktiota</Badge>\r
              <Badge variant="ghost">3 asemaa</Badge>\r
            </Stack>\r
          </EntityCard>\r
        </div>\r
        <div className="grid grid-cols-2 gap-4">\r
          <EntityCard name="Tuhkan puolue" subtitle="Yhteisöllinen vastaliike — vanhan liiton perintö." color="primary" href="/world/faktiot/tuhkan-puolue">\r
            <Stack gap={2} className="mt-1">\r
              <Badge variant="ghost">3 alafaktiota</Badge>\r
            </Stack>\r
          </EntityCard>\r
          <EntityCard name="KW-konsortio" subtitle="Suurkonsortio — koneiston isännät." color="secondary" href="/world/faktiot/kw-konsortio">\r
            <Stack gap={2} className="mt-1">\r
              <Badge variant="ghost">3 alafaktiota</Badge>\r
            </Stack>\r
          </EntityCard>\r
        </div>\r
      </div>\r
    </MemoryRouter>
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <MemoryRouter>\r
      <Grid cols={3} gap={4} className="p-6">\r
        <EntityCard name="Tuhkan puolue" subtitle="Yhteisöllinen vastaliike." color="primary" href="/world/faktiot/tuhkan-puolue" />\r
        <EntityCard name="KW-konsortio" subtitle="Suurkonsortio." color="secondary" href="/world/faktiot/kw-konsortio" />\r
        <EntityCard name="Ekklesia" subtitle="Teatterinen kirkko." color="accent" href="/world/faktiot/ekklesia" />\r
        <EntityCard name="Muotinvalajat" subtitle="Agitaattorit ja propagandistit." color="primary" parentLabel="Tuhkan puolue" variant="npc" href="/world/faktiot/muotinvalajat" />\r
        <EntityCard name="Heimolaiset" subtitle="Yhteisöllinen kasvuliike." color="primary" parentLabel="Tuhkan puolue" variant="npc" href="/world/faktiot/heimolaiset" />\r
        <EntityCard name="Erottajat" subtitle="Separatistit." color="primary" parentLabel="Tuhkan puolue" variant="npc" href="/world/faktiot/erottajat" />\r
        <EntityCard name="Ratasvartio" subtitle="Erikoisjoukot." color="secondary" parentLabel="KW-konsortio" variant="npc" href="/world/faktiot/ratasvartio" />\r
        <EntityCard name="Logiikan Inkvisitio" subtitle="Ideologinen siivousosasto." color="secondary" parentLabel="KW-konsortio" variant="npc" href="/world/faktiot/logiikan-inkvisitio" />\r
        <EntityCard name="Haaskalinnut" subtitle="Opportunistit." color="secondary" parentLabel="KW-konsortio" variant="npc" href="/world/faktiot/haaskalinnut" />\r
        <EntityCard name="Kokemuspuolue" subtitle="Eletty tieto." color="primary" secondaryColor="accent" iconName="heart-pulse" parentLabel="Tuhkan puolue × Ekklesia" variant="faction" href="/world/faktiot/kokemuspuolue" />\r
      </Grid>\r
    </MemoryRouter>
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <MemoryRouter>\r
      <Grid cols={3} gap={6} className="p-6 max-w-6xl">\r
        <EntityCard name="Pyrkyri" subtitle="Tutkimuskeskuksen administraattori" color="secondary" parentLabel="KW-konsortio" variant="npc" href="/world/hahmot/pyrkyri" />\r
        <EntityCard name="Komentaja Uppoamaton Kolossi" subtitle="Enklaavin kenttäkomentaja" color="secondary" parentLabel="Ratasvartio" variant="npc" href="/world/hahmot/komentaja-uppoamaton-kolossi" />\r
        <EntityCard name="Tohtori Sydänmies" subtitle="Johtava erikoissyyttäjä" color="secondary" parentLabel="Logiikan Inkvisitio" variant="npc" href="/world/hahmot/tohtori-sydanmies" />\r
        <EntityCard name="Valkohanskainen Verikoira" subtitle="Erikoistutkinnan jahtikommodori" color="secondary" parentLabel="Ratasvartio" variant="npc" href="/world/hahmot/valkohanskainen-verikoira" />\r
        <EntityCard name="Hylätty Shakkikuningatar" subtitle="Entinen Megapaavi" color="accent" parentLabel="Ekklesia" variant="npc" href="/world/hahmot/hylatty-shakkikuningatar" />\r
        <EntityCard name="Keittiömestari Valkoinen" subtitle="Kartanon keittiömestari ja taloudenhoitaja" color="primary" parentLabel="Erottajat" variant="npc" href="/world/hahmot/keittiomestari-valkoinen" />\r
      </Grid>\r
    </MemoryRouter>
}`,...m.parameters?.docs?.source}}};const ra=["MainFaction","Subfaction","WithImage","HybridFaction","WithChildren","PowerTriad","AllFaktiotGrid","LongNpcNames"];export{c as AllFaktiotGrid,n as HybridFaction,m as LongNpcNames,r as MainFaction,s as PowerTriad,o as Subfaction,l as WithChildren,i as WithImage,ra as __namedExportsOrder,na as default};
