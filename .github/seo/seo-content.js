// Textos de les pàgines de SEO que no surten del catàleg (portada, aterratge per a joiers).
// Escrits per respondre el que cerca la gent: sorra/arena de fosa per a joieria i fosa artística.
module.exports = {
  // Segments d'adreça per idioma (adreces netes i amb paraules clau).
  paths: {
    ca: { product: 'producte', category: 'categoria', service: 'servei', guide: 'guia', landing: 'sorra-per-a-joieria', sand: 'sorra-de-fosa' },
    es: { product: 'producto', category: 'categoria', service: 'servicio', guide: 'guia', landing: 'arena-para-joyeria', sand: 'arena-de-fundicion' },
    en: { product: 'product', category: 'category', service: 'service', guide: 'guide', landing: 'jewellery-casting-sand', sand: 'foundry-casting-sand' },
    it: { product: 'prodotto', category: 'categoria', service: 'servizio', guide: 'guida', landing: 'sabbia-per-gioielleria', sand: 'sabbia-da-fonderia' },
  },
  home: {
    ca: { title: 'Sorra de fosa PetroBond (sorra vermella) | Fundicat', description: 'Sorra de fosa PetroBond, crisols, forns, flascons i material per a joiers, escultors i fundidors. Serveis de fundició, mecanitzat, CAD/CAM i impressió 3D a Manresa.', h1: 'Sorra de fosa i material per a joiers i fundidors', lead: 'Sorra PetroBond, crisols, forns i peces a mida. Tot el que necessites per fondre metall, de la primera colada a la sèrie curta.' },
    es: { title: 'Arena de fundición PetroBond (arena roja) | Fundicat', description: 'Compra arena roja de fundición PetroBond, crisoles, hornos, cajas de moldeo y material para joyeros, escultores y fundidores. Servicios de fundición, mecanizado, CAD/CAM e impresión 3D en Manresa.', h1: 'Arena de fundición PetroBond y material para joyeros y fundidores', lead: 'Arena PetroBond, crisoles, hornos y piezas a medida. Todo lo que necesitas para fundir metal, de la primera colada a la serie corta.' },
    en: { title: 'PetroBond foundry sand (red casting sand) | Fundicat', description: 'PetroBond casting sand, crucibles, furnaces, flasks and supplies for jewellers, sculptors and foundry workers. Casting, CNC machining, CAD/CAM and 3D printing services in Manresa, Spain.', h1: 'Casting sand and supplies for jewellers and foundry workers', lead: 'PetroBond sand, crucibles, furnaces and custom parts. Everything you need to melt and cast metal, from your first pour to short production runs.' },
    it: { title: 'Sabbia da fonderia PetroBond (sabbia rossa) | Fundicat', description: 'Sabbia da fonderia PetroBond, crogioli, forni, staffe e materiale per gioiellieri, scultori e fonditori. Servizi di fusione, lavorazione meccanica, CAD/CAM e stampa 3D a Manresa.', h1: 'Sabbia da fonderia e materiale per gioiellieri e fonditori', lead: 'Sabbia PetroBond, crogioli, forni e pezzi su misura. Tutto il necessario per fondere il metallo, dalla prima colata alle piccole serie.' },
  },
  // Títol i descripció per a Google de cada format de PetroBond ({price} = preu actual).
  products: {
    ca: {
      'petrobond-5': ['Comprar sorra vermella de fosa PetroBond | Fundicat', 'Sorra vermella de fosa PetroBond de {min} a {max}, des de {from}. Aglutinada amb oli, per fondre alumini, bronze, llautó, plata i or. Enviament i recollida a Manresa.'],
      'p-tapfj1to': ['Sorra de fosa PetroBond 10 kg (sorra vermella) | Fundicat', "Sorra vermella PetroBond de 10 kg per a motlles de fosa d'alumini, bronze, llautó i plata. Aglutinada amb oli i reutilitzable. {price}."],
      'n-sorra-petrobond-25-kg': ['Sorra de fosa PetroBond, format de taller | Fundicat', 'Sorra vermella PetroBond en format de taller per a caixes de motlle grans. Aglutinada amb oli i reutilitzable. {price}.'],
    },
    es: {
      'petrobond-5': ['Comprar arena roja de fundición PetroBond | Fundicat', 'Arena roja de fundición PetroBond de {min} a {max}, desde {from}. Aglutinada con aceite, para fundir aluminio, bronce, latón, plata y oro. Envío en España.'],
      'p-tapfj1to': ['Arena de fundición PetroBond 10 kg (arena roja) | Fundicat', 'Arena roja PetroBond de 10 kg para moldes de fundición de aluminio, bronce, latón y plata. Aglutinada con aceite y reutilizable. {price}.'],
      'n-sorra-petrobond-25-kg': ['Arena de fundición PetroBond formato taller | Fundicat', 'Arena roja PetroBond en formato taller para cajas de moldeo grandes. Aglutinada con aceite y reutilizable. {price}.'],
    },
    en: {
      'petrobond-5': ['Buy PetroBond red casting sand | Fundicat', 'Red PetroBond casting sand from {min} to {max}, from {from}. Oil-bonded, for aluminium, bronze, brass, silver and gold. Shipped from Spain.'],
      'p-tapfj1to': ['PetroBond foundry sand 10 kg (red casting sand) | Fundicat', '10 kg of red PetroBond sand for aluminium, bronze, brass and silver sand moulds. Oil-bonded and reusable. {price}.'],
      'n-sorra-petrobond-25-kg': ['PetroBond foundry sand, workshop size | Fundicat', 'Red PetroBond sand in workshop size for large flasks. Oil-bonded and reusable. {price}.'],
    },
    it: {
      'petrobond-5': ['Comprare sabbia rossa da fonderia PetroBond | Fundicat', 'Sabbia rossa PetroBond da {min} a {max}, a partire da {from}. Legata a olio, per alluminio, bronzo, ottone, argento e oro. Spedizione dalla Spagna.'],
      'p-tapfj1to': ['Sabbia da fonderia PetroBond 10 kg (sabbia rossa) | Fundicat', 'Sabbia rossa PetroBond da 10 kg per stampi di alluminio, bronzo, ottone e argento. Legata a olio e riutilizzabile. {price}.'],
      'n-sorra-petrobond-25-kg': ['Sabbia da fonderia PetroBond, formato officina | Fundicat', 'Sabbia rossa PetroBond in formato officina per staffe grandi. Legata a olio e riutilizzabile. {price}.'],
    },
  },
  // Pàgina principal de la sorra de fosa: respon «arena de fundición», «arena roja», «PetroBond», «arena Delft»…
  sand: {
    ca: {
      title: 'Sorra vermella de fosa: què és i com es fa servir',
      description: 'Sorra vermella de fosa PetroBond aglutinada amb oli: formats i preus, per a quins metalls serveix, com es fa servir i diferències amb la sorra Delft i la sorra verda.',
      h1: 'Sorra vermella de fosa PetroBond: què és i com es fa servir',
      intro: "La PetroBond és una sorra de motlleig fina, de color vermellós, aglutinada amb oli. Es fa servir per fer motlles de sorra a joieria, fosa artística i petits tallers: no s'ha d'humitejar, copia bé el detall i es pot tornar a fer servir.",
      formats: 'Formats i preus',
      sections: [
        ['Per a quins metalls serveix', ['És per a metalls no fèrrics: alumini, bronze, llautó, coure, plata i or. No és la sorra adequada per colar acer ni ferro.', 'Serveix per a anells, penjolls, medalles, plaques, petites escultures, peces de recanvi i prototips.']],
        ['Com es fa un motlle amb sorra vermella', ['Tamisa la sorra i desfés els grumolls. Posa el model a la meitat inferior de la caixa, aplica pols separadora i compacta fins dalt.', "Gira la caixa, munta la meitat superior, torna a compactar i obre el bebedor i els respiradors. Separa les meitats, treu el model, tanca el motlle i cola el metall d'una sola vegada."]],
        ['Per què es torna negra i com es reutilitza', ["La calor del metall crema l'oli a la capa que el toca, i aquesta part queda fosca i seca. Retira-la després de cada colada, tamisa la resta i torna-la a compactar.", "Guarda-la tapada i lluny de l'aigua i de la pols. Si amb l'ús queda seca i no compacta, cal reacondicionar-la amb una mica d'oli."]],
        ['PetroBond o sorra Delft', ["La sorra Delft és un altre sistema de motlle de sorra aglutinada amb oli, molt conegut en joieria per a peces petites. La PetroBond es treballa de manera molt semblant (compactada en caixa i sense aigua) i serveix tant per a joieria com per a peces d'alumini o bronze més grans. No són la mateixa barreja i no convé barrejar-les."]],
        ['PetroBond o sorra verda', ["La sorra verda s'aglutina amb argila i aigua i cal controlar-ne la humitat. La PetroBond porta oli: no s'asseca d'un dia per l'altre i deixa un acabat fi, però fa fum en colar i cal retirar la part cremada."]],
        ['Seguretat', ['Treballa amb ulleres o pantalla, guants de fosa i bona ventilació. No afegeixis mai aigua: el metall fos en contacte amb humitat pot esquitxar violentament.']],
      ],
      faq: [
        ['Què és la sorra vermella de fosa?', 'És el nom amb què molta gent coneix la sorra aglutinada amb oli tipus PetroBond, pel seu color vermellós quan és nova.'],
        ['Serveix per fondre alumini?', 'Sí. També per a bronze, llautó, coure, plata i or. No per a acer ni ferro.'],
        ['Cal humitejar-la?', 'No. Ja porta oli. No hi afegeixis aigua.'],
        ['La PetroBond és el mateix que la sorra Delft?', 'No. Totes dues són sorres per a motlle aglutinades amb oli i es treballen de manera semblant, però són barreges diferents.'],
        ['Es pot reutilitzar?', 'Sí, moltes vegades, si en retires la part cremada, la tamises i la guardes neta i tapada.'],
        ['On es pot comprar?', 'A la botiga de Fundicat, amb enviament calculat al pagament i recollida al taller de Manresa.'],
      ],
    },
    es: {
      title: 'Arena roja de fundición: qué es y cómo se usa',
      description: 'Arena roja de fundición PetroBond aglutinada con aceite: formatos y precios, para qué metales sirve, cómo se usa y diferencias con la arena Delft y la arena verde.',
      h1: 'Arena roja de fundición PetroBond: qué es y cómo se usa',
      intro: 'La PetroBond es una arena de moldeo fina, de color rojizo, aglutinada con aceite. Se usa para hacer moldes de fundición en arena en joyería, fundición artística y pequeños talleres: no hay que humedecerla, copia bien el detalle y se puede volver a usar.',
      formats: 'Formatos y precios',
      sections: [
        ['Para qué metales sirve', ['Es para metales no férreos: aluminio, bronce, latón, cobre, plata y oro. No es la arena adecuada para colar acero ni hierro.', 'Sirve para anillos, colgantes, medallas, placas, pequeñas esculturas, piezas de recambio y prototipos.']],
        ['Cómo se hace un molde con arena roja', ['Tamiza la arena y deshaz los grumos. Coloca el modelo en la mitad inferior de la caja de moldeo, aplica polvo separador y compacta hasta arriba.', 'Gira la caja, monta la mitad superior, compacta de nuevo y abre el bebedero y los respiraderos. Separa las mitades, saca el modelo, cierra el molde y vierte el metal de una sola vez.']],
        ['Por qué se pone negra y cómo se reutiliza', ['El calor del metal quema el aceite en la capa que lo toca, y esa parte queda oscura y seca. Retírala después de cada colada, tamiza el resto y vuelve a compactarlo.', 'Guárdala tapada y lejos del agua y del polvo. Si con el uso queda seca y no compacta, hay que reacondicionarla con un poco de aceite.']],
        ['Arena PetroBond o arena Delft', ['La arena Delft es otro sistema de moldeo en arena aglutinada con aceite, muy conocido en joyería para piezas pequeñas. La PetroBond se trabaja de forma muy parecida (compactada en caja y sin agua) y sirve tanto para joyería como para piezas de aluminio o bronce más grandes. No son la misma mezcla y no conviene mezclarlas.']],
        ['Arena PetroBond o arena verde', ['La arena verde se aglutina con arcilla y agua y hay que controlar su humedad. La PetroBond lleva aceite: no se seca de un día para otro y deja un acabado fino, pero hace humo al colar y hay que retirar la parte quemada.']],
        ['Seguridad', ['Trabaja con gafas o pantalla, guantes de fundición y buena ventilación. No añadas nunca agua: el metal fundido en contacto con humedad puede salpicar con violencia.']],
      ],
      faq: [
        ['¿Qué es la arena roja de fundición?', 'Es como mucha gente llama a la arena aglutinada con aceite tipo PetroBond, por su color rojizo cuando está nueva.'],
        ['¿Sirve para fundir aluminio?', 'Sí. También para bronce, latón, cobre, plata y oro. No para acero ni hierro.'],
        ['¿Hay que mojar la arena PetroBond?', 'No. Ya lleva aceite. No le añadas agua.'],
        ['¿La arena PetroBond es lo mismo que la arena Delft?', 'No. Las dos son arenas de moldeo aglutinadas con aceite y se trabajan de forma parecida, pero son mezclas distintas.'],
        ['¿Se puede reutilizar?', 'Sí, muchas veces, si retiras la parte quemada, la tamizas y la guardas limpia y tapada.'],
        ['¿Dónde comprar arena PetroBond en España?', 'En la tienda de Fundicat, con el envío calculado al pagar y recogida en el taller de Manresa.'],
      ],
    },
    en: {
      title: 'Red casting sand: what it is and how to use it',
      description: 'Oil-bonded red PetroBond foundry sand: sizes and prices, which metals it suits, how to use it and how it differs from Delft clay and green sand.',
      h1: 'PetroBond red casting sand: what it is and how to use it',
      intro: 'PetroBond is a fine, reddish, oil-bonded moulding sand. It is used to make sand moulds in jewellery, art casting and small workshops: it needs no water, picks up detail well and can be used again.',
      formats: 'Sizes and prices',
      sections: [
        ['Which metals it suits', ['It is meant for non-ferrous metals: aluminium, bronze, brass, copper, silver and gold. It is not the right sand for steel or iron.', 'Use it for rings, pendants, medals, plaques, small sculptures, spare parts and prototypes.']],
        ['How to make a mould with red sand', ['Sieve the sand and break up lumps. Place the pattern in the bottom half of the flask, dust parting powder and ram it full.', 'Turn the flask over, fit the top half, ram again and cut the sprue and vents. Part the halves, remove the pattern, close the mould and pour in one go.']],
        ['Why it turns black and how to reuse it', ['The heat burns the oil in the layer touching the metal, leaving it dark and dry. Remove that part after each pour, sieve the rest and ram it again.', 'Keep it covered, away from water and dust. If it becomes dry and stops holding together, it needs reconditioning with a little oil.']],
        ['PetroBond or Delft clay', ['Delft clay is another oil-bonded sand moulding system, well known among jewellers for small pieces. PetroBond is worked in much the same way (rammed into a flask, no water) and suits both jewellery and larger aluminium or bronze parts. They are different mixes and should not be blended.']],
        ['PetroBond or green sand', ['Green sand is bonded with clay and water, so its moisture has to be controlled. PetroBond uses oil: it does not dry out overnight and gives a fine finish, but it smokes when poured and the burnt part must be removed.']],
        ['Safety', ['Wear goggles or a face shield and foundry gloves, and ventilate well. Never add water: molten metal meeting moisture can spatter violently.']],
      ],
      faq: [
        ['What is red casting sand?', 'It is what many people call PetroBond-type oil-bonded sand, because of its reddish colour when new.'],
        ['Can I cast aluminium with it?', 'Yes. Bronze, brass, copper, silver and gold too. Not steel or iron.'],
        ['Do I need to wet it?', 'No. It already contains oil. Do not add water.'],
        ['Is PetroBond the same as Delft clay?', 'No. Both are oil-bonded moulding sands used in a similar way, but they are different mixes.'],
        ['Can it be reused?', 'Yes, many times, if you remove the burnt part, sieve it and store it clean and covered.'],
        ['Where can I buy it?', 'In the Fundicat shop, with shipping calculated at checkout and pick-up at our workshop in Manresa, Spain.'],
      ],
    },
    it: {
      title: "Sabbia rossa da fonderia: cos'è e come si usa",
      description: 'Sabbia rossa da fonderia PetroBond legata a olio: formati e prezzi, per quali metalli, come si usa e differenze con la sabbia Delft e la terra verde.',
      h1: "Sabbia rossa da fonderia PetroBond: cos'è e come si usa",
      intro: 'La PetroBond è una sabbia da formatura fine, di colore rossiccio, legata a olio. Si usa per gli stampi in sabbia in gioielleria, fusione artistica e piccole officine: non va inumidita, riproduce bene i dettagli e si può riutilizzare.',
      formats: 'Formati e prezzi',
      sections: [
        ['Per quali metalli', ['È per metalli non ferrosi: alluminio, bronzo, ottone, rame, argento e oro. Non è la sabbia adatta per colare acciaio o ghisa.', 'Serve per anelli, ciondoli, medaglie, targhe, piccole sculture, ricambi e prototipi.']],
        ['Come si fa uno stampo con la sabbia rossa', ["Setaccia la sabbia e sciogli i grumi. Metti il modello nella metà inferiore della staffa, spolvera il distaccante e compatta fino all'orlo.", 'Capovolgi la staffa, monta la metà superiore, compatta di nuovo e apri il canale di colata e gli sfiati. Separa le metà, togli il modello, chiudi lo stampo e versa il metallo in una sola volta.']],
        ['Perché diventa nera e come si riutilizza', ["Il calore brucia l'olio nello strato a contatto con il metallo, che resta scuro e secco. Toglilo dopo ogni colata, setaccia il resto e compattalo di nuovo.", "Conservala coperta, lontano da acqua e polvere. Se diventa secca e non compatta, va ricondizionata con un po' d'olio."]],
        ['PetroBond o sabbia Delft', ['La sabbia Delft è un altro sistema di formatura con sabbia legata a olio, molto noto in gioielleria per i pezzi piccoli. La PetroBond si lavora in modo molto simile (compattata in staffa, senza acqua) e va bene sia per la gioielleria sia per pezzi più grandi di alluminio o bronzo. Sono miscele diverse e non vanno mescolate.']],
        ['PetroBond o terra verde', ["La terra verde è legata con argilla e acqua e ne va controllata l'umidità. La PetroBond usa olio: non si secca da un giorno all'altro e dà una finitura fine, ma fa fumo durante la colata e la parte bruciata va rimossa."]],
        ['Sicurezza', ["Lavora con occhiali o visiera, guanti da fonderia e buona ventilazione. Non aggiungere mai acqua: il metallo fuso a contatto con l'umidità può schizzare violentemente."]],
      ],
      faq: [
        ["Che cos'è la sabbia rossa da fonderia?", 'È il nome con cui molti chiamano la sabbia legata a olio tipo PetroBond, per il colore rossiccio da nuova.'],
        ["Va bene per fondere l'alluminio?", 'Sì. Anche bronzo, ottone, rame, argento e oro. Non acciaio né ghisa.'],
        ['Bisogna bagnarla?', 'No. Contiene già olio. Non aggiungere acqua.'],
        ['La PetroBond è uguale alla sabbia Delft?', 'No. Entrambe sono sabbie da formatura legate a olio e si usano in modo simile, ma sono miscele diverse.'],
        ['Si può riutilizzare?', 'Sì, molte volte, se togli la parte bruciata, la setacci e la conservi pulita e coperta.'],
        ['Dove si compra?', "Nel negozio Fundicat, con la spedizione calcolata al pagamento e il ritiro in officina a Manresa, Spagna."],
      ],
    },
  },
  landing: {
    ca: {
      title: 'Sorra de fosa per a joieria: PetroBond | Fundicat',
      description: 'Sorra PetroBond aglutinada amb oli per fondre or, plata, bronze i alumini en motlle de sorra. No cal humitejar-la i es pot reutilitzar moltes vegades.',
      h1: 'Sorra de fosa per a joieria i fosa artística',
      intro: 'La PetroBond és una sorra fina aglutinada amb oli que no cal humitejar i que conserva la forma després de cada colada. És una de les més habituals entre joiers, escultors i tallers petits per fer motlles de sorra precisos, sense necessitat de cera perduda en peces senzilles.',
      sections: [
        ['Per a què serveix', ['Per fer anells, penjolls, medalles, petites escultures i peces d\'alumini, bronze, llautó i plata. També és molt útil per fer prototips ràpids abans de passar a un motlle definitiu.']],
        ['Com es treballa', ['Es tamisa, es compacta al voltant del model dins d\'un flascó (la caixa del motlle), s\'obren els canals de colada i s\'aboca el metall fos. Tens el procés explicat pas a pas a la nostra guia de fosa en sorra.']],
        ['Es pot reutilitzar', ['Després de cada colada es tamisa i es compacta de nou. Guarda-la tapada, lluny de la humitat i de la pols, i desfés els grumolls abans de fer un motlle nou.']],
        ['Seguretat', ['Treballa sempre amb ulleres, guants i bona ventilació. El metall fos i la sorra han d\'estar secs i lluny de líquids.']],
      ],
      faq: [
        ['Cal humitejar la PetroBond?', 'No. És una sorra aglutinada amb oli: es treballa tal com ve, tamisada i ben compactada.'],
        ['Quantes vegades es pot reutilitzar?', 'Moltes vegades, mentre es mantingui neta i amb la textura adequada. Tamisa-la i compacta-la de nou després de cada colada.'],
        ['Quins metalls es poden fondre amb motlles de PetroBond?', 'Habitualment or, plata, bronze, llautó i alumini, i altres aliatges de baix punt de fusió.'],
        ['Quanta sorra necessito?', 'Depèn del flascó. Per a flascons petits n\'hi ha prou amb un sac de 5 kg; per a caixes més grans o per fer diversos motlles, en caldrà més.'],
      ],
      cta: 'Veure la sorra PetroBond', guide: 'Llegeix la guia de fosa en sorra',
    },
    es: {
      title: 'Arena de fundición para joyería: PetroBond | Fundicat',
      description: 'Arena PetroBond aglutinada con aceite para fundir oro, plata, bronce y aluminio en molde de arena. No hace falta humedecerla y se reutiliza muchas veces.',
      h1: 'Arena de fundición para joyería y fundición artística',
      intro: 'La PetroBond es una arena fina aglutinada con aceite que no hay que humedecer y que conserva la forma después de cada colada. Es de las más habituales entre joyeros, escultores y talleres pequeños para hacer moldes de arena precisos, sin necesidad de cera perdida en piezas sencillas.',
      sections: [
        ['Para qué sirve', ['Para hacer anillos, colgantes, medallas, pequeñas esculturas y piezas de aluminio, bronce, latón y plata. También es muy útil para hacer prototipos rápidos antes de pasar a un molde definitivo.']],
        ['Cómo se trabaja', ['Se tamiza, se compacta alrededor del modelo dentro de una caja de moldeo, se abren los canales de colada y se vierte el metal fundido. Tienes el proceso explicado paso a paso en nuestra guía de fundición en arena.']],
        ['Se puede reutilizar', ['Después de cada colada se tamiza y se compacta de nuevo. Guárdala tapada, lejos de la humedad y del polvo, y deshaz los grumos antes de hacer un molde nuevo.']],
        ['Seguridad', ['Trabaja siempre con gafas, guantes y buena ventilación. El metal fundido y la arena deben estar secos y lejos de líquidos.']],
      ],
      faq: [
        ['¿Hay que humedecer la PetroBond?', 'No. Es una arena aglutinada con aceite: se trabaja tal como viene, tamizada y bien compactada.'],
        ['¿Cuántas veces se puede reutilizar?', 'Muchas veces, mientras se mantenga limpia y con la textura adecuada. Tamízala y compáctala de nuevo después de cada colada.'],
        ['¿Qué metales se pueden fundir con moldes de PetroBond?', 'Habitualmente oro, plata, bronce, latón y aluminio, y otras aleaciones de bajo punto de fusión.'],
        ['¿Cuánta arena necesito?', 'Depende de la caja de moldeo. Para cajas pequeñas basta con un saco de 5 kg; para cajas más grandes o para hacer varios moldes hará falta más.'],
      ],
      cta: 'Ver la arena PetroBond', guide: 'Lee la guía de fundición en arena',
    },
    en: {
      title: 'Casting sand for jewellery: PetroBond | Fundicat',
      description: 'Oil-bonded PetroBond sand for casting gold, silver, bronze and aluminium in sand moulds. No water needed, and it can be reused many times.',
      h1: 'Casting sand for jewellery and artistic casting',
      intro: 'PetroBond is a fine, oil-bonded sand that needs no water and keeps its shape after every pour. It is a popular choice among jewellers, sculptors and small workshops for making precise sand moulds, with no lost-wax step needed for simple pieces.',
      sections: [
        ['What it is for', ['Rings, pendants, medals, small sculptures and parts in aluminium, bronze, brass and silver. It is also handy for quick prototypes before moving on to a final mould.']],
        ['How you work with it', ['You sieve it, pack it around the pattern inside a flask (the mould box), cut the pouring channels and pour the molten metal. The whole process is explained step by step in our sand casting guide.']],
        ['Reusable', ['After each pour, sieve it and pack it again. Keep it covered, away from damp and dust, and break up any lumps before making a new mould.']],
        ['Safety', ['Always work with safety glasses, gloves and good ventilation. Molten metal and sand must be dry and kept away from liquids.']],
      ],
      faq: [
        ['Do I need to add water to PetroBond?', 'No. It is an oil-bonded sand: use it as it comes, sieved and well packed.'],
        ['How many times can it be reused?', 'Many times, as long as it stays clean and keeps the right texture. Sieve it and pack it again after each pour.'],
        ['Which metals can be cast in PetroBond moulds?', 'Typically gold, silver, bronze, brass and aluminium, along with other low-melting alloys.'],
        ['How much sand do I need?', 'It depends on your flask. A 5 kg bag is enough for small flasks; larger boxes or several moulds will need more.'],
      ],
      cta: 'See PetroBond sand', guide: 'Read the sand casting guide',
    },
    it: {
      title: 'Sabbia da fonderia per gioielleria: PetroBond | Fundicat',
      description: 'Sabbia PetroBond legata a olio per fondere oro, argento, bronzo e alluminio in stampi di sabbia. Non va inumidita e si può riutilizzare molte volte.',
      h1: 'Sabbia da fonderia per gioielleria e fusione artistica',
      intro: 'La PetroBond è una sabbia fine legata a olio che non va inumidita e mantiene la forma dopo ogni colata. È tra le più usate da gioiellieri, scultori e piccole officine per realizzare stampi di sabbia precisi, senza bisogno della cera persa per i pezzi semplici.',
      sections: [
        ['A cosa serve', ['Per realizzare anelli, ciondoli, medaglie, piccole sculture e pezzi in alluminio, bronzo, ottone e argento. È molto utile anche per prototipi rapidi prima di passare a uno stampo definitivo.']],
        ['Come si lavora', ['Si setaccia, si compatta intorno al modello dentro una staffa (la cassa dello stampo), si aprono i canali di colata e si versa il metallo fuso. Trovi il procedimento spiegato passo dopo passo nella nostra guida alla fusione in sabbia.']],
        ['Si può riutilizzare', ['Dopo ogni colata si setaccia e si compatta di nuovo. Conservala coperta, lontano da umidità e polvere, e sfarina i grumi prima di fare un nuovo stampo.']],
        ['Sicurezza', ['Lavora sempre con occhiali, guanti e buona ventilazione. Il metallo fuso e la sabbia devono essere asciutti e lontani da liquidi.']],
      ],
      faq: [
        ['La PetroBond va inumidita?', 'No. È una sabbia legata a olio: si usa così com\'è, setacciata e ben compattata.'],
        ['Quante volte si può riutilizzare?', 'Molte volte, finché resta pulita e con la giusta consistenza. Setacciala e compattala di nuovo dopo ogni colata.'],
        ['Quali metalli si possono fondere negli stampi di PetroBond?', 'Di solito oro, argento, bronzo, ottone e alluminio, e altre leghe a basso punto di fusione.'],
        ['Di quanta sabbia ho bisogno?', 'Dipende dalla staffa. Per staffe piccole basta un sacco da 5 kg; per casse più grandi o più stampi ne serve di più.'],
      ],
      cta: 'Vedi la sabbia PetroBond', guide: 'Leggi la guida alla fusione in sabbia',
    },
  },
};

