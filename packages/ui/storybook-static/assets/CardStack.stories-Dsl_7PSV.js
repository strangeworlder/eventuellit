import{j as a}from"./jsx-runtime-u17CrQMm.js";import{A as B}from"./AspectTag-CU7AppxH.js";import{B as b}from"./Button-BtuI7zOG.js";import{C as W,a as F,b as G,c as Q}from"./Card-BI01hpMb.js";import{R as P,r as k}from"./iframe-BIqWFfWk.js";import{u as U}from"./Theme-dzNtKhPL.js";import{c as y}from"./utils-Cybe0lA3.js";import{D as X}from"./DiceIcon-BtUSjqjQ.js";import"./Icon-Cor-yAyC.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Heading-Blr4uC14.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./preload-helper-PPVm8Dsz.js";const p=P.forwardRef(({className:t,theme:g,children:C,label:u,activeIndex:j,defaultActiveIndex:w=0,onActiveIndexChange:i,maxPeekLayers:S=2,showControls:V=!0,deckAriaLabel:I,onKeyDown:D,...E},K)=>{const _=U(),L=g??_,z=k.useId(),N=P.Children.toArray(C).filter(P.isValidElement),e=N.length,T=j!==void 0,[q,O]=k.useState(w),h=T?j:q,[n,x]=k.useState(null),f=k.useCallback(s=>{T||O(s),i?.(s)},[T,i]),M=k.useCallback(s=>{if(s?.stopPropagation(),e<=1||n!==null)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){f((h+1)%e);return}x("next"),setTimeout(()=>{f((h+1)%e),x(null)},220)},[e,n,h,f]),R=k.useCallback(s=>{if(s?.stopPropagation(),e<=1||n!==null)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){f((h-1+e)%e);return}x("prev"),setTimeout(()=>{f((h-1+e)%e),x(null)},220)},[e,n,h,f]),H=s=>{e>1&&(s.key==="ArrowRight"?(s.preventDefault(),M()):s.key==="ArrowLeft"&&(s.preventDefault(),R())),D?.(s)};if(k.useEffect(()=>{x(null)},[]),e===0)return null;if(e===1)return a.jsx("div",{ref:K,"data-theme":L,className:y("w-full font-sans",t),...E,children:N[0]});const A=Math.min(S,e-1),$=e>=4,v=(h%e+e)%e,Y=N[v];return a.jsxs("section",{ref:K,"data-theme":L,"aria-roledescription":"korttipakka","aria-label":I??(typeof u=="string"?u:"Korttipakka"),onKeyDown:H,className:y("w-full font-sans flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] rounded-2xl transition-shadow",t),...E,children:[V&&a.jsxs("div",{id:`${z}-controls`,className:"flex items-center justify-between mb-2.5 px-1 min-h-[1.75rem]",children:[a.jsxs("div",{className:"flex items-center gap-2 overflow-hidden",children:[u&&a.jsx("span",{className:"font-bold text-xs uppercase tracking-wider text-text-muted truncate",children:u}),a.jsxs("span",{className:"inline-flex items-center px-2 py-0.5 rounded-full text-[length:var(--font-size-2xs)] font-black tracking-widest uppercase bg-[var(--theme-surface-tint)] text-[var(--theme-secondary)] border border-[var(--theme-border-soft)] shrink-0","aria-live":"polite",children:[v+1," / ",e]})]}),a.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[a.jsx(b,{variant:"chevron",chevronDirection:"left",size:"compact","aria-label":`Edellinen kortti (näytetään ${v===0?e:v} / ${e})`,onClick:R,disabled:n!==null}),a.jsx(b,{variant:"chevron",chevronDirection:"right",size:"compact","aria-label":`Seuraava kortti, siirrä pohjalle (näytetään ${(v+1)%e+1} / ${e})`,onClick:M,disabled:n!==null})]})]}),a.jsxs("div",{className:y("relative isolate w-full transition-all duration-300",A>0?"pb-3.5 tablet:pb-4":""),children:[A>=2&&a.jsx("div",{"aria-hidden":"true",className:y("absolute inset-0 rounded-xl bg-[var(--theme-bg)] border-2 border-[var(--theme-border-soft)] pointer-events-none transition-all duration-300 ease-out z-0 origin-top","translate-y-4 tablet:translate-y-5 scale-[0.96] opacity-60",$&&"shadow-[0_4px_0_0_var(--theme-border-soft),0_8px_0_0_color-mix(in_srgb,var(--theme-border-soft)_45%,transparent)]",n==="next"&&"translate-y-2.5 tablet:translate-y-3 scale-[0.98] opacity-80",n==="prev"&&"translate-y-6 tablet:translate-y-7 scale-[0.94] opacity-40")}),A>=1&&a.jsx("div",{"aria-hidden":"true",className:y("absolute inset-0 rounded-xl bg-[var(--theme-bg)] border-2 border-[var(--theme-border-soft)] shadow-md pointer-events-none transition-all duration-300 ease-out z-10 origin-top","translate-y-2 tablet:translate-y-2.5 scale-[0.98] opacity-80",n==="next"&&"translate-y-0 scale-100 opacity-100",n==="prev"&&"translate-y-4 tablet:translate-y-5 scale-[0.96] opacity-60")}),a.jsx("div",{className:y("relative z-20 w-full transition-all duration-200 ease-out origin-center",n==="next"&&"translate-x-8 -translate-y-3 rotate-2 scale-[1.01] opacity-75 shadow-lg",n==="prev"&&"-translate-x-8 -translate-y-1 -rotate-2 scale-[0.98] opacity-75 shadow-lg"),children:Y})]})]})});p.displayName="CardStack";p.__docgenInfo={description:`Organism that renders a stack of cards with physical deck layering and smooth
"deal to bottom" cycling animation.

- **1 card:** Renders the single card directly without stack offsets or controls.
- **2–3 cards:** Displays 1 or 2 tactile peek layers behind the active card.
- **4+ cards:** Caps visual peek layers at 2 while adding a thick-deck affordance and counter.

@summary card deck container; stacks cards with peek layers and deal-to-bottom cycling`,methods:[],displayName:"CardStack",props:{theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"The theme context to apply, which modifies CSS variables"},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"The stacked cards (1 or more React elements, typically `<Card>` components)"},label:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:'Optional label displayed next to the counter in the header strip (e.g. "Pelaaja: Petri")'},activeIndex:{required:!1,tsType:{name:"number"},description:"Controlled active index (0-based)"},defaultActiveIndex:{required:!1,tsType:{name:"number"},description:"Default active index for uncontrolled mode (defaults to 0)",defaultValue:{value:"0",computed:!1}},onActiveIndexChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(index: number) => void",signature:{arguments:[{type:{name:"number"},name:"index"}],return:{name:"void"}}},description:"Callback fired when the active card changes"},maxPeekLayers:{required:!1,tsType:{name:"number"},description:"Maximum number of peeked background layers to render behind the active card (defaults to 2)",defaultValue:{value:"2",computed:!1}},showControls:{required:!1,tsType:{name:"boolean"},description:"Whether to show the navigation controls bar (defaults to true)",defaultValue:{value:"true",computed:!1}},deckAriaLabel:{required:!1,tsType:{name:"string"},description:"Accessible label for the card stack region"}}};const pa={title:"Suunnittelujarjestelma/Organismit/CardStack",component:p,parameters:{layout:"centered",docs:{description:{component:`\`CardStack\` on organismi, joka pinoaa useampia kortteja fyysiseksi korttipakaksi.\r
Se näyttää päällimmäisen kortin takana hienovaraisia porrastettuja taustakerroksia\r
ja tarjoaa sujuvan "siirrä pohjalle" -animaation pakkaa selattaessa.\r

