import{j as n}from"./jsx-runtime-u17CrQMm.js";import{I as l}from"./ImageElement-DcJQzXAi.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BIDpVsgo.js";import"./index-LcHA_A-O.js";import"./Button-BtuI7zOG.js";import"./AnchoredTooltip-DqTzyBfT.js";import"./utils-Cybe0lA3.js";import"./Icon-Cor-yAyC.js";import"./ObscuredWrapper-DA4NzhZJ.js";import"./Theme-dzNtKhPL.js";const c="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAoHBwgHBgoICAkLCgoLDhgQDg0NDh0VFhEYIB8iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQ0NDw0NDisZFRkrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrK//AABEIAH4AfgMBIgACEQEDEQH/xAAXAAADAQAAAAAAAAAAAAAAAAABAgME/8QAHhABAQEAAgIDAQAAAAAAAAAAAQIDABEhMQQSIkH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABcRAQEBAQAAAAAAAAAAAAAAAAEAESH/2gAMAwEAAhEDEQA/ALxJ8fQxqzKxKObK5YjN6Mmy3ee5mVQm0kW1bbkFqQ4fW9qJCVFQ8Dk7WjYx6H4WGNqelV8O8s7kWQ4DscQhHn4Q5f2dU8jGzT5rU1qVhG9r3vE0xqf4rY3J7x4q+R2k0V0H2sWH3QJX1Nw0xR0wqef/2Q==",x={title:"Suunnittelujarjestelma/Atomit/ImageElement",component:l,parameters:{layout:"centered"},tags:["autodocs"]},a={args:{src:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",alt:"Avaruusnäkymä",width:600,height:380,className:"w-80",caption:"Kuvan kuvateksti",placeholderSrc:c,variant:"outline"}},e={args:{src:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",alt:"Pilvipeitteinen horisontti",width:480,height:320,className:"w-72",caption:"Ensisijainen korostus",placeholderSrc:c,variant:"surface"}},t={args:{src:"https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=900&q=80",alt:"Maski varjoissa",width:480,height:480,className:"w-72",caption:"Korostettu elementti",placeholderSrc:c,variant:"highlight"},parameters:{layout:"padded"}},s={args:{src:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80",alt:"Avaruusnakyma pikkukuvana",width:64,height:64,className:"w-14 h-14",placeholderSrc:c,variant:"thumbnail"},parameters:{layout:"centered"}},r={args:{src:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",alt:"Avaruusnäkymä tekstin sisällä",width:900,height:500,className:"w-full max-w-prose",caption:"Sisältökuva — ei avaa modaalia",placeholderSrc:c,variant:"inline"},parameters:{layout:"padded"}},o={args:{src:"https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80",alt:"Modaalikuva"},render:()=>n.jsxs("div",{className:"flex flex-col gap-6 items-center max-w-sm",children:[n.jsxs("div",{className:"space-y-1",children:[n.jsx("p",{className:"text-xs font-black uppercase tracking-widest text-text-subtle",children:"enableModal — oletus (false)"}),n.jsx(l,{src:"https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80",alt:"Modaali pois käytöstä",width:480,height:320,className:"w-64",placeholderSrc:c,variant:"outline",enableModal:!1})]}),n.jsxs("div",{className:"space-y-1",children:[n.jsx("p",{className:"text-xs font-black uppercase tracking-widest text-text-subtle",children:"enableModal — päällä (true)"}),n.jsx(l,{src:"https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80",alt:"Napsauta avataksesi suurennoksen",width:480,height:320,className:"w-64",caption:"Napsauta kuvaa avataksesi suurennoksen",placeholderSrc:c,variant:"outline",enableModal:!0})]})]}),parameters:{layout:"centered"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Oletus = () => (
  <ImageElement
    src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80"
    alt="Avaruusnäkymä"
    width={600}
    height={380}
    className="w-80"
    caption="Kuvan kuvateksti"
    placeholderSrc={placeholder}
    variant="outline"
  />
);
`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{code:`const Primaarinen = () => (
  <ImageElement
    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
    alt="Pilvipeitteinen horisontti"
    width={480}
    height={320}
    className="w-72"
    caption="Ensisijainen korostus"
    placeholderSrc={placeholder}
    variant="surface"
  />
);
`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{code:`const Korostus = () => (
  <ImageElement
    src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=900&q=80"
    alt="Maski varjoissa"
    width={480}
    height={480}
    className="w-72"
    caption="Korostettu elementti"
    placeholderSrc={placeholder}
    variant="highlight"
  />
);
`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{code:`const Pikkukuva = () => (
  <ImageElement
    src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80"
    alt="Avaruusnakyma pikkukuvana"
    width={64}
    height={64}
    className="w-14 h-14"
    placeholderSrc={placeholder}
    variant="thumbnail"
  />
);
`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{code:`const Sisaltokuva = () => (
  <ImageElement
    src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80"
    alt="Avaruusnäkymä tekstin sisällä"
    width={900}
    height={500}
    className="w-full max-w-prose"
    caption="Sisältökuva — ei avaa modaalia"
    placeholderSrc={placeholder}
    variant="inline"
  />
);
`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{code:`const ModaaliKuva = () => (
  <div className="flex flex-col gap-6 items-center max-w-sm">
    <div className="space-y-1">
      <p className="text-xs font-black uppercase tracking-widest text-text-subtle">
        enableModal — oletus (false)
      </p>
      <ImageElement
        src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80"
        alt="Modaali pois käytöstä"
        width={480}
        height={320}
        className="w-64"
        placeholderSrc={placeholder}
        variant="outline"
        enableModal={false}
      />
    </div>
    <div className="space-y-1">
      <p className="text-xs font-black uppercase tracking-widest text-text-subtle">
        enableModal — päällä (true)
      </p>
      <ImageElement
        src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80"
        alt="Napsauta avataksesi suurennoksen"
        width={480}
        height={320}
        className="w-64"
        caption="Napsauta kuvaa avataksesi suurennoksen"
        placeholderSrc={placeholder}
        variant="outline"
        enableModal
      />
    </div>
  </div>
);
`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
    alt: "Avaruusnäkymä",
    width: 600,
    height: 380,
    className: "w-80",
    caption: "Kuvan kuvateksti",
    placeholderSrc: placeholder,
    variant: "outline"
  }
}`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    alt: "Pilvipeitteinen horisontti",
    width: 480,
    height: 320,
    className: "w-72",
    caption: "Ensisijainen korostus",
    placeholderSrc: placeholder,
    variant: "surface"
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=900&q=80",
    alt: "Maski varjoissa",
    width: 480,
    height: 480,
    className: "w-72",
    caption: "Korostettu elementti",
    placeholderSrc: placeholder,
    variant: "highlight"
  },
  parameters: {
    layout: "padded"
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80",
    alt: "Avaruusnakyma pikkukuvana",
    width: 64,
    height: 64,
    className: "w-14 h-14",
    placeholderSrc: placeholder,
    variant: "thumbnail"
  },
  parameters: {
    layout: "centered"
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
    alt: "Avaruusnäkymä tekstin sisällä",
    width: 900,
    height: 500,
    className: "w-full max-w-prose",
    caption: "Sisältökuva — ei avaa modaalia",
    placeholderSrc: placeholder,
    variant: "inline"
  },
  parameters: {
    layout: "padded"
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    src: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80",
    alt: "Modaalikuva"
  },
  render: () => <div className="flex flex-col gap-6 items-center max-w-sm">\r
      <div className="space-y-1">\r
        <p className="text-xs font-black uppercase tracking-widest text-text-subtle">\r
          enableModal — oletus (false)\r
        </p>\r
        <ImageElement src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80" alt="Modaali pois käytöstä" width={480} height={320} className="w-64" placeholderSrc={placeholder} variant="outline" enableModal={false} />\r
      </div>\r
      <div className="space-y-1">\r
        <p className="text-xs font-black uppercase tracking-widest text-text-subtle">\r
          enableModal — päällä (true)\r
        </p>\r
        <ImageElement src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=80" alt="Napsauta avataksesi suurennoksen" width={480} height={320} className="w-64" caption="Napsauta kuvaa avataksesi suurennoksen" placeholderSrc={placeholder} variant="outline" enableModal />\r
      </div>\r
    </div>,
  parameters: {
    layout: "centered"
  }
}`,...o.parameters?.docs?.source}}};const N=["Oletus","Primaarinen","Korostus","Pikkukuva","Sisaltokuva","ModaaliKuva"];export{t as Korostus,o as ModaaliKuva,a as Oletus,s as Pikkukuva,e as Primaarinen,r as Sisaltokuva,N as __namedExportsOrder,x as default};
