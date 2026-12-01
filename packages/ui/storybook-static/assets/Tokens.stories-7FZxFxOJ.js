import{j as e}from"./jsx-runtime-u17CrQMm.js";import{H as n}from"./Heading-Blr4uC14.js";import{T as s}from"./Text-DrkO5D3k.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Cybe0lA3.js";const y={title:"Suunnittelujarjestelma/Perustat/Tokens",parameters:{layout:"padded"}},a={mobile:"550px",tablet:"700px",desktop:"900px","x-wide":"1200px","xx-wide":"1500px"},x={0:"0px",px:"1px","0.5":"0.125rem (2px)",1:"0.25rem (4px)","1.5":"0.375rem (6px)",2:"0.5rem (8px)","2.5":"0.625rem (10px)",3:"0.75rem (12px)","3.5":"0.875rem (14px)",4:"1rem (16px)",5:"1.25rem (20px)",6:"1.5rem (24px)",8:"2rem (32px)",10:"2.5rem (40px)",12:"3rem (48px)",16:"4rem (64px)",20:"5rem (80px)",24:"6rem (96px)",32:"8rem (128px)"},p={none:"0px",sm:"0.125rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem",full:"9999px"},d={render:()=>e.jsxs("div",{className:"space-y-8 flex flex-col font-sans",children:[e.jsxs("div",{children:[e.jsx(n,{as:"h2",variant:"h2",className:"mb-4",children:"Breakpoints"}),e.jsxs(s,{variant:"muted",className:"mb-6 max-w-prose",children:["These are the standard breakpoints defined in our Design System. Use them as prefixes in your Tailwind classes to apply responsive styles (e.g.,"," ",e.jsx("code",{className:"bg-[var(--theme-surface-tint)] px-1 py-0.5 rounded text-[var(--theme-text)]",children:"tablet:text-lg"}),","," ",e.jsx("code",{className:"bg-[var(--theme-surface-tint)] px-1 py-0.5 rounded text-[var(--theme-text)]",children:"desktop:flex-row"}),")."]}),e.jsx("div",{className:"border border-[var(--theme-border-soft)] rounded-lg overflow-hidden bg-[var(--theme-bg)]",children:e.jsxs("table",{className:"w-full text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-[var(--theme-border-soft)] bg-[var(--theme-surface-tint)]",children:[e.jsx("th",{className:"py-3 px-4 font-semibold",children:"Prefix"}),e.jsx("th",{className:"py-3 px-4 font-semibold",children:"Minimum Width"}),e.jsx("th",{className:"py-3 px-4 font-semibold",children:"CSS Variable"})]})}),e.jsx("tbody",{children:Object.entries(a).map(([r,t])=>e.jsxs("tr",{className:"border-b border-[var(--theme-border-soft)] last:border-0",children:[e.jsx("td",{className:"py-3 px-4 whitespace-nowrap",children:e.jsxs("code",{className:"text-accent-300 font-bold bg-accent-900/50 px-2 py-1 rounded",children:[r,":"]})}),e.jsx("td",{className:"py-3 px-4 text-primary-200",children:t}),e.jsx("td",{className:"py-3 px-4",children:e.jsxs("code",{className:"text-text-subtle text-sm",children:["--breakpoint-",r]})})]},r))})]})})]}),e.jsxs("div",{className:"mt-8 pt-8 border-t border-[var(--theme-border-soft)]",children:[e.jsx(n,{as:"h3",variant:"h3",className:"mb-4",children:"Visualizer"}),e.jsx(s,{variant:"muted",className:"mb-6",children:"Resize your browser window to see how the container responds to these breakpoints."}),e.jsxs("div",{className:"relative h-32 rounded-lg border-2 border-dashed border-[var(--theme-border-medium)] bg-[var(--theme-surface-tint)] flex items-center justify-center p-4 text-center transition-all duration-300",children:[e.jsxs("div",{className:"absolute inset-0 flex items-center justify-center font-bold text-lg pointer-events-none",children:[e.jsxs("span",{className:"block mobile:hidden text-text-subtle",children:["Base (< ",a.mobile,")"]}),e.jsxs("span",{className:"hidden mobile:block tablet:hidden text-accent-300",children:["Mobile (≥ ",a.mobile,")"]}),e.jsxs("span",{className:"hidden tablet:block desktop:hidden text-secondary-300",children:["Tablet (≥ ",a.tablet,")"]}),e.jsxs("span",{className:"hidden desktop:block x-wide:hidden text-primary-300",children:["Desktop (≥ ",a.desktop,")"]}),e.jsxs("span",{className:"hidden x-wide:block xx-wide:hidden text-accent-200",children:["X-Wide (≥ ",a["x-wide"],")"]}),e.jsxs("span",{className:"hidden xx-wide:block text-primary-200",children:["XX-Wide (≥ ",a["xx-wide"],")"]})]}),e.jsxs("div",{className:"absolute bottom-2 left-0 right-0 flex justify-center gap-2",children:[e.jsx("div",{className:"h-2 w-8 rounded-full bg-[var(--theme-border-soft)] mobile:bg-[var(--theme-border-medium)] transition-colors",title:"Mobile"}),e.jsx("div",{className:"h-2 w-8 rounded-full bg-[var(--theme-border-soft)] tablet:bg-secondary-500 transition-colors",title:"Tablet"}),e.jsx("div",{className:"h-2 w-8 rounded-full bg-[var(--theme-border-soft)] desktop:bg-primary-500 transition-colors",title:"Desktop"}),e.jsx("div",{className:"h-2 w-8 rounded-full bg-[var(--theme-border-soft)] x-wide:bg-accent-500 transition-colors",title:"X-Wide"}),e.jsx("div",{className:"h-2 w-8 rounded-full bg-[var(--theme-border-soft)] xx-wide:bg-primary-400 transition-colors",title:"XX-Wide"})]})]})]})]})},i={render:()=>e.jsx("div",{className:"space-y-4 font-sans",children:e.jsxs("div",{children:[e.jsx(n,{as:"h2",variant:"h2",className:"mb-4",children:"Spacing Scale"}),e.jsxs(s,{variant:"muted",className:"mb-6 max-w-prose",children:["The spacing scale is used for margins, paddings, gaps, and positioning. It follows a predictable progression. Use Tailwind classes like"," ",e.jsx("code",{className:"bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]",children:"p-4"}),","," ",e.jsx("code",{className:"bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]",children:"m-2"}),","," ",e.jsx("code",{className:"bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]",children:"gap-8"}),"."]}),e.jsx("div",{className:"flex flex-col gap-2",children:Object.entries(x).map(([r,t])=>{const c=t.match(/(\d+)px/),m=c?.[1]?parseInt(c[1],10):r==="0"?0:1;return e.jsxs("div",{className:"flex items-center gap-4 text-sm",children:[e.jsx("div",{className:"w-16 font-mono text-right text-text-subtle border-r border-[var(--theme-border-soft)] pr-4",children:r}),e.jsx("div",{className:"w-32 text-text-muted",children:t}),e.jsx("div",{className:"flex-1",children:e.jsx("div",{className:"h-4 bg-primary-500 rounded-sm",style:{width:`${m}px`,minWidth:m>0?"1px":"0"}})})]},r)})})]})})},o={render:()=>e.jsx("div",{className:"space-y-4 font-sans",children:e.jsxs("div",{children:[e.jsx(n,{as:"h2",variant:"h2",className:"mb-4",children:"Border Radius"}),e.jsxs(s,{variant:"muted",className:"mb-6 max-w-prose",children:["The standard border radius scale. Use utility classes like"," ",e.jsx("code",{className:"bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]",children:"rounded-md"}),","," ",e.jsx("code",{className:"bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]",children:"rounded-full"}),"."]}),e.jsx("div",{className:"grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 gap-6",children:Object.entries(p).map(([r,t])=>e.jsxs("div",{className:"flex flex-col gap-3",children:[e.jsx("div",{className:"h-24 bg-[var(--theme-surface-tint)] border border-[var(--theme-border-soft)] flex items-center justify-center",style:{borderRadius:t}}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-bold font-mono text-[var(--theme-text)]",children:r==="DEFAULT"?"rounded":`rounded-${r}`}),e.jsx(s,{variant:"caption",children:t})]})]},r))})]})})},b={stack:{name:"layout-stack",description:"Single column layout with vertical spacing.",usage:"Ruleset pages, long-form content.",structure:"Flex Column (gap-10), px-4"},split:{name:"layout-split",description:"Two-column grid layout (2:1 ratio) on desktop.",usage:"Episode details, dashboards, sidebar layouts.",structure:"Grid (gap-4), px-4, 2fr 1fr on desktop"}},l={render:()=>e.jsx("div",{className:"space-y-12 font-sans",children:e.jsxs("div",{children:[e.jsx(n,{as:"h2",variant:"h2",className:"mb-4",children:"Layout Tokens"}),e.jsx(s,{variant:"muted",className:"mb-8 max-w-prose",children:"These tokens represent standard page structures in our application. They are implemented as utility classes rather than components to remain flexible."}),e.jsx("div",{className:"space-y-10",children:Object.entries(b).map(([r,t])=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-baseline gap-3",children:[e.jsxs("code",{className:"text-accent-300 font-bold bg-accent-900/50 px-2 py-1 rounded text-lg",children:[".",t.name]}),e.jsx(s,{variant:"caption",className:"italic",children:t.description})]}),e.jsxs("div",{className:"grid grid-cols-1 tablet:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-[var(--theme-surface-tint)] border border-[var(--theme-border-soft)] rounded-lg p-6 space-y-3",children:[e.jsx(s,{variant:"label",children:"Structure"}),e.jsx("p",{className:"font-mono text-sm text-[var(--theme-text)]",children:t.structure}),e.jsx(s,{variant:"label",className:"pt-4",children:"Common Usage"}),e.jsx(s,{variant:"small",children:t.usage})]}),e.jsxs("div",{className:"relative border border-dashed border-[var(--theme-border-medium)] rounded-lg bg-[var(--theme-surface-tint)] min-h-[200px] overflow-hidden p-2",children:[e.jsx(s,{variant:"caption",className:"absolute top-2 right-2 font-mono",children:"Visual Preview"}),r==="stack"?e.jsxs("div",{className:"layout-stack py-4 h-full",children:[e.jsx("div",{className:"h-8 bg-primary-500/20 rounded border border-primary-500/30 w-full flex items-center justify-center text-xs",children:"Section 1"}),e.jsx("div",{className:"h-24 bg-primary-500/20 rounded border border-primary-500/30 w-full flex items-center justify-center text-xs",children:"Main Content"}),e.jsx("div",{className:"h-12 bg-primary-500/20 rounded border border-primary-500/30 w-full flex items-center justify-center text-xs",children:"Section 2"})]}):e.jsxs("div",{className:"layout-split py-4 h-full",children:[e.jsx("div",{className:"h-32 bg-secondary-500/20 rounded border border-secondary-500/30 flex items-center justify-center text-xs",children:"Main Column"}),e.jsx("div",{className:"h-32 bg-accent-500/20 rounded border border-accent-500/30 flex items-center justify-center text-xs",children:"Sidebar"})]})]})]})]},r))})]})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-8 flex flex-col font-sans">\r
      <div>\r
        <Heading as="h2" variant="h2" className="mb-4">\r
          Breakpoints\r
        </Heading>\r
        <Text variant="muted" className="mb-6 max-w-prose">\r
          These are the standard breakpoints defined in our Design System. Use them as prefixes in\r
          your Tailwind classes to apply responsive styles (e.g.,{" "}\r
          <code className="bg-[var(--theme-surface-tint)] px-1 py-0.5 rounded text-[var(--theme-text)]">\r
            tablet:text-lg\r
          </code>\r
          ,{" "}\r
          <code className="bg-[var(--theme-surface-tint)] px-1 py-0.5 rounded text-[var(--theme-text)]">\r
            desktop:flex-row\r
          </code>\r
          ).\r
        </Text>\r
