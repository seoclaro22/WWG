// Paginas de festival: /mallorca/elrow y /mallorca/danzu.
//
// La gente busca estas fiestas por su nombre, no por genero ni por sala, y no
// tienen ficha de club porque ocurren en un recinto alquilado. El texto esta
// investigado a mano: al anunciarse una edicion nueva hay que actualizarlo.
import { routing } from '@/i18n/routing'

export type FestivalDate = { inicio: string; fin: string; nombre: string; horas?: string; artistas?: string[] }

type Copy = {
  titulo: string
  descripcion: string
  intro: string
  secciones: { titulo: string; texto: string }[]
  faqs: { q: string; a: string }[]
  fuentes: string
}

export type Festival = {
  slug: string
  nombre: string
  web: string
  // El fin es el instante en que la fecha deja de mostrarse como proxima.
  fechas: FestivalDate[]
  djs: string[]
  copy: Record<string, Copy>
}

const FESTIVALES: Record<string, Festival[]> = {
  Mallorca: [
    {
      slug: 'elrow',
      nombre: 'elrow',
      web: 'https://elrow.com',
      fechas: [],
      djs: ['kiko-fernandez', 'manu-sanchez', 'pijama-bros', 'bastian-bux', 'wade'],
      copy: {
        es: {
          titulo: 'elrow Mallorca 2027: qué se sabe y cómo fue 2026',
          descripcion: 'elrow Mallorca: fecha de 2027, cómo fue la edición de 2026 en Son Fusteret, cartel, escenarios, precio de la entrada y cómo llegar en autobús.',
          intro: 'elrow es una fiesta de día con decorados gigantes, actores, confeti y mucho house, tech house y techno. En Mallorca se celebra en Son Fusteret, el recinto al aire libre del norte de Palma. La última edición fue el sábado 29 de agosto de 2026. La de 2027 todavía no tiene fecha oficial: a cierre de esta página, la web de elrow no anuncia ningún evento en la isla.',
          secciones: [
            { titulo: 'Cómo fue elrow Mallorca 2026', texto: 'Se llamó elrow XXL Winamax Mallorca y duró doce horas, de 12:00 a 00:00. Hubo cuatro escenarios: Hallucinarium XXL, Industry City, Pink Cathedral y The Jail. Según la crónica de Casino Noticias, reunió a cerca de 20.000 personas. En ediciones anteriores, elrow ya había pasado por el mismo recinto, como en septiembre de 2019, con la temática Sambódromo do Brasil y todo vendido.' },
            { titulo: 'El cartel de 2026', texto: 'Marco Carola y Adam Beyer encabezaron el escenario principal, junto a Hot Since 82, Ben Sims, Adiel b2b Quest, Grace Dahl, Chlär y De La Swing. En Industry City estuvieron Marrøn, Teedee, Frank Storm, Kiko Fernández y Manu Sánchez. La isla tuvo su hueco con Jaume Colombàs, Pep Vanrell, Peptronik, Pijama Bros, Lucía Sholtus y Tormenta Balear.' },
            { titulo: 'Cuánto cuesta la entrada', texto: 'En 2026 las webs de venta la anunciaban entre 44 y 50 €, según la tanda. No hay precio para 2027. Compra solo a través de la web de elrow o del vendedor que enlace desde allí, porque con el evento sin anunciar cualquier entrada de 2027 que veas a la venta es sospechosa.' },
            { titulo: 'Cómo llegar a Son Fusteret', texto: 'El recinto está en Camí Vell de Bunyola, al norte de Palma. La línea 10 de la EMT para en Son Fusteret, a unos 12 minutos de Plaça d’Espanya. En 2026 la EMT reforzó esa línea para el festival, a la ida desde Sindicat y a la vuelta hasta las 03:00. De madrugada, los viernes y sábados pasa también la N3, una vez por hora. Hay zonas de aparcamiento, pero la salida se atasca.' },
            { titulo: 'Consejos para ir', texto: 'Son muchas horas al sol en agosto: gorra, crema y agua antes que nada. Llega pronto si quieres ver los decorados sin agobios. Fija un punto de encuentro, porque con miles de personas el móvil falla. Y si quieres seguir después, en 2026 Overclub hizo una fiesta posterior a partir de medianoche.' },
          ],
          faqs: [
            { q: '¿Cuándo es elrow Mallorca 2027?', a: 'Aún no hay fecha oficial. La edición de 2026 fue el 29 de agosto, el último sábado del mes. Consulta la web de elrow para el anuncio.' },
            { q: '¿Dónde se celebra elrow en Mallorca?', a: 'En Son Fusteret, un recinto al aire libre en Camí Vell de Bunyola, en el norte de Palma.' },
            { q: '¿Qué música suena en elrow?', a: 'Sobre todo house, tech house y techno. En 2026 hubo cuatro escenarios.' },
            { q: '¿Cuánto dura?', a: 'En 2026 duró doce horas, de las 12:00 del mediodía a la medianoche.' },
            { q: '¿De dónde viene elrow?', a: 'Nació en 2010 en Viladecans, junto a Barcelona, de la mano de la familia Arnau. El nombre viene de su club, Row14.' },
            { q: '¿Hay fiesta después de elrow?', a: 'En 2026 sí: Overclub, en el polígono de Son Rossinyol, abrió con una fiesta posterior al festival.' },
          ],
          fuentes: 'Página revisada en enero de 2027. Fuentes: elrow.com, Casino Noticias, Mallorca Music Magazine, Disfrutalia, Entrees, mallorca.com, Son Fusteret, Ibiza Spotlight y agenda de Where We Go.',
        },
        en: {
          titulo: 'elrow Mallorca 2027: What We Know and How 2026 Went',
          descripcion: 'elrow Mallorca: the 2027 date, how the 2026 edition at Son Fusteret went, line-up, stages, ticket price and how to get there by bus.',
          intro: 'elrow is a daytime party with giant sets, performers, confetti and plenty of house, tech house and techno. In Mallorca it takes place at Son Fusteret, the open-air venue in the north of Palma. The last edition was on Saturday 29 August 2026. There is no official date for 2027 yet: at the time of writing, elrow’s website lists no event on the island.',
          secciones: [
            { titulo: 'How elrow Mallorca 2026 went', texto: 'It was called elrow XXL Winamax Mallorca and lasted twelve hours, from noon to midnight. There were four stages: Hallucinarium XXL, Industry City, Pink Cathedral and The Jail. According to Casino Noticias, close to 20,000 people attended. elrow had been to the same venue before, for instance in September 2019 with a sold-out Sambódromo do Brasil edition.' },
            { titulo: 'The 2026 line-up', texto: 'Marco Carola and Adam Beyer topped the main stage, with Hot Since 82, Ben Sims, Adiel b2b Quest, Grace Dahl, Chlär and De La Swing. Industry City had Marrøn, Teedee, Frank Storm, Kiko Fernández and Manu Sánchez. The island was represented by Jaume Colombàs, Pep Vanrell, Peptronik, Pijama Bros, Lucía Sholtus and Tormenta Balear.' },
            { titulo: 'How much tickets cost', texto: 'In 2026 ticket sites advertised it at between €44 and €50, depending on the release. There is no price for 2027. Buy only through elrow’s website or the seller it links to: while the event is unannounced, any 2027 ticket you see on sale is suspicious.' },
            { titulo: 'How to get to Son Fusteret', texto: 'The venue is on Camí Vell de Bunyola, in the north of Palma. EMT line 10 stops at Son Fusteret, about 12 minutes from Plaça d’Espanya. In 2026 EMT added buses on that line for the festival, from Sindicat on the way there and until 3am on the way back. Late at night on Fridays and Saturdays the N3 also stops there, once an hour. There is parking, but leaving takes time.' },
            { titulo: 'Tips for going', texto: 'It means many hours in the August sun: cap, sunscreen and water come first. Arrive early if you want to see the sets without the crowds. Agree on a meeting point, because phones struggle with thousands of people around. And if you want to carry on, in 2026 Overclub ran an afterparty from midnight.' },
          ],
          faqs: [
            { q: 'When is elrow Mallorca 2027?', a: 'There is no official date yet. The 2026 edition was on 29 August, the last Saturday of the month. Check elrow’s website for the announcement.' },
            { q: 'Where is elrow held in Mallorca?', a: 'At Son Fusteret, an open-air venue on Camí Vell de Bunyola, in the north of Palma.' },
            { q: 'What music does elrow play?', a: 'Mostly house, tech house and techno. In 2026 there were four stages.' },
            { q: 'How long does it last?', a: 'In 2026 it lasted twelve hours, from noon to midnight.' },
            { q: 'Where does elrow come from?', a: 'It was born in 2010 in Viladecans, next to Barcelona, created by the Arnau family. The name comes from their club, Row14.' },
            { q: 'Is there an elrow afterparty?', a: 'There was in 2026: Overclub, in the Son Rossinyol industrial estate, opened with a party after the festival.' },
          ],
          fuentes: 'Page reviewed in January 2027. Sources: elrow.com, Casino Noticias, Mallorca Music Magazine, Disfrutalia, Entrees, mallorca.com, Son Fusteret, Ibiza Spotlight and Where We Go listings.',
        },
        de: {
          titulo: 'elrow Mallorca 2027: Stand der Dinge und Rückblick',
          descripcion: 'elrow Mallorca: Termin 2027, Rückblick auf die Ausgabe 2026 in Son Fusteret, Line-up, Bühnen, Ticketpreis und Anfahrt mit dem Bus.',
          intro: 'elrow ist eine Party am Tag mit riesigen Kulissen, Darstellern, Konfetti und viel House, Tech House und Techno. Auf Mallorca findet sie in Son Fusteret statt, dem Open-Air-Gelände im Norden von Palma. Die letzte Ausgabe war am Samstag, 29. August 2026. Für 2027 gibt es noch keinen offiziellen Termin: Bei Redaktionsschluss führte die Website von elrow keine Veranstaltung auf der Insel.',
          secciones: [
            { titulo: 'So war elrow Mallorca 2026', texto: 'Die Party hieß elrow XXL Winamax Mallorca und dauerte zwölf Stunden, von 12 Uhr bis Mitternacht. Es gab vier Bühnen: Hallucinarium XXL, Industry City, Pink Cathedral und The Jail. Laut Casino Noticias kamen knapp 20.000 Menschen. elrow war schon früher auf dem Gelände, etwa im September 2019 mit der ausverkauften Ausgabe Sambódromo do Brasil.' },
            { titulo: 'Das Line-up 2026', texto: 'Marco Carola und Adam Beyer führten die Hauptbühne an, dazu Hot Since 82, Ben Sims, Adiel b2b Quest, Grace Dahl, Chlär und De La Swing. In Industry City spielten Marrøn, Teedee, Frank Storm, Kiko Fernández und Manu Sánchez. Von der Insel waren Jaume Colombàs, Pep Vanrell, Peptronik, Pijama Bros, Lucía Sholtus und Tormenta Balear dabei.' },
            { titulo: 'Was das Ticket kostet', texto: '2026 lag der Preis auf den Ticketseiten je nach Stufe zwischen 44 und 50 €. Für 2027 gibt es noch keinen. Nur über die Website von elrow oder den dort verlinkten Anbieter kaufen: Solange nichts angekündigt ist, sind angebotene Tickets für 2027 verdächtig.' },
            { titulo: 'Anfahrt nach Son Fusteret', texto: 'Das Gelände liegt am Camí Vell de Bunyola im Norden von Palma. Die Linie 10 der EMT hält in Son Fusteret, rund 12 Minuten von der Plaça d’Espanya. 2026 setzte die EMT zum Festival zusätzliche Busse ein, hin ab Sindicat und zurück bis 3 Uhr. In den Nächten auf Samstag und Sonntag hält dort auch die N3, einmal pro Stunde. Parkflächen gibt es, die Ausfahrt dauert aber.' },
            { titulo: 'Tipps für den Besuch', texto: 'Das sind viele Stunden in der Augustsonne: Kappe, Sonnencreme und Wasser gehen vor. Früh kommen, um die Kulissen ohne Gedränge zu sehen. Einen Treffpunkt ausmachen, denn bei Tausenden Menschen streikt das Handynetz. Und wer weiterfeiern will: 2026 gab es ab Mitternacht eine Afterparty im Overclub.' },
          ],
          faqs: [
            { q: 'Wann ist elrow Mallorca 2027?', a: 'Es gibt noch keinen offiziellen Termin. Die Ausgabe 2026 war am 29. August, dem letzten Samstag des Monats. Die Ankündigung kommt über die Website von elrow.' },
            { q: 'Wo findet elrow auf Mallorca statt?', a: 'In Son Fusteret, einem Open-Air-Gelände am Camí Vell de Bunyola im Norden von Palma.' },
            { q: 'Welche Musik läuft bei elrow?', a: 'Vor allem House, Tech House und Techno. 2026 gab es vier Bühnen.' },
            { q: 'Wie lange dauert elrow?', a: '2026 waren es zwölf Stunden, von 12 Uhr mittags bis Mitternacht.' },
            { q: 'Woher kommt elrow?', a: 'elrow entstand 2010 in Viladecans bei Barcelona und geht auf die Familie Arnau zurück. Der Name kommt von ihrem Club Row14.' },
            { q: 'Gibt es eine Afterparty?', a: '2026 ja: Overclub im Gewerbegebiet Son Rossinyol öffnete nach dem Festival mit einer eigenen Party.' },
          ],
          fuentes: 'Seite zuletzt geprüft im Januar 2027. Quellen: elrow.com, Casino Noticias, Mallorca Music Magazine, Disfrutalia, Entrees, mallorca.com, Son Fusteret, Ibiza Spotlight und Kalender von Where We Go.',
        },
      },
    },
    {
      slug: 'danzu',
      nombre: 'Danzû',
      web: 'https://danzufstvl.com',
      fechas: [
        { inicio: '2027-06-05', fin: '2027-06-06T00:00:00+02:00', nombre: 'Danzû FSTVL' },
        { inicio: '2027-07-03', fin: '2027-07-04T00:00:00+02:00', nombre: 'Danzû FSTVL' },
        { inicio: '2027-08-14', fin: '2027-08-15T00:00:00+02:00', nombre: 'Danzû FSTVL' },
        { inicio: '2027-09-18', fin: '2027-09-19T00:00:00+02:00', nombre: 'Danzû FSTVL' },
      ],
      djs: ['manu-sanchez', 'mason-collective'],
      copy: {
        es: {
          titulo: 'Danzû Mallorca 2027: fechas, cartel y entradas',
          descripcion: 'Danzû Festival Mallorca: todas las fechas de 2027 en Son Fusteret, cartel, abono de temporada, precio de las entradas y cómo llegar en autobús.',
          intro: 'Danzû es la promotora de música electrónica que llena Son Fusteret, el recinto al aire libre del norte de Palma, varias veces al año. Está en activo desde 2015 y su terreno es el techno y la electrónica de club. Para 2027 tiene cuatro fechas de Danzû FSTVL entre junio y septiembre, todas en sábado.',
          secciones: [
            { titulo: 'El cartel de Danzû 2027', texto: 'Los artistas de las cuatro fechas de verano aún no están anunciados a cierre de esta página. Como referencia, para Dance Begins, la cita del 1 de enero, la organización confirmó a Luciano y Chris Stassy, el DJ neerlandés que hasta agosto de 2026 firmaba como Chris Stussy.' },
            { titulo: 'Cuánto cuestan las entradas', texto: 'Las entradas se venden por tandas. Las de Dance Begins fueron subiendo de unos 26 € a 33,50 €, según TechnoBeats. Para el verano hay un abono de temporada que cubre las cuatro fechas, con zona General o Stage. No hemos podido confirmar su precio: míralo en la web oficial, que enlaza a Enterticket.' },
            { titulo: 'Cómo es el festival', texto: 'Una sola jornada al aire libre, con montaje visual y sin acampada. Dance Begins, en enero, se programó de 14:00 a 00:00. El horario de las fechas de verano no está publicado. Solo entran mayores de 18 años. Dentro hay puestos de comida y vasos reutilizables, que se compran en taquilla.' },
            { titulo: 'Cómo llegar a Son Fusteret', texto: 'Está en Camí Vell de Bunyola, al norte de Palma. La línea 10 de la EMT para en la puerta, a unos 12 minutos de Plaça d’Espanya. El último bus al centro sale hacia las 23:20 entre semana, las 23:25 los sábados y las 22:50 los domingos y festivos. Las cuatro fechas de verano caen en sábado, así que después puedes volver con la N3, que pasa cada hora de 00:20 a 06:20. Son horarios de otoño de 2026: confírmalos antes de ir.' },
            { titulo: 'Más allá del festival', texto: 'Danzû también programa en clubs. En Amok ha presentado a Ilario Alicante y a Mason Collective con su fiesta MVSON. Y después de los festivales de 2026, Overclub abrió con fiestas oficiales hasta la madrugada. Uno de los socios de la promotora es el DJ Manu Sánchez, afincado en la isla.' },
          ],
          faqs: [
            { q: '¿Qué fechas tiene Danzû en 2027?', a: 'Cuatro sábados con Danzû FSTVL: 5 de junio, 3 de julio, 14 de agosto y 18 de septiembre. Todas en Son Fusteret, en Palma. Antes, el 1 de enero, estaba programada Dance Begins.' },
            { q: '¿Dónde se celebra Danzû?', a: 'En Son Fusteret, en Camí Vell de Bunyola, al norte de Palma. Es un recinto al aire libre.' },
            { q: '¿Qué música suena?', a: 'Techno y otros estilos de electrónica de club, según la fecha y los artistas.' },
            { q: '¿Cuál es la edad mínima?', a: '18 años. Lleva el documento de identidad.' },
            { q: '¿Hay abono para todo el verano?', a: 'Sí. El abono de temporada de 2027 cubre las cuatro fechas y permite elegir zona General o Stage.' },
            { q: '¿Quién está detrás de Danzû?', a: 'Una promotora mallorquina en activo desde 2015. Uno de sus socios es el DJ y productor Manu Sánchez.' },
          ],
          fuentes: 'Página revisada en enero de 2027. Fuentes: danzufstvl.com, danzumusic.com, Son Fusteret, TechnoBeats, mallorca.com, Resident Advisor y agenda de Where We Go.',
        },
        en: {
          titulo: 'Danzû Mallorca 2027: Dates, Line-up and Tickets',
          descripcion: 'Danzû Festival Mallorca: all the 2027 dates at Son Fusteret, line-up, season pass, ticket prices and how to get there by bus.',
          intro: 'Danzû is the electronic music promoter that fills Son Fusteret, the open-air venue in the north of Palma, several times a year. Active since 2015, it focuses on techno and club music. For 2027 it has four Danzû FSTVL dates between June and September, all on Saturdays.',
          secciones: [
            { titulo: 'The Danzû 2027 line-up', texto: 'The artists for the four summer dates have not been announced at the time of writing. As a reference, for Dance Begins, the 1 January event, the organisers confirmed Luciano and Chris Stassy, the Dutch DJ known as Chris Stussy until August 2026.' },
            { titulo: 'How much tickets cost', texto: 'Tickets are sold in releases. Those for Dance Begins rose from about €26 to €33.50, according to TechnoBeats. For summer there is a season pass covering all four dates, with a General or Stage area. We could not confirm its price: check the official website, which links to Enterticket.' },
            { titulo: 'What the festival is like', texto: 'A single open-air session with visual production and no camping. Dance Begins, in January, was scheduled from 2pm to midnight. Times for the summer dates have not been published. Over-18s only. Inside there are food trucks and reusable cups, sold at the box offices.' },
            { titulo: 'How to get to Son Fusteret', texto: 'It is on Camí Vell de Bunyola, in the north of Palma. EMT line 10 stops at the venue, about 12 minutes from Plaça d’Espanya. The last bus to the centre leaves at around 11:20pm on weekdays, 11:25pm on Saturdays and 10:50pm on Sundays and public holidays. All four summer dates fall on a Saturday, so you can go back later on the N3, which runs hourly from 12:20am to 6:20am. These are autumn 2026 times: confirm them before you go.' },
            { titulo: 'Beyond the festival', texto: 'Danzû also books club nights. At Amok it has presented Ilario Alicante, and Mason Collective with their MVSON party. After the 2026 festivals, Overclub opened with official afterparties until the early hours. One of the promoter’s partners is Manu Sánchez, a DJ based on the island.' },
          ],
          faqs: [
            { q: 'What are the Danzû dates for 2027?', a: 'Four Saturdays with Danzû FSTVL: 5 June, 3 July, 14 August and 18 September. All at Son Fusteret, in Palma. Before that, Dance Begins was scheduled for 1 January.' },
            { q: 'Where is Danzû held?', a: 'At Son Fusteret, on Camí Vell de Bunyola in the north of Palma. It is an open-air venue.' },
            { q: 'What music does it play?', a: 'Techno and other club styles, depending on the date and the artists.' },
            { q: 'What is the minimum age?', a: '18. Bring your ID.' },
            { q: 'Is there a pass for the whole summer?', a: 'Yes. The 2027 season pass covers the four dates and lets you choose the General or Stage area.' },
            { q: 'Who is behind Danzû?', a: 'A Mallorcan promoter active since 2015. One of its partners is the DJ and producer Manu Sánchez.' },
          ],
          fuentes: 'Page reviewed in January 2027. Sources: danzufstvl.com, danzumusic.com, Son Fusteret, TechnoBeats, mallorca.com, Resident Advisor and Where We Go listings.',
        },
        de: {
          titulo: 'Danzû Mallorca 2027: Termine, Line-up und Tickets',
          descripcion: 'Danzû Festival Mallorca: alle Termine 2027 in Son Fusteret, Line-up, Saisonpass, Ticketpreise und Anfahrt mit dem Bus.',
          intro: 'Danzû ist der Veranstalter für elektronische Musik, der mehrmals im Jahr Son Fusteret füllt, das Open-Air-Gelände im Norden von Palma. Er ist seit 2015 aktiv, mit Schwerpunkt auf Techno und Clubmusik. Für 2027 stehen vier Termine von Danzû FSTVL zwischen Juni und September fest, alle an einem Samstag.',
          secciones: [
            { titulo: 'Das Line-up von Danzû 2027', texto: 'Die Künstler der vier Sommertermine sind bei Redaktionsschluss noch nicht bekannt. Zur Orientierung: Für Dance Begins am 1. Januar hatten die Veranstalter Luciano und Chris Stassy bestätigt, den niederländischen DJ, der bis August 2026 Chris Stussy hieß.' },
            { titulo: 'Was die Tickets kosten', texto: 'Verkauft wird in Stufen. Bei Dance Begins stieg der Preis laut TechnoBeats von rund 26 auf 33,50 €. Für den Sommer gibt es einen Saisonpass für alle vier Termine, wahlweise im Bereich General oder Stage. Den Preis konnten wir nicht bestätigen: Er steht auf der offiziellen Website, die zu Enterticket führt.' },
            { titulo: 'So läuft das Festival ab', texto: 'Ein einzelner Tag unter freiem Himmel, mit visueller Show und ohne Camping. Dance Begins im Januar war von 14 Uhr bis Mitternacht angesetzt. Die Uhrzeiten der Sommertermine sind noch nicht veröffentlicht. Einlass ab 18. Auf dem Gelände gibt es Foodtrucks und Mehrwegbecher, die man an der Kasse kauft.' },
            { titulo: 'Anfahrt nach Son Fusteret', texto: 'Das Gelände liegt am Camí Vell de Bunyola im Norden von Palma. Die Linie 10 der EMT hält direkt dort, rund 12 Minuten von der Plaça d’Espanya. Der letzte Bus ins Zentrum fährt unter der Woche gegen 23:20 Uhr, samstags um 23:25 Uhr und an Sonn- und Feiertagen um 22:50 Uhr. Alle vier Sommertermine fallen auf einen Samstag, danach fährt also die N3, stündlich von 0:20 bis 6:20 Uhr. Das sind Zeiten vom Herbst 2026: vorher noch einmal prüfen.' },
            { titulo: 'Mehr als das Festival', texto: 'Danzû veranstaltet auch Clubnächte. Im Amok waren Ilario Alicante sowie Mason Collective mit ihrer Party MVSON zu Gast. Nach den Festivals 2026 gab es im Overclub offizielle Afterpartys bis in den Morgen. Einer der Partner des Veranstalters ist Manu Sánchez, DJ auf der Insel.' },
          ],
          faqs: [
            { q: 'Welche Termine hat Danzû 2027?', a: 'Vier Samstage mit Danzû FSTVL: 5. Juni, 3. Juli, 14. August und 18. September. Alle in Son Fusteret in Palma. Davor war für den 1. Januar Dance Begins angesetzt.' },
            { q: 'Wo findet Danzû statt?', a: 'In Son Fusteret, am Camí Vell de Bunyola im Norden von Palma. Es ist ein Open-Air-Gelände.' },
            { q: 'Welche Musik läuft?', a: 'Techno und andere Clubmusik, je nach Termin und Künstlern.' },
            { q: 'Wie alt muss man sein?', a: 'Mindestens 18. Den Ausweis mitnehmen.' },
            { q: 'Gibt es einen Pass für den ganzen Sommer?', a: 'Ja. Der Saisonpass 2027 gilt für alle vier Termine, wahlweise im Bereich General oder Stage.' },
            { q: 'Wer steckt hinter Danzû?', a: 'Ein Veranstalter aus Mallorca, seit 2015 aktiv. Einer der Partner ist der DJ und Produzent Manu Sánchez.' },
          ],
          fuentes: 'Seite zuletzt geprüft im Januar 2027. Quellen: danzufstvl.com, danzumusic.com, Son Fusteret, TechnoBeats, mallorca.com, Resident Advisor und Kalender von Where We Go.',
        },
      },
    },
  ],
}

export const festivalesDe = (zone: string): Festival[] => FESTIVALES[zone] || []

export const festivalPorSlug = (zone: string, slug: string) => festivalesDe(zone).find((f) => f.slug === slug)

export const festivalCopy = (f: Festival, locale: string) => f.copy[locale] || f.copy[routing.defaultLocale]

export const proximasFechas = (f: Festival, ahora = Date.now()) => f.fechas.filter((d) => Date.parse(d.fin) > ahora)
