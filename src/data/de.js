import { withTopics } from "./vocabHelpers.js";
import deA1 from "./vocab/de-A1.js";
import deA2 from "./vocab/de-A2.js";
import deB1 from "./vocab/de-B1.js";
import deB2 from "./vocab/de-B2.js";

// Alemán · contenido original A1–B2. Vocabulario: [palabra, español].
export default {
  code: "de",
  name: "Alemán",
  native: "Deutsch",
  flag: "🇩🇪",
  speech: "de-DE",
  theme: {
    card: "border-amber-400/30 bg-gradient-to-br from-amber-500/15 to-red-600/10",
    header: "bg-gradient-to-r from-amber-500/15 via-red-600/10 to-transparent",
    accent: "bg-amber-600",
    bar: "bg-amber-500",
  },
  levels: {
    A1: {
      lessons: [
        {
          title: "Presentarse: sein y heißen",
          summary: "Pronombres, el verbo sein y presentarte.",
          blocks: [
            { type: "text", text: "En alemán el verbo conjugado va siempre en segunda posición en la frase afirmativa. Los sustantivos se escriben siempre con mayúscula." },
            {
              type: "table",
              head: ["Pronombre", "sein (ser/estar)", "heißen (llamarse)"],
              rows: [
                ["ich", "bin", "heiße"],
                ["du", "bist", "heißt"],
                ["er / sie / es", "ist", "heißt"],
                ["wir", "sind", "heißen"],
                ["ihr", "seid", "heißt"],
                ["sie / Sie", "sind", "heißen"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Ich heiße Daniel.", "Me llamo Daniel."],
                ["Ich bin Spanier und wohne in Las Palmas.", "Soy español y vivo en Las Palmas."],
                ["Woher kommst du? – Ich komme aus Spanien.", "¿De dónde eres? – Soy de España."],
                ["Wie geht es Ihnen? – Gut, danke.", "¿Cómo está usted? – Bien, gracias."],
              ],
            },
            { type: "tip", text: "«Sie» con mayúscula es el usted formal (singular y plural). Úsalo con desconocidos y en el trabajo." },
          ],
        },
        {
          title: "Artículos y acusativo",
          summary: "der, die, das y el cambio der → den.",
          blocks: [
            { type: "text", text: "Hay tres géneros. Apréndete cada sustantivo con su artículo. En acusativo (complemento directo) solo cambia el masculino: der → den, ein → einen." },
            {
              type: "table",
              head: ["", "Masculino", "Femenino", "Neutro", "Plural"],
              rows: [
                ["Nominativo", "der / ein", "die / eine", "das / ein", "die / –"],
                ["Acusativo", "den / einen", "die / eine", "das / ein", "die / –"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Der Kaffee ist heiß.", "El café está caliente."],
                ["Ich trinke einen Kaffee.", "Me tomo un café."],
                ["Ich habe keine Zeit.", "No tengo tiempo."],
                ["Hast du ein Auto?", "¿Tienes coche?"],
              ],
            },
            { type: "tip", text: "Para negar un sustantivo usa kein/keine (no ein); para negar verbos o adjetivos usa nicht." },
          ],
        },
      ],
      ...withTopics(deA1),
      readings: [
        {
          title: "Das bin ich",
          subtitle: "Una presentación sencilla",
          text: [
            "Hallo! Ich heiße Lena und ich bin 28 Jahre alt. Ich komme aus Hamburg, aber jetzt wohne ich in Berlin.",
            "Ich arbeite als Lehrerin in einer Schule. Am Wochenende spiele ich Tennis und koche gern. Ich habe einen Bruder und eine Schwester.",
            "Ich spreche Deutsch, Englisch und ein bisschen Spanisch. Spanisch ist schön, aber schwer!",
          ],
          translation: [
            "¡Hola! Me llamo Lena y tengo 28 años. Soy de Hamburgo, pero ahora vivo en Berlín.",
            "Trabajo como profesora en un colegio. El fin de semana juego al tenis y me gusta cocinar. Tengo un hermano y una hermana.",
            "Hablo alemán, inglés y un poco de español. El español es bonito, ¡pero difícil!",
          ],
          glossary: [["aber", "pero"], ["jetzt", "ahora"], ["die Schule", "el colegio"], ["gern", "con gusto (me gusta…)"], ["schwer", "difícil"]],
          questions: [
            { q: "Wo wohnt Lena jetzt?", options: ["In Hamburg", "In Berlin", "In Spanien"], answer: 1 },
            { q: "Was ist Lena von Beruf?", options: ["Ärztin", "Lehrerin", "Köchin"], answer: 1 },
            { q: "Wie findet Lena Spanisch?", options: ["Schön, aber schwer", "Leicht", "Langweilig"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "Ich ___ aus Spanien.", options: ["komme", "kommst", "kommt", "kommen"], answer: 0 },
        { q: "Du ___ sehr nett.", options: ["bin", "bist", "ist", "sind"], answer: 1 },
        { q: "___ Frau heißt Anna.", options: ["Der", "Die", "Das", "Den"], answer: 1, explain: "Frau es femenino: die Frau." },
        { q: "Ich trinke ___ Kaffee.", options: ["ein", "eine", "einen", "einem"], answer: 2, explain: "Acusativo masculino: einen." },
        { q: "Ich habe ___ Zeit.", options: ["nicht", "kein", "keine", "keinen"], answer: 2, explain: "Zeit es femenino → keine." },
        { q: "¿Cómo se dice «el niño»?", options: ["der Kind", "die Kind", "das Kind", "den Kind"], answer: 2 },
        { q: "Wir ___ in Berlin.", options: ["wohnt", "wohnen", "wohne", "wohnst"], answer: 1 },
        { q: "Orden correcto:", options: ["Heute ich arbeite.", "Heute arbeite ich.", "Ich heute arbeite.", "Arbeite heute ich."], answer: 1, explain: "El verbo va en segunda posición." },
      ],
      resources: [
        { type: "PDF", title: "Goethe-Zertifikat A1 · Übungssatz 01", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf", note: "Examen de práctica oficial (Goethe-Institut)." },
        { type: "PDF", title: "Goethe-Zertifikat A1 · Übungssatz 02", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz02.pdf", note: "Segundo modelo oficial A1." },
        { type: "Web", title: "Deutsche Welle · Learn German", url: "https://learngerman.dw.com/de/overview", note: "Curso gratuito por niveles (Nicos Weg A1–B1)." },
      ],
    },

    A2: {
      lessons: [
        {
          title: "El Perfekt (pasado conversacional)",
          summary: "haben/sein + participio al final.",
          blocks: [
            { type: "text", text: "Para hablar del pasado en conversación se usa el Perfekt: haben o sein conjugado en 2.ª posición y el participio (Partizip II) al final de la frase." },
            {
              type: "table",
              head: ["Infinitivo", "Participio", "Auxiliar"],
              rows: [
                ["machen", "gemacht", "haben"],
                ["kaufen", "gekauft", "haben"],
                ["essen", "gegessen", "haben"],
                ["sehen", "gesehen", "haben"],
                ["fahren", "gefahren", "sein"],
                ["gehen", "gegangen", "sein"],
                ["kommen", "gekommen", "sein"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Ich habe gestern Pizza gegessen.", "Ayer comí pizza."],
                ["Wir sind nach München gefahren.", "Fuimos a Múnich."],
                ["Hast du den Film gesehen?", "¿Has visto la película?"],
              ],
            },
            { type: "tip", text: "Usan sein los verbos de movimiento o cambio de estado (fahren, gehen, aufstehen, werden) y sein/bleiben." },
          ],
        },
        {
          title: "Dativo y verbos modales",
          summary: "mit dem / der / dem y können, müssen, wollen.",
          blocks: [
            {
              type: "table",
              head: ["", "Masculino", "Femenino", "Neutro", "Plural"],
              rows: [["Dativo", "dem / einem", "der / einer", "dem / einem", "den (+n)"]],
            },
            { type: "text", text: "Preposiciones que siempre rigen dativo: aus, bei, mit, nach, seit, von, zu. Con los verbos modales, el infinitivo va al final." },
            {
              type: "examples",
              items: [
                ["Ich fahre mit dem Bus zur Arbeit.", "Voy al trabajo en autobús."],
                ["Ich gebe meiner Mutter ein Geschenk.", "Le doy un regalo a mi madre."],
                ["Ich kann gut schwimmen.", "Sé nadar bien."],
                ["Du musst heute arbeiten.", "Tienes que trabajar hoy."],
                ["Wir wollen im Sommer nach Italien fahren.", "Queremos ir a Italia en verano."],
              ],
            },
          ],
        },
      ],
      ...withTopics(deA2),
      readings: [
        {
          title: "Ein Wochenende in Köln",
          text: [
            "Letztes Wochenende bin ich mit meiner Freundin nach Köln gefahren. Wir haben den Zug um acht Uhr genommen und sind um elf angekommen.",
            "Zuerst haben wir den Dom besichtigt. Er ist wirklich riesig! Danach haben wir in einem kleinen Restaurant am Rhein gegessen.",
            "Am Sonntag hat es leider geregnet, deshalb sind wir ins Museum gegangen. Am Abend sind wir müde, aber glücklich nach Hause gefahren.",
          ],
          translation: [
            "El fin de semana pasado fui con mi novia a Colonia. Cogimos el tren de las ocho y llegamos a las once.",
            "Primero visitamos la catedral. ¡Es realmente enorme! Después comimos en un pequeño restaurante junto al Rin.",
            "El domingo, por desgracia, llovió, así que fuimos al museo. Por la noche volvimos a casa cansados pero felices.",
          ],
          glossary: [["der Dom", "la catedral"], ["besichtigen", "visitar (un lugar)"], ["riesig", "enorme"], ["leider", "por desgracia"], ["deshalb", "por eso"]],
          questions: [
            { q: "Wie sind sie nach Köln gefahren?", options: ["Mit dem Auto", "Mit dem Zug", "Mit dem Flugzeug"], answer: 1 },
            { q: "Was haben sie zuerst gemacht?", options: ["Im Restaurant gegessen", "Den Dom besichtigt", "Ins Museum gegangen"], answer: 1 },
            { q: "Warum sind sie ins Museum gegangen?", options: ["Weil es geregnet hat", "Weil es billig war", "Weil sie müde waren"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "Ich ___ gestern ins Kino gegangen.", options: ["habe", "bin", "hat", "ist"], answer: 1, explain: "gehen es de movimiento → sein." },
        { q: "Wir haben Pizza ___.", options: ["essen", "geessen", "gegessen", "gegesst"], answer: 2 },
        { q: "Ich fahre mit ___ Bus.", options: ["der", "den", "dem", "des"], answer: 2, explain: "mit + dativo; Bus es masculino → dem." },
        { q: "Ich helfe ___ Mutter.", options: ["meine", "meiner", "meinen", "meinem"], answer: 1, explain: "helfen rige dativo; femenino → meiner." },
        { q: "Du ___ heute nicht arbeiten.", options: ["musst", "müssen", "muss", "müsst"], answer: 0 },
        { q: "Ich kann gut ___.", options: ["schwimme", "schwimmen", "geschwommen", "schwimmst"], answer: 1, explain: "Modal + infinitivo al final." },
        { q: "Participio de «kaufen»:", options: ["gekauft", "gekaufen", "kaufte", "gekauf"], answer: 0 },
        { q: "«Ayer llovió» =", options: ["Gestern hat es geregnet.", "Gestern ist es geregnet.", "Gestern regnet es.", "Gestern hat es regnen."], answer: 0 },
      ],
      resources: [
        { type: "Web", title: "Deutsche Welle · Nicos Weg A2", url: "https://learngerman.dw.com/de/overview", note: "Curso gratuito con vídeo y ejercicios." },
        { type: "PDF", title: "Goethe · Descripción del examen A2 (Fit in Deutsch 2)", url: "https://goethe.de/pro/relaunch/prf/de/Pruefungsziele_Testbeschreibung_A2_Fit2.pdf", note: "Objetivos y formato del nivel A2." },
      ],
    },

    B1: {
      lessons: [
        {
          title: "Oraciones subordinadas: weil, dass, wenn",
          summary: "El verbo conjugado se va al final.",
          blocks: [
            { type: "text", text: "En las subordinadas introducidas por weil (porque), dass (que), wenn (si/cuando), ob (si), obwohl (aunque), el verbo conjugado va al final. Si la subordinada va primero, la principal empieza por el verbo." },
            {
              type: "examples",
              items: [
                ["Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", "Aprendo alemán porque quiero trabajar en Alemania."],
                ["Ich glaube, dass er heute nicht kommt.", "Creo que hoy no viene."],
                ["Wenn ich Zeit habe, gehe ich joggen.", "Cuando tengo tiempo, salgo a correr."],
                ["Obwohl es regnet, gehen wir spazieren.", "Aunque llueve, salimos a pasear."],
              ],
            },
            { type: "tip", text: "denn también significa «porque» pero NO manda el verbo al final: «…, denn ich möchte in Deutschland arbeiten»." },
          ],
        },
        {
          title: "Präteritum y oraciones de relativo",
          summary: "El pasado escrito y der/die/das como «que».",
          blocks: [
            { type: "text", text: "El Präteritum se usa sobre todo al escribir y narrar. Con sein, haben y los modales se usa también al hablar." },
            {
              type: "table",
              head: ["Infinitivo", "ich / er", "wir / sie"],
              rows: [
                ["sein", "war", "waren"],
                ["haben", "hatte", "hatten"],
                ["können", "konnte", "konnten"],
                ["gehen", "ging", "gingen"],
                ["machen", "machte", "machten"],
              ],
            },
            { type: "text", text: "El pronombre relativo concuerda en género y número con el sustantivo y toma el caso según su función en la relativa. El verbo va al final." },
            {
              type: "examples",
              items: [
                ["Das ist der Mann, der neben mir wohnt.", "Ese es el hombre que vive a mi lado."],
                ["Das ist der Film, den ich gestern gesehen habe.", "Esa es la película que vi ayer."],
                ["Die Frau, mit der ich arbeite, ist sehr nett.", "La mujer con la que trabajo es muy maja."],
              ],
            },
          ],
        },
      ],
      ...withTopics(deB1),
      readings: [
        {
          title: "Homeoffice: Fluch oder Segen?",
          text: [
            "Seit einigen Jahren arbeiten viele Menschen von zu Hause aus. Für manche ist das ein großer Vorteil, weil sie keine Zeit mehr im Stau verlieren und ihren Tag flexibler planen können.",
            "Andere finden es schwierig, Arbeit und Freizeit zu trennen. Sie sagen, dass ihnen der Kontakt mit den Kollegen fehlt und dass sie oft länger arbeiten als im Büro.",
            "Viele Firmen bieten deshalb ein Modell an, bei dem man zwei oder drei Tage pro Woche ins Büro kommt. So kann man die Vorteile beider Welten nutzen.",
          ],
          translation: [
            "Desde hace algunos años mucha gente trabaja desde casa. Para algunos es una gran ventaja, porque ya no pierden tiempo en atascos y pueden planificar su día con más flexibilidad.",
            "A otros les resulta difícil separar trabajo y tiempo libre. Dicen que echan de menos el contacto con los compañeros y que a menudo trabajan más que en la oficina.",
            "Por eso muchas empresas ofrecen un modelo en el que se va dos o tres días por semana a la oficina. Así se aprovechan las ventajas de ambos mundos.",
          ],
          glossary: [["der Stau", "el atasco"], ["trennen", "separar"], ["fehlen", "faltar / echar de menos"], ["anbieten", "ofrecer"], ["nutzen", "aprovechar"]],
          questions: [
            { q: "Welcher Vorteil wird genannt?", options: ["Mehr Gehalt", "Keine Zeit im Stau", "Mehr Kollegen"], answer: 1 },
            { q: "Welches Problem haben manche Menschen?", options: ["Arbeit und Freizeit zu trennen", "Zu wenig Arbeit", "Das Internet"], answer: 0 },
            { q: "Was bieten viele Firmen an?", options: ["Nur Homeoffice", "Ein gemischtes Modell", "Mehr Urlaub"], answer: 1 },
          ],
        },
      ],
      test: [
        { q: "Ich bleibe zu Hause, weil ich krank ___.", options: ["bin", "sein", "ist", "war ich"], answer: 0, explain: "weil → verbo al final." },
        { q: "Ich weiß nicht, ___ er morgen kommt.", options: ["dass", "ob", "wenn", "weil"], answer: 1, explain: "«si» en pregunta indirecta = ob." },
        { q: "___ ich Zeit habe, rufe ich dich an.", options: ["Wenn", "Wann", "Ob", "Als"], answer: 0 },
        { q: "Als Kind ___ ich in Madrid.", options: ["wohnte", "gewohnt", "wohne", "wohnten"], answer: 0 },
        { q: "Das ist die Frau, ___ ich gestern gesehen habe.", options: ["der", "die", "den", "dem"], answer: 1, explain: "Femenino acusativo → die." },
        { q: "Der Kollege, mit ___ ich arbeite, ist nett.", options: ["den", "der", "dem", "dessen"], answer: 2, explain: "mit + dativo masculino → dem." },
        { q: "Präteritum de «können» (ich):", options: ["konnte", "kannte", "gekonnt", "könnte"], answer: 0 },
        { q: "Es regnet. ___ gehen wir spazieren.", options: ["Obwohl", "Trotzdem", "Weil", "Dass"], answer: 1, explain: "trotzdem es adverbio: verbo en 2.ª posición." },
      ],
      resources: [
        { type: "PDF", title: "Goethe-Zertifikat B1 · Übungssatz (adultos)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf", note: "Modelo oficial completo de examen B1." },
        { type: "Web", title: "Deutsche Welle · Nicos Weg B1", url: "https://learngerman.dw.com/de/overview", note: "Curso gratuito por niveles." },
      ],
    },

    B2: {
      lessons: [
        {
          title: "La voz pasiva",
          summary: "werden + participio (y con modales).",
          blocks: [
            { type: "text", text: "La pasiva de proceso se forma con werden + participio. El agente, si aparece, va con von + dativo (o durch para medios)." },
            {
              type: "table",
              head: ["Tiempo", "Ejemplo"],
              rows: [
                ["Presente", "Das Haus wird renoviert."],
                ["Präteritum", "Das Haus wurde renoviert."],
                ["Perfekt", "Das Haus ist renoviert worden."],
                ["Con modal", "Das Haus muss renoviert werden."],
              ],
            },
            { type: "tip", text: "En Perfekt la pasiva usa «worden», no «geworden»." },
          ],
        },
        {
          title: "Konjunktiv II",
          summary: "Deseos, hipótesis y cortesía.",
          blocks: [
            { type: "text", text: "Se forma con würde + infinitivo para la mayoría de verbos. Con sein, haben y los modales se usan formas propias: wäre, hätte, könnte, müsste, dürfte, sollte." },
            {
              type: "examples",
              items: [
                ["Wenn ich mehr Zeit hätte, würde ich Japanisch lernen.", "Si tuviera más tiempo, aprendería japonés."],
                ["An deiner Stelle wäre ich vorsichtiger.", "Yo en tu lugar tendría más cuidado."],
                ["Könnten Sie mir bitte helfen?", "¿Podría ayudarme, por favor?"],
                ["Hätte ich das nur früher gewusst!", "¡Si lo hubiera sabido antes!"],
              ],
            },
            { type: "text", text: "Pasado: hätte/wäre + participio. «Wenn ich das gewusst hätte, wäre ich gekommen.» (Si lo hubiera sabido, habría venido)." },
          ],
        },
      ],
      ...withTopics(deB2),
      readings: [
        {
          title: "Künstliche Intelligenz im Alltag",
          text: [
            "Künstliche Intelligenz wird zunehmend in unserem Alltag eingesetzt – oft, ohne dass wir es bemerken. Navigations-Apps berechnen den schnellsten Weg, Übersetzungsprogramme werden immer genauer, und Streamingdienste schlagen uns Filme vor, die uns gefallen könnten.",
            "Befürworter betonen, dass dadurch viel Zeit gespart und die Lebensqualität erheblich verbessert werden könne. Kritiker hingegen warnen vor den Auswirkungen auf den Arbeitsmarkt und den Datenschutz.",
            "Die Frage ist also nicht mehr, ob KI genutzt werden sollte, sondern wie sie so reguliert werden kann, dass möglichst viele Menschen davon profitieren.",
          ],
          translation: [
            "La inteligencia artificial se utiliza cada vez más en nuestra vida diaria, a menudo sin que nos demos cuenta. Las apps de navegación calculan el camino más rápido, los traductores son cada vez más precisos y los servicios de streaming nos proponen películas que podrían gustarnos.",
            "Sus defensores subrayan que así se ahorra mucho tiempo y la calidad de vida podría mejorar considerablemente. Los críticos, en cambio, advierten de las repercusiones en el mercado laboral y la protección de datos.",
            "Así que la cuestión ya no es si la IA debería usarse, sino cómo regularla para que se beneficie el mayor número posible de personas.",
          ],
          glossary: [["einsetzen", "emplear / utilizar"], ["bemerken", "notar"], ["der Befürworter", "el defensor"], ["hingegen", "en cambio"], ["der Datenschutz", "la protección de datos"]],
          questions: [
            { q: "Was sagen die Befürworter?", options: ["KI spart Zeit", "KI ist gefährlich", "KI ist zu teuer"], answer: 0 },
            { q: "Wovor warnen die Kritiker?", options: ["Vor schlechten Filmen", "Vor Folgen für Arbeitsmarkt und Datenschutz", "Vor langsamen Apps"], answer: 1 },
            { q: "Was ist laut Text die zentrale Frage?", options: ["Ob man KI nutzen soll", "Wie man KI regulieren kann", "Wer KI erfunden hat"], answer: 1 },
          ],
        },
      ],
      test: [
        { q: "Das Problem ___ gestern gelöst.", options: ["wird", "wurde", "worden", "hat"], answer: 1, explain: "Pasiva en Präteritum: wurde + participio." },
        { q: "Der Brief ist schon geschrieben ___.", options: ["geworden", "worden", "werden", "wurde"], answer: 1 },
        { q: "Das muss sofort erledigt ___.", options: ["werden", "worden", "wird", "sein"], answer: 0 },
        { q: "Wenn ich reich ___, würde ich reisen.", options: ["bin", "wäre", "war", "würde"], answer: 1 },
        { q: "___ Sie mir bitte das Salz geben?", options: ["Können", "Könnten", "Konnten", "Gekonnt"], answer: 1, explain: "Konjunktiv II para cortesía." },
        { q: "Wenn ich das gewusst ___, wäre ich gekommen.", options: ["habe", "hatte", "hätte", "wäre"], answer: 2 },
        { q: "Sinónimo de «erheblich»:", options: ["gering", "beträchtlich", "unklar", "schnell"], answer: 1 },
        { q: "«Rechazar una propuesta» =", options: ["einen Vorschlag ablehnen", "einen Vorschlag zustimmen", "einen Vorschlag verhindern", "einen Vorschlag fördern"], answer: 0 },
      ],
      resources: [
        { type: "Web", title: "Goethe-Institut · Preparación de exámenes (A1–C2)", url: "https://www.goethe.de/en/spr/prf/vor.html", note: "Modelos oficiales B2 (descargables tras abrir la página)." },
        { type: "Web", title: "Deutsche Welle · Learn German", url: "https://learngerman.dw.com/de/overview", note: "Noticias y cursos de nivel intermedio." },
      ],
    },
  },
};
