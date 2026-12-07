/* ============================================================
   DIRECTORIO DE CASA CORAL  ·  archivo fácil de editar
   ------------------------------------------------------------
   Cada lugar es un bloque { ... }. Para cambiar algo:
   - Corrige el texto entre comillas.
   - Para ocultar un lugar sin borrarlo: mostrar: false
   - Para mostrar uno de tus contactos ya confirmado: mostrar: true
   - cat (categoría): "comer", "domicilio", "noche", "tours", "mercados", "servicios"
   - erika: true  → aparece con la etiqueta "Favorito de Erika"
   - pet: true    → aparece con la etiqueta "Pet-friendly"
   - llevar: true → aparece con la etiqueta "Para llevar"
   - h (horario/tipo, el primero manda): "desayuno", "comida", "cena",
     "cafe" (café y snacks), "tacos", "bar". Ej.: h: ["tacos","cena"]
   - que_en: el mismo texto en inglés (si falta, se muestra el español)
   - google: calificación y reseñas en Google (dejar vacío si no hay)
   - tel / wa: solo números, 10 dígitos (sin +52)
   - Al terminar, pídele a Claude que vuelva a publicar la página.
   Datos revisados: 7 de diciembre de 2026 (Google vía Wanderlog
   y directorios locales). Revisar cada 6 meses.
   ============================================================ */
