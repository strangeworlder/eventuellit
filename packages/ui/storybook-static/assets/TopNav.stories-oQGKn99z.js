import{j as e}from"./jsx-runtime-u17CrQMm.js";import{C as N,a as f,b as T,c as g}from"./Card-BI01hpMb.js";import{R as h,r as j}from"./iframe-BIqWFfWk.js";import{I as R}from"./Icon-Cor-yAyC.js";import{u as S,S as D}from"./usePillIndicator-BqYX2n15.js";import{c as u}from"./utils-Cybe0lA3.js";import{u as H,N as M,M as L,R as I,a as w}from"./chunk-LFPYN7LY-Dj2cEN85.js";import"./Heading-Blr4uC14.js";import"./Theme-dzNtKhPL.js";import"./useSurfaceSpotlight-D8XSmKC-.js";import"./preload-helper-PPVm8Dsz.js";const E=h.forwardRef(({className:n,...r},p)=>e.jsx("nav",{ref:p,className:u("flex flex-col",n),...r}));E.displayName="TopNav";const _="[data-nav-item]";function A(n){const r=n.getAttribute("aria-current");return r!=null&&r!=="false"}const y=h.forwardRef(({className:n,children:r,style:p,...v},s)=>{const c=j.useCallback(a=>A(a),[]),{listRef:i,style:k,slime:b,handlers:t}=S({itemSelector:_,activeCheck:c}),x=j.useCallback(a=>{i.current=a,typeof s=="function"?s(a):s&&(s.current=a)},[s,i]);return h.useEffect(()=>{const a=i.current;if(a)return a.addEventListener("mouseover",t.onMouseOver),a.addEventListener("mousemove",t.onMouseMove),a.addEventListener("mouseleave",t.onMouseLeave),a.addEventListener("click",t.onClick),()=>{a.removeEventListener("mouseover",t.onMouseOver),a.removeEventListener("mousemove",t.onMouseMove),a.removeEventListener("mouseleave",t.onMouseLeave),a.removeEventListener("click",t.onClick)}},[t,i]),e.jsxs("div",{ref:x,className:u("relative isolate flex flex-wrap items-end border-b-2 border-[var(--theme-primary)] mb-0 gap-1 px-4 mobile:px-0",n),style:{...k,...p},...v,children:[e.jsx(D,{slime:b}),r]})});y.displayName="TopNavList";const o=h.forwardRef(({className:n,theme:r,variant:p="default",children:v,...s},c)=>p==="parent"?e.jsxs(M,{ref:c,end:!0,"data-nav-item":!0,"data-theme":r,className:({isActive:i})=>u("relative z-10 cursor-pointer inline-flex items-center gap-1 whitespace-nowrap px-4 py-3 text-sm mobile:text-base font-bold uppercase tracking-widest transition-all","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)]","rounded-t-md mb-[-2px]","border-2 border-transparent bg-transparent","text-[var(--theme-primary)] hover:[text-shadow:0_0_15px_var(--theme-primary)] hover:text-[var(--theme-primary)]","after:content-[''] after:absolute after:right-0 after:top-3 after:bottom-3 after:w-px after:bg-[var(--theme-border-soft)]",i&&"font-bold",n),...s,children:[e.jsx(R,{name:"chevron-left",size:13,className:"flex-shrink-0","aria-hidden":"true"}),v]}):e.jsx(M,{ref:c,"data-nav-item":!0,"data-theme":r,className:({isActive:i})=>u("relative z-10 cursor-pointer inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm mobile:text-base font-bold uppercase tracking-widest transition-all","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)]","rounded-t-md","mb-[-2px]",i?"bg-transparent text-[var(--theme-text)] border-2 border-transparent font-bold":"border-2 border-transparent bg-transparent text-[var(--theme-text)] hover:[text-shadow:0_0_15px_var(--theme-accent)] hover:text-[var(--theme-text)] font-semibold",n),...s,children:v}));o.displayName="TopNavLink";const C=h.forwardRef(({items:n,currentId:r,label:p="Navigoi",theme:v,className:s,...c},i)=>{const k=H(),b=t=>{const x=n.find(a=>a.id===t.target.value);x&&k(x.to)};return e.jsxs("div",{ref:i,"data-theme":v,className:u("w-full font-sans",s),...c,children:[e.jsx("label",{htmlFor:"topnav-dropdown-select",className:"sr-only",children:p}),e.jsxs("div",{className:"relative",children:[e.jsx("select",{id:"topnav-dropdown-select",value:r,onChange:b,className:u("w-full appearance-none cursor-pointer font-sans","bg-[var(--theme-bg)] text-[var(--theme-text)]","border border-[var(--theme-border-medium)] rounded-sm","px-4 py-3 pr-10 text-sm font-semibold","focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)]","border-b-2 border-b-[var(--theme-primary)]"),children:n.map(t=>e.jsx("option",{value:t.id,children:t.label},t.id))}),e.jsx("div",{className:"pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-muted",children:e.jsx(R,{name:"chevron-down",size:16,"aria-hidden":"true"})})]})]})});C.displayName="TopNavDropdown";E.__docgenInfo={description:'Top-level navigation bar for content sections. Designed with a physical binder aesthetic.\nUse `TopNavLink` for router-linked items. Add `TopNavLink variant="parent"` as the first item\nfor hierarchy back-navigation. Use `TopNavDropdown` on mobile as a companion to `TopNavList`.\n\nFor in-page tab panels (state-driven), use `Tabs` / `TabsList` / `TabsTrigger` / `TabsContent`.\n\n@summary top navigation bar; TopNavLink for router items, TopNavDropdown for mobile',methods:[],displayName:"TopNav",props:{"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible name for the navigation landmark (recommended when multiple `nav` regions exist)."}}};y.__docgenInfo={description:"",methods:[],displayName:"TopNavList"};o.__docgenInfo={description:'A nav item that renders as a `NavLink` for router-based navigation.\nActive state is determined by the current URL (`aria-current="page"`).\nUse `variant="parent"` for a visually distinct back-navigation item.',methods:[],displayName:"TopNavLink",props:{theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""},className:{required:!1,tsType:{name:"string"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"default" | "parent"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"parent"'}]},description:'`"default"` renders a standard nav item.\n`"parent"` renders a visually distinct back-navigation item with a chevron.\nPlace `"parent"` as the first item in a `TopNavList` to navigate up one hierarchy level.\nIt uses the primary color and non-uppercase styling to signal it is hierarchical, not content.',defaultValue:{value:'"default"',computed:!1}}},composes:["Omit"]};C.__docgenInfo={description:'A mobile-friendly companion to `TopNavList` that collapses navigation items into a styled select.\nUse alongside `TopNavList` with responsive visibility classes.\n\n@example\n```tsx\n<TopNavList className="hidden tablet:flex">...</TopNavList>\n<TopNavDropdown className="tablet:hidden" items={stations} currentId={current.id} />\n```\n\n@summary mobile dropdown nav companion to TopNavList; use with responsive visibility classes',methods:[],displayName:"TopNavDropdown",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"TopNavDropdownItem"}],raw:"TopNavDropdownItem[]"},description:"Navigable items to populate the dropdown."},currentId:{required:!0,tsType:{name:"string"},description:"The id of the currently active item."},label:{required:!1,tsType:{name:"string"},description:"Optional label for the select element (visually hidden, for accessibility).",defaultValue:{value:'"Navigoi"',computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};const G={title:"Suunnittelujarjestelma/Molekyylit/TopNav",component:y,parameters:{layout:"padded"},tags:["autodocs"]},m={render:()=>e.jsx(L,{initialEntries:["/hahmot"],children:e.jsxs("div",{className:"w-full max-w-2xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8",children:[e.jsxs(y,{children:[e.jsx(o,{to:"/hahmot",children:"Hahmot"}),e.jsx(o,{to:"/episodit",children:"Episodit"}),e.jsx(o,{to:"/maailma",children:"Maailma"})]}),e.jsxs(I,{children:[e.jsx(w,{path:"/hahmot",element:e.jsxs(N,{className:"mt-0 rounded-t-none",children:[e.jsx(f,{children:e.jsx(T,{children:"Hahmoluettelo"})}),e.jsx(g,{children:e.jsx("p",{children:"Kaikki kampanjan hahmot listattuna tässä paneelissa."})})]})}),e.jsx(w,{path:"/episodit",element:e.jsxs(N,{className:"mt-0 rounded-t-none",children:[e.jsx(f,{children:e.jsx(T,{children:"Episodit"})}),e.jsx(g,{children:e.jsx("p",{children:"Kampanjan episodien yhteenveto ja tapahtumat."})})]})}),e.jsx(w,{path:"/maailma",element:e.jsxs(N,{className:"mt-0 rounded-t-none",children:[e.jsx(f,{children:e.jsx(T,{children:"Maailmankuva"})}),e.jsx(g,{children:e.jsx("p",{children:"Asemien kartta ja lorekirjasto."})})]})})]})]})})},l={render:()=>e.jsx(L,{initialEntries:["/world/kynnys/seula"],children:e.jsxs("div",{className:"w-full max-w-3xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8",children:[e.jsxs(y,{children:[e.jsx(o,{variant:"parent",to:"/world",children:"Maailma"}),e.jsx(o,{to:"/world/kynnys/seula",children:"Seula"}),e.jsx(o,{to:"/world/kynnys/syke",children:"Syke"}),e.jsx(o,{to:"/world/kynnys/verso",children:"Verso"}),e.jsx(o,{to:"/world/kynnys/pesa",children:"Pesä"})]}),e.jsx("div",{className:"mt-4 p-4 border border-[var(--theme-border-soft)] rounded-sm text-text-muted text-sm",children:"Nykyinen sivu: Seula — ylöspäin navigointi vie takaisin Maailma-hubiin."})]})})},d={render:()=>e.jsx(L,{initialEntries:["/world/kynnys/seula"],children:e.jsxs("div",{className:"w-full max-w-sm bg-[var(--theme-bg)] text-[var(--theme-text)] p-8 space-y-4",children:[e.jsx("p",{className:"text-text-muted text-sm",children:"Mobiilinavigaatio (alle 700px):"}),e.jsx(C,{currentId:"seula",items:[{id:"seula",label:"Seula",to:"/world/kynnys/seula"},{id:"syke",label:"Syke",to:"/world/kynnys/syke"},{id:"verso",label:"Verso",to:"/world/kynnys/verso"},{id:"pesa",label:"Pesä",to:"/world/kynnys/pesa"},{id:"alasin",label:"Alasin",to:"/world/kynnys/alasin"}]}),e.jsx("p",{className:"text-text-subtle text-xs",children:"Yhdistä TopNavList:n kanssa responsiiviisella näkyvyydellä: TopNavList hidden tablet:flex, TopNavDropdown tablet:hidden"})]})})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const NavigointiLinkit = () => (
  <MemoryRouter initialEntries={["/hahmot"]}>
    <div className="w-full max-w-2xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8">
      <TopNavList>
        <TopNavLink to="/hahmot">Hahmot</TopNavLink>
        <TopNavLink to="/episodit">Episodit</TopNavLink>
        <TopNavLink to="/maailma">Maailma</TopNavLink>
      </TopNavList>
      <Routes>
        <Route
          path="/hahmot"
          element={
            <Card className="mt-0 rounded-t-none">
              <CardHeader>
                <CardTitle>Hahmoluettelo</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Kaikki kampanjan hahmot listattuna tässä paneelissa.</p>
              </CardContent>
            </Card>
          }
        />
        <Route
          path="/episodit"
          element={
            <Card className="mt-0 rounded-t-none">
              <CardHeader>
                <CardTitle>Episodit</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Kampanjan episodien yhteenveto ja tapahtumat.</p>
              </CardContent>
            </Card>
          }
        />
        <Route
          path="/maailma"
          element={
            <Card className="mt-0 rounded-t-none">
              <CardHeader>
                <CardTitle>Maailmankuva</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Asemien kartta ja lorekirjasto.</p>
              </CardContent>
            </Card>
          }
        />
      </Routes>
    </div>
  </MemoryRouter>
);
`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const WithParentLink = () => (
  <MemoryRouter initialEntries={["/world/kynnys/seula"]}>
    <div className="w-full max-w-3xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8">
      <TopNavList>
        <TopNavLink variant="parent" to="/world">
          Maailma
        </TopNavLink>
        <TopNavLink to="/world/kynnys/seula">Seula</TopNavLink>
        <TopNavLink to="/world/kynnys/syke">Syke</TopNavLink>
        <TopNavLink to="/world/kynnys/verso">Verso</TopNavLink>
        <TopNavLink to="/world/kynnys/pesa">Pesä</TopNavLink>
      </TopNavList>
      <div className="mt-4 p-4 border border-[var(--theme-border-soft)] rounded-sm text-text-muted text-sm">
        Nykyinen sivu: Seula — ylöspäin navigointi vie takaisin Maailma-hubiin.
      </div>
    </div>
  </MemoryRouter>
);
`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const MobileDropdown = () => (
  <MemoryRouter initialEntries={["/world/kynnys/seula"]}>
    <div className="w-full max-w-sm bg-[var(--theme-bg)] text-[var(--theme-text)] p-8 space-y-4">
      <p className="text-text-muted text-sm">Mobiilinavigaatio (alle 700px):</p>
      <TopNavDropdown
        currentId="seula"
        items={[
          { id: "seula", label: "Seula", to: "/world/kynnys/seula" },
          { id: "syke", label: "Syke", to: "/world/kynnys/syke" },
          { id: "verso", label: "Verso", to: "/world/kynnys/verso" },
          { id: "pesa", label: "Pesä", to: "/world/kynnys/pesa" },
          { id: "alasin", label: "Alasin", to: "/world/kynnys/alasin" },
        ]}
      />
      <p className="text-text-subtle text-xs">
        Yhdistä TopNavList:n kanssa responsiiviisella näkyvyydellä: TopNavList
        hidden tablet:flex, TopNavDropdown tablet:hidden
      </p>
    </div>
  </MemoryRouter>
);
`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <MemoryRouter initialEntries={["/hahmot"]}>\r
      <div className="w-full max-w-2xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8">\r
        <TopNavList>\r
          <TopNavLink to="/hahmot">Hahmot</TopNavLink>\r
          <TopNavLink to="/episodit">Episodit</TopNavLink>\r
          <TopNavLink to="/maailma">Maailma</TopNavLink>\r
        </TopNavList>\r
        <Routes>\r
          <Route path="/hahmot" element={<Card className="mt-0 rounded-t-none">\r
                <CardHeader>\r
                  <CardTitle>Hahmoluettelo</CardTitle>\r
                </CardHeader>\r
                <CardContent>\r
                  <p>Kaikki kampanjan hahmot listattuna tässä paneelissa.</p>\r
                </CardContent>\r
              </Card>} />\r
          <Route path="/episodit" element={<Card className="mt-0 rounded-t-none">\r
                <CardHeader>\r
                  <CardTitle>Episodit</CardTitle>\r
                </CardHeader>\r
                <CardContent>\r
                  <p>Kampanjan episodien yhteenveto ja tapahtumat.</p>\r
                </CardContent>\r
              </Card>} />\r
          <Route path="/maailma" element={<Card className="mt-0 rounded-t-none">\r
                <CardHeader>\r
                  <CardTitle>Maailmankuva</CardTitle>\r
                </CardHeader>\r
                <CardContent>\r
                  <p>Asemien kartta ja lorekirjasto.</p>\r
                </CardContent>\r
              </Card>} />\r
        </Routes>\r
      </div>\r
    </MemoryRouter>
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <MemoryRouter initialEntries={["/world/kynnys/seula"]}>\r
      <div className="w-full max-w-3xl bg-[var(--theme-bg)] text-[var(--theme-text)] p-8">\r
        <TopNavList>\r
          <TopNavLink variant="parent" to="/world">\r
            Maailma\r
          </TopNavLink>\r
          <TopNavLink to="/world/kynnys/seula">Seula</TopNavLink>\r
          <TopNavLink to="/world/kynnys/syke">Syke</TopNavLink>\r
          <TopNavLink to="/world/kynnys/verso">Verso</TopNavLink>\r
          <TopNavLink to="/world/kynnys/pesa">Pesä</TopNavLink>\r
        </TopNavList>\r
        <div className="mt-4 p-4 border border-[var(--theme-border-soft)] rounded-sm text-text-muted text-sm">\r
          Nykyinen sivu: Seula — ylöspäin navigointi vie takaisin Maailma-hubiin.\r
        </div>\r
      </div>\r
    </MemoryRouter>
}`,...l.parameters?.docs?.source},description:{story:`Demonstrates a \`TopNavLink variant="parent"\` as the first item.\r
It uses the primary color and non-uppercase styling to signal hierarchy,\r
while staying visually integrated with the rest of the nav bar.\r
A thin separator divides it from the content items.`,...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <MemoryRouter initialEntries={["/world/kynnys/seula"]}>\r
      <div className="w-full max-w-sm bg-[var(--theme-bg)] text-[var(--theme-text)] p-8 space-y-4">\r
        <p className="text-text-muted text-sm">Mobiilinavigaatio (alle 700px):</p>\r
        <TopNavDropdown currentId="seula" items={[{
        id: "seula",
        label: "Seula",
        to: "/world/kynnys/seula"
      }, {
        id: "syke",
        label: "Syke",
        to: "/world/kynnys/syke"
      }, {
        id: "verso",
        label: "Verso",
        to: "/world/kynnys/verso"
      }, {
        id: "pesa",
        label: "Pesä",
        to: "/world/kynnys/pesa"
      }, {
        id: "alasin",
        label: "Alasin",
        to: "/world/kynnys/alasin"
      }]} />\r
        <p className="text-text-subtle text-xs">\r
          Yhdistä TopNavList:n kanssa responsiiviisella näkyvyydellä: TopNavList hidden tablet:flex,\r
          TopNavDropdown tablet:hidden\r
        </p>\r
      </div>\r
    </MemoryRouter>
}`,...d.parameters?.docs?.source},description:{story:'The `TopNavDropdown` renders a styled select element for mobile viewports.\r\nUse alongside `TopNavList` with responsive visibility classes:\r\n`TopNavList className="hidden tablet:flex"` and `TopNavDropdown className="tablet:hidden"`.',...d.parameters?.docs?.description}}};const J=["NavigointiLinkit","WithParentLink","MobileDropdown"];export{d as MobileDropdown,m as NavigointiLinkit,l as WithParentLink,J as __namedExportsOrder,G as default};
