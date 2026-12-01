import{j as r}from"./jsx-runtime-u17CrQMm.js";import{C as t,a as n,b as d,c as i}from"./Card-BI01hpMb.js";import{T as m,p as l}from"./Theme-dzNtKhPL.js";/* empty css               */import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./Heading-Blr4uC14.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./useSurfaceSpotlight-D8XSmKC-.js";const o=["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark","royal","royal-dark"],T={title:"Suunnittelujarjestelma/Perustat/Theme",parameters:{layout:"padded"}},e={render:()=>r.jsx("div",{className:"grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4",children:o.map(a=>r.jsx(m.Provider,{value:a,children:r.jsxs(t,{theme:a,variant:"surface",children:[r.jsx(n,{children:r.jsx(d,{children:a})}),r.jsx(i,{children:r.jsxs("p",{className:"text-sm",children:["Tama kortti nayttaa, milta sisalto nayttaa teemakontekstissa",r.jsxs("span",{className:"font-bold",children:[" ",a]}),"."]})})]})},a))})},s={render:()=>r.jsx("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-4",children:o.map(a=>r.jsxs("div",{className:"rounded-lg border border-[var(--theme-primary)]/20 p-4",children:[r.jsxs("p",{className:"text-sm mb-3",children:["Vanhemman teema: ",r.jsx("span",{className:"font-bold",children:a})]}),r.jsx(m.Provider,{value:a,children:r.jsxs(t,{variant:"surface",children:[r.jsx(n,{children:r.jsx(d,{children:"Primary-vaihto"})}),r.jsx(i,{children:r.jsxs("p",{className:"text-sm",children:["primaryThemeMap tulos: ",r.jsx("span",{className:"font-bold",children:l[a]})]})})]})})]},a))})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4">\r
      {themeValues.map(theme => <ThemeContext.Provider key={theme} value={theme}>\r
          <Card theme={theme} variant="surface">\r
            <CardHeader>\r
              <CardTitle>{theme}</CardTitle>\r
            </CardHeader>\r
            <CardContent>\r
              <p className="text-sm">\r
                Tama kortti nayttaa, milta sisalto nayttaa teemakontekstissa\r
                <span className="font-bold"> {theme}</span>.\r
              </p>\r
            </CardContent>\r
          </Card>\r
        </ThemeContext.Provider>)}\r
    </div>
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">\r
      {themeValues.map(theme => <div key={theme} className="rounded-lg border border-[var(--theme-primary)]/20 p-4">\r
          <p className="text-sm mb-3">\r
            Vanhemman teema: <span className="font-bold">{theme}</span>\r
          </p>\r
          <ThemeContext.Provider value={theme}>\r
            <Card variant="surface">\r
              <CardHeader>\r
                <CardTitle>Primary-vaihto</CardTitle>\r
              </CardHeader>\r
              <CardContent>\r
                <p className="text-sm">\r
                  primaryThemeMap tulos: <span className="font-bold">{primaryThemeMap[theme]}</span>\r
                </p>\r
              </CardContent>\r
            </Card>\r
          </ThemeContext.Provider>\r
        </div>)}\r
    </div>
}`,...s.parameters?.docs?.source}}};const b=["Teemakartta","PrimaryVaihto"];export{s as PrimaryVaihto,e as Teemakartta,b as __namedExportsOrder,T as default};
