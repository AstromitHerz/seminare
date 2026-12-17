/*
  HIER pflegst du monatlich deine Termine. Nur diese Datei ändern, speichern, pushen.

  Neuer Termin = einen Block { ... } kopieren, Werte anpassen, Komma dahinter.
  Vergangene Termine verschwinden automatisch von der Seite (du musst nichts löschen).

  datum:   "JJJJ-MM-TTTHH:MM" mit Uhrzeit (z.B. "2026-11-11T19:00"), oder nur "JJJJ-MM-TT" ohne Uhrzeit
  bildformat: optional. "quadrat" zeigt ein quadratisches Bild (z.B. Instagram-Flyer) vollständig, "frei" zeigt jedes Bild in seinem eigenen Format ohne Beschnitt. Ohne Angabe: 16:9, Ränder werden beschnitten
  bildpos: optional, Ausschnitt im 16:9-Feld (z.B. "center 25%" für höher, "center" für Mitte)
  btn:     optional, Text auf dem Button (Standard: "Ich bin dabei")
  folgt:   optional, true = Monat steht fest, Tag noch nicht. "datum" dann auf den 1. des Monats setzen, die Kachel zeigt einen Strich statt des Tages
           und der Button führt zur Warteliste. Zeile mit Wochentag per "abende" ersetzen (z.B. abende: "Termin folgt")
  thema:   optional, erscheint hinter dem Titel
  abende:  optional, ersetzt die Zeile mit Wochentag und Uhrzeit (für Termine mit mehreren Abenden)
  bis:     optional, letzter Tag bei mehreren Abenden (dann bleibt der Termin bis dahin sichtbar)
  bild:    optional, kleines Vorschaubild links (z.B. "assets/termine/name.jpg", 16:9)
  sub: optional, Subzeile direkt unter dem Titel
  extras: optional, Zeile "Option: ..."
  enthalten: optional, Zeile "Inklusive: ..."
  status:  "offen" | "wenige" | "ausgebucht"   (Standard: "offen")
  link:    Buchungs- oder Anmeldelink
*/

/* Standardbild pro Titel: gilt für alle Termine mit genau diesem Titel. Ein "bild:" im Termin hat Vorrang. */
window.TERMIN_BILDER = {
  "Trainingsabend": "assets/termine/trainingsabend.webp"
};

