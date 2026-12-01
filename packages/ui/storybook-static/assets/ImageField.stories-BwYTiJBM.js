import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r}from"./iframe-BIqWFfWk.js";import{F as J}from"./FieldError-BNdiUCXb.js";import{F as S}from"./FieldLabel-Cxj0SzdE.js";import{I as v}from"./Icon-Cor-yAyC.js";import{c as x}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";function c({label:s,error:g,value:u,onChange:p,mediaItems:h=[],mediaLoading:w=!1,onUpload:b,uploading:C=!1,accept:D="image/*",className:P}){const[f,N]=r.useState(h.length>0?"library":"upload"),[T,k]=r.useState(!1),[L,F]=r.useState(null),M=r.useRef(null),y=r.useCallback(async a=>{if(b){F(null);try{const t=await b(a);p(t)}catch(t){F(t instanceof Error?t.message:"Lataus epäonnistui")}}},[b,p]),V=r.useCallback(a=>{const t=a.target.files?.[0];t&&y(t),a.target.value=""},[y]),E=r.useCallback(a=>{a.preventDefault(),k(!1);const t=a.dataTransfer.files[0];t&&y(t)},[y]),O=r.useCallback(a=>{a.preventDefault(),k(!0)},[]),A=r.useCallback(a=>{a.preventDefault(),k(!1)},[]),U=g||L;return e.jsxs("div",{className:x("flex flex-col gap-2 mt-2 w-full",P),children:[s&&e.jsx(S,{children:s}),u&&e.jsx("div",{className:"relative overflow-hidden rounded-sm border-2 border-[var(--theme-border-medium)] bg-[var(--theme-bg)]",children:e.jsx("img",{src:u,alt:"",className:"w-full h-40 object-cover",loading:"lazy"})}),e.jsxs("div",{className:"flex gap-1 border-b-2 border-[var(--theme-border-medium)]",children:[e.jsxs(K,{active:f==="library",onClick:()=>N("library"),disabled:w&&h.length===0,children:[e.jsx(v,{name:"file-text",size:14,className:"mr-1"}),"Mediakirjasto"]}),e.jsxs(K,{active:f==="upload",onClick:()=>N("upload"),children:[e.jsx(v,{name:"upload",size:14,className:"mr-1"}),"Lataa uusi"]})]}),f==="library"&&e.jsx("div",{className:"min-h-[120px]",children:w?e.jsxs("div",{className:"flex items-center justify-center h-[120px] text-text-muted text-sm",children:[e.jsx(v,{name:"loader2",size:16,className:"mr-2 animate-spin"}),"Ladataan..."]}):h.length===0?e.jsx("div",{className:"flex items-center justify-center h-[120px] text-text-muted text-sm",children:"Ei kuvia mediakirjastossa"}):e.jsx("div",{className:"grid grid-cols-3 tablet:grid-cols-4 gap-2 max-h-[280px] overflow-y-auto p-1",children:h.map(a=>e.jsxs("button",{type:"button",onClick:()=>p({url:a.publicUrl,mediaId:a.id}),className:x("relative overflow-hidden rounded-sm border-2 transition-all cursor-pointer group aspect-video","bg-[var(--theme-bg)] hover:border-[var(--theme-primary)]",u===a.publicUrl?"border-[var(--theme-primary)] ring-2 ring-[var(--theme-primary)]/30":"border-[var(--theme-border-medium)]"),children:[e.jsx("img",{src:a.thumbnailUrl,alt:a.filename,className:"w-full h-full object-cover transition-transform group-hover:scale-105",loading:"lazy"}),e.jsx("div",{className:"absolute inset-x-0 bottom-0 bg-black/60 px-1 py-0.5 text-white text-[10px] truncate opacity-0 group-hover:opacity-100 transition-opacity",children:a.filename})]},a.id))})}),f==="upload"&&e.jsxs("button",{type:"button",onDrop:E,onDragOver:O,onDragLeave:A,onClick:()=>M.current?.click(),className:x("w-full flex flex-col items-center justify-center gap-2 min-h-[120px] rounded-sm border-2 border-dashed cursor-pointer transition-all text-left font-normal",T?"border-[var(--theme-primary)] bg-[var(--theme-surface-tint)]":"border-[var(--theme-border-medium)] bg-[var(--theme-bg)] hover:border-[var(--theme-primary)]/60",C&&"pointer-events-none opacity-60"),children:[C?e.jsxs(e.Fragment,{children:[e.jsx(v,{name:"loader2",size:24,className:"text-[var(--theme-primary)] animate-spin"}),e.jsx("span",{className:"text-sm text-text-muted font-bold",children:"Optimoidaan ja ladataan..."})]}):e.jsxs(e.Fragment,{children:[e.jsx(v,{name:"upload",size:24,className:"text-text-muted"}),e.jsx("span",{className:"text-sm text-text-muted font-bold",children:T?"Pudota tiedosto":"Raahaa kuva tähän tai klikkaa"}),e.jsx("span",{className:"text-xs text-text-muted",children:"PNG, JPG tai WebP — enintään 15 Mt"})]}),e.jsx("input",{ref:M,type:"file",accept:D,onChange:V,className:"hidden",tabIndex:-1})]}),U&&e.jsx(J,{children:U})]})}function K({active:s,onClick:g,disabled:u,children:p}){return e.jsx("button",{type:"button",onClick:g,disabled:u,className:x("flex items-center px-3 py-2 text-sm font-bold transition-colors -mb-[2px] border-b-2",s?"text-[var(--theme-primary)] border-[var(--theme-primary)]":"text-text-muted border-transparent hover:text-[var(--theme-text)] hover:border-[var(--theme-border-medium)]",u&&"opacity-50 cursor-not-allowed"),children:p})}c.displayName="ImageField";c.__docgenInfo={description:`Form field for selecting or uploading an image.
Provides two modes: picking from existing media library, or uploading a new file.
Designed to be API-agnostic — the consuming app injects upload logic via \`onUpload\`.

@summary image picker/uploader form field with media library grid and drag-and-drop`,methods:[],displayName:"ImageField",props:{label:{required:!1,tsType:{name:"string"},description:"Finnish label displayed above the field"},error:{required:!1,tsType:{name:"string"},description:"Validation error message"},value:{required:!1,tsType:{name:"string"},description:"Current image URL for preview"},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(result: ImageFieldValue) => void",signature:{arguments:[{type:{name:"ImageFieldValue"},name:"result"}],return:{name:"void"}}},description:"Called when user selects or uploads an image"},mediaItems:{required:!1,tsType:{name:"Array",elements:[{name:"MediaItem"}],raw:"MediaItem[]"},description:"Existing media items from the API",defaultValue:{value:"[]",computed:!1}},mediaLoading:{required:!1,tsType:{name:"boolean"},description:"Whether media list is loading",defaultValue:{value:"false",computed:!1}},onUpload:{required:!1,tsType:{name:"signature",type:"function",raw:"(file: File) => Promise<ImageFieldValue>",signature:{arguments:[{type:{name:"File"},name:"file"}],return:{name:"Promise",elements:[{name:"ImageFieldValue"}],raw:"Promise<ImageFieldValue>"}}},description:"Called when user selects a file — app handles the actual upload"},uploading:{required:!1,tsType:{name:"boolean"},description:"Whether an upload is in progress",defaultValue:{value:"false",computed:!1}},accept:{required:!1,tsType:{name:"string"},description:"Accepted file types",defaultValue:{value:'"image/*"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const H={title:"Lomake/ImageField",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"Kuvanvalinta- ja -latauskenttä. Tarjoaa mediakirjaston olemassaolevista kuvista ja raahaa-ja-pudota -latausalueen uusille kuville."}}},decorators:[s=>e.jsx("div",{style:{maxWidth:480,padding:"2rem"},children:e.jsx(s,{})})]},j=[{id:1,key:"images/jakso-1",filename:"jakso-1.png",width:1024,height:1024,context:"episodes",thumbnailUrl:"https://picsum.photos/seed/jakso1/480/270",publicUrl:"https://picsum.photos/seed/jakso1/1024/1024"},{id:2,key:"images/jakso-2",filename:"jakso-2.png",width:2752,height:1536,context:"episodes",thumbnailUrl:"https://picsum.photos/seed/jakso2/480/270",publicUrl:"https://picsum.photos/seed/jakso2/1200/670"},{id:3,key:"images/hahmonluonti",filename:"Hahmonluonti.png",width:2752,height:1536,context:"ruleset",thumbnailUrl:"https://picsum.photos/seed/hahmo/480/270",publicUrl:"https://picsum.photos/seed/hahmo/1200/670"},{id:4,key:"images/verso",filename:"03-verso.png",width:1584,height:672,context:"world",thumbnailUrl:"https://picsum.photos/seed/verso/480/270",publicUrl:"https://picsum.photos/seed/verso/1200/510"},{id:5,key:"images/kilpi",filename:"09-kilpi.png",width:2752,height:1536,context:"world",thumbnailUrl:"https://picsum.photos/seed/kilpi/480/270",publicUrl:"https://picsum.photos/seed/kilpi/1200/670"},{id:6,key:"images/kehitys",filename:"Kehitys.png",width:3168,height:1344,context:"ruleset",thumbnailUrl:"https://picsum.photos/seed/kehitys/480/270",publicUrl:"https://picsum.photos/seed/kehitys/1200/510"}];function I({initialValue:s,...g}){const[u,p]=r.useState(s??"");return e.jsx(c,{label:"Jakson kuva",value:u,onChange:h=>p(h.url),...g})}const i={render:()=>e.jsx(I,{mediaItems:[],onUpload:async()=>(await new Promise(s=>setTimeout(s,2e3)),{url:"https://picsum.photos/seed/uusi/1200/670",mediaId:99})})},n={render:()=>e.jsx(I,{initialValue:"https://picsum.photos/seed/jakso1/1024/1024",mediaItems:j,onUpload:async()=>(await new Promise(s=>setTimeout(s,2e3)),{url:"https://picsum.photos/seed/uusi/1200/670",mediaId:99})})},o={render:()=>e.jsx(I,{mediaItems:j,onUpload:async()=>(await new Promise(s=>setTimeout(s,2e3)),{url:"https://picsum.photos/seed/uusi/1200/670",mediaId:99})})},l={render:()=>e.jsx(c,{label:"Jakson kuva",value:"",onChange:()=>{},mediaItems:[],uploading:!0})},d={render:()=>e.jsx(c,{label:"Jakson kuva",value:"",onChange:()=>{},mediaItems:j,error:"Kuva on liian suuri (yli 15 Mt)"})},m={render:()=>e.jsx(c,{label:"Jakson kuva",value:"",onChange:()=>{},mediaItems:[],mediaLoading:!0})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Tyhjä = () => (
  <InteractiveWrapper
    mediaItems={[]}
    onUpload={async () => {
      await new Promise((r) => setTimeout(r, 2000));
      return { url: "https://picsum.photos/seed/uusi/1200/670", mediaId: 99 };
    }}
  />
);
`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const NykyinenKuva = () => (
  <InteractiveWrapper
    initialValue="https://picsum.photos/seed/jakso1/1024/1024"
    mediaItems={MOCK_MEDIA}
    onUpload={async () => {
      await new Promise((r) => setTimeout(r, 2000));
      return { url: "https://picsum.photos/seed/uusi/1200/670", mediaId: 99 };
    }}
  />
);
`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Mediakirjasto = () => (
  <InteractiveWrapper
    mediaItems={MOCK_MEDIA}
    onUpload={async () => {
      await new Promise((r) => setTimeout(r, 2000));
      return { url: "https://picsum.photos/seed/uusi/1200/670", mediaId: 99 };
    }}
  />
);
`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const LatausKäynnissä = () => (
  <ImageField
    label="Jakson kuva"
    value=""
    onChange={() => {}}
    mediaItems={[]}
    uploading
  />
);
`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const Virhe = () => (
  <ImageField
    label="Jakson kuva"
    value=""
    onChange={() => {}}
    mediaItems={MOCK_MEDIA}
    error="Kuva on liian suuri (yli 15 Mt)"
  />
);
`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const KirjastoaLadataan = () => (
  <ImageField
    label="Jakson kuva"
    value=""
    onChange={() => {}}
    mediaItems={[]}
    mediaLoading
  />
);
`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveWrapper mediaItems={[]} onUpload={async () => {
    await new Promise(r => setTimeout(r, 2000));
    return {
      url: "https://picsum.photos/seed/uusi/1200/670",
      mediaId: 99
    };
  }} />
}`,...i.parameters?.docs?.source},description:{story:"Tyhjä kenttä ilman valittua kuvaa tai mediaa.",...i.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveWrapper initialValue="https://picsum.photos/seed/jakso1/1024/1024" mediaItems={MOCK_MEDIA} onUpload={async () => {
    await new Promise(r => setTimeout(r, 2000));
    return {
      url: "https://picsum.photos/seed/uusi/1200/670",
      mediaId: 99
    };
  }} />
}`,...n.parameters?.docs?.source},description:{story:"Nykyinen kuva valittuna — näyttää esikatselun.",...n.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveWrapper mediaItems={MOCK_MEDIA} onUpload={async () => {
    await new Promise(r => setTimeout(r, 2000));
    return {
      url: "https://picsum.photos/seed/uusi/1200/670",
      mediaId: 99
    };
  }} />
}`,...o.parameters?.docs?.source},description:{story:"Mediakirjasto — ruudukko olemassaolevista kuvista.",...o.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <ImageField label="Jakson kuva" value="" onChange={() => {}} mediaItems={[]} uploading />
}`,...l.parameters?.docs?.source},description:{story:"Lataus käynnissä — optimoidaan ja ladataan -tila.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <ImageField label="Jakson kuva" value="" onChange={() => {}} mediaItems={MOCK_MEDIA} error="Kuva on liian suuri (yli 15 Mt)" />
}`,...d.parameters?.docs?.source},description:{story:"Virheviesti näkyvillä.",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <ImageField label="Jakson kuva" value="" onChange={() => {}} mediaItems={[]} mediaLoading />
}`,...m.parameters?.docs?.source},description:{story:"Mediakirjastoa ladataan.",...m.parameters?.docs?.description}}};const Q=["Tyhjä","NykyinenKuva","Mediakirjasto","LatausKäynnissä","Virhe","KirjastoaLadataan"];export{m as KirjastoaLadataan,l as LatausKäynnissä,o as Mediakirjasto,n as NykyinenKuva,i as Tyhjä,d as Virhe,Q as __namedExportsOrder,H as default};
