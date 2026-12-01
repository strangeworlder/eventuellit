import{j as e}from"./jsx-runtime-u17CrQMm.js";import{B as i}from"./Button-BtuI7zOG.js";import{r as l}from"./iframe-BIqWFfWk.js";import{a as u,H as s}from"./Heading-Blr4uC14.js";import{u as z}from"./useFocusTrap-CYGBNdQ2.js";import{c as h}from"./utils-Cybe0lA3.js";import{S as f}from"./SkillTagList-CMC1Wuex.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./preload-helper-PPVm8Dsz.js";import"./AspectTag-CU7AppxH.js";import"./Checkbox-CNInnkER.js";import"./FieldDescription-B-IUI0Ww.js";import"./FieldError-BNdiUCXb.js";import"./useObscuredGlitch-CeMxNpW3.js";import"./Input-ClRJmq83.js";import"./FieldLabel-Cxj0SzdE.js";const H=l.createContext(void 0),o=l.forwardRef(({className:n,title:w,defaultExpanded:y=!1,expanded:p,onExpandedChange:x,theme:k,children:b,...N},T)=>{const[B,D]=l.useState(y),c=p!==void 0,a=c?p:B,v=l.useRef(null);z(a,v);const m=l.useCallback(d=>{const g=typeof d=="function"?d(a):d;c||D(g),x?.(g)},[c,a,x]);return e.jsxs(H.Provider,{value:{expanded:a,setExpanded:m},children:[a&&e.jsx("button",{type:"button","aria-label":"Sulje",className:"hidden x-wide:block fixed inset-0 z-40 bg-black/50 transition-opacity border-none cursor-pointer",onClick:()=>m(!1)}),e.jsxs("div",{ref:T,"data-theme":k,className:h("relative z-50 font-sans",n),...N,children:[e.jsx(i,{variant:"chevron",chevronDirection:a?"right":"left",onClick:()=>m(d=>!d),className:"absolute top-2 right-2 x-wide:fixed x-wide:top-4 x-wide:right-4 z-[51] max-x-wide:-rotate-90","aria-label":a?"Sulje paneeli":"Avaa paneeli","aria-expanded":a}),e.jsx("aside",{ref:v,className:h("bg-[var(--theme-bg)] text-[var(--theme-secondary)] border-b border-[var(--theme-secondary)] transition-all",a?"duration-300 ease-out":"duration-500 ease-in",!a&&"max-x-wide:overflow-hidden max-x-wide:max-h-0 max-x-wide:border-b-0","x-wide:fixed x-wide:top-0 x-wide:right-0 x-wide:bottom-0 x-wide:w-80 x-wide:border-b-0 x-wide:border-l x-wide:overflow-y-auto",a?"x-wide:translate-x-0 x-wide:shadow-2xl":"x-wide:translate-x-full"),children:e.jsxs(u,{children:[e.jsx("div",{className:"p-4 border-b-2 border-current/20",children:e.jsx(s,{children:w})}),e.jsx(u,{children:e.jsx("div",{className:"p-4 grid grid-cols-1 tablet:grid-cols-2 gap-6 x-wide:grid-cols-1 items-start",children:b})})]})})]})]})});o.displayName="Drawer";o.__docgenInfo={description:`A collapsible tool drawer that sits below the preceding content on smaller
screens (collapses upward via max-height) and docks as a fixed right-side
panel on x-wide (≥ 1200 px) screens (slides in/out via translate-x).

Follows the same architecture as Sidebar: context, subcomponents,
max-x-wide / x-wide responsive split.`,methods:[],displayName:"Drawer",props:{title:{required:!0,tsType:{name:"string"},description:"Panel title rendered in the header"},defaultExpanded:{required:!1,tsType:{name:"boolean"},description:"Start expanded? Defaults to false.",defaultValue:{value:"false",computed:!1}},expanded:{required:!1,tsType:{name:"boolean"},description:"Controlled expanded state"},onExpandedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(expanded: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"expanded"}],return:{name:"void"}}},description:"Callback when expanded state changes"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Optional theme override"}}};const W={title:"Suunnittelujarjestelma/Organismit/Drawer",component:o,parameters:{layout:"fullscreen",backgrounds:{default:"dark"}},tags:["autodocs"],decorators:[n=>e.jsx("div",{className:"min-h-screen bg-background text-text",children:e.jsxs(u,{children:[e.jsxs("div",{className:"p-8 border-b border-border",children:[e.jsx(s,{as:"h1",children:"Pääsisältö"}),e.jsx("p",{className:"mt-4 text-text-muted",children:"Tämä esittää, miltä Drawer näyttää sisällön vieressä."})]}),e.jsx(n,{}),e.jsx("div",{className:"p-8",children:e.jsx("p",{className:"text-text-muted",children:"Lisää sisältöä drawerin alla."})})]})})]},j=[{id:1,name:"Hylkyjen Tutkija"},{id:2,name:"Hinauslaivan Pilotti"},{id:3,name:"Lääkäri"}],S=[...j,{id:4,name:"Byrokraatti"},{id:5,name:"Murtovaras"}],t={args:{title:"Pelinjohtajan Työkalut"},render:n=>e.jsxs(o,{title:n.title,children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx(s,{children:"Toiminnot"}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(i,{variant:"outline",size:"sm",children:"Muokkaa"}),e.jsx(i,{variant:"danger",size:"sm",children:"Poista"}),e.jsx(i,{size:"sm",children:"Luo Uusi"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx(s,{children:"Taidot"}),e.jsx(f,{items:j,readOnly:!0})]})]})},r={args:{title:"Pelinjohtajan Työkalut",defaultExpanded:!0},render:n=>e.jsxs(o,{title:n.title,defaultExpanded:n.defaultExpanded,children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx(s,{children:"Toiminnot"}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(i,{variant:"outline",size:"sm",children:"Muokkaa"}),e.jsx(i,{variant:"danger",size:"sm",children:"Poista"}),e.jsx(i,{size:"sm",children:"Luo Uusi"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx(s,{children:"Taidot"}),e.jsx(f,{items:S,readOnly:!0})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Default = () => (
  <Drawer title="Pelinjohtajan Työkalut">
    <div className="space-y-3">
      <Heading>Toiminnot</Heading>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm">
          Muokkaa
        </Button>
        <Button variant="danger" size="sm">
          Poista
        </Button>
        <Button size="sm">Luo Uusi</Button>
      </div>
    </div>
    <div className="space-y-3">
      <Heading>Taidot</Heading>
      <SkillTagList items={demoSkills} readOnly />
    </div>
  </Drawer>
);
`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Expanded = () => (
  <Drawer title="Pelinjohtajan Työkalut" defaultExpanded>
    <div className="space-y-3">
      <Heading>Toiminnot</Heading>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm">
          Muokkaa
        </Button>
        <Button variant="danger" size="sm">
          Poista
        </Button>
        <Button size="sm">Luo Uusi</Button>
      </div>
    </div>
    <div className="space-y-3">
      <Heading>Taidot</Heading>
      <SkillTagList items={expandedDemoSkills} readOnly />
    </div>
  </Drawer>
);
`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Pelinjohtajan Työkalut"
  },
  render: args => <Drawer title={args.title}>\r
      <div className="space-y-3">\r
        <Heading>Toiminnot</Heading>\r
        <div className="flex flex-wrap gap-2">\r
          <Button variant="outline" size="sm">\r
            Muokkaa\r
          </Button>\r
          <Button variant="danger" size="sm">\r
            Poista\r
          </Button>\r
          <Button size="sm">Luo Uusi</Button>\r
        </div>\r
      </div>\r
      <div className="space-y-3">\r
        <Heading>Taidot</Heading>\r
        <SkillTagList items={demoSkills} readOnly />\r
      </div>\r
    </Drawer>
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Pelinjohtajan Työkalut",
    defaultExpanded: true
  },
  render: args => <Drawer title={args.title} defaultExpanded={args.defaultExpanded}>\r
      <div className="space-y-3">\r
        <Heading>Toiminnot</Heading>\r
        <div className="flex flex-wrap gap-2">\r
          <Button variant="outline" size="sm">\r
            Muokkaa\r
          </Button>\r
          <Button variant="danger" size="sm">\r
            Poista\r
          </Button>\r
          <Button size="sm">Luo Uusi</Button>\r
        </div>\r
      </div>\r
      <div className="space-y-3">\r
        <Heading>Taidot</Heading>\r
        <SkillTagList items={expandedDemoSkills} readOnly />\r
      </div>\r
    </Drawer>
}`,...r.parameters?.docs?.source}}};const X=["Default","Expanded"];export{t as Default,r as Expanded,X as __namedExportsOrder,W as default};
