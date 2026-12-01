import{j as r}from"./jsx-runtime-u17CrQMm.js";import{R as q,r as w}from"./iframe-BIqWFfWk.js";import{H as W}from"./Heading-Blr4uC14.js";import{I as B}from"./ImageElement-DcJQzXAi.js";import{T as N}from"./Text-DrkO5D3k.js";import{c as $}from"./utils-Cybe0lA3.js";/* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";import"./Button-BtuI7zOG.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Theme-dzNtKhPL.js";const L=["--theme-primary","--theme-secondary","--theme-accent"],D=180;function z(){return{xFrac:Math.random()*.35+.55,yFrac:Math.random()*.45+.7,radiusFrac:Math.random()*.3+.25,colorIndex:Math.floor(Math.random()*L.length)}}function V(x,p,l){const c=getComputedStyle(x).getPropertyValue(p).trim(),n=document.createElement("canvas").getContext("2d");if(!n)return`rgba(136,136,204,${l})`;n.fillStyle=c||"#8888cc";const d=n.fillStyle;if(d.startsWith("#")){const k=parseInt(d.slice(1,3),16),s=parseInt(d.slice(3,5),16),o=parseInt(d.slice(5,7),16);return`rgba(${k},${s},${o},${l})`}return d.replace(/rgba?\(([^)]+)\)/,(k,s)=>{const o=s.split(",").map(a=>a.trim());return`rgba(${o[0]},${o[1]},${o[2]},${l})`})}function Y(x,p){const l=[];for(let c=0;c<D;c++)l.push({x:Math.random()*x,y:Math.random()*p,radius:Math.random()*.8+.1,opacity:Math.random()*.6+.05,twinkleSpeed:Math.random()*.8+.3,twinkleOffset:Math.random()*Math.PI*2,parallaxFactor:Math.random()*.3+.05});return l}const T=q.forwardRef(({className:x},p)=>{const l=w.useRef(null),c=p??l,n=w.useRef(0),d=w.useRef([]),k=w.useRef(z()),s=w.useRef({x:0,y:0}),o=w.useRef({x:0,y:0});return w.useEffect(()=>{const a=c.current;if(!a)return;const e=a.getContext("2d");if(!e)return;let b=0,C=0,H="rgba(136,136,204,0.2)";function A(){a&&(b=a.offsetWidth,C=a.offsetHeight,a.width=b,a.height=C,d.current=Y(b,C),H=V(a,L[k.current.colorIndex]??"--theme-secondary",.2))}A();const F=typeof ResizeObserver<"u"?new ResizeObserver(A):null;F?.observe(a);const P=E=>{if(!a)return;const m=a.getBoundingClientRect();m.width<=0||m.height<=0||(o.current={x:(E.clientX-m.left)/m.width-.5,y:(E.clientY-m.top)/m.height-.5})};document.addEventListener("mousemove",P);let G=0;function _(){if(!e)return;e.clearRect(0,0,b,C),s.current.x+=(o.current.x-s.current.x)*.05,s.current.y+=(o.current.y-s.current.y)*.05;const E=s.current.x,m=s.current.y;for(const i of d.current){const R=Math.sin(G*i.twinkleSpeed+i.twinkleOffset)*.3+.7,M=i.x+E*i.parallaxFactor*b*.2,g=i.y+m*i.parallaxFactor*C*.1;e.beginPath(),e.arc(M,g,i.radius,0,Math.PI*2),e.fillStyle=`rgba(255,255,255,${(i.opacity*R).toFixed(3)})`,e.fill()}const I=k.current,t=Math.min(b,C)*I.radiusFrac,u=b*I.xFrac+E*20,f=C*I.yFrac+m*15;e.beginPath(),e.arc(u,f,t,0,Math.PI*2);const S=e.createRadialGradient(u-t*.3,f-t*.3,t*.05,u,f,t);S.addColorStop(0,"rgba(30,25,45,0.95)"),S.addColorStop(.7,"rgba(15,10,28,0.98)"),S.addColorStop(1,"rgba(5,3,12,1)"),e.fillStyle=S,e.fill();const j=e.createRadialGradient(u,f,t*.82,u,f,t*1.18);j.addColorStop(0,"rgba(0,0,0,0)"),j.addColorStop(.4,H),j.addColorStop(1,"rgba(0,0,0,0)"),e.beginPath(),e.arc(u,f,t*1.18,0,Math.PI*2),e.fillStyle=j,e.fill(),e.save(),e.beginPath(),e.arc(u,f,t,0,Math.PI*2),e.clip();for(let i=0;i<4;i++){const R=f-t*.5+i*t*.38,M=t*.12,g=e.createLinearGradient(u-t,R,u+t,R);g.addColorStop(0,"rgba(255,255,255,0)"),g.addColorStop(.35,"rgba(255,255,255,0.025)"),g.addColorStop(.5,"rgba(255,255,255,0.04)"),g.addColorStop(.65,"rgba(255,255,255,0.025)"),g.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=g,e.fillRect(u-t,R-M/2,t*2,M)}e.restore(),G+=.016,n.current=requestAnimationFrame(_)}return n.current=requestAnimationFrame(_),()=>{cancelAnimationFrame(n.current),F?.disconnect(),document.removeEventListener("mousemove",P)}},[c]),r.jsx("canvas",{ref:c,"aria-hidden":"true",tabIndex:-1,className:x,style:{display:"block",width:"100%",height:"100%"}})});T.displayName="OldHeroCanvas";T.__docgenInfo={description:"",methods:[],displayName:"OldHeroCanvas",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const O=q.forwardRef(({title:x,description:p,children:l,className:c,backgroundImageSrc:n,backgroundImageAlt:d="",theme:k,...s},o)=>r.jsxs("div",{ref:o,"data-theme":k,className:$("relative overflow-hidden font-sans border-b-2 border-[var(--theme-secondary)] bg-[var(--theme-bg)] text-[var(--theme-text)] min-h-40 tablet:min-h-48",c),...s,children:[!n&&r.jsxs(r.Fragment,{children:[r.jsx(T,{className:"absolute inset-0 w-full h-full"}),r.jsx("div",{"aria-hidden":"true",className:"absolute inset-0 bg-gradient-to-br from-[var(--theme-bg)]/80 via-[var(--theme-secondary)]/10 to-[var(--theme-bg)]/80"})]}),n&&r.jsxs(r.Fragment,{children:[r.jsx(B,{src:n,alt:d||"Hero-kuva",variant:"outline",sizes:"100vw",enableModal:!1,loading:"eager",decoding:"async",className:"absolute inset-0 rounded-none border-0 overflow-hidden",imgClassName:"absolute inset-0 h-full w-full object-cover"}),r.jsx("div",{"aria-hidden":"true",className:"absolute inset-0 bg-[var(--theme-bg)]/75"})]}),r.jsxs("div",{className:$("relative z-10 px-4 py-6 tablet:py-8 min-h-40 tablet:min-h-48 flex flex-col justify-center",n&&"pr-20"),children:[r.jsx(W,{children:x}),p&&r.jsx(N,{variant:"label",className:"mt-2",children:p}),l]})]}));O.displayName="OldHero";O.__docgenInfo={description:"Legacy full-width page header section preserved in the design system with the original\ntwinkling starfield and circular planet silhouette (`OldHeroCanvas`).\nPrefer `Hero` for all current application views.\n\n@summary legacy full-width page header with twinkling starfield and circular planet",methods:[],displayName:"OldHero",props:{title:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backgroundImageSrc:{required:!1,tsType:{name:"string"},description:""},backgroundImageAlt:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}},composes:["Omit"]};const ce={title:"Suunnittelujarjestelma/Organismit/OldHero",component:O,parameters:{layout:"padded"},argTypes:{title:{control:"text"},description:{control:"text"},backgroundImageSrc:{control:"text"},backgroundImageAlt:{control:"text"},theme:{control:"select",options:["base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark","royal","royal-dark"]}}},h={args:{title:"Sivun otsikko",description:"Lyhyt kuvaus sivun sisällöstä.",children:r.jsx(N,{variant:"muted",className:"mt-2",children:"Aiempi tähtikenttäversio säilytettynä suunnittelujärjestelmässä."})}},y={args:{title:"Asetukset"}},v={args:{title:"Mekaaninen sääntökirja",description:"Perusmekaniikat ja konfliktien kulku",backgroundImageSrc:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23022c43'/%3E%3Cstop offset='1' stop-color='%230d5f7f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g)'/%3E%3Ccircle cx='260' cy='120' r='90' fill='%23d95b43' fill-opacity='.9'/%3E%3Ccircle cx='1280' cy='90' r='70' fill='%23f0f3bd' fill-opacity='.7'/%3E%3C/svg%3E",backgroundImageAlt:"",children:r.jsx(N,{variant:"muted",className:"mt-2",children:"Taustakuvallinen versio säilyttää luettavuuden tummennetun peitekerroksen avulla."})}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{code:`const Default = () => (
  <OldHero title="Sivun otsikko" description="Lyhyt kuvaus sivun sisällöstä.">
    (
    <Text variant="muted" className="mt-2">
      Aiempi tähtikenttäversio säilytettynä suunnittelujärjestelmässä.
    </Text>
    )
  </OldHero>
);
`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{code:`const WithoutDescription = () => <OldHero title="Asetukset" />;
`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{code:`const WithBackgroundImage = () => (
  <OldHero
    title="Mekaaninen sääntökirja"
    description="Perusmekaniikat ja konfliktien kulku"
    backgroundImageSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23022c43'/%3E%3Cstop offset='1' stop-color='%230d5f7f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g)'/%3E%3Ccircle cx='260' cy='120' r='90' fill='%23d95b43' fill-opacity='.9'/%3E%3Ccircle cx='1280' cy='90' r='70' fill='%23f0f3bd' fill-opacity='.7'/%3E%3C/svg%3E"
    backgroundImageAlt=""
  >
    (
    <Text variant="muted" className="mt-2">
      Taustakuvallinen versio säilyttää luettavuuden tummennetun peitekerroksen
      avulla.
    </Text>
    )
  </OldHero>
);
`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Sivun otsikko",
    description: "Lyhyt kuvaus sivun sisällöstä.",
    children: <Text variant="muted" className="mt-2">\r
        Aiempi tähtikenttäversio säilytettynä suunnittelujärjestelmässä.\r
      </Text>
  }
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Asetukset"
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Mekaaninen sääntökirja",
    description: "Perusmekaniikat ja konfliktien kulku",
    backgroundImageSrc: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23022c43'/%3E%3Cstop offset='1' stop-color='%230d5f7f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='400' fill='url(%23g)'/%3E%3Ccircle cx='260' cy='120' r='90' fill='%23d95b43' fill-opacity='.9'/%3E%3Ccircle cx='1280' cy='90' r='70' fill='%23f0f3bd' fill-opacity='.7'/%3E%3C/svg%3E",
    backgroundImageAlt: "",
    children: <Text variant="muted" className="mt-2">\r
        Taustakuvallinen versio säilyttää luettavuuden tummennetun peitekerroksen avulla.\r
      </Text>
  }
}`,...v.parameters?.docs?.source}}};const de=["Default","WithoutDescription","WithBackgroundImage"];export{h as Default,v as WithBackgroundImage,y as WithoutDescription,de as __namedExportsOrder,ce as default};