### Ominaisuudet:\r
- **1 kortti:** Toimii tavanomaisena yksittäiskorttina ilman ohjaimia tai pinoefektiä.\r
- **2–3 korttia:** Näyttää 1 tai 2 porrastettua taustakerrosta ja pakan selausohjaimet.\r
- **4+ korttia:** Rajaa taustakerrokset kahteen layoutin säilyttämiseksi, mutta viestii\r
  pakan paksuudesta lisävarjostuksella ja selkeällä tilaindikaattorilla (esim. \`1 / 5\`).\r
- **Esteettömyys:** Tukee nuolinäppäimiä (Vasen/Oikea) ja kunnioittaa \`prefers-reduced-motion\` -asetusta.`}}},tags:["autodocs"],args:{maxPeekLayers:2,showControls:!0},argTypes:{theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"],description:"Teemakonteksti, joka ohjaa pakan ja sen elementtien värejä."},label:{control:"text",description:"Pakan yläpuolella näkyvä ryhmäotsikko tai pelaajan nimi."},maxPeekLayers:{control:"number",description:"Maksimimäärä näkyviä taustakerroksia pakan takana."},showControls:{control:"boolean",description:"Näytetäänkö pakan selausohjaimet."}}};function r({name:t,archetype:g,anchor:C,harmit:u,sisuCounts:j,owner:w}){return a.jsxs(W,{variant:"interactive",className:"w-[320px] tablet:w-[360px]",children:[a.jsxs(F,{children:[a.jsx(G,{children:t}),a.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-widest text-[var(--theme-secondary)]",children:g}),C&&a.jsx(B,{variant:"anchor",text:C,readOnly:!0})]})]}),a.jsx(Q,{variant:"dense",children:a.jsxs("div",{className:"flex flex-col gap-3 w-full",children:[a.jsxs("div",{className:"flex justify-between items-center w-full text-sm",children:[a.jsxs("span",{className:"text-text-muted",children:["Harmit:"," ",a.jsxs("span",{className:u>=5?"font-bold text-[var(--theme-accent)]":u>0?"font-bold text-[var(--theme-primary)]":"font-medium text-[var(--theme-text)]",children:[u," / 5"]})]}),a.jsxs("span",{className:"text-text-muted inline-flex items-center gap-1.5",children:["Sisu:",j.map(({faces:i,count:S})=>a.jsxs("span",{className:"inline-flex items-center gap-0.5",children:[a.jsxs("span",{className:"font-medium text-[var(--theme-text)]",children:[S,"×"]}),a.jsx(X,{faces:i,size:"sm"})]},i))]})]}),w&&a.jsxs("p",{className:"text-xs text-text-subtle border-t border-[var(--theme-border-soft)] pt-2 mt-1",children:["Pelaaja: ",w,a.jsx("span",{className:"ml-2 text-[length:var(--font-size-2xs)] font-black tracking-widest text-[var(--theme-secondary)] uppercase",children:"sinun"})]}),a.jsxs("div",{className:"border-t border-[var(--theme-border-soft)] pt-2 mt-1 flex gap-2",children:[a.jsx(b,{variant:"outline",size:"sm",onClick:i=>i.stopPropagation(),children:"Valmistaudu"}),a.jsx(b,{variant:"solid",size:"sm",onClick:i=>i.stopPropagation(),children:"Hahmosivu"})]})]})})]})}const o={args:{label:"Pelaaja: Petri (3 hahmoa)"},render:t=>a.jsx("div",{className:"p-8 max-w-sm",children:a.jsxs(p,{...t,children:[a.jsx(r,{name:"Kaarlo Rautio",archetype:"Sotilas",anchor:"Torni",harmit:1,sisuCounts:[{faces:6,count:2}],owner:"Petri"}),a.jsx(r,{name:"Veera Lind",archetype:"Ekspertti",anchor:"Tähti",harmit:0,sisuCounts:[{faces:6,count:1},{faces:8,count:1}],owner:"Petri"}),a.jsx(r,{name:"Mikael Vesi",archetype:"Sotilas",harmit:3,sisuCounts:[{faces:10,count:1}],owner:"Petri"})]})})},c={args:{label:"Pelaaja: Anna (2 hahmoa)"},render:t=>a.jsx("div",{className:"p-8 max-w-sm",children:a.jsxs(p,{...t,children:[a.jsx(r,{name:"Aura Korhonen",archetype:"Ekspertti",anchor:"Kuningatar",harmit:0,sisuCounts:[{faces:8,count:2}],owner:"Anna"}),a.jsx(r,{name:"Samu Lehto",archetype:"Sotilas",harmit:2,sisuCounts:[{faces:6,count:1}],owner:"Anna"})]})})},l={args:{label:"Pelaaja: Matti (1 hahmo)"},render:t=>a.jsx("div",{className:"p-8 max-w-sm",children:a.jsx(p,{...t,children:a.jsx(r,{name:"Eeva Mäki",archetype:"Ekspertti",anchor:"Aurinko",harmit:0,sisuCounts:[{faces:6,count:3}],owner:"Matti"})})})},m={args:{label:"Arkisto (5 hahmoa)"},render:t=>a.jsx("div",{className:"p-8 max-w-sm",children:a.jsxs(p,{...t,children:[a.jsx(r,{name:"Kaarlo Rautio",archetype:"Sotilas",anchor:"Torni",harmit:1,sisuCounts:[{faces:6,count:2}],owner:"Arkisto"}),a.jsx(r,{name:"Veera Lind",archetype:"Ekspertti",anchor:"Tähti",harmit:0,sisuCounts:[{faces:8,count:1}],owner:"Arkisto"}),a.jsx(r,{name:"Mikael Vesi",archetype:"Sotilas",harmit:4,sisuCounts:[{faces:6,count:1}],owner:"Arkisto"}),a.jsx(r,{name:"Tuomo Kivi",archetype:"Ekspertti",harmit:0,sisuCounts:[{faces:12,count:1}],owner:"Arkisto"}),a.jsx(r,{name:"Helmi Jalo",archetype:"Sotilas",harmit:5,sisuCounts:[],owner:"Arkisto"})]})})},d={args:{theme:"inverted",label:"Pelaaja: Laura"},render:t=>a.jsx("div",{className:"p-8 max-w-sm","data-theme":"inverted",children:a.jsxs(p,{...t,children:[a.jsx(r,{name:"Laura Salo",archetype:"Ekspertti",anchor:"Maailma",harmit:0,sisuCounts:[{faces:8,count:2}],owner:"Laura"}),a.jsx(r,{name:"Kasperi Ilma",archetype:"Sotilas",harmit:1,sisuCounts:[{faces:6,count:2}],owner:"Laura"})]})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Default = () => (
  <div className="p-8 max-w-sm">
    <CardStack maxPeekLayers={2} showControls label="Pelaaja: Petri (3 hahmoa)">
      <SampleCharacterCard
        name="Kaarlo Rautio"
        archetype="Sotilas"
        anchor="Torni"
        harmit={1}
        sisuCounts={[{ faces: 6, count: 2 }]}
        owner="Petri"
      />
      <SampleCharacterCard
        name="Veera Lind"
        archetype="Ekspertti"
        anchor="Tähti"
        harmit={0}
        sisuCounts={[
          { faces: 6, count: 1 },
          { faces: 8, count: 1 },
        ]}
        owner="Petri"
      />
      <SampleCharacterCard
        name="Mikael Vesi"
        archetype="Sotilas"
        harmit={3}
        sisuCounts={[{ faces: 10, count: 1 }]}
        owner="Petri"
      />
    </CardStack>
  </div>
);
`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const KaksiKorttia = () => (
  <div className="p-8 max-w-sm">
    <CardStack maxPeekLayers={2} showControls label="Pelaaja: Anna (2 hahmoa)">
      <SampleCharacterCard
        name="Aura Korhonen"
        archetype="Ekspertti"
        anchor="Kuningatar"
        harmit={0}
        sisuCounts={[{ faces: 8, count: 2 }]}
        owner="Anna"
      />
      <SampleCharacterCard
        name="Samu Lehto"
        archetype="Sotilas"
        harmit={2}
        sisuCounts={[{ faces: 6, count: 1 }]}
        owner="Anna"
      />
    </CardStack>
  </div>
);
`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const YksiKortti = () => (
  <div className="p-8 max-w-sm">
    <CardStack maxPeekLayers={2} showControls label="Pelaaja: Matti (1 hahmo)">
      <SampleCharacterCard
        name="Eeva Mäki"
        archetype="Ekspertti"
        anchor="Aurinko"
        harmit={0}
        sisuCounts={[{ faces: 6, count: 3 }]}
        owner="Matti"
      />
    </CardStack>
  </div>
);
`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const NeljaTaiEnemman = () => (
  <div className="p-8 max-w-sm">
    <CardStack maxPeekLayers={2} showControls label="Arkisto (5 hahmoa)">
      <SampleCharacterCard
        name="Kaarlo Rautio"
        archetype="Sotilas"
        anchor="Torni"
        harmit={1}
        sisuCounts={[{ faces: 6, count: 2 }]}
        owner="Arkisto"
      />
      <SampleCharacterCard
        name="Veera Lind"
        archetype="Ekspertti"
        anchor="Tähti"
        harmit={0}
        sisuCounts={[{ faces: 8, count: 1 }]}
        owner="Arkisto"
      />
      <SampleCharacterCard
        name="Mikael Vesi"
        archetype="Sotilas"
        harmit={4}
        sisuCounts={[{ faces: 6, count: 1 }]}
        owner="Arkisto"
      />
      <SampleCharacterCard
        name="Tuomo Kivi"
        archetype="Ekspertti"
        harmit={0}
        sisuCounts={[{ faces: 12, count: 1 }]}
        owner="Arkisto"
      />
      <SampleCharacterCard
        name="Helmi Jalo"
        archetype="Sotilas"
        harmit={5}
        sisuCounts={[]}
        owner="Arkisto"
      />
    </CardStack>
  </div>
);
`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const InvertedTheme = () => (
  <div className="p-8 max-w-sm" data-theme="inverted">
    <CardStack
      maxPeekLayers={2}
      showControls
      theme="inverted"
      label="Pelaaja: Laura"
    >
      <SampleCharacterCard
        name="Laura Salo"
        archetype="Ekspertti"
        anchor="Maailma"
        harmit={0}
        sisuCounts={[{ faces: 8, count: 2 }]}
        owner="Laura"
      />
      <SampleCharacterCard
        name="Kasperi Ilma"
        archetype="Sotilas"
        harmit={1}
        sisuCounts={[{ faces: 6, count: 2 }]}
        owner="Laura"
      />
    </CardStack>
  </div>
);
`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pelaaja: Petri (3 hahmoa)"
  },
  render: args => <div className="p-8 max-w-sm">\r
      <CardStack {...args}>\r
        <SampleCharacterCard name="Kaarlo Rautio" archetype="Sotilas" anchor="Torni" harmit={1} sisuCounts={[{
        faces: 6,
        count: 2
      }]} owner="Petri" />\r
        <SampleCharacterCard name="Veera Lind" archetype="Ekspertti" anchor="Tähti" harmit={0} sisuCounts={[{
        faces: 6,
        count: 1
      }, {
        faces: 8,
        count: 1
      }]} owner="Petri" />\r
        <SampleCharacterCard name="Mikael Vesi" archetype="Sotilas" harmit={3} sisuCounts={[{
        faces: 10,
        count: 1
      }]} owner="Petri" />\r
      </CardStack>\r
    </div>
}`,...o.parameters?.docs?.source},description:{story:"Tyypillinen 3 kortin pakka pelaajan hahmoista.",...o.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pelaaja: Anna (2 hahmoa)"
  },
  render: args => <div className="p-8 max-w-sm">\r
      <CardStack {...args}>\r
        <SampleCharacterCard name="Aura Korhonen" archetype="Ekspertti" anchor="Kuningatar" harmit={0} sisuCounts={[{
        faces: 8,
        count: 2
      }]} owner="Anna" />\r
        <SampleCharacterCard name="Samu Lehto" archetype="Sotilas" harmit={2} sisuCounts={[{
        faces: 6,
        count: 1
      }]} owner="Anna" />\r
      </CardStack>\r
    </div>
}`,...c.parameters?.docs?.source},description:{story:"Kahden kortin pakka. Taustalla näkyy yksi peilaava korttikerros.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pelaaja: Matti (1 hahmo)"
  },
  render: args => <div className="p-8 max-w-sm">\r
      <CardStack {...args}>\r
        <SampleCharacterCard name="Eeva Mäki" archetype="Ekspertti" anchor="Aurinko" harmit={0} sisuCounts={[{
        faces: 6,
        count: 3
      }]} owner="Matti" />\r
      </CardStack>\r
    </div>
}`,...l.parameters?.docs?.source},description:{story:"Yksittäisen kortin reunatapaus. Renderöityy suoraan tavanomaisena korttina ilman ohjaimia tai pinoefektiä.",...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Arkisto (5 hahmoa)"
  },
  render: args => <div className="p-8 max-w-sm">\r
      <CardStack {...args}>\r
        <SampleCharacterCard name="Kaarlo Rautio" archetype="Sotilas" anchor="Torni" harmit={1} sisuCounts={[{
        faces: 6,
        count: 2
      }]} owner="Arkisto" />\r
        <SampleCharacterCard name="Veera Lind" archetype="Ekspertti" anchor="Tähti" harmit={0} sisuCounts={[{
        faces: 8,
        count: 1
      }]} owner="Arkisto" />\r
        <SampleCharacterCard name="Mikael Vesi" archetype="Sotilas" harmit={4} sisuCounts={[{
        faces: 6,
        count: 1
      }]} owner="Arkisto" />\r
        <SampleCharacterCard name="Tuomo Kivi" archetype="Ekspertti" harmit={0} sisuCounts={[{
        faces: 12,
        count: 1
      }]} owner="Arkisto" />\r
        <SampleCharacterCard name="Helmi Jalo" archetype="Sotilas" harmit={5} sisuCounts={[]} owner="Arkisto" />\r
      </CardStack>\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:"Suuri pakka (5 korttia). Taustakerrokset on rajattu kahteen, jotta asettelu ei veny,\r\nmutta paksuudesta viestitään lisävarjostuksella ja `1 / 5` -laskurilla.",...m.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    theme: "inverted",
    label: "Pelaaja: Laura"
  },
  render: args => <div className="p-8 max-w-sm" data-theme="inverted">\r
      <CardStack {...args}>\r
        <SampleCharacterCard name="Laura Salo" archetype="Ekspertti" anchor="Maailma" harmit={0} sisuCounts={[{
        faces: 8,
        count: 2
      }]} owner="Laura" />\r
        <SampleCharacterCard name="Kasperi Ilma" archetype="Sotilas" harmit={1} sisuCounts={[{
        faces: 6,
        count: 2
      }]} owner="Laura" />\r
      </CardStack>\r
    </div>
}`,...d.parameters?.docs?.source},description:{story:"Vaalea inverted-teema.",...d.parameters?.docs?.description}}};const ha=["Default","KaksiKorttia","YksiKortti","NeljaTaiEnemman","InvertedTheme"];export{o as Default,d as InvertedTheme,c as KaksiKorttia,m as NeljaTaiEnemman,l as YksiKortti,ha as __namedExportsOrder,pa as default};