window.TERMINE = [
  {
    titel: "Weihnachts-Circle",
    thema: "Herzraum. Verbindung. Dankbarkeit.",
    datum: "2026-12-21T19:00",
    dauer: "ca. 60-75 Min",
    ort: "Online (Zoom)",
    preis: "kostenfrei",
    status: "offen",
    beschreibung: "Community-Circle und Zeremonie zur Wintersonnenwende (Jul, Mittwinter), mit Astro Facts, Cacaomoment und Innehalten. Mein Dezembergeschenk an dich, euch, uns: ein besonderer Abend zum Jahresende. Die längste Nacht des Jahres, ein Cacao und ganz viel Wertschätzung für alles, was 2026 war und 2027 kommt.",
    bild: "assets/termine/weihnachtscircle.webp",
    bildformat: "hoch",
    link: "https://tfft.io/B6CMgXW"
  },
  {
    titel: "Seminar 7 Signaturen",
    thema: "Geburtsherrscherbestimmung nach Paracelsus",
    datum: "2026-11-03T19:00",
    dauer: "ca. 120-150 Min",
    preis: "111 €",
    status: "offen",
    beschreibung: "Astrologie x Astronomie. Inklusive Aufzeichnung und 1-2 Geburtsherrscher-Bestimmungen pro Person an dem Abend.",
    bild: "assets/termine/7-signaturen.webp",
    link: "https://astromitherz.trafft.com/booking?t=s&uuid=ed98edca-af61-4f25-ae73-b4a27944c7b2"
  },
  {
    titel: "Neu: Die Sabischen Symbole",
    thema: "Der Tierkreis in 360 Bildern",
    datum: "2026-11-25T19:00",
    bis: "2026-12-16",
    abende: "Mi, 25.11. & Mi, 16.12., jeweils 19:00 Uhr · je ca. 2-2,5 h · Zoom",
    preis: "187 €",
    status: "offen",
    beschreibung: "Die tieferen Ebenen hinter jeder Gradzahl: Ein Sightseeing-Bus. Ein Kirchenbasar. Eine Frau, die aus dem Wasser kommt, und viele mehr. Jeder der 360 Tierkreisgrade hat ein Bild, und hinter jedem steckt eine kleine Szene. Wir lesen sie, ohne sie zu wörtlich zu nehmen, und sprechen in Kleingruppen über deine eigenen Gradstände.",
    enthalten: "2 Live-Abende via Zoom, Skript als PDF mit der Tabelle der 360 Symbole, Aufzeichnung",
    bild: "assets/termine/sabische-symbole.webp",
    link: "https://tfft.io/pvi9gWA"
  },
  {
    titel: "Trainingsabend",
    thema: "Skorpion & Schütze",
    datum: "2026-11-17T19:00",
    dauer: "150 Min",
    ort: "Online (Zoom)",
    preis: "79 €",
    plaetze: 8,
    status: "offen",
    beschreibung: "Aus der Tiefe in die Höhe: Die Kraft der Zeichen 8 & 9 des Tierkreises.",
    extras: "3er-Karte (Preis folgt): bei der Buchung einfach unter Extras anwählen",
    link: "https://tfft.io/Cko0IIx"
  },
  {
    titel: "Vortrag beim SAB",
    thema: "Chiron in Stier: Verkörperung eines neuen Bewusstseins",
    datum: "2027-01-12T19:30",
    ort: "Online (Zoom)",
    status: "offen",
    beschreibung: "Chiron kehrt zu sich selbst zurück. Was bedeutet das für uns persönlich und als Gemeinschaft? Pias Vortrag beim Schweizer Astrologenbund SAB.",
    bild: "assets/termine/sab-vortrag.jpg",
    bildformat: "frei",
    btn: "Trailer & Anmeldung",
    link: "https://www.astrologenbund.ch/anlaesse/veranstaltungen/veranstaltungen/chiron-in-stier-verkoerperung-eines-neuen-bewusstseins-26"
  },
  {
    titel: "Trainingsabend",
    thema: "Kinderhoroskope deuten",
    sub: "Was stärkt dein Kind, wie lernt es, was tut ihm gut?",
    datum: "2027-01-19T19:00",
    dauer: "150 Min",
    ort: "Online (Zoom)",
    preis: "79 €",
    plaetze: 8,
    status: "offen",
    extras: "3er-Karte (Preis folgt): bei der Buchung einfach unter Extras anwählen",
    link: "https://www.astro-mit-herz.de/kontakt"
  },
  {
    titel: "Trainingsabend",
    thema: "Thema folgt",
    datum: "2027-02-16T19:00",
    dauer: "150 Min",
    ort: "Online (Zoom)",
    preis: "79 €",
    plaetze: 8,
    status: "offen",
    extras: "3er-Karte (Preis folgt): bei der Buchung einfach unter Extras anwählen",
    link: "https://www.astro-mit-herz.de/kontakt"
  },
  {
    titel: "Trainingsabend",
    thema: "Thema folgt",
    datum: "2027-03-01",
    folgt: true,
    abende: "Termin folgt",
    dauer: "150 Min",
    ort: "Online (Zoom)",
    preis: "79 €",
    plaetze: 8
  },
  {
    titel: "EVOLUTION 1",
    thema: "Start mit Mars",
    datum: "2027-02-03T19:00",
    dauer: "120 Min",
    ort: "Online (Zoom)",
    status: "offen",
    beschreibung: "Der erste Live-Call von EVOLUTION 1. Wir starten mit dem Planeten Mars: Antrieb, Mut und deine eigene Kraft.",
    bild: "assets/termine/evolution.webp",
    btn: "Mehr zu EVOLUTION 1",
    link: "https://astromitherz.github.io/evolution2027/"
  }
];

