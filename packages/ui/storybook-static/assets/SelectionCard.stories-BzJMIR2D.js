import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as g}from"./iframe-BIqWFfWk.js";import{B as R}from"./Badge-Bxem0tgE.js";import{u as L}from"./useSurfaceSpotlight-D8XSmKC-.js";import{c as j}from"./utils-Cybe0lA3.js";import{T as v}from"./Text-DrkO5D3k.js";import{U as T}from"./UrgencyIndicator-D-nBXaSA.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./AnchoredTooltip-DqTzyBfT.js";const q=g.createContext(null);function z(){return g.useContext(q)}function k({value:n,onValueChange:a,disabled:t,className:i,children:r}){const _=g.useMemo(()=>({value:n,onValueChange:a,disabled:t}),[n,a,t]);return e.jsx(q.Provider,{value:_,children:e.jsx("fieldset",{className:j("grid grid-cols-1 tablet:grid-cols-2 gap-3",i),children:r})})}k.displayName="SelectionCardGroup";const C=g.forwardRef(({className:n,cardId:a,selectionState:t,onSelectionChange:i,locked:r=!1,theme:_,children:I,onClick:G,onPointerEnter:E,onPointerMove:V,onPointerLeave:M,...O},B)=>{const o=z(),s=o&&a?o.value.primary===a?"primary":o.value.secondary===a?"secondary":"none":t??"none",c=r||(o?.disabled??!1);function N(h){if(G?.(h),!(h.defaultPrevented||c||!a))if(o){const{primary:S,secondary:b}=o.value;s==="primary"?o.onValueChange({primary:b!==a?b:null,secondary:null}):s==="secondary"?o.onValueChange({primary:S,secondary:null}):S?b?o.onValueChange({primary:S,secondary:a}):o.onValueChange({primary:S,secondary:a}):o.onValueChange({primary:a,secondary:b})}else i?.(s==="none"?"primary":s==="primary"?"secondary":"none")}const{attachRef:U,spotlightProps:D}=L(!c&&s==="none",{onPointerEnter:E,onPointerMove:V,onPointerLeave:M});return e.jsx("div",{ref:U(B),"data-theme":_,"data-selection":s,role:"option","aria-selected":s!=="none","aria-disabled":c,tabIndex:c?-1:0,onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),N(h))},onClick:N,className:j("font-sans relative rounded-md border text-[var(--theme-text)]","transition-all duration-300 ease-in","grid grid-rows-[auto_1fr] [grid-template-areas:'meta'_'body']","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)]",c&&"cursor-default opacity-60 grayscale-[30%]",c&&s==="none"&&"ds-luminous-surface",!c&&"cursor-pointer",s==="none"&&!c&&["ds-interactive-surface shadow-md","hover:shadow-[0_0_14px_color-mix(in_srgb,var(--theme-secondary)_18%,transparent)] hover:-translate-y-0.5 hover:duration-200 hover:ease-out"],s==="primary"&&["border-[var(--theme-primary)] shadow-[0_0_18px_color-mix(in_srgb,var(--theme-primary)_28%,transparent)]","bg-[color-mix(in_srgb,var(--theme-primary)_6%,var(--theme-bg))]"],s==="secondary"&&["border-[var(--theme-accent)] shadow-[0_0_14px_color-mix(in_srgb,var(--theme-accent)_22%,transparent)]","bg-[color-mix(in_srgb,var(--theme-accent)_5%,var(--theme-bg))]"],n),...D,...O,children:I})});C.displayName="SelectionCard";const f=g.forwardRef(({className:n,selectionState:a,children:t,...i},r)=>e.jsxs("div",{ref:r,className:j("[grid-area:meta] grid grid-cols-[1fr_auto] items-center gap-2","px-3 pt-3 pb-2 border-b border-[var(--theme-border-soft)]",n),...i,children:[e.jsx("div",{className:"flex items-center gap-1.5 min-w-0",children:t}),e.jsxs("div",{className:"shrink-0",children:[a==="primary"&&e.jsx(R,{variant:"solid",icon:"alert-triangle",children:"Ensisijainen"}),a==="secondary"&&e.jsx(R,{variant:"highlight",icon:"arrow-right",children:"Toissijainen"}),a==="none"&&e.jsx("span",{className:"inline-block h-[1.5rem] w-0","aria-hidden":!0})]})]}));f.displayName="SelectionCardMeta";const x=g.forwardRef(({className:n,children:a,...t},i)=>e.jsx("div",{ref:i,className:j("[grid-area:body] flex flex-col gap-1.5 px-3 py-2.5",n),...t,children:a}));x.displayName="SelectionCardBody";k.__docgenInfo={description:`Manages "one primary + one secondary" selection across a group of \`SelectionCard\`s.
Tapping an unselected card assigns it as primary if primary is empty, otherwise secondary.
Tapping an already-selected card cycles: primary → secondary → none.

@summary controlled group managing primary+secondary card selection`,methods:[],displayName:"SelectionCardGroup",props:{value:{required:!0,tsType:{name:"signature",type:"object",raw:"{ primary: string | null; secondary: string | null }",signature:{properties:[{key:"primary",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"secondary",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}}]}},description:"Controlled value. `primary` holds the id of the card voted as first choice,\n`secondary` holds the second choice."},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: { primary: string | null; secondary: string | null }) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ primary: string | null; secondary: string | null }",signature:{properties:[{key:"primary",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"secondary",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}}]}},name:"value"}],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"When true, all child cards are non-interactive."},className:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};C.__docgenInfo={description:"A card that can hold a primary, secondary, or no selection state.\nUse standalone with `selectionState` + `onSelect`, or inside `SelectionCardGroup`\nwith a `cardId` for managed multi-selection.\n\n**Operational density variant** — uses `rounded-md` (not `rounded-xl`) and tighter\ninternal spacing to signal this is an action-oriented, dense card rather than an\ninformational surface. The interior is a named CSS grid with two rows:\n- `meta`: urgency chip + selection badge (always aligned via `SelectionCardMeta`)\n- `body`: title and description (via `SelectionCardBody`)\n\n@summary selectable card with primary/secondary/none states and glow feedback",methods:[],displayName:"SelectionCard",props:{cardId:{required:!1,tsType:{name:"string"},description:"Unique identifier for this card within a `SelectionCardGroup`.\nRequired when used inside a group."},selectionState:{required:!1,tsType:{name:"union",raw:'"primary" | "secondary" | "none"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"none"'}]},description:"Explicit selection state — required when used standalone (without a group).\nWhen inside a `SelectionCardGroup`, this is derived automatically."},onSelectionChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(state: SelectionState) => void",signature:{arguments:[{type:{name:"union",raw:'"primary" | "secondary" | "none"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"none"'}]},name:"state"}],return:{name:"void"}}},description:"Called when the user changes selection. Provides the new state."},locked:{required:!1,tsType:{name:"boolean"},description:`When true, no interaction is possible and the card appears faded.
Use for closed voting rounds.`,defaultValue:{value:"false",computed:!1}},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}},composes:["Omit"]};f.__docgenInfo={description:"",methods:[],displayName:"SelectionCardMeta",props:{selectionState:{required:!0,tsType:{name:"union",raw:'"primary" | "secondary" | "none"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"none"'}]},description:"Mirror the parent `SelectionCard`'s derived selectionState to render the badge."}}};x.__docgenInfo={description:"The main content area of a `SelectionCard`.\nOccupies the `body` grid area below `SelectionCardMeta`.\n\n@summary body area: title, description, and other card content",methods:[],displayName:"SelectionCardBody"};const $={title:"Suunnittelujarjestelma/Molekyylit/SelectionCard",component:C,tags:["autodocs"],argTypes:{selectionState:{control:"select",options:["none","primary","secondary"]},locked:{control:"boolean"}},args:{onSelectionChange:()=>{}}};function w({urgency:n="normaali",selectionState:a="none",title:t="Operaatio Havannapalo",description:i="Tunkeutuminen Syntetiikan valvontaasemalle ennen aamunkoittoa."}){return e.jsxs(e.Fragment,{children:[e.jsx(f,{selectionState:a,children:e.jsx(T,{urgency:n,size:"compact"})}),e.jsxs(x,{children:[e.jsx(v,{variant:"label",className:"font-bold",children:t}),e.jsx(v,{variant:"muted",className:"text-sm",children:i})]})]})}const l={name:"Ei valittu",args:{selectionState:"none",cardId:"card-1",children:e.jsx(w,{selectionState:"none"})}},d={args:{selectionState:"primary",cardId:"card-1",children:e.jsx(w,{selectionState:"primary"})}},m={args:{selectionState:"secondary",cardId:"card-1",children:e.jsx(w,{selectionState:"secondary"})}},p={args:{selectionState:"primary",locked:!0,cardId:"card-1",children:e.jsx(w,{selectionState:"primary"})}};function P(){const[n,a]=g.useState({primary:null,secondary:null}),t=[{id:"op-1",title:"Operaatio Havannapalo",urgency:"kriittinen",description:"Tunkeutuminen Syntetiikan valvontaasemalle."},{id:"op-2",title:"Operaatio Harmaasumu",urgency:"normaali",description:"Salainen tapaaminen Kynnys-asemalla."},{id:"op-3",title:"Operaatio Rautaverho",urgency:"joustava",description:"Pitkän aikavälin tiedustelutehtävä."}],i=r=>n.primary===r?"primary":n.secondary===r?"secondary":"none";return e.jsxs("div",{className:"p-4 space-y-4",children:[e.jsxs("p",{className:"text-xs text-[var(--theme-text-subtle)] font-heading uppercase tracking-widest",children:["Ensisijainen: ",n.primary??"—"," · Toissijainen: ",n.secondary??"—"]}),e.jsx(k,{value:n,onValueChange:a,children:t.map(r=>e.jsxs(C,{cardId:r.id,children:[e.jsx(f,{selectionState:i(r.id),children:e.jsx(T,{urgency:r.urgency,size:"compact"})}),e.jsxs(x,{children:[e.jsx(v,{variant:"label",className:"font-bold",children:r.title}),e.jsx(v,{variant:"muted",className:"text-sm",children:r.description})]})]},r.id))})]})}const u={name:"Ryhmässä (SelectionCardGroup)",render:()=>e.jsx(P,{})},y={name:"Ryhmä lukittu",render:()=>e.jsx(k,{value:{primary:"op-1",secondary:"op-2"},onValueChange:()=>{},disabled:!0,children:["op-1","op-2","op-3"].map((n,a)=>e.jsxs(C,{cardId:n,children:[e.jsx(f,{selectionState:a===0?"primary":a===1?"secondary":"none",children:e.jsx(T,{urgency:a===0?"kriittinen":"normaali",size:"compact"})}),e.jsx(x,{children:e.jsxs(v,{variant:"label",className:"font-bold",children:["Operaatio ",a+1]})})]},n))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const EiValittu = () => (
  <SelectionCard
    onSelectionChange={() => {}}
    selectionState="none"
    cardId="card-1"
  >
    <SampleCardContent selectionState="none" />
  </SelectionCard>
);
`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{code:`const Ensisijainen = () => (
  <SelectionCard
    onSelectionChange={() => {}}
    selectionState="primary"
    cardId="card-1"
  >
    <SampleCardContent selectionState="primary" />
  </SelectionCard>
);
`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{code:`const Toissijainen = () => (
  <SelectionCard
    onSelectionChange={() => {}}
    selectionState="secondary"
    cardId="card-1"
  >
    <SampleCardContent selectionState="secondary" />
  </SelectionCard>
);
`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{code:`const Lukittu = () => (
  <SelectionCard
    onSelectionChange={() => {}}
    selectionState="primary"
    locked
    cardId="card-1"
  >
    <SampleCardContent selectionState="primary" />
  </SelectionCard>
);
`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const Ryhmassa = () => <GroupDemo />;
`,...u.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{code:`const RyhmaLukittu = () => (
  <SelectionCardGroup
    value={{ primary: "op-1", secondary: "op-2" }}
    onValueChange={() => {}}
    disabled
  >
    {(["op-1", "op-2", "op-3"] as const).map((id, i) => (
      <SelectionCard key={id} cardId={id}>
        <SelectionCardMeta
          selectionState={i === 0 ? "primary" : i === 1 ? "secondary" : "none"}
        >
          <UrgencyIndicator
            urgency={i === 0 ? "kriittinen" : "normaali"}
            size="compact"
          />
        </SelectionCardMeta>
        <SelectionCardBody>
          <Text variant="label" className="font-bold">
            Operaatio {i + 1}
          </Text>
        </SelectionCardBody>
      </SelectionCard>
    ))}
  </SelectionCardGroup>
);
`,...y.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Ei valittu",
  args: {
    selectionState: "none",
    cardId: "card-1",
    children: <SampleCardContent selectionState="none" />
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selectionState: "primary",
    cardId: "card-1",
    children: <SampleCardContent selectionState="primary" />
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selectionState: "secondary",
    cardId: "card-1",
    children: <SampleCardContent selectionState="secondary" />
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    selectionState: "primary",
    locked: true,
    cardId: "card-1",
    children: <SampleCardContent selectionState="primary" />
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Ryhmässä (SelectionCardGroup)",
  render: () => <GroupDemo />
}`,...u.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Ryhmä lukittu",
  render: () => <SelectionCardGroup value={{
    primary: "op-1",
    secondary: "op-2"
  }} onValueChange={() => {}} disabled>\r
      {(["op-1", "op-2", "op-3"] as const).map((id, i) => <SelectionCard key={id} cardId={id}>\r
          <SelectionCardMeta selectionState={i === 0 ? "primary" : i === 1 ? "secondary" : "none"}>\r
            <UrgencyIndicator urgency={i === 0 ? "kriittinen" : "normaali"} size="compact" />\r
          </SelectionCardMeta>\r
          <SelectionCardBody>\r
            <Text variant="label" className="font-bold">\r
              Operaatio {i + 1}\r
            </Text>\r
          </SelectionCardBody>\r
        </SelectionCard>)}\r
    </SelectionCardGroup>
}`,...y.parameters?.docs?.source}}};const ee=["EiValittu","Ensisijainen","Toissijainen","Lukittu","Ryhmassa","RyhmaLukittu"];export{l as EiValittu,d as Ensisijainen,p as Lukittu,y as RyhmaLukittu,u as Ryhmassa,m as Toissijainen,ee as __namedExportsOrder,$ as default};