// ---- Ampliació SEO de la sorra (desembre 2026): respon les cerques reals de la gent ----
// «petrobond sand for sale», «petrobond vs green sand», «casting sand for aluminum / types / preparation»,
// «arena roja fundición», «arena roja joyas / anillos». Es fusiona amb el contingut de dalt.
const EXTRA = {
  ca: {
    meta: {
      title: 'Sorra vermella de fosa PetroBond: comprar, usos i com es fa servir',
      description: 'Compra sorra vermella de fosa PetroBond (aglutinada amb oli) en 5 kg, 10 kg i format de taller. Propietats, usos, PetroBond contra sorra verda i Delft, per a alumini, bronze, plata i or.',
      h1: 'Sorra vermella de fosa PetroBond: aglutinada amb oli, per a alumini, bronze i joieria',
    },
    sections: [
      ['Tipus de sorra de fosa i alternatives a la PetroBond', ["Les sorres de fosa principals són la sorra verda (sorra de sílice aglutinada amb argila i aigua), les sorres aglutinades amb oli com la PetroBond i la sorra Delft, i les sorres amb aglutinants químics (resina o silicat de sodi), que es fan servir sobretot en foneries industrials.", "Per a joieria, fosa artística i petits tallers, normalment es tria entre sorra verda i sorra aglutinada amb oli. La d'oli és més fàcil per començar: no necessita aigua i no s'asseca entre sessions."]],
      ['Propietats de la sorra PetroBond', ['Gra fi que copia bé el detall, color vermellós quan és nova, aglutinant d\'oli en lloc d\'aigua i argila, i una textura que manté la forma en compactar-la.', "No cal humitejar-la, es manté treballable entre sessions si es guarda tapada i es pot reutilitzar moltes vegades un cop retirada la capa cremada."]],
      ['Quina sorra de fosa per a alumini, bronze, plata i or', ["La PetroBond es fa servir per a metalls no fèrrics: alumini, bronze, llautó, coure, plata i or. Per a acer i ferro cal una sorra feta per a metalls fèrrics, no una d'aglutinada amb oli.", 'Per a peces petites, com anells i penjolls, compacta-la en una caixa petita; per a peces més grans, fes servir una caixa més gran i deixa més gruix de sorra al voltant del model.']],
      ['Com preparar la sorra abans de fer-la servir', ["Desfés els grumolls i tamisa-la. Ben preparada, ha de mantenir la forma quan n'estrenys un grapat a la mà. Si es desfà i no queda unida, s'ha eixugat o ha perdut l'oli.", 'Compacta-la per capes al voltant del model, amb força però de manera uniforme, perquè el motlle no s\'esfondri en obrir-lo.']],
    ],
    green: ['PetroBond contra sorra verda', ["L'aglutinant: la sorra verda porta argila i aigua; la PetroBond porta oli, de manera que no s'ha d'humitejar mai.", "El manteniment: la sorra verda s'ha de mantenir a la humitat justa i s'asseca; la PetroBond es manté treballable entre sessions si es guarda tapada.", "L'acabat i el fum: la PetroBond dona una superfície fina, però l'oli fa fum en colar i cal retirar la capa cremada.", 'Si comences i vols evitar controlar la humitat, la PetroBond és l\'opció més senzilla.']],
    faq: [
      ['On es pot comprar sorra PetroBond?', 'A la botiga de Fundicat, en 5 kg, 10 kg i format de taller, enviada des de Manresa a Espanya, Portugal, França, Itàlia i Alemanya, amb el preu d\'enviament calculat al pagament.'],
      ['PetroBond o sorra verda: quina és millor?', "Depèn del que facis. La PetroBond no necessita aigua i és còmoda per a joieria, fosa artística i tallers petits; la sorra verda és la clàssica de les foneries i exigeix controlar la humitat."],
      ['Quina és la millor sorra de fosa per a alumini?', "Per a alumini, bronze, plata i or, una sorra aglutinada amb oli com la PetroBond és una opció habitual: no necessita aigua i copia bé el detall. No és per a acer ni ferro."],
      ['Quins tipus de sorra de fosa hi ha?', "Sorra verda (argila i aigua), sorra aglutinada amb oli (PetroBond, Delft) i sorres amb aglutinants químics (resina, silicat de sodi)."],
      ['Com es prepara la sorra PetroBond?', "Desfés els grumolls, tamisa-la i compacta-la a la caixa. No necessita aigua. Si s'ha eixugat, es reacondiciona amb una mica d'oli."],
    ],
  },
  es: {
    meta: {
      title: 'Arena roja de fundición PetroBond: comprar, usos y cómo se usa',
      description: 'Compra arena roja de fundición PetroBond (aglutinada con aceite) en 5 kg, 10 kg y formato taller. Propiedades, usos, PetroBond frente a arena verde y Delft, para aluminio, bronce, plata y oro.',
      h1: 'Arena roja de fundición PetroBond: aglutinada con aceite, para aluminio, bronce y joyería',
    },
    sections: [
      ['Tipos de arena de fundición y alternativas a la PetroBond', ['Las arenas de fundición principales son la arena verde (arena de sílice aglutinada con arcilla y agua), las arenas aglutinadas con aceite como la PetroBond y la arena Delft, y las arenas con aglutinantes químicos (resina o silicato de sodio), que se usan sobre todo en fundiciones industriales.', 'Para joyería, fundición artística y pequeños talleres, normalmente se elige entre arena verde y arena aglutinada con aceite. La de aceite es más fácil para empezar: no necesita agua y no se seca entre sesiones.']],
      ['Propiedades de la arena PetroBond', ['Grano fino que copia bien el detalle, color rojizo cuando es nueva, aglutinante de aceite en lugar de agua y arcilla, y una textura que mantiene la forma al compactarla.', 'No hay que humedecerla, se mantiene trabajable entre sesiones si se guarda tapada y se puede reutilizar muchas veces una vez retirada la capa quemada.']],
      ['Qué arena de fundición usar para aluminio, bronce, plata y oro', ['La PetroBond se usa para metales no férreos: aluminio, bronce, latón, cobre, plata y oro. Para acero y hierro hace falta una arena hecha para metales férreos, no una aglutinada con aceite.', 'Para piezas pequeñas, como anillos y colgantes, compáctala en una caja pequeña; para piezas más grandes, usa una caja mayor y deja más grosor de arena alrededor del modelo.']],
      ['Cómo preparar la arena antes de usarla', ['Deshaz los grumos y tamízala. Bien preparada, debe mantener la forma al apretar un puñado en la mano. Si se deshace y no queda unida, se ha secado o ha perdido el aceite.', 'Compáctala por capas alrededor del modelo, con fuerza pero de forma uniforme, para que el molde no se hunda al abrirlo.']],
    ],
    green: ['Arena PetroBond frente a arena verde', ['El aglutinante: la arena verde lleva arcilla y agua; la PetroBond lleva aceite, así que nunca hay que humedecerla.', 'El mantenimiento: la arena verde hay que mantenerla con la humedad justa y se seca; la PetroBond se mantiene trabajable entre sesiones si se guarda tapada.', 'El acabado y el humo: la PetroBond da una superficie fina, pero el aceite hace humo al colar y hay que retirar la capa quemada.', 'Si empiezas y quieres evitar controlar la humedad, la PetroBond es la opción más sencilla.']],
    faq: [
      ['¿Dónde comprar arena PetroBond?', 'En la tienda de Fundicat, en 5 kg, 10 kg y formato taller, enviada desde Manresa a España, Portugal, Francia, Italia y Alemania, con el precio del envío calculado al pagar.'],
      ['¿Arena PetroBond o arena verde: cuál es mejor?', 'Depende de lo que hagas. La PetroBond no necesita agua y es cómoda para joyería, fundición artística y talleres pequeños; la arena verde es la clásica de las fundiciones y exige controlar la humedad.'],
      ['¿Cuál es la mejor arena de fundición para aluminio?', 'Para aluminio, bronce, plata y oro, una arena aglutinada con aceite como la PetroBond es una opción habitual: no necesita agua y copia bien el detalle. No es para acero ni hierro.'],
      ['¿Qué tipos de arena de fundición hay?', 'Arena verde (arcilla y agua), arena aglutinada con aceite (PetroBond, Delft) y arenas con aglutinantes químicos (resina, silicato de sodio).'],
      ['¿Cómo se prepara la arena PetroBond?', 'Deshaz los grumos, tamízala y compáctala en la caja. No necesita agua. Si se ha secado, se reacondiciona con un poco de aceite.'],
    ],
  },
  en: {
    meta: {
      title: 'PetroBond casting sand for sale: red oil-bonded sand',
      description: 'Buy PetroBond casting sand (red, oil-bonded) in 5 kg, 10 kg and workshop sizes. Properties, uses, PetroBond vs green sand and Delft clay, for aluminium, bronze, silver and gold. Ships from Spain.',
      h1: 'PetroBond casting sand: red oil-bonded sand for aluminium, bronze and jewellery',
    },
    sections: [
      ['Types of casting sand and alternatives to PetroBond', ['The main casting sands are green sand (silica sand bonded with clay and water), oil-bonded sands such as PetroBond and Delft clay, and chemically bonded sands (resin or sodium silicate), which are mostly used in industrial foundries.', 'For jewellery, art casting and small workshops, the choice is usually between green sand and an oil-bonded sand. Oil-bonded sand is easier to start with because it needs no water and does not dry out between sessions.']],
      ['PetroBond properties', ['A fine grain that picks up detail, a reddish colour when new, an oil binder instead of water and clay, and a texture that holds its shape when rammed.', 'It needs no tempering with water, stays workable between sessions if stored covered, and can be reused many times once the burnt layer is removed.']],
      ['Which casting sand for aluminium, bronze, silver and gold', ['PetroBond is used for non-ferrous metals: aluminium, bronze, brass, copper, silver and gold. For steel and iron you need a sand made for ferrous metals, not an oil-bonded sand.', 'For small pieces such as rings and pendants, ram it into a small flask; for larger pieces, use a bigger flask and leave more sand around the pattern.']],
      ['How to prepare casting sand before use', ['Break up lumps and sieve it. Properly prepared sand should hold its shape when you squeeze a handful in your hand. If it crumbles and will not hold together, it has dried out or lost its oil.', 'Ram it in layers around the pattern, firm but even, so the mould does not collapse when you open it.']],
    ],
    green: ['PetroBond vs green sand', ['Binder: green sand uses clay and water; PetroBond uses oil, so you never wet it.', 'Upkeep: green sand has to be kept at the right moisture and dries out; PetroBond stays workable between sessions if stored covered.', 'Finish and smoke: PetroBond gives a fine surface, but the oil smokes when poured and the burnt layer must be removed.', 'If you are starting out and want to avoid controlling moisture, PetroBond is the simpler option.']],
    faq: [
      ['Where can I buy PetroBond casting sand?', 'In the Fundicat shop, in 5 kg, 10 kg and workshop sizes, shipped from Manresa, Spain to Spain, Portugal, France, Italy and Germany, with the shipping cost shown at checkout.'],
      ['PetroBond vs green sand: which is better?', 'It depends on what you cast. PetroBond needs no water and suits jewellery, art casting and small workshops; green sand is the classic foundry sand and needs its moisture controlled.'],
      ['What is the best casting sand for aluminium?', 'For aluminium, bronze, silver and gold, an oil-bonded sand such as PetroBond is a common choice: it needs no water and picks up fine detail. It is not for steel or iron.'],
      ['What are the types of casting sand?', 'Green sand (clay and water), oil-bonded sand (PetroBond, Delft clay) and chemically bonded sands (resin, sodium silicate).'],
      ['How do I prepare PetroBond sand?', 'Break up lumps, sieve it and ram it into the flask. It needs no water. If it has dried out, recondition it with a little oil.'],
    ],
  },
  it: {
    meta: {
      title: 'Sabbia rossa da fonderia PetroBond: acquistare, usi e come si usa',
      description: 'Acquista sabbia rossa da fonderia PetroBond (legata a olio) in 5 kg, 10 kg e formato officina. Proprietà, usi, PetroBond contro terra verde e Delft, per alluminio, bronzo, argento e oro.',
      h1: 'Sabbia rossa da fonderia PetroBond: legata a olio, per alluminio, bronzo e gioielleria',
    },
    sections: [
      ['Tipi di sabbia da fonderia e alternative alla PetroBond', ['Le sabbie da fonderia principali sono la terra verde (sabbia silicea legata con argilla e acqua), le sabbie legate a olio come la PetroBond e la sabbia Delft, e le sabbie con leganti chimici (resina o silicato di sodio), usate soprattutto nelle fonderie industriali.', "Per gioielleria, fusione artistica e piccole officine, di solito si sceglie tra terra verde e sabbia legata a olio. Quella a olio è più facile per iniziare: non richiede acqua e non si secca tra una sessione e l'altra."]],
      ['Proprietà della sabbia PetroBond', ["Grana fine che riproduce bene i dettagli, colore rossiccio da nuova, legante a olio al posto di acqua e argilla, e una consistenza che mantiene la forma quando viene compattata.", "Non va inumidita, resta lavorabile tra una sessione e l'altra se conservata coperta e si può riutilizzare molte volte dopo aver tolto lo strato bruciato."]],
      ['Quale sabbia da fonderia per alluminio, bronzo, argento e oro', ['La PetroBond si usa per metalli non ferrosi: alluminio, bronzo, ottone, rame, argento e oro. Per acciaio e ghisa serve una sabbia fatta per i metalli ferrosi, non una legata a olio.', 'Per pezzi piccoli, come anelli e ciondoli, compattala in una staffa piccola; per pezzi più grandi usa una staffa più grande e lascia più sabbia intorno al modello.']],
      ['Come preparare la sabbia prima di usarla', ["Sciogli i grumi e setacciala. Ben preparata, deve mantenere la forma quando ne stringi una manciata nella mano. Se si sbriciola e non resta unita, si è seccata o ha perso l'olio.", 'Compattala a strati intorno al modello, con forza ma in modo uniforme, perché lo stampo non ceda quando lo apri.']],
    ],
    green: ['PetroBond contro terra verde', ["Il legante: la terra verde usa argilla e acqua; la PetroBond usa olio, quindi non va mai inumidita.", "La manutenzione: la terra verde va tenuta all'umidità giusta e si secca; la PetroBond resta lavorabile tra una sessione e l'altra se conservata coperta.", "La finitura e il fumo: la PetroBond dà una superficie fine, ma l'olio fa fumo durante la colata e lo strato bruciato va rimosso.", "Se inizi e vuoi evitare di controllare l'umidità, la PetroBond è l'opzione più semplice."]],
    faq: [
      ['Dove posso comprare la sabbia PetroBond?', 'Nel negozio Fundicat, in 5 kg, 10 kg e formato officina, spedita da Manresa in Spagna, Portogallo, Francia, Italia e Germania, con il costo di spedizione calcolato al pagamento.'],
      ['PetroBond o terra verde: quale è meglio?', 'Dipende da cosa fondi. La PetroBond non richiede acqua e va bene per gioielleria, fusione artistica e piccole officine; la terra verde è la classica delle fonderie e richiede di controllare l\'umidità.'],
      ["Qual è la migliore sabbia da fonderia per l'alluminio?", "Per alluminio, bronzo, argento e oro, una sabbia legata a olio come la PetroBond è una scelta comune: non richiede acqua e riproduce bene i dettagli. Non è per acciaio né ghisa."],
      ['Quali tipi di sabbia da fonderia esistono?', 'Terra verde (argilla e acqua), sabbia legata a olio (PetroBond, Delft) e sabbie con leganti chimici (resina, silicato di sodio).'],
      ['Come si prepara la sabbia PetroBond?', "Sciogli i grumi, setacciala e compattala nella staffa. Non richiede acqua. Se si è seccata, si ricondiziona con un po' d'olio."],
    ],
  },
};
const LANDING_EXTRA = {
  ca: { title: 'Sorra vermella per fondre joies i anells | PetroBond | Fundicat', h1: 'Sorra vermella per fondre joies i anells', faq: ['Es pot fer un anell amb sorra vermella de fosa?', "Sí. Es fa el motlle en sorra amb el model de l'anell, s'obre el bebedor i es cola el metall. Per a peces petites es fa servir una caixa de motlle petita."] },
  es: { title: 'Arena roja para fundir joyas y anillos | PetroBond | Fundicat', h1: 'Arena roja para fundir joyas y anillos', faq: ['¿Se puede hacer un anillo con arena roja de fundición?', 'Sí. Se hace el molde en arena con el modelo del anillo, se abre el bebedero y se cuela el metal. Para piezas pequeñas se usa una caja de moldeo pequeña.'] },
  en: { title: 'Casting sand for jewellery and rings | PetroBond | Fundicat', h1: 'Casting sand for jewellery and rings', faq: ['Can I make a ring with red casting sand?', 'Yes. You make the sand mould with the ring pattern, cut the sprue and pour the metal. For small pieces, use a small flask.'] },
  it: { title: 'Sabbia rossa per fondere gioielli e anelli | PetroBond | Fundicat', h1: 'Sabbia rossa per fondere gioielli e anelli', faq: ["Si può fare un anello con la sabbia rossa da fonderia?", "Sì. Si fa lo stampo in sabbia con il modello dell'anello, si apre il canale di colata e si cola il metallo. Per pezzi piccoli si usa una staffa piccola."] },
};
for (const lang of Object.keys(EXTRA)) {
  const s = module.exports.sand[lang];
  const x = EXTRA[lang];
  Object.assign(s, x.meta);
  s.sections = s.sections.map((sec) => (/verda|verde|green/i.test(sec[0]) ? x.green : sec));
  s.sections.splice(s.sections.length - 1, 0, ...x.sections); // abans de «Seguretat»
  s.faq.push(...x.faq);
  const L = module.exports.landing[lang];
  const le = LANDING_EXTRA[lang];
  L.title = le.title;
  L.h1 = le.h1;
  L.faq.push(le.faq);
}
