/* ============================================================================
   INNEHÅLL PÅ KSNH.SE
   ----------------------------------------------------------------------------
   Det här är den ENDA filen du behöver ändra för att uppdatera hemsidan.

   Regler att hålla koll på:
     • Text står alltid inom "citattecken".
     • Varje rad i en lista avslutas med ett kommatecken  ,
     • Ändra bara det som står inom citattecknen – låt { } [ ] : och , stå kvar.
     • Vill du ha ett citattecken i själva texten skriver du  \"

   Blir sidan tom efter en ändring har ett tecken försvunnit. Ångra ändringen
   (se LÄS-MIG) eller jämför med raderna ovanför och nedanför.
   ========================================================================== */

window.KSNH = {

  /* ---- VIKTIGT MEDDELANDE ------------------------------------------------
     Visas i en färgad ruta högst upp på sidan. Lämna tomt ("") för att dölja.
     Exempel:  notis: "Årsmöte 20 februari kl 18.30 på Lerbergs gårdscafé.",   */
  notis: "",

  /* ---- OM KLUBBEN -------------------------------------------------------- */
  ingress: "Vi sysslar med den ädla konsten att köra häst och vagn.",

  omKlubben: [
    "Vi arrangerar träningar, tävlingar och andra evenemang i Kungsbackatrakten.",
    "Vi är en liten, ideell förening, där medlemmarna är och gör klubben tillsammans.",
    "Välkommen som medlem om du gillar körning!",
  ],

  /* ---- MEDLEMSKAP -------------------------------------------------------- */
  medlemskap: {
    ar: "2026/2027",
    avgifter: [
      { typ: "Senior", pris: "420 kr" },
      { typ: "Junior", pris: "275 kr" },
    ],
    betalning: [
      { satt: "Swish",    nummer: "123 291 60 13" },
      { satt: "Plusgiro", nummer: "276922-2" },
    ],
    attAnge: "Ange namn, personnummer och e-post vid betalning.",
    info: "I medlemsavgiften ingår en olycksfallsförsäkring genom Svenska Ridsportförbundet.",
  },

  /* ---- FACEBOOK ---------------------------------------------------------- */
  facebook: "https://www.facebook.com/korsallskapetnordhallanningarna",

  /* ---- TÄVLING ----------------------------------------------------------
     Sätt  visa: false  för att dölja hela avsnittet (t.ex. utanför säsong).
     Bilden ska ligga i mappen "bilder".                                      */
  tavling: {
    visa: true,
    rubrik: "Tävlingar på Åby Travbana",
    bild: "anlaggningsskiss-aby.jpg",
    bildtext: "Anläggningsskiss. Inga hästar på streckat område! Ingen passage över röda linjer!",
    punkter: [
      {
        rubrik: "Vägbeskrivning",
        text: "Kör till Ragnar Thorngrens gata 12 (Oceanbryggeriet). Sväng höger vid skylt Stall.",
        lankText: "Visa på karta (57.648687, 11.996208)",
        lank: "https://www.google.com/maps?q=57.648687,11.996208",
      },
      {
        rubrik: "Parkering publik",
        text: "Se anläggningsskissen.",
      },
      {
        rubrik: "Startlistor och resultat",
        text: "Uppdateras löpande på Horsedriving.nu.",
        lankText: "Till Horsedriving.nu",
        lank: "https://horsedriving.nu/",
      },
    ],
  },

  /* ---- DOKUMENT ---------------------------------------------------------
     1. Ladda upp filen i mappen "dokument" (helst utan å, ä, ö och mellanslag
        i filnamnet, t.ex.  arsmote-2027-dagordning.pdf).
     2. Lägg till en rad här nedanför med namnet som ska visas och filnamnet.
     Nyaste gruppen överst.                                                    */
  dokument: [
    {
      rubrik: "Nordhalland",
      filer: [
        { namn: "Anläggningsskiss Nordhalland", fil: "anlaggningsskiss-nordhalland.pdf" },
      ],
    },
    /*{
      rubrik: "Årsmöte 2024",
      filer: [
        { namn: "Dagordning", fil: "arsmote-2024-dagordning.pdf" },
      ],
    },*/
    /*{
      rubrik: "Årsmöte 2023",
      filer: [
        { namn: "Dagordning",              fil: "arsmote-2023-dagordning.pdf" },
        { namn: "Verksamhetsberättelse",   fil: "arsmote-2023-verksamhetsberattelse.pdf" },
        { namn: "Plan för 2023",           fil: "arsmote-2023-plan-for-2023.pdf" },
        { namn: "Valberedningens förslag", fil: "arsmote-2023-valberedningens-forslag.pdf" },
      ],
    },*/
  ],

  /* ---- LÄNKAR ------------------------------------------------------------ */
  lankar: [
    { namn: "Ridsportförbundet – Sportkörning",
      url: "https://ridsport.se/tavling/grenar/sportkorning" },
    { namn: "Dressyrprogram Sportkörning",
      url: "https://ridsport.se/tavling/grenar/sportkorning/dressyrprogram" },
    { namn: "Tävlingsdatabasen (TDB) – Sportkörning",
      url: "https://tdb.ridsport.se/meeting/searches?search%5Bextent_name%5D=simple&search%5Bterm%5D=Sportk%C3%B6rning" },
    { namn: "Tävlingsreglemente TR I – Gemensamma bestämmelser",
      url: "https://ridsport.se/tavling/tr---tavlingsreglemente-/tr-i-gemensamma-bestammelser" },
    { namn: "Tävlingsreglemente TR V – Sportkörning",
      url: "https://ridsport.se/tavling/tr---tavlingsreglemente-/tr-v-sportkorning" },
    { namn: "Horsedriving.nu – startlistor och resultat",
      url: "https://horsedriving.nu/" },
  ],

  /* ---- STYRELSE OCH FÖRTROENDEVALDA -------------------------------------- */
  styrelse: [
    { namn: "Eva Hed",          roll: "Ordförande" },
    { namn: "Anna Carlsson",    roll: "Vice ordförande" },
    { namn: "Åsa Godin",        roll: "Suppleant/Sekreterare" },
    { namn: "Mats Pettersson",  roll: "Kassör" },
    { namn: "Emma Bergstrand",  roll: "Ledamot" },
    { namn: "Philip Källerman", roll: "Ledamot" },
    { namn: "Birgitta Gralén",  roll: "Suppleant" },
  ],
  ovrigaFortroendevalda: [
    { namn: "Mats Eriksson",    roll: "Valberedning" },
    { namn: "Annika Källerman", roll: "Valberedning" },
    { namn: "Gun Hagring",      roll: "Revisor" },
    { namn: "Gunnar Lidmer",    roll: "Revisorsuppleant" },
  ],

  /* ---- KONTAKT ----------------------------------------------------------- */
  kontakt: {
    namn: "Körsällskapet Nordhallänningarna",
    adress: "Asserdalsvägen 148",
    postadress: "434 99 Kungsbacka",
    epost: "info@ksnh.se",
    orgnr: "802441-6763",
  },

};
