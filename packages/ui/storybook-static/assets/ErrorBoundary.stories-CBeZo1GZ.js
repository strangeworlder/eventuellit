import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as i,r as c}from"./iframe-BIqWFfWk.js";import{B as s}from"./Button-BtuI7zOG.js";import{S as u}from"./Layout-C3RpJKq_.js";import{N as d}from"./NoticePanel-pTk_eaTU.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Heading-Blr4uC14.js";class n extends i.Component{constructor(r){super(r),this.state={error:null}}static getDerivedStateFromError(r){return{error:r}}componentDidCatch(r,a){console.error("ErrorBoundary caught an error:",r,a)}reset=()=>{this.setState({error:null})};render(){const{error:r}=this.state;return r?this.props.fallback?this.props.fallback(r,this.reset):e.jsx("div",{className:"p-6 max-w-lg mx-auto font-sans",children:e.jsxs(u,{gap:4,children:[e.jsx(d,{variant:"error",title:"Jotain meni pieleen",children:r.message||"Tapahtui odottamaton virhe."}),e.jsx(s,{type:"button",variant:"outline",onClick:this.reset,children:"Yritä uudelleen"})]})}):this.props.children}}n.__docgenInfo={description:"Catches render errors in the subtree and shows a themed recovery UI.",methods:[{name:"reset",docblock:null,modifiers:[],params:[],returns:{type:{name:"void"}}}],displayName:"ErrorBoundary",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},fallback:{required:!1,tsType:{name:"signature",type:"function",raw:"(error: Error, reset: () => void) => React.ReactNode",signature:{arguments:[{type:{name:"Error"},name:"error"},{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"reset"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:"Optional fallback UI; default uses NoticePanel + retry"}}};function l({shouldThrow:o}){if(o)throw new Error("Esimerkkivirhe Storybookissa");return e.jsx("p",{className:"text-[var(--theme-text)]",children:"Kaikki kunnossa."})}const B={title:"Suunnittelujarjestelma/Organismit/ErrorBoundary",component:n,parameters:{layout:"centered"},tags:["autodocs"]},t={args:{children:null},render:()=>{const[o,r]=c.useState(!1);return e.jsxs("div",{className:"space-y-4 max-w-md",children:[e.jsx(s,{type:"button",onClick:()=>r(a=>!a),children:o?"Palauta tila":"Laukaise virhe"}),e.jsx(n,{children:e.jsx(l,{shouldThrow:o})},String(o))]})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Oletus = () => {
  const [throwError, setThrowError] = useState(false);
  return (
    <div className="space-y-4 max-w-md">
      <Button type="button" onClick={() => setThrowError((v) => !v)}>
        {throwError ? "Palauta tila" : "Laukaise virhe"}
      </Button>
      <ErrorBoundary key={String(throwError)}>
        <Boom shouldThrow={throwError} />
      </ErrorBoundary>
    </div>
  );
};
`,...t.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: null
  },
  render: () => {
    const [throwError, setThrowError] = useState(false);
    return <div className="space-y-4 max-w-md">\r
        <Button type="button" onClick={() => setThrowError(v => !v)}>\r
          {throwError ? "Palauta tila" : "Laukaise virhe"}\r
        </Button>\r
        <ErrorBoundary key={String(throwError)}>\r
          <Boom shouldThrow={throwError} />\r
        </ErrorBoundary>\r
      </div>;
  }
}`,...t.parameters?.docs?.source}}};const N=["Oletus"];export{t as Oletus,N as __namedExportsOrder,B as default};
