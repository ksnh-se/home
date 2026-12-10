# Hemsida för Körsällskapet Nordhallänningarna (ksnh.se)

En enkel, statisk hemsida utan reklam, kakor eller databas. Den kan ligga gratis
på t.ex. GitHub Pages och uppdateras direkt i webbläsaren.

## Vad finns i mappen?

| Fil / mapp     | Vad det är                                                        |
|----------------|-------------------------------------------------------------------|
| `innehall.js`  | **All text och alla listor** – det är här du gör dina ändringar   |
| `dokument/`    | PDF:er och andra filer som ska gå att ladda ner                   |
| `bilder/`      | Logga, bilderna överst och anläggningsskissen                     |
| `index.html`   | Sidans stomme (behöver normalt inte ändras)                       |
| `stil.css`     | Utseende – färger och typsnitt står överst i filen                |
| `sidan.js`     | Bygger sidan av innehållet (behöver inte ändras)                  |

Vill du bara titta på sidan på din egen dator: dubbelklicka på `index.html`.

---

## Uppdatera sidan (när den ligger på GitHub)

Logga in på github.com med ditt eget konto och öppna arkivet ("repository")
`hemsida` i klubbens organisation: <https://github.com/ksnh-se/hemsida>.

### Ändra text, avgifter, styrelse, länkar …

1. Klicka på filen `innehall.js`.
2. Klicka på pennan (✏️ *Edit this file*) uppe till höger.
3. Ändra texten **mellan citattecknen**. Låt `{ } [ ] :` och kommatecken stå kvar.
4. Klicka på den gröna knappen **Commit changes…** och sedan **Commit changes**.
5. Vänta en till två minuter och ladda om ksnh.se.

### Lägga upp ett nytt dokument

1. Döp filen utan å, ä, ö och mellanslag, t.ex. `arsmote-2027-dagordning.pdf`.
2. Klicka på mappen `dokument` → **Add file** → **Upload files**. Dra dit filen
   och klicka på **Commit changes**.
3. Öppna `innehall.js` (se ovan) och lägg till en rad under rätt rubrik i
   avsnittet `dokument`:

   ```js
   { namn: "Dagordning", fil: "arsmote-2027-dagordning.pdf" },
   ```

   En helt ny rubrik (lägg den överst i listan) ser ut så här:

   ```js
   {
     rubrik: "Årsmöte 2027",
     filer: [
       { namn: "Dagordning", fil: "arsmote-2027-dagordning.pdf" },
     ],
   },
   ```

### Ta bort ett dokument

Ta bort raden i `innehall.js`. Vill du även radera själva filen: öppna den i
mappen `dokument`, klicka på de tre prickarna (…) → **Delete file**.

### Viktigt meddelande högst upp

Skriv en text i `notis: ""` överst i `innehall.js`, t.ex.
`notis: "Årsmöte 20 februari kl 18.30.",` Töm citattecknen igen för att ta bort det.

### Byta bild

Ladda upp en ny bild i mappen `bilder` med **samma namn** som den gamla
(`korning.jpg` är bilden överst, `bakgrund.jpg` är den mörka bakgrunden bakom
den och `anlaggningsskiss-aby.jpg` är tävlingsskissen).
Bilden överst blir bäst i liggande format, ungefär 1200 × 900 bildpunkter.

### Dölja tävlingsavsnittet

Ändra `visa: true` till `visa: false` under `tavling` i `innehall.js`.

### Något gick fel – sidan är tom eller visar ett rött felmeddelande

Då har ett tecken (oftast ett citattecken eller kommatecken) försvunnit i
`innehall.js`. Enklast är att ångra:

1. Öppna `innehall.js` och klicka på **History** uppe till höger.
2. Klicka på den senaste ändringen – rött visar vad som togs bort, grönt vad
   som lades till – och rätta felet med pennan. Eller klicka på de tre
   prickarna (…) vid ändringen → **Revert** för att ångra den helt.

---

## Lägga ut sidan första gången (görs en gång)

### Alternativ A: GitHub Pages (rekommenderas)

Gratis, ingen reklam, inloggning per person och all historik sparas.

Hemsidan läggs i en **organisation** på GitHub som tillhör klubben. Var och en
loggar in med sitt eget, privata GitHub-konto – inget lösenord delas, och det är
lätt att lägga till och ta bort personer när styrelsen byts.

1. Logga in på <https://github.com> med ditt eget konto (skapa ett gratis om du
   inte har något – använd inte ett konto som din arbetsgivare styr över).
2. Klicka på **+** uppe till höger → **New organization** → välj **Free**.
   Namn: `ksnh-se`. Kontaktadress: info@ksnh.se. Välj att organisationen
   tillhör *My personal account*.
3. I organisationen: **Repositories** → **New repository**. Namn `hemsida`,
   välj **Public**, klicka på **Create repository**.
4. Klicka på **uploading an existing file**, dra dit *allt innehåll* i den här
   mappen (även mapparna `bilder` och `dokument`) och klicka på **Commit changes**.
5. Gå till arkivets **Settings** → **Pages**. Under *Branch* väljer du `main` och
   `/ (root)` och klickar på **Save**.
6. Efter någon minut finns sidan på <https://ksnh-se.github.io/hemsida/>.

**Lägg till fler personer direkt:** gå till organisationen → **People** →
**Invite member**. Gör minst en person till i styrelsen till **Owner**, så att
klubben inte blir utelåst om någon slutar. Övriga som bara ska uppdatera sidan
kan vara *Member* – ge dem då skrivrätt under arkivets **Settings** →
**Collaborators and teams**. Alla behöver ett eget gratis GitHub-konto.

**När någon slutar:** ta bort personen under **People**. Sidan påverkas inte.

### Koppla adressen ksnh.se

Gör detta först när den nya sidan ser bra ut – ksnh.se pekar i dag på laget.se.

1. På GitHub, i arkivet `hemsida`: **Settings** → **Pages** → *Custom domain*: skriv `www.ksnh.se`
   och klicka på **Save**.
2. Logga in i kundzonen hos Loopia, där domänen ksnh.se är registrerad, och
   ändra DNS-posterna för ksnh.se:
   - `www` → **CNAME** → `ksnh-se.github.io`
   - `ksnh.se` (visas ofta som `@`) → fyra **A**-poster:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. När GitHub visar en grön bock (kan ta upp till ett dygn): kryssa i
   **Enforce HTTPS**.

E-postadressen info@ksnh.se påverkas inte så länge domänens MX-poster lämnas orörda.

### Alternativ B: Netlify eller Cloudflare Pages

Sidan fungerar på vilken tjänst som helst som kan visa vanliga filer. På
<https://app.netlify.com/drop> räcker det att dra dit hela mappen. Vid varje
ändring drar man dit mappen på nytt, så någon behöver ha den aktuella mappen
på sin dator.

---

## Bra att veta

- **Facebook-flödet** laddas automatiskt när sidan öppnas. Facebook kan då lagra
  kakor hos besökaren, vilket sidan upplyser om bredvid flödet. Adressen till
  Facebook-sidan står i `innehall.js`.
- **Namn på hemsidan**: styrelsens namn visas, men inga telefonnummer eller
  privata e-postadresser. Tänk på att allt i arkivet är offentligt – lägg inte
  upp medlemslistor eller dokument med personnummer.
- Sidan hämtar inga typsnitt, skript eller annat från andra webbplatser
  (utöver Facebook-flödet).
