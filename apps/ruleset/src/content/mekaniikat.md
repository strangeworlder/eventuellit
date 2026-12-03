---
title: Mekaaninen sääntökirja
order: 4
images:
  - https://pub-af583d95f0c543179e569e08a407bc5e.r2.dev/images/pelip-yt-ily-2816.jpg
  - https://pub-af583d95f0c543179e569e08a407bc5e.r2.dev/images/pelip-yt-ily-2816.jpg
  - https://pub-af583d95f0c543179e569e08a407bc5e.r2.dev/images/hahmonluonti-2752.jpg
  - https://pub-af583d95f0c543179e569e08a407bc5e.r2.dev/images/s--nt-teksti-2816.jpg
  - https://pub-af583d95f0c543179e569e08a407bc5e.r2.dev/images/vaurioituminen-2752.jpg
  - https://pub-af583d95f0c543179e569e08a407bc5e.r2.dev/images/kehitys-3168.jpg
---

Olet kapinallinen aurinkokuntaa hallitsevaa tyrannia vastaan. Peli jakautuu kahden tai kolmen pelikerran mittaisiin **jaksoihin**. Tässä keskeiset mekaniikat.

### 1\. Pelimekaniikka: noppakoura ja akselit

Pelimekaniikan keskiönä toimii `5n20-noppakoura`. Se edustaa hahmosi rajallista keskittymiskykyä ja toimintamahdollisuuksia yhden tilanteen tai taistelukierroksen aikana.

#### Noppakoura (5n20)

Käytössäsi on oletusarvoisesti **5n20** (viisi 20-sivuista noppaa). Nämä ovat toimintoyksikköjäsi. Jaa nopat eri tekoihin tai panosta ne yhteen suoritukseen varmistaaksesi onnistumisen.

#### Akselit

Toiminta ratkeaa **akseleilla**, jotka kuvaavat tehtävän eri ulottuvuuksia. Pelinjohtaja määrittää toiminnalle yhden tai useamman akselin, jotka ratkaistaan samanaikaisesti.

*Esimerkki: Hiippailu sulkeutuvasta ovesta vartijan ohi vaatii onnistumista sekä Nopeus-akselilla että Hiljaisuus-akselilla.*

1. `NOPPIEN JAKO`: Päätä, miten priorisoit toimintasi. Voit asettaa useita noppia yhdelle akselille tai jättää akselin ilman noppia.
2. `TYHJÄT AKSELIT`: Jos jätät akselin ilman noppia, hahmosi epäonnistuu kyseisellä osa-alueella automaattisesti.
3. `LUE TULOS`: Heitä nopat. Akselin tulos on sille asetettujen noppien suurin yksittäinen silmäluku.
4. `ONNISTUMISKYNNYS (OK)`: Akseli onnistuu, jos tulos on yhtä suuri tai korkeampi kuin **onnistumiskynnys**. Oletusarvo on **13**. Pelinjohtaja voi pyytää heittoa korkeammalla tai matalammalla onnistumiskynnyksellä.

##### Osumat 
Jos säännöt vaativat tai pelinjohtaja pyytää sinua laskemaan **osumia** onnistumisen sijaan, tulos on kuinka moni akselille asetetuista nopista saavuttaa tai ylittää onnistumiskynnyksen.

##### Tuplat (Kriittinen onnistuminen)

Jos onnistut akselilla ja vähintään kaksi sille heitettyä noppaa näyttää samaa silmälukua, saavutat **kriittisen onnistumisen**. Saat lisätietoa, teet enemmän vauriota tai luot merkittävän edun. Pelinjohtaja voi päättää, että kriittinen onnistuminen kompensoi epäonnistumista heiton toisella akselilla. Samaa silmälukua näyttävien noppien ei tarvitse ylittää onnistumiskynnystä, mutta heiton itsessään on onnistuttava.

##### Moninkertaiset onnistumiset

Jos nopan tulos saavuttaa onnistumiskynnyksen kaksinkertaisesti tai suuremmin, heitto lasketaan kahdeksi onnistumiseksi. Jos tulos on kolminkertainen onnistumiskynnykseen nähden, lasketaan kolme onnistumista ja niin edespäin.

#### Useamman onnistumisen vaatiminen akselilla

Akseli saattaa olla vaativa ja vaatii tällöin useamman kuin yhden onnistumisen sillä, jotta akseli on onnistunut.

#### Avustaminen

Yksi hahmo voi auttaa toista suorituksessa pelinjohtajan suostumuksella. Avustaja tekee heiton sopivalla akselilla. Onnistunut heitto antaa pääsuorittajan noppakouraan yhden nopan (`+1n20`) tämän seuraavaan heittoon. Maksimissaan yksi noppa lisää per heitto.

