import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as i}from"./iframe-BIqWFfWk.js";import{A as C,a as b,b as E,c as O}from"./Accordion-CRxsEjah.js";import{B as k}from"./Button-BtuI7zOG.js";import{C as M}from"./CommentEntry-BsJIkq9p.js";import{I as A}from"./Icon-Cor-yAyC.js";import{S as L}from"./Switch-DTSc0T2F.js";import{T as _}from"./Text-DrkO5D3k.js";import{T as K}from"./TextArea-DC_6jyjf.js";import{c as D}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./FieldDescription-B-IUI0Ww.js";import"./FieldError-BNdiUCXb.js";import"./useObscuredGlitch-CeMxNpW3.js";import"./FieldLabel-Cxj0SzdE.js";const c=i.forwardRef(({className:f,comments:d,onNewComment:l,isSubmitting:y=!1,allowNew:g=!0,defaultOpen:w=!1,theme:j,...N},T)=>{const[r,p]=i.useState(""),[h,v]=i.useState(!1),m=d.length,x=m===0?"Ei kommentteja":m===1?"1 kommentti":`${m} kommenttia`;function S(a){a.preventDefault(),!(!r.trim()||!l)&&(l(r.trim(),h),p(""))}return e.jsx("div",{ref:T,"data-theme":j,className:D("font-sans",f),...N,children:e.jsx(C,{children:e.jsxs(b,{defaultOpen:w,variant:"ghost",children:[e.jsx(E,{className:"text-xs text-[var(--theme-text-subtle)] font-black uppercase tracking-widest",children:e.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[e.jsx(A,{name:"send",size:14,"aria-hidden":!0}),x]})}),e.jsx(O,{children:e.jsxs("div",{className:"pt-1 pb-2",children:[m===0?e.jsx(_,{variant:"muted",className:"py-3 text-sm",children:"Ole ensimmäinen, joka kommentoi tätä tehtävää."}):e.jsx("div",{children:d.map(a=>e.jsx(M,{author:a.anonymous?"Nimetön":a.author,anonymous:a.anonymous,timestamp:a.timestamp,children:a.content},a.id))}),g&&l&&e.jsxs("form",{onSubmit:S,className:"mt-3 flex flex-col gap-2",children:[e.jsx(K,{value:r,onChange:a=>p(a.target.value),placeholder:"Kirjoita kommentti...",rows:2,size:"compact",className:"!mt-0"}),e.jsxs("div",{className:"flex items-center justify-between gap-3 flex-wrap",children:[e.jsx(L,{label:"Anonyymi",checked:h,onChange:a=>v(a.target.checked),className:"!mt-0"}),e.jsx(k,{type:"submit",variant:"outline",size:"sm",loading:y,disabled:!r.trim(),children:"Lähetä"})]})]})]})})]})})})});c.displayName="CommentThread";c.__docgenInfo={description:"Expandable flat comment list with compose form and anonymous/named toggle.\nComposes `CommentEntry` atoms inside an `Accordion` disclosure.\nUsed in mission option cards and session recaps.\n\n@summary expandable comment list with compose form; anonymous/named toggle per comment",methods:[],displayName:"CommentThread",props:{comments:{required:!0,tsType:{name:"Array",elements:[{name:"CommentData"}],raw:"CommentData[]"},description:""},onNewComment:{required:!1,tsType:{name:"signature",type:"function",raw:"(content: string, anonymous: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"content"},{type:{name:"boolean"},name:"anonymous"}],return:{name:"void"}}},description:"Called when a new comment is submitted."},isSubmitting:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},allowNew:{required:!1,tsType:{name:"boolean"},description:`When false, the compose form is hidden (e.g., when voting is closed).
Defaults to true.`,defaultValue:{value:"true",computed:!1}},defaultOpen:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}},composes:["Omit"]};const u=[{id:1,author:"Kaisa K.",anonymous:!1,timestamp:new Date(Date.now()-1800*1e3).toISOString(),content:"Tämä on paras vaihtoehto — riskit ovat hallittavissa."},{id:2,author:"Nimetön",anonymous:!0,timestamp:new Date(Date.now()-600*1e3).toISOString(),content:"Kannatan, mutta tarvitaan lisää tietoa kohteesta."}],Z={title:"Suunnittelujarjestelma/Molekyylit/CommentThread",component:c,tags:["autodocs"],argTypes:{allowNew:{control:"boolean"},defaultOpen:{control:"boolean"},isSubmitting:{control:"boolean"}},args:{onNewComment:()=>{}}},t={name:"Tyhjä",args:{comments:[],allowNew:!0,defaultOpen:!0}},n={name:"Kommentteja",args:{comments:u,allowNew:!0,defaultOpen:!0}},o={name:"Suljettu (ei uusia kommentteja)",args:{comments:u,allowNew:!1,defaultOpen:!0}},s={name:"Lähettää...",args:{comments:u,allowNew:!0,isSubmitting:!0,defaultOpen:!0}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Tyhja = () => (
  <CommentThread onNewComment={() => {}} comments={[]} allowNew defaultOpen />
);
`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const KommenttejaTaynnna = () => (
  <CommentThread
    onNewComment={() => {}}
    comments={EXAMPLE_COMMENTS}
    allowNew
    defaultOpen
  />
);
`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Suljettu = () => (
  <CommentThread
    onNewComment={() => {}}
    comments={EXAMPLE_COMMENTS}
    allowNew={false}
    defaultOpen
  />
);
`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Lahettaa = () => (
  <CommentThread
    onNewComment={() => {}}
    comments={EXAMPLE_COMMENTS}
    allowNew
    isSubmitting
    defaultOpen
  />
);
`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Tyhjä",
  args: {
    comments: [],
    allowNew: true,
    defaultOpen: true
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Kommentteja",
  args: {
    comments: EXAMPLE_COMMENTS,
    allowNew: true,
    defaultOpen: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Suljettu (ei uusia kommentteja)",
  args: {
    comments: EXAMPLE_COMMENTS,
    allowNew: false,
    defaultOpen: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Lähettää...",
  args: {
    comments: EXAMPLE_COMMENTS,
    allowNew: true,
    isSubmitting: true,
    defaultOpen: true
  }
}`,...s.parameters?.docs?.source}}};const ee=["Tyhja","KommenttejaTaynnna","Suljettu","Lahettaa"];export{n as KommenttejaTaynnna,s as Lahettaa,o as Suljettu,t as Tyhja,ee as __namedExportsOrder,Z as default};
