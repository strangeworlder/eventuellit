import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as f,r as v}from"./iframe-BIqWFfWk.js";import{B as r}from"./Button-BtuI7zOG.js";import{D as g}from"./Dialog-DmQLof4h.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";import"./Heading-Blr4uC14.js";import"./useFocusTrap-CYGBNdQ2.js";function o({open:t,onOpenChange:n,title:s,description:l,confirmLabel:u="Vahvista",cancelLabel:c="Peruuta",variant:d="default",onConfirm:i,theme:m}){const p=f.useCallback(()=>{i(),n(!1)},[i,n]);return e.jsx(g,{open:t,onClose:()=>n(!1),title:s,description:l,theme:m,footer:e.jsxs(e.Fragment,{children:[e.jsx(r,{type:"button",variant:"ghost-subtle",onClick:()=>n(!1),children:c}),e.jsx(r,{type:"button",variant:d==="danger"?"danger":"solid",onClick:p,children:u})]})})}o.__docgenInfo={description:"Opinionated confirmation modal built on {@link Dialog}.\nUse instead of `window.confirm` for accessible, themed destructive flows.",methods:[],displayName:"ConfirmDialog",props:{open:{required:!0,tsType:{name:"boolean"},description:"Controls visibility"},onOpenChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:"Called when dialog should close (cancel, backdrop, escape)"},title:{required:!0,tsType:{name:"string"},description:"Dialog title"},description:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Body copy below the title"},confirmLabel:{required:!1,tsType:{name:"string"},description:"Primary (confirm) button label",defaultValue:{value:'"Vahvista"',computed:!1}},cancelLabel:{required:!1,tsType:{name:"string"},description:"Secondary (cancel) button label",defaultValue:{value:'"Peruuta"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"default" | "danger"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"danger"'}]},description:"When `danger`, confirm uses destructive styling",defaultValue:{value:'"default"',computed:!1}},onConfirm:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when user confirms"},theme:{required:!1,tsType:{name:"union",raw:`| "base"
| "inverted"
| "primary-light"
| "primary-dark"
| "secondary-light"
| "secondary-dark"
| "accent-light"
| "accent-dark"
| "royal"
| "royal-dark"`,elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"inverted"'},{name:"literal",value:'"primary-light"'},{name:"literal",value:'"primary-dark"'},{name:"literal",value:'"secondary-light"'},{name:"literal",value:'"secondary-dark"'},{name:"literal",value:'"accent-light"'},{name:"literal",value:'"accent-dark"'},{name:"literal",value:'"royal"'},{name:"literal",value:'"royal-dark"'}]},description:"Theme for the dialog panel"}}};const L={title:"Suunnittelujarjestelma/Molekyylit/ConfirmDialog",component:o,parameters:{layout:"centered"},tags:["autodocs"]},a={args:{open:!1,onOpenChange:()=>{},title:"Vahvista",onConfirm:()=>{}},render:()=>{const[t,n]=v.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>n(!0),children:"Avaa vahvistus"}),e.jsx(o,{open:t,onOpenChange:n,title:"Poista kohde?",description:"Tätä toimintoa ei voi peruuttaa.",confirmLabel:"Poista",cancelLabel:"Peruuta",variant:"danger",onConfirm:()=>{}})]})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Oletus = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Avaa vahvistus</Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Poista kohde?"
        description="Tätä toimintoa ei voi peruuttaa."
        confirmLabel="Poista"
        cancelLabel="Peruuta"
        variant="danger"
        onConfirm={() => {}}
      />
    </>
  );
};
`,...a.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onOpenChange: () => {},
    title: "Vahvista",
    onConfirm: () => {}
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button onClick={() => setOpen(true)}>Avaa vahvistus</Button>\r
        <ConfirmDialog open={open} onOpenChange={setOpen} title="Poista kohde?" description="Tätä toimintoa ei voi peruuttaa." confirmLabel="Poista" cancelLabel="Peruuta" variant="danger" onConfirm={() => {}} />\r
      </>;
  }
}`,...a.parameters?.docs?.source}}};const B=["Oletus"];export{a as Oletus,B as __namedExportsOrder,L as default};