\r
        <div className="border border-[var(--theme-border-soft)] rounded-lg overflow-hidden bg-[var(--theme-bg)]">\r
          <table className="w-full text-left border-collapse">\r
            <thead>\r
              <tr className="border-b border-[var(--theme-border-soft)] bg-[var(--theme-surface-tint)]">\r
                <th className="py-3 px-4 font-semibold">Prefix</th>\r
                <th className="py-3 px-4 font-semibold">Minimum Width</th>\r
                <th className="py-3 px-4 font-semibold">CSS Variable</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              {Object.entries(breakpoints).map(([name, value]) => <tr key={name} className="border-b border-[var(--theme-border-soft)] last:border-0">\r
                  <td className="py-3 px-4 whitespace-nowrap">\r
                    <code className="text-accent-300 font-bold bg-accent-900/50 px-2 py-1 rounded">\r
                      {name}:\r
                    </code>\r
                  </td>\r
                  <td className="py-3 px-4 text-primary-200">{value}</td>\r
                  <td className="py-3 px-4">\r
                    <code className="text-text-subtle text-sm">--breakpoint-{name}</code>\r
                  </td>\r
                </tr>)}\r
            </tbody>\r
          </table>\r
        </div>\r
      </div>\r
\r
      <div className="mt-8 pt-8 border-t border-[var(--theme-border-soft)]">\r
        <Heading as="h3" variant="h3" className="mb-4">\r
          Visualizer\r
        </Heading>\r
        <Text variant="muted" className="mb-6">\r
          Resize your browser window to see how the container responds to these breakpoints.\r
        </Text>\r
        <div className="relative h-32 rounded-lg border-2 border-dashed border-[var(--theme-border-medium)] bg-[var(--theme-surface-tint)] flex items-center justify-center p-4 text-center transition-all duration-300">\r
          <div className="absolute inset-0 flex items-center justify-center font-bold text-lg pointer-events-none">\r
            <span className="block mobile:hidden text-text-subtle">\r
              Base (&lt; {breakpoints.mobile})\r
            </span>\r
            <span className="hidden mobile:block tablet:hidden text-accent-300">\r
              Mobile (&ge; {breakpoints.mobile})\r
            </span>\r
            <span className="hidden tablet:block desktop:hidden text-secondary-300">\r
              Tablet (&ge; {breakpoints.tablet})\r
            </span>\r
            <span className="hidden desktop:block x-wide:hidden text-primary-300">\r
              Desktop (&ge; {breakpoints.desktop})\r
            </span>\r
            <span className="hidden x-wide:block xx-wide:hidden text-accent-200">\r
              X-Wide (&ge; {breakpoints["x-wide"]})\r
            </span>\r
            <span className="hidden xx-wide:block text-primary-200">\r
              XX-Wide (&ge; {breakpoints["xx-wide"]})\r
            </span>\r
          </div>\r
