// Base de datos completa de Perfumes y Sets del catálogo Multi Fragance RD
const productos = [
    // --- PÁGINA 2: CLUB DE NUIT ---
    { id: 1, nombre: "Club De Nuit Intense", marca: "Armaf", categoria: "perfume", precio: 1650, imagen: "img/Club De Nuit Intense.jpg" },
    { id: 2, nombre: "Club De Nuit Woman", marca: "Armaf", categoria: "perfume", precio: 1700, imagen: "img/Club De Nuit Woman.jpg" },
    { id: 3, nombre: "Club De Nuit Iconic", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Club De Nuit Iconic.jpg" },
    { id: 4, nombre: "Club De Nuit Untold", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Club De Nuit Untold.jpg" },
    { id: 5, nombre: "Club De Nuit Imperiale", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Club De Nuit Imperiale.jpg" },
    { id: 6, nombre: "Club De Nuit Urban", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Club De Nuit Urban.jpg" },
    { id: 7, nombre: "Club De Nuit Sillage", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Club De Nuit Sillage.jpg" },
    { id: 8, nombre: "Club De Nuit Maleka", marca: "Armaf", categoria: "perfume", precio: 2000, imagen: "img/Club De Nuit Maleka.jpg" },
    { id: 9, nombre: "Club De Nuit Intense Woman", marca: "Armaf", categoria: "perfume", precio: 2000, imagen: "img/Club De Nuit Intense Woman.jpg" },

    // --- PÁGINA 3: ODYSSEY ---
    { id: 10, nombre: "Odyssey Mandarin Sky (Pequeño 60ml)", marca: "Armaf", categoria: "perfume", precio: 1700, imagen: "img/Odyssey Mandarin Sky.jpg" },
    { id: 11, nombre: "Odyssey Mandarin Sky (Normal 100ml)", marca: "Armaf", categoria: "perfume", precio: 1850, imagen: "img/Odyssey Mandarin Sky.jpg" },
    { id: 12, nombre: "Odyssey Mandarin Sky (Jumbo 200ml)", marca: "Armaf", categoria: "perfume", precio: 2000, imagen: "img/Odyssey Mandarin Sky.jpg" },
    { id: 13, nombre: "Odyssey Candee", marca: "Armaf", categoria: "perfume", precio: 1700, imagen: "img/Odyssey Candee.jpg" },
    { id: 14, nombre: "Odyssey Dubai Chocolate", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Odyssey Dubai Chocolate.jpg" },
    { id: 15, nombre: "Odyssey Wild One", marca: "Armaf", categoria: "perfume", precio: 1700, imagen: "img/Odyssey Wild One.jpg" },
    { id: 16, nombre: "Odyssey Mega (Pequeño 60ml)", marca: "Armaf", categoria: "perfume", precio: 2300, imagen: "img/Odyssey Mega.jpg" },
    { id: 17, nombre: "Odyssey Mega (Normal 100ml)", marca: "Armaf", categoria: "perfume", precio: 3100, imagen: "img/Odyssey Mega.jpg" },
    { id: 18, nombre: "Odyssey Aoud", marca: "Armaf", categoria: "perfume", precio: 1700, imagen: "img/Odyssey Aoud.jpg" },

    // --- PÁGINA 4: ODYSSEY & LATTAFA YARA ---
    { id: 19, nombre: "Odyssey Aqua (Pequeño 60ml)", marca: "Armaf", categoria: "perfume", precio: 1500, imagen: "img/Odyssey Aqua.jpg" },
    { id: 20, nombre: "Odyssey Aqua (Normal 100ml)", marca: "Armaf", categoria: "perfume", precio: 1800, imagen: "img/Odyssey Aqua.jpg" },
    { id: 21, nombre: "Odyssey Spectra", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Odyssey Spectra.jpg" },
    { id: 22, nombre: "Odyssey White", marca: "Armaf", categoria: "perfume", precio: 1700, imagen: "img/Odyssey White.jpg" },
    { id: 23, nombre: "Odyssey Artisto", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Odyssey Artisto.jpg" },
    { id: 24, nombre: "Odyssey Homme", marca: "Armaf", categoria: "perfume", precio: 1700, imagen: "img/Odyssey Homme.jpg" },
    { id: 25, nombre: "Lattafa Yara Naranja (Tous)", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Lattafa Yara Naranja.jpg" },
    { id: 26, nombre: "Lattafa Yara Candy", marca: "Lattafa", categoria: "perfume", precio: 1700, imagen: "img/Lattafa Yara Candy.jpg" },
    { id: 27, nombre: "Lattafa Yara Rosado", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Lattafa Yara Rosado.jpg" },

    // --- PÁGINA 5: YARA, ASAD, CK, NOW, INVICTUS ---
    { id: 28, nombre: "Lattafa Yara Blanco (Moi)", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Lattafa Yara Blanco.jpg" },
    { id: 29, nombre: "Asad Bourbon", marca: "Lattafa", categoria: "perfume", precio: 1700, imagen: "img/Asad Bourbon.jpg" },
    { id: 30, nombre: "Asad Negro", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Asad Negro.jpg" },
    { id: 31, nombre: "Asad Azul (Zanzibar)", marca: "Lattafa", categoria: "perfume", precio: 1700, imagen: "img/Asad Azul.jpg" },
    { id: 32, nombre: "CK Be Negro", marca: "Calvin Klein", categoria: "perfume", precio: 1900, imagen: "img/CK Be Negro.jpg" },
    { id: 33, nombre: "Now Negro", marca: "Rave / Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Now Negro.jpg" },
    { id: 34, nombre: "CK One", marca: "Calvin Klein", categoria: "perfume", precio: 1700, imagen: "img/CK One.jpg" },
    { id: 35, nombre: "Now Rosado", marca: "Rave / Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Now Rosado.jpg" },
    { id: 36, nombre: "Invictus", marca: "Paco Rabanne", categoria: "perfume", precio: 4500, imagen: "img/Invictus.jpg" },

    // --- PÁGINA 6: FATIMA, HAYAATI, BADE'E AL OUD ---
    { id: 37, nombre: "Fatima Rosado", marca: "Zimaya", categoria: "perfume", precio: 1500, imagen: "img/Fatima Rosado.jpg" },
    { id: 38, nombre: "Hayaati Negro", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Hayaati Negro.jpg" },
    { id: 39, nombre: "Hayaati Azul (Al Maleky)", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Hayaati Azul.jpg" },
    { id: 40, nombre: "Hayaati Rosado (Florence)", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Hayaati Rosado.jpg" },
    { id: 41, nombre: "Hayaati Blanco (Gold Elixir)", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Hayaati Blanco.jpg" },
    { id: 42, nombre: "Lattafa Noble Blush", marca: "Lattafa", categoria: "perfume", precio: 1700, imagen: "img/Lattafa Noble Blush.jpg" },
    { id: 43, nombre: "Lattafa Honor & Glory", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Lattafa Honor & Glory.jpg" },
    { id: 44, nombre: "Lattafa Amethyst", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Lattafa Amethyst.jpg" },
    { id: 45, nombre: "Lattafa Sublime", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Lattafa Sublime.jpg" },

    // --- PÁGINA 7: ECLAIRE, ISHQ AL SHUYUKH, BARAKKAT ---
    { id: 46, nombre: "Lattafa Eclaire", marca: "Lattafa", categoria: "perfume", precio: 1600, imagen: "img/Lattafa Eclaire.jpg" },
    { id: 47, nombre: "Lattafa Eclaire Pistachio", marca: "Lattafa", categoria: "perfume", precio: 1900, imagen: "img/Lattafa Eclaire Pistachio.jpg" },
    { id: 48, nombre: "Lattafa Eclaire Banoffi", marca: "Lattafa", categoria: "perfume", precio: 1900, imagen: "img/Lattafa Eclaire Banoffi.jpg" },
    { id: 49, nombre: "Lattafa Ishq Al Shuyukh Silver", marca: "Lattafa", categoria: "perfume", precio: 1950, imagen: "img/Lattafa Ishq Al Shuyukh Silver.jpg" },
    { id: 50, nombre: "Lattafa Ishq Al Shuyukh Gold", marca: "Lattafa", categoria: "perfume", precio: 1950, imagen: "img/Lattafa Ishq Al Shuyukh Gold.jpg" },
    { id: 51, nombre: "Barakkat Caja Roja", marca: "Fragrance World", categoria: "perfume", precio: 1500, imagen: "img/Barakkat Caja Roja.jpg" },
    { id: 52, nombre: "Barakkat Caja Blanca", marca: "Fragrance World", categoria: "perfume", precio: 1500, imagen: "img/Barakkat Caja Blanca.jpg" },
    { id: 53, nombre: "Marigold", marca: "Lattafa", categoria: "perfume", precio: 1600, imagen: "img/Marigold.jpg" },
    { id: 54, nombre: "Opulent Dubai", marca: "Lattafa", categoria: "perfume", precio: 2100, imagen: "img/Opulent Dubai.jpg" },

    // --- PÁGINA 8: KHAMRAH & GAME OF SPADES ---
    { id: 55, nombre: "Khamrah Dukhan", marca: "Lattafa", categoria: "perfume", precio: 1900, imagen: "img/Khamrah Dukhan.jpg" },
    { id: 56, nombre: "Khamrah Qahwa", marca: "Lattafa", categoria: "perfume", precio: 1700, imagen: "img/Khamrah Qahwa.jpg" },
    { id: 57, nombre: "Khamrah Original", marca: "Lattafa", categoria: "perfume", precio: 1600, imagen: "img/Khamrah Original.jpg" },
    { id: 58, nombre: "Khamrah Waha", marca: "Lattafa", categoria: "perfume", precio: 2200, imagen: "img/Khamrah Waha.jpg" },
    { id: 59, nombre: "Game of Spades King", marca: "Jo Milano", categoria: "perfume", precio: 3100, imagen: "img/Game of Spades King.jpg" },
    { id: 60, nombre: "Game of Spades Queen", marca: "Jo Milano", categoria: "perfume", precio: 3000, imagen: "img/Game of Spades Queen.jpg" },
    { id: 61, nombre: "Game of Spades Wildcard", marca: "Jo Milano", categoria: "perfume", precio: 3000, imagen: "img/Game of Spades Wildcard.jpg" },
    { id: 62, nombre: "Game of Spades Full-House", marca: "Jo Milano", categoria: "perfume", precio: 3000, imagen: "img/Game of Spades Full-House.jpg" },
    { id: 63, nombre: "Game of Spades Double Bonus", marca: "Jo Milano", categoria: "perfume", precio: 3000, imagen: "img/Game of Spades Double Bonus.jpg" },

    // --- PÁGINA 9: GAME OF SPADES & PHANTOM ---
    { id: 64, nombre: "Game of Spades Royale", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Royale.jpg" },
    { id: 65, nombre: "Game of Spades Rouge", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Rouge.jpg" },
    { id: 66, nombre: "Game of Spades Rouge Rojo", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Rouge Rojo.jpg" },
    { id: 67, nombre: "Game of Spades High Roller", marca: "Jo Milano", categoria: "perfume", precio: 3200, imagen: "img/Game of Spades High Roller.jpg" },
    { id: 68, nombre: "Phantom", marca: "Paco Rabanne", categoria: "perfume", precio: 4600, imagen: "img/Phantom.jpg" },
    { id: 69, nombre: "Game of Spades Win", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Win.jpg" },
    { id: 70, nombre: "Game of Spades Boston", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Boston.jpg" },
    { id: 71, nombre: "Game of Spades Moon", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Moon.jpg" },
    { id: 72, nombre: "Game of Spades Bid", marca: "Jo Milano", categoria: "perfume", precio: 3100, imagen: "img/Game of Spades Bid.jpg" },

    // --- PÁGINA 10: GAME OF SPADES & AL HARAMAIN ---
    { id: 73, nombre: "Game of Spades Blind-Bid", marca: "Jo Milano", categoria: "perfume", precio: 3100, imagen: "img/Game of Spades Blind-Bid.jpg" },
    { id: 74, nombre: "Game of Spades Emerald", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Emerald.jpg" },
    { id: 75, nombre: "Game of Spades Diamond", marca: "Jo Milano", categoria: "perfume", precio: 3100, imagen: "img/Game of Spades Diamond.jpg" },
    { id: 76, nombre: "Game of Spades Opal", marca: "Jo Milano", categoria: "perfume", precio: 3000, imagen: "img/Game of Spades Opal.jpg" },
    { id: 77, nombre: "Game of Spades Ruby", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades Ruby.jpg" },
    { id: 78, nombre: "Game of Spades All-In", marca: "Jo Milano", categoria: "perfume", precio: 2950, imagen: "img/Game of Spades All-In.jpg" },
    { id: 79, nombre: "Game of Spades Topaz", marca: "Jo Milano", categoria: "perfume", precio: 3100, imagen: "img/Game of Spades Topaz.jpg" },
    { id: 80, nombre: "Haramain Amber Oud Aqua Dubai", marca: "Al Haramain", categoria: "perfume", precio: 1900, imagen: "img/Haramain Amber Oud Aqua Dubai.jpg" },
    { id: 81, nombre: "Haramain Amber Oud Ruby Edition", marca: "Al Haramain", categoria: "perfume", precio: 2500, imagen: "img/Haramain Amber Oud Ruby Edition.jpg" },

    // --- PÁGINA 11: STALLION 53 & RARE REEF ---
    { id: 82, nombre: "Stallion 53 Original", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 Original.jpg" },
    { id: 83, nombre: "Stallion 53 9 to 9", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 9 to 9.jpg" },
    { id: 84, nombre: "Stallion 53 Uomo Intense", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 Uomo Intense.jpg" },
    { id: 85, nombre: "Stallion 53 Mandora", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 Mandora.jpg" },
    { id: 86, nombre: "Stallion 53 Blue Stallion", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 Blue Stallion.jpg" },
    { id: 87, nombre: "Stallion 53 Elixir 88", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 Elixir 88.jpg" },
    { id: 88, nombre: "Rare Reef Azul", marca: "Afnan", categoria: "perfume", precio: 2300, imagen: "img/Rare Reef Azul.jpg" },
    { id: 89, nombre: "Stallion 53 Donna Intense", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 Donna Intense.jpg" },
    { id: 90, nombre: "Stallion 53 Intenso", marca: "Stallion 53", categoria: "perfume", precio: 1500, imagen: "img/Stallion 53 Intenso.jpg" },

    // --- PÁGINA 12: DUNESCAPE, DAVIDOFF, HAYA, QAED AL FURSAN ---
    { id: 91, nombre: "Dunescape", marca: "Armaf", categoria: "perfume", precio: 2300, imagen: "img/Dunescape.jpg" },
    { id: 92, nombre: "Freezer", marca: "Perfume", categoria: "perfume", precio: 2800, imagen: "img/Freezer.jpg" },
    { id: 93, nombre: "Davidoff Cool Water", marca: "Davidoff", categoria: "perfume", precio: 1900, imagen: "img/Davidoff Cool Water.jpg" },
    { id: 94, nombre: "Lattafa Haya Rojo", marca: "Lattafa", categoria: "perfume", precio: 1800, imagen: "img/Lattafa Haya Rojo.jpg" },
    { id: 95, nombre: "Lattafa Haya Rosado", marca: "Lattafa", categoria: "perfume", precio: 1800, imagen: "img/Lattafa Haya Rosado.jpg" },
    { id: 96, nombre: "Lattafa Haya Azul", marca: "Lattafa", categoria: "perfume", precio: 1800, imagen: "img/Lattafa Haya Azul.jpg" },
    { id: 97, nombre: "Qaed Al Fursan Marrón (Untamed)", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Qaed Al Fursan Marrón.jpg" },
    { id: 98, nombre: "Qaed Al Fursan Blanco (Unlimited)", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Qaed Al Fursan Blanco.jpg" },
    { id: 99, nombre: "Qaed Al Fursan Negro", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Qaed Al Fursan Negro.jpg" },

    // --- PÁGINA 13: FAKHAR, AMEERAT, CONFESSION, FANTASY ---
    { id: 100, nombre: "Fakhar Negro", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Fakhar Negro.jpg" },
    { id: 101, nombre: "Fakhar Blanco", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Fakhar Blanco.jpg" },
    { id: 102, nombre: "Fakhar Dorado", marca: "Lattafa", categoria: "perfume", precio: 1500, imagen: "img/Fakhar Dorado.jpg" },
    { id: 103, nombre: "Ameerat Al Arab Rojo", marca: "Asdaaf / Lattafa", categoria: "perfume", precio: 1800, imagen: "img/Ameerat Al Arab Rojo.jpg" },
    { id: 104, nombre: "Ameerat Al Arab Negro", marca: "Asdaaf / Lattafa", categoria: "perfume", precio: 1800, imagen: "img/Ameerat Al Arab Negro.jpg" },
    { id: 105, nombre: "Ameerat Al Arab Rosado", marca: "Asdaaf / Lattafa", categoria: "perfume", precio: 1800, imagen: "img/Ameerat Al Arab Rosado.jpg" },
    { id: 106, nombre: "His Confession", marca: "Lattafa", categoria: "perfume", precio: 1950, imagen: "img/His Confession.jpg" },
    { id: 107, nombre: "Her Confession", marca: "Lattafa", categoria: "perfume", precio: 1950, imagen: "img/Her Confession.jpg" },
    { id: 108, nombre: "Fantasy", marca: "Britney Spears", categoria: "perfume", precio: 1650, imagen: "img/Fantasy.jpg" },

    // --- PÁGINA 14: JOOP, HARAMAIN GOLD, LIQUID BRUN, VINTAGE RADIO ---
    { id: 109, nombre: "Joop! Homme", marca: "Joop!", categoria: "perfume", precio: 1600, imagen: "img/Joop! Homme.jpg" },
    { id: 110, nombre: "Haramain Amber Oud Gold 60ml", marca: "Al Haramain", categoria: "perfume", precio: 1800, imagen: "img/Haramain Amber Oud Gold.jpg" },
    { id: 111, nombre: "Haramain Amber Oud Gold 120ml", marca: "Al Haramain", categoria: "perfume", precio: 2300, imagen: "img/Haramain Amber Oud Gold.jpg" },
    { id: 112, nombre: "Haramain Amber Oud Gold 100ml", marca: "Al Haramain", categoria: "perfume", precio: 2800, imagen: "img/Haramain Amber Oud Gold100ml.jpg" },
    { id: 113, nombre: "Haramain Amber Oud Gold 200ml", marca: "Al Haramain", categoria: "perfume", precio: 3100, imagen: "img/Haramain Amber Oud Gold 200ml.jpg" },
    { id: 114, nombre: "Liquid Brun", marca: "French Avenue", categoria: "perfume", precio: 2100, imagen: "img/Liquid Brun.jpg" },
    { id: 115, nombre: "Lattafa Universe", marca: "Lattafa", categoria: "perfume", precio: 1900, imagen: "img/Lattafa Universe.jpg" },
    { id: 116, nombre: "Lattafa Vintage Radio", marca: "Lattafa", categoria: "perfume", precio: 1800, imagen: "img/Lattafa Vintage Radio.jpg" },
    { id: 117, nombre: "Lattafa New York", marca: "Lattafa", categoria: "perfume", precio: 2200, imagen: "img/Lattafa New York.jpg" },

    // --- PÁGINA 15: 1 MILLION, HAWAS, DIESEL, KINGDOM, ATLAS ---
    { id: 118, nombre: "One Million", marca: "Paco Rabanne", categoria: "perfume", precio: 4500, imagen: "img/One Million.jpg" },
    { id: 119, nombre: "Hawas Fire", marca: "Rasasi", categoria: "perfume", precio: 1900, imagen: "img/Hawas Fire.jpg" },
    { id: 120, nombre: "Hawas Malibú", marca: "Rasasi", categoria: "perfume", precio: 2300, imagen: "img/Hawas Malibú.jpg" },
    { id: 121, nombre: "Hawas Elixir", marca: "Rasasi", categoria: "perfume", precio: 1900, imagen: "img/Hawas Elixir.jpg" },
    { id: 122, nombre: "Hawas Ice", marca: "Rasasi", categoria: "perfume", precio: 1950, imagen: "img/Hawas Ice.jpg" },
    { id: 123, nombre: "Diesel Plus Masculine", marca: "Diesel", categoria: "perfume", precio: 950, imagen: "img/Diesel Plus Masculine.jpg" },
    { id: 124, nombre: "The Kingdom", marca: "Lattafa", categoria: "perfume", precio: 1950, imagen: "img/The Kingdom.jpg" },
    { id: 125, nombre: "Lattafa Atlas", marca: "Lattafa", categoria: "perfume", precio: 1900, imagen: "img/Lattafa Atlas.jpg" },
    { id: 126, nombre: "Eter Arabia Sky", marca: "Armaf", categoria: "perfume", precio: 2600, imagen: "img/Eter Arabia Sky.jpg" },

    // --- PÁGINA 16: AFNAN 9PM / 9AM & MUSAMAM ---
    { id: 127, nombre: "9pm Night Out", marca: "Afnan", categoria: "perfume", precio: 2200, imagen: "img/9pm Night Out.jpg" },
    { id: 128, nombre: "9am Dive", marca: "Afnan", categoria: "perfume", precio: 1700, imagen: "img/9am Dive.jpg" },
    { id: 129, nombre: "9am Pour Femme Rosa", marca: "Afnan", categoria: "perfume", precio: 1700, imagen: "img/9am Pour Femme Rosa.jpg" },
    { id: 130, nombre: "9am Original", marca: "Afnan", categoria: "perfume", precio: 1700, imagen: "img/9am Original.jpg" },
    { id: 131, nombre: "9pm Original", marca: "Afnan", categoria: "perfume", precio: 1600, imagen: "img/9pm Original.jpg" },
    { id: 132, nombre: "9pm Elixir", marca: "Afnan", categoria: "perfume", precio: 1900, imagen: "img/9pm Elixir.jpg" },
    { id: 133, nombre: "9pm Pour Femme", marca: "Afnan", categoria: "perfume", precio: 1800, imagen: "img/9am Pour Femme.jpg" },
    { id: 134, nombre: "Musamam Negro", marca: "Lattafa", categoria: "perfume", precio: 2600, imagen: "img/Musamam Negro.jpg" },
    { id: 135, nombre: "Musamam Blanco", marca: "Lattafa", categoria: "perfume", precio: 2300, imagen: "img/Musamam Blanco.jpg" },

    // --- PÁGINA 17: TURATHI, CHANEL N°5, CURVE, ROME ---
    { id: 136, nombre: "Turathi Electric", marca: "Afnan", categoria: "perfume", precio: 2300, imagen: "img/Turathi Electric.jpg" },
    { id: 137, nombre: "Turathi Azul", marca: "Afnan", categoria: "perfume", precio: 2250, imagen: "img/Turathi Azul.jpg" },
    { id: 138, nombre: "Chanel N°5", marca: "Chanel", categoria: "perfume", precio: 0, imagen: "img/Chanel N°5.jpg" },
    { id: 139, nombre: "Curve Verde", marca: "Liz Claiborne", categoria: "perfume", precio: 2000, imagen: "img/Curve Verde.jpg" },
    { id: 140, nombre: "Rome Lucky", marca: "Bharara", categoria: "perfume", precio: 2100, imagen: "img/Rome Lucky.jpg" },
    { id: 141, nombre: "Rome Extradose", marca: "Bharara", categoria: "perfume", precio: 2100, imagen: "img/Rome Extradose.jpg" },
    { id: 142, nombre: "Rome Original", marca: "Bharara", categoria: "perfume", precio: 2300, imagen: "img/Rome Original.jpg" },
    { id: 143, nombre: "Rome Ivory Pour Femme", marca: "Bharara", categoria: "perfume", precio: 2100, imagen: "img/Rome Ivory Pour Femme.jpg" },
    { id: 144, nombre: "Rome Bomba", marca: "Bharara", categoria: "perfume", precio: 2100, imagen: "img/Rome Bomba.jpg" },

    // --- PÁGINA 18: PERRY ELLIS, VERSACE EROS, JEAN LOWE, AZZARO ---
    { id: 145, nombre: "Perry Ellis 360 Red Hombre", marca: "Perry Ellis", categoria: "perfume", precio: 2300, imagen: "img/Perry Ellis 360 Red Hombre.jpg" },
    { id: 146, nombre: "Perry Ellis 360 For Men", marca: "Perry Ellis", categoria: "perfume", precio: 2300, imagen: "img/Perry Ellis 360 For Men.jpg" },
    { id: 147, nombre: "Perry Ellis 360 Mujer", marca: "Perry Ellis", categoria: "perfume", precio: 2300, imagen: "img/Perry Ellis 360 Mujer.jpg" },
    { id: 148, nombre: "Versace Eros", marca: "Versace", categoria: "perfume", precio: 3500, imagen: "img/Versace Eros.jpg" },
    { id: 149, nombre: "Versace Eros Flame", marca: "Versace", categoria: "perfume", precio: 3600, imagen: "img/Versace Eros Flame.jpg" },
    { id: 150, nombre: "Versace Eros Najim", marca: "Versace", categoria: "perfume", precio: 3700, imagen: "img/Versace Eros Najim.jpg" },
    { id: 151, nombre: "Jean Lowe Vibe", marca: "Maison Alhambra", categoria: "perfume", precio: 1800, imagen: "img/Jean Lowe Vibe.jpg" },
    { id: 152, nombre: "Jean Lowe Immortel", marca: "Maison Alhambra", categoria: "perfume", precio: 1800, imagen: "img/Jean Lowe Immortel.jpg" },
    { id: 153, nombre: "Azzaro The Most Wanted", marca: "Azzaro", categoria: "perfume", precio: 0, imagen: "img/Azzaro The Most Wanted.jpg" },

    // --- PÁGINA 19: NAUTICA, CH, ZIMAYA, MOSCHINO, NITRO, BHARARA ---
    { id: 154, nombre: "Nautica Voyage", marca: "Nautica", categoria: "perfume", precio: 1400, imagen: "img/Nautica Voyage.jpg" },
    { id: 155, nombre: "Carolina Herrera La Bomba", marca: "Carolina Herrera", categoria: "perfume", precio: 9500, imagen: "img/Carolina Herrera La Bomba.jpg" },
    { id: 156, nombre: "Zimaya Rabab", marca: "Zimaya", categoria: "perfume", precio: 1500, imagen: "img/Zimaya Rabab.jpg" },
    { id: 157, nombre: "Moschino Toy 2", marca: "Moschino", categoria: "perfume", precio: 3100, imagen: "img/Moschino Toy 2.jpg" },
    { id: 158, nombre: "Moschino Toy 2 Bubble Gum", marca: "Moschino", categoria: "perfume", precio: 3100, imagen: "img/Moschino Toy 2 Bubble Gum.jpg" },
    { id: 159, nombre: "Moschino Toy Boy Negro", marca: "Moschino", categoria: "perfume", precio: 3100, imagen: "img/Moschino Toy Boy Negro.jpg" },
    { id: 160, nombre: "Nitro Red", marca: "Dumont", categoria: "perfume", precio: 1900, imagen: "img/Nitro Red.jpg" },
    { id: 161, nombre: "Nitro White", marca: "Dumont", categoria: "perfume", precio: 1700, imagen: "img/Nitro White.jpg" },
    { id: 162, nombre: "Bharara King", marca: "Bharara", categoria: "perfume", precio: 0, imagen: "img/Bharara King.jpg" },

    // --- PÁGINA 20: LOLITA, ORIENTICA, MONTBLANC, ARIANA, COCO, ANA ABIYEDH, SWY ---
    { id: 163, nombre: "Lolita Lempicka", marca: "Lolita Lempicka", categoria: "perfume", precio: 3100, imagen: "img/Lolita Lempicka.jpg" },
    { id: 164, nombre: "Orientica", marca: "Orientica", categoria: "perfume", precio: 2100, imagen: "img/Orientica.jpg" },
    { id: 165, nombre: "Montblanc Explorer", marca: "Montblanc", categoria: "perfume", precio: 3800, imagen: "img/Montblanc Explorer.jpg" },
    { id: 166, nombre: "Ariana Grande Cloud", marca: "Ariana Grande", categoria: "perfume", precio: 3700, imagen: "img/Ariana Grande Cloud.jpg" },
    { id: 167, nombre: "Ariana Grande Thank U Next", marca: "Ariana Grande", categoria: "perfume", precio: 4500, imagen: "img/Ariana Grande Thank U Next.jpg" },
    { id: 168, nombre: "Coco Chanel", marca: "Chanel", categoria: "perfume", precio: 0, imagen: "img/Coco Chanel.jpg" },
    { id: 169, nombre: "Ana Abiyedh Blanco", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Ana Abiyedh Blanco.jpg" },
    { id: 170, nombre: "Ana Abiyedh Coral", marca: "Lattafa", categoria: "perfume", precio: 1400, imagen: "img/Ana Abiyedh Coral.jpg" },
    { id: 171, nombre: "Stronger With You", marca: "Emporio Armani", categoria: "perfume", precio: 5500, imagen: "img/Stronger With You.jpg" },

    // --- PÁGINA 21: VULCAN, RAYHAAN, LIGHT BLUE, 212, YUM YUM ---
    { id: 172, nombre: "Vulcan Azul (Feu)", marca: "French Avenue", categoria: "perfume", precio: 2250, imagen: "img/Vulcan Azul.jpg" },
    { id: 173, nombre: "Rayhaan Tropical Vibe", marca: "Rayhaan", categoria: "perfume", precio: 2200, imagen: "img/Rayhaan Tropical Vibe.jpg" },
    { id: 174, nombre: "Rayhaan Elixir", marca: "Rayhaan", categoria: "perfume", precio: 1900, imagen: "img/Rayhaan Elixir.jpg" },
    { id: 175, nombre: "Light Blue Mujer", marca: "Dolce & Gabbana", categoria: "perfume", precio: 3200, imagen: "img/Light Blue Mujer.jpg" },
    { id: 176, nombre: "Light Blue Hombre", marca: "Dolce & Gabbana", categoria: "perfume", precio: 3200, imagen: "img/Light Blue Hombre.jpg" },
    { id: 177, nombre: "212 Men NYC", marca: "Carolina Herrera", categoria: "perfume", precio: 4100, imagen: "img/212 Men NYC.jpg" },
    { id: 178, nombre: "212 Men Sexy", marca: "Carolina Herrera", categoria: "perfume", precio: 4500, imagen: "img/212 Men Sexy.jpg" },
    { id: 179, nombre: "Yum Yum", marca: "Armaf", categoria: "perfume", precio: 1900, imagen: "img/Yum Yum.jpg" },
    { id: 180, nombre: "212 VIP Black", marca: "Carolina Herrera", categoria: "perfume", precio: 4500, imagen: "img/212 VIP Black.jpg" },

    // --- PÁGINA 22: LACOSTE, LEGEND, SUPREMACY, NAUTICA N-83, ISSEY, RED DOOR, ATLANTIS ---
    { id: 181, nombre: "Lacoste Blanco L.12.12", marca: "Lacoste", categoria: "perfume", precio: 2900, imagen: "img/Lacoste Blanco L.12.12.jpg" },
    { id: 182, nombre: "Montblanc Legend", marca: "Montblanc", categoria: "perfume", precio: 2900, imagen: "img/Montblanc Legend.jpg" },
    { id: 183, nombre: "Freeze Flame", marca: "Perfume", categoria: "perfume", precio: 2500, imagen: "img/Freeze Flame.jpg" },
    { id: 184, nombre: "Supremacy Collector's Edition", marca: "Afnan", categoria: "perfume", precio: 2600, imagen: "img/Supremacy Collector.jpg" },
    { id: 185, nombre: "Supremacy In Heaven", marca: "Afnan", categoria: "perfume", precio: 1700, imagen: "img/Supremacy In Heaven.jpg" },
    { id: 186, nombre: "Nautica Voyage N-83", marca: "Nautica", categoria: "perfume", precio: 1400, imagen: "img/Nautica Voyage N-83.jpg" },
    { id: 187, nombre: "Issey Miyake L'Eau d'Issey", marca: "Issey Miyake", categoria: "perfume", precio: 2700, imagen: "img/Issey Miyake L'Eau d'Issey.jpg" },
    { id: 188, nombre: "Elizabeth Arden Red Door", marca: "Elizabeth Arden", categoria: "perfume", precio: 2100, imagen: "img/Elizabeth Arden Red Door.jpg" },
    { id: 189, nombre: "Atlantis Aether", marca: "French Avenue", categoria: "perfume", precio: 2600, imagen: "img/Atlantis Aether.jpg" },

    // --- PÁGINAS 23 A 26: TODOS LOS SETS DEL CATÁLOGO ---
    { id: 190, nombre: "Set Yara 2 Piezas", marca: "Lattafa", categoria: "set", precio: 2600, imagen: "img/Set Yara 2 Piezas.jpg" },
    { id: 191, nombre: "Set Yara 4 Piezas Mini", marca: "Lattafa", categoria: "set", precio: 2300, imagen: "img/Set Yara 4 Piezas Mini.jpg" },
    { id: 192, nombre: "Set Yara", marca: "Lattafa", categoria: "set", precio: 1850, imagen: "img/Set Yara.jpg" },
    { id: 193, nombre: "Set Universe", marca: "Lattafa", categoria: "set", precio: 3200, imagen: "img/Set Universe.jpg" },
    { id: 194, nombre: "Set Eclaire", marca: "Lattafa", categoria: "set", precio: 3100, imagen: "img/Set Eclaire.jpg" },
    { id: 195, nombre: "Set Yum Yum", marca: "Armaf", categoria: "set", precio: 1850, imagen: "img/Set Yum Yum.jpg" },
    { id: 196, nombre: "Set Club de Nuit Hombre", marca: "Armaf", categoria: "set", precio: 2800, imagen: "img/Set Club de Nuit Hombre.jpg" },
    { id: 197, nombre: "Set Club de Nuit Mujer", marca: "Armaf", categoria: "set", precio: 2800, imagen: "img/Set Club de Nuit Mujer.jpg" },
    { id: 198, nombre: "Set Stallion 53", marca: "Stallion 53", categoria: "set", precio: 1900, imagen: "img/Set Stallion 53.jpg" },
    { id: 199, nombre: "Set Odyssey Aqua", marca: "Armaf", categoria: "set", precio: 2800, imagen: "img/Set Odyssey Aqua.jpg" },
    { id: 200, nombre: "Set 9 PM", marca: "Afnan", categoria: "set", precio: 2700, imagen: "img/Set 9 PM.jpg" },
    { id: 201, nombre: "Set 9 AM Dive", marca: "Afnan", categoria: "set", precio: 2700, imagen: "img/Set 9 AM Dive.jpg" },
    { id: 202, nombre: "Set Odyssey Artisto", marca: "Armaf", categoria: "set", precio: 3200, imagen: "img/Set Odyssey Artisto.jpg" },
    { id: 203, nombre: "Set Odyssey Mandarin Sky", marca: "Armaf", categoria: "set", precio: 2800, imagen: "img/Set Odyssey Mandarin Sky.jpg" },
    { id: 204, nombre: "Set Game of Spades (Juego de Espada)", marca: "Jo Milano", categoria: "set", precio: 4100, imagen: "img/Set Game of Spades.jpg" },
    { id: 205, nombre: "Set Vintage Radio", marca: "Lattafa", categoria: "set", precio: 2500, imagen: "img/Set Vintage Radio.jpg" },
    { id: 206, nombre: "Set 9 AM Rosado", marca: "Afnan", categoria: "set", precio: 2500, imagen: "img/Set 9 AM Rosado.jpg" },
    { id: 207, nombre: "Set Moschino Negro (Toy Boy)", marca: "Moschino", categoria: "set", precio: 3900, imagen: "img/Set Moschino Negro.jpg" },
    { id: 208, nombre: "Set Rome", marca: "Bharara", categoria: "set", precio: 3900, imagen: "img/Set Rome.jpg" }
];
function obtenerGananciaOlimpo(costo) {
    if (!costo || costo <= 0) return 0;
    if (costo <= 1500) return 700;
    if (costo <= 2500) return 750;
    return 800;
}

function aplicarPreciosOlimpo(lista) {
    if (!Array.isArray(lista)) return [];
    lista.forEach((item) => {
        if (item._margenAplicado) return;
        const costo = Number(item.precio) || 0;
        const ganancia = obtenerGananciaOlimpo(costo);
        item.precioCosto = costo;
        item.ganancia = ganancia;
        item.precio = costo > 0 ? costo + ganancia : 0;
        item._margenAplicado = true;
    });
    return lista;
}

// Úsalo una sola vez justo antes de pintar el catálogo:
aplicarPreciosOlimpo(productos);
// Ficha personalizada opcional por ID (si no está aquí, se genera automáticamente según categoría y marca)
const detallesPersonalizados = {
    1: {
        salida: "Piña fresca, bergamota, limón y grosella negra",
        secado: "Ahumado, abedul, jazmín y almizcle amaderado",
        rendimiento: "Alta fijación (8–10 hrs en piel) y estela fuerte las primeras horas",
        acordes: [
            { nombre: "ahumado", ancho: 100, color: "#8c8c8c" },
            { nombre: "cítrico", ancho: 93, color: "#f9f14a" },
            { nombre: "cuero / abedul", ancho: 86, color: "#7a5230" },
            { nombre: "amaderado", ancho: 80, color: "#8f6947" },
            { nombre: "afrutado", ancho: 74, color: "#f5829d" },
            { nombre: "aromático", ancho: 68, color: "#67b7a4" },
            { nombre: "almizclado", ancho: 62, color: "#dfd3c3" },
            { nombre: "especiado suave", ancho: 56, color: "#e67e51" }
        ]
    },
    2: {
        salida: "Rosa, azafrán y geranio",
        secado: "Pachulí, comino, nuez moscada, pimienta y ámbar",
        rendimiento: "Duración notable (7–9 hrs en piel) con carácter floral especiado",
        acordes: [
            { nombre: "cítrico", ancho: 100, color: "#f9f14a" },
            { nombre: "pachulí", ancho: 93, color: "#7f8b52" },
            { nombre: "rosas", ancho: 87, color: "#ff3399" },
            { nombre: "amaderado", ancho: 81, color: "#8f6947" },
            { nombre: "fresco especiado", ancho: 75, color: "#9ee066" },
            { nombre: "aromático", ancho: 69, color: "#67b7a4" },
            { nombre: "terrosos", ancho: 63, color: "#857e76" },
            { nombre: "avainillado", ancho: 58, color: "#fbf3b5" },
            { nombre: "cálido especiado", ancho: 53, color: "#e67e51" },
            { nombre: "atalcado", ancho: 48, color: "#efe6dc" }
        ]
    },
    10: {
        salida: "Mandarina jugosa, naranja y toque especiado",
        secado: "Caramelo cremoso, haba tonka y ámbar cálido",
        rendimiento: "Muy buena duración (7–9 hrs en piel) con estela dulce envolvente",
        acordes: [
            { nombre: "cítrico", ancho: 100, color: "#f9f14a" },
            { nombre: "caramelo", ancho: 92, color: "#e09f5a" },
            { nombre: "avainillado", ancho: 84, color: "#fbf3b5" },
            { nombre: "ámbar", ancho: 76, color: "#e38d3b" },
            { nombre: "dulce", ancho: 68, color: "#f7a8b8" },
            { nombre: "cálido especiado", ancho: 60, color: "#e67e51" },
            { nombre: "amaderado", ancho: 52, color: "#8f6947" }
        ]
    },
    27: {
        salida: "Orquídea, heliotropo y mandarina suave",
        secado: "Vainilla cremosa, sándalo y almizcle",
        rendimiento: "Duración moderada-alta (6–8 hrs en piel), ideal para uso diario",
        acordes: [
            { nombre: "floral", ancho: 100, color: "#f48fb1" },
            { nombre: "avainillado", ancho: 92, color: "#fbf3b5" },
            { nombre: "atalcado", ancho: 84, color: "#efe6dc" },
            { nombre: "dulce", ancho: 76, color: "#f7a8b8" },
            { nombre: "almizclado", ancho: 68, color: "#dfd3c3" },
            { nombre: "amaderado", ancho: 60, color: "#8f6947" },
            { nombre: "cítrico", ancho: 52, color: "#f9f14a" }
        ]
    },
    57: {
        salida: "Canela cálida, nuez moscada y bergamota",
        secado: "Dátiles dulces, praliné, vainilla y mirra",
        rendimiento: "Excelente fijación (9–11 hrs en piel) y estela potente",
        acordes: [
            { nombre: "cálido especiado", ancho: 100, color: "#e67e51" },
            { nombre: "dulce", ancho: 92, color: "#f7a8b8" },
            { nombre: "avainillado", ancho: 85, color: "#fbf3b5" },
            { nombre: "ámbar", ancho: 78, color: "#e38d3b" },
            { nombre: "canela", ancho: 70, color: "#b86b35" },
            { nombre: "amaderado", ancho: 62, color: "#8f6947" },
            { nombre: "resinoso", ancho: 54, color: "#a66d4f" }
        ]
    },
    190: {
        contenido: "Incluye fragancia principal Yara + complemento de la línea (sujeto a presentación del set)"
    },
    191: {
        contenido: "Set de 4 piezas tamaño mini ideal para cartera, viajes o regalo"
    }
};

function obtenerDetalleProducto(prod) {
    if (detallesPersonalizados[prod.id]) {
        const base = prod.categoria === 'set'
            ? { contenido: `Estuche de regalo ${prod.nombre} (${prod.marca}) — incluye fragancia principal y piezas complementarias de la línea según presentación oficial.` }
            : {
                salida: "Acorde inicial fresco o especiado característico de la línea",
                secado: "Fondo cálido amaderado, ambarado o avainillado que evoluciona en piel",
                rendimiento: "Buena fijación y presencia en piel; varía según tipo de piel y clima"
            };
        return {
            ...base,
            ...detallesPersonalizados[prod.id],
            acordes: detallesPersonalizados[prod.id].acordes || generarAcordesAutomaticos(prod)
        };
    }

    if (prod.categoria === 'set') {
        return {
            contenido: `Estuche de regalo ${prod.nombre} (${prod.marca}) — incluye fragancia principal y piezas complementarias de la línea según presentación oficial.`
        };
    }

    return {
        salida: "Acorde inicial fresco o especiado característico de la línea",
        secado: "Fondo cálido amaderado, ambarado o avainillado que evoluciona en piel",
        rendimiento: "Buena fijación y presencia en piel; varía según tipo de piel y clima",
        acordes: generarAcordesAutomaticos(prod)
    };
}

function generarAcordesAutomaticos(prod) {
    const nombreLower = prod.nombre.toLowerCase();

    if (nombreLower.includes("aqua") || nombreLower.includes("voyage") || nombreLower.includes("cool water") || nombreLower.includes("light blue") || nombreLower.includes("dive")) {
        return [
            { nombre: "acuático", ancho: 100, color: "#68c3d4" },
            { nombre: "cítrico", ancho: 92, color: "#f9f14a" },
            { nombre: "aromático", ancho: 84, color: "#67b7a4" },
            { nombre: "fresco", ancho: 76, color: "#b2ebf2" },
            { nombre: "almizclado", ancho: 68, color: "#dfd3c3" },
            { nombre: "amaderado", ancho: 60, color: "#8f6947" },
            { nombre: "verde", ancho: 52, color: "#8bc34a" }
        ];
    }

    if (nombreLower.includes("eclaire") || nombreLower.includes("candy") || nombreLower.includes("chocolate") || nombreLower.includes("khamrah") || nombreLower.includes("cloud")) {
        return [
            { nombre: "dulce", ancho: 100, color: "#f7a8b8" },
            { nombre: "avainillado", ancho: 92, color: "#fbf3b5" },
            { nombre: "caramelo", ancho: 84, color: "#e09f5a" },
            { nombre: "ámbar", ancho: 76, color: "#e38d3b" },
            { nombre: "atalcado", ancho: 68, color: "#efe6dc" },
            { nombre: "cálido especiado", ancho: 60, color: "#e67e51" },
            { nombre: "almizclado", ancho: 52, color: "#dfd3c3" }
        ];
    }

    return [
        { nombre: "amaderado", ancho: 100, color: "#8f6947" },
        { nombre: "cítrico", ancho: 92, color: "#f9f14a" },
        { nombre: "aromático", ancho: 84, color: "#67b7a4" },
        { nombre: "especiado", ancho: 76, color: "#e67e51" },
        { nombre: "ámbar", ancho: 68, color: "#e38d3b" },
        { nombre: "almizclado", ancho: 60, color: "#dfd3c3" },
        { nombre: "avainillado", ancho: 52, color: "#fbf3b5" }
    ];
}

let carrito = [];
let filtroActual = 'todos';
let marcaActual = 'todas';
let ordenPrecioActual = 'default';
let productoSeleccionadoId = null;
let storyTimer = null;

// Elementos del DOM
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-price');
const filterBtns = document.querySelectorAll('.filter-btn');
const brandFiltersContainer = document.getElementById('brand-filters') || document.getElementById('brand-bar');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartCountEl = document.getElementById('cart-count');
const wholesaleStatus = document.getElementById('wholesale-status');
const whatsappBtn = document.getElementById('whatsapp-btn');

// Elementos del modal de detalles
const detailModal = document.getElementById('detail-modal');
const detailModalContent = detailModal ? detailModal.querySelector('.detail-modal-content') : null;
const closeDetail = document.getElementById('close-detail');
const detailTitle = document.getElementById('detail-title');
const detailBody = document.getElementById('detail-body');
const detailAddBtn = document.getElementById('detail-add-btn');

// Limpiar textos de botones de categoría (sin cantidades)
function limpiarBotonesCategorias() {
    const countAll = document.getElementById('count-all');
    const countPerfumes = document.getElementById('count-perfumes');
    const countSets = document.getElementById('count-sets');
    if (countAll) countAll.remove();
    if (countPerfumes) countPerfumes.remove();
    if (countSets) countSets.remove();

    filterBtns.forEach(btn => {
        const filter = btn.dataset.filter;
        if (filter === 'todos') btn.textContent = 'Todos';
        else if (filter === 'perfume') btn.textContent = 'Perfumes';
        else if (filter === 'set') btn.textContent = 'Sets';
    });
}

// Construir botones de TODAS las marcas del catálogo SIN cantidades
function renderFiltrosMarcas() {
    if (!brandFiltersContainer) return;

    const marcasSet = new Set();
    productos.forEach(p => {
        const m = (p.marca || 'Otras').trim();
        if (m) marcasSet.add(m);
    });

    const marcasOrdenadas = Array.from(marcasSet).sort((a, b) => a.localeCompare(b, 'es'));
    brandFiltersContainer.innerHTML = '';

    const btnTodas = document.createElement('button');
    btnTodas.type = 'button';
    btnTodas.className = `brand-chip ${marcaActual === 'todas' ? 'active' : ''}`;
    btnTodas.textContent = 'Todas las marcas';
    btnTodas.addEventListener('click', () => {
        marcaActual = 'todas';
        renderFiltrosMarcas();
        renderProductos();
    });
    brandFiltersContainer.appendChild(btnTodas);

    marcasOrdenadas.forEach(marca => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `brand-chip ${marcaActual === marca ? 'active' : ''}`;
        chip.textContent = marca;
        chip.addEventListener('click', () => {
            marcaActual = marcaActual === marca ? 'todas' : marca;
            renderFiltrosMarcas();
            renderProductos();
        });
        brandFiltersContainer.appendChild(chip);
    });
}

// Renderizar productos en pantalla con búsqueda, filtros y orden por precio
function renderProductos() {
    if (!productsGrid) return;

    const textoBusqueda = (searchInput ? searchInput.value : '').toLowerCase().trim();
    productsGrid.innerHTML = '';

    const filtrados = productos.filter(prod => {
        const coincideCategoria = filtroActual === 'todos' || prod.categoria === filtroActual;
        const coincideMarca = marcaActual === 'todas' || (prod.marca || '').trim() === marcaActual;
        const coincideTexto = !textoBusqueda ||
            prod.nombre.toLowerCase().includes(textoBusqueda) ||
            prod.marca.toLowerCase().includes(textoBusqueda);
        return coincideCategoria && coincideMarca && coincideTexto;
    });

    if (ordenPrecioActual === 'asc' || ordenPrecioActual === 'desc') {
        filtrados.sort((a, b) => {
            const precioA = a.precio > 0 ? a.precio : Number.MAX_SAFE_INTEGER;
            const precioB = b.precio > 0 ? b.precio : Number.MAX_SAFE_INTEGER;
            return ordenPrecioActual === 'asc' ? precioA - precioB : precioB - precioA;
        });
    }

    if (filtrados.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#a0a0ab;">No se encontraron fragancias con ese filtro.</p>';
        return;
    }

    filtrados.forEach(prod => {
        const precioTexto = prod.precio > 0
            ? `RD$${prod.precio.toLocaleString('es-DO')}`
            : 'Consultar precio';

        const icono = prod.categoria === 'set' ? '🎁' : '🧴';
        const etiquetaMarca = prod.marca;
        const rutaImagen = prod.imagen ? encodeURI(prod.imagen) : '';

        const visualHTML = rutaImagen
            ? `<div class="product-img-box">
                   <span class="original-stamp">✓ 100% ORIGINAL</span>
                   <span class="type-tag">${etiquetaMarca}</span>
                   <img src="${rutaImagen}" alt="${prod.nombre}" onerror="this.onerror=null; this.closest('.product-img-box').outerHTML='<div class=\\'bottle-art\\'><span class=\\'original-stamp\\'>✓ 100% ORIGINAL</span><span class=\\'type-tag\\'>${etiquetaMarca.replace(/'/g, '&#39;')}</span><div class=\\'bottle-icon\\'>${icono}</div><div class=\\'bottle-brand\\'>${prod.marca.replace(/'/g, '&#39;')}</div></div>';">
               </div>`
            : `<div class="bottle-art">
                   <span class="original-stamp">✓ 100% ORIGINAL</span>
                   <span class="type-tag">${etiquetaMarca}</span>
                   <div class="bottle-icon">${icono}</div>
                   <div class="bottle-brand">${prod.marca}</div>
               </div>`;

        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-brand', prod.marca);
        card.setAttribute('data-category', prod.categoria);
        card.innerHTML = `
            <div>
                ${visualHTML}
                <h3 class="product-title">${prod.nombre}</h3>
            </div>
            <div>
                <div class="product-price">
                    <span>Desde</span>
                    ${precioTexto}
                </div>
                <button class="add-btn">+ Agregar al pedido</button>
            </div>
        `;

        card.addEventListener('click', () => abrirDetalleProducto(prod.id));

        const addBtn = card.querySelector('.add-btn');
        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            agregarAlCarrito(prod.id);
        });

        productsGrid.appendChild(card);
    });
}

function detenerStoryCarousel() {
    if (storyTimer) {
        clearTimeout(storyTimer);
        storyTimer = null;
    }
}

function construirCarruselHistoriaHTML(prod, acordes) {
    const tieneAcordes = prod.categoria === 'perfume' && acordes && acordes.length > 0;

    if (!tieneAcordes) {
        return `
            <div class="story-carousel">
                <div class="story-track">
                    <div class="story-slide photo-slide">
                        <img src="${prod.imagen}" alt="${prod.nombre}">
                    </div>
                </div>
            </div>
        `;
    }

    const barrasHTML = acordes.map(acorde => `
        <div class="chord-pill" style="width: ${acorde.ancho}%; background-color: ${acorde.color};">
            ${acorde.nombre}
        </div>
    `).join('');

    return `
        <div id="story-carousel" class="story-carousel">
            <div id="story-track" class="story-track">
                <div class="story-slide photo-slide">
                    <img src="${prod.imagen}" alt="${prod.nombre}">
                </div>
                <div class="story-slide">
                    <div class="chords-sheet">
                        <div class="chords-bottle-col">
                            <img src="${prod.imagen}" alt="${prod.nombre}">
                        </div>
                        <div class="chords-bars-col">
                            <div class="chords-heading">acordes principales</div>
                            ${barrasHTML}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function inicializarCarruselHistoria() {
    detenerStoryCarousel();

    const carousel = document.getElementById('story-carousel');
    const track = document.getElementById('story-track');
    if (!carousel || !track || !detailModal) return;

    const secuenciaSlides = [0, 1, 0, 1, 0];
    const duracionesPorPaso = [4600, 5000, 3200, 5000, 0];

    let pasoActual = 0;
    let currentSlide = 0;
    let isPaused = false;
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    let movedDuringDrag = false;
    let secuenciaActiva = true;

    function aplicarSlide(slideIndex) {
        currentSlide = ((slideIndex % 2) + 2) % 2;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function programarPasoActual() {
        detenerStoryCarousel();
        if (!secuenciaActiva || pasoActual >= secuenciaSlides.length) return;

        const esperaMs = duracionesPorPaso[pasoActual];
        if (!esperaMs || esperaMs <= 0) return;

        storyTimer = setTimeout(() => {
            if (detailModal.classList.contains('hidden')) return;
            if (isPaused) {
                programarPasoActual();
                return;
            }
            pasoActual += 1;
            if (pasoActual < secuenciaSlides.length) {
                aplicarSlide(secuenciaSlides[pasoActual]);
                programarPasoActual();
            }
        }, esperaMs);
    }

    function controlManualASlide(targetSlide) {
        secuenciaActiva = false;
        detenerStoryCarousel();
        aplicarSlide(targetSlide);
    }

    carousel.addEventListener('mouseenter', () => { isPaused = true; });
    carousel.addEventListener('mouseleave', () => {
        if (!isDragging) isPaused = false;
    });

    function iniciarArrastre(clientX) {
        isDragging = true;
        isPaused = true;
        movedDuringDrag = false;
        startX = clientX;
        currentX = clientX;
        carousel.classList.add('dragging');
    }

    function moverArrastre(clientX) {
        if (!isDragging) return;
        currentX = clientX;
        const deltaX = currentX - startX;
        if (Math.abs(deltaX) > 6) movedDuringDrag = true;
        const width = carousel.offsetWidth || 1;
        const offsetPercent = (deltaX / width) * 100;
        track.style.transform = `translateX(calc(-${currentSlide * 100}% + ${offsetPercent}%))`;
    }

    function terminarArrastre(clientX) {
        if (!isDragging) return;
        isDragging = false;
        carousel.classList.remove('dragging');
        const deltaX = clientX - startX;

        if (Math.abs(deltaX) > 45) {
            if (deltaX < 0) controlManualASlide(currentSlide + 1);
            else controlManualASlide(currentSlide - 1);
        } else if (!movedDuringDrag) {
            const rect = carousel.getBoundingClientRect();
            const clickX = clientX - rect.left;
            if (clickX < rect.width * 0.35) controlManualASlide(currentSlide - 1);
            else controlManualASlide(currentSlide + 1);
        } else {
            aplicarSlide(currentSlide);
        }

        isPaused = false;
    }

    carousel.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) iniciarArrastre(e.touches[0].clientX);
    }, { passive: true });

    carousel.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) moverArrastre(e.touches[0].clientX);
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        const endX = e.changedTouches.length > 0 ? e.changedTouches[0].clientX : currentX;
        terminarArrastre(endX);
    });

    carousel.addEventListener('mousedown', (e) => {
        iniciarArrastre(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
        if (isDragging) moverArrastre(e.clientX);
    });

    window.addEventListener('mouseup', (e) => {
        if (isDragging) terminarArrastre(e.clientX);
    });

    pasoActual = 0;
    secuenciaActiva = true;
    aplicarSlide(secuenciaSlides[0]);
    programarPasoActual();
}

// Abrir modal de detalles con animación de construcción sin barra lateral
function abrirDetalleProducto(id) {
    if (!detailModal || !detailTitle || !detailBody) return;
    const prod = productos.find(p => p.id === id);
    if (!prod) return;

    productoSeleccionadoId = prod.id;
    const detalle = obtenerDetalleProducto(prod);
    const precioTxt = prod.precio > 0 ? `RD$${prod.precio.toLocaleString('es-DO')}` : 'Consultar precio';
    const rutaImagen = prod.imagen ? encodeURI(prod.imagen) : '';
    const prodConImg = { ...prod, imagen: rutaImagen };

    detailTitle.textContent = prod.nombre;

    const imgHTML = rutaImagen
        ? construirCarruselHistoriaHTML(prodConImg, detalle.acordes)
        : '';

    const infoContenidoHTML = prod.categoria === 'set'
        ? `<div class="detail-section section-salida">
               <h4><span class="section-icon">🎁</span> Contenido del Set</h4>
               <p>${detalle.contenido}</p>
           </div>`
        : `<div class="detail-section section-salida">
               <h4><span class="section-icon">🍋✨</span> Notas de Salida</h4>
               <p>${detalle.salida}</p>
           </div>
           <div class="detail-section section-secado">
               <h4><span class="section-icon">⏳</span> Secado y Evolución</h4>
               <p>${detalle.secado}</p>
           </div>
           <div class="detail-section section-rendimiento">
               <h4><span class="section-icon">💎🔥</span> Rendimiento en Piel</h4>
               <p>${detalle.rendimiento}</p>
           </div>`;

    detailBody.innerHTML = `
        ${imgHTML}
        <div class="detail-meta">
            <div>
                <span class="detail-brand">Marca: ${prod.marca}</span>
                <span class="modal-original-badge">✓ 100% ORIGINAL</span>
            </div>
            <span class="detail-price">${precioTxt}</span>
        </div>
        <div class="more-info-box">
            <button type="button" id="more-info-toggle" class="more-info-toggle" aria-expanded="false">
                <span>Más información</span>
                <span id="more-info-arrow">▾</span>
            </button>
            <div id="more-info-content" class="more-info-content collapsed">
                ${infoContenidoHTML}
            </div>
        </div>
    `;

    if (detailModalContent) {
        detailModalContent.classList.remove('is-building');
        void detailModalContent.offsetWidth;
        detailModalContent.classList.add('is-building');

        clearTimeout(detailModalContent._buildTimer);
        detailModalContent._buildTimer = setTimeout(() => {
            detailModalContent.classList.remove('is-building');
        }, 2500);
    }

    if (rutaImagen && prod.categoria === 'perfume') {
        inicializarCarruselHistoria();
    } else {
        detenerStoryCarousel();
    }

    const moreInfoToggle = document.getElementById('more-info-toggle');
    const moreInfoContent = document.getElementById('more-info-content');
    const moreInfoArrow = document.getElementById('more-info-arrow');

    if (moreInfoToggle && moreInfoContent && moreInfoArrow) {
        moreInfoToggle.addEventListener('click', () => {
            const estaAbierto = !moreInfoContent.classList.contains('collapsed');
            if (estaAbierto) {
                moreInfoContent.classList.add('collapsed');
                moreInfoToggle.setAttribute('aria-expanded', 'false');
                moreInfoArrow.textContent = '▾';
            } else {
                moreInfoContent.classList.remove('collapsed');
                moreInfoToggle.setAttribute('aria-expanded', 'true');
                moreInfoArrow.textContent = '▴';
            }
        });
    }

    detailModal.classList.remove('hidden');
}

function cerrarModalDetalle() {
    detenerStoryCarousel();
    if (detailModalContent) {
        clearTimeout(detailModalContent._buildTimer);
        detailModalContent.classList.remove('is-building');
    }
    if (detailModal) {
        detailModal.classList.add('hidden');
    }
}

function activarVibracionCarrito() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
            navigator.vibrate([65, 35, 65]);
        } catch (err) {
            // Ignorar si el navegador bloquea la vibración
        }
    }

    if (cartBtn) {
        cartBtn.classList.remove('is-vibrating');
        void cartBtn.offsetWidth;
        cartBtn.classList.add('is-vibrating');

        clearTimeout(cartBtn._vibrateTimer);
        cartBtn._vibrateTimer = setTimeout(() => {
            cartBtn.classList.remove('is-vibrating');
        }, 450);
    }
}

// Funciones del carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (producto) {
        carrito.push(producto);
        actualizarCarrito();
        activarVibracionCarrito();
    }
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function actualizarCarrito() {
    if (cartCountEl) cartCountEl.textContent = carrito.length;
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';

    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Tu carrito está vacío.</p>';
        if (cartTotalEl) cartTotalEl.textContent = 'RD$0';
        if (wholesaleStatus) wholesaleStatus.textContent = '';
        return;
    }

    let total = 0;
    carrito.forEach((item, index) => {
        total += item.precio;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span>${item.nombre}</span>
            <div>
                <strong>${item.precio > 0 ? 'RD$' + item.precio.toLocaleString('es-DO') : 'A consultar'}</strong>
                <button class="remove-item" onclick="eliminarDelCarrito(${index})">X</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });

    if (cartTotalEl) cartTotalEl.textContent = `RD$${total.toLocaleString('es-DO')}`;

    if (wholesaleStatus) {
  wholesaleStatus.textContent = '';
  wholesaleStatus.style.display = 'none';
}
}

// Eventos
if (searchInput) {
    searchInput.addEventListener('input', renderProductos);
}

if (sortSelect) {
    sortSelect.addEventListener('change', () => {
        ordenPrecioActual = sortSelect.value || 'default';
        renderProductos();
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroActual = btn.dataset.filter;
        renderProductos();
    });
});

if (cartBtn && cartModal) {
    cartBtn.addEventListener('click', () => cartModal.classList.remove('hidden'));
}
if (closeCart && cartModal) {
    closeCart.addEventListener('click', () => cartModal.classList.add('hidden'));
}
if (closeDetail) {
    closeDetail.addEventListener('click', cerrarModalDetalle);
}
if (detailModal) {
    detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) {
            cerrarModalDetalle();
        }
    });
}
if (cartModal) {
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.add('hidden');
        }
    });
}
if (detailAddBtn) {
    detailAddBtn.addEventListener('click', () => {
        if (productoSeleccionadoId !== null) {
            agregarAlCarrito(productoSeleccionadoId);
            cerrarModalDetalle();
        }
    });
}

// Enviar pedido por WhatsApp
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
        if (carrito.length === 0) return alert('Agrega al menos un perfume al carrito.');

        const telefono = "18094447030";
        const baseUrl = window.location.origin + window.location.pathname.replace(/[^/]*$/, '');
        let mensaje = "Hola, me gustaria ordenar los siguientes productos de *Fragancia del Olimpo*:%0A%0A";

        carrito.forEach((item, i) => {
            const precioTxt = item.precio > 0 ? `RD$${item.precio.toLocaleString('es-DO')}` : 'Consultar';
            const linkProducto = `${baseUrl}?producto=${item.id}`;

            mensaje += `${i + 1}. *${item.nombre}* (${precioTxt})%0A`;
            mensaje += `   Ver producto: ${linkProducto}%0A%0A`;
        });

        const totalTexto = cartTotalEl ? cartTotalEl.textContent : 'RD$0';
        mensaje += `*Total estimado:* ${totalTexto}%0A(Envío se coordina aparte)`;

        const urlWhatsApp = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje.replace(/%0A/g, '\n'))}`;
        window.open(urlWhatsApp, '_blank');
    });
}

// =========================================================
// ESTADO AUTOMÁTICO ABIERTO / CERRADO (REPÚBLICA DOMINICANA)
// Lun–Vie: 8:30 AM – 5:00 PM | Sáb: 9:00 AM – 2:00 PM | Dom: Cerrado
// =========================================================
function obtenerEstadoTiendaRD(fechaReferencia = new Date()) {
  const ahoraRD = new Date(
    fechaReferencia.toLocaleString("en-US", { timeZone: "America/Santo_Domingo" })
  );
  const dia = ahoraRD.getDay(); // 0=dom, 1=lun, 2=mar, 3=mié, 4=jue, 5=vie, 6=sáb
  const minutosActuales = ahoraRD.getHours() * 60 + ahoraRD.getMinutes();

  const nombresDias = [
    "domingo",
    "lunes",
    "martes",
    "miércoles",
    "jueves",
    "viernes",
    "sábado",
  ];

  // Lunes a viernes (1 a 5): 8:30 AM (510 min) a 5:00 PM (1020 min)
  if (dia >= 1 && dia <= 5) {
    if (minutosActuales >= 510 && minutosActuales < 1020) {
      return { abierta: true, texto: "Abierto ahora" };
    }
    const textoApertura =
      minutosActuales < 510
        ? `Abre ${nombresDias[dia]} 8:30 AM`
        : dia < 5
          ? `Abre ${nombresDias[dia + 1]} 8:30 AM`
          : "Abre sábado 9:00 AM";
    return { abierta: false, texto: `Cerrado · ${textoApertura}` };
  }

  // Sábado (6): 9:00 AM (540 min) a 2:00 PM (840 min)
  if (dia === 6) {
    if (minutosActuales >= 540 && minutosActuales < 840) {
      return { abierta: true, texto: "Abierto ahora" };
    }
    const textoApertura =
      minutosActuales < 540 ? "Abre sábado 9:00 AM" : "Abre lunes 8:30 AM";
    return { abierta: false, texto: `Cerrado · ${textoApertura}` };
  }

  // Domingo (0): Cerrado -> Abre lunes 8:30 AM
  return { abierta: false, texto: "Cerrado · Abre lunes 8:30 AM" };
}

function actualizarIndicadorHorarioRD() {
    const estado = obtenerEstadoTiendaRD();
    const indicadores = document.querySelectorAll('#store-status, .store-status-badge, [data-store-status]');

    if (indicadores.length > 0) {
        indicadores.forEach(el => {
            el.textContent = estado.texto;
            el.classList.remove('is-open', 'is-closed');
            el.classList.add(estado.abierta ? 'is-open' : 'is-closed');
        });
        return;
    }

    // Si en el HTML aún no existe un elemento con id/clase de estado, lo crea dentro de .store-meta-line o header
    const destino = document.querySelector('.store-meta-line') || document.querySelector('header');
    if (destino) {
        const badge = document.createElement('span');
        badge.id = 'store-status';
        badge.className = `store-status-badge ${estado.abierta ? 'is-open' : 'is-closed'}`;
        badge.textContent = estado.texto;
        destino.appendChild(badge);
    }
}

// =========================================================
// ROTACIÓN AUTOMÁTICA DE FOTOS DEL CATÁLOGO EN EL FONDO
// =========================================================
(function initPerfumeBackground() {
    const bgContainer = document.getElementById("perfume-bg-slideshow");
    if (!bgContainer) return;

    function startSlideshow() {
        const imgElements = Array.from(document.querySelectorAll(".product-card img, img"));
        const uniqueUrls = [...new Set(
            imgElements
                .map((img) => img.currentSrc || img.getAttribute("src"))
                .filter((src) => src && !src.startsWith("data:") && src.trim() !== "")
        )];

        if (uniqueUrls.length === 0) return;

        for (let i = uniqueUrls.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [uniqueUrls[i], uniqueUrls[j]] = [uniqueUrls[j], uniqueUrls[i]];
        }

        const slideA = document.createElement("img");
        const slideB = document.createElement("img");
        slideA.className = "perfume-bg-slide";
        slideB.className = "perfume-bg-slide";
        bgContainer.appendChild(slideA);
        bgContainer.appendChild(slideB);

        let currentIndex = 0;
        let showingA = true;

        slideA.src = uniqueUrls[currentIndex];
        requestAnimationFrame(() => slideA.classList.add("active"));

        setInterval(() => {
            currentIndex = (currentIndex + 1) % uniqueUrls.length;
            const nextUrl = uniqueUrls[currentIndex];

            if (showingA) {
                slideB.src = nextUrl;
                slideB.classList.add("active");
                slideA.classList.remove("active");
            } else {
                slideA.src = nextUrl;
                slideA.classList.add("active");
                slideB.classList.remove("active");
            }
            showingA = !showingA;
        }, 5000);
    }

    window.addEventListener("load", () => {
        setTimeout(startSlideshow, 400);
    });
})();

// Inicializar tienda
limpiarBotonesCategorias();
renderFiltrosMarcas();
renderProductos();
actualizarIndicadorHorarioRD();
function obtenerEstadoTiendaRD() {
  const ahoraRD = new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Santo_Domingo" })
  );
  const dia = ahoraRD.getDay(); // 0=dom, 1=lun, 2=mar, 3=mié, 4=jue, 5=vie, 6=sáb
  const minutos = ahoraRD.getHours() * 60 + ahoraRD.getMinutes();

  const nombresDias = [
    "domingo",
    "lunes",
    "martes",
    "miércoles",
    "jueves",
    "viernes",
    "sábado",
  ];

  // Lunes a viernes: 8:30 AM (510 min) a 5:00 PM (1020 min)
  if (dia >= 1 && dia <= 5 && minutos >= 510 && minutos < 1020) {
    return { abierta: true, texto: "Abierto" };
  }

  // Sábado: 9:00 AM (540 min) a 2:00 PM (840 min)
  if (dia === 6 && minutos >= 540 && minutos < 840) {
    return { abierta: true, texto: "Abierto" };
  }

  // Calcular próxima apertura en la secuencia de la semana
  let proximaApertura = "";

  if (dia >= 1 && dia <= 5 && minutos < 510) {
    proximaApertura = `Abre ${nombresDias[dia]} 8:30 AM`;
  } else if (dia >= 1 && dia <= 4 && minutos >= 1020) {
    proximaApertura = `Abre ${nombresDias[dia + 1]} 8:30 AM`;
  } else if ((dia === 5 && minutos >= 1020) || (dia === 6 && minutos < 540)) {
    proximaApertura = "Abre sábado 9:00 AM";
  } else {
    proximaApertura = "Abre lunes 8:30 AM";
  }

  return {
    abierta: false,
    texto: `Cerrado · ${proximaApertura}`,
  };
}
setInterval(actualizarIndicadorHorarioRD, 60000);
// =========================================================
// FILTRO POR GÉNERO + MANTENER EFECTOS Y FICHA DEL PERFUME
// =========================================================
const GENERO_POR_ID = {
  1: "hombre",   // Club De Nuit Intense
  2: "mujer",    // Club De Nuit Woman
  3: "hombre",   // Club De Nuit Iconic
  4: "unisex",   // Club De Nuit Untold
  5: "mujer",    // Club De Nuit Imperiale
  6: "hombre",   // Club De Nuit Urban
  7: "unisex",   // Club De Nuit Sillage
  8: "mujer",    // Club De Nuit Maleka
  9: "mujer",    // Club De Nuit Intense Woman
  10: "hombre",  // Odyssey Mandarin Sky (Pequeño 60ml)
  11: "hombre",  // Odyssey Mandarin Sky (Normal 100ml)
  12: "hombre",  // Odyssey Mandarin Sky (Jumbo 200ml)
  13: "mujer",   // Odyssey Candee
  14: "unisex",  // Odyssey Dubai Chocolate
  15: "hombre",  // Odyssey Wild One
  16: "hombre",  // Odyssey Mega (Pequeño 60ml)
  17: "hombre",  // Odyssey Mega (Normal 100ml)
  18: "unisex",  // Odyssey Aoud
  19: "hombre",  // Odyssey Aqua (Pequeño 60ml)
  20: "hombre",  // Odyssey Aqua (Normal 100ml)
  21: "unisex",  // Odyssey Spectra
  22: "hombre",  // Odyssey White
  23: "hombre",  // Odyssey Artisto
  24: "hombre",  // Odyssey Homme
  25: "mujer",   // Lattafa Yara Naranja (Tous)
  26: "mujer",   // Lattafa Yara Candy
  27: "mujer",   // Lattafa Yara Rosado
  28: "mujer",   // Lattafa Yara Blanco (Moi)
  29: "hombre",  // Asad Bourbon
  30: "hombre",  // Asad Negro
  31: "hombre",  // Asad Azul (Zanzibar)
  32: "unisex",  // CK Be Negro
  33: "hombre",  // Now Negro
  34: "unisex",  // CK One
  35: "mujer",   // Now Rosado
  36: "hombre",  // Invictus
  37: "mujer",   // Fatima Rosado
  38: "hombre",  // Hayaati Negro
  39: "hombre",  // Hayaati Azul (Al Maleky)
  40: "mujer",   // Hayaati Rosado (Florence)
  41: "unisex",  // Hayaati Blanco (Gold Elixir)
  42: "mujer",   // Lattafa Noble Blush
  43: "unisex",  // Lattafa Honor & Glory
  44: "unisex",  // Lattafa Amethyst
  45: "mujer",   // Lattafa Sublime
  46: "mujer",   // Lattafa Eclaire
  47: "unisex",  // Lattafa Eclaire Pistachio
  48: "mujer",   // Lattafa Eclaire Banoffi
  49: "hombre",  // Lattafa Ishq Al Shuyukh Silver
  50: "mujer",   // Lattafa Ishq Al Shuyukh Gold
  51: "unisex",  // Barakkat Caja Roja
  52: "unisex",  // Barakkat Caja Blanca
  53: "mujer",   // Marigold
  54: "unisex",  // Opulent Dubai
  55: "unisex",  // Khamrah Dukhan
  56: "unisex",  // Khamrah Qahwa
  57: "unisex",  // Khamrah Original
  58: "unisex",  // Khamrah Waha
  59: "hombre",  // Game of Spades King
  60: "mujer",   // Game of Spades Queen
  61: "unisex",  // Game of Spades Wildcard
  62: "unisex",  // Game of Spades Full-House
  63: "unisex",  // Game of Spades Double Bonus
  64: "unisex",  // Game of Spades Royale
  65: "unisex",  // Game of Spades Rouge
  66: "unisex",  // Game of Spades Rouge Rojo
  67: "hombre",  // Game of Spades High Roller
  68: "hombre",  // Phantom
  69: "hombre",  // Game of Spades Win
  70: "unisex",  // Game of Spades Boston
  71: "unisex",  // Game of Spades Moon
  72: "unisex",  // Game of Spades Bid
  73: "unisex",  // Game of Spades Blind-Bid
  74: "unisex",  // Game of Spades Emerald
  75: "unisex",  // Game of Spades Diamond
  76: "unisex",  // Game of Spades Opal
  77: "unisex",  // Game of Spades Ruby
  78: "unisex",  // Game of Spades All-In
  79: "unisex",  // Game of Spades Topaz
  80: "unisex",  // Haramain Amber Oud Aqua Dubai
  81: "unisex",  // Haramain Amber Oud Ruby Edition
  82: "hombre",  // Stallion 53 Original
  83: "hombre",  // Stallion 53 9 to 9
  84: "hombre",  // Stallion 53 Uomo Intense
  85: "mujer",   // Stallion 53 Mandora
  86: "hombre",  // Stallion 53 Blue Stallion
  87: "hombre",  // Stallion 53 Elixir 88
  88: "hombre",  // Rare Reef Azul
  89: "mujer",   // Stallion 53 Donna Intense
  90: "hombre",  // Stallion 53 Intenso
  91: "unisex",  // Dunescape
  92: "hombre",  // Freezer
  93: "hombre",  // Davidoff Cool Water
  94: "mujer",   // Lattafa Haya Rojo
  95: "mujer",   // Lattafa Haya Rosado
  96: "mujer",   // Lattafa Haya Azul
  97: "unisex",  // Qaed Al Fursan Marrón (Untamed)
  98: "mujer",   // Qaed Al Fursan Blanco (Unlimited)
  99: "unisex",  // Qaed Al Fursan Negro
  100: "hombre", // Fakhar Negro
  101: "mujer",  // Fakhar Blanco
  102: "unisex", // Fakhar Dorado
  103: "mujer",  // Ameerat Al Arab Rojo
  104: "mujer",  // Ameerat Al Arab Negro
  105: "mujer",  // Ameerat Al Arab Rosado
  106: "hombre", // His Confession
  107: "mujer",  // Her Confession
  108: "mujer",  // Fantasy
  109: "hombre", // Joop! Homme
  110: "unisex", // Haramain Amber Oud Gold 60ml
  111: "unisex", // Haramain Amber Oud Gold 120ml
  112: "unisex", // Haramain Amber Oud Gold 100ml
  113: "unisex", // Haramain Amber Oud Gold 200ml
  114: "hombre", // Liquid Brun
  115: "unisex", // Lattafa Universe
  116: "unisex", // Lattafa Vintage Radio
  117: "unisex", // Lattafa New York
  118: "hombre", // One Million
  119: "hombre", // Hawas Fire
  120: "unisex", // Hawas Malibú
  121: "hombre", // Hawas Elixir
  122: "hombre", // Hawas Ice
  123: "hombre", // Diesel Plus Masculine
  124: "hombre", // The Kingdom
  125: "unisex", // Lattafa Atlas
  126: "unisex", // Eter Arabia Sky
  127: "hombre", // 9pm Night Out
  128: "hombre", // 9am Dive
  129: "mujer",  // 9am Pour Femme Rosa
  130: "unisex", // 9am Original
  131: "hombre", // 9pm Original
  132: "hombre", // 9pm Elixir
  133: "mujer",  // 9pm Pour Femme
  134: "unisex", // Musamam Negro
  135: "unisex", // Musamam Blanco
  136: "hombre", // Turathi Electric
  137: "hombre", // Turathi Azul
  138: "mujer",  // Chanel N°5
  139: "hombre", // Curve Verde
  140: "hombre", // Rome Lucky
  141: "hombre", // Rome Extradose
  142: "hombre", // Rome Original
  143: "mujer",  // Rome Ivory Pour Femme
  144: "hombre", // Rome Bomba
  145: "hombre", // Perry Ellis 360 Red Hombre
  146: "hombre", // Perry Ellis 360 For Men
  147: "mujer",  // Perry Ellis 360 Mujer
  148: "hombre", // Versace Eros
  149: "hombre", // Versace Eros Flame
  150: "hombre", // Versace Eros Najim
  151: "unisex", // Jean Lowe Vibe
  152: "unisex", // Jean Lowe Immortel
  153: "hombre", // Azzaro The Most Wanted
  154: "hombre", // Nautica Voyage
  155: "mujer",  // Carolina Herrera La Bomba
  156: "unisex", // Zimaya Rabab
  157: "mujer",  // Moschino Toy 2
  158: "mujer",  // Moschino Toy 2 Bubble Gum
  159: "hombre", // Moschino Toy Boy Negro
  160: "hombre", // Nitro Red
  161: "unisex", // Nitro White
  162: "hombre", // Bharara King
  163: "mujer",  // Lolita Lempicka
  164: "unisex", // Orientica
  165: "hombre", // Montblanc Explorer
  166: "mujer",  // Ariana Grande Cloud
  167: "mujer",  // Ariana Grande Thank U Next
  168: "mujer",  // Coco Chanel
  169: "mujer",  // Ana Abiyedh Blanco
  170: "mujer",  // Ana Abiyedh Coral
  171: "hombre", // Stronger With You
  172: "unisex", // Vulcan Azul (Feu)
  173: "unisex", // Rayhaan Tropical Vibe
  174: "hombre", // Rayhaan Elixir
  175: "mujer",  // Light Blue Mujer
  176: "hombre", // Light Blue Hombre
  177: "hombre", // 212 Men NYC
  178: "mujer",  // 212 Men Sexy
  179: "mujer",  // Yum Yum
  180: "hombre", // 212 VIP Black
  181: "hombre", // Lacoste Blanco L.12.12
  182: "hombre", // Montblanc Legend
  183: "hombre", // Freeze Flame
  184: "hombre", // Supremacy Collector's Edition
  185: "unisex", // Supremacy In Heaven
  186: "hombre", // Nautica Voyage N-83
  187: "hombre", // Issey Miyake L'Eau d'Issey
  188: "mujer",  // Elizabeth Arden Red Door
  189: "unisex", // Atlantis Aether
  190: "mujer",  // Set Yara 2 Piezas
  191: "mujer",  // Set Yara 4 Piezas Mini
  192: "mujer",  // Set Yara
  193: "unisex", // Set Universe
  194: "mujer",  // Set Eclaire
  195: "mujer",  // Set Yum Yum
  196: "hombre", // Set Club de Nuit Hombre
  197: "mujer",  // Set Club de Nuit Mujer
  198: "hombre", // Set Stallion 53
  199: "hombre", // Set Odyssey Aqua
  200: "hombre", // Set 9 PM
  201: "hombre", // Set 9 AM Dive
  202: "hombre", // Set Odyssey Artisto
  203: "hombre", // Set Odyssey Mandarin Sky
  204: "unisex", // Set Game of Spades (Juego de Espada)
  205: "unisex", // Set Vintage Radio
  206: "mujer",  // Set 9 AM Rosado
  207: "hombre", // Set Moschino Negro (Toy Boy)
  208: "hombre"  // Set Rome
};

let generoActual = "todos";
let __productosOriginales = null;

function obtenerGeneroDeItem(item) {
  if (item && item.genero) {
    return String(item.genero).toLowerCase().trim();
  }
  if (item && item.id != null && GENERO_POR_ID[item.id]) {
    return GENERO_POR_ID[item.id];
  }
  return "unisex";
}

function guardarCopiaProductosOriginales() {
  if (!__productosOriginales && typeof productos !== "undefined" && Array.isArray(productos)) {
    __productosOriginales = [...productos];
  }
}

function filtrarListaPorGenero(lista) {
  if (!Array.isArray(lista)) return [];
  if (generoActual === "todos") return [...lista];
  return lista.filter((item) => obtenerGeneroDeItem(item) === generoActual);
}

function llamarRenderOriginal(lista) {
  const fnNames = [
    "renderizarCatalogo",
    "renderCatalogo",
    "renderizarProductos",
    "renderProductos",
    "mostrarCatalogo",
    "mostrarProductos",
    "pintarCatalogo",
    "pintarProductos"
  ];

  for (const name of fnNames) {
    if (typeof window[name] === "function") {
      window[name](lista);
      return true;
    }
  }
  return false;
}

function aplicarFiltroGeneroConEfectos() {
  guardarCopiaProductosOriginales();
  if (!__productosOriginales) return;

  const filtrados = filtrarListaPorGenero(__productosOriginales);
  productos.length = 0;
  productos.push(...filtrados);

  const renderizadoConFuncion = llamarRenderOriginal(productos);

  if (!renderizadoConFuncion) {
    const grid =
      typeof productsGrid !== "undefined" && productsGrid
        ? productsGrid
        : document.getElementById("products-grid");

    if (grid) {
      const cards = Array.from(grid.children);
      cards.forEach((card) => {
        const idAttr =
          card.dataset.id ||
          card.getAttribute("data-id") ||
          card.querySelector("[data-id]")?.getAttribute("data-id");
        const idNum = Number(idAttr);
        if (!idNum) return;

        const item = __productosOriginales.find((p) => Number(p.id) === idNum);
        const cumple =
          generoActual === "todos" ||
          (item && obtenerGeneroDeItem(item) === generoActual);

        card.style.display = cumple ? "" : "none";
      });
    }
  }

  if (typeof aplicarFiltrosCombinados === "function" && renderizadoConFuncion) {
    // Si ya usaba su propio filtro y lo sobreescribió, no loops
  }
}

function abrirFichaDesdeTarjeta(card, e) {
  if (!card) return;
  if (
    e.target.closest("button") ||
    e.target.closest(".add-to-cart") ||
    e.target.closest(".btn-add") ||
    e.target.closest("[data-add]")
  ) {
    return;
  }

  const idAttr =
    card.dataset.id ||
    card.getAttribute("data-id") ||
    card.querySelector("[data-id]")?.getAttribute("data-id");
  const idNum = Number(idAttr);
  if (!idNum) return;

  guardarCopiaProductosOriginales();
  const productoItem = (__productosOriginales || productos || []).find(
    (p) => Number(p.id) === idNum
  );

  const modalFnNames = [
    "abrirModalProducto",
    "abrirDetalleProducto",
    "verDetalleProducto",
    "mostrarDetalleProducto",
    "openProductModal",
    "abrirFicha"
  ];

  for (const fnName of modalFnNames) {
    if (typeof window[fnName] === "function") {
      window[fnName](productoItem || idNum);
      return;
    }
  }

  const detailTrigger = card.querySelector(
    ".product-title, .product-name, .product-img, img, a, .ver-mas, .btn-detalle"
  );
  if (detailTrigger && detailTrigger !== e.target && typeof detailTrigger.click === "function") {
    detailTrigger.click();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  guardarCopiaProductosOriginales();

  const grid =
    typeof productsGrid !== "undefined" && productsGrid
      ? productsGrid
      : document.getElementById("products-grid");

  if (grid && !grid.dataset.fichaBound) {
    grid.dataset.fichaBound = "1";
    grid.addEventListener("click", (e) => {
      const card = e.target.closest(
        ".product-card, .perfume-card, .card, article"
      );
      if (card && grid.contains(card)) {
        abrirFichaDesdeTarjeta(card, e);
      }
    });
  }
});

document.querySelectorAll(".gender-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const elegido = (btn.dataset.gender || "").toLowerCase();
    const yaActivo = btn.classList.contains("active");

    document
      .querySelectorAll(".gender-btn")
      .forEach((b) => b.classList.remove("active"));

    if (!yaActivo && elegido) {
      btn.classList.add("active");
      generoActual = elegido;
    } else {
      generoActual = "todos";
    }

    aplicarFiltroGeneroConEfectos();
  });
});
// Abrir producto directo si la URL trae ?producto=ID
window.addEventListener('load', () => {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('producto');
    if (!idParam) return;

    const idNum = Number(idParam);
    const baseLista = (typeof _productosOriginales !== 'undefined' && Array.isArray(_productosOriginales) && _productosOriginales.length)
        ? _productosOriginales
        : (typeof productos !== 'undefined' ? productos : []);
    const productoItem = baseLista.find((p) => Number(p.id) === idNum);
    if (!productoItem) return;

    const modalFnNames = [
        'abrirModalProducto',
        'abrirDetalleProducto',
        'verDetalleProducto',
        'mostrarDetalleProducto',
        'openProductModal',
        'abrirFicha'
    ];

    for (const fnName of modalFnNames) {
        if (typeof window[fnName] === 'function') {
            window[fnName](productoItem);
            return;
        }
    }

    const tarjeta = document.querySelector(
        `[data-id="${idNum}"], [data-producto-id="${idNum}"], [data-product-id="${idNum}"]`
    );
    if (tarjeta && typeof abrirFichaDesdeTarjeta === 'function') {
        abrirFichaDesdeTarjeta(tarjeta, { target: tarjeta });
    }
});