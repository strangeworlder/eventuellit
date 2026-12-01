import{j as a}from"./jsx-runtime-u17CrQMm.js";import{R as o}from"./iframe-BIqWFfWk.js";import{F as Me}from"./FieldError-BNdiUCXb.js";import{F as je}from"./FieldLabel-Cxj0SzdE.js";import{I as Q}from"./Icon-Cor-yAyC.js";import{u as Te}from"./ObscuredWrapper-DA4NzhZJ.js";import{u as Fe}from"./useObscuredGlitch-CeMxNpW3.js";import{o as X,c as R}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";const me=["Tammikuu","Helmikuu","Maaliskuu","Huhtikuu","Toukokuu","Kesäkuu","Heinäkuu","Elokuu","Syyskuu","Lokakuu","Marraskuu","Joulukuu"],Ie=["Ma","Ti","Ke","To","Pe","La","Su"];function Ye(r){return r.toLocaleDateString("fi-FI")}function Z(r){const s=new Date(`${r}T00:00:00`);return Number.isNaN(s.getTime())?null:s}function W(r){const s=r.getFullYear(),S=String(r.getMonth()+1).padStart(2,"0"),y=String(r.getDate()).padStart(2,"0");return`${s}-${S}-${y}`}function ee(r,s){return r.getFullYear()===s.getFullYear()&&r.getMonth()===s.getMonth()&&r.getDate()===s.getDate()}function Ne(r,s){const S=new Date(r,s,1),y=new Date(r,s+1,0),P=(S.getDay()+6)%7,M=y.getDate(),c=[];for(let n=0;n<P;n++)c.push(null);for(let n=1;n<=M;n++)c.push(new Date(r,s,n));for(;c.length%7!==0;)c.push(null);const j=[];for(let n=0;n<c.length/7;n++){const $=c.slice(n*7,(n+1)*7),V=`cal-row-${r}-${s}-${n}`,L=$.map((T,z)=>({id:T?`date-${W(T)}`:`empty-slot-${r}-${s}-${n}-${z}`,date:T}));j.push({id:V,cells:L})}return j}const te=o.forwardRef(({value:r,defaultValue:s,onChange:S,label:y,error:P,placeholder:M="pp.kk.vvvv",min:c,max:j,theme:n,size:$="default",disabled:V,obscured:L,className:T,id:z},N)=>{const pe=Te(),u=!!(L||pe),ae=V||u,{glitchStyle:ve}=Fe(u),fe=o.useId(),A=z??fe,re=`${A}-calendar`,[l,_]=o.useState(!1),[he,be]=o.useState(s),se=r!==void 0,ne=se?r:he,d=ne?Z(ne):null,F=new Date,[C,E]=o.useState(d?.getFullYear()??F.getFullYear()),[D,w]=o.useState(d?.getMonth()??F.getMonth()),[O,K]=o.useState(null),H=o.useRef(null),q=o.useRef(null),oe=o.useRef(null),ie=c?Z(c):null,le=j?Z(j):null;function ce(e){return!!(ie&&e<ie||le&&e>le)}function ue(){if(ae)return;const e=d??F;E(e.getFullYear()),w(e.getMonth()),K(e),_(!0)}function I(){_(!1),oe.current?.focus()}function ge(e){if(ce(e))return;const i=W(e);se||be(i),S?.(i),I()}o.useEffect(()=>{if(!l)return;function e(i){H.current&&!H.current.contains(i.target)&&_(!1)}return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[l]),o.useEffect(()=>{if(!l||!q.current)return;const e=q.current.querySelector('button:not([disabled]), [tabindex]:not([tabindex="-1"])');requestAnimationFrame(()=>e?.focus())},[l]);function ke(e){if(!l)return;if(e.key==="Escape"){e.preventDefault(),I();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();const i=O??d??F,t=new Date(i);e.key==="ArrowLeft"&&t.setDate(t.getDate()-1),e.key==="ArrowRight"&&t.setDate(t.getDate()+1),e.key==="ArrowUp"&&t.setDate(t.getDate()-7),e.key==="ArrowDown"&&t.setDate(t.getDate()+7),(t.getMonth()!==D||t.getFullYear()!==C)&&(E(t.getFullYear()),w(t.getMonth())),K(t),requestAnimationFrame(()=>{const U=W(t);q.current?.querySelector(`[data-date="${U}"]`)?.focus()})}function xe(){D===0?(w(11),E(e=>e-1)):w(e=>e-1)}function ye(){D===11?(w(0),E(e=>e+1)):w(e=>e+1)}const De=Ne(C,D),Y=d?Ye(d):"",we=u?X(M):M,Se=u&&Y?X(Y):Y,G=$==="compact";return a.jsxs("div",{ref:e=>{H.current=e,typeof N=="function"?N(e):N&&(N.current=e)},className:R("flex flex-col w-full relative",G?"gap-1 mt-1":"gap-2 mt-2",u&&"select-none pointer-events-none",T),"data-theme":n,children:[y&&a.jsx(je,{obscured:u,htmlFor:A,children:y}),a.jsxs("div",{className:"relative",children:[a.jsxs("button",{ref:oe,id:A,type:"button",role:"combobox","aria-haspopup":"dialog","aria-expanded":l,"aria-controls":re,"aria-label":y?void 0:"Valitse päivämäärä",disabled:ae,onClick:()=>l?I():ue(),onKeyDown:e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),l?I():ue()),e.key==="Escape"&&l&&(e.preventDefault(),I())},"data-text":u?X(Y||M):void 0,style:u?ve:void 0,className:R("flex w-full cursor-pointer items-center justify-between rounded-md ds-input-surface font-sans font-normal text-[var(--theme-text)] transition-all duration-150 focus-visible:outline-none focus-visible:border-[var(--theme-secondary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--theme-secondary)_30%,transparent)] disabled:cursor-not-allowed disabled:opacity-50",G?"h-7 px-2.5 py-0.5 text-[length:var(--font-size-xs)]":"h-11 px-3.5 py-2 text-base",!Y&&"text-text-placeholder",P&&"border-[var(--theme-accent)] focus-visible:border-[var(--theme-accent)] focus-visible:ring-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]",u&&"blur-[1.5px] obscured-glitch obscured-field"),children:[a.jsx("span",{children:Se||we}),a.jsx(Q,{name:"calendar",size:G?14:18,className:"shrink-0 text-text-muted","aria-hidden":"true"})]}),l&&a.jsxs("div",{ref:q,id:re,role:"dialog","aria-label":"Valitse päivämäärä","aria-modal":"true",onKeyDown:ke,className:R("absolute left-0 top-full z-50 mt-1.5 w-72 rounded-xl ds-luminous-surface p-3 shadow-[var(--shadow-floating)] font-sans animate-in zoom-in-95"),children:[a.jsxs("div",{className:"flex items-center justify-between mb-2",children:[a.jsx("button",{type:"button",onClick:xe,"aria-label":"Edellinen kuukausi",className:"flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-text-muted hover:bg-[var(--theme-surface-tint)] hover:text-[var(--theme-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)] transition-colors",children:a.jsx(Q,{name:"chevron-left",size:16,"aria-hidden":"true"})}),a.jsxs("span",{className:"font-heading text-xs font-semibold text-[var(--theme-text)] uppercase tracking-[0.08em]",children:[me[D]," ",C]}),a.jsx("button",{type:"button",onClick:ye,"aria-label":"Seuraava kuukausi",className:"flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-text-muted hover:bg-[var(--theme-surface-tint)] hover:text-[var(--theme-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)] transition-colors",children:a.jsx(Q,{name:"chevron-right",size:16,"aria-hidden":"true"})})]}),a.jsxs("table",{className:"w-full border-collapse","aria-label":`${me[D]} ${C}`,children:[a.jsx("thead",{children:a.jsx("tr",{className:"grid grid-cols-7 mb-1",children:Ie.map(e=>a.jsx("th",{scope:"col","aria-label":e,className:"flex h-8 items-center justify-center text-xs font-bold text-text-muted uppercase",children:e},e))})}),a.jsx("tbody",{children:De.map(e=>a.jsx("tr",{className:"grid grid-cols-7",children:e.cells.map(i=>{if(!i.date)return a.jsx("td",{"aria-disabled":"true",className:"h-8"},i.id);const t=i.date,U=W(t),B=d?ee(t,d):!1,J=ee(t,F),Pe=O?ee(t,O):!1,de=ce(t);return a.jsx("td",{children:a.jsx("button",{type:"button","data-date":U,tabIndex:Pe||!O&&J?0:-1,"aria-pressed":B,"aria-current":J?"date":void 0,disabled:de,onClick:()=>ge(t),onFocus:()=>K(t),className:R("flex h-8 w-full cursor-pointer items-center justify-center rounded-md text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)]",B?"ds-btn-solid font-semibold text-[var(--theme-accent-foreground)]":J?"border border-[var(--theme-secondary)] text-[var(--theme-text)] hover:bg-[var(--theme-surface-tint)]":"text-[var(--theme-text)] hover:bg-[var(--theme-surface-tint)]",de&&"opacity-40 cursor-not-allowed hover:bg-transparent"),children:t.getDate()})},i.id)})},e.id))})]})]})]}),P&&a.jsx(Me,{children:P})]})});te.displayName="DatePicker";te.__docgenInfo={description:`Single-date picker with Finnish locale calendar. Accepts and emits ISO YYYY-MM-DD strings.
Keyboard: Enter/Space opens/closes, arrow keys navigate days, Escape closes.

@summary Finnish-locale date picker; value/onChange in ISO YYYY-MM-DD; full keyboard nav`,methods:[],displayName:"DatePicker",props:{value:{required:!1,tsType:{name:"string"},description:"Controlled ISO value (YYYY-MM-DD)"},defaultValue:{required:!1,tsType:{name:"string"},description:"Uncontrolled default ISO value"},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: string | undefined) => void",signature:{arguments:[{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"date"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:'Placeholder text shown when no date is selected. Defaults to "pp.kk.vvvv"',defaultValue:{value:'"pp.kk.vvvv"',computed:!1}},min:{required:!1,tsType:{name:"string"},description:"Minimum selectable date as ISO string"},max:{required:!1,tsType:{name:"string"},description:"Maximum selectable date as ISO string"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""},size:{required:!1,tsType:{name:"union",raw:'"default" | "compact"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"compact"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:""},obscured:{required:!1,tsType:{name:"boolean"},description:"When true, blurs & disables the input with an obscured visual effect."},className:{required:!1,tsType:{name:"string"},description:""},id:{required:!1,tsType:{name:"string"},description:""}}};const ze={title:"Suunnittelujarjestelma/Molekyylit/DatePicker",component:te,parameters:{layout:"centered"},tags:["autodocs"]},m={args:{placeholder:"pp.kk.vvvv"}},p={args:{label:"Pelipäivä",placeholder:"pp.kk.vvvv"}},v={args:{label:"Pelipäivä",error:"Päivämäärä on pakollinen."}},f={name:"Valittu päivä",args:{label:"Pelipäivä",value:"2026-03-29"}},h={name:"Rajoitettu väli",args:{label:"Pelipäivä",min:"2026-03-01",max:"2026-03-31",placeholder:"Maaliskuu 2026"}},b={name:"Pois käytöstä",args:{label:"Pelipäivä",value:"2026-03-29",disabled:!0}},g={name:"Piilotettu",args:{label:"Salainen päivämäärä",value:"2026-03-29",obscured:!0}},k={name:"Tiivis (GM-työkalut)",args:{size:"compact",placeholder:"pp.kk.vvvv"}},x={name:"Tiivis, otsikolla",args:{size:"compact",label:"Päivämäärä",placeholder:"pp.kk.vvvv"}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const Default = () => <DatePicker placeholder="pp.kk.vvvv" />;
`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const WithLabel = () => (
  <DatePicker label="Pelipäivä" placeholder="pp.kk.vvvv" />
);
`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{code:`const WithError = () => (
  <DatePicker label="Pelipäivä" error="Päivämäärä on pakollinen." />
);
`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{code:`const WithValue = () => <DatePicker label="Pelipäivä" value="2026-03-29" />;
`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{code:`const WithMinMax = () => (
  <DatePicker
    label="Pelipäivä"
    min="2026-03-01"
    max="2026-03-31"
    placeholder="Maaliskuu 2026"
  />
);
`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{code:`const Disabled = () => (
  <DatePicker label="Pelipäivä" value="2026-03-29" disabled />
);
`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{code:`const Obscured = () => (
  <DatePicker label="Salainen päivämäärä" value="2026-03-29" obscured />
);
`,...g.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{code:`const Compact = () => <DatePicker size="compact" placeholder="pp.kk.vvvv" />;
`,...k.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{code:`const CompactWithLabel = () => (
  <DatePicker size="compact" label="Päivämäärä" placeholder="pp.kk.vvvv" />
);
`,...x.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "pp.kk.vvvv"
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pelipäivä",
    placeholder: "pp.kk.vvvv"
  }
}`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pelipäivä",
    error: "Päivämäärä on pakollinen."
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Valittu päivä",
  args: {
    label: "Pelipäivä",
    value: "2026-03-29"
  }
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Rajoitettu väli",
  args: {
    label: "Pelipäivä",
    min: "2026-03-01",
    max: "2026-03-31",
    placeholder: "Maaliskuu 2026"
  }
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Pois käytöstä",
  args: {
    label: "Pelipäivä",
    value: "2026-03-29",
    disabled: true
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Piilotettu",
  args: {
    label: "Salainen päivämäärä",
    value: "2026-03-29",
    obscured: true
  }
}`,...g.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Tiivis (GM-työkalut)",
  args: {
    size: "compact",
    placeholder: "pp.kk.vvvv"
  }
}`,...k.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Tiivis, otsikolla",
  args: {
    size: "compact",
    label: "Päivämäärä",
    placeholder: "pp.kk.vvvv"
  }
}`,...x.parameters?.docs?.source}}};const Ae=["Default","WithLabel","WithError","WithValue","WithMinMax","Disabled","Obscured","Compact","CompactWithLabel"];export{k as Compact,x as CompactWithLabel,m as Default,b as Disabled,g as Obscured,v as WithError,p as WithLabel,h as WithMinMax,f as WithValue,Ae as __namedExportsOrder,ze as default};