\r
          {/* Visual indicators for active breakpoint */}\r
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-2">\r
            <div className="h-2 w-8 rounded-full bg-[var(--theme-border-soft)] mobile:bg-[var(--theme-border-medium)] transition-colors" title="Mobile" />\r
            <div className="h-2 w-8 rounded-full bg-[var(--theme-border-soft)] tablet:bg-secondary-500 transition-colors" title="Tablet" />\r
            <div className="h-2 w-8 rounded-full bg-[var(--theme-border-soft)] desktop:bg-primary-500 transition-colors" title="Desktop" />\r
            <div className="h-2 w-8 rounded-full bg-[var(--theme-border-soft)] x-wide:bg-accent-500 transition-colors" title="X-Wide" />\r
            <div className="h-2 w-8 rounded-full bg-[var(--theme-border-soft)] xx-wide:bg-primary-400 transition-colors" title="XX-Wide" />\r
          </div>\r
        </div>\r
      </div>\r
    </div>
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-4 font-sans">\r
      <div>\r
        <Heading as="h2" variant="h2" className="mb-4">\r
          Spacing Scale\r
        </Heading>\r
        <Text variant="muted" className="mb-6 max-w-prose">\r
          The spacing scale is used for margins, paddings, gaps, and positioning. It follows a\r
          predictable progression. Use Tailwind classes like{" "}\r
          <code className="bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]">\r
            p-4\r
          </code>\r
          ,{" "}\r
          <code className="bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]">\r
            m-2\r
          </code>\r
          ,{" "}\r
          <code className="bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]">\r
            gap-8\r
          </code>\r
          .\r
        </Text>\r
