import{j as e}from"./jsx-runtime-u17CrQMm.js";import{H as I}from"./Heading-Blr4uC14.js";import{I as o}from"./Icon-Cor-yAyC.js";import{r as d}from"./iframe-BIqWFfWk.js";import{B as C}from"./Button-BtuI7zOG.js";import{N as E}from"./NavButton-eXxERncH.js";import{c as u}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./ObscuredWrapper-DA4NzhZJ.js";const w=d.createContext(void 0);function k(){const r=d.useContext(w);if(!r)throw new Error("useSidebar must be used within a SidebarProvider");return r}const p=d.forwardRef(({className:r,defaultExpanded:i=!0,expanded:t,onExpandedChange:s,theme:m,children:v,...y},b)=>{const[z,H]=d.useState(i),j=t!==void 0,a=j?t:z,g=d.useCallback(x=>{const N=typeof x=="function"?x(a):x;j||H(N),s?.(N)},[j,a,s]);return e.jsxs(w.Provider,{value:{expanded:a,setExpanded:g},children:[a&&e.jsx("button",{type:"button","aria-label":"Sulje valikko",className:"desktop:hidden fixed inset-0 z-40 bg-black/50 transition-opacity border-none cursor-pointer",onClick:()=>g(!1)}),e.jsxs("aside",{ref:b,"data-theme":m,className:u("h-full flex flex-col bg-[var(--theme-bg)] desktop:bg-transparent border-r border-[var(--theme-secondary)] transition-all relative text-[var(--theme-secondary)] z-50",a?"duration-300 ease-out":"duration-500 ease-in","max-desktop:fixed max-desktop:top-0 max-desktop:bottom-0 max-desktop:left-0 max-desktop:w-64 max-desktop:z-50",!a&&"max-desktop:-translate-x-full",a&&"max-desktop:translate-x-0 max-desktop:shadow-2xl",!a&&"desktop:w-16",a&&"desktop:w-64",r),...y,children:[v,e.jsx(C,{variant:"chevron",chevronDirection:a?"left":"right",onClick:()=>g(x=>!x),className:u("absolute top-4 opacity-100 z-10",a?"-right-3":"max-desktop:right-0 desktop:-right-3"),"aria-label":a?"Supista sivupalkki":"Laajenna sivupalkki"})]})]})});p.displayName="Sidebar";const h=d.forwardRef(({className:r,children:i,...t},s)=>{const{expanded:m}=k();return e.jsx("div",{ref:s,className:u("p-4 flex items-center mb-4 transition-opacity",m?"justify-start":"justify-center",r),...t,children:i})});h.displayName="SidebarHeader";const f=d.forwardRef(({className:r,children:i,...t},s)=>e.jsx("div",{ref:s,className:u("flex-1 overflow-y-auto overflow-x-hidden p-2 space-y-1",r),...t,children:i}));f.displayName="SidebarContent";const n=d.forwardRef(({className:r,icon:i,active:t,showBadge:s,children:m,...v},y)=>{const{expanded:b}=k();return e.jsxs(E,{ref:y,variant:t?"ghost":"ghost-subtle",size:"nav",justify:b?"start":"center",showBadge:s&&!b,className:u("w-full flex items-center p-2 rounded-md transition-colors text-left group relative",t?"bg-[var(--theme-surface-tint)] text-[var(--theme-text)] font-bold":"hover:bg-[var(--theme-surface-tint)] hover:text-[var(--theme-text)]",b?"justify-start":"justify-center",r),...v,children:[i&&e.jsx("span",{className:u("flex-shrink-0",b&&"mr-3"),children:i}),b&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"truncate",children:m}),s&&e.jsxs("span",{className:"ml-auto flex h-2.5 w-2.5 flex-shrink-0",children:[e.jsx("span",{className:"absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--theme-primary)] opacity-50"}),e.jsx("span",{className:"relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--theme-primary)] shadow-sm"})]})]})]})});n.displayName="SidebarItem";const S=d.forwardRef(({className:r,children:i,...t},s)=>{const{expanded:m}=k();return e.jsx("div",{ref:s,className:u("p-4 border-t border-[var(--theme-border-soft)] mt-auto",m?"block":"flex justify-center",r),...t,children:i})});S.displayName="SidebarFooter";p.__docgenInfo={description:"",methods:[],displayName:"Sidebar",props:{defaultExpanded:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},expanded:{required:!1,tsType:{name:"boolean"},description:""},onExpandedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(expanded: boolean | ((prev: boolean) => boolean)) => void",signature:{arguments:[{type:{name:"union",raw:"boolean | ((prev: boolean) => boolean)",elements:[{name:"boolean"},{name:"unknown"}]},name:"expanded"}],return:{name:"void"}}},description:""},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};h.__docgenInfo={description:"",methods:[],displayName:"SidebarHeader"};f.__docgenInfo={description:"",methods:[],displayName:"SidebarContent"};n.__docgenInfo={description:"",methods:[],displayName:"SidebarItem",props:{icon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},active:{required:!1,tsType:{name:"boolean"},description:""},showBadge:{required:!1,tsType:{name:"boolean"},description:""}}};S.__docgenInfo={description:"",methods:[],displayName:"SidebarFooter"};const P={title:"Suunnittelujarjestelma/Organismit/Sidebar",component:p,parameters:{layout:"fullscreen",backgrounds:{default:"dark"}},tags:["autodocs"],decorators:[r=>e.jsxs("div",{className:"h-screen bg-background border border-border rounded-lg overflow-hidden flex",children:[e.jsx(r,{}),e.jsxs("div",{className:"flex-1 p-8 text-text",children:[e.jsx(I,{as:"h1",children:"Main Content Area"}),e.jsx("p",{className:"mt-4 text-text-muted",children:"This is to demonstrate how the sidebar looks next to content."})]})]})]},c={render:()=>e.jsxs(p,{children:[e.jsxs(h,{children:[e.jsx("div",{className:"w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold flex-shrink-0",children:"E"}),e.jsx(I,{as:"h4",className:"ml-3 truncate",children:"Eventuellit"})]}),e.jsxs(f,{children:[e.jsx(n,{icon:e.jsx(o,{name:"player-character",size:20}),active:!0,children:"Hahmogeneraattori"}),e.jsx(n,{icon:e.jsx(o,{name:"rulebook",size:20}),children:"Sääntökirja"}),e.jsx("div",{className:"my-4 border-t border-border mx-2"}),e.jsx(n,{icon:e.jsx(o,{name:"user-circle",size:20}),children:"Hahmot"}),e.jsx(n,{icon:e.jsx(o,{name:"settings",size:20}),children:"Asetukset"})]}),e.jsx(S,{children:e.jsx(n,{icon:e.jsx(o,{name:"logout",size:20}),className:"text-secondary/80 hover:text-secondary hover:bg-secondary/10",children:"Kirjaudu ulos"})})]})},l={render:()=>e.jsxs(p,{defaultExpanded:!1,children:[e.jsxs(h,{children:[e.jsx("div",{className:"w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold flex-shrink-0",children:"E"}),e.jsx(I,{as:"h4",className:"ml-3 truncate",children:"Eventuellit"})]}),e.jsxs(f,{children:[e.jsx(n,{icon:e.jsx(o,{name:"player-character",size:20}),active:!0,children:"Hahmogeneraattori"}),e.jsx(n,{icon:e.jsx(o,{name:"rulebook",size:20}),children:"Sääntökirja"}),e.jsx("div",{className:"my-4 border-t border-border mx-2"}),e.jsx(n,{icon:e.jsx(o,{name:"user-circle",size:20}),children:"Hahmot"}),e.jsx(n,{icon:e.jsx(o,{name:"settings",size:20}),children:"Asetukset"})]}),e.jsx(S,{children:e.jsx(n,{icon:e.jsx(o,{name:"logout",size:20}),className:"text-secondary/80 hover:text-secondary hover:bg-secondary/10",children:"Kirjaudu ulos"})})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const Default = () => (
  <Sidebar>
    <SidebarHeader>
      <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
        E
      </div>
      <Heading as="h4" className="ml-3 truncate">
        Eventuellit
      </Heading>
    </SidebarHeader>

    <SidebarContent>
      <SidebarItem icon={<Icon name="player-character" size={20} />} active>
        Hahmogeneraattori
      </SidebarItem>
      <SidebarItem icon={<Icon name="rulebook" size={20} />}>
        Sääntökirja
      </SidebarItem>
      <div className="my-4 border-t border-border mx-2" />
      <SidebarItem icon={<Icon name="user-circle" size={20} />}>
        Hahmot
      </SidebarItem>
      <SidebarItem icon={<Icon name="settings" size={20} />}>
        Asetukset
      </SidebarItem>
    </SidebarContent>

    <SidebarFooter>
      <SidebarItem
        icon={<Icon name="logout" size={20} />}
        className="text-secondary/80 hover:text-secondary hover:bg-secondary/10"
      >
        Kirjaudu ulos
      </SidebarItem>
    </SidebarFooter>
  </Sidebar>
);
`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const Collapsed = () => (
  <Sidebar defaultExpanded={false}>
    <SidebarHeader>
      <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
        E
      </div>
      <Heading as="h4" className="ml-3 truncate">
        Eventuellit
      </Heading>
    </SidebarHeader>

    <SidebarContent>
      <SidebarItem icon={<Icon name="player-character" size={20} />} active>
        Hahmogeneraattori
      </SidebarItem>
      <SidebarItem icon={<Icon name="rulebook" size={20} />}>
        Sääntökirja
      </SidebarItem>
      <div className="my-4 border-t border-border mx-2" />
      <SidebarItem icon={<Icon name="user-circle" size={20} />}>
        Hahmot
      </SidebarItem>
      <SidebarItem icon={<Icon name="settings" size={20} />}>
        Asetukset
      </SidebarItem>
    </SidebarContent>

    <SidebarFooter>
      <SidebarItem
        icon={<Icon name="logout" size={20} />}
        className="text-secondary/80 hover:text-secondary hover:bg-secondary/10"
      >
        Kirjaudu ulos
      </SidebarItem>
    </SidebarFooter>
  </Sidebar>
);
`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Sidebar>\r
      <SidebarHeader>\r
        <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">\r
          E\r
        </div>\r
        <Heading as="h4" className="ml-3 truncate">\r
          Eventuellit\r
        </Heading>\r
      </SidebarHeader>\r
\r
      <SidebarContent>\r
        <SidebarItem icon={<Icon name="player-character" size={20} />} active>\r
          Hahmogeneraattori\r
        </SidebarItem>\r
        <SidebarItem icon={<Icon name="rulebook" size={20} />}>Sääntökirja</SidebarItem>\r
        <div className="my-4 border-t border-border mx-2" />\r
        <SidebarItem icon={<Icon name="user-circle" size={20} />}>Hahmot</SidebarItem>\r
        <SidebarItem icon={<Icon name="settings" size={20} />}>Asetukset</SidebarItem>\r
      </SidebarContent>\r
\r
      <SidebarFooter>\r
        <SidebarItem icon={<Icon name="logout" size={20} />} className="text-secondary/80 hover:text-secondary hover:bg-secondary/10">\r
          Kirjaudu ulos\r
        </SidebarItem>\r
      </SidebarFooter>\r
    </Sidebar>
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Sidebar defaultExpanded={false}>\r
      <SidebarHeader>\r
        <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">\r
          E\r
        </div>\r
        <Heading as="h4" className="ml-3 truncate">\r
          Eventuellit\r
        </Heading>\r
      </SidebarHeader>\r
\r
      <SidebarContent>\r
        <SidebarItem icon={<Icon name="player-character" size={20} />} active>\r
          Hahmogeneraattori\r
        </SidebarItem>\r
        <SidebarItem icon={<Icon name="rulebook" size={20} />}>Sääntökirja</SidebarItem>\r
        <div className="my-4 border-t border-border mx-2" />\r
        <SidebarItem icon={<Icon name="user-circle" size={20} />}>Hahmot</SidebarItem>\r
        <SidebarItem icon={<Icon name="settings" size={20} />}>Asetukset</SidebarItem>\r
      </SidebarContent>\r
\r
      <SidebarFooter>\r
        <SidebarItem icon={<Icon name="logout" size={20} />} className="text-secondary/80 hover:text-secondary hover:bg-secondary/10">\r
          Kirjaudu ulos\r
        </SidebarItem>\r
      </SidebarFooter>\r
    </Sidebar>
}`,...l.parameters?.docs?.source}}};const V=["Default","Collapsed"];export{l as Collapsed,c as Default,V as __namedExportsOrder,P as default};
