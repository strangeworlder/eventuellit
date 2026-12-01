import{j as e}from"./jsx-runtime-u17CrQMm.js";import{C as d,a as o,b as u,c as m}from"./Card-BI01hpMb.js";import{S as O}from"./Layout-C3RpJKq_.js";import{R as M,r as j}from"./iframe-BIqWFfWk.js";import{u as U,S as D}from"./usePillIndicator-BqYX2n15.js";import{c as I}from"./utils-Cybe0lA3.js";import{T as f}from"./Text-DrkO5D3k.js";import"./Heading-Blr4uC14.js";import"./Icon-Cor-yAyC.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./preload-helper-PPVm8Dsz.js";const _=j.createContext(void 0);function q(){const t=j.useContext(_);if(!t)throw new Error("Tabs components must be used within a Tabs provider");return t}const N=M.forwardRef(({value:t,defaultValue:s,onValueChange:c,className:h,...g},b)=>{const[x,k]=j.useState(s),l=t!==void 0,i=l?t:x,v=`tabs-${j.useId().replace(/:/g,"")}`,w=j.useCallback(V=>{l||k(V),c?.(V)},[l,c]);return e.jsx(_.Provider,{value:{value:i,onValueChange:w,idPrefix:v},children:e.jsx("div",{ref:b,className:I("flex flex-col",h),...g})})});N.displayName="Tabs";const P='[role="tab"]';function B(t){return t.getAttribute("aria-selected")==="true"}const L=M.forwardRef(({className:t,children:s,onKeyDown:c,onMouseOver:h,onMouseMove:g,onMouseLeave:b,onClick:x,style:k,...l},i)=>{const K=j.useCallback(a=>B(a),[]),{listRef:v,style:w,slime:V,handlers:R}=U({itemSelector:P,activeCheck:K}),E=j.useCallback(a=>{v.current=a,typeof i=="function"?i(a):i&&(i.current=a)},[i,v]),$=a=>{if(!v.current||a.target.getAttribute?.("role")!=="tab")return;const y=Array.from(v.current.querySelectorAll('[role="tab"]:not([disabled])'));if(!y.length)return;const A=document.activeElement instanceof HTMLElement?y.indexOf(document.activeElement):-1;let S=A,H=!1;switch(a.key){case"ArrowRight":S=(A+1)%y.length,H=!0;break;case"ArrowLeft":S=(A-1+y.length)%y.length,H=!0;break;case"Home":S=0,H=!0;break;case"End":S=y.length-1,H=!0;break}H&&(a.preventDefault(),y[S]?.focus()),c?.(a)};return e.jsxs("div",{ref:E,role:"tablist","aria-orientation":"horizontal",className:I("relative isolate flex flex-wrap items-end border-b-2 border-[var(--theme-primary)] mb-0 gap-1 px-4 mobile:px-0",t),style:{...w,...k},onKeyDown:$,onMouseOver:a=>{R.onMouseOver(a),h?.(a)},onMouseMove:a=>{R.onMouseMove(a),g?.(a)},onMouseLeave:a=>{R.onMouseLeave(),b?.(a)},onClick:a=>{R.onClick(a),x?.(a)},...l,children:[e.jsx(D,{slime:V}),s]})});L.displayName="TabsList";const n=M.forwardRef(({className:t,value:s,theme:c,onClick:h,...g},b)=>{const{value:x,onValueChange:k,idPrefix:l}=q(),i=x===s,K=`${l}-item-${s}`,v=`${l}-panel-${s}`;return e.jsx("button",{ref:b,role:"tab",type:"button","aria-selected":i,"aria-controls":v,id:K,tabIndex:i?0:-1,"data-theme":c,onClick:w=>{k?.(s),h?.(w)},className:I("relative z-10 cursor-pointer inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm mobile:text-base font-bold uppercase tracking-widest transition-all","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)]","disabled:pointer-events-none disabled:opacity-50","rounded-t-md","mb-[-2px]",i?"bg-transparent text-[var(--theme-primary)] border-2 border-transparent font-bold":"border-2 border-transparent bg-transparent text-[var(--theme-text)] hover:[text-shadow:0_0_15px_var(--theme-accent)] hover:text-[var(--theme-text)] font-semibold",t),...g})});n.displayName="TabsTrigger";const r=M.forwardRef(({className:t,value:s,...c},h)=>{const{value:g,idPrefix:b}=q(),x=g===s,k=`${b}-item-${s}`,l=`${b}-panel-${s}`;return x?e.jsx("div",{ref:h,role:"tabpanel",id:l,"aria-labelledby":k,className:I("animate-in fade-in duration-300",t),...c}):null});r.displayName="TabsContent";N.__docgenInfo={description:"Root for in-page tab panels: `TabsList` + `TabsTrigger` + `TabsContent`.\nFor router-linked top navigation, use `TopNav` / `TopNavLink` instead.\n\n@summary state-driven tab panels with ARIA tab pattern",methods:[],displayName:"Tabs",props:{value:{required:!1,tsType:{name:"string"},description:"The controlled value of the tab to activate. Use with `onValueChange`."},defaultValue:{required:!1,tsType:{name:"string"},description:"Initial tab when uncontrolled."},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Called when the active tab changes."}}};L.__docgenInfo={description:"",methods:[],displayName:"TabsList"};n.__docgenInfo={description:"",methods:[],displayName:"TabsTrigger",props:{value:{required:!0,tsType:{name:"string"},description:""},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};r.__docgenInfo={description:"",methods:[],displayName:"TabsContent",props:{value:{required:!0,tsType:{name:"string"},description:""}}};const te={title:"Suunnittelujarjestelma/Molekyylit/Tabs",component:N,parameters:{layout:"padded"},tags:["autodocs"]},T={render:()=>e.jsx("div",{className:"w-full max-w-2xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8",children:e.jsxs(N,{defaultValue:"visuals",children:[e.jsxs(L,{children:[e.jsx(n,{value:"stats",children:"Ominaisuudet"}),e.jsx(n,{value:"skills",children:"Taidot"}),e.jsx(n,{value:"visuals",children:"Ulkoasu"}),e.jsx(n,{value:"equipment",disabled:!0,children:"Varusteet"})]}),e.jsx(r,{value:"stats",children:e.jsxs(d,{children:[e.jsx(o,{children:e.jsx(u,{children:"Hahmon ominaisuudet"})}),e.jsx(m,{children:e.jsx("p",{children:"Määritä hahmon fyysiset ja henkiset ominaisuudet täällä."})})]})}),e.jsx(r,{value:"skills",children:e.jsxs(d,{children:[e.jsx(o,{children:e.jsx(u,{children:"Taidot ja kyvyt"})}),e.jsx(m,{children:e.jsx("p",{children:"Jaa taitopisteet ja valitse hahmon osaamiset."})})]})}),e.jsx(r,{value:"visuals",children:e.jsxs(d,{variant:"outline",children:[e.jsx(o,{children:e.jsx(u,{children:"Ulkoasun tiedot"})}),e.jsxs(m,{children:[e.jsx("p",{className:"mb-4",children:"Tässä voit määrittää, miltä hahmosi näyttää. Välilehti yhdistyy visuaalisesti sisältöalueeseen klassisen mapin tyyliin."}),e.jsx("div",{className:"h-24 w-24 bg-[var(--theme-secondary)]/20 border-2 border-[var(--theme-secondary)] rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-sm font-bold uppercase tracking-widest text-[var(--theme-secondary)]",children:"Muotokuva"})})]})]})}),e.jsx(r,{value:"equipment",children:e.jsx("p",{children:"Tämän sisällön ei pidä olla käytettävissä, koska välilehti on poistettu käytöstä."})})]})})},p={render:()=>e.jsx("div",{className:"w-full max-w-4xl grid gap-8 bg-background p-8",children:e.jsxs(d,{"data-theme":"inverted",className:"p-8 rounded-lg shadow-lg",children:[e.jsx(o,{children:e.jsx(u,{children:"Käänteinen teema"})}),e.jsx(m,{children:e.jsxs(N,{defaultValue:"tab1",children:[e.jsxs(L,{children:[e.jsx(n,{value:"tab1",children:"Käänteinen 1"}),e.jsx(n,{value:"tab2",children:"Käänteinen 2"}),e.jsx(n,{value:"tab3",children:"Käänteinen 3"})]}),e.jsx(r,{value:"tab1",children:e.jsx("div",{className:"p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]",children:"Sisältö käänteisen teeman välilehdelle 1."})}),e.jsx(r,{value:"tab2",children:e.jsx("div",{className:"p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]",children:"Sisältö käänteisen teeman välilehdelle 2."})}),e.jsx(r,{value:"tab3",children:e.jsx("div",{className:"p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]",children:"Sisältö käänteisen teeman välilehdelle 3."})})]})})]})})},C={render:()=>e.jsxs(O,{gap:6,className:"w-full max-w-3xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8",children:[e.jsx(f,{variant:"muted",children:"Liikuta osoitinta aktiivisen ja muiden välilehtien päällä tunteaksesi liman painon ja hitausmomentin. Klikkaa kaukaista välilehteä nähdäksesi viskoosin valumisen ja käyrämäisen asettumisen."}),e.jsxs(N,{defaultValue:"seula",children:[e.jsxs(L,{children:[e.jsx(n,{value:"seula",children:"Seula"}),e.jsx(n,{value:"syke",children:"Syke"}),e.jsx(n,{value:"verso",children:"Verso"}),e.jsx(n,{value:"alasin",children:"Alasin"}),e.jsx(n,{value:"krypta",children:"Krypta"})]}),e.jsx(r,{value:"seula",className:"pt-6",children:e.jsxs(d,{variant:"outline",children:[e.jsx(o,{children:e.jsx(u,{children:"Seula"})}),e.jsx(m,{children:e.jsx(f,{children:"Seulan tullilaiturit suodattavat kaiken Kynnykseen saapuvan liikenteen."})})]})}),e.jsx(r,{value:"syke",className:"pt-6",children:e.jsxs(d,{variant:"outline",children:[e.jsx(o,{children:e.jsx(u,{children:"Syke"})}),e.jsx(m,{children:e.jsx(f,{children:"Reaktorikammioiden lämpö pitää lähiasemien verkoston käynnissä."})})]})}),e.jsx(r,{value:"verso",className:"pt-6",children:e.jsxs(d,{variant:"outline",children:[e.jsx(o,{children:e.jsx(u,{children:"Verso"})}),e.jsx(m,{children:e.jsx(f,{children:"Biodomin kostea ilma kiertää suljetuissa viljelykupoleissa."})})]})}),e.jsx(r,{value:"alasin",className:"pt-6",children:e.jsxs(d,{variant:"outline",children:[e.jsx(o,{children:e.jsx(u,{children:"Alasin"})}),e.jsx(m,{children:e.jsx(f,{children:"Runkopalkkien vasarointi kaikuu telakkakuilujen läpi."})})]})}),e.jsx(r,{value:"krypta",className:"pt-6",children:e.jsxs(d,{variant:"outline",children:[e.jsx(o,{children:e.jsx(u,{children:"Krypta"})}),e.jsx(m,{children:e.jsx(f,{children:"Luukammioiden hiljaisuus leijuu nestemäisessä avaruudessa."})})]})})]})]})};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{code:`const Default = () => (
  <div className="w-full max-w-2xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8">
    <Tabs defaultValue="visuals">
      <TabsList>
        <TabsTrigger value="stats">Ominaisuudet</TabsTrigger>
        <TabsTrigger value="skills">Taidot</TabsTrigger>
        <TabsTrigger value="visuals">Ulkoasu</TabsTrigger>
        <TabsTrigger value="equipment" disabled>
          Varusteet
        </TabsTrigger>
      </TabsList>
      <TabsContent value="stats">
        <Card>
          <CardHeader>
            <CardTitle>Hahmon ominaisuudet</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Määritä hahmon fyysiset ja henkiset ominaisuudet täällä.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="skills">
        <Card>
          <CardHeader>
            <CardTitle>Taidot ja kyvyt</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Jaa taitopisteet ja valitse hahmon osaamiset.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="visuals">
        <Card variant="outline">
          <CardHeader>
            <CardTitle>Ulkoasun tiedot</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              Tässä voit määrittää, miltä hahmosi näyttää. Välilehti yhdistyy
              visuaalisesti sisältöalueeseen klassisen mapin tyyliin.
            </p>
            <div className="h-24 w-24 bg-[var(--theme-secondary)]/20 border-2 border-[var(--theme-secondary)] rounded-full flex items-center justify-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[var(--theme-secondary)]">
                Muotokuva
              </span>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="equipment">
        <p>
          Tämän sisällön ei pidä olla käytettävissä, koska välilehti on
          poistettu käytöstä.
        </p>
      </TabsContent>
    </Tabs>
  </div>
);
`,...T.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const Themed = () => (
  <div className="w-full max-w-4xl grid gap-8 bg-background p-8">
    <Card data-theme="inverted" className="p-8 rounded-lg shadow-lg">
      <CardHeader>
        <CardTitle>Käänteinen teema</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="tab1">
          <TabsList>
            <TabsTrigger value="tab1">Käänteinen 1</TabsTrigger>
            <TabsTrigger value="tab2">Käänteinen 2</TabsTrigger>
            <TabsTrigger value="tab3">Käänteinen 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <div className="p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]">
              Sisältö käänteisen teeman välilehdelle 1.
            </div>
          </TabsContent>
          <TabsContent value="tab2">
            <div className="p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]">
              Sisältö käänteisen teeman välilehdelle 2.
            </div>
          </TabsContent>
          <TabsContent value="tab3">
            <div className="p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]">
              Sisältö käänteisen teeman välilehdelle 3.
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  </div>
);
`,...p.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{code:`const LimaMetaballit = () => (
  <Stack
    gap={6}
    className="w-full max-w-3xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8"
  >
    <Text variant="muted">
      Liikuta osoitinta aktiivisen ja muiden välilehtien päällä tunteaksesi
      liman painon ja hitausmomentin. Klikkaa kaukaista välilehteä nähdäksesi
      viskoosin valumisen ja käyrämäisen asettumisen.
    </Text>
    <Tabs defaultValue="seula">
      <TabsList>
        <TabsTrigger value="seula">Seula</TabsTrigger>
        <TabsTrigger value="syke">Syke</TabsTrigger>
        <TabsTrigger value="verso">Verso</TabsTrigger>
        <TabsTrigger value="alasin">Alasin</TabsTrigger>
        <TabsTrigger value="krypta">Krypta</TabsTrigger>
      </TabsList>
      <TabsContent value="seula" className="pt-6">
        <Card variant="outline">
          <CardHeader>
            <CardTitle>Seula</CardTitle>
          </CardHeader>
          <CardContent>
            <Text>
              Seulan tullilaiturit suodattavat kaiken Kynnykseen saapuvan
              liikenteen.
            </Text>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="syke" className="pt-6">
        <Card variant="outline">
          <CardHeader>
            <CardTitle>Syke</CardTitle>
          </CardHeader>
          <CardContent>
            <Text>
              Reaktorikammioiden lämpö pitää lähiasemien verkoston käynnissä.
            </Text>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="verso" className="pt-6">
        <Card variant="outline">
          <CardHeader>
            <CardTitle>Verso</CardTitle>
          </CardHeader>
          <CardContent>
            <Text>
              Biodomin kostea ilma kiertää suljetuissa viljelykupoleissa.
            </Text>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="alasin" className="pt-6">
        <Card variant="outline">
          <CardHeader>
            <CardTitle>Alasin</CardTitle>
          </CardHeader>
          <CardContent>
            <Text>Runkopalkkien vasarointi kaikuu telakkakuilujen läpi.</Text>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="krypta" className="pt-6">
        <Card variant="outline">
          <CardHeader>
            <CardTitle>Krypta</CardTitle>
          </CardHeader>
          <CardContent>
            <Text>
              Luukammioiden hiljaisuus leijuu nestemäisessä avaruudessa.
            </Text>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  </Stack>
);
`,...C.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-full max-w-2xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8">\r
      <Tabs defaultValue="visuals">\r
        <TabsList>\r
          <TabsTrigger value="stats">Ominaisuudet</TabsTrigger>\r
          <TabsTrigger value="skills">Taidot</TabsTrigger>\r
          <TabsTrigger value="visuals">Ulkoasu</TabsTrigger>\r
          <TabsTrigger value="equipment" disabled>\r
            Varusteet\r
          </TabsTrigger>\r
        </TabsList>\r
        <TabsContent value="stats">\r
          <Card>\r
            <CardHeader>\r
              <CardTitle>Hahmon ominaisuudet</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <p>Määritä hahmon fyysiset ja henkiset ominaisuudet täällä.</p>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
        <TabsContent value="skills">\r
          <Card>\r
            <CardHeader>\r
              <CardTitle>Taidot ja kyvyt</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <p>Jaa taitopisteet ja valitse hahmon osaamiset.</p>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
        <TabsContent value="visuals">\r
          <Card variant="outline">\r
            <CardHeader>\r
              <CardTitle>Ulkoasun tiedot</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <p className="mb-4">\r
                Tässä voit määrittää, miltä hahmosi näyttää. Välilehti yhdistyy visuaalisesti\r
                sisältöalueeseen klassisen mapin tyyliin.\r
              </p>\r
              <div className="h-24 w-24 bg-[var(--theme-secondary)]/20 border-2 border-[var(--theme-secondary)] rounded-full flex items-center justify-center">\r
                <span className="text-sm font-bold uppercase tracking-widest text-[var(--theme-secondary)]">\r
                  Muotokuva\r
                </span>\r
              </div>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
        <TabsContent value="equipment">\r
          <p>Tämän sisällön ei pidä olla käytettävissä, koska välilehti on poistettu käytöstä.</p>\r
        </TabsContent>\r
      </Tabs>\r
    </div>
}`,...T.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-full max-w-4xl grid gap-8 bg-background p-8">\r
      <Card data-theme="inverted" className="p-8 rounded-lg shadow-lg">\r
        <CardHeader>\r
          <CardTitle>Käänteinen teema</CardTitle>\r
        </CardHeader>\r
        <CardContent>\r
          <Tabs defaultValue="tab1">\r
            <TabsList>\r
              <TabsTrigger value="tab1">Käänteinen 1</TabsTrigger>\r
              <TabsTrigger value="tab2">Käänteinen 2</TabsTrigger>\r
              <TabsTrigger value="tab3">Käänteinen 3</TabsTrigger>\r
            </TabsList>\r
            <TabsContent value="tab1">\r
              <div className="p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]">\r
                Sisältö käänteisen teeman välilehdelle 1.\r
              </div>\r
            </TabsContent>\r
            <TabsContent value="tab2">\r
              <div className="p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]">\r
                Sisältö käänteisen teeman välilehdelle 2.\r
              </div>\r
            </TabsContent>\r
            <TabsContent value="tab3">\r
              <div className="p-6 bg-[var(--theme-primary)]/10 rounded-b-lg border-2 border-t-0 border-[var(--theme-primary)]">\r
                Sisältö käänteisen teeman välilehdelle 3.\r
              </div>\r
            </TabsContent>\r
          </Tabs>\r
        </CardContent>\r
      </Card>\r
    </div>
}`,...p.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Stack gap={6} className="w-full max-w-3xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8">\r
      <Text variant="muted">\r
        Liikuta osoitinta aktiivisen ja muiden välilehtien päällä tunteaksesi liman painon ja\r
        hitausmomentin. Klikkaa kaukaista välilehteä nähdäksesi viskoosin valumisen ja käyrämäisen\r
        asettumisen.\r
      </Text>\r
      <Tabs defaultValue="seula">\r
        <TabsList>\r
          <TabsTrigger value="seula">Seula</TabsTrigger>\r
          <TabsTrigger value="syke">Syke</TabsTrigger>\r
          <TabsTrigger value="verso">Verso</TabsTrigger>\r
          <TabsTrigger value="alasin">Alasin</TabsTrigger>\r
          <TabsTrigger value="krypta">Krypta</TabsTrigger>\r
        </TabsList>\r
        <TabsContent value="seula" className="pt-6">\r
          <Card variant="outline">\r
            <CardHeader>\r
              <CardTitle>Seula</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <Text>Seulan tullilaiturit suodattavat kaiken Kynnykseen saapuvan liikenteen.</Text>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
        <TabsContent value="syke" className="pt-6">\r
          <Card variant="outline">\r
            <CardHeader>\r
              <CardTitle>Syke</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <Text>Reaktorikammioiden lämpö pitää lähiasemien verkoston käynnissä.</Text>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
        <TabsContent value="verso" className="pt-6">\r
          <Card variant="outline">\r
            <CardHeader>\r
              <CardTitle>Verso</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <Text>Biodomin kostea ilma kiertää suljetuissa viljelykupoleissa.</Text>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
        <TabsContent value="alasin" className="pt-6">\r
          <Card variant="outline">\r
            <CardHeader>\r
              <CardTitle>Alasin</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <Text>Runkopalkkien vasarointi kaikuu telakkakuilujen läpi.</Text>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
        <TabsContent value="krypta" className="pt-6">\r
          <Card variant="outline">\r
            <CardHeader>\r
              <CardTitle>Krypta</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <Text>Luukammioiden hiljaisuus leijuu nestemäisessä avaruudessa.</Text>\r
            </CardContent>\r
          </Card>\r
        </TabsContent>\r
      </Tabs>\r
    </Stack>
}`,...C.parameters?.docs?.source}}};const se=["Default","Themed","LimaMetaballit"];export{T as Default,C as LimaMetaballit,p as Themed,se as __namedExportsOrder,te as default};
