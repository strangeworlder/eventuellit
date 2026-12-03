export type GlossaryCategory =
  | "Mekaniikka"
  | "Hahmo"
  | "Taistelu"
  | "Vaurio"
  | "Kehitys ja väliaika"
  | "Maailma";

export interface GlossaryEntry {
  term: string;
  definition: string;
  category: GlossaryCategory;
  /** Page ID in the ruleset (e.g. "mekaniikat", "johdanto") */
  sectionPageId?: string;
  /** H3 anchor ID within that page */
  sectionId?: string;
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "Mekaniikka",
  "Hahmo",
  "Taistelu",
  "Vaurio",
  "Kehitys ja väliaika",
  "Maailma",
];

export function getGlossaryTermId(term: string): string {
  const slug =
    term
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "termi";
  return `sanasto-${slug}`;
}

export const glossary: GlossaryEntry[] = [
  // ── Mekaniikka ──────────────────────────────────────────────────────────────
  {
    term: "Noppakoura",
    definition:
      "Oletusarvoisesti viidestä 20-sivuisesta nopasta (5n20) koostuva toimintopooli. Kuvaa hahmosi rajallista keskittymiskykyä ja toimintamahdollisuuksia yhden tilanteen tai taistelukierroksen aikana. Nopat jaetaan eri akseleille tai panostetaan yhteen suoritukseen.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Akseli",
    definition:
      "Tehtävän yksittäinen ulottuvuus tai haaste, jotka ratkaistaan samanaikaisesti. Akselin tulos on sille asetettujen noppien suurin yksittäinen silmäluku. Ilman noppia jätetty akseli epäonnistuu automaattisesti, ja vaativa akseli voi edellyttää useamman onnistumisen.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Onnistumiskynnys",
    definition:
      "Akselin tulos, joka vaaditaan onnistumiseen (lyhenne OK). Oletusarvo on 13. Pelinjohtaja voi asettaa matalamman kynnyksen (9) poikkeuksellisen suotuisissa olosuhteissa tai korkeamman (17) ääriolosuhteissa.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Osumat",
    definition:
      "Laskutapa, jossa yksittäisen korkeimman tuloksen sijaan lasketaan, kuinka moni akselille asetetuista nopista saavuttaa tai ylittää onnistumiskynnyksen. Käytetään sääntöjen vaatiessa (kuten puolustuksessa ja väliaikakelloissa) tai pelinjohtajan pyynnöstä.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Moninkertaiset onnistumiset",
    definition:
      "Jos yksittäisen nopan tulos (ominaisuusnoppa mukaan lukien) saavuttaa onnistumiskynnyksen kaksinkertaisena tai suurempana, se lasketaan kahdeksi onnistumiseksi. Kolminkertainen tulos lasketaan kolmeksi onnistumiseksi ja niin edelleen.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Tuplat",
    definition:
      "Kriittinen onnistuminen. Kun onnistut akselilla ja vähintään kaksi sille heitettyä noppaa näyttää samaa silmälukua, saat lisätietoa, suuremman vaikutuksen tai merkittävän edun. Samaa silmälukua näyttävien noppien ei tarvitse ylittää kynnystä, kunhan akseli onnistuu, ja pelinjohtaja voi antaa tuplien paikata epäonnistumisen toisella akselilla.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Avustaminen",
    definition:
      "Yksi hahmo voi auttaa toista pelinjohtajan suostumuksella heittämällä sopivalla akselilla. Onnistunut avustus antaa pääsuorittajalle yhden lisänopan (+1n20) seuraavaan heittoon. Yhdessä heitossa voi saada korkeintaan yhden avustusnopan.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Ryhmätoiminta",
    definition:
      "Koko ryhmä jakaa noppansa yhteisille akseleille. Akseli vaatii joko tietyn yhteismäärän onnistumisia ryhmältä (yleensä yhden ja osallistujien määrän väliltä) tai yhden tai useamman onnistumisen per hahmo riskien välttämiseksi.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-1-pelimekaniikka-noppakoura-ja-akselit",
  },
  {
    term: "Ympäristö ja tilanne",
    definition:
      "Olosuhteet muokkaavat haasteen rakennetta suoraan. Ympäristö tai tilanne voi lisätä tai poistaa akseleita (positiivisia tai negatiivisia), muuttaa onnistumiskynnystä tai vaikuttaa toiminnon kestokustannukseen.",
    category: "Mekaniikka",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Jakso",
    definition:
      "Kahden tai kolmen pelikerran mittainen itsenäinen tarinakokonaisuus, johon kiinnitetään oma pelaajaryhmä. Jaksojen välissä universumin aika etenee, hahmot kehittyvät ja tekevät väliaikatoimintoja.",
    category: "Mekaniikka",
    sectionPageId: "johdanto",
    sectionId: "johdanto-pelin-rakenne",
  },

  // ── Hahmo ───────────────────────────────────────────────────────────────────
  {
    term: "Hahmon tyyppi",
    definition:
      "Hahmonluonnissa valittava rooli, joka määrittää aloitussisun ja aloitustaitojen määrän. Sotilas aloittaa 3n8-sisulla ja kahdella taidolla. Ekspertti aloittaa 3n6-sisulla ja kolmella taidolla.",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Keho",
    definition:
      "Fyysisen suorituskyvyn kestokategoria, joka kattaa Fysiikka- ja Nopeus-ominaisuudet. Keho-kesto alkaa arvosta 8 ja kasvaa näiden ominaisuusnoppien maksimiarvojen puolisummalla.",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Mieli",
    definition:
      "Henkisen suorituskyvyn kestokategoria, joka kattaa Ymmärrys- ja Persoona-ominaisuudet. Mieli-kesto alkaa arvosta 8 ja kasvaa näiden ominaisuusnoppien maksimiarvojen puolisummalla.",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Terä",
    definition:
      "Havainnoinnin ja tarkkuuden kestokategoria, joka kattaa Näkemys- ja Näppäryys-ominaisuudet. Terä-kesto alkaa arvosta 8 ja kasvaa näiden ominaisuusnoppien maksimiarvojen puolisummalla.",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Kesto",
    definition:
      "Hahmosi kyky sietää fyysistä, henkistä ja havainnoinnin rasitusta kolmessa kategoriassa (Keho, Mieli, Terä). Kukin kategoria alkaa arvosta 8. Kestoa kuluu vaurion osuessa sisun loputtua, varusteiden käyttöönotossa sekä kokeiltaessa toimintoa ilman vaadittua taitoa tai varustetta (1-3 pistettä).",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Ominaisuusnoppa",
    definition:
      "Bonusnoppa (n4-n12), joka heitetään sopivalla akselilla ja lisätään yhden n20-tuloksen päälle (korkeintaan yksi bonusnoppa per akseli). Hahmonluonnissa valitset kaksi ominaisuutta (tai saman kahdesti) ja saat kumpaankin +n4. Kehityksessä kolme samankokoista noppaa yhdistyy yhdeksi askeleen suuremmaksi (n4 -> n6 -> n8 -> n10 -> n12).",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Taidot",
    definition:
      "Pääsykortteja erikoistoimintoihin, jotka valitaan jakson taitolistalta tai pelinjohtajan hyväksynnällä. Taito mahdollistaa siihen liittyvän heiton ilman kestohintaa ja voi avata uusia akseleita. Ilman taitoa yrittäminen maksaa 1-3 pistettä sopivaa kestoa.",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Varusteet",
    definition:
      "Tarinallisia ja mekaanisia mahdollistajia toiminnoille. Varusteen käyttöönotto sitoo 1-5 pistettä sopivaa kestoa, ja pisteet vapautuvat kun luovut varusteesta. Aseet määrittävät vahinkonopan sekä sen, montako noppaa ja hyökkäysakselia voit käyttää vuorossa.",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },
  {
    term: "Rasituksen siirto",
    definition:
      "Voit korvata yhden pisteen menetyksen tietystä kestokategoriasta maksamalla 2 pistettä toisesta kestosta. Auttaa suojaamaan kriittiseen tilaan päätynyttä kategoriaa.",
    category: "Hahmo",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-2-hahmo-ja-ominaisuudet",
  },

  // ── Taistelu ─────────────────────────────────────────────────────────────────
  {
    term: "Ajastin",
    definition:
      "Taistelukierroksen aikajana, joka laskee korkeimmasta aloitearvosta alaspäin. Toiminnot ratkaistaan ajastimen järjestyksessä. Tasatilanteessa pelaajat päättävät keskinäisen järjestyksen.",
    category: "Taistelu",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-3-konfliktit-ja-taistelu",
  },
  {
    term: "Julistusvaihe",
    definition:
      "Taistelukierroksen ensimmäinen vaihe. Pelinjohtaja kertoo ensin tavallisten vastustajien aikeet ja ajastinkohdat, sitten pelaajat ilmoittavat aikeensa ja jakavat nopat, ja lopuksi pelinjohtaja kertoo erikoisvastustajien aikeet.",
    category: "Taistelu",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-3-konfliktit-ja-taistelu",
  },
  {
    term: "Aloite",
    definition:
      "Taistelukierroksen akseli, joka määrittää paikkasi ajastimella. Tulos on joko (5 × aloiteakselin noppien määrä) tai heitettyjen noppien suurin silmäluku sen mukaan, kumpi arvo on suurempi.",
    category: "Taistelu",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-3-konfliktit-ja-taistelu",
  },
  {
    term: "Liike",
    definition:
      "Taistelukierroksen akseli etäisyyksien hallintaan. Yksi liikeakselille asetettu noppa mahdollistaa liikkumisen enintään 6 metriä. Jos liikkeelle ei ole estettä, se onnistuu ilman heittoa.",
    category: "Taistelu",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-3-konfliktit-ja-taistelu",
  },
  {
    term: "Puolustus",
    definition:
      "Taistelukierroksen akseli tulevien osumien torjumiseen. Jokainen osuma puolustusakselilla poistaa yhden valitsemasi hyökkääjän osuman.",
    category: "Taistelu",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-3-konfliktit-ja-taistelu",
  },
  {
    term: "Hyökkäys",
    definition:
      "Taistelukierroksen akseli vaurion aiheuttamiseen. Onnistunut hyökkäys käynnistää vaurioheiton vahinkonopilla ja kohteen uhkanopilla. Jos hyökkäysakselille sijoitettiin noppia mutta heitto epäonnistuu, vaurioheitto tehdään silti pelkillä kohteen uhkanopilla.",
    category: "Taistelu",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-3-konfliktit-ja-taistelu",
  },

  // ── Vaurio ───────────────────────────────────────────────────────────────────
  {
    term: "Vahinkonoppa",
    definition:
      "Aseen tai hyökkäyksen vauriopotentiaali (esimerkiksi 1n6). Yhdistyy kohteen uhkanoppapinon kanssa vaurionopiksi, ja ase määrittää myös hyökkäysakselin nopparajat.",
    category: "Vaurio",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-4-vaurio-ja-selviytyminen",
  },
  {
    term: "Vaurionopat",
    definition:
      "Hyökkäyksen vahinkonoppien ja kohteen uhkanoppapinon muodostama noppajoukko. Puolustaja vertaa vaurionoppia sisunoppiinsa vaurion käsittelyssä.",
    category: "Vaurio",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-4-vaurio-ja-selviytyminen",
  },
  {
    term: "Sisu",
    definition:
      "Kestävyys- ja onnenopat (n6 tai n8), jotka suodattavat tulevan vaurion. Puolustaja heittää sisunopat ja vertaa niitä vaurionoppiin: jokainen sisunoppaa suurempi vaurionoppa poistaa kyseisen parin (1:1). Taistelun alussa palautuu yksi menetetty sisunoppa, ja lepo palauttaa sisun täyteen.",
    category: "Vaurio",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-4-vaurio-ja-selviytyminen",
  },
  {
    term: "Uhkanopat",
    definition:
      "Kohteelle kertyvä noppapino, joka voimistaa tulevia iskuja. Jos hyökkäys ei aiheuta menetystä sisuun, kestoon tai tuota harmia, hyökkäyksen vahinkonoppa lisätään kohteen uhkanoppapinoon. Pino tyhjenee heti kun kohde ottaa vauriota, tai levon ja jakson päättymisen myötä.",
    category: "Vaurio",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-4-vaurio-ja-selviytyminen",
  },
  {
    term: "Harmi",
    definition:
      "Nimetty vamma, joka otetaan sisun loputtua keston menetyksen vaihtoehtona. Jokainen aktiivinen harmi poistaa yhden nopan noppakourasta (-1n20), myös väliaikatoiminnoissa. Harmin voi parantaa jaksojen välissä yhdellä väliaikanopalla, jolloin nopparangaistus poistuu, mutta merkintä jää hahmolle. Viides harmi (aktiiviset ja parannetut yhteensä) poistaa hahmon kampanjasta.",
    category: "Vaurio",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-4-vaurio-ja-selviytyminen",
  },

  // ── Kehitys ja väliaika ──────────────────────────────────────────────────────
  {
    term: "Kehitys",
    definition:
      "Hahmon kasvu uuden jakson alussa. Lisäät yhden n4-nopan valitsemaasi ominaisuuteen (kolme samanarvoista yhdistyy suuremmaksi), päivität kestot ja valitset joko kaksi uutta taitoa ja +1n6 sisua tai yhden uuden taidon ja +1n8 sisua.",
    category: "Kehitys ja väliaika",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-5-kehitys-ja-toipuminen",
  },
  {
    term: "Toipuminen",
    definition:
      "Taistelun aluksi palautuu yksi menetetty sisunoppa. Lepo jakson aikana palauttaa sisun täysin, yhden pisteen jokaista kestoa ja tyhjentää uhkanoppapinon. Jaksojen välissä sisu ja kesto palautuvat täysin, mutta aktiiviset harmit vaativat väliaikatoiminnon.",
    category: "Kehitys ja väliaika",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-5-kehitys-ja-toipuminen",
  },
  {
    term: "Väliaikatoiminnot",
    definition:
      "Jaksojen välillä tukikohdassa (Aamunkoilla) tehtävät toiminnot. Hahmo jakaa vapaan noppakouransa (5n20 miinus aktiiviset harmit, ilman ominaisuusnoppia) harmien parantamiseen (1 noppa per harmi), tutkimus- ja projektikelloihin sekä keikkavalmistautumiseen.",
    category: "Kehitys ja väliaika",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-6-valiaikatoiminnot",
  },
  {
    term: "Kello",
    definition:
      "Väliajalla edistettävä 4-12 osion mittari pitkäjänteisille tutkimuksille ja projekteille. Jokainen kelloon heitetty noppa, joka saavuttaa onnistumiskynnyksen 13, täyttää yhden osion, ja kriittiset tuplat (onnistuminen ja kaksi samaa silmälukua) täyttävät yhden lisäosion.",
    category: "Kehitys ja väliaika",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-6-valiaikatoiminnot",
  },
  {
    term: "Keikkavalmistautuminen",
    definition:
      "Väliaikatoiminto, jossa hahmo sijoittaa noppia seuraavan jakson valmisteluun ja kuvaa tekemänsä valmistelut. Heiton tulokset siirtyvät etuna tulevaan jaksoon.",
    category: "Kehitys ja väliaika",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-6-valiaikatoiminnot",
  },

  // ── Maailma ──────────────────────────────────────────────────────────────────
  {
    term: "Arkkitehtuuri",
    definition:
      "Tyrannin hallinnon nimi ja aurinkokunnan todellisuuden staattinen tila, jossa liikkeet, roolit ja rajat on laskettu ja lukittu paikoilleen. Ulkorajojen asemilla järjestelmä rapistuu ja rätisee analogisena tekniikkana.",
    category: "Maailma",
    sectionPageId: "johdanto",
    sectionId: "johdanto-maailma-ja-tunnelma",
  },
  {
    term: "Tyranni",
    definition:
      "Aurinkokuntaa hallitseva kaukainen ja läsnäololtaan arvaamaton vallankäyttäjä, jonka nimissä Arkkitehtuuria ylläpidetään. Kynnyksen instituutiot, lait ja spektaakkelit suuntautuvat Tyrannin huomion ja hyväksynnän ympärille.",
    category: "Maailma",
    sectionPageId: "johdanto",
    sectionId: "johdanto-maailma-ja-tunnelma",
  },
  {
    term: "Kynnys",
    definition:
      "Aurinkokunnan ulkorajoilla sijaitseva kahdenkymmenen avaruusaseman verkosto. Asemien valtasuhteita ja arkea hallitsevat keskeiset faktiot Ekklesia, KW-konsortio ja Tuhkan puolue.",
    category: "Maailma",
    sectionPageId: "johdanto",
    sectionId: "johdanto-maailma-ja-tunnelma",
  },
  {
    term: "Nestemäinen avaruus",
    definition:
      "Aurinkokuntaa täyttävä väliaine, jossa liikkumista ohjaavat fyysiset virtaukset, pyörteet ja kitka. Avaruusmatkustaminen on arvaamatonta ja rasittaa alusten runkoja kuin merenkäynti.",
    category: "Maailma",
    sectionPageId: "johdanto",
    sectionId: "johdanto-maailma-ja-tunnelma",
  },
  {
    term: "Valosykli",
    definition:
      "Päivänvalon ja hämärän rytmi, joka jäsentää asemien arkea, työvuoroja ja ajankulua nestemäisessä avaruudessa.",
    category: "Maailma",
  },
  {
    term: "Suuri Sota",
    definition:
      "Kynnyksen historiaa halkova menneisyyden konflikti, johon asemien asukkaat ja instituutiot peilaavat ajanlaskuaan ja selviytymiskulttuuriaan. Sodan arvet ja pelko sen toistumisesta ohjaavat yhä politiikkaa.",
    category: "Maailma",
  },
  {
    term: "Aamunkoi",
    definition:
      "Kapinallisten alus ja yhteinen tukikohta. Aamunkoilla miehistöllä on omat hyttinsä, ja aluksella suoritetaan jaksojen väliset väliaikatoiminnot, tutkimukset ja projektit.",
    category: "Maailma",
    sectionPageId: "mekaniikat",
    sectionId: "mekaniikat-6-valiaikatoiminnot",
  },
];