#### Ryhmätoiminta

Kun koko ryhmä toimii yhdessä (esim. pako tai joukkohiippailu), kaikki osallistujat jakavat noppansa yhteisille akseleille. Akselit tällöin joko vaativat tietyn määrän onnistumisia ryhmältä (yleensä jotain yhden ja yrittävien hahmojen määrän välillä), että koko akseli on onnistuminen tai yhden tai useamman onnistumisen per hahmo, jotta hahmo välttyy kyseisen akselin esittämiltä riskeiltä.

### 2\. Hahmo ja ominaisuudet

Luo hahmosi ensimmäisen jakson alussa.

#### Hahmon tyyppi

Valitse tyyppi:

* `SOTILAS`: Aloitussisu on 3n8. Saat 2 taitoa.
* `EKSPERTTI`: Aloitussisu on 3n6. Saat 3 taitoa.

#### Taidot

Taidot, joita voit valita määrittyvät jakson mukaan. Voit ehdottaa myös muita taitoja, mutta ne vaativat pelinjohtajan hyväksynnän.

#### Ominaisuudet ja Ominaisuusnopat

Hahmolla on kuusi Ominaisuutta, jotka on jaettu kolmen Keston alle:

* `KEHO`: **Fysiikka** ja **Nopeus**.
* `MIELI`: **Ymmärrys** ja **Persoona**.
* `TERÄ`: **Näkemys** ja **Näppäryys**.

Valitse hahmonluonnissa kaksi **ominaisuutta**. Saat valintoihisi `+n4-bonusnopan`. Voit valita saman ominaisuuden kahdesti (saat tällöin kyseiseen ominaisuuteen kaksi +n4-bonusnoppaa). Kun ominaisuus soveltuu heiton akseliin, heitä yksi sen bonusnopista ja lisää sen tulos kyseisen akselin yhden n20-tuloksen päälle. Voit käyttää yhdellä akselilla korkeintaan yhtä bonusnoppaa. Jos heitossa on useita akseleita ja bonusnoppia on käytettävissä useita, voit jakaa bonusnopat eri akseleille niiden soveltuvuuden mukaan.

#### Kesto

**Kesto** on kykysi sietää rasitusta. Jokainen keston kategoria (Keho, Mieli, Terä) alkaa arvosta 8. Lisää arvoon puolet vastaavien ominaisuusnoppien maksimiarvosta. Esimerkiksi fysiikkaan lisätty +n4 nostaa keho-kestoa 2 pisteellä.

`RASITUKSEN SIIRTO`: Voit korvata yhden pisteen menetystä tietystä kestosta käyttämällä 2 pistettä toista kestoa.

#### Taidot ja varusteet

* `TAIDOT`: Toimivat pääsykortteina. Taito mahdollistaa siihen liittyvän heiton tekemisen ilman kestohintaa. Ne voivat myös avata uusia akseleita heittoihin.
* `VARUSTEET`: Toimivat taitojen lailla tarinallisina mahdollistajina. Varusteen käyttöönotto sitoo 1–5 pistettä sopivaa kestoa. Pisteet vapautuvat, kun luovut varusteesta.
  * **ASEET**: Määrittävät vahinkonopan (esim. **1n6**) ja rajoittavat sitä kuinka monta noppaa voit sitoa hyökkäysakseliin, ja kuinka monta hyökkäysakselia sinulla voi olla vuorossa.
* `KESTOLLA MAKSAMINEN`: Jos taito tai varuste puuttuu, voit silti yrittää toimintoa maksamalla 1–3 pistettä pelinjohtajan määrittämää kestoa.
* `YMPÄRISTÖ JA TILANNE`: Ympäristö tai tilanne voi muokata haasteen rakennetta:
  * Lisätä akseleita heittoon (positiivisia tai negatiivisia)
  * Poistaa akseleita heitosta (positiivisia tai negatiivisia)
  * Vaikuttaa kesto-pistekustannukseen.
  * Muokata olemassa olevien akselien onnistumiskynnystä.

### 3\. Konfliktit ja taistelu

Konfliktit etenevät ajastimella, joka laskee korkeimmasta aloitearvosta alaspäin.

#### Kierroksen kulku

* `JULISTUSVAIHE`: Pelinjohtaja kertoo tavallisten vastustajien aikeet ja ajastimen kohdat. Pelaajat ilmoittavat aikeensa ja jakavat nopat. Lopuksi pelinjohtaja kertoo erikoisvastustajien aikeet.
* `RATKAISU`: Toiminnot tapahtuvat ajastimen järjestyksessä. Tasatilanteessa pelaajat päättävät järjestyksen.

