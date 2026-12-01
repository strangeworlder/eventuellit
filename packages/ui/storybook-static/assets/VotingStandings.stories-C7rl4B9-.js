/* empty css               */import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as V}from"./iframe-BIqWFfWk.js";import{a as x,H as j}from"./Heading-Blr4uC14.js";import{I as T}from"./Icon-Cor-yAyC.js";import{T as h}from"./Text-DrkO5D3k.js";import{c as o}from"./utils-Cybe0lA3.js";import"./preload-helper-PPVm8Dsz.js";function S(l){return l===0?{icon:"alert-triangle",numeral:"text-[var(--theme-primary)]",iconColor:"text-[var(--theme-primary)]",stripe:"shadow-[inset_3px_0_0_var(--theme-primary)]",bgTint:"bg-[color-mix(in_srgb,var(--theme-primary)_5%,transparent)]",textVariant:"body",bold:!0}:l===1?{icon:"arrow-right",numeral:"text-[var(--theme-accent)]",iconColor:"text-[var(--theme-accent)]",stripe:"shadow-[inset_3px_0_0_var(--theme-accent)]",bgTint:"bg-[color-mix(in_srgb,var(--theme-accent)_5%,transparent)]",textVariant:"body",bold:!1}:{numeral:"text-[var(--theme-text-subtle)]",iconColor:"",stripe:null,bgTint:null,textVariant:"muted",bold:!1}}const d=V.forwardRef(({className:l,items:m,label:y="Tällä hetkellä kärjessä",footerNote:c="Tulokset päivittyvät reaaliajassa · äänestys on anonyymi",theme:k,...v},f)=>m.length===0?null:e.jsx("div",{ref:f,"data-theme":k,className:o("font-sans rounded-md border border-[var(--theme-border-soft)] bg-[var(--theme-surface-tint)]/20","overflow-hidden",l),...v,children:e.jsxs(x,{children:[e.jsx("div",{className:"px-4 py-3 border-b border-[var(--theme-border-soft)]",children:e.jsx(j,{children:y})}),e.jsx("ol",{className:"divide-y divide-[var(--theme-border-soft)]",children:m.map((p,u)=>{const n=S(u),b=`${u+1}.`;return e.jsxs("li",{className:o("relative flex items-center gap-3 px-4 py-3 transition-colors",n.stripe,n.bgTint),children:[e.jsx("span",{className:o("font-heading font-black tabular-nums text-sm w-5 shrink-0 leading-none",n.numeral),"aria-hidden":!0,children:b}),e.jsx(h,{variant:n.textVariant,className:o("flex-1 min-w-0 truncate",n.bold&&"font-semibold"),children:p.title}),n.icon&&e.jsx(T,{name:n.icon,size:13,"aria-hidden":!0,className:o("shrink-0",n.iconColor)})]},p.id)})}),c&&e.jsx("div",{className:"px-4 py-2 border-t border-[var(--theme-border-soft)]",children:e.jsx(h,{variant:"caption",className:"uppercase tracking-widest text-[0.6rem]",children:c})})]})}));d.displayName="VotingStandings";d.__docgenInfo={description:`Live voting standings panel — an instrument-panel readout of the current
ranked mission options. Rank styling mirrors the \`SelectionCard\` badge
language: 1st = alert-triangle / red, 2nd = arrow-right / teal, 3rd+ = muted.

@summary ranked voting standings readout; use inside a HeadingLevelProvider context`,methods:[],displayName:"VotingStandings",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"VotingStandingsItem"}],raw:"VotingStandingsItem[]"},description:"Ordered list of results — first item is the current leader."},label:{required:!1,tsType:{name:"string"},description:`Label for the section heading.
@default "Tällä hetkellä kärjessä"`,defaultValue:{value:'"Tällä hetkellä kärjessä"',computed:!1}},footerNote:{required:!1,tsType:{name:"string"},description:`Footer note shown below the rankings.
@default "Tulokset päivittyvät reaaliajassa · äänestys on anonyymi"`,defaultValue:{value:'"Tulokset päivittyvät reaaliajassa · äänestys on anonyymi"',computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};const q={title:"Suunnittelujarjestelma/Pelimekaniikka/VotingStandings",component:d,parameters:{layout:"padded"},tags:["autodocs"]},g=[{id:1,title:"Infiltraatio asemalle Kepler-7"},{id:2,title:"Pelastusoperaatio Sigmalta"},{id:3,title:"Sabotaasi hyökkäyslaivaan"}],_=[{id:1,title:"Infiltraatio asemalle Kepler-7"},{id:2,title:"Pelastusoperaatio Sigmalta"},{id:3,title:"Sabotaasi hyökkäyslaivaan"},{id:4,title:"Tiedustelu Vyöhykkeellä 9"},{id:5,title:"Lähettilästehtävä Neuvostolle"}],t={args:{items:g}},a={args:{items:_}},r={args:{items:[{id:1,title:"Infiltraatio asemalle Kepler-7"}]}},s={args:{items:g,label:"Äänestyksen tilanne",footerNote:"Äänestys sulkeutuu pian"}},i={args:{items:[]}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const KolmeVaihtoehtoa = () => <VotingStandings items={kolmeVaihtoehtoa} />;
`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const ViisiVaihtoehtoa = () => <VotingStandings items={viisiVaihtoehtoa} />;
`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const YksiVaihtoehto = () => (
  <VotingStandings
    items={[{ id: 1, title: "Infiltraatio asemalle Kepler-7" }]}
  />
);
`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const MukautettuTeksti = () => (
  <VotingStandings
    items={kolmeVaihtoehtoa}
    label="Äänestyksen tilanne"
    footerNote="Äänestys sulkeutuu pian"
  />
);
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const TyhjaLista = () => <VotingStandings items={[]} />;
`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    items: kolmeVaihtoehtoa
  }
}`,...t.parameters?.docs?.source},description:{story:"Kolme vaihtoehtoa — yleisin tapaus",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    items: viisiVaihtoehtoa
  }
}`,...a.parameters?.docs?.source},description:{story:"Viisi vaihtoehtoa — pitkä lista testaa katkaisua",...a.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: 1,
      title: "Infiltraatio asemalle Kepler-7"
    }]
  }
}`,...r.parameters?.docs?.source},description:{story:"Yksi vaihtoehto — johtaja yksin",...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    items: kolmeVaihtoehtoa,
    label: "Äänestyksen tilanne",
    footerNote: "Äänestys sulkeutuu pian"
  }
}`,...s.parameters?.docs?.source},description:{story:"Mukautettu otsikko ja alateksti",...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    items: []
  }
}`,...i.parameters?.docs?.source},description:{story:"Tyhjä lista — ei renderöidy",...i.parameters?.docs?.description}}};const H=["KolmeVaihtoehtoa","ViisiVaihtoehtoa","YksiVaihtoehto","MukautettuTeksti","TyhjaLista"];export{t as KolmeVaihtoehtoa,s as MukautettuTeksti,i as TyhjaLista,a as ViisiVaihtoehtoa,r as YksiVaihtoehto,H as __namedExportsOrder,q as default};
