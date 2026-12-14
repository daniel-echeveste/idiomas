import { withTopics } from "./vocabHelpers.js";
import itA1 from "./vocab/it-A1.js";
import itA2 from "./vocab/it-A2.js";
import itB1 from "./vocab/it-B1.js";
import itB2 from "./vocab/it-B2.js";

// Italiano · contenido original A1–B2. Vocabulario: [palabra, español].
export default {
  code: "it",
  name: "Italiano",
  native: "Italiano",
  flag: "🇮🇹",
  speech: "it-IT",
  theme: {
    card: "border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-rose-500/10",
    header: "bg-gradient-to-r from-emerald-500/15 via-white/5 to-rose-500/10",
    accent: "bg-emerald-600",
    bar: "bg-emerald-500",
  },
  levels: {
    A1: {
      lessons: [
        {
          title: "Essere, avere y presentarse",
          summary: "Los dos verbos clave y los saludos.",
          blocks: [
            {
              type: "table",
              head: ["Pronombre", "essere (ser/estar)", "avere (tener/haber)", "chiamarsi"],
              rows: [
                ["io", "sono", "ho", "mi chiamo"],
                ["tu", "sei", "hai", "ti chiami"],
                ["lui / lei / Lei", "è", "ha", "si chiama"],
                ["noi", "siamo", "abbiamo", "ci chiamiamo"],
                ["voi", "siete", "avete", "vi chiamate"],
                ["loro", "sono", "hanno", "si chiamano"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Ciao, mi chiamo Daniel. E tu?", "Hola, me llamo Daniel. ¿Y tú?"],
                ["Sono spagnolo, di Las Palmas.", "Soy español, de Las Palmas."],
                ["Ho trent'anni.", "Tengo treinta años."],
                ["Piacere! Come stai? – Bene, grazie.", "¡Encantado! ¿Cómo estás? – Bien, gracias."],
              ],
            },
            { type: "tip", text: "La «h» de ho, hai, ha, hanno no se pronuncia: sirve para distinguirlos de o, ai, a, anno." },
          ],
        },
        {
          title: "Artículos y presente regular",
          summary: "il, lo, la, l' y los verbos en -are, -ere, -ire.",
          blocks: [
            {
              type: "table",
              head: ["", "Singular", "Plural", "Cuándo"],
              rows: [
                ["Masc.", "il", "i", "il libro → i libri"],
                ["Masc.", "lo", "gli", "s+consonante, z, gn, ps: lo zaino → gli zaini"],
                ["Masc./Fem.", "l'", "gli / le", "ante vocal: l'amico → gli amici"],
                ["Fem.", "la", "le", "la casa → le case"],
              ],
            },
            {
              type: "table",
              head: ["", "parlare", "prendere", "dormire"],
              rows: [
                ["io", "parlo", "prendo", "dormo"],
                ["tu", "parli", "prendi", "dormi"],
                ["lui/lei", "parla", "prende", "dorme"],
                ["noi", "parliamo", "prendiamo", "dormiamo"],
                ["voi", "parlate", "prendete", "dormite"],
                ["loro", "parlano", "prendono", "dormono"],
              ],
            },
            { type: "tip", text: "Ojo, falso amigo: «burro» es mantequilla y «salire» es subir." },
          ],
        },
      ],
      ...withTopics(itA1),
      readings: [
        {
          title: "Mi presento",
          text: [
            "Ciao! Mi chiamo Giulia e ho venticinque anni. Sono di Napoli, ma adesso abito a Milano con due amiche.",
            "Lavoro in un negozio di vestiti in centro. La mattina prendo sempre un cappuccino al bar vicino a casa.",
            "Nel tempo libero leggo, vado in palestra e studio lo spagnolo. Mi piace molto viaggiare!",
          ],
          translation: [
            "¡Hola! Me llamo Giulia y tengo veinticinco años. Soy de Nápoles, pero ahora vivo en Milán con dos amigas.",
            "Trabajo en una tienda de ropa en el centro. Por la mañana siempre me tomo un capuchino en el bar cerca de casa.",
            "En mi tiempo libre leo, voy al gimnasio y estudio español. ¡Me gusta mucho viajar!",
          ],
          glossary: [["adesso", "ahora"], ["il negozio", "la tienda"], ["i vestiti", "la ropa"], ["la palestra", "el gimnasio"], ["mi piace", "me gusta"]],
          questions: [
            { q: "Di dov'è Giulia?", options: ["Di Milano", "Di Napoli", "Di Roma"], answer: 1 },
            { q: "Dove lavora?", options: ["In un bar", "In una scuola", "In un negozio di vestiti"], answer: 2 },
            { q: "Che cosa studia?", options: ["Lo spagnolo", "L'inglese", "Il tedesco"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "Io ___ italiano.", options: ["sono", "sei", "è", "siamo"], answer: 0 },
        { q: "Loro ___ due figli.", options: ["ha", "hanno", "avete", "abbiamo"], answer: 1 },
        { q: "___ zaino", options: ["il", "lo", "la", "l'"], answer: 1, explain: "Ante z → lo." },
        { q: "Plural de «l'amico»:", options: ["i amici", "gli amici", "le amiche", "li amici"], answer: 1 },
        { q: "Noi ___ italiano.", options: ["parlo", "parlate", "parliamo", "parlano"], answer: 2 },
        { q: "Tu ___ il treno?", options: ["prendo", "prendi", "prende", "prendete"], answer: 1 },
        { q: "«Burro» significa…", options: ["burro (animal)", "mantequilla", "tonto", "queso"], answer: 1 },
        { q: "Come ti ___?", options: ["chiamo", "chiami", "chiama", "chiamate"], answer: 1 },
      ],
      resources: [
        { type: "PDF", title: "Contenidos del nivel A1 (Istituto Italiano di Cultura)", url: "https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-A1.pdf", note: "Temario oficial de gramática y funciones." },
        { type: "PDF", title: "CELI Impatto (A1) · Descripción del examen", url: "https://www.unistrapg.it/sites/default/files/docs/certificazioni/celi-i-a1-descrizione-esame.pdf", note: "Università per Stranieri di Perugia." },
      ],
    },

    A2: {
      lessons: [
        {
          title: "Passato prossimo",
          summary: "avere/essere + participio.",
          blocks: [
            { type: "text", text: "Se forma con avere o essere en presente + participio pasado. Con essere, el participio concuerda con el sujeto." },
            {
              type: "table",
              head: ["Infinitivo", "Participio", "Auxiliar"],
              rows: [
                ["mangiare", "mangiato", "avere"],
                ["vedere", "visto", "avere"],
                ["fare", "fatto", "avere"],
                ["andare", "andato/a", "essere"],
                ["venire", "venuto/a", "essere"],
                ["uscire", "uscito/a", "essere"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Ieri ho mangiato la pizza.", "Ayer comí pizza."],
                ["Maria è andata a Roma.", "María fue a Roma."],
                ["Siamo usciti tardi.", "Salimos tarde."],
                ["Hai visto il film?", "¿Has visto la película?"],
              ],
            },
          ],
        },
        {
          title: "Preposizioni articolate",
          summary: "di + il = del, a + la = alla…",
          blocks: [
            {
              type: "table",
              head: ["", "il", "lo", "la", "l'", "i", "gli", "le"],
              rows: [
                ["di", "del", "dello", "della", "dell'", "dei", "degli", "delle"],
                ["a", "al", "allo", "alla", "all'", "ai", "agli", "alle"],
                ["da", "dal", "dallo", "dalla", "dall'", "dai", "dagli", "dalle"],
                ["in", "nel", "nello", "nella", "nell'", "nei", "negli", "nelle"],
                ["su", "sul", "sullo", "sulla", "sull'", "sui", "sugli", "sulle"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Vado al cinema.", "Voy al cine."],
                ["Il libro è sul tavolo.", "El libro está sobre la mesa."],
                ["Torno dall'ufficio alle sei.", "Vuelvo de la oficina a las seis."],
              ],
            },
            { type: "tip", text: "«Andare da» + persona = ir a casa de / a la consulta de: «Vado dal medico»." },
          ],
        },
      ],
      ...withTopics(itA2),
      readings: [
        {
          title: "Un weekend a Firenze",
          text: [
            "Lo scorso fine settimana sono andato a Firenze con mia sorella. Siamo partiti sabato mattina in treno e siamo arrivati verso le dieci.",
            "Prima abbiamo visitato il Duomo e poi abbiamo fatto una passeggiata fino a Ponte Vecchio. A pranzo abbiamo mangiato una bistecca alla fiorentina buonissima.",
            "Domenica purtroppo ha piovuto, così siamo andati agli Uffizi. È stato un viaggio breve ma bellissimo!",
          ],
          translation: [
            "El fin de semana pasado fui a Florencia con mi hermana. Salimos el sábado por la mañana en tren y llegamos hacia las diez.",
            "Primero visitamos la catedral y luego dimos un paseo hasta el Ponte Vecchio. Para comer tomamos un chuletón a la florentina buenísimo.",
            "El domingo, por desgracia, llovió, así que fuimos a los Uffizi. ¡Fue un viaje corto pero precioso!",
          ],
          glossary: [["scorso", "pasado"], ["partire", "salir (de viaje)"], ["la passeggiata", "el paseo"], ["purtroppo", "por desgracia"], ["così", "así que"]],
          questions: [
            { q: "Con chi è andato a Firenze?", options: ["Con un amico", "Con sua sorella", "Da solo"], answer: 1 },
            { q: "Che cosa hanno mangiato?", options: ["La pizza", "Una bistecca", "Il pesce"], answer: 1 },
            { q: "Perché sono andati agli Uffizi?", options: ["Perché pioveva", "Perché era gratis", "Perché erano stanchi"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "Ieri ___ andata al cinema.", options: ["ho", "sono", "è", "ha"], answer: 1 },
        { q: "Abbiamo ___ un film bellissimo.", options: ["visto", "veduto", "vista", "vedere"], answer: 0 },
        { q: "Le ragazze sono ___ tardi.", options: ["uscito", "uscita", "usciti", "uscite"], answer: 3, explain: "Con essere concuerda: femenino plural." },
        { q: "Vado ___ medico.", options: ["al", "dal", "nel", "sul"], answer: 1 },
        { q: "Il gatto è ___ tavolo.", options: ["sul", "sullo", "sulla", "sui"], answer: 0 },
        { q: "Abito ___ Spagna.", options: ["a", "in", "nella", "alla"], answer: 1, explain: "Países sin artículo: in Spagna." },
        { q: "Domani ___ lavorare.", options: ["devo", "dovo", "devi", "deve"], answer: 0 },
        { q: "«La cuenta, por favor» =", options: ["Il conto, per favore.", "La conta, per favore.", "Il cuento, per favore.", "La cuenta, prego."], answer: 0 },
      ],
      resources: [
        { type: "PDF", title: "Contenidos del nivel A2 (Istituto Italiano di Cultura)", url: "https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-A2.pdf", note: "Temario oficial del nivel." },
        { type: "PDF", title: "CELI 1 (A2) · Descripción del examen", url: "https://www.unistrapg.it/sites/default/files/docs/certificazioni/celi-i-a2-descrizione-esame.pdf", note: "Università per Stranieri di Perugia." },
      ],
    },

    B1: {
      lessons: [
        {
          title: "Imperfetto vs passato prossimo",
          summary: "Descripciones y hábitos frente a acciones puntuales.",
          blocks: [
            { type: "text", text: "El imperfetto describe situaciones, hábitos y acciones en curso en el pasado. El passato prossimo cuenta acciones concretas y terminadas." },
            {
              type: "table",
              head: ["", "parlare", "essere", "fare"],
              rows: [
                ["io", "parlavo", "ero", "facevo"],
                ["tu", "parlavi", "eri", "facevi"],
                ["lui/lei", "parlava", "era", "faceva"],
                ["noi", "parlavamo", "eravamo", "facevamo"],
                ["voi", "parlavate", "eravate", "facevate"],
                ["loro", "parlavano", "erano", "facevano"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Da bambino andavo sempre al mare.", "De niño siempre iba a la playa."],
                ["Mentre cucinavo, è arrivato Marco.", "Mientras cocinaba, llegó Marco."],
                ["Era una bella giornata e c'era il sole.", "Era un día bonito y hacía sol."],
              ],
            },
          ],
        },
        {
          title: "Futuro, condizionale y pronombres combinados",
          summary: "parlerò, parlerei y «te lo dico».",
          blocks: [
            {
              type: "table",
              head: ["", "Futuro", "Condizionale"],
              rows: [
                ["io", "parlerò", "parlerei"],
                ["tu", "parlerai", "parleresti"],
                ["lui/lei", "parlerà", "parlerebbe"],
                ["noi", "parleremo", "parleremmo"],
                ["voi", "parlerete", "parlereste"],
                ["loro", "parleranno", "parlerebbero"],
              ],
            },
            { type: "text", text: "Pronombres combinados: el indirecto cambia la -i por -e y va delante: mi+lo = me lo, ti+la = te la, gli/le+lo = glielo." },
            {
              type: "examples",
              items: [
                ["Domani ti chiamerò.", "Mañana te llamaré."],
                ["Vorrei un caffè, per favore.", "Querría un café, por favor."],
                ["Il libro? Te lo presto volentieri.", "¿El libro? Te lo presto con gusto."],
                ["Le chiavi? Gliele ho già date.", "¿Las llaves? Ya se las he dado."],
              ],
            },
          ],
        },
      ],
      ...withTopics(itB1),
      readings: [
        {
          title: "Lo smart working",
          text: [
            "Negli ultimi anni molte persone hanno cominciato a lavorare da casa. Per alcuni è un grande vantaggio: non perdono più tempo nel traffico e possono organizzare la giornata in modo più flessibile.",
            "Altri, invece, trovano difficile separare il lavoro dalla vita privata. Dicono che gli mancano i colleghi e che spesso lavorano più ore che in ufficio.",
            "Per questo molte aziende propongono un modello misto: due o tre giorni in ufficio e il resto a casa. Secondo molti esperti, sarebbe la soluzione migliore.",
          ],
          translation: [
            "En los últimos años mucha gente ha empezado a trabajar desde casa. Para algunos es una gran ventaja: ya no pierden tiempo en el tráfico y pueden organizar el día de forma más flexible.",
            "Otros, en cambio, encuentran difícil separar el trabajo de la vida privada. Dicen que echan de menos a los compañeros y que a menudo trabajan más horas que en la oficina.",
            "Por eso muchas empresas proponen un modelo mixto: dos o tres días en la oficina y el resto en casa. Según muchos expertos, sería la mejor solución.",
          ],
          glossary: [["invece", "en cambio"], ["mancare", "faltar / echar de menos"], ["l'azienda", "la empresa"], ["misto", "mixto"], ["secondo", "según"]],
          questions: [
            { q: "Qual è un vantaggio dello smart working?", options: ["Più stipendio", "Niente traffico", "Più colleghi"], answer: 1 },
            { q: "Che cosa manca ad alcune persone?", options: ["I colleghi", "Il computer", "Il tempo libero"], answer: 0 },
            { q: "Che cosa propongono le aziende?", options: ["Solo ufficio", "Un modello misto", "Più ferie"], answer: 1 },
          ],
        },
      ],
      test: [
        { q: "Da piccolo ___ sempre con mio nonno.", options: ["ho giocato", "giocavo", "giocherò", "giocai"], answer: 1, explain: "Hábito en el pasado → imperfetto." },
        { q: "Mentre ___, è suonato il telefono.", options: ["ho dormito", "dormivo", "dormirò", "dorma"], answer: 1 },
        { q: "L'anno prossimo ___ in Italia.", options: ["vado", "andrò", "andrei", "andavo"], answer: 1 },
        { q: "___ un bicchiere d'acqua, per favore.", options: ["Voglio", "Vorrei", "Volevo io", "Vorrò"], answer: 1, explain: "Condizionale de cortesía." },
        { q: "Il libro? ___ presto domani.", options: ["Ti lo", "Te lo", "Lo te", "Te ne"], answer: 1 },
        { q: "Le chiavi a Marco? ___ ho date.", options: ["Gli le", "Gliele", "Le gli", "Glieli"], answer: 1 },
        { q: "«Merece la pena» =", options: ["Ne vale la pena", "Vale la pena di", "È una pena", "Fa pena"], answer: 0 },
        { q: "«Darse cuenta» =", options: ["rendersi conto / accorgersi", "dare conto", "contarsi", "realizzare"], answer: 0 },
      ],
      resources: [
        { type: "PDF", title: "Contenidos del nivel B1 (Istituto Italiano di Cultura)", url: "https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-B1.pdf", note: "Temario oficial del nivel." },
        { type: "PDF", title: "CELI 2 (B1) · Descripción del examen", url: "https://www.unistrapg.it/sites/default/files/docs/certificazioni/celi-i-b1-descrizione-esame.pdf", note: "Università per Stranieri di Perugia." },
      ],
    },

    B2: {
      lessons: [
        {
          title: "Congiuntivo presente e imperfetto",
          summary: "Opinión, deseo, duda y emoción.",
          blocks: [
            { type: "text", text: "Se usa tras verbos de opinión (penso che), deseo (voglio che), duda, emoción y expresiones impersonales (è importante che), y tras conjunciones como benché, affinché, prima che, a meno che." },
            {
              type: "table",
              head: ["", "essere (pres.)", "avere (pres.)", "parlare (pres.)", "essere (imperf.)"],
              rows: [
                ["io", "sia", "abbia", "parli", "fossi"],
                ["tu", "sia", "abbia", "parli", "fossi"],
                ["lui/lei", "sia", "abbia", "parli", "fosse"],
                ["noi", "siamo", "abbiamo", "parliamo", "fossimo"],
                ["voi", "siate", "abbiate", "parliate", "foste"],
                ["loro", "siano", "abbiano", "parlino", "fossero"],
              ],
            },
            {
              type: "examples",
              items: [
                ["Penso che sia una buona idea.", "Creo que es una buena idea."],
                ["Voglio che tu venga con me.", "Quiero que vengas conmigo."],
                ["Benché fosse stanco, ha continuato a lavorare.", "Aunque estaba cansado, siguió trabajando."],
              ],
            },
            { type: "tip", text: "Al contrario que en español, «penso che» va con congiuntivo: «Penso che sia vero» (Creo que es verdad)." },
          ],
        },
        {
          title: "Periodo ipotetico",
          summary: "Si tuviera… / Si hubiera tenido…",
          blocks: [
            {
              type: "table",
              head: ["Tipo", "Condición (se…)", "Consecuencia"],
              rows: [
                ["Real", "Se piove,", "resto a casa."],
                ["Posible", "Se avessi tempo,", "viaggerei di più."],
                ["Imposible (pasado)", "Se avessi studiato,", "avrei passato l'esame."],
              ],
            },
            {
              type: "examples",
              items: [
                ["Se fossi in te, accetterei l'offerta.", "Yo en tu lugar aceptaría la oferta."],
                ["Se me l'avessi detto, ti avrei aiutato.", "Si me lo hubieras dicho, te habría ayudado."],
              ],
            },
            { type: "tip", text: "Nunca condizionale después de «se»: ✗ «se avrei» → ✓ «se avessi»." },
          ],
        },
      ],
      ...withTopics(itB2),
      readings: [
        {
          title: "L'intelligenza artificiale nella vita quotidiana",
          text: [
            "L'intelligenza artificiale è sempre più presente nella nostra vita quotidiana, spesso senza che ce ne accorgiamo. Le app di navigazione calcolano il percorso più veloce, i traduttori automatici diventano sempre più precisi e le piattaforme di streaming ci suggeriscono film che potrebbero piacerci.",
            "I sostenitori sottolineano che in questo modo si risparmia molto tempo e si migliora la qualità della vita. I critici, invece, temono che possa avere conseguenze negative sul mercato del lavoro e sulla privacy.",
            "La domanda, quindi, non è più se usarla, ma come regolarla affinché ne possa beneficiare il maggior numero possibile di persone.",
          ],
          translation: [
            "La inteligencia artificial está cada vez más presente en nuestra vida cotidiana, a menudo sin que nos demos cuenta. Las apps de navegación calculan la ruta más rápida, los traductores automáticos son cada vez más precisos y las plataformas de streaming nos sugieren películas que podrían gustarnos.",
            "Sus defensores subrayan que así se ahorra mucho tiempo y se mejora la calidad de vida. Los críticos, en cambio, temen que pueda tener consecuencias negativas en el mercado laboral y en la privacidad.",
            "Así que la pregunta ya no es si usarla, sino cómo regularla para que se beneficie de ella el mayor número posible de personas.",
          ],
          glossary: [["accorgersi", "darse cuenta"], ["il percorso", "la ruta"], ["il sostenitore", "el defensor"], ["temere", "temer"], ["affinché", "para que"]],
          questions: [
            { q: "Che cosa dicono i sostenitori?", options: ["Che si risparmia tempo", "Che è pericolosa", "Che è costosa"], answer: 0 },
            { q: "Che cosa temono i critici?", options: ["Film brutti", "Conseguenze su lavoro e privacy", "App lente"], answer: 1 },
            { q: "Perché si usa il congiuntivo dopo «affinché»?", options: ["È una congiunzione di fine", "È un verbo di opinione", "Non si usa"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "Penso che Marco ___ ragione.", options: ["ha", "abbia", "avrebbe", "avere"], answer: 1 },
        { q: "È importante che voi ___ in orario.", options: ["arrivate", "arriviate", "arrivereste", "arrivaste"], answer: 1 },
        { q: "Se ___ ricco, comprerei una casa al mare.", options: ["sarei", "fossi", "ero", "sia"], answer: 1 },
        { q: "Se avessi studiato, ___ l'esame.", options: ["passerei", "avrei passato", "ho passato", "passavo"], answer: 1 },
        { q: "Benché ___ tardi, siamo usciti.", options: ["era", "fosse", "sarebbe", "è"], answer: 1 },
        { q: "Vorrei che tu ___ con noi.", options: ["vieni", "venga", "venissi", "verrai"], answer: 2, explain: "Condizionale en la principal → congiuntivo imperfetto." },
        { q: "Sinónimo de «notevole»:", options: ["considerevole", "piccolo", "noioso", "nascosto"], answer: 0 },
        { q: "«A pesar de la lluvia» =", options: ["Nonostante la pioggia", "Malgrado che la pioggia", "Benché la pioggia", "Anche la pioggia"], answer: 0 },
      ],
      resources: [
        { type: "PDF", title: "Contenidos del nivel B2 (Istituto Italiano di Cultura)", url: "https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-livello-B2.pdf", note: "Temario oficial del nivel." },
        { type: "PDF", title: "CILS · Instrucciones de las pruebas", url: "https://cils.unistrasi.it/public/articoli/28/Istruzioni%20svolgimento%20prove.pdf", note: "Università per Stranieri di Siena (todos los niveles)." },
      ],
    },
  },
};
