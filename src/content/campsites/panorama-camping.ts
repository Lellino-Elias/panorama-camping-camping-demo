import type { CampsiteConfig } from "../types";

/**
 * Panorama-Camping Stadtblick · Salzburg — honest, source-grounded config.
 * Quelle: raw/digest (Startseite + Mainmenu). Familienbetrieb der Familie Wörndl,
 * ca. 70 Stellplätze über den Dächern von Salzburg, schattige Bäume, Panoramablick.
 * Bilder: 5 platzeigene Fotos (Manifest). Preise: KEINE auf der Quelle → Richtpreise.
 */
const IMG = "/campsites/panorama-camping";

const panoramaCamping: CampsiteConfig = {
  name: "Panorama-Camping Stadtblick",
  shortName: "Panorama",
  slug: "panorama-camping",
  ort: "Salzburg",
  region: "Salzburger Land",
  brandKind: "Camping",
  regionLong: "Salzburg · Salzburger Land · Österreich",

  theme: "alpin",
  heroVariant: "left",

  claim: "Über den Dächern von Salzburg",
  claimEmphasis: "den Dächern",
  intro:
    "Ein familiärer Campingplatz am ruhigen Stadtrand von Salzburg: rund 70 Stellplätze unter schattigen Bäumen, dazu der weite Blick über die Dächer der Mozartstadt bis hinauf zu den Bergen.",

  statement: {
    text: "Vor deinem Vorzelt liegt die ganze Stadt — die Dächer von Salzburg und dahinter die Berge.",
    emphasis: "die ganze Stadt",
  },

  pillars: [
    {
      title: "Stellplätze unter Bäumen",
      text: "Rund 70 idyllische Plätze im Schatten alter Bäume — ruhig am Rand der Stadt gelegen und doch nah an Salzburg.",
      image: { src: `${IMG}/stellplaetze-baeume.webp`, alt: "Stellplätze unter schattigen Bäumen am Panorama-Camping Salzburg" },
    },
    {
      title: "Restaurant & Gastgarten",
      text: "Der platzeigene Gastgarten lädt unter Sonnenschirmen zum Verweilen — gemütlich essen und trinken mitten im Grünen.",
      image: { src: `${IMG}/restaurant-gastgarten.webp`, alt: "Gastgarten des Restaurants am Panorama-Camping mit Sonnenschirmen" },
    },
    {
      title: "Moderne Sanitäranlagen",
      text: "Helle, gepflegte Waschräume mit Duschen und Waschbecken — sauber gehalten für deinen Komfort auf dem Platz.",
      image: { src: `${IMG}/sanitaer.webp`, alt: "Moderne, helle Sanitäranlagen am Panorama-Camping Salzburg" },
    },
  ],

  usps: [
    "Panoramablick über Salzburg",
    "Rund 70 Stellplätze",
    "Familiär geführt",
    "Restaurant & Gastgarten",
    "Ruhige Stadtrandlage",
  ],

  trust: {
    heading: "Was den Panorama-Camping ausmacht",
    headingEmphasis: "Panorama-Camping",
    intro:
      "In Familienhand geführt: ein ruhiger Platz über den Dächern von Salzburg, mit kurzen Wegen in die Mozartstadt und dem weiten Blick auf die Berge, der hier zu jedem Morgen gehört.",
  },

  awards: [],

  saison: { von: "Termine", bis: "auf Anfrage" },

  hero: {
    aerial: {
      src: `${IMG}/panorama-stadtblick.webp`,
      alt: "Panoramablick vom Panorama-Camping über die Dächer von Salzburg bis zu den verschneiten Bergen",
    },
  },

  camping: {
    heading: "Camping über der Stadt",
    intro:
      "Ruhig, schattig und mit Aussicht: Auf dem Panorama-Camping campst du am Stadtrand von Salzburg und bist trotzdem schnell mitten in der Mozartstadt.",
    features: [],
  },

  mobilheime: {
    heading: "Appartements mit Aussicht",
    intro:
      "Lieber feste Wände als Zelt oder Wohnwagen? Die platzeigenen Appartements bieten eine voll ausgestattete Küche, einen Essplatz und einen eigenen Balkon mit Blick ins Grüne.",
    items: [
      {
        name: "Appartement",
        kind: "Appartement",
        text: "Hell und modern eingerichtet: voll ausgestattete Küche, Essbereich, Schlafplatz und ein eigener Balkon — mitten im Grünen über der Stadt.",
        image: { src: `${IMG}/appartement.webp`, alt: "Helles, modernes Appartement mit Küche, Essplatz und Balkon am Panorama-Camping" },
        features: ["Eigene Küche", "Essbereich", "Eigener Balkon"],
      },
    ],
  },

  anreise: {
    heading: "Dein Weg zu uns",
    modes: [
      { title: "Mit dem Auto", text: "Über die A1 Westautobahn bis Salzburg, dann den Schildern Richtung Rauchenbichlerstraße folgen — der Platz liegt am nördlichen Stadtrand." },
      { title: "Mit der Bahn", text: "Vom Salzburg Hauptbahnhof sind es nur wenige Minuten mit Bus oder Taxi hinauf zum Platz." },
      { title: "Mit dem Flugzeug", text: "Der Flughafen Salzburg liegt rund 15 Autominuten vom Campingplatz entfernt." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Platz",
    headingEmphasis: "Platz",
    intro: "Ein paar Aufnahmen vom Panorama-Camping über den Dächern von Salzburg.",
    tag: "über den Dächern von Salzburg",
    images: [],
  },

  booking: {
    heading: "Bereit für deinen Blick über Salzburg?",
    headingEmphasis: "Blick über Salzburg",
    intro:
      "Wähle Zeitraum und Personen — Familie Wörndl meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise — auf der Website sind keine Preise angegeben (bitte bestätigen). Basis 2 Personen inkl. Strom, zzgl. Ortstaxe.",
    highlight: { title: "Über den Dächern", text: "Vom Stellplatz blickst du über ganz Salzburg bis zu den Bergen." },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 34, perExtraGuest: 9 },
      { id: "zelt", label: "Zeltplatz", perNight: 28, perExtraGuest: 9 },
    ],
  },

  kontakt: {
    coords: { lat: 47.798135, lng: 13.046481 },
    tel: "+43 662 450652",
    telHref: "tel:+43662450652",
    mail: "info@panorama-camping.at",
    adresse: "Rauchenbichlerstraße 21 · 5020 Salzburg · Salzburger Land",
  },

  languages: ["DE", "EN", "IT"],

  nav: [
    { label: "Appartements", href: "#mobilheime" },
    { label: "Lage & Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default panoramaCamping;
