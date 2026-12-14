import { withTopics } from "./vocabHelpers.js";
import euA1 from "./vocab/eu-A1.js";
import euA2 from "./vocab/eu-A2.js";
import euB1 from "./vocab/eu-B1.js";
import euB2 from "./vocab/eu-B2.js";

// Euskera · contenido original A1–B2. Vocabulario: [palabra, español].
const MODEL_EXAMS = {
  type: "Web",
  title: "Modelos de examen oficiales (Gobierno Vasco)",
  url: "https://www.euskadi.eus/informacion/modelos-de-examen/r61-vedexam/es/",
  note: "Tareas, audios y soluciones por nivel.",
};
const IKASBIL = {
  type: "Web",
  title: "Ikasbil (HABE)",
  url: "https://www.ikasbil.eus/",
  note: "Portal gratuito de HABE para aprender euskera por niveles.",
};

export default {
  code: "eu",
  name: "Euskera",
  native: "Euskara",
  flag: "🟥",
  speech: "eu-ES",
  theme: {
    card: "border-red-500/30 bg-gradient-to-br from-red-600/20 to-green-700/15",
    header: "bg-gradient-to-r from-red-600/20 via-green-700/10 to-transparent",
    accent: "bg-red-600",
    bar: "bg-red-500",
  },
  levels: {
    A1: {
      lessons: [
        {
          title: "Aurkezpenak: el verbo izan",
          summary: "Ser/estar (nor) y presentarse.",
          blocks: [
            { type: "text", text: "En euskera el verbo suele ir al final de la frase. El verbo izan (ser/estar) es el auxiliar de los verbos sin complemento directo (sistema NOR)." },
            {
              type: "table",
              head: ["Pronombre", "izan (presente)"],
              rows: [
                ["ni", "naiz"],
                ["zu", "zara"],
                ["hura", "da"],
                ["gu", "gara"],
                ["zuek", "zarete"],
                ["haiek", "dira"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Kaixo, ni Daniel naiz.", "Hola, yo soy Daniel."],
                ["Zer moduz? – Ondo, eskerrik asko.", "¿Qué tal? – Bien, gracias."],
                ["Nongoa zara? – Las Palmasekoa naiz.", "¿De dónde eres? – Soy de Las Palmas."],
                ["Ni ikaslea naiz eta Bilbon bizi naiz.", "Soy estudiante y vivo en Bilbao."],
              ],
            },
            { type: "tip", text: "El artículo es un sufijo: etxe → etxea (la casa), etxeak (las casas). «Bat» (un/una) va detrás: etxe bat." },
          ],
        },
        {
          title: "Non? Nora? Nondik?",
          summary: "Dónde, a dónde y de dónde.",
          blocks: [
            {
              type: "table",
              head: ["Pregunta", "Sufijo", "Ejemplo"],
              rows: [
                ["Non? (¿dónde?)", "-n / -an / -ean", "etxean, Bilbon, lanean"],
                ["Nora? (¿a dónde?)", "-ra / -era", "etxera, Bilbora, lanera"],
                ["Nondik? (¿de dónde?)", "-tik / -etik", "etxetik, Bilbotik, lanetik"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Non zaude? – Etxean nago.", "¿Dónde estás? – Estoy en casa."],
                ["Nora zoaz? – Lanera noa.", "¿A dónde vas? – Voy al trabajo."],
                ["Gu Donostiatik gatoz.", "Nosotros venimos de Donostia."],
              ],
            },
            { type: "tip", text: "egon (nago, zaude, dago…) indica dónde o cómo se está; izan, qué se es. joan (noa, zoaz, doa) = ir; etorri (nator, zatoz, dator) = venir." },
          ],
        },
      ],
      ...withTopics(euA1),
      readings: [
        {
          title: "Ni Ane naiz",
          text: [
            "Kaixo! Ni Ane naiz eta hogeita bost urte ditut. Donostiakoa naiz, baina orain Bilbon bizi naiz.",
            "Irakaslea naiz eskola batean. Asteburuetan mendira joaten naiz eta lagunekin afaltzen dut.",
            "Euskaraz, gaztelaniaz eta ingelesez hitz egiten dut. Orain italiera ikasten ari naiz!",
          ],
          translation: [
            "¡Hola! Soy Ane y tengo veinticinco años. Soy de Donostia, pero ahora vivo en Bilbao.",
            "Soy profesora en una escuela. Los fines de semana voy al monte y ceno con mis amigos.",
            "Hablo euskera, castellano e inglés. ¡Ahora estoy aprendiendo italiano!",
          ],
          glossary: [["baina", "pero"], ["orain", "ahora"], ["asteburua", "el fin de semana"], ["mendia", "el monte"], ["ikasten ari naiz", "estoy aprendiendo"]],
          questions: [
            { q: "Non bizi da Ane orain?", options: ["Donostian", "Bilbon", "Gasteizen"], answer: 1 },
            { q: "Zer da Ane?", options: ["Medikua", "Irakaslea", "Sukaldaria"], answer: 1 },
            { q: "Zer ikasten ari da orain?", options: ["Italiera", "Alemana", "Japoniera"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "Ni Daniel ___.", options: ["naiz", "da", "zara", "gara"], answer: 0 },
        { q: "Zu nongoa ___?", options: ["naiz", "zara", "dira", "da"], answer: 1 },
        { q: "Haiek ikasleak ___.", options: ["da", "gara", "dira", "zarete"], answer: 2 },
        { q: "Gu Bilbon bizi ___.", options: ["gara", "dira", "naiz", "zara"], answer: 0 },
        { q: "Nora zoaz? – ___ noa.", options: ["Etxean", "Etxera", "Etxetik", "Etxea"], answer: 1, explain: "Nora? → -ra." },
        { q: "Non dago Ane? – ___ dago.", options: ["Lanera", "Lanetik", "Lanean", "Lana"], answer: 2, explain: "Non? → -(e)an." },
        { q: "«Gracias» =", options: ["Mesedez", "Agur", "Eskerrik asko", "Kaixo"], answer: 2 },
        { q: "«Una casa» =", options: ["bat etxe", "etxe bat", "etxea bat", "etxeak"], answer: 1, explain: "«bat» va detrás del sustantivo." },
      ],
      resources: [MODEL_EXAMS, IKASBIL],
    },

    A2: {
      lessons: [
        {
          title: "El verbo ukan y el ergativo -k",
          summary: "Tener / auxiliar transitivo (NOR-NORK).",
          blocks: [
            { type: "text", text: "Con complemento directo se usa el auxiliar ukan, y el sujeto lleva la marca -k (ergativo): nik, zuk, hark, Mirenek…" },
            {
              type: "table",
              head: ["Sujeto (nork)", "Objeto singular", "Objeto plural"],
              rows: [
                ["nik", "dut", "ditut"],
                ["zuk", "duzu", "dituzu"],
                ["hark", "du", "ditu"],
                ["guk", "dugu", "ditugu"],
                ["zuek", "duzue", "dituzue"],
                ["haiek", "dute", "dituzte"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Nik kafea edaten dut goizero.", "Bebo café todas las mañanas."],
                ["Zuk autoa duzu?", "¿Tienes coche?"],
                ["Mirenek bi seme ditu.", "Miren tiene dos hijos."],
                ["Gaur liburu bat irakurri dut.", "Hoy he leído un libro."],
              ],
            },
          ],
        },
        {
          title: "El pasado: nintzen y nuen",
          summary: "Lo que pasó ayer, la semana pasada…",
          blocks: [
            { type: "text", text: "Para hechos de hoy se usa participio + presente (jan dut). Para hechos anteriores a hoy, participio + pasado (jan nuen)." },
            {
              type: "table",
              head: ["", "izan (pasado)", "ukan (pasado)"],
              rows: [
                ["ni / nik", "nintzen", "nuen"],
                ["zu / zuk", "zinen", "zenuen"],
                ["hura / hark", "zen", "zuen"],
                ["gu / guk", "ginen", "genuen"],
                ["zuek", "zineten", "zenuten"],
                ["haiek", "ziren", "zuten"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Atzo Bilbora joan nintzen.", "Ayer fui a Bilbao."],
                ["Joan den astean pizza jan genuen.", "La semana pasada comimos pizza."],
                ["Zuk filma ikusi zenuen?", "¿Viste la película?"],
                ["Atzo euria egin zuen.", "Ayer llovió."],
              ],
            },
          ],
        },
      ],
      ...withTopics(euA2),
      readings: [
        {
          title: "Asteburu bat Gasteizen",
          text: [
            "Joan den asteburuan Gasteizera joan nintzen nire lagunarekin. Larunbat goizean trena hartu genuen eta hamarretan iritsi ginen.",
            "Lehenengo, alde zaharra bisitatu genuen, eta gero pintxo batzuk jan genituen taberna txiki batean.",
            "Igandean euria egin zuen, eta horregatik museo batera joan ginen. Gauean nekatuta baina pozik itzuli ginen etxera.",
          ],
          translation: [
            "El fin de semana pasado fui a Vitoria-Gasteiz con mi amigo. El sábado por la mañana cogimos el tren y llegamos a las diez.",
            "Primero visitamos el casco viejo y después comimos unos pintxos en un bar pequeño.",
            "El domingo llovió y por eso fuimos a un museo. Por la noche volvimos a casa cansados pero contentos.",
          ],
          glossary: [["iritsi", "llegar"], ["alde zaharra", "el casco viejo"], ["horregatik", "por eso"], ["nekatuta", "cansado"], ["itzuli", "volver"]],
          questions: [
            { q: "Nora joan ziren?", options: ["Bilbora", "Gasteizera", "Donostiara"], answer: 1 },
            { q: "Zer jan zuten?", options: ["Pintxoak", "Pizza", "Arraina"], answer: 0 },
            { q: "Zergatik joan ziren museora?", options: ["Euria egin zuelako", "Doan zelako", "Nekatuta zeudelako"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "Nik kafea edaten ___.", options: ["dut", "du", "naiz", "duzu"], answer: 0 },
        { q: "___ liburu bat erosi du.", options: ["Miren", "Mirenek", "Mireni", "Mirenekin"], answer: 1, explain: "Sujeto de verbo transitivo → ergativo -k." },
        { q: "Haiek bi seme ___.", options: ["dute", "ditu", "dituzte", "dira"], answer: 2, explain: "Objeto plural, sujeto haiek → dituzte." },
        { q: "Atzo Bilbora joan ___.", options: ["naiz", "nintzen", "nuen", "dut"], answer: 1 },
        { q: "Atzo pizza jan ___.", options: ["dut", "nuen", "nintzen", "naiz"], answer: 1 },
        { q: "Gaur goizean kafea edan ___.", options: ["dut", "nuen", "naiz", "nintzen"], answer: 0, explain: "Hechos de hoy → participio + presente." },
        { q: "Zuk bihar lan egin behar ___.", options: ["zara", "duzu", "zenuen", "dut"], answer: 1 },
        { q: "«Llover» =", options: ["euria egin", "eguzkia egin", "elurra", "haizea"], answer: 0 },
      ],
      resources: [
        {
          type: "PDF",
          title: "Examen modelo de euskera A2 (tareas)",
          url: "https://www.euskadi.eus/contenidos/informacion/dic6_modelos_de_examen/es_def/adjuntos/euskara/A2/Euskara_A2_Ariketak_2b_Orig.pdf",
          note: "Gobierno Vasco · modelo oficial A2.",
        },
        MODEL_EXAMS,
        IKASBIL,
      ],
    },

    B1: {
      lessons: [
        {
          title: "NOR-NORI-NORK y gustatu",
          summary: "Dar, decir… y «me gusta».",
          blocks: [
            { type: "text", text: "Cuando hay complemento indirecto (a alguien), el auxiliar cambia: nik hari → diot. Con verbos intransitivos como gustatu se usa NOR-NORI: zait, zaizu, zaio…" },
            {
              type: "table",
              head: ["Quién → a quién", "Objeto singular", "Objeto plural"],
              rows: [
                ["nik hari", "diot", "dizkiot"],
                ["zuk hari", "diozu", "dizkiozu"],
                ["hark hari", "dio", "dizkio"],
                ["nik zuri", "dizut", "dizkizut"],
                ["hark niri", "dit", "dizkit"],
                ["zuk niri", "didazu", "dizkidazu"],
              ],
            },
            {
              type: "table",
              head: ["A quién (gustatu)", "Cosa singular", "Cosa plural"],
              rows: [
                ["niri", "zait", "zaizkit"],
                ["zuri", "zaizu", "zaizkizu"],
                ["hari", "zaio", "zaizkio"],
                ["guri", "zaigu", "zaizkigu"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Amari opari bat eman diot.", "Le he dado un regalo a mi madre."],
                ["Zer esan dizu?", "¿Qué te ha dicho?"],
                ["Kafea asko gustatzen zait.", "Me gusta mucho el café."],
                ["Mendiak gustatzen zaizkio.", "Le gustan los montes."],
              ],
            },
          ],
        },
        {
          title: "Subordinadas: -la, -lako, -nean, -teko",
          summary: "Que, porque, cuando, para.",
          blocks: [
            {
              type: "table",
              head: ["Sufijo", "Significado", "Ejemplo"],
              rows: [
                ["-(e)la", "que", "Uste dut etorriko dela."],
                ["-(e)lako", "porque", "Ez naiz joan gaixorik nagoelako."],
                ["-(e)nean", "cuando", "Etxera iristen naizenean, afaltzen dut."],
                ["-t(z)eko", "para", "Euskara ikasteko, egunero irakurtzen dut."],
                ["ba-", "si (condición)", "Denbora baduzu, etorri gurekin."],
              ],
            },
            { type: "tip", text: "El sufijo se pega al verbo conjugado: da → dela / delako / denean; naiz → naizela / naizelako / naizenean." },
          ],
        },
      ],
      ...withTopics(euB1),
      readings: [
        {
          title: "Etxetik lan egitea",
          text: [
            "Azken urteotan jende askok etxetik lan egiten du. Batzuentzat abantaila handia da, ez dutelako denborarik galtzen auto-ilaretan eta eguna errazago antolatzen dutelako.",
            "Beste batzuek, ordea, zaila ikusten dute lana eta bizitza pertsonala bereiztea. Lankideak faltan botatzen dituztela diote, eta bulegoan baino ordu gehiago egiten dituztela.",
            "Horregatik, enpresa askok eredu mistoa eskaintzen dute: astean bizpahiru egun bulegoan eta gainerakoak etxean.",
          ],
          translation: [
            "En los últimos años mucha gente trabaja desde casa. Para algunos es una gran ventaja, porque no pierden tiempo en los atascos y organizan el día más fácilmente.",
            "Otros, en cambio, ven difícil separar el trabajo y la vida personal. Dicen que echan de menos a los compañeros y que hacen más horas que en la oficina.",
            "Por eso muchas empresas ofrecen un modelo mixto: dos o tres días a la semana en la oficina y el resto en casa.",
          ],
          glossary: [["auto-ilara", "el atasco"], ["ordea", "en cambio"], ["bereiztea", "separar"], ["bizpahiru", "dos o tres"], ["gainerakoak", "los demás"]],
          questions: [
            { q: "Zein abantaila aipatzen da?", options: ["Ez dutela denborarik galtzen auto-ilaretan", "Soldata handiagoa", "Lankide gehiago"], answer: 0 },
            { q: "Zer botatzen dute faltan batzuek?", options: ["Lankideak", "Ordenagailua", "Oporrak"], answer: 0 },
            { q: "Zer eskaintzen dute enpresa askok?", options: ["Etxetik bakarrik", "Eredu mistoa", "Opor gehiago"], answer: 1 },
          ],
        },
      ],
      test: [
        { q: "Nik amari opari bat eman ___.", options: ["dut", "diot", "dio", "dizut"], answer: 1 },
        { q: "Zuk niri zer esan ___?", options: ["didazu", "diozu", "dizut", "dit"], answer: 0 },
        { q: "Kafea asko gustatzen ___.", options: ["dut", "naiz", "zait", "zaizkit"], answer: 2 },
        { q: "Mendiak gustatzen ___.", options: ["zaio", "zaizkio", "du", "ditu"], answer: 1, explain: "Cosa en plural → zaizkio." },
        { q: "Uste dut bihar etorriko ___.", options: ["da", "dela", "delako", "denean"], answer: 1 },
        { q: "Ez naiz joan gaixorik ___.", options: ["nagoela", "nagoelako", "nagoenean", "nago"], answer: 1 },
        { q: "Euskara ___, egunero irakurtzen dut.", options: ["ikasten", "ikasteko", "ikasi", "ikasiz"], answer: 1 },
        { q: "«Darse cuenta» =", options: ["konturatu", "kontatu", "kexatu", "konbentzitu"], answer: 0 },
      ],
      resources: [
        {
          type: "PDF",
          title: "Descripción del examen B1 (Gobierno Vasco)",
          url: "https://www.euskadi.eus/contenidos/informacion/dic6_modelos_de_examen/es_def/adjuntos/descripcion_pruebas/B1_Descrip_examen_v6_Orig.pdf",
          note: "Formato y competencias evaluadas en B1.",
        },
        MODEL_EXAMS,
        IKASBIL,
      ],
    },

    B2: {
      lessons: [
        {
          title: "Baldintza hipotetikoa",
          summary: "Si tuviera… / Si hubiera sabido…",
          blocks: [
            { type: "text", text: "La condición hipotética usa ba- + forma hipotética (banu, banintz) y la consecuencia una forma en -ke (nuke, nintzateke)." },
            {
              type: "table",
              head: ["", "ukan: condición", "ukan: consecuencia", "izan: condición", "izan: consecuencia"],
              rows: [
                ["ni / nik", "banu", "nuke", "banintz", "nintzateke"],
                ["zu / zuk", "bazenu", "zenuke", "bazina", "zinateke"],
                ["hura / hark", "balu", "luke", "balitz", "litzateke"],
                ["gu / guk", "bagenu", "genuke", "bagina", "ginateke"],
                ["haiek", "balute", "lukete", "balira", "lirateke"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Denbora banu, japoniera ikasiko nuke.", "Si tuviera tiempo, aprendería japonés."],
                ["Aberatsa banintz, munduan zehar bidaiatuko nuke.", "Si fuera rico, viajaría por el mundo."],
                ["Esan izan bazenit, lagunduko nizun.", "Si me lo hubieras dicho, te habría ayudado."],
              ],
            },
          ],
        },
        {
          title: "Ahalera y oraciones de relativo",
          summary: "Poder (dezaket, naiteke) y «el libro que compré».",
          blocks: [
            {
              type: "table",
              head: ["", "NOR-NORK (dezaket)", "NOR (naiteke)"],
              rows: [
                ["ni / nik", "dezaket", "naiteke"],
                ["zu / zuk", "dezakezu", "zaitezke"],
                ["hura / hark", "dezake", "daiteke"],
                ["gu / guk", "dezakegu", "gaitezke"],
                ["haiek", "dezakete", "daitezke"],
              ],
            },
            { type: "text", text: "Relativo: se añade -(e)n al verbo conjugado y la oración va delante del sustantivo: Bilbon bizi den laguna (el amigo que vive en Bilbao)." },
            {
              type: "examples",
              items: [
                ["Euskaraz hitz egin dezaket.", "Puedo hablar en euskera."],
                ["Bihar etor naiteke.", "Mañana puedo venir."],
                ["Hemen ezin da erre.", "Aquí no se puede fumar."],
                ["Atzo erosi nuen liburua oso ona da.", "El libro que compré ayer es muy bueno."],
              ],
            },
            { type: "tip", text: "Con la potencial, el verbo principal va en forma de radical: etor (no etorri), egin, ikus (no ikusi)." },
          ],
        },
      ],
      ...withTopics(euB2),
      readings: [
        {
          title: "Adimen artifiziala egunerokoan",
          text: [
            "Adimen artifiziala gero eta presenteago dago gure eguneroko bizitzan, askotan konturatu gabe. Nabigazio-aplikazioek biderik azkarrena kalkulatzen dute, itzultzaile automatikoak gero eta zehatzagoak dira, eta streaming-plataformek gustatuko zaizkigun filmak proposatzen dizkigute.",
            "Aldekoek diote horri esker denbora asko aurrezten dela eta bizi-kalitatea nabarmen hobetzen dela. Kritikoek, ordea, lan-merkatuan eta pribatutasunean izan ditzakeen ondorioez ohartarazten dute.",
            "Beraz, galdera ez da jada erabili behar den ala ez, baizik eta nola arautu ahalik eta jende gehienak onura atera dezan.",
          ],
          translation: [
            "La inteligencia artificial está cada vez más presente en nuestra vida diaria, a menudo sin darnos cuenta. Las apps de navegación calculan el camino más rápido, los traductores automáticos son cada vez más precisos y las plataformas de streaming nos proponen películas que nos van a gustar.",
            "Sus defensores dicen que gracias a ello se ahorra mucho tiempo y la calidad de vida mejora notablemente. Los críticos, en cambio, advierten de las consecuencias que puede tener en el mercado laboral y la privacidad.",
            "Por lo tanto, la pregunta ya no es si hay que usarla o no, sino cómo regularla para que se beneficie el mayor número posible de personas.",
          ],
          glossary: [["zehatza", "preciso"], ["aldekoak", "los partidarios"], ["aurreztu", "ahorrar"], ["baizik eta", "sino"], ["onura atera", "sacar provecho"]],
          questions: [
            { q: "Zer diote aldekoek?", options: ["Denbora aurrezten dela", "Arriskutsua dela", "Garestia dela"], answer: 0 },
            { q: "Zeri buruz ohartarazten dute kritikoek?", options: ["Lan-merkatuko eta pribatutasuneko ondorioez", "Film txarrez", "Aplikazio motelez"], answer: 0 },
            { q: "Zein da galdera nagusia?", options: ["Nork asmatu zuen", "Nola arautu", "Zenbat balio duen"], answer: 1 },
          ],
        },
      ],
      test: [
        { q: "Dirua ___, etxe bat erosiko nuke.", options: ["badut", "banu", "nuen", "nuke"], answer: 1 },
        { q: "Aberatsa ___, bidaiatuko nuke.", options: ["banintz", "banu", "naiz", "nintzateke"], answer: 0, explain: "aberatsa izan → izan: banintz." },
        { q: "Denbora bazenu, zer egingo ___?", options: ["zenuen", "duzu", "zenuke", "bazenu"], answer: 2 },
        { q: "Euskaraz hitz egin ___.", options: ["dezaket", "naiteke", "nezake", "dut ahal"], answer: 0 },
        { q: "Bihar etor ___.", options: ["dezaket", "naiteke", "naiz", "nintzateke"], answer: 1, explain: "etorri es intransitivo → naiteke." },
        { q: "Atzo erosi ___ liburua oso ona da.", options: ["nuela", "nuen", "nuelako", "nuenean"], answer: 1, explain: "Relativo de «nuen» = nuen." },
        { q: "Hemen ezin ___ erre.", options: ["du", "dut", "da", "naiz"], answer: 2 },
        { q: "«Aunque» =", options: ["beraz", "nahiz eta", "baldin eta", "horregatik"], answer: 1 },
      ],
      resources: [MODEL_EXAMS, IKASBIL],
    },
  },
};
