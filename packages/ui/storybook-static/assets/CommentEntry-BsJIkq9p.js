import{j as n}from"./jsx-runtime-u17CrQMm.js";import{R as u}from"./iframe-BIqWFfWk.js";import{T as s}from"./Text-DrkO5D3k.js";import{c as m}from"./utils-Cybe0lA3.js";function f(e){const i=typeof e=="string"?new Date(e):e,t=new Date().getTime()-i.getTime(),a=Math.floor(t/6e4),o=Math.floor(t/36e5),r=Math.floor(t/864e5);return a<1?"juuri nyt":a<60?`${a} min sitten`:o<24?`${o} t sitten`:r===1?"eilen":r<7?`${r} pv sitten`:i.toLocaleDateString("fi-FI")}const d=u.forwardRef(({className:e,author:i,anonymous:l=!1,timestamp:t,theme:a,children:o,...r},c)=>n.jsxs("div",{ref:c,"data-theme":a,className:m("font-sans flex flex-col gap-1 py-3 border-b border-[var(--theme-border-soft)] last:border-b-0",e),...r,children:[n.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[n.jsx(s,{variant:"label",className:m(l?"italic text-[var(--theme-text-subtle)]":"text-[var(--theme-text-muted)]"),children:i}),n.jsx(s,{variant:"timestamp",children:f(t)})]}),n.jsx(s,{variant:"small",className:"leading-relaxed",children:o})]}));d.displayName="CommentEntry";d.__docgenInfo={description:`Single comment row with author identity, relative timestamp, and text content.
Supports anonymous identity display. Compose inside \`CommentThread\`.

@summary comment row with author (or "Nimetön"), relative timestamp, and content`,methods:[],displayName:"CommentEntry",props:{author:{required:!0,tsType:{name:"string"},description:'Display name of the commenter, or "Nimetön" if anonymous.'},anonymous:{required:!1,tsType:{name:"boolean"},description:"When true, renders the author in a muted anonymous style.",defaultValue:{value:"false",computed:!1}},timestamp:{required:!0,tsType:{name:"union",raw:"string | Date",elements:[{name:"string"},{name:"Date"}]},description:"ISO timestamp string or Date for when the comment was posted."},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""}}};export{d as C};