window.DIRECTORIO = [
  // ---------- COMER ----------
  { nombre: "Carmelitas Café", h: ["desayuno","cafe"], cat: "comer", que: "Desayunos con gran sazón y buen precio. Opciones veganas, vegetarianas y sin gluten.", que_en: "Great-tasting, well-priced breakfasts. Vegan, vegetarian and gluten-free options.", zona: "Centro", google: "4.6", resenas: "1,597", erika: true, mostrar: true },
  { nombre: "La Terracita", h: ["desayuno","comida"], cat: "comer", que: "Comida mexicana a buen precio con vista a la bahía, en el Paseo del Pescador.", que_en: "Well-priced Mexican food with a bay view, on the Paseo del Pescador.", zona: "Paseo del Pescador", google: "4.6", resenas: "1,572", erika: true, mostrar: true },
  { nombre: "Café Marina", h: ["desayuno","cafe"], cat: "comer", que: "Menú mexicano y americano frente a Playa Principal.", que_en: "Mexican and American menu facing Playa Principal.", zona: "Paseo del Pescador 9", google: "4.5", resenas: "168", erika: true, mostrar: true },
  { nombre: "Café Mael", h: ["desayuno","cafe"], cat: "comer", que: "Cafetería para desayunar y tomar un buen café. Abre hasta las 9 p.m.", que_en: "Coffee shop for breakfast and a great cup of coffee. Open until 9 p.m.", zona: "Av. Paseo del Riscal 19, Vicente Guerrero", tel: "7551259452", erika: true, mostrar: true },
  { nombre: "La Casa Vieja", h: ["desayuno"], cat: "comer", que: "Desayuno buffet en el patio de una casa antigua, con pozole. A Erika le encantó. A 7 min en auto; confirma horario del buffet.", que_en: "Breakfast buffet in the patio of an old house, with pozole. Erika loved it. 7 min by car; check the buffet hours.", zona: "Playa La Madera", tel: "7551131533", google: "4.5", resenas: "753", erika: true, mostrar: true },
  { nombre: "Margaritas Zihuatanejo", h: ["desayuno"], cat: "comer", que: "De los mejor calificados del pueblo para desayunar.", que_en: "One of the town's top-rated breakfast spots.", zona: "Playa La Madera", google: "4.7", resenas: "1,361", mostrar: true },
  { nombre: "Angustina Mezcal & Cocina", h: ["comida","cena"], cat: "comer", que: "Platillos diferentes y bebidas originales, cerca del muelle.", que_en: "Creative dishes and original drinks near the pier.", zona: "Paseo del Pescador 70", google: "4.6", resenas: "478", erika: true, mostrar: true },
  { nombre: "Marisquería Yolanda", h: ["comida"], cat: "comer", que: "Mariscos con sazón de fonda. Su caldo de langosta es imperdible. De 10 a 7.", que_en: "Home-style seafood. Don't miss the lobster soup. 10 am to 7 pm.", zona: "Av. Cuauhtémoc 82, Centro", tel: "7551244991", google: "4.2", resenas: "1,094", erika: true, mostrar: true },
  { nombre: "Restaurantes Mexicanos Any", h: ["comida","desayuno"], cat: "comer", que: "Cocina mexicana casera, de los favoritos de locales y visitantes.", que_en: "Home-style Mexican cooking, a favorite of locals and visitors.", zona: "Ejido 18, Centro", google: "4.5", resenas: "2,940", mostrar: true },
  { nombre: "Fonda Doña Licha", h: ["comida","desayuno"], cat: "comer", que: "Comida corrida tradicional, abundante y económica.", que_en: "Traditional set-menu lunch: generous and inexpensive.", zona: "Los Cocos 8, Centro", google: "4.4", resenas: "2,702", mostrar: true },
  { nombre: "El Suspiro", h: ["comida"], cat: "comer", que: "Para comer en Playa Las Gatas: mariscos frente al mar.", que_en: "Lunch on Las Gatas beach: seafood by the sea.", zona: "Playa Las Gatas", google: "4.6", resenas: "427", mostrar: true },
  { nombre: "Chines House", h: ["comida","cena"], cat: "comer", que: "La mejor comida china: platos abundantes para compartir. De 1 a 8:30 pm.", que_en: "The best Chinese food in town: big plates to share. 1 to 8:30 pm.", zona: "Av. Morelos, Centro", tel: "7555447596", wa: "7555447596", google: "4.3", resenas: "289", erika: true, mostrar: true },
  { nombre: "Mole Negro", h: ["cena"], cat: "comer", que: "Cocina mexicana con muy buenas reseñas.", que_en: "Mexican cuisine with excellent reviews.", zona: "Paseo de la Boquita, Centro", google: "4.8", resenas: "240", mostrar: true },
  { nombre: "El Leñador · Comida de Humo", h: ["cena","comida"], cat: "comer", que: "BBQ ahumado y pizzas de horno de ladrillo: brisket, pulled pork, mac and cheese. Erika pidió aquí su cena de Navidad: delicioso. De 1 a 10 pm, cierra lunes.", que_en: "Smoked BBQ and brick-oven pizza: brisket, pulled pork, mac and cheese. Erika ordered her Christmas dinner here: delicious. 1 to 10 pm, closed Mondays.", zona: "Av. Morelos 31, Centro", tel: "7551714090", google: "4.5", resenas: "167", erika: true, mostrar: true },
  { nombre: "Taquería Mi Barrio", h: ["tacos","cena"], cat: "comer", que: "La mejor taquería de Zihua y sus papas rellenas. De 2 pm a medianoche.", que_en: "The best taquería in Zihua, plus stuffed baked potatoes. 2 pm to midnight.", zona: "Nicolás Bravo 27, Centro", tel: "7551212261", google: "4.5", resenas: "131", erika: true, mostrar: true },
  { nombre: "Mercadito Zanka", h: ["cena","cafe"], cat: "mercados", pet: true, que: "La novedad: food trucks al aire libre, más de 20 puestos y música: hamburguesas, pizza, crepas, helados. Puedes ir con tu mascota. Mié a dom, 6 a 11:30 pm.", que_en: "The new hot spot: open-air food trucks, 20+ stalls and music: burgers, pizza, crêpes, ice cream. Pets welcome. Wed to Sun, 6 to 11:30 pm.", zona: "Juan Álvarez 12, Centro", google: "4.6", resenas: "745", erika: true, mostrar: true },
  { nombre: "Pizzas Locas", h: ["cena"], cat: "comer", que: "Pizzas para una noche relajada en casa o en el centro.", que_en: "Pizza for a relaxed night at home or downtown.", zona: "Vicente Guerrero 10, Centro", google: "4.5", resenas: "1,434", mostrar: true },
  { nombre: "Tasting Room · Capricho del Rey", h: ["bar","cena"], cat: "noche", que: "Tapas y copas; música en vivo los viernes.", que_en: "Tapas and drinks; live music on Fridays.", zona: "Pedro Ascencio 9, Centro", google: "4.7", resenas: "79", erika: true, mostrar: true },

  // ---------- A DOMICILIO ----------
  { nombre: "Pescados y Mariscos PKS", h: ["comida"], cat: "domicilio", que: "Pescado y marisco fresco hasta la puerta. Pide por WhatsApp lo que se te antoje cocinar.", que_en: "Fresh fish and seafood delivered to your door. Order by WhatsApp whatever you feel like cooking.", zona: "Av. Morelos, Las Salinas", tel: "7551204870", wa: "7551410495", erika: true, mostrar: true },
  { nombre: "Mandados Zankas Xpress", cat: "domicilio", que: "Mandados en Zihuatanejo: te llevan comida, súper, farmacia o lo que necesites hasta la casa. Pide por WhatsApp.", que_en: "Errand service in Zihuatanejo: they bring food, groceries, pharmacy items or whatever you need to the house. Order on WhatsApp.", tel: "7551219578", wa: "7551219578", erika: true, mostrar: true },
  { nombre: "Uber Eats", cat: "domicilio", que: "Funciona en Zihuatanejo: restaurantes, súper y antojos.", que_en: "Works in Zihuatanejo: restaurants, groceries and treats.", url: "https://www.ubereats.com/mx", mostrar: true },
  // Contactos de Erika revisados el 7-dic-2026: los de abajo con mostrar:false no tienen rastro reciente en línea. Si confirmas que siguen, cambia a mostrar: true
  { nombre: "Pollos Country", h: ["comida"], llevar: true, cat: "comer", que: "Pollo frito para llevar, perfecto para un día de alberca. De 10 am a 7 pm.", que_en: "Fried chicken to go, perfect for a pool day. 10 am to 7 pm.", zona: "Paseo de la Boquita, Centro", tel: "7555540383", google: "4.3", resenas: "203", erika: true, mostrar: true },
  { nombre: "A Comer Plebes", h: ["comida"], cat: "domicilio", que: "Pick up y delivery, por pieza o por kilo.", tel: "5537071934", erika: true, mostrar: false },
  { nombre: "Sakura Sushi Roll", h: ["comida","cena"], cat: "domicilio", que: "Sushi para llevar. Pide por WhatsApp.", que_en: "Sushi to go. Order by WhatsApp.", zona: "Cuauhtémoc 72, Centro", tel: "7551319893", wa: "7551280039", erika: true, mostrar: true },
  { nombre: "El Toro Wings", h: ["cena","cafe"], cat: "domicilio", que: "Alitas a domicilio. Pídelas por Uber Eats.", que_en: "Wings delivered. Order through Uber Eats.", url: "https://www.ubereats.com/mx/store/el-toro-wings-ixtapa-zihuatanejo/jJO3YrUkQAi41w0dpr-szQ", erika: true, mostrar: true },
  { nombre: "Panecitos Don Fer", h: ["cafe"], cat: "domicilio", que: "Pan artesanal.", tel: "7551715452", erika: true, mostrar: false },
  { nombre: "Chulito Mío", cat: "servicios", que: "Desayunos sorpresa para festejar.", tel: "7555586210", erika: true, mostrar: false },
  { nombre: "Chile Mole y Pozole", h: ["comida"], cat: "comer", que: "Pozole y antojitos.", tel: "7555549123", erika: true, mostrar: false },
  { nombre: "La Casa del Marisco", h: ["comida"], cat: "domicilio", que: "Mariscos.", tel: "7751150744", erika: true, mostrar: false },
  { nombre: "Los Panchos Pescadería", h: ["comida"], cat: "domicilio", que: "Pescados y mariscos a domicilio.", tel: "7551497650", erika: true, mostrar: false },

  // ---------- TOURS ----------
  { nombre: "Picante Cruises", cat: "tours", que: "Catamarán: snorkel en Las Gatas o Isla Ixtapa, avistamiento de ballenas y crucero al atardecer.", que_en: "Catamaran: snorkeling at Las Gatas or Ixtapa Island, whale watching and sunset cruise.", zona: "Playa El Almacén, Paseo del Morro", tel: "7555542694", url: "https://www.picantecruises.com/", google: "4.7", resenas: "250", mostrar: true },
  { nombre: "Dive Zihua", cat: "tours", que: "Buceo, snorkel y ballenas con instructores PADI. Snorkel desde unos 43 USD.", que_en: "Diving, snorkeling and whale watching with PADI instructors. Snorkeling from about 43 USD.", zona: "Pedro Ascencio 7, Centro", tel: "7551271512", url: "https://www.divezihuatanejo.com/", google: "5.0", resenas: "82", mostrar: true },
  { nombre: "Zihuatanejo Dive Center", cat: "tours", que: "Buceo, snorkel, ballenas y paseos en bici eléctrica.", que_en: "Diving, snorkeling, whales and e-bike tours.", zona: "C. Adelita 141, La Madera", tel: "7551200010", url: "http://www.scubazihuatanejo.com/", google: "4.9", resenas: "52", mostrar: true },
  { nombre: "Yates Ixtapa · Yate KAI", cat: "tours", que: "Paseos privados en yate con Herwin Muñoz: atardecer, bahía y celebraciones. Sale de Marina Ixtapa. Pregunta precios y horarios por WhatsApp.", que_en: "Private yacht trips with Herwin Muñoz: sunset, bay cruises and celebrations. Departs from Marina Ixtapa. Ask for prices and times on WhatsApp.", zona: "Marina Ixtapa", tel: "7551300631", wa: "7551300631", mostrar: true },
  { nombre: "Alber.Tours · Paddle board", cat: "tours", que: "Recorridos en paddle board por la bahía de Zihuatanejo con instructor certificado por SECTUR: tabla, chaleco e instrucción incluidos. 30 min en la arena y 90 en el mar. Sábados, desde 3 personas, previa reservación.", que_en: "Paddle board tours in Zihuatanejo Bay with a SECTUR-certified instructor: board, life vest and lesson included. 30 min on the sand and 90 on the water. Saturdays, from 3 people, by reservation.", zona: "Bahía de Zihuatanejo", tel: "7551001219", wa: "7551001219", url: "https://alber.tours/paddle-surf-ixtapa-zihuatanejo/", mostrar: true },
  { nombre: "Creativos Estudio", cat: "servicios", que: "Sesión de fotos en la playa con Gabriel Hernández.", tel: "4434652500", url: "https://www.instagram.com/creativosgaboohg/", erika: true, mostrar: false },

  // ---------- DE NOCHE (diversión sana: bailar, cantar, música) ----------
  { nombre: "El Canto de las Sirenas", h: ["bar"], cat: "noche", que: "Música en vivo de martes a sábado desde las 10 pm; a veces se arma el baile y hay jam sessions. Cierra lunes.", que_en: "Live music Tuesday to Saturday from 10 pm; sometimes people dance and there are jam sessions. Closed Mondays.", zona: "Paseo de Zihuatanejo Oriente", mostrar: true },
  { nombre: "Bandidos de Zihua", h: ["bar","cena"], cat: "noche", que: "Salsa, música cubana y romántica en vivo de martes a sábado, con botanas y cena.", que_en: "Live salsa, Cuban and romantic music Tuesday to Saturday, with snacks and dinner.", zona: "Pedro Ascencio 2, Centro", mostrar: true },
  { nombre: "La Katrina", h: ["bar"], cat: "noche", que: "Mezcalería al aire libre en el Paseo del Pescador, con cocteles y música en vivo algunos jueves a sábado.", que_en: "Open-air mezcal bar on the Paseo del Pescador, with cocktails and live music some Thursdays to Saturdays.", zona: "Paseo del Pescador 70", mostrar: true },
  { nombre: "Zorro's Bar", h: ["bar"], cat: "noche", que: "Bar en Ixtapa para turistas nacionales y extranjeros: karaoke, mesa de billar, bingo y deportes en pantalla.", que_en: "Ixtapa bar popular with visitors: karaoke, pool table, bingo and sports on screen.", zona: "Plaza Galerías, Ixtapa", google: "4.4", resenas: "83", erika: true, mostrar: true },
  // ---------- MERCADOS ----------
  { nombre: "Mercado Municipal", h: ["desayuno","comida"], cat: "mercados", que: "Frutas, mariscos, comida corrida casera y económica.", que_en: "Fruit, seafood and cheap home-style set lunches.", zona: "Centro", google: "4.2", resenas: "8,369", erika: true, mostrar: true },
  { nombre: "Mercado de Artesanías 5 de Mayo", cat: "mercados", que: "Textiles, plata, conchas y recuerditos. Regatea con amabilidad.", que_en: "Textiles, silver, shells and souvenirs. Bargain kindly.", zona: "Centro, cerca del muelle", google: "4.5", resenas: "1,373", mostrar: true }
];