\r
        <div className="flex flex-col gap-2">\r
          {Object.entries(spacingScale).map(([name, value]) => {
          // Calculate pixel value solely for visualizing the bar width
          const pxMatch = value.match(/(\\d+)px/);
          const pxValue = pxMatch?.[1] ? parseInt(pxMatch[1], 10) : name === "0" ? 0 : 1;
          return <div key={name} className="flex items-center gap-4 text-sm">\r
                <div className="w-16 font-mono text-right text-text-subtle border-r border-[var(--theme-border-soft)] pr-4">\r
                  {name}\r
                </div>\r
                <div className="w-32 text-text-muted">{value}</div>\r
                <div className="flex-1">\r
                  <div className="h-4 bg-primary-500 rounded-sm" style={{
                width: \`\${pxValue}px\`,
                minWidth: pxValue > 0 ? "1px" : "0"
              }} />\r
                </div>\r
              </div>;
        })}\r
        </div>\r
      </div>\r
    </div>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-4 font-sans">\r
      <div>\r
        <Heading as="h2" variant="h2" className="mb-4">\r
          Border Radius\r
        </Heading>\r
        <Text variant="muted" className="mb-6 max-w-prose">\r
          The standard border radius scale. Use utility classes like{" "}\r
          <code className="bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]">\r
            rounded-md\r
          </code>\r
          ,{" "}\r
          <code className="bg-[var(--theme-surface-tint)] px-1 rounded text-[var(--theme-text)]">\r
            rounded-full\r
          </code>\r
          .\r
        </Text>\r
\r
        <div className="grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 gap-6">\r
          {Object.entries(radiusScale).map(([name, value]) => {
          return <div key={name} className="flex flex-col gap-3">\r
                <div className="h-24 bg-[var(--theme-surface-tint)] border border-[var(--theme-border-soft)] flex items-center justify-center" style={{
              borderRadius: value
            }} />\r
                <div className="text-sm">\r
                  <span className="font-bold font-mono text-[var(--theme-text)]">\r
                    {name === "DEFAULT" ? "rounded" : \`rounded-\${name}\`}\r
                  </span>\r
                  <Text variant="caption">{value}</Text>\r
                </div>\r
              </div>;
        })}\r
        </div>\r
      </div>\r
    </div>
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-12 font-sans">\r
      <div>\r
        <Heading as="h2" variant="h2" className="mb-4">\r
          Layout Tokens\r
        </Heading>\r
        <Text variant="muted" className="mb-8 max-w-prose">\r
          These tokens represent standard page structures in our application. They are implemented\r
          as utility classes rather than components to remain flexible.\r
        </Text>\r
\r
        <div className="space-y-10">\r
          {Object.entries(layoutTokens).map(([key, token]) => <div key={key} className="space-y-4">\r
              <div className="flex items-baseline gap-3">\r
                <code className="text-accent-300 font-bold bg-accent-900/50 px-2 py-1 rounded text-lg">\r
                  .{token.name}\r
                </code>\r
                <Text variant="caption" className="italic">\r
                  {token.description}\r
                </Text>\r
              </div>\r
\r
              <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6">\r
                <div className="bg-[var(--theme-surface-tint)] border border-[var(--theme-border-soft)] rounded-lg p-6 space-y-3">\r
                  <Text variant="label">Structure</Text>\r
                  <p className="font-mono text-sm text-[var(--theme-text)]">{token.structure}</p>\r
\r
                  <Text variant="label" className="pt-4">\r
                    Common Usage\r
                  </Text>\r
                  <Text variant="small">{token.usage}</Text>\r
                </div>\r
\r
                <div className="relative border border-dashed border-[var(--theme-border-medium)] rounded-lg bg-[var(--theme-surface-tint)] min-h-[200px] overflow-hidden p-2">\r
                  <Text variant="caption" className="absolute top-2 right-2 font-mono">\r
                    Visual Preview\r
                  </Text>\r
\r
                  {key === "stack" ? <div className="layout-stack py-4 h-full">\r
                      <div className="h-8 bg-primary-500/20 rounded border border-primary-500/30 w-full flex items-center justify-center text-xs">\r
                        Section 1\r
                      </div>\r
                      <div className="h-24 bg-primary-500/20 rounded border border-primary-500/30 w-full flex items-center justify-center text-xs">\r
                        Main Content\r
                      </div>\r
                      <div className="h-12 bg-primary-500/20 rounded border border-primary-500/30 w-full flex items-center justify-center text-xs">\r
                        Section 2\r
                      </div>\r
                    </div> : <div className="layout-split py-4 h-full">\r
                      <div className="h-32 bg-secondary-500/20 rounded border border-secondary-500/30 flex items-center justify-center text-xs">\r
                        Main Column\r
                      </div>\r
                      <div className="h-32 bg-accent-500/20 rounded border border-accent-500/30 flex items-center justify-center text-xs">\r
                        Sidebar\r
                      </div>\r
                    </div>}\r
                </div>\r
              </div>\r
            </div>)}\r
        </div>\r
      </div>\r
    </div>
}`,...l.parameters?.docs?.source}}};const j=["Breakpoints","Spacing","BorderRadius","Layout"];export{o as BorderRadius,d as Breakpoints,l as Layout,i as Spacing,j as __namedExportsOrder,y as default};