/* Immer buchbar, ohne festen Termin. Reihenfolge = Reihenfolge auf der Seite. */
window.JEDERZEIT = [
  {
    titel: "Mondmagie",
    untertitel: "30 Tage Mond",
    beschreibung: "Den Moon Flow praktisch nutzen: 30 Tage gemeinsame Umsetzung und Flow im Rhythmus des Kosmos. Leben im Einklang mit dem Mond, rund um Gesundheit, Körper und Seelenleben, mit praktischen Alltagstipps (auch für den Haushalt ;))",
    format: "Anmeldung jederzeit möglich",
    link: "https://www.astro-mit-herz.de/kontakt"
  },
  {
    titel: "The Essence of 12",
    untertitel: "Die Reise durch den Tierkreis, von Widder bis Fische",
    beschreibung: "In diesem Audiokurs reist du in deinem Tempo durch die zauberhafte Welt der 12 Tierkreiszeichen und entdeckst die Licht- und Schattenseiten jedes Zeichens. Mit oder ohne Erfahrung: Hier sind Goldstücke zur Selbsterkenntnis versteckt.",
    format: "12 Audiosessions à ca. 15 min + 12 Handouts (PDF)",
    link: "https://www.astro-mit-herz.de/kontakt"
  },
  {
    titel: "Easy ablesen",
    untertitel: "Finde Klarheit & Orientierung für dein Horoskop",
    beschreibung: "Hier lernst du die Grundlagen des Ablesens, um die Magie der kosmischen Sprache zu entschlüsseln. Step by step betrachten wir den Aufbau und die Bestandteile eines Horoskops. Auch ohne Vorkenntnisse.",
    format: "40 min strukturierte Erklärungen (Video)",
    link: "https://www.astro-mit-herz.de/kontakt"
  }
];

