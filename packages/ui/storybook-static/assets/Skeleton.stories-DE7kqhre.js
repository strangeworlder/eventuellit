import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as w}from"./iframe-BIqWFfWk.js";import{c as k}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";const a=w.forwardRef(({className:t,variant:s="block",height:x,width:p,theme:h,style:v,...g},f)=>e.jsx("div",{ref:f,"data-theme":h,"aria-hidden":"true",className:k("animate-pulse bg-[var(--theme-surface-tint)]",{"rounded-sm":s==="block","rounded-full":s==="circle","rounded-sm h-4 w-full max-w-[80%]":s==="text"},t),style:{height:s!=="text"?x:void 0,width:s!=="text"?p:void 0,aspectRatio:s==="circle"&&!x&&!p?"1":void 0,...v},...g}));a.displayName="Skeleton";function m({lines:t=3,lastLineShort:s=!0,className:x}){return e.jsx("div",{className:k("space-y-2",x),"aria-hidden":"true",children:Array.from({length:50},(p,h)=>`skeleton-line-${h+1}`).slice(0,t).map((p,h)=>e.jsx(a,{variant:"text",className:k(s&&h===t-1?"max-w-[55%]":"max-w-full")},p))})}m.displayName="SkeletonText";function u({withHeader:t=!0,className:s}){return e.jsxs("div",{className:k("rounded-xl border border-[var(--theme-border-soft)] bg-[var(--theme-bg)] p-4 space-y-4",s),"aria-hidden":"true",children:[t&&e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(a,{variant:"circle",width:40,height:40}),e.jsxs("div",{className:"space-y-2 flex-1",children:[e.jsx(a,{variant:"text",className:"max-w-[60%]"}),e.jsx(a,{variant:"text",className:"max-w-[40%]"})]})]}),e.jsx(m,{lines:3})]})}u.displayName="SkeletonCard";a.__docgenInfo={description:`Skeleton is a loading placeholder that maintains layout shape while content loads.
It uses a theme-aware shimmer animation driven by CSS variables.
Use in place of actual content during async data fetches.`,methods:[],displayName:"Skeleton",props:{variant:{required:!1,tsType:{name:"union",raw:'"block" | "circle" | "text"',elements:[{name:"literal",value:'"block"'},{name:"literal",value:'"circle"'},{name:"literal",value:'"text"'}]},description:"Visual shape variant.\n- `block` (default): Rectangular block for text lines, cards, and general content.\n- `circle`: Circular shape for avatars and icon placeholders.\n- `text`: Narrower, shorter block styled for inline text lines.",defaultValue:{value:'"block"',computed:!1}},height:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"Height override. Useful for block skeletons representing known-height elements."},width:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"Width override."},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Theme override"}}};m.__docgenInfo={description:"A block of skeleton text lines, mimicking a paragraph of loading body copy.",methods:[],displayName:"SkeletonText",props:{lines:{required:!1,tsType:{name:"number"},description:"Number of text lines to render",defaultValue:{value:"3",computed:!1}},lastLineShort:{required:!1,tsType:{name:"boolean"},description:"Whether the last line is shorter (typical paragraph ending)",defaultValue:{value:"true",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};u.__docgenInfo={description:"A card-shaped skeleton with optional header, suitable for content cards and list items.",methods:[],displayName:"SkeletonCard",props:{withHeader:{required:!1,tsType:{name:"boolean"},description:"Include a header skeleton row with avatar + title lines",defaultValue:{value:"true",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const j={title:"Suunnittelujarjestelma/Atomit/Skeleton",component:a,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["block","circle","text"]},theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},r={args:{variant:"block",height:80},render:t=>e.jsx("div",{className:"w-64",children:e.jsx(a,{...t})})},n={args:{variant:"circle",width:48,height:48}},i={args:{variant:"text"},render:t=>e.jsx("div",{className:"w-64",children:e.jsx(a,{...t})})},l={render:()=>e.jsx("div",{className:"w-80",children:e.jsx(m,{lines:4,lastLineShort:!0})})},c={render:()=>e.jsx("div",{className:"w-80",children:e.jsx(m,{lines:3,lastLineShort:!1})})},o={render:()=>e.jsxs("div",{className:"flex flex-col gap-4 w-80",children:[e.jsx(u,{withHeader:!0}),e.jsx(u,{withHeader:!1})]})},d={tags:["!manifest"],render:()=>e.jsxs("div",{className:"flex flex-col gap-8 max-w-sm",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{className:"text-xs font-black uppercase tracking-widest text-text-subtle",children:"Lohko"}),e.jsx(a,{variant:"block",height:64})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{className:"text-xs font-black uppercase tracking-widest text-text-subtle",children:"Ympyrä"}),e.jsxs("div",{className:"flex gap-3 items-center",children:[e.jsx(a,{variant:"circle",width:32,height:32}),e.jsx(a,{variant:"circle",width:48,height:48}),e.jsx(a,{variant:"circle",width:64,height:64})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{className:"text-xs font-black uppercase tracking-widest text-text-subtle",children:"Teksti"}),e.jsx(m,{lines:3})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{className:"text-xs font-black uppercase tracking-widest text-text-subtle",children:"Kortti"}),e.jsx(u,{})]})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Lohko = () => (
  <div className="w-64">
    <Skeleton variant="block" height={80} />
  </div>
);
`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Ympyra = () => <Skeleton variant="circle" width={48} height={48} />;
`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Teksti = () => (
  <div className="w-64">
    <Skeleton variant="text" />
  </div>
);
`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const TekstiLohko = () => (
  <div className="w-80">
    <SkeletonText lines={4} lastLineShort />
  </div>
);
`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{code:`const TekstiLohkoTäysi = () => (
  <div className="w-80">
    <SkeletonText lines={3} lastLineShort={false} />
  </div>
);
`,...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Kortti = () => (
  <div className="flex flex-col gap-4 w-80">
    <SkeletonCard withHeader />
    <SkeletonCard withHeader={false} />
  </div>
);
`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const KaikkiVariantit = () => (
  <div className="flex flex-col gap-8 max-w-sm">
    <div className="space-y-2">
      <p className="text-xs font-black uppercase tracking-widest text-text-subtle">
        Lohko
      </p>
      <Skeleton variant="block" height={64} />
    </div>
    <div className="space-y-2">
      <p className="text-xs font-black uppercase tracking-widest text-text-subtle">
        Ympyrä
      </p>
      <div className="flex gap-3 items-center">
        <Skeleton variant="circle" width={32} height={32} />
        <Skeleton variant="circle" width={48} height={48} />
        <Skeleton variant="circle" width={64} height={64} />
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-xs font-black uppercase tracking-widest text-text-subtle">
        Teksti
      </p>
      <SkeletonText lines={3} />
    </div>
    <div className="space-y-2">
      <p className="text-xs font-black uppercase tracking-widest text-text-subtle">
        Kortti
      </p>
      <SkeletonCard />
    </div>
  </div>
);
`,...d.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "block",
    height: 80
  },
  render: args => <div className="w-64">\r
      <Skeleton {...args} />\r
    </div>
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "circle",
    width: 48,
    height: 48
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "text"
  },
  render: args => <div className="w-64">\r
      <Skeleton {...args} />\r
    </div>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-80">\r
      <SkeletonText lines={4} lastLineShort />\r
    </div>
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-80">\r
      <SkeletonText lines={3} lastLineShort={false} />\r
    </div>
}`,...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4 w-80">\r
      <SkeletonCard withHeader />\r
      <SkeletonCard withHeader={false} />\r
    </div>
}`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  tags: ["!manifest"],
  render: () => <div className="flex flex-col gap-8 max-w-sm">\r
      <div className="space-y-2">\r
        <p className="text-xs font-black uppercase tracking-widest text-text-subtle">Lohko</p>\r
        <Skeleton variant="block" height={64} />\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-black uppercase tracking-widest text-text-subtle">Ympyrä</p>\r
        <div className="flex gap-3 items-center">\r
          <Skeleton variant="circle" width={32} height={32} />\r
          <Skeleton variant="circle" width={48} height={48} />\r
          <Skeleton variant="circle" width={64} height={64} />\r
        </div>\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-black uppercase tracking-widest text-text-subtle">Teksti</p>\r
        <SkeletonText lines={3} />\r
      </div>\r
      <div className="space-y-2">\r
        <p className="text-xs font-black uppercase tracking-widest text-text-subtle">Kortti</p>\r
        <SkeletonCard />\r
      </div>\r
    </div>
}`,...d.parameters?.docs?.source}}};const T=["Lohko","Ympyra","Teksti","TekstiLohko","TekstiLohkoTäysi","Kortti","KaikkiVariantit"];export{d as KaikkiVariantit,o as Kortti,r as Lohko,i as Teksti,l as TekstiLohko,c as TekstiLohkoTäysi,n as Ympyra,T as __namedExportsOrder,j as default};
