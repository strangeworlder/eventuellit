import{j as t}from"./jsx-runtime-u17CrQMm.js";import{B as a}from"./Button-BtuI7zOG.js";import{S as w}from"./Layout-C3RpJKq_.js";import{R as n}from"./iframe-BIqWFfWk.js";import{R as z}from"./index-BIDpVsgo.js";import{I as S}from"./Icon-Cor-yAyC.js";import{c as V}from"./utils-Cybe0lA3.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-LcHA_A-O.js";const P=n.createContext(null);function u(){const e=n.useContext(P);if(!e)throw new Error("useToast must be used inside <ToastProvider>");return e}const B={info:"info",success:"circle-check",error:"circle-x",warning:"alert-triangle"},O={info:"border-[var(--theme-secondary)] text-[var(--theme-secondary)]",success:"border-[var(--theme-toast-success)] text-[var(--theme-toast-success)]",error:"border-[var(--theme-primary)] text-[var(--theme-primary)]",warning:"border-[var(--theme-toast-warning)] text-[var(--theme-toast-warning)]"},E=4e3,R=n.memo(function({item:r,onDismiss:s}){const{id:l,message:c,variant:i="info",duration:m=E,action:p}=r,[h,T]=n.useState(!1),d=n.useCallback(()=>{T(!0),setTimeout(()=>s(l),250)},[l,s]);return n.useEffect(()=>{if(m===0)return;const o=setTimeout(d,m);return()=>clearTimeout(o)},[d,m]),t.jsxs("div",{role:"alert","aria-live":"polite","aria-atomic":"true",className:V("relative flex items-start gap-3 rounded-lg border bg-[var(--theme-bg)] px-4 py-3 shadow-[var(--shadow-overlay)] font-sans","transition-all duration-[var(--motion-duration-base)]",O[i],h?"opacity-0 translate-x-4":"opacity-100 translate-x-0"),children:[t.jsx(S,{name:B[i],size:18,className:"mt-0.5 shrink-0","aria-hidden":"true"}),t.jsxs("div",{className:"flex-1 min-w-0",children:[t.jsx("p",{className:"text-sm text-[var(--theme-text)] leading-snug",children:c}),p&&t.jsx("button",{type:"button",onClick:()=>{p.onClick(),d()},className:"mt-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--theme-secondary)] hover:text-[var(--theme-text)] transition-colors",children:p.label})]}),t.jsx(a,{variant:"ghost-subtle",size:"icon",onClick:d,"aria-label":"Sulje ilmoitus",className:"shrink-0 h-6 w-6 min-w-0 -mt-0.5 -mr-1",children:t.jsx(S,{name:"x",size:14})})]})});function I(e){const[r,s]=n.useState(void 0);return n.useLayoutEffect(()=>{if(e)return;const l=()=>{const i=document.documentElement.getAttribute("data-theme");if(i){s(i);return}const m=document.querySelector("[data-theme]")?.getAttribute("data-theme");s(m??void 0)};l();const c=new MutationObserver(l);return c.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),c.observe(document.body,{attributes:!0,attributeFilter:["data-theme"]}),()=>c.disconnect()},[e]),e??r}const A={"top-right":"top-8 right-8 items-end","top-center":"top-8 left-1/2 -translate-x-1/2 items-center","bottom-right":"bottom-8 right-8 items-end","bottom-center":"bottom-8 left-1/2 -translate-x-1/2 items-center"};function N({children:e,position:r="bottom-right",maxVisible:s=5,portalTheme:l}){const[c,i]=n.useState([]),m=I(l),p=n.useCallback(o=>{const v=`toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;return i(C=>[...C.slice(-(s-1)),{...o,id:v}]),v},[s]),h=n.useCallback(o=>{i(v=>v.filter(C=>C.id!==o))},[]),T=n.useCallback(()=>{i([])},[]),d=typeof document<"u"?z.createPortal(t.jsx("section",{"aria-label":"Ilmoitukset","data-theme":m,className:V("fixed z-[60] flex flex-col gap-2 w-full max-w-sm pointer-events-none",A[r]),children:c.map(o=>t.jsx("div",{className:"pointer-events-auto",children:t.jsx(R,{item:o,onDismiss:h})},o.id))}),document.body):null;return t.jsxs(P.Provider,{value:{toast:p,dismiss:h,dismissAll:T},children:[e,d]})}N.displayName="ToastProvider";N.__docgenInfo={description:"Context provider for the toast notification system.\nWrap the app (or page root) with `ToastProvider`, then call `useToast().toast({ message, variant })`\nfrom any descendant. Toasts auto-dismiss after `duration` ms (default varies by variant).\nFor persistent inline notices use `NoticePanel` instead.\n\n@summary transient pop-up notifications; wrap root with ToastProvider, trigger via useToast().toast()",methods:[],displayName:"ToastProvider",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},position:{required:!1,tsType:{name:"union",raw:'"top-right" | "top-center" | "bottom-right" | "bottom-center"',elements:[{name:"literal",value:'"top-right"'},{name:"literal",value:'"top-center"'},{name:"literal",value:'"bottom-right"'},{name:"literal",value:'"bottom-center"'}]},description:"Screen position for the toast stack",defaultValue:{value:'"bottom-right"',computed:!1}},maxVisible:{required:!1,tsType:{name:"number"},description:"Maximum number of toasts visible at once",defaultValue:{value:"5",computed:!1}},portalTheme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Sets `data-theme` on the portaled toast stack so `--theme-*` tokens match the app.\nWhen omitted, theme is detected from `document.documentElement` or the first `[data-theme]` in the document."}}};const tt={title:"Suunnittelujarjestelma/Organismit/Toast",parameters:{layout:"centered"},tags:["autodocs"],decorators:[e=>t.jsx(N,{children:t.jsx(e,{})})]};function K(){const{toast:e}=u();return t.jsx(a,{variant:"outline",onClick:()=>e({variant:"info",message:"Kampanja ladataan — odota hetki."}),children:"Näytä tietoilmoitus"})}function q(){const{toast:e}=u();return t.jsx(a,{onClick:()=>e({variant:"success",message:"Hahmo tallennettu onnistuneesti."}),children:"Näytä onnistumisilmoitus"})}function D(){const{toast:e}=u();return t.jsx(a,{variant:"danger",onClick:()=>e({variant:"error",message:"Tallennus epäonnistui. Yritä uudelleen."}),children:"Näytä virhe-ilmoitus"})}function _(){const{toast:e}=u();return t.jsx(a,{variant:"outline",onClick:()=>e({variant:"warning",message:"Noppapooli on tyhjä — lisää noppia ennen heittoa."}),children:"Näytä varoitusilmoitus"})}function F(){const{toast:e}=u();return t.jsx(a,{variant:"outline",onClick:()=>e({variant:"info",message:"Hahmo poistettu.",action:{label:"Kumoa",onClick:()=>{e({variant:"success",message:"Poisto kumottu."})}}}),children:"Näytä toimintopainike"})}function H(){const{toast:e}=u();return t.jsx(a,{variant:"outline",onClick:()=>e({variant:"warning",message:"Peli päivittyy — tallenna edistymisesi ennen jatkamista.",duration:0}),children:"Näytä pysyvä ilmoitus (kesto 0)"})}const g={render:()=>t.jsx(K,{})},k={render:()=>t.jsx(q,{})},f={render:()=>t.jsx(D,{})},x={render:()=>t.jsx(_,{})},y={render:()=>t.jsx(F,{})},b={render:()=>t.jsx(H,{})},j={tags:["!manifest"],render:()=>{function e(){const{toast:r,dismissAll:s}=u();return t.jsxs(w,{direction:"column",gap:3,align:"start",children:[t.jsxs(w,{direction:"row",gap:2,wrap:!0,children:[t.jsx(a,{variant:"outline",size:"sm",onClick:()=>r({variant:"info",message:"Tietoilmoitus: ladataan tietoja."}),children:"Tieto"}),t.jsx(a,{size:"sm",onClick:()=>r({variant:"success",message:"Onnistuminen: tiedot tallennettu."}),children:"Onnistuminen"}),t.jsx(a,{variant:"danger",size:"sm",onClick:()=>r({variant:"error",message:"Virhe: yhteys katkesi."}),children:"Virhe"}),t.jsx(a,{variant:"outline",size:"sm",onClick:()=>r({variant:"warning",message:"Varoitus: muutoksia ei ole tallennettu."}),children:"Varoitus"}),t.jsx(a,{variant:"outline",size:"sm",onClick:()=>r({variant:"info",message:"Hahmo arkistoitu.",action:{label:"Kumoa",onClick:()=>{}}}),children:"Toiminto"})]}),t.jsx(a,{variant:"ghost",size:"sm",onClick:s,children:"Sulje kaikki"})]})}return t.jsx(e,{})}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <TietoNappi />
}`,...g.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <OnnistuminenNappi />
}`,...k.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <VirheNappi />
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <VaroitusNappi />
}`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <ToimintoNappi />
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <PysyväNappi />
}`,...b.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  render: () => {
    function Paneeli() {
      const {
        toast,
        dismissAll
      } = useToast();
      return <Stack direction="column" gap={3} align="start">\r
          <Stack direction="row" gap={2} wrap>\r
            <Button variant="outline" size="sm" onClick={() => toast({
            variant: "info",
            message: "Tietoilmoitus: ladataan tietoja."
          })}>\r
              Tieto\r
            </Button>\r
            <Button size="sm" onClick={() => toast({
            variant: "success",
            message: "Onnistuminen: tiedot tallennettu."
          })}>\r
              Onnistuminen\r
            </Button>\r
            <Button variant="danger" size="sm" onClick={() => toast({
            variant: "error",
            message: "Virhe: yhteys katkesi."
          })}>\r
              Virhe\r
            </Button>\r
            <Button variant="outline" size="sm" onClick={() => toast({
            variant: "warning",
            message: "Varoitus: muutoksia ei ole tallennettu."
          })}>\r
              Varoitus\r
            </Button>\r
            <Button variant="outline" size="sm" onClick={() => toast({
            variant: "info",
            message: "Hahmo arkistoitu.",
            action: {
              label: "Kumoa",
              onClick: () => {}
            }
          })}>\r
              Toiminto\r
            </Button>\r
          </Stack>\r
          <Button variant="ghost" size="sm" onClick={dismissAll}>\r
            Sulje kaikki\r
          </Button>\r
        </Stack>;
    }
    return <Paneeli />;
  }
}`,...j.parameters?.docs?.source}}};const et=["Tieto","Onnistuminen","Virhe","Varoitus","ToiminnollaVarustettuna","PysyväIlmoitus","KaikkiVariantit"];export{j as KaikkiVariantit,k as Onnistuminen,b as PysyväIlmoitus,g as Tieto,y as ToiminnollaVarustettuna,x as Varoitus,f as Virhe,et as __namedExportsOrder,tt as default};
