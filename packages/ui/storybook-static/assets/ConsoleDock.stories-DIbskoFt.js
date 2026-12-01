import{j as e}from"./jsx-runtime-u17CrQMm.js";import{R as i}from"./iframe-BIqWFfWk.js";import{C as s,a as c}from"./ConsoleDock-CsLXt9o9.js";import{C as r}from"./ConsolePill-Bp-ARmSj.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";const v={title:"Suunnittelujarjestelma/Konsoli/ConsoleDock",component:s,tags:["autodocs"]},n={render:()=>{const[t,o]=i.useState("map"),[l,m]=i.useState("all");return e.jsx("div",{className:"max-w-xl p-4",children:e.jsxs(s,{utilityBar:e.jsx("div",{className:"flex items-center gap-1.5",children:["all","K01","K02","K03","K04","K05","K06"].map(a=>e.jsx(r,{active:l===a,tone:l===a?"secondary":"neutral",onClick:()=>m(a),children:a==="all"?"KAIKKI":a},a))}),children:[e.jsx(c,{icon:"compass",label:"Alus",active:t==="map",onClick:()=>o("map")}),e.jsx(c,{icon:"home",label:"Hytti",active:t==="cabin",onClick:()=>o("cabin")}),e.jsx(c,{icon:"dice5",label:"Väliaika",badge:"5",active:t==="downtime",onClick:()=>o("downtime")}),e.jsx(c,{icon:"gear",label:"Komento",active:t==="gm",onClick:()=>o("gm")})]})})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{code:`const Telakka = () => {
  const [tab, setTab] = React.useState<"map" | "cabin" | "downtime" | "gm">(
    "map",
  );
  const [deck, setDeck] = React.useState<string>("all");
  return (
    <div className="max-w-xl p-4">
      <ConsoleDock
        utilityBar={
          <div className="flex items-center gap-1.5">
            {["all", "K01", "K02", "K03", "K04", "K05", "K06"].map((item) => (
              <ConsolePill
                key={item}
                active={deck === item}
                tone={deck === item ? "secondary" : "neutral"}
                onClick={() => setDeck(item)}
              >
                {item === "all" ? "KAIKKI" : item}
              </ConsolePill>
            ))}
          </div>
        }
      >
        <ConsoleDockItem
          icon="compass"
          label="Alus"
          active={tab === "map"}
          onClick={() => setTab("map")}
        />
        <ConsoleDockItem
          icon="home"
          label="Hytti"
          active={tab === "cabin"}
          onClick={() => setTab("cabin")}
        />
        <ConsoleDockItem
          icon="dice5"
          label="Väliaika"
          badge="5"
          active={tab === "downtime"}
          onClick={() => setTab("downtime")}
        />
        <ConsoleDockItem
          icon="gear"
          label="Komento"
          active={tab === "gm"}
          onClick={() => setTab("gm")}
        />
      </ConsoleDock>
    </div>
  );
};
`,...n.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [tab, setTab] = React.useState<"map" | "cabin" | "downtime" | "gm">("map");
    const [deck, setDeck] = React.useState<string>("all");
    return <div className="max-w-xl p-4">\r
        <ConsoleDock utilityBar={<div className="flex items-center gap-1.5">\r
              {["all", "K01", "K02", "K03", "K04", "K05", "K06"].map(item => <ConsolePill key={item} active={deck === item} tone={deck === item ? "secondary" : "neutral"} onClick={() => setDeck(item)}>\r
                  {item === "all" ? "KAIKKI" : item}\r
                </ConsolePill>)}\r
            </div>}>\r
          <ConsoleDockItem icon="compass" label="Alus" active={tab === "map"} onClick={() => setTab("map")} />\r
          <ConsoleDockItem icon="home" label="Hytti" active={tab === "cabin"} onClick={() => setTab("cabin")} />\r
          <ConsoleDockItem icon="dice5" label="Väliaika" badge="5" active={tab === "downtime"} onClick={() => setTab("downtime")} />\r
          <ConsoleDockItem icon="gear" label="Komento" active={tab === "gm"} onClick={() => setTab("gm")} />\r
        </ConsoleDock>\r
      </div>;
  }
}`,...n.parameters?.docs?.source}}};const g=["Telakka"];export{n as Telakka,g as __namedExportsOrder,v as default};