/*
  Erfahrungsberichte. Neuer Bericht = Block kopieren.
  Absätze trennst du mit \n. Die ersten 6 sind sofort sichtbar, der Rest hinter "Mehr Stimmen lesen".
*/
window.STIMMEN = [
  {
    kern: "Das hat etwas sehr Erleichterndes und Wahrhaftiges.",
    name: "Laura",
    text: "Liebe Pia,\nes hilft mir total, dass ich mein Birth Chart von dir gedeutet bekommen habe und ich würde sogar sagen dass es mir seitdem auch mit mir selbst besser geht. Weil ich das Gefühl habe, eine Erklärung für meine Art zu Sein zu haben, und das hat etwas sehr Erleichterndes und Wahrhaftiges.\nEs tut mir immer wieder gut mich damit auseinander zu setzen und dementsprechend meinen Tag zu gestalten. Oder aber auch, das was ich bei mir schwierig finde, zu akzeptieren - es gewinnt durch diese astrologische Deutung eine Art an „Normalität“ und hilft mir dadurch besser in der Lage zu sein, das, wo ich mich noch entwickeln kann, besser anzunehmen und es als Teil des Ganzen wahrnehmen zu können. Also dafür vielen, vielen Dank!"
  },
  {
    titel: "Ich fühle mich sicherer in mir.",
    kern: "Ich fühle mich seit der Begleitung sicherer in mir.",
    name: "V.",
    text: "Ich habe in Pia eine wundervoll sympathische Astrologin gefunden, die mir die Astrologie verständlich gemacht hat. Ich habe mich sehr aufgehoben gefühlt und konnte mit ihr tief eintauchen in das kosmische Wissen.\nIhre Art zu erklären macht selbst komplexe Zusammenhänge einfach zu verstehen und man hört Pia gerne zu.\nDrei Monate hat mich Pia begleitet und ich habe so viele spannende Erkenntnisse über mich gewinnen können. Es ist wirklich magisch. Ich fühle mich seit der Begleitung sicherer in mir und mehr im Vertrauen dass meine intuitiven Entscheidung und Bedürfnisse einem Plan folgen und dass ich die Kosmischen Wetterlagen für mich nutzen kann um manches leichter umzusetzen.\nIch bin sehr dankbar für all das Wissen und die Kraft, die ich daraus schöpfen kann. Es war eine sehr schöne Erfahrung mit Pia in den eigenen Kosmos einzutauchen und ich freue mich schon aufs nächste Mal!\nDanke danke danke"
  },
  {
    kern: "Pia verfügt über eine enorme Kompetenz im Bereich der Astrologie und ein sehr fundiertes, tiefgründiges Wissen.",
    name: "Sarah L.",
    text: "Ich bin auf Pia durch ihren Podcast aufmerksam geworden, der für mich im mittlerweile überfüllten Astro-Universum vor allem durch Qualität und super interessante Themen besticht.\nPia verfügt über eine enorme Kompetenz im Bereich der Astrologie und ein sehr fundiertes, tiefgründiges Wissen. Wir sind mittlerweile in der Verlängerung des eigentlichen Angebots und ich freue mich jedes Mal auf unsere gemeinsame Session.\nIch arbeite selbst mit der Astrologie und habe schon einige Kurse gebucht, die Erkenntnisse aus den Gesprächen mit Pia erreichen noch mal eine ganz andere Dimension an Tiefe. Außerdem schätze ich sie sehr für ihre offene, wertfreie Kommunikation und ihre Einfühlsamkeit auch bei schwierigen Themen. Alles in allem eine sehr bereichernde Zusammenarbeit, die mir viel Freude bereitet!"
  },
  {
    kern: "Bodenständige, liebevolle, sachliche Informationen ohne wilde Interpretiererei.",
    name: "Katharina",
    text: "Liebe Pia,\nangefangen hat es mit meinem Kompakt-Reading, dann kam mein Geburtshoroskop, eine Cacao-Zeremonie, mein Jahreshoroskop, verschieden Onlineseminare und jedes Mal hast du mich mitten im Herzen erreicht.\nWenn du von Sternenbildern, Planeten und Häusern erzählst, ist es als wenn uraltes Wissen strömt.\nDas ist das was ich mag: bodenständige, liebevolle, sachliche Informationen ohne wilde Interpretiererei.\nMir gibt das Wissen um die Planeten Halt, es ist zu einer festen Größe in meinem Leben geworden, frei nach dem Motto: „Sterne lügen nicht“.\nHerzallerliebsten Dank!"
  },
  {
    titel: "Nährende Erfahrung",
    kern: "Die 5 Sessions mit ihr waren für mich eine überaus nährende Erfahrung.",
    name: "Annemarie F.",
    text: "Selber als Astrologin ausgebildet war der Austausch mit Pia über mein eigenes Horoskop eine grosse Bereicherung.\nDie 5 Sessions mit ihr waren für mich eine überaus nährende Erfahrung, und Pias astrologische, psychologische und spirituelle Kompetenz hat mich tief beeindruckt.\nEbenso ihre Art, wie sie auf die Astrologie schaut und sie anwendet: down-to-earth, klar und präzise, und gleichzeitig sehr fühlend und sehr verbunden mit dem Universum.\nMir persönlich hat das sehr entsprochen, und ich werde gerne immer wieder hier vorbeischauen, um das kreative Angebot zu studieren und zu nutzen.\nHerzlichen Dank, liebe Pia, für deine geschätzte Begleitung und dein Präsentsein."
  },
  {
    kern: "Es ist so viel mehr Klarheit und Bewusstheit entstanden.",
    name: "Lidia S.",
    text: "Vielen Dank, liebe Pia,\nfür das sehr erhellende Astro-Reading zu meinen Wunschthemen Berufliches und Partnerschaft. Es ist so viel mehr Klarheit und Bewusstheit entstanden. Sehr wertvoll, bereichernd, sowie versöhnlich mit einigen Spannungsaspekten meines Geburtshoroskops.\nLiebe Pia, du behältst immer den Blick auf das Potential gerichtet, ohne die Schattenseiten auszuklammern. Jedoch schaffst du es wunderbar, diese Bereiche miteinander zu verbinden und hast mir viele Schlüssel mit an die Hand gegeben für die nächsten Schritte auf meinem Weg.\nIch bin sehr erfüllt über das Reading und möchte es von Herzen gerne weiterempfehlen.\nVon Herzen DANKE!"
  },
  {
    kern: "Du nimmst dir Zeit für dein Gegenüber, erkennst und schaust in die Seele.",
    name: "Stefan R.",
    text: "Liebe Pia,\ndeine Art die Sterne zu deuten und Verbindungen herzustellen ist nicht nur fundiert, sondern auch tiefgründig und vor allem sehr transparent. Die Gespräche mit dir sind nicht nur eine Bereicherung für die Seele, sondern du sorgst auch für Transformation und Motivation das vorhandene Potential zu erkennen und zielgerichtet einzusetzen.\nDu nimmst dir Zeit für dein Gegenüber, erkennst und schaust in die Seele. Jede „Session“ mit dir ist ganz klar eine Bereicherung und ich bin dankbar, dass du dein Wissen auf so eine herzliche und auch persönliche Art teilst. Ich möchte einfach nur DANKE sagen."
  },
  {
    kern: "Ich hatte das Gefühl, dass Du bei der Arbeit ganz Du selbst bist.",
    name: "Sabine W.",
    text: "Liebe Pia,\nvielen Dank für das Material zum Downloaden und vor allem für die tollen Erklärungen und das schöne Gespräch heute! Es hat mir viel Inspiration gegeben, und eine weitere feinkörnige neue Schicht des Sichselbst-Erkennens und der Zusammenhänge.\nIch wünsche Dir, dass Deine Berufung die richtigen Menschen und Begegnungen in Dein Leben zieht. Ich hatte das Gefühl, dass Du bei der Arbeit ganz Du selbst bist :-) Und unserer Astrologie wünsche ich, dass sie bald gesellschaftlich wieder selbstverständlicher wird."
  },
  {
    kern: "Das Reading zu meinem Geburtshoroskop war MAGISCH!",
    name: "Janine",
    text: "Liebe Pia,\ndas Reading zu meinem Geburtshoroskop war MAGISCH!\nIch habe viele Aspekte, die ich schon lange irgendwie gespürt habe, bestätigt bekommen und auch viele neue Einblicke in mich selbst erhalten. Das ist unwahrscheinlich hilfreich für mich, verstehe ich doch so einige meiner Verhaltensweisen und auch Gefühle so viel besser.\nVielen Dank für deine humorvolle, einfühlsame Art und deine verständlichen Erklärungen der einzelnen Zusammenhänge!\nHerzensgrüsse"
  },
  {
    kern: "Man lernt also auf spannende Art seine Persönlichkeit besser kennen.",
    name: "Tom",
    text: "Ich habe das Geburtshoroskop gebucht, da ich schon viel über die Erkenntnisse gehört habe, die andere dabei hatten. Ich war dann auch positiv überrascht wie detailliert und genau die Charaktereigenschaften aufgezeigt werden können.\nDas hat mir geholfen, manche Dinge oder Situationen und mein eigenes Handeln besser einschätzen zu können, und es besser zu verstehen. Man lernt also auf spannende Art seine Persönlichkeit besser kennen.\nDanke dir!"
  },
  {
    kern: "Themen, die mein Leben begleiten und bisher nur diffus wahrnehmbar waren, konnte ich greifen, einordnen und sogar heilen.",
    name: "Andrea",
    text: "Liebe Pia,\ndas Reading meines Geburtshoroskopes war für mich unglaublich bereichernd. Beeindruckt war ich von deiner einfühlsamen sowie klaren Interpretation. Themen, die mein Leben begleiten und bisher nur diffus wahrnehmbar waren, konnte ich greifen, einordnen und sogar heilen. Die neu gewonnenen Erkenntnisse um meine Herausforderungen stimmten mich optimistisch, diese annehmen und bewusster meistern zu können. Genauso wertvoll ist das Wissen um meine Stärken, die mich im Umgang mit mir selbst vertrauensvoller und sicherer werden lassen.\nTausend Dank und alles Liebe für dich"
  },
  {
    kern: "Die Offenbarungen meiner Sternenkonstellation hat mir klar gezeigt, warum ich so bin, wie ich bin.",
    name: "Gudrun",
    text: "Liebe Pia,\nnochmals auf diesem Wege meinen herzlichen Dank für die Erstellung und Analyse meines Geburtshoroskops. Die Offenbarungen meiner Sternenkonstellation hat mir klar gezeigt, warum ich so bin, wie ich bin. Sie haben meine eigenen Einschätzungen bestärkt, mein eigenes Verständnis bzw. mein Bewusstsein noch klarer gezeigt. Aus meiner Sicht sollten bereits Kinder, und natürlich auch deren Eltern, diese Erkenntnisse erfahren um einen leichten, klaren und förderlichen Lebensweg gehen zu können."
  },
  {
    kern: "Für mich wunderbare Entscheidungshilfen auf meinem Weg.",
    name: "Andrea",
    text: "Liebe Pia,\nich möchte mich nochmal bei dir bedanken. Da das Reading nun schon ein halbes Jahr zurück liegt, kann ich aus heutiger Sicht sagen, dass beide Aspekte, Herausforderungen wie Stärken, für mich wunderbare Entscheidungshilfen auf meinem Weg waren und noch sind.\nVielen Dank an dieser Stelle für die ausführliche schriftliche Zusammenfassung, die ich auch heute noch gerne zur Hand nehme. Ich würde mich sehr freuen, wenn ich mir zum Geburtstag ein Jahreshoroskop von dir erstellen lassen könnte."
  }
];
