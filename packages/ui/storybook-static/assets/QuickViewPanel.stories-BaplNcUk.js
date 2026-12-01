import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as o}from"./iframe-BIqWFfWk.js";import{B as R}from"./Badge-Bxem0tgE.js";import{B as c}from"./Button-BtuI7zOG.js";import{S as x}from"./Layout-C3RpJKq_.js";import{R as P}from"./index-BIDpVsgo.js";import{a as S,H as T}from"./Heading-Blr4uC14.js";import{I as z}from"./Icon-Cor-yAyC.js";import{T as m}from"./Text-DrkO5D3k.js";import{u as N}from"./useFocusTrap-CYGBNdQ2.js";import{c as C}from"./utils-Cybe0lA3.js";import{M as B}from"./chunk-LFPYN7LY-Dj2cEN85.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./index-LcHA_A-O.js";const E={md:"max-w-md",lg:"max-w-xl"},u=o.forwardRef(({open:t,onClose:i,title:l,subtitle:h,children:b,footer:f,size:j="md",theme:w},d)=>{const v=o.useRef(null),y=o.useRef(null),g=o.useRef(null);return N(t,v),o.useEffect(()=>{if(!t)return;g.current=document.activeElement;const a=document.body.style.overflow;return document.body.style.overflow="hidden",requestAnimationFrame(()=>{y.current?.focus()}),()=>{document.body.style.overflow=a,g.current?.focus()}},[t]),o.useEffect(()=>{if(!t)return;const a=k=>{k.key==="Escape"&&(k.preventDefault(),i())};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[t,i]),!t||typeof document>"u"?null:P.createPortal(e.jsxs("div",{className:"fixed inset-0 z-50 flex items-stretch justify-end","aria-hidden":!t,children:[e.jsx("div",{className:"absolute inset-0 bg-black/60 transition-opacity",onClick:i,"aria-hidden":"true"}),e.jsxs("div",{ref:a=>{v.current=a,typeof d=="function"?d(a):d&&(d.current=a)},role:"dialog","aria-modal":"true","aria-label":l,"data-theme":w,className:C("relative z-10 flex flex-col h-full w-full font-sans","bg-[var(--theme-bg)] text-[var(--theme-text)]","border-l border-[var(--theme-secondary)]","shadow-[var(--shadow-floating)]",E[j]),children:[e.jsxs("div",{className:"flex items-start justify-between gap-4 border-b border-[var(--theme-border-soft)] px-6 py-4 shrink-0",children:[e.jsx(S,{children:e.jsxs("div",{className:"flex flex-col gap-0.5",children:[e.jsx(T,{variant:"h3",children:l}),h&&e.jsx(m,{variant:"muted",children:h})]})}),e.jsx(c,{ref:y,variant:"ghost-subtle",size:"icon",onClick:i,"aria-label":"Sulje",className:"shrink-0",children:e.jsx(z,{name:"x",size:18})})]}),e.jsx("div",{className:"flex-1 overflow-y-auto px-6 py-5",children:b}),f&&e.jsx("div",{className:"border-t border-[var(--theme-border-soft)] px-6 py-4 shrink-0 flex items-center justify-end gap-3",children:f})]})]}),document.body)});u.displayName="QuickViewPanel";u.__docgenInfo={description:`Slide-over content panel that overlays from the right edge.
Renders via React portal; closes on Escape, backdrop click, or close button.
Focus-trapped while open. Use for contextual detail previews (e.g. NPC dossiers)
where the user should stay on the current page.
For primary navigation panels use Drawer; for confirmations use Dialog.

@summary right-edge slide-over panel; portal; focus trap; md/lg sizes; backdrop dismiss`,methods:[],displayName:"QuickViewPanel",props:{open:{required:!0,tsType:{name:"boolean"},description:"Controls whether the panel is open"},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the panel should close (Escape, backdrop click, close button)"},title:{required:!0,tsType:{name:"string"},description:"Panel header title"},subtitle:{required:!1,tsType:{name:"string"},description:"Optional subtitle shown below the title"},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Panel body content"},footer:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Footer content — typically action buttons"},size:{required:!1,tsType:{name:"union",raw:'"md" | "lg"',elements:[{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Panel width: md = 400px max, lg = 560px max",defaultValue:{value:'"md"',computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Theme override for the panel"}}};const J={title:"Suunnittelujarjestelma/Organismit/QuickViewPanel",component:u,tags:["autodocs"],decorators:[t=>e.jsx(B,{children:e.jsx(t,{})})],argTypes:{size:{control:"select",options:["md","lg"]},theme:{control:"select",options:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},p=t=>{const[i,l]=o.useState(!1);return e.jsxs("div",{className:"p-6",children:[e.jsx(c,{onClick:()=>l(!0),children:"Avaa paneeli"}),e.jsx(u,{open:i,onClose:()=>l(!1),title:t.title??"Hahmon tiedot",subtitle:t.subtitle,size:t.size,theme:t.theme,footer:t.footer??e.jsx(c,{variant:"ghost-subtle",onClick:()=>l(!1),children:"Sulje"}),children:t.children??e.jsxs(x,{direction:"column",gap:4,children:[e.jsx(m,{variant:"muted",children:"Tähän tulee hahmon kuvaus ja tiedot."}),e.jsx(R,{variant:"outline",children:"Ratasvartio"}),e.jsx(m,{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Kynnyksen kanavilla liikkuu paljon sellaisia, joista on parempi pysyä erossa."})]})})]})},r={render:()=>e.jsx(p,{title:"Komentaja Harvis",subtitle:"Ratasvartio · KW-konsortio"})},n={render:()=>e.jsx(p,{title:"Profeetta Vaino",subtitle:"Pyhän Tragedian lapset · Ekklesia",size:"lg"})},s={render:()=>e.jsx(p,{title:"Hahmo: Vera Hiekkanen",subtitle:"Tuhkan puolue",footer:e.jsxs(x,{gap:2,children:[e.jsx(c,{variant:"ghost-subtle",children:"Sulje"}),e.jsx(c,{variant:"solid",children:"Avaa sivu"})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Default = () => (
  <ControlledPanel
    title="Komentaja Harvis"
    subtitle="Ratasvartio · KW-konsortio"
  />
);
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const LargeSize = () => (
  <ControlledPanel
    title="Profeetta Vaino"
    subtitle="Pyhän Tragedian lapset · Ekklesia"
    size="lg"
  />
);
`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const WithFooterActions = () => (
  <ControlledPanel
    title="Hahmo: Vera Hiekkanen"
    subtitle="Tuhkan puolue"
    footer={
      <Stack gap={2}>
        <Button variant="ghost-subtle">Sulje</Button>
        <Button variant="solid">Avaa sivu</Button>
      </Stack>
    }
  />
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledPanel title="Komentaja Harvis" subtitle="Ratasvartio · KW-konsortio" />
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledPanel title="Profeetta Vaino" subtitle="Pyhän Tragedian lapset · Ekklesia" size="lg" />
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledPanel title="Hahmo: Vera Hiekkanen" subtitle="Tuhkan puolue" footer={<Stack gap={2}>\r
          <Button variant="ghost-subtle">Sulje</Button>\r
          <Button variant="solid">Avaa sivu</Button>\r
        </Stack>} />
}`,...s.parameters?.docs?.source}}};const X=["Default","LargeSize","WithFooterActions"];export{r as Default,n as LargeSize,s as WithFooterActions,X as __namedExportsOrder,J as default};
