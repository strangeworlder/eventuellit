import{j as r}from"./jsx-runtime-u17CrQMm.js";import{R as q,r as g}from"./iframe-BIqWFfWk.js";import{A as C}from"./AnchoredTooltip-DqTzyBfT.js";import{c}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";const R=g.memo(function({markers:t,isMinimalVariant:d,onSelectSection:m}){const u=g.useCallback(e=>{const h=e.currentTarget.dataset.sectionId;h&&m(h)},[m]);return t.length===0?null:t.map(e=>d?r.jsxs("div",{className:"group absolute -translate-y-1/2",style:{top:`${e.topPercent}%`},children:[r.jsx("button",{type:"button","data-section-id":e.id,title:`Siirry osioon: ${e.label}`,"aria-label":`Siirry osioon: ${e.label}`,"aria-current":e.isActive?"true":void 0,onClick:u,className:c("group cursor-pointer transition-colors","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2","focus-visible:ring-offset-[var(--theme-bg)] aria-[current=true]:text-[var(--theme-primary)]","p-4 left-0 flex items-center justify-center text-[var(--theme-text)]"),children:r.jsx("span",{className:c("absolute h-3 w-3 shrink-0 rounded-full border bg-[var(--theme-bg)]","transition-[scale,background-color,border-color,box-shadow] duration-300 ease-[var(--motion-easing-spring)]","group-hover:scale-110",e.isScrolledPast?"border-[var(--theme-primary)]":"border-[var(--theme-secondary)]","group-aria-[current=true]:scale-125 group-aria-[current=true]:border-[var(--theme-primary)] group-aria-[current=true]:bg-[var(--theme-primary)] group-aria-[current=true]:shadow-[0_0_8px_color-mix(in_srgb,var(--theme-primary)_65%,transparent)]"),style:{left:"1.5rem",transform:"translateX(-50%)"}})}),r.jsx(C,{placement:"right",className:"min-w-max whitespace-nowrap",children:e.label})]},e.id):r.jsxs("button",{type:"button","data-section-id":e.id,title:`Siirry osioon: ${e.label}`,"aria-label":`Siirry osioon: ${e.label}`,"aria-current":e.isActive?"true":void 0,onClick:u,className:c("group absolute -translate-y-1/2 cursor-pointer transition-colors","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2","focus-visible:ring-offset-[var(--theme-bg)] aria-[current=true]:text-[var(--theme-primary)]","left-0 flex w-full items-center text-left pl-[2.625rem]"),style:{top:`${e.topPercent}%`},children:[r.jsx("span",{className:c("absolute h-3 w-3 shrink-0 rounded-full border bg-[var(--theme-bg)]","transition-[scale,background-color,border-color,box-shadow] duration-300 ease-[var(--motion-easing-spring)]","group-hover:scale-110",e.isScrolledPast?"border-[var(--theme-primary)]":"border-[var(--theme-secondary)]","group-aria-[current=true]:scale-125 group-aria-[current=true]:border-[var(--theme-primary)] group-aria-[current=true]:bg-[var(--theme-primary)] group-aria-[current=true]:shadow-[0_0_8px_color-mix(in_srgb,var(--theme-primary)_65%,transparent)]"),style:{left:"1.5rem",transform:"translateX(-50%)"}}),r.jsx("span",{className:"text-sm font-semibold",children:e.label})]},e.id))}),f=q.forwardRef(function({sections:t,progress:d,variant:m="default",activeSectionId:u,markerPositions:e,railHeight:h,onSelectSection:y,className:N,...A},P){const p=Math.min(100,Math.max(0,d)),w=p>0,_=p>=100,b=t.length,k=h??Math.max(220,b*48),S=m==="minimal",M=g.useCallback(o=>{if(y){y(o);return}document.getElementById(o)?.scrollIntoView({behavior:"smooth",block:"start"})},[y]),H=g.useMemo(()=>t.map((o,x)=>{const T=b<=1?0:x/Math.max(b-1,1)*100,I=e?.[o.id]??T,j=o.id===u,$=!j&&I<p;return{id:o.id,label:o.label,isActive:j,isScrolledPast:$,topPercent:I}}),[u,p,b,e,t]);return r.jsx("div",{ref:P,className:c(S?"bg-transparent px-0 py-0":"rounded-xl ds-luminous-surface px-3 py-4",N),...A,children:r.jsxs("div",{className:"relative",style:{height:typeof k=="number"?`${k}px`:k},children:[r.jsx("div",{className:c("absolute h-px w-4 rounded-full",w?"bg-[var(--theme-primary)]":"bg-[var(--theme-secondary)]/60"),style:{left:"1.5rem",top:0,transform:"translateX(-50%)"}}),r.jsx("div",{className:"absolute top-0 h-full w-1 rounded-full bg-[var(--theme-secondary)]/30",style:{left:"1.5rem",transform:"translateX(-50%)"}}),r.jsx("div",{className:"absolute top-0 h-full w-1 rounded-full bg-gradient-to-b from-[var(--theme-secondary)] to-[var(--theme-primary)] origin-top transform-gpu transition-transform duration-150",style:{left:"1.5rem",transform:`translateX(-50%) scaleY(${p/100})`}}),r.jsx("div",{className:c("absolute h-px w-4 rounded-full",_?"bg-[var(--theme-primary)]":"bg-[var(--theme-secondary)]/60"),style:{left:"1.5rem",bottom:0,transform:"translateX(-50%)"}}),r.jsx(R,{markers:H,isMinimalVariant:S,onSelectSection:M})]})})});f.displayName="ArticleProgressNavigator";f.__docgenInfo={description:"",methods:[],displayName:"ArticleProgressNavigator",props:{sections:{required:!0,tsType:{name:"Array",elements:[{name:"ArticleSectionAnchor"}],raw:"ArticleSectionAnchor[]"},description:""},progress:{required:!0,tsType:{name:"number"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"default" | "minimal"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"minimal"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},activeSectionId:{required:!1,tsType:{name:"string"},description:""},markerPositions:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"number"}],raw:"Record<string, number>"},description:""},railHeight:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:""},onSelectSection:{required:!1,tsType:{name:"signature",type:"function",raw:"(sectionId: string) => void",signature:{arguments:[{type:{name:"string"},name:"sectionId"}],return:{name:"void"}}},description:""}}};const l=[{id:"pelimekaniikka",label:"1. Pelimekaniikka"},{id:"hahmo",label:"2. Hahmo ja ominaisuudet"},{id:"konfliktit",label:"3. Konfliktit ja taistelu"},{id:"harmi",label:"4. Harmi ja selviytyminen"},{id:"kehitys",label:"5. Kehitys ja toipuminen"}],V={title:"Suunnittelujarjestelma/Organismit/ArticleProgressNavigator",component:f,parameters:{layout:"padded"},tags:["autodocs"]},a={render:v=>{const[t,d]=g.useState(v.activeSectionId??l[0]?.id);return r.jsxs("div",{className:"max-w-4xl space-y-4 bg-[var(--theme-bg)] text-[var(--theme-text)]",children:[r.jsx(f,{...v,activeSectionId:t,onSelectSection:m=>{d(m)}}),r.jsx("p",{className:"text-sm opacity-80",children:"Klikkaa merkkeja palkissa: aktiivinen osio vaihtuu ja simuloi sticky-tilassa artikkelissa liikkumista."})]})},args:{sections:l,progress:42,activeSectionId:l[1]?.id,markerPositions:{pelimekaniikka:6,hahmo:24,konfliktit:45,harmi:62,kehitys:78}}},s={args:{sections:l,progress:8,activeSectionId:l[0]?.id}},i={args:{sections:l,progress:52,activeSectionId:l[2]?.id,variant:"minimal"}},n={args:{sections:[],progress:55}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Interactive = () => {
  const [activeSectionId, setActiveSectionId] = useState(
    args.activeSectionId ?? sampleSections[0]?.id,
  );

  return (
    <div className="max-w-4xl space-y-4 bg-[var(--theme-bg)] text-[var(--theme-text)]">
      <ArticleProgressNavigator
        sections={sampleSections}
        progress={42}
        markerPositions={{
          pelimekaniikka: 6,
          hahmo: 24,
          konfliktit: 45,
          harmi: 62,
          kehitys: 78,
        }}
        activeSectionId={activeSectionId}
        onSelectSection={(sectionId) => {
          setActiveSectionId(sectionId);
        }}
      />
      <p className="text-sm opacity-80">
        Klikkaa merkkeja palkissa: aktiivinen osio vaihtuu ja simuloi
        sticky-tilassa artikkelissa liikkumista.
      </p>
    </div>
  );
};
`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const StickyUnderHeading = () => (
  <ArticleProgressNavigator
    sections={sampleSections}
    progress={8}
    activeSectionId={sampleSections[0]?.id}
  />
);
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const MinimalHoverLabels = () => (
  <ArticleProgressNavigator
    sections={sampleSections}
    progress={52}
    activeSectionId={sampleSections[2]?.id}
    variant="minimal"
  />
);
`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const WithoutSections = () => (
  <ArticleProgressNavigator sections={[]} progress={55} />
);
`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [activeSectionId, setActiveSectionId] = useState(args.activeSectionId ?? sampleSections[0]?.id);
    return <div className="max-w-4xl space-y-4 bg-[var(--theme-bg)] text-[var(--theme-text)]">\r
        <ArticleProgressNavigator {...args} activeSectionId={activeSectionId} onSelectSection={sectionId => {
        setActiveSectionId(sectionId);
      }} />\r
        <p className="text-sm opacity-80">\r
          Klikkaa merkkeja palkissa: aktiivinen osio vaihtuu ja simuloi sticky-tilassa artikkelissa\r
          liikkumista.\r
        </p>\r
      </div>;
  },
  args: {
    sections: sampleSections,
    progress: 42,
    activeSectionId: sampleSections[1]?.id,
    markerPositions: {
      pelimekaniikka: 6,
      hahmo: 24,
      konfliktit: 45,
      harmi: 62,
      kehitys: 78
    }
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    sections: sampleSections,
    progress: 8,
    activeSectionId: sampleSections[0]?.id
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    sections: sampleSections,
    progress: 52,
    activeSectionId: sampleSections[2]?.id,
    variant: "minimal"
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    sections: [],
    progress: 55
  }
}`,...n.parameters?.docs?.source}}};const W=["Interactive","StickyUnderHeading","MinimalHoverLabels","WithoutSections"];export{a as Interactive,i as MinimalHoverLabels,s as StickyUnderHeading,n as WithoutSections,W as __namedExportsOrder,V as default};
