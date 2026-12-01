import{j as n}from"./jsx-runtime-u17CrQMm.js";import{r as c}from"./iframe-BIqWFfWk.js";import{B as a}from"./Button-BtuI7zOG.js";import{D as p}from"./Dialog-DmQLof4h.js";import{T as m}from"./Text-DrkO5D3k.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";import"./Heading-Blr4uC14.js";import"./useFocusTrap-CYGBNdQ2.js";const z={title:"Suunnittelujarjestelma/Molekyylit/Dialog",component:p,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg","xl"]},theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},o={args:{open:!1,onClose:()=>{},title:"Vahvista toiminto"},render:()=>{const[t,e]=c.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(a,{onClick:()=>e(!0),children:"Avaa dialogi"}),n.jsx(p,{open:t,onClose:()=>e(!1),title:"Vahvista toiminto",children:n.jsx(m,{children:"Oletko varma, että haluat jatkaa? Tätä toimintoa ei voi peruuttaa."})})]})}},s={args:{open:!1,onClose:()=>{},title:"Hahmon poistaminen"},render:()=>{const[t,e]=c.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(a,{onClick:()=>e(!0),children:"Avaa dialogi kuvauksen kanssa"}),n.jsx(p,{open:t,onClose:()=>e(!1),title:"Hahmon poistaminen",description:"Tämä poistaa hahmon pysyvästi kaikista kampanjoista.",children:n.jsxs(m,{children:["Hahmon ",n.jsx("strong",{children:"Veera Mäkinen"})," kaikki tiedot, taidot ja historia poistetaan. Tietoja ei voida palauttaa poistamisen jälkeen."]})})]})}},i={args:{open:!1,onClose:()=>{},title:"Tallenna muutokset"},render:()=>{const[t,e]=c.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(a,{onClick:()=>e(!0),children:"Avaa dialogi alatunnisteella"}),n.jsx(p,{open:t,onClose:()=>e(!1),title:"Tallenna muutokset",description:"Tarkista muutokset ennen tallentamista.",footer:n.jsxs(n.Fragment,{children:[n.jsx(a,{variant:"ghost",onClick:()=>e(!1),children:"Peruuta"}),n.jsx(a,{variant:"solid",onClick:()=>e(!1),children:"Tallenna"})]}),children:n.jsx(m,{children:"Olet muuttanut hahmon taitoja. Muutokset astuvat voimaan tallentamisen jälkeen."})})]})}},r={args:{open:!1,onClose:()=>{},title:"Poista kampanja"},render:()=>{const[t,e]=c.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(a,{variant:"danger",onClick:()=>e(!0),children:"Poista kampanja"}),n.jsx(p,{open:t,onClose:()=>e(!1),title:"Poista kampanja",description:"Tätä toimintoa ei voi peruuttaa.",footer:n.jsxs(n.Fragment,{children:[n.jsx(a,{variant:"ghost",onClick:()=>e(!1),children:"Peruuta"}),n.jsx(a,{variant:"danger",onClick:()=>e(!1),children:"Poista pysyvästi"})]}),children:n.jsxs(m,{children:["Kampanja ",n.jsx("strong",{children:"Kynnys – Kausi 1"})," ja kaikki siihen liittyvät hahmot, episodit ja tapahtumat poistetaan pysyvästi."]})})]})}},l={args:{open:!1,onClose:()=>{},title:"Dialogi"},render:()=>{const[t,e]=c.useState(null);return n.jsxs("div",{className:"flex flex-wrap gap-3",children:[["sm","md","lg","xl"].map(d=>n.jsxs(a,{variant:"outline",onClick:()=>e(d),children:["Koko ",d.toUpperCase()]},d)),n.jsx(p,{open:t!==null,onClose:()=>e(null),size:t??"md",title:`Dialogi — koko ${(t??"md").toUpperCase()}`,description:"Tämä esittää dialogin leveyden valitulla koolla.",footer:n.jsx(a,{variant:"solid",onClick:()=>e(null),children:"Sulje"}),children:n.jsxs(m,{children:["Tämä dialogi käyttää kokoa ",n.jsx("strong",{children:t??"md"}),". Käytä suurempia kokoja runsaalle sisällölle, pieniä lyhyille vahvistusikkunoille."]})})]})}},u={args:{open:!1,onClose:()=>{},title:"Pakollinen valinta"},render:()=>{const[t,e]=c.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(a,{onClick:()=>e(!0),children:"Avaa ilman sulkupainiketta"}),n.jsx(p,{open:t,onClose:()=>e(!1),title:"Pakollinen valinta",description:"Sinun täytyy tehdä valinta ennen kuin voit jatkaa.",hideCloseButton:!0,footer:n.jsxs(n.Fragment,{children:[n.jsx(a,{variant:"outline",onClick:()=>e(!1),children:"Peruuta"}),n.jsx(a,{variant:"solid",onClick:()=>e(!1),children:"Vahvista"})]}),children:n.jsx(m,{children:"Taustahistoriasi määrittää aloitusvoimavarasi. Valinta on pysyvä."})})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const Oletus = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Avaa dialogi</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Vahvista toiminto"
      >
        <Text>
          Oletko varma, että haluat jatkaa? Tätä toimintoa ei voi peruuttaa.
        </Text>
      </Dialog>
    </>
  );
};
`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Kuvausella = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Avaa dialogi kuvauksen kanssa
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Hahmon poistaminen"
        description="Tämä poistaa hahmon pysyvästi kaikista kampanjoista."
      >
        <Text>
          Hahmon <strong>Veera Mäkinen</strong> kaikki tiedot, taidot ja
          historia poistetaan. Tietoja ei voida palauttaa poistamisen jälkeen.
        </Text>
      </Dialog>
    </>
  );
};
`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{code:`const Alatunniste = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Avaa dialogi alatunnisteella
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Tallenna muutokset"
        description="Tarkista muutokset ennen tallentamista."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Peruuta
            </Button>
            <Button variant="solid" onClick={() => setOpen(false)}>
              Tallenna
            </Button>
          </>
        }
      >
        <Text>
          Olet muuttanut hahmon taitoja. Muutokset astuvat voimaan tallentamisen
          jälkeen.
        </Text>
      </Dialog>
    </>
  );
};
`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const VaarallinenToiminto = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Poista kampanja
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Poista kampanja"
        description="Tätä toimintoa ei voi peruuttaa."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Peruuta
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Poista pysyvästi
            </Button>
          </>
        }
      >
        <Text>
          Kampanja <strong>Kynnys – Kausi 1</strong> ja kaikki siihen liittyvät
          hahmot, episodit ja tapahtumat poistetaan pysyvästi.
        </Text>
      </Dialog>
    </>
  );
};
`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{code:`const Koot = () => {
  const [activeSize, setActiveSize] = useState<
    "sm" | "md" | "lg" | "xl" | null
  >(null);
  return (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md", "lg", "xl"] as const).map((size) => (
        <Button
          key={size}
          variant="outline"
          onClick={() => setActiveSize(size)}
        >
          Koko {size.toUpperCase()}
        </Button>
      ))}
      <Dialog
        open={activeSize !== null}
        onClose={() => setActiveSize(null)}
        size={activeSize ?? "md"}
        title={\`Dialogi — koko \${(activeSize ?? "md").toUpperCase()}\`}
        description="Tämä esittää dialogin leveyden valitulla koolla."
        footer={
          <Button variant="solid" onClick={() => setActiveSize(null)}>
            Sulje
          </Button>
        }
      >
        <Text>
          Tämä dialogi käyttää kokoa <strong>{activeSize ?? "md"}</strong>.
          Käytä suurempia kokoja runsaalle sisällölle, pieniä lyhyille
          vahvistusikkunoille.
        </Text>
      </Dialog>
    </div>
  );
};
`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{code:`const IlmanSulkupainiketta = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Avaa ilman sulkupainiketta</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Pakollinen valinta"
        description="Sinun täytyy tehdä valinta ennen kuin voit jatkaa."
        hideCloseButton
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Peruuta
            </Button>
            <Button variant="solid" onClick={() => setOpen(false)}>
              Vahvista
            </Button>
          </>
        }
      >
        <Text>
          Taustahistoriasi määrittää aloitusvoimavarasi. Valinta on pysyvä.
        </Text>
      </Dialog>
    </>
  );
};
`,...u.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onClose: () => {},
    title: "Vahvista toiminto"
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button onClick={() => setOpen(true)}>Avaa dialogi</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Vahvista toiminto">\r
          <Text>Oletko varma, että haluat jatkaa? Tätä toimintoa ei voi peruuttaa.</Text>\r
        </Dialog>\r
      </>;
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onClose: () => {},
    title: "Hahmon poistaminen"
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button onClick={() => setOpen(true)}>Avaa dialogi kuvauksen kanssa</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Hahmon poistaminen" description="Tämä poistaa hahmon pysyvästi kaikista kampanjoista.">\r
          <Text>\r
            Hahmon <strong>Veera Mäkinen</strong> kaikki tiedot, taidot ja historia poistetaan.\r
            Tietoja ei voida palauttaa poistamisen jälkeen.\r
          </Text>\r
        </Dialog>\r
      </>;
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onClose: () => {},
    title: "Tallenna muutokset"
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button onClick={() => setOpen(true)}>Avaa dialogi alatunnisteella</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Tallenna muutokset" description="Tarkista muutokset ennen tallentamista." footer={<>\r
              <Button variant="ghost" onClick={() => setOpen(false)}>\r
                Peruuta\r
              </Button>\r
              <Button variant="solid" onClick={() => setOpen(false)}>\r
                Tallenna\r
              </Button>\r
            </>}>\r
          <Text>\r
            Olet muuttanut hahmon taitoja. Muutokset astuvat voimaan tallentamisen jälkeen.\r
          </Text>\r
        </Dialog>\r
      </>;
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onClose: () => {},
    title: "Poista kampanja"
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button variant="danger" onClick={() => setOpen(true)}>\r
          Poista kampanja\r
        </Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Poista kampanja" description="Tätä toimintoa ei voi peruuttaa." footer={<>\r
              <Button variant="ghost" onClick={() => setOpen(false)}>\r
                Peruuta\r
              </Button>\r
              <Button variant="danger" onClick={() => setOpen(false)}>\r
                Poista pysyvästi\r
              </Button>\r
            </>}>\r
          <Text>\r
            Kampanja <strong>Kynnys – Kausi 1</strong> ja kaikki siihen liittyvät hahmot, episodit\r
            ja tapahtumat poistetaan pysyvästi.\r
          </Text>\r
        </Dialog>\r
      </>;
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onClose: () => {},
    title: "Dialogi"
  },
  render: () => {
    const [activeSize, setActiveSize] = useState<"sm" | "md" | "lg" | "xl" | null>(null);
    return <div className="flex flex-wrap gap-3">\r
        {(["sm", "md", "lg", "xl"] as const).map(size => <Button key={size} variant="outline" onClick={() => setActiveSize(size)}>\r
            Koko {size.toUpperCase()}\r
          </Button>)}\r
        <Dialog open={activeSize !== null} onClose={() => setActiveSize(null)} size={activeSize ?? "md"} title={\`Dialogi — koko \${(activeSize ?? "md").toUpperCase()}\`} description="Tämä esittää dialogin leveyden valitulla koolla." footer={<Button variant="solid" onClick={() => setActiveSize(null)}>\r
              Sulje\r
            </Button>}>\r
          <Text>\r
            Tämä dialogi käyttää kokoa <strong>{activeSize ?? "md"}</strong>. Käytä suurempia kokoja\r
            runsaalle sisällölle, pieniä lyhyille vahvistusikkunoille.\r
          </Text>\r
        </Dialog>\r
      </div>;
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onClose: () => {},
    title: "Pakollinen valinta"
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button onClick={() => setOpen(true)}>Avaa ilman sulkupainiketta</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Pakollinen valinta" description="Sinun täytyy tehdä valinta ennen kuin voit jatkaa." hideCloseButton footer={<>\r
              <Button variant="outline" onClick={() => setOpen(false)}>\r
                Peruuta\r
              </Button>\r
              <Button variant="solid" onClick={() => setOpen(false)}>\r
                Vahvista\r
              </Button>\r
            </>}>\r
          <Text>Taustahistoriasi määrittää aloitusvoimavarasi. Valinta on pysyvä.</Text>\r
        </Dialog>\r
      </>;
  }
}`,...u.parameters?.docs?.source}}};const P=["Oletus","Kuvausella","Alatunniste","VaarallinenToiminto","Koot","IlmanSulkupainiketta"];export{i as Alatunniste,u as IlmanSulkupainiketta,l as Koot,s as Kuvausella,o as Oletus,r as VaarallinenToiminto,P as __namedExportsOrder,z as default};
