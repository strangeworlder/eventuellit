import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as x}from"./iframe-BIqWFfWk.js";import{A as s,a as n,b as t,c as a}from"./Accordion-CRxsEjah.js";import{T as r}from"./Text-DrkO5D3k.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cor-yAyC.js";import"./utils-Cybe0lA3.js";const N={title:"Suunnittelujarjestelma/Molekyylit/Accordion",parameters:{layout:"padded"},tags:["autodocs"],argTypes:{theme:{control:"select",options:[void 0,"base","inverted","primary-light","primary-dark","secondary-light","secondary-dark","accent-light","accent-dark"]}}},o={render:()=>e.jsx(s,{className:"max-w-md",children:e.jsxs(n,{defaultOpen:!0,children:[e.jsx(t,{children:e.jsx("span",{className:"text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest",children:"Ensimmäinen osio"})}),e.jsx(a,{className:"p-4",children:e.jsx(r,{variant:"muted",children:"Tämä on sisältöä, joka näkyy, kun osio on avattu. Kontrasti noudattaa teeman tekstihierarkiaa."})})]})})},i={render:()=>e.jsxs(s,{className:"max-w-md space-y-3",children:[e.jsxs(n,{defaultOpen:!0,children:[e.jsx(t,{children:e.jsx("span",{className:"text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest",children:"Sessio 01"})}),e.jsx(a,{className:"space-y-2 p-4",children:e.jsx(r,{variant:"muted",children:"Lukemisto ja tehtävät tälle sessiolle."})})]}),e.jsxs(n,{children:[e.jsx(t,{children:e.jsx("span",{className:"text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest",children:"Sessio 02"})}),e.jsx(a,{className:"p-4",children:e.jsx(r,{variant:"muted",children:"Toinen sessio suljettuna oletuksena."})})]})]})},c={render:()=>e.jsx(s,{className:"max-w-md",children:e.jsxs(n,{variant:"ghost",defaultOpen:!0,children:[e.jsx(t,{children:e.jsx(r,{variant:"kicker",className:"border-0 pt-0 pb-0",children:"Jakson yleiset kohteet (3)"})}),e.jsx(a,{className:"space-y-2 pt-2",children:e.jsx(r,{variant:"muted",children:"Hiljainen reunus, ei erillistä kehystä."})})]})})},d={render:function(){const[l,p]=x.useState(!1);return e.jsx("div",{className:"max-w-md space-y-4",children:e.jsx(s,{children:e.jsxs(n,{open:l,onOpenChange:p,children:[e.jsx(t,{children:e.jsxs("span",{className:"text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest",children:["Ulkoinen tila (",l?"avoin":"kiinni",")"]})}),e.jsx(a,{className:"p-4",children:e.jsx(r,{variant:"muted",children:"Tilan hallitsee yläkomponentti."})})]})})})}},m={render:()=>e.jsx(s,{className:"max-w-md",children:e.jsxs(n,{children:[e.jsx(t,{disabled:!0,children:e.jsx("span",{className:"text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest",children:"Ei avattavissa"})}),e.jsx(a,{className:"p-4",children:e.jsx(r,{variant:"muted",children:"Tätä ei pitäisi nähdä."})})]})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion className="max-w-md">\r
      <AccordionItem defaultOpen>\r
        <AccordionTrigger>\r
          <span className="text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest">\r
            Ensimmäinen osio\r
          </span>\r
        </AccordionTrigger>\r
        <AccordionContent className="p-4">\r
          <Text variant="muted">\r
            Tämä on sisältöä, joka näkyy, kun osio on avattu. Kontrasti noudattaa teeman\r
            tekstihierarkiaa.\r
          </Text>\r
        </AccordionContent>\r
      </AccordionItem>\r
    </Accordion>
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion className="max-w-md space-y-3">\r
      <AccordionItem defaultOpen>\r
        <AccordionTrigger>\r
          <span className="text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest">\r
            Sessio 01\r
          </span>\r
        </AccordionTrigger>\r
        <AccordionContent className="space-y-2 p-4">\r
          <Text variant="muted">Lukemisto ja tehtävät tälle sessiolle.</Text>\r
        </AccordionContent>\r
      </AccordionItem>\r
      <AccordionItem>\r
        <AccordionTrigger>\r
          <span className="text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest">\r
            Sessio 02\r
          </span>\r
        </AccordionTrigger>\r
        <AccordionContent className="p-4">\r
          <Text variant="muted">Toinen sessio suljettuna oletuksena.</Text>\r
        </AccordionContent>\r
      </AccordionItem>\r
    </Accordion>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion className="max-w-md">\r
      <AccordionItem variant="ghost" defaultOpen>\r
        <AccordionTrigger>\r
          <Text variant="kicker" className="border-0 pt-0 pb-0">\r
            Jakson yleiset kohteet (3)\r
          </Text>\r
        </AccordionTrigger>\r
        <AccordionContent className="space-y-2 pt-2">\r
          <Text variant="muted">Hiljainen reunus, ei erillistä kehystä.</Text>\r
        </AccordionContent>\r
      </AccordionItem>\r
    </Accordion>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function OhjattuTilaRender() {
    const [open, setOpen] = useState(false);
    return <div className="max-w-md space-y-4">\r
        <Accordion>\r
          <AccordionItem open={open} onOpenChange={setOpen}>\r
            <AccordionTrigger>\r
              <span className="text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest">\r
                Ulkoinen tila ({open ? "avoin" : "kiinni"})\r
              </span>\r
            </AccordionTrigger>\r
            <AccordionContent className="p-4">\r
              <Text variant="muted">Tilan hallitsee yläkomponentti.</Text>\r
            </AccordionContent>\r
          </AccordionItem>\r
        </Accordion>\r
      </div>;
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Accordion className="max-w-md">\r
      <AccordionItem>\r
        <AccordionTrigger disabled>\r
          <span className="text-[var(--theme-text)] font-bold text-sm uppercase tracking-widest">\r
            Ei avattavissa\r
          </span>\r
        </AccordionTrigger>\r
        <AccordionContent className="p-4">\r
          <Text variant="muted">Tätä ei pitäisi nähdä.</Text>\r
        </AccordionContent>\r
      </AccordionItem>\r
    </Accordion>
}`,...m.parameters?.docs?.source}}};const y=["Oletus","UseitaOsioita","HaamuVariantti","OhjattuTila","PoissaKaytosta"];export{c as HaamuVariantti,d as OhjattuTila,o as Oletus,m as PoissaKaytosta,i as UseitaOsioita,y as __namedExportsOrder,N as default};
