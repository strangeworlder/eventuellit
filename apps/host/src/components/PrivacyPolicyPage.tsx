import { deleteMyAccount, exportMyData } from "@repo/auth/api";
import { useAuth } from "@repo/auth/use-auth";
import { Button } from "@repo/ui/components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/components/Card";
import { Heading, HeadingLevelProvider } from "@repo/ui/components/Heading";
import { Hero } from "@repo/ui/components/Hero";
import { Icon } from "@repo/ui/components/Icon";
import { NoticePanel } from "@repo/ui/components/NoticePanel";
import { Page, PageBody } from "@repo/ui/components/Page";
import { Text } from "@repo/ui/components/Text";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function PrivacyPolicyPage() {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleExportData = async () => {
    setIsExporting(true);
    setError(null);
    try {
      const data = await exportMyData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `eventuellit-tietoni-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setSuccess("Tietosi on ladattu.");
    } catch {
      setError("Tietojen lataus epäonnistui.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    setError(null);
    try {
      await deleteMyAccount();
      logout();
      navigate("/");
    } catch {
      setError("Tilin poisto epäonnistui.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Page>
      <Hero title="Tietosuojaseloste" />
      <HeadingLevelProvider>
        <PageBody className="max-w-3xl">
          <section className="space-y-4">
            <Heading>Rekisterinpitäjä</Heading>
            <Text>
              Eventuellit-roolipelisovelluksen ylläpitäjä. Yhteystiedot:{" "}
              <em>alvancow+eventuellit@gmail.com</em>.
            </Text>
          </section>

          <section className="space-y-4">
            <Heading>Kerättävät tiedot</Heading>
            <Text>Keräämme seuraavia henkilötietoja palvelun toiminnan mahdollistamiseksi:</Text>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Sähköpostiosoite</strong> — käytetään kirjautumiseen magic link
                -menetelmällä
              </li>
              <li>
                <strong>Käyttäjänimi</strong> — näytetään sovelluksessa muille pelaajille
              </li>
              <li>
                <strong>Hahmotiedot</strong> — pelin hahmosi ja niihin liittyvät tiedot
                (ominaisuudet, taidot, varusteet)
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <Heading>Tietojen käyttötarkoitus</Heading>
            <Text>
              Henkilötietoja käytetään ainoastaan palvelun toiminnan mahdollistamiseen:
              kirjautumiseen, hahmojen luontiin ja pelitilanteen ylläpitoon. Emme käytä tietojasi
              markkinointiin, profilointiin tai muuhun tarkoitukseen.
            </Text>
          </section>

          <section className="space-y-4">
            <Heading>Evästeet ja paikallinen tallennus</Heading>
            <Text>
              Sivusto käyttää ainoastaan <strong>välttämättömiä evästeitä</strong> kirjautumisen
              ylläpitoon:
            </Text>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>auth_token</strong> (eväste) — httpOnly-eväste, joka sisältää
                kirjautumistunnisteen. Voimassa 7 päivää. Sisältää vain sisäisen käyttäjätunnisteen
                ja roolin — ei nimeä tai sähköpostiosoitetta.
              </li>
              <li>
                <strong>auth_token</strong> (localStorage) — sama kirjautumistunniste selaimen
                paikallisessa tallennustilassa.
              </li>
              <li>
                <strong>magic_link_rate_limit</strong> (localStorage) — estää kirjautumislinkin
                liian tiheän pyytämisen. Sisältää viimeisimmän pyyntöajan ja pyyntölaskurin. Ei
                sisällä henkilötietoja.
              </li>
            </ul>
            <Text>
              Emme käytä analytiikka-, mainonta- tai seurantaevästeitä. Sivusto ei lataa kolmannen
              osapuolen seurantapalveluita.
            </Text>
          </section>

          <section className="space-y-4">
            <Heading>Oikeutesi</Heading>
            <Text>
              EU:n yleisen tietosuoja-asetuksen (GDPR) nojalla sinulla on seuraavat oikeudet:
            </Text>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Oikeus saada pääsy tietoihisi</strong> — voit ladata kaikki sinusta
                tallennetut tiedot
              </li>
              <li>
                <strong>Oikeus tietojen poistamiseen</strong> — voit pyytää tilisi ja tietojesi
                poistamista
              </li>
              <li>
                <strong>Oikeus tehdä valitus</strong> — voit tehdä valituksen tietosuojavaltuutetun
                toimistoon (tietosuoja.fi)
              </li>
            </ul>
            <Text>
              Tilin poiston yhteydessä hahmosi siirtyvät pelinjohtajan hallintaan osana
              pelimaailmaa. Henkilötietosi (sähköposti, käyttäjänimi) poistetaan pysyvästi.
            </Text>
          </section>

          <section className="space-y-4">
            <Heading>Tietojen säilytys</Heading>
            <Text>
              Tietojasi säilytetään niin kauan kuin tilisi on aktiivinen. Voit poistaa tilisi ja
              siihen liittyvät henkilötiedot milloin tahansa. Kirjautumistunnisteet vanhenevat
              automaattisesti 7 päivän kuluttua.
            </Text>
          </section>

          {isLoggedIn && (
            <section className="space-y-6 pt-4">
              <Heading>Omat tietosi</Heading>

              {error && (
                <NoticePanel variant="error" title="Virhe">
                  {error}
                </NoticePanel>
              )}

              {success && (
                <NoticePanel variant="success" title="Valmis">
                  {success}
                </NoticePanel>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Lataa tietosi</CardTitle>
                </CardHeader>
                <CardContent>
                  <Text className="mb-4">
                    Lataa kaikki sinusta tallennetut tiedot JSON-tiedostona. Tiedosto sisältää
                    käyttäjätietosi ja hahmosi.
                  </Text>
                  <Button onClick={handleExportData} loading={isExporting} variant="outline">
                    <Icon name="download" size={16} className="mr-2" />
                    Lataa tietosi
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Poista tilisi</CardTitle>
                </CardHeader>
                <CardContent>
                  <Text className="mb-4">
                    Tilisi ja henkilötietosi poistetaan pysyvästi. Hahmosi siirtyvät pelinjohtajan
                    hallintaan. Tätä toimintoa ei voi peruuttaa.
                  </Text>
                  {!showDeleteConfirm ? (
                    <Button onClick={() => setShowDeleteConfirm(true)} variant="danger">
                      <Icon name="trash-2" size={16} className="mr-2" />
                      Poista tilini
                    </Button>
                  ) : (
                    <div className="space-y-4">
                      <NoticePanel variant="error" title="Oletko varma?">
                        Tämä poistaa tilisi ja kaikki henkilötietosi pysyvästi. Hahmosi säilyvät
                        pelinjohtajan hallinnassa.
                      </NoticePanel>
                      <div className="flex gap-4">
                        <Button onClick={handleDeleteAccount} loading={isDeleting} variant="danger">
                          Kyllä, poista tilini
                        </Button>
                        <Button onClick={() => setShowDeleteConfirm(false)} variant="outline">
                          Peruuta
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </section>
          )}
        </PageBody>
      </HeadingLevelProvider>
    </Page>
  );
}
