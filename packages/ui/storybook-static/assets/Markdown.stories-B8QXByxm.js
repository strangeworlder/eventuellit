import{M as t}from"./Markdown-tM2t2qsv.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-BIqWFfWk.js";import"./preload-helper-PPVm8Dsz.js";import"./GameTerm-C7n_ktjc.js";import"./utils-Cybe0lA3.js";import"./Heading-Blr4uC14.js";import"./Link-Dk2CcKZG.js";import"./chunk-LFPYN7LY-Dj2cEN85.js";import"./List-C659Fe9q.js";import"./Separator-Dmk9VcDI.js";import"./Table-tLF-5VFy.js";import"./Text-DrkO5D3k.js";const y={title:"Suunnittelujarjestelma/Molekyylit/MarkdownRenderer",component:t,parameters:{layout:"padded"},tags:["autodocs"]},e=`
# Markdown-renderöijän testi

Tämä kappale näyttää, miten \`MarkdownRenderer\` muuntaa tavallisen markdownin **suunnittelujärjestelmän** komponenteiksi. Huomaa, että lihavoitu teksti käyttää oikeaa typografiapainoa ja *kursivoitu* teksti tyylittyy oikein.

## Otsikot ja osiot

Tässä on \`inline_code_snippet\`, joka mapataan GameTerm-komponentiksi. Oletuksena käytetään korostusvarianttia.

### Listat ja linkit

Katsotaan ensin järjestämätöntä listaa:
- Ensimmäinen kohta
- Toinen kohta
  - Sisäkkäiset kohdat toimivat myös, jos listakomponentin rakenne tukee niitä.
- Kolmas kohta, jossa on [linkki example.com-sivulle](https://example.com)

Ja järjestetty lista:
1. Ensimmäinen vaihe
2. Toinen vaihe
3. Kolmas vaihe

> Myös lainauslohkot ovat tuettuja, ja ne saavat tyylitellyn vasemman reunuksen.

---

| Järjestelmä | Tila | Huomautus |
|---|---|---|
| Telakka 4 | \`Vakaa\` | Lähtöluvat kunnossa |
| Reaktorikehä | \`Epävakaa\` | Vaatii tarkastuksen |
`,a={args:{children:e}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{code:`const Default = () => <MarkdownRenderer>{sampleMarkdown}</MarkdownRenderer>;
`,...a.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    children: sampleMarkdown
  }
}`,...a.parameters?.docs?.source}}};const h=["Default"];export{a as Default,h as __namedExportsOrder,y as default};