##### Taistelukierroksen akselit
* `ALOITE`: Paikkasi ajastimella on joko `5 x aloite-akselin noppien määrä` tai `heitettyjen noppien suurin silmäluku`. Valitse suurempi arvo.
* `LIIKE`: Yksi noppa antaa liikkua maksimissaan 6 m. Jos liikkeelle ei ole estoa, se ei vaadi heittoa.
* `PUOLUSTUS`: Jokainen osuma puolustusakselilla poistaa valitsemasi yhden hyökkääjän osuman.
* `HYÖKKÄYS`: Onnistunut hyökkäys aiheuttaa vauriota. Jos hyökkäysakseliin on sijoitettu noppia, mutta heitto epäonnistuu, tee silti vaurioheitto käyttäen vain kohteen uhkanoppia.
* `MUUT TOIMINNOT`: Tilannekohtaiset teot vaativat omat noppansa.

### 4\. Vaurio ja selviytyminen

Vaurion käsittely tapahtuu seuraavasti:

1. `VAURIO`: Muodosta hyökkäyksen **vaurionopat** yhdistämällä hyökkääjän **vahinkonopat** ja kohteen **uhkanoppapino**.
2. `SISU`: Puolustaja heittää **sisunopat**. Vertaa jokaista vaurionoppaa jokaiseen sisunoppaan. Jos vaurionoppa on suurempi kuin sisunoppa, poista kyseinen pari (1:1). Jatka, kunnes sisunopat loppuvat tai ne ovat kaikki vaurionoppia suurempia.
3. `UHKA`: Jos hyökkäys ei aiheuta menetystä **sisuun**, **kestoon** tai tuota **harmia**, lisää hyökkäyksen **vahinkonoppa** kohteen **uhkanoppapinoon**. Muussa tapauksessa tyhjennä uhkanoppapino.
4. `KESTO JA HARMI`: Kun sisu loppuu, menetä kestoa tai ota yksi harmi.
  * Menetä suurimman jäljellä olevan vaurionopan silmäluvun verran sopivaa **kestoa**.
  * Jokainen aktiivinen **harmi** poistaa yhden nopan noppakourastasi (-1n20). Harmin voi parantaa jaksojen välissä väliaikatoiminnolla, jolloin nopparangaistus poistuu, mutta merkintä jää hahmolomakkeelle. Viides harmi (aktiiviset ja parannetut yhteensä) poistaa hahmon kampanjasta.

### 5\. Kehitys ja toipuminen

#### Toipuminen

* Taistelun aluksi palautuu yksi menetetty sisunoppa.
* Sisu ja kesto palautuvat täysin **jaksojen välissä**. Uhkanoppapino tyhjenee.
* **Jakson aikana lepo** palauttaa sisun täysin ja jokaista kestoa 1 pisteen. Uhkanoppapino tyhjenee.
* Aktiiviset **harmit** parannetaan jaksojen välissä väliaikatoiminnolla, ja toipuminen selitetään tarinallisesti.

#### Kehitys

Tee kehitys uuden jakson alussa:

* `OMINAISUUKSIEN KASVU`: Lisää yksi n4 valitsemaasi ominaisuuteen. Kolme samanarvoista noppaa (esim. 3n4) korvautuu yhdellä askeleen suuremmalla nopalla (n6 -> n8 -> n10 -> n12).
* `KESTON PÄIVITYS`: Laske uudet kestot (8 + keston ominaisuusnoppien maksimien summa / 2).
* `UUDET TAIDOT`: Valitse joko (kaksi uutta taitoa ja +1n6 sisu) tai (yksi uusi taito ja +1n8 sisu).

### 6\. Väliaikatoiminnot

Jaksojen välissä hahmo toimii tukikohdassa aluksella **Aamunkoi**. Käytössä on vapaa noppakoura (`5n20` miinus aktiiviset harmit, ilman ominaisuusnoppia), joka jaetaan seuraaviin kohteisiin:

* `HARMIEN PARANTAMINEN`: Yksi väliaikanoppa parantaa yhden aktiivisen harmin. Parannettu harmi ei enää pienennä noppakouraa, mutta jää pysyväksi merkinnäksi hahmolle ja lasketaan viiden harmin rajaan.
* `KELLOT`: Tutkimus- ja projektikellot mittaavat pitkäjänteisiä hankkeita (4-12 osiota). Jokainen onnistunut noppa (`OK 13`) täyttää yhden osion, ja kriittiset tuplat (onnistuminen ja vähintään kaksi samaa silmälukua) täyttävät yhden ylimääräisen osion.
* `KEIKKAVALMISTAUTUMINEN`: Sijoita noppia seuraavan jakson valmisteluun ja kuvaa, mitä hahmo hankkii, tarkistaa tai rakentaa. Heiton tulokset tuovat edun tulevaan jaksoon.