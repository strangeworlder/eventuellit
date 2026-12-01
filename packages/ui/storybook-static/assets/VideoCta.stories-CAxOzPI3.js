import{j as t}from"./jsx-runtime-u17CrQMm.js";import{R as c}from"./iframe-BIqWFfWk.js";import{B as m}from"./Button-BtuI7zOG.js";import{c as p}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";const a=c.forwardRef(function({youtubeId:o,title:s="Videosoitin",ctaText:i,onClickCta:n,className:l,...u},d){return t.jsxs("div",{ref:d,className:p("w-full flex flex-col items-center gap-6 mobile:gap-8",l),...u,children:[t.jsx("div",{className:"w-full aspect-video rounded-xl overflow-hidden shadow-lg border border-[var(--theme-text)]/10 bg-[var(--theme-bg)]/50 relative",children:t.jsx("iframe",{className:"absolute inset-0 w-full h-full border-0",src:`https://www.youtube-nocookie.com/embed/${o}?rel=0&modestbranding=1`,title:s,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",allowFullScreen:!0})}),t.jsx(m,{size:"lg",variant:"solid",onClick:n,className:"w-full mobile:w-auto mobile:min-w-[280px] shadow-lg shadow-[var(--theme-primary)]/20 hover:shadow-xl hover:shadow-[var(--theme-primary)]/30 hover:-translate-y-1 transition-all duration-300",children:i})]})});a.displayName="VideoCta";a.__docgenInfo={description:"",methods:[],displayName:"VideoCta",props:{youtubeId:{required:!0,tsType:{name:"string"},description:"YouTube video ID"},title:{required:!1,tsType:{name:"string"},description:"Title of the iframe, useful for accessibility",defaultValue:{value:'"Videosoitin"',computed:!1}},ctaText:{required:!0,tsType:{name:"string"},description:"Text for the call to action button"},onClickCta:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Handler for when the CTA button is clicked"}}};const C={title:"Suunnittelujarjestelma/Organismit/VideoCta",component:a,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{onClickCta:{action:"cta clicked"}}},e={args:{youtubeId:"I6QePHTGGqU",title:"Eventuellit – Kutsu kapinaan staattisuutta vastaan",ctaText:"Lue säännöt",onClickCta:()=>{}},render:r=>t.jsx("div",{className:"max-w-4xl mx-auto w-full",children:t.jsx(a,{...r})})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Default = () => (
  <div className="max-w-4xl mx-auto w-full">
    <VideoCta
      youtubeId="I6QePHTGGqU"
      title="Eventuellit – Kutsu kapinaan staattisuutta vastaan"
      ctaText="Lue säännöt"
      onClickCta={() => {}}
    />
  </div>
);
`,...e.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    youtubeId: "I6QePHTGGqU",
    title: "Eventuellit – Kutsu kapinaan staattisuutta vastaan",
    ctaText: "Lue säännöt",
    onClickCta: () => {}
  },
  render: args => <div className="max-w-4xl mx-auto w-full">\r
      <VideoCta {...args} />\r
    </div>
}`,...e.parameters?.docs?.source}}};const T=["Default"];export{e as Default,T as __namedExportsOrder,C as default};
