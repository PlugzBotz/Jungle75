// Attend que le DOM soit entièrement chargé pour exécuter le script
document.addEventListener("DOMContentLoaded", function () {
  const tg = window.Telegram?.WebApp;
  const theme = getComputedStyle(document.documentElement);
  tg?.ready();
  tg?.expand();
  tg?.setHeaderColor?.(theme.getPropertyValue("--secondary-bg-color").trim());
  tg?.setBackgroundColor?.(theme.getPropertyValue("--background-color").trim());

  function salePrice(tarif) {
    return Number.isFinite(tarif.oldPrice) && tarif.oldPrice > tarif.price;
  }
  function priceMarkup(tarif, showWeight = false) {
    const current = tarif.price.toFixed(2) + "€";
    if (!salePrice(tarif)) return current;
    return `<span class="sale-line"><em>Promo${showWeight ? " · " + tarif.weight : ""}</em>
      <del class="old-price">${tarif.oldPrice.toFixed(2)}€</del>
      <span class="current-price">${current}</span></span>`;
  }
  function cardPrice(tarifs) {
    const offer = tarifs.find(salePrice);
    return priceMarkup(offer || tarifs[0], true);
  }

  // Le nom reste visible si un média manque pendant le chargement.
  function showInitials(logo) {
    const initials = document.createElement("span");
    initials.className = "logo-initials " + logo.className;
    initials.textContent = "JF";
    initials.setAttribute("aria-hidden", "true");
    logo.replaceWith(initials);
  }
  document.querySelectorAll(".home-logo, .loader-box img, .contact-logo").forEach(logo => {
    if (logo.complete && !logo.naturalWidth) showInitials(logo);
    else logo.addEventListener("error", () => showInitials(logo), { once: true });
  });

  const progressBar = document.getElementById("myBar");
  const loader = document.getElementById("page-loader");

  // L'accueil se prépare derrière le chargement. Une seule ouverture par lancement.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (progressBar) requestAnimationFrame(() => { progressBar.style.width = "100%"; });
  setTimeout(() => {
    if (loader) loader.style.opacity = "0";
    setTimeout(() => {
      loader?.classList.remove("active");
      const gift = document.getElementById("gift");
      if (gift && !gift.open) gift.showModal();
    }, reducedMotion ? 0 : 400);
  }, reducedMotion ? 1600 : 2600);

  // --- CONFIGURATION DES LIENS DE CONTACT ---
  const contactLinks = [
    {
      name: "WHATSAPP 📞",
      url: "https://wa.me/33758827572",
      id: "whatsapp",
      className: "whatsapp", // Il faudra peut-être ajouter ce CSS (Jaune)
      text: "WHATSAPP 📞",
    },
   /*  {
      name: "TÉLÉGRAM 💙",
      url: "https://t.me/kings75",
      id: "telegram-main",
      className: "telegram", // Garde le style Bleu Telegram
      text: "TÉLÉGRAM 💙",
    }, */
    /*  {
            name: 'POTATO / MENU 🥔',
            url: 'https://dympt.org/legacyog75',
            id: 'potato-main',
            className: 'potato', // Garde le style Marron/Doré Potato
            text: "CANAL POTATO 🥔"
        },
        {
            name: 'INSTAGRAM 📸',
            url: 'https://www.instagram.com/og_legacy75?igsh=bG5nc3duNWRxd3Ey&utm_source=qr',
            id: 'instagram',
            className: 'instagram', // Style dégradé Insta
            text: "INSTAGRAM 📸"
        } */
  ];

  // --- DONNÉES DE L'APPLICATION (PISTACHIOBOT) ---
  const discoveryPack = {
    id: "pack-decouverte",
    name: "Pack Jungle",
    portions: 5,
    grams: 2,
    type: "Pack",
    promoEligible: false,
    tarifs: [{ weight: "15 g", price: 150 }],
  };

  const frozenPack = {
    id: "offre-frozen",
    name: "Offre Frozen",
    portions: 3,
    grams: 10,
    type: "Pack",
    promoEligible: false,
    tarifs: [{ weight: "30 g", price: 200 }],
  };

  const appData = [
    {
      id: "PACK_DECOUVERTE",
      name: discoveryPack.name,
      quality: "🎁 Pack Jungle (découverte)",
      directProductId: discoveryPack.id,
      products: [discoveryPack],
    },
    {
      id: "PACK_FROZEN",
      name: frozenPack.name,
      quality: "❄️ Offre Frozen",
      directProductId: frozenPack.id,
      products: [frozenPack],
    },
    // ============================================================
    // CATEGORIE 1 : HOLLANDE 🌿
    // ============================================================
    {
      id: "WeedH",
      name: "WEED HOLLANDE 🇳🇱🌷",
      type: "WeedH",
      quality: "WEED HOLLANDE 🇳🇱🌷",
      image: "CategHo.png", // Ton image de catégorie Weed

      products: [
        {
          id: "🧠🍀AMNESIA HAZE 🍀🧠",
          flag: "🇳🇱",
          name: "🧠🍀 AMNESIA HAZE 🍀🧠",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "Weed",
          image: "ProductCore.png",
          video: "VideoCore.mp4",
          description:
            "💎🔥 Considérée par de nombreux connaisseurs comme l’une des meilleures expressions de l’Amnesia, la Amnesia Core Cut est une sélection d’élite recherchée pour son profil terpénique puissant et son effet cérébral particulièrement intense. 🔥💎\n\n ✨ Les effets\n\n 🚀 Montée rapide et énergique\n 😄 Euphorie marquée\n 🧠 Stimulation mentale puissante\n 🎨 Créativité et concentration accrues\n 🗣️ Effet social apprécié des amateurs de sativas\n\n 👃 Les arômes\n\n 🍊 Agrumes frais et zestés\n 🌿 Notes Haze classiques\n 🌶️ Légères touches épicées et encensées\n\n 🌱 Pourquoi elle est si recherchée ? \n\n • Sélection réputée pour sa stabilité \n • Profil aromatique particulièrement intense \n • Forte production de résine ✨ \n • Expression fidèle de l’esprit Amnesia « old school » \n • Très appréciée des amateurs de Haze européennes\n\n 🏆 Pour les connaisseurs\n La Core Cut est souvent citée parmi les meilleures coupes d’Amnesia grâce à son équilibre entre puissance, saveurs citronnées explosives et effet mental clair. Beaucoup la considèrent comme une référence lorsqu’on parle de vraie Amnesia de haut niveau.\n\n ⭐ En résumé :\n Une Amnesia premium, ultra citronnée, résineuse et cérébrale, recherchée par les amateurs de Haze authentiques et les passionnés de génétiques européennes. 🔥⚡🧠💎🌿",
          tarifs: [{ weight: "10g", price: 70.0 }],
        },
      ],
    },
    {
      id: "Jaune USA",
      name: "Jaune USA 🇺🇸",
      type: "Jaune USA",
      quality: "Jaune USA 🇺🇸",
      image: "CategJauneUsa.png", // Ton image de catégorie Weed

      products: [
        {
          id: "Pink Lemonade 🥤",
          flag: "🇺🇸",
          name: "Pink Lemonade 🥤",
          farm: "🌾 WEST COAST MOUSSE",
          promoEligible: true,
          type: "3xFiltre",
          image: "ProductPK.jpg",
          video: "VideoPK.mp4",
          description:
            "🍓🍋 PINK LEMONADE — WEST COAST MOUSSE 🥤💗\n\n Une mousse ultra fraîche et fruitée qui rappelle une limonade rose bien glacée. Pink Lemonade mélange des agrumes acidulés, des fruits rouges sucrés et une touche candy pour créer un profil vif, gourmand et particulièrement rafraîchissant. 🇺🇸🔥\n\n 👃 Profil aromatique :\n 🍋 Citron frais et zesté\n 🍓 Fraise et fruits rouges\n 🥤 Limonade sucrée\n 🍬 Bonbon acidulé\n 🌸 Petite touche florale\n\n 👅 Goût :\n Dès la première bouffée, une vague de citron sucré et de fruits rouges envahit le palais. L’acidité reste parfaitement équilibrée par une douceur candy et légèrement crémeuse. La finale est fraîche, fruitée et persistante, comme une limonade rose artisanale. 😮‍💨🍓🍋\n\n 💛 Texture & qualité :\n ☁️ Mousseuse et légère\n 🤲 Facile à travailler\n ✨ Arômes frais et expressifs\n 🔥 Fumée douce et parfumée\n 💎 Sélection premium West Coast\n\n 🏆 Le verdict :\n Pink Lemonade est parfaite pour les amateurs de profils citronnés, fruités et sucrés. Une mousse moderne, colorée et rafraîchissante qui ne passe pas inaperçue. 🥤💗🍓🔥",
          tarifs: [
            { weight: "9G", price: 50.0 },
            { weight: "25G", price: 120.0 },
            { weight: "50G", price: 200.0 },
            { weight: "100G", price: 350.0 },
          ],
        },
        {
          id: "White truffle 🍄",
          flag: "🇺🇸",
          name: "White truffle 🍄",
          farm: "🌾 WEST COAST MOUSSE",
          promoEligible: true,
          type: "3xFiltre",
          image: "ProductWT.jpg",
          video: "VideoWT.mp4",
          description:
            "🍄🤍 WHITE TRUFFLE — WEST COAST MOUSSE 🤍🍄\n\n Une mousse premium au profil profond, crémeux et raffiné. White Truffle se distingue par son mélange de notes terreuses, boisées et légèrement gazeuses, accompagné d’une douceur gourmande qui apporte beaucoup de rondeur à l’ensemble. 🇺🇸🔥\n\n 👃 Profil aromatique :\n 🍄 Notes terreuses et boisées\n 🌰 Noisette et fruits à coque\n 🍦 Fond crémeux et vanillé\n 🌿 Légère touche végétale\n ⛽ Finition gazeuse discrète\n\n 👅 Goût :\n En bouche, l’attaque est ronde et crémeuse, avec des saveurs de noisette grillée et de sous-bois. Une douceur légèrement vanillée apparaît ensuite, avant de laisser place à une finale plus profonde, terreuse et gassy qui reste longtemps sur le palais. 😮‍💨🍄\n\n 💛 Texture & qualité :\n ☁️ Mousseuse et homogène\n 🤲 Souple et facile à travailler\n ✨ Profil aromatique riche\n 🔥 Fumée dense et savoureuse\n 💎 Finition premium West Coast\n\n 🏆 Le verdict :\n White Truffle est une sélection élégante et pleine de caractère, idéale pour les amateurs de profils crémeux, terreux et légèrement gazeux. Une mousse raffinée qui change des saveurs fruitées classiques. 🍄🤍⛽🔥",
          tarifs: [
            { weight: "9G", price: 50.0 },
            { weight: "25G", price: 120.0 },
            { weight: "50G", price: 200.0 },
            { weight: "100G", price: 350.0 },
          ],
        },
        {
          id: "BLUE LOBSTER 🦞💙",
          flag: "🇺🇸",
          name: "BLUE LOBSTER 🦞💙",
          farm: "🌾 WEST COAST MOUSSE",
          promoEligible: true,
          type: "JauneUsa",
          image: "ProductBlueL.png",
          video: "VideoBlueL.mov",
          description:
            "Une variété lourde qui mélange parfaitement le côté fruité sucré et le gaz puissant typique des grosses génétiques US 🇺🇸🔥\n Le Blue Lobster en jaune mousseux envoie un profil très riche avec une fumée épaisse et ultra savoureuse 😮‍💨💨\n\n 👃 Profil aromatique :\n Dès l’ouverture, t’as une grosse odeur berry sucrée avec des notes crémeuses et un fond bien gassy ⛽️🫐🍬\n Le tout accompagné d’une petite touche marine/funky typique du Blue Lobster qui lui donne une vraie identité premium.\n\n 👅 Goût :\n En bouche c’est hyper gras et intense 🔥\n Tu sens les fruits bleus sucrés, une crème légère et surtout une finition diesel/gaz qui reste collée au palais longtemps 😵‍💫💨\n Très complexe et très propre à la combustion.\n\n 💥 Effets :\n Défonce lourde et euphorique au début avant de laisser place à une relaxation profonde 🧠💥\n Parfait pour les amateurs de produits qui cognent vraiment fort tout en gardant un goût incroyable.\n⭐️ Texture mousseuse premium\n⭐️ Très gros terps US\n⭐️ Fumée épaisse et savoureuse\n⭐️ Effet puissant et longue durée 🦞🔥",
          tarifs: [
            { weight: "9G", price: 50.0 },
            { weight: "25G", price: 120.0 },
            { weight: "50G", price: 200.0 },
            { weight: "100G", price: 350.0 },
          ],
        },
      ],
    },
    {
      id: "STATIC",
      name: "STATIC 🇲🇦",
      type: "DoubleStatic",
      quality: "STATIC 🇲🇦",
      image: "CategDouble.png", // Ton image de catégorie Weed

      products: [
         {
          id: "XPress Lemon Barado🍋✨",
          flag: "🇲🇦",
          name: "XPress Lemon Barado🍋✨",
          farm: "Hkushcoffee 2k27👑",
          promoEligible: true,
          type: "Royal Static Premium 👑🧤",
          image: "ProductXPL.jpg",
          video: "VideoXPL.mp4",
          description:   "Royal Static Premium 👑🧤 \n Non curée ⚠️",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 70 },
            { weight: "10G", oldPrice: 150, price: 130 },
            { weight: "25G", oldPrice: 400, price: 280 },
            { weight: "50G", oldPrice: 650, price: 500 },
          ],
        },
         {
          id: "Cayenne Sherbet⛽️🍦",
          flag: "🇲🇦",
          name: "Cayenne Sherbet⛽️🍦",
          farm: "Hkushcoffee 2k27👑",
          promoEligible: true,
          type: "Royal Static Premium 👑🧤",
          image: "ProductCYS.jpg",
          video: "VideoCYS.mp4",
          description:   "Royal Static Premium 👑🧤 \n Non curée ⚠️",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 70 },
            { weight: "10G", oldPrice: 150, price: 130 },
            { weight: "25G", oldPrice: 400, price: 280 },
            { weight: "50G", oldPrice: 650, price: 500 },
          ],
        },
       /*  {
          id: "Slapz 💥⛽️",
          flag: "🇲🇦",
          name: "Slapz 💥⛽️",
          farm: "TerpValley 🏜️",
          packCBD: "Static",
          promoEligible: true,
          type: "🌟 Static Premium",
          image: "ProductSZ.png",
          video: "VideoSZ.mp4",
          description:   "🌟 Static Premium",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "20G", price: 250.0 },
          ],
        },
         {
          id: "WatermelonZ🍉🍭",
          flag: "🇲🇦",
          name: "WatermelonZ🍉🍭",
          farm: "TerpValley 🏜️",
          packCBD: "Static",
          promoEligible: true,
          type: "🌟 Static Premium",
          image: "ProductWZ.png",
          video: "VideoWZ.mp4",
          description:   "🌟 Static Premium",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "20G", price: 250.0 },
          ],
        }, */
        {
          id: "Olive Double Static 🫒",
          flag: "🇲🇦",
          name: "Olive Double Static 🫒",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "STATIC",
          image: "ProductSTI.jpg",
          video: "VideoSTI.mp4",
          description:
            "🫒🧤 OLIVE DOUBLE STATIC — PREMIUM 🧤🫒\n\nUne sélection Double Static au format olive, inspirée du savoir-faire marocain et de l'univers des résines haut de gamme. Olive Double Static évoque une identité aromatique profonde et raffinée, mêlant notes boisées, douceur gourmande et caractère résineux. 🇲🇦💎✨\n\n👃 Profil aromatique :\n🍯 Notes douces et légèrement miellées\n🌰 Nuances de noisette et fruits à coque\n🍫 Touches chocolatées gourmandes\n🌿 Fond végétal et résineux\n🪵 Accents boisés et terreux\n🔥 Finition aromatique profonde\n\n🌈 Signature aromatique :\nUn profil imaginé autour d'une ouverture douce et gourmande, associant miel, noisette et nuances chocolatées. Des notes boisées et résineuses viennent compléter cette composition, rappelant les profils traditionnels marocains. 🫒🍯\n\n🧤 Texture & présentation :\n💎 Catégorie Double Static\n🫒 Format olive original\n🇲🇦 Inspiration marocaine\n🌿 Univers résineux et authentique\n✨ Présentation soignée\n👑 Identité premium et raffinée\n\n🏆 Le verdict :\nUne identité élégante et pleine de caractère, qui associe douceur miellée, nuances boisées et profondeur résineuse. Olive Double Static se distingue par son format original et son inspiration marocaine traditionnelle. 🫒🧤🇲🇦💎",
          tarifs: [
            { weight: "1 olive", price: 100.0 },
            { weight: "2 olives", oldPrice: 200.0, price: 170.0 },
          ],
        },
        {
          id: "Double Static ",
          flag: "🇲🇦",
          name: "Double Static ⚡️",
          farm: "✈️ Fly farm",
          promoEligible: true,
          type: "STATIC",
          image: "ProductDS.png",
          video: "VideoDS.mp4",
          variantTitle: "Saveurs Frozen ❄️ :",
          jars: [
            { name: "Calippo", emoji: "💀", colorClass: "style-purple" },
            { name: "GASTRO-pop", emoji: "🍊", colorClass: "style-orange" },
            { name: "RNBOW x FRBDN", emoji: "🌈", colorClass: "style-red" },
          ],
          description:
            " ⚡️ DOUBLE STATIC — FLY FARM ✈️🧤\n\nUne sélection Double Static au profil aromatique intense, fruité et résineux. Double Static évoque un mélange de saveurs sucrées, acidulées et légèrement gassy, offrant une expérience premium pour les amateurs de résines marocaines. 🇲🇦✨\n\n👃 Profil aromatique :\n🍬 Notes sucrées et candy\n🍊 Agrumes frais et zestés\n🌿 Fond végétal et résineux\n❄️ Nuances glacées et mentholées\n🔥 Finition aromatique puissante\n\n👅 Signature aromatique :\nUn profil imaginé autour d’une ouverture sucrée et fruitée, avec des touches acidulées et un fond résineux qui apporte profondeur et caractère. ⚡️🍬\n\n🧤 Présentation :\n💎 Double Static Sift\n✈️ Collection Fly Farm\n🇲🇦 Origine indiquée : Maroc\n❄️ Identité fraîche et fruitée\n\n🏆 Le verdict :\nUne identité qui combine intensité aromatique, richesse fruitée et finition résineuse. Double Static est une sélection premium pour les connaisseurs à la recherche d’une expérience unique. ⚡️🧤🇲🇦",
          // Promo : renseigner le prix précédent dans oldPrice et le tarif vendu dans price.
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 70 },
            { weight: "10G", oldPrice: 150, price: 140 },
            { weight: "20G", oldPrice: 290, price: 260 },
          ],
        },
      ],
    },
    // ============================================================
    // CATEGORIE 1 : CALI 🌿
    // ============================================================
    {
      id: "WEED",
      name: "WEED CALI 🇺🇸 🥦",
      type: "Weed",
      quality: "WEED CALI 🇺🇸 🥦",
      image: "CategWeed.png", // Ton image de catégorie Weed

      products: [
         {
                    id: 'Vice City',
                    flag: '🇺🇸',
                    name: 'Vice City 🔮',
                    farm: '🌾 No Farm 🌾',
                    packCBD: "Cali",
                    promoEligible: true,
                    type: 'Weed',
                    image: 'ProductP.png', 
                    video: 'VideoP.mp4',
                    description:  "🌆🔮 VICE CITY — CALI PREMIUM 🔮🌆\n\nUne sélection à l'identité moderne, colorée et mystérieuse, inspirée de l'ambiance nocturne de Miami. Vice City évoque un univers aromatique fruité et gourmand, mêlant fruits violets, notes candy et nuances crémeuses. Une signature aux inspirations californiennes. 🇺🇸✨\n\n👃 Profil aromatique :\n🍇 Raisin sucré et fruits violets\n🫐 Myrtilles et baies mûres\n🍬 Nuances candy fruitées\n🍦 Fond crémeux et vanillé\n🌸 Petite touche florale\n🌿 Finition végétale discrète\n\n🌈 Signature aromatique :\nUn profil imaginé autour d'une ouverture fruitée, dominée par le raisin et les baies sucrées. Des nuances crémeuses et légèrement florales viennent compléter cette composition, rappelant les confiseries aux fruits violets. 🍇🔮\n\n🌿 Identité & sélection :\n💎 Collection Cali Premium\n🌆 Inspiration Miami Vice\n🍬 Univers candy et fruité\n🔮 Signature purple mystérieuse\n✨ Identité moderne et colorée\n\n🏆 Le verdict :\nUne identité originale qui associe fruits violets, douceur candy et nuances crémeuses dans un univers inspiré des nuits de Miami. Vice City affiche une signature fruitée et élégante. 🌆🔮🍇✨",                    
                    tarifs: [
            { weight: "5G", oldPrice: 70, price: 60 },
            { weight: "10G", oldPrice: 130, price: 100 },
            { weight: "25G", oldPrice: 280, price: 220 },
            { weight: "50G", oldPrice: 450, price: 400 },
                    ]
                }, 
         {
                    id: 'BBZ',
                    flag: '🇺🇸',
                    name: 'BBZ 🎃',
                    farm: '🌾 No Farm 🌾',
                    packCBD: "Cali",
                    promoEligible: true,
                    type: 'Weed',
                    image: 'ProductBH.png', 
                    video: 'VideoBH.mp4',
                    description:  "🎃🍪 BBZ — CALI PREMIUM 🍪🎃\n\nUne sélection à l'identité gourmande, chaleureuse et originale. BBZ évoque un univers aromatique inspiré des pâtisseries américaines, avec des notes biscuitées, une douceur vanillée et des nuances fruitées. Une composition aux inspirations Cali. 🇺🇸✨\n\n👃 Profil aromatique :\n🍪 Biscuit sucré et gourmand\n🍦 Vanille douce et crémeuse\n🍯 Nuances légèrement miellées\n🍓 Petite touche de fruits rouges\n🌰 Fond noisette et fruits à coque\n🌿 Notes végétales discrètes\n\n🌈 Signature aromatique :\nUn profil imaginé autour d'une ouverture douce et pâtissière, associant biscuit, vanille et notes légèrement caramélisées. Une touche fruitée vient apporter du contraste à cet univers gourmand, rappelant les desserts américains. 🎃🍪\n\n🌿 Identité & sélection :\n💎 Collection Cali Premium\n🎃 Univers chaleureux et original\n🍪 Inspiration biscuitée et pâtissière\n🍦 Signature douce et crémeuse\n✨ Identité gourmande et moderne\n\n🏆 Le verdict :\nUne identité chaleureuse qui associe douceur biscuitée, vanille et nuances fruitées. BBZ évoque l'univers des desserts gourmands dans une interprétation Cali originale. 🎃🍪🍯✨",                  
                    tarifs: [
            { weight: "5G", oldPrice: 70, price: 60 },
            { weight: "10G", oldPrice: 130, price: 100 },
            { weight: "25G", oldPrice: 280, price: 220 },
            { weight: "50G", oldPrice: 450, price: 400 },
                    ]
                }, 
       /*  {
          id: "Cherry P ",
          flag: "🇺🇸",
          name: "Cherry P 🍒🇺🇸",
          farm: "Cali Flowers☘️🇺🇸",
          packCBD: "Cali",
          promoEligible: true,
          type: "",
          image: "ProductCHP.png",
          video: "VideoCHP.mp4",
          description:
            "🍒🇺🇸 CHERRY P — CALI FLOWERS PREMIUM 🇺🇸🍒\n\nUne sélection à l'identité fruitée, sucrée et gourmande. Cherry P évoque un univers aromatique inspiré des cerises mûres, des baies sucrées et d'une touche de douceur qui rappelle les desserts fruités. 🇺🇸✨\n\n👃 Profil aromatique :\n🍒 Cerises mûres et juteuses\n🍓 Fruits rouges et baies\n🍬 Douceur sucrée et candy\n🌿 Fond végétal frais\n🍦 Nuances crémeuses légères\n\n🌈 Signature aromatique :\nUn profil imaginé autour d'une ouverture fruitée et sucrée, suivie de notes gourmandes et crémeuses. Une composition qui rappelle les desserts aux fruits rouges et les gourmandises sucrées. 🍒🍓\n\n🌿 Identité & sélection :\n💎 Collection Cali Flowers\n🇺🇸 Inspiration californienne\n🍒 Univers fruité et gourmand\n✨ Signature aromatique sucrée\n\n🏆 Le verdict :\nUne identité originale qui joue sur le contraste entre fraîcheur fruitée, douceur sucrée et nuances crémeuses. Cherry P est une sélection premium pour les amateurs de saveurs fruitées et gourmandes. 🍒🇺🇸✨",
          tarifs: [
            { weight: "5G", oldPrice: 70, price: 60 },
            { weight: "10G", oldPrice: 130, price: 100 },
            { weight: "25G", oldPrice: 280, price: 220 },
            { weight: "50G", oldPrice: 450, price: 400 },
          ],
        },
        {
          id: "Gelonade ",
          flag: "🇺🇸",
          name: "Gelonade 🍇❄️🇺🇸",
          farm: "Cali Flowers☘️🇺🇸",
          packCBD: "Cali",
          promoEligible: true,
          type: "",
          image: "ProductGLD.png",
          video: "VideoGLD.mp4",
          description:
            "🍇❄️ GELONADE — CALI FLOWERS PREMIUM ❄️🍇\n\nUne sélection à l'identité fruitée, fraîche et gourmande. Gelonade évoque un univers aromatique inspiré des fruits rouges, des baies sucrées et d'une touche glacée qui rappelle les desserts fruités. 🇺🇸✨\n\n👃 Profil aromatique :\n🍇 Fruits rouges et baies\n❄️ Notes glacées et mentholées\n🍬 Douceur sucrée et candy\n🌿 Fond végétal frais\n🍦 Nuances crémeuses légères\n\n🌈 Signature aromatique :\nUn profil imaginé autour d'une ouverture fruitée et glacée, suivie de notes sucrées et crémeuses. Une composition qui rappelle les desserts aux fruits rouges et les gourmandises glacées. 🍇❄️\n\n🌿 Identité & sélection :\n💎 Collection Cali Flowers\n🇺🇸 Inspiration californienne\n❄️ Univers frais et fruité\n🍬 Signature gourmande\n\n🏆 Le verdict :\nUne identité originale qui joue sur le contraste entre fraîcheur glacée, douceur fruitée et nuances crémeuses. Gelonade est une sélection premium pour les amateurs de saveurs fruitées et rafraîchissantes. 🍇❄️✨",
          tarifs: [
            { weight: "5G", oldPrice: 70, price: 60 },
            { weight: "10G", oldPrice: 130, price: 100 },
            { weight: "25G", oldPrice: 280, price: 220 },
            { weight: "50G", oldPrice: 450, price: 400 },
          ],
        }, */
      ],
    },
    {
      id: "FROZEN",
      name: "FROZEN 🇲🇦🍯",
      type: "Frozen",
      quality: "FROZEN 🇲🇦🍯",
      image: "CategFrozen.png", // Ton image de catégorie Weed

      products: [
        {
          id: "Chocolate",
          flag: "🇲🇦",
          name: "Chocolate 🍫",
          farm: "EARTH WOLF 🐺",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductFR.png",
          video: "VideoTH.mp4",
          description:
            "🍫❄️ CHOCOLATE ❄️🍫\n\n🐺 EARTH WOLF 🇲🇦\n\nUne référence de la collection Frozen à l’univers gourmand, inspirée de la richesse du cacao et de la douceur des desserts chocolatés. Une identité qui évoque le chocolat noir, les noisettes torréfiées et la rondeur du praliné. 🍫🌰\n\n👃 Univers aromatique\n\n🍫 Chocolat noir intense\n🌰 Noisettes grillées\n☕ Notes de café torréfié\n🍦 Douceur vanillée\n🪵 Nuances boisées et terreuses\n\n❄️ Informations produit\n\n🐺 Farm : EARTH WOLF\n🇲🇦 Origine : Maroc\n🧊 Collection : Frozen\n\n✨ Une inspiration chocolatée entre gourmandise, douceur et caractère, qui rappelle les créations d’un artisan chocolatier. 🍫🐺❄️",
          tarifs: [
            { weight: "10G", price: 60 },
            { weight: "50G", oldPrice: 450, price: 300 },
            { weight: "100G", oldPrice: 850, price: 500 },
            { weight: "200G", oldPrice: 1550, price: 900 },
          ],
        },
        {
          id: "Tropical Hashish",
          flag: "🇲🇦",
          name: "Tropical Hashish 🌴",
          farm: "EARTH WOLF 🐺",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductTH.png",
          video: "VideoTH.mp4",
          description:
            "🌴❄️ TROPICAL HASHISH ❄️🌴\n\n🐺 EARTH WOLF 🇲🇦\n\nUne référence de la gamme Frozen à l’univers tropical, inspirée des fruits exotiques et des saveurs estivales. Une identité aromatique qui évoque les îles et la douceur des fruits mûrs. 🏝️🍹\n\n👃 Univers aromatique\n\n🥭 Mangue tropicale\n🍍 Ananas sucré\n🍑 Fruits jaunes\n🍋 Fraîcheur citronnée\n🌿 Nuances végétales\n\n❄️ Informations produit\n\n🐺 Farm : EARTH WOLF\n🇲🇦 Origine : Maroc\n🧊 Collection : Frozen\n\n🌴 Une identité exotique et fruitée aux couleurs des tropiques. 🥭🍍☀️",
          tarifs: [
            { weight: "10G", price: 60 },
            { weight: "50G", oldPrice: 450, price: 300 },
            { weight: "100G", oldPrice: 850, price: 500 },
            { weight: "200G", oldPrice: 1550, price: 900 },
          ],
        },
        {
          id: "Le grappe fruit",
          flag: "🇲🇦",
          name: "Le grappe fruit 🍹",
          farm: "HKUSHCOFFEE ☕",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductLGF.jpg",
          video: "VideoLGF.mp4",
          description:
            "🍹❄️ LE GRAPPE FRUIT ❄️🍹\n\n☕ HKUSHCOFFEE 🇲🇦\n\n⚠️ ATTENTION : TEXTURE ENCORE GLACY, AFFINAGE NON TERMINÉ ⚠️\n\nUne référence Frozen inspirée de la fraîcheur des agrumes et du caractère acidulé du pamplemousse rose. Un univers fruité qui rappelle les cocktails d’agrumes frais. 🍊🍋\n\n👃 Univers aromatique\n\n🍊 Pamplemousse rose\n🍋 Zeste de citron\n🍬 Douceur fruitée\n🌸 Nuances florales\n🌿 Fond végétal\n\n❄️ Informations produit\n\n☕ Farm : HKUSHCOFFEE\n🇲🇦 Origine : Maroc\n🧊 Collection : Frozen\n🔍 État actuel : Glacy\n⏳ Affinage en cours\n\n⚠️ La texture du produit est susceptible d’évoluer, son affinage n’étant pas encore entièrement terminé. 🍹❄️",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "20G", oldPrice: 270 ,price: 210.0 },
            { weight: "50G", oldPrice: 600,price: 450.0 },
          ],
        },
        {
          id: "Permanant maker🍬🇺🇸",
          flag: "🇲🇦",
          name: "Permanant maker🍬🇺🇸",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductPM.png",
          video: "VideoPM.mp4",
          description:
            "🍬🇺🇸 PERMANANT MAKER — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil sucré et fruité, inspirée des saveurs gourmandes américaines. Permanant Maker développe une identité aromatique riche, mêlant notes candy, touches crémeuses et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🍬 Notes sucrées et candy\n 🍓 Fruits rouges et baies\n 🍦 Crème douce et vanillée\n 🌿 Fond résineux et terreux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d'une ouverture sucrée et fruitée, associant candy, fruits rouges et nuances crémeuses. Des notes résineuses et boisées viennent compléter cette composition, rappelant les profils gourmands américains. 🍬🍓\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et gourmande\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe douceur candy, nuances fruitées et profondeur résineuse. Permanant Maker se distingue par son profil gourmand et son inspiration américaine. 🍬🇺🇸💎",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
              { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "MelonZ 🍈🍭",
          flag: "🇲🇦",
          name: "MelonZ 🍈🍭",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductMZ.png",
          video: "VideoMZ.mp4",
          description:
            "🍈🍭 MELONZ — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil sucré et fruité, inspirée des saveurs gourmandes de la pastèque et du melon. MelonZ développe une identité aromatique riche, mêlant notes fruitées, touches crémeuses et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🍈 Notes sucrées de melon\n 🍉 Pastèque fraîche et juteuse\n 🍦 Crème douce et vanillée\n 🌿 Fond résineux et terreux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d'une ouverture sucrée et fruitée, associant melon, pastèque et nuances crémeuses. Des notes résineuses et boisées viennent compléter cette composition, rappelant les profils gourmands estivaux. 🍈🍉\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et gourmande\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe douceur fruitée, nuances crémeuses et profondeur résineuse. MelonZ se distingue par son profil gourmand et son inspiration estivale. 🍈🍭💎",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "GMO 🧄🧅⛽️",
          flag: "🇲🇦",
          name: "GMO 🧄🧅⛽️",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductGMO.png",
          video: "VideoGMO.mp4",
          description:
            " 🧄🧅 GMO — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil puissant et résineux, inspirée des saveurs intenses de l’ail et de l’oignon. GMO développe une identité aromatique riche, mêlant notes terreuses, touches épicées et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🧄 Notes d’ail et d’oignon\n 🌿 Fond terreux et résineux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d’une ouverture puissante et résineuse, associant ail, oignon et nuances terreuses. Des notes boisées viennent compléter cette composition, rappelant les profils intenses et authentiques. 🧄🧅\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et intense\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe puissance aromatique, nuances terreuses et profondeur résineuse. GMO se distingue par son profil intense et son inspiration authentique. 🧄🧅⛽️💎",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "Maracuya 🥭🌴🏖️",
          flag: "🇲🇦",
          name: "Maracuya 🥭🌴🏖️",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductM.png",
          video: "VideoM.mp4",
          description:
            " 🥭🌴🏖️ Maracuya — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil sucré et fruité, inspirée des saveurs tropicales. Maracuya développe une identité aromatique riche, mêlant notes fruitées, touches crémeuses et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🥭 Notes de maracuya\n 🌴 Tropicalité et fraîcheur\n 🍦 Crème douce et vanillée\n 🌿 Fond résineux et terreux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d'une ouverture tropicale et fruitée, associant maracuya, nuances crémeuses et profondeur résineuse. Des notes boisées viennent compléter cette composition, rappelant les profils tropicaux authentiques. 🥭🌴\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et gourmande\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe douceur fruitée, nuances crémeuses et profondeur résineuse. Maracuya se distingue par son profil gourmand et son inspiration tropicale. 🥭🌴🏖️💎",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "MaroccanPeach 🇲🇦🍑🤤",
          flag: "🇲🇦",
          name: "MaroccanPeach 🇲🇦🍑🤤",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductMP.png",
          video: "VideoMP.mov",
          description:
            " 🍑🍑 MaroccanPeach — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil sucré et fruité, inspirée des saveurs marocaines. MaroccanPeach développe une identité aromatique riche, mêlant notes fruitées, touches crémeuses et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🍑 Notes de pêche marocaine\n 🌴 Tropicalité et fraîcheur\n 🍦 Crème douce et vanillée\n 🌿 Fond résineux et terreux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d'une ouverture tropicale et fruitée, associant pêche, nuances crémeuses et profondeur résineuse. Des notes boisées viennent compléter cette composition, rappelant les profils tropicaux authentiques. 🍑🌴\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et gourmande\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe douceur fruitée, nuances crémeuses et profondeur résineuse. MaroccanPeach se distingue par son profil gourmand et son inspiration tropicale. 🍑🌴🏖️💎",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "Fanta 🥤🧡",
          flag: "🇲🇦",
          name: "Fanta 🥤🧡",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductF.png",
          video: "VideoF.mp4",
          description:
            " 🥤🧡 FANTA — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil sucré et fruité, inspirée des saveurs de la célèbre boisson Fanta. Fanta développe une identité aromatique riche, mêlant notes d’agrumes, touches crémeuses et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🥤 Notes d’orange et d’agrumes\n 🍬 Douceur sucrée et candy\n 🍦 Crème douce et vanillée\n 🌿 Fond résineux et terreux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d'une ouverture sucrée et fruitée, associant agrumes, nuances crémeuses et profondeur résineuse. Des notes boisées viennent compléter cette composition, rappelant les profils gourmands estivaux. 🥤🍊\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et gourmande\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe douceur fruitée, nuances crémeuses et profondeur résineuse. Fanta se distingue par son profil gourmand et son inspiration estivale. 🥤🧡💎",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "sb x gold cherry 🍊🍒🟣✨",
          flag: "🇲🇦",
          name: "sb x gold cherry 🍊🍒🟣✨",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductSBG.png",
          video: "VideoSBG.mp4",
          description:
            " 🍊🍒🟣✨ sb x gold cherry — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil sucré et fruité, inspirée des saveurs de la célèbre boisson Fanta. Fanta développe une identité aromatique riche, mêlant notes d’agrumes, touches crémeuses et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🍊 Notes d’orange et d’agrumes\n 🍒 Douceur sucrée et candy\n 🍦 Crème douce et vanillée\n 🌿 Fond résineux et terreux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d'une ouverture sucrée et fruitée, associant agrumes, nuances crémeuses et profondeur résineuse. Des notes boisées viennent compléter cette composition, rappelant les profils gourmands estivaux. 🍊🍒\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et gourmande\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe douceur fruitée, nuances crémeuses et profondeur résineuse. Fanta se distingue par son profil gourmand et son inspiration estivale. 🍊🍒🟣✨",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "ICC x TropCherry🍦🍒",
          flag: "🇲🇦",
          name: "ICC x TropCherry🍦🍒",
          farm: "TerpValley 🏜️",
          packCBD: "Frozen",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductICC.jpg",
          video: "VideoICC.mov",
          description:
            " 🍍🥥 TropCherry — TERPVALLEY 🏜️\n\n Une sélection FROZEN au profil sucré et fruité, inspirée des saveurs tropicales. TropCherry développe une identité aromatique riche, mêlant notes fruitées, touches crémeuses et fond résineux. 🇲🇦💎✨\n\n 👃 Profil aromatique :\n 🍍 Notes de mangue et de papaye\n 🌴 Tropicalité et fraîcheur\n 🍦 Crème douce et vanillée\n 🌿 Fond résineux et terreux\n 🪵 Accents boisés subtils\n 🔥 Finition aromatique persistante\n\n 🌈 Signature aromatique :\n Un profil imaginé autour d'une ouverture tropicale et fruitée, associant fruits exotiques, nuances crémeuses et profondeur résineuse. Des notes boisées viennent compléter cette composition, rappelant les profils tropicaux authentiques. 🍍🌴\n\n 🧤 Texture & présentation :\n 💎 Catégorie FROZEN\n 🇲🇦 Inspiration marocaine\n 🌿 Univers résineux et authentique\n ✨ Présentation soignée\n 👑 Identité premium et gourmande\n\n 🏆 Le verdict :\n Une identité élégante et pleine de caractère, qui associe douceur fruitée, nuances crémeuses et profondeur résineuse. TropCherry se distingue par son profil gourmand et son inspiration tropicale. 🍍🥥🏖️💎",
          tarifs: [
            { weight: "5G", oldPrice: 80, price: 60 },
            { weight: "10G", oldPrice: 150, price: 110 },
            { weight: "25G", price: 250.0 },
          ],
        },

        {
          id: "Dulce De Uva",
          flag: "🇲🇦",
          name: "Dulce De Uva 🇲🇦🍇",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductDUV.jpg",
          video: "",
          description:
            " 🍇❄️ DULCE DE UVA — FROZEN PREMIUM ❄️🍇\n\nUne sélection Frozen à l'identité fruitée, douce et gourmande. Dulce De Uva évoque un univers aromatique inspiré des raisins mûrs, des baies sucrées et des desserts aux fruits rouges. 🇲🇦✨\n\n👃 Profil aromatique :\n🍇 Raisin noir et fruits rouges\n🍬 Douceur candy fruitée\n🍦 Fond légèrement crémeux\n🌿 Nuances végétales subtiles\n🌸 Petite touche florale\n\n🌈 Signature aromatique :\nUn profil imaginé autour d'une ouverture fruitée dominée par les raisins, accompagnée de nuances sucrées et crémeuses. L'ensemble rappelle un dessert aux fruits rouges, gourmand et raffiné. 🍇🍬\n\n❄️ Texture & présentation :\n💎 Sélection Frozen premium\n🧊 Univers frais et fruité\n🇲🇦 Inspiration marocaine\n✨ Signature douce et gourmande\n🔥 Identité aromatique expressive\n\n🏆 Le verdict :\nUne Frozen élégante qui associe douceur fruitée, nuances crémeuses et profondeur aromatique dans un univers gourmand. 🍇❄️🔥",
          tarifs: [
            { weight: "5G", price: 60.0 },
            { weight: "10G", price: 110.0 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "NoFarm-GMO 🧄🧅⛽️",
          flag: "🇲🇦",
          name: "GMO 🧄🧅⛽️",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductGM.jpg",
          video: "",
          description:
            " 🧄🧅 GMO — FROZEN PREMIUM ❄️🧄\n\nUne sélection Frozen à l'identité puissante, résineuse et aromatique. GMO se distingue par un profil gassy et terreux, avec des nuances végétales et une texture soignée. Une signature expressive pour les amateurs de profils plus lourds et caractériels. 🇲🇦✨\n\n👃 Profil aromatique :\n🧄 Notes d’ail et d’oignon\n🌿 Fond végétal et terreux\n🔥 Nuances résineuses intenses\n❄️ Fraîcheur aromatique marquée\n🍋 Petite touche citronnée\n\n🌈 Signature aromatique :\nUn profil imaginé autour d’une ouverture gassy et résineuse, suivie de notes terreuses et végétales. Des nuances plus fraîches et légèrement citronnées viennent compléter l’ensemble, pour une identité à la fois puissante et expressive. 🧄🧅\n\n❄️ Texture & présentation :\n💎 Sélection Frozen premium\n🧊 Univers frais et résineux\n🇲🇦 Inspiration marocaine\n✨ Signature aromatique intense\n🔥 Identité gassy et caractéristique\n\n🏆 Le verdict :\nUne Frozen puissante et expressive, qui associe gassy, terreux et résineux dans une identité aromatique très marquée. 🧄🧅⛽️❄️",
          tarifs: [
            { weight: "5G", price: 60.0 },
            { weight: "10G", price: 110.0 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "SuperBoof 🇲🇦",
          flag: "🇲🇦",
          name: "SuperBoof 🇲🇦",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductSBO.png",
          video: "VideoSBO.mp4",
          description:
            "🍊❄️ SUPERBOOF — FROZEN PREMIUM ❄️🍊\n\nUne sélection Frozen à l'identité fruitée, fraîche et moderne. SuperBoof se distingue par un profil aromatique expressif, mêlant agrumes, douceur gourmande et nuances légèrement crémeuses. Une signature lumineuse et bien travaillée pour les amateurs de profils premium. 🇲🇦✨\n\n👃 Profil aromatique :\n🍊 Orange douce et mandarine\n🍋 Zestes d’agrumes frais\n🍬 Nuances candy fruitées\n🍦 Fond crémeux et léger\n🌿 Petite touche végétale propre\n\n🌈 Signature aromatique :\nUn profil imaginé autour d’une ouverture vive et fruitée, dominée par des notes d’agrumes sucrés. Des nuances plus douces et crémeuses viennent ensuite équilibrer l’ensemble, pour une identité à la fois fraîche, gourmande et moderne. 🍊🍬\n\n❄️ Texture & présentation :\n💎 Sélection Frozen premium\n🧊 Univers frais et fruité\n🇲🇦 Inspiration marocaine\n✨ Signature propre et élégante\n🔥 Identité aromatique expressive\n\n🏆 Le verdict :\nUne Frozen lumineuse et gourmande, qui associe fraîcheur des agrumes, douceur candy et rondeur crémeuse dans une identité moderne et très agréable. 🍊❄️🔥",
          tarifs: [
            { weight: "5G", price: 60.0 },
            { weight: "10G", price: 110.0 },
            { weight: "25G", price: 250.0 },
          ],
        },
        {
          id: "Frosty",
          flag: "🇺🇸",
          name: "Frosty ❄️",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "FROZEN",
          image: "ProductFY.jpg",
          video: "",
          description:
            "⛽❄️ FROSTY — FROZEN 160/73U ❄️⛽\n\nUne sélection Frozen premium au profil gassy, frais et puissant en arômes. Frosty Diesel se distingue par une identité diesel bien marquée, une texture soignée et une belle profondeur aromatique destinée aux amateurs de profils plus lourds et caractériels. 🇺🇸🔥\n\n👃 Profil aromatique :\n⛽ Notes diesel et gassy bien présentes\n🍋 Petite touche citronnée fraîche\n🌿 Fond végétal propre\n🔥 Finition résineuse intense\n❄️ Fraîcheur aromatique marquée\n\n👅 Goût :\nEn bouche, Frosty Diesel développe une attaque riche et aromatique, dominée par des notes gassy et légèrement citronnées. Le profil reste profond, propre et long en bouche, avec une finale résineuse qui apporte beaucoup de caractère. 😮‍💨⛽\n\n❄️ Texture & qualité :\n💎 Frozen 160/73u soigneusement sélectionné\n🤲 Texture propre et agréable à travailler\n🌈 Arômes bien conservés\n☁️ Dégustation dense et savoureuse\n🔥 Profil gassy, frais et premium\n\n🏆 Le verdict :\nUne Frozen de caractère, idéale pour ceux qui aiment les profils diesel, résineux et bien marqués. Frosty Diesel combine fraîcheur, intensité aromatique et finition premium dans une sélection très solide. ⛽❄️🔥",
          tarifs: [
            { weight: "5G", price: 60.0 },
            { weight: "10G", price: 110.0 },
            { weight: "25G", price: 250.0 },
          ],
        },
      ],
    },
    {
      id: "3xFiltre",
      name: "3X FILTRE PREMIUM 🇲🇦🍫",
      type: "3xFiltre",
      quality: "3X FILTRE PREMIUM 🇲🇦🍫",
      image: "Categ3X.png", // Ton image de catégorie Weed

      products: [
          {
          id: "Filtred",
          flag: "🇲🇦",
          name: "Filtred ⚜️",
          farm: "Frosted genetic 🇲🇦",
          promoEligible: true,
          type: "3xFiltre",
          image: "ProductFT.png",
          video: "VideoFT.mp4",
          description:
                "⚜️🍯 FILTRED 🍯⚜️\n\n❄️ FROSTED GENETIC 🇲🇦\n\nUne référence de la collection 3X Filtré qui s’inspire du savoir-faire traditionnel marocain. Un univers aromatique entre douceur miellée, nuances boisées et caractère résineux, avec une touche gourmande rappelant les épices orientales. 🍯🌿\n\n👃 Univers aromatique\n\n🍯 Douceur de miel ambré\n🌰 Notes de noisettes grillées\n🪵 Nuances boisées et terreuses\n🌶️ Légères touches épicées\n🌿 Fond végétal traditionnel\n\n⚜️ Informations produit\n\n❄️ Farm : Frosted Genetic\n🇲🇦 Origine : Maroc\n💎 Collection : 3X Filtré\n\n✨ Une identité chaleureuse et authentique, inspirée des traditions marocaines et de la richesse des arômes du terroir. Une rencontre entre douceur, gourmandise et caractère. ⚜️🍯🇲🇦",
          tarifs: [
            { weight: "5G", price: 50.0 },
            { weight: "10G", price: 90.0 },
            { weight: "20G", price: 170.0 },
            { weight: "50G", price: 350.0 },
            { weight: "100G", price: 650.0 },
          ],
        },
          {
          id: "Peach Oz ⭐",
          flag: "🇲🇦",
          name: "Peach Oz ⭐",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "3xFiltre",
          image: "ProductPOZ.png",
          video: "VideoPOZ.mov",
          description:
                " 🍑👑 PEACH OZ — 3X FILTRE PREMIUM 👑🍑 \n\nUne sélection 3X Filtre à l'identité affirmée, classique et raffinée. Peach Oz évoque un univers aromatique profond, mêlant notes résineuses, douceur gourmande et touches boisées. Une signature inspirée du savoir-faire marocain. 🇲🇦✨\n\n👃 Profil aromatique :\n🍯 Notes douces et miellées\n🌰 Touches de noisette grillée\n🌿 Fond végétal et résineux\n🍫 Nuances chocolatées\n🪵 Finition boisée et terreuse\n\n🌈 Signature aromatique :\nUn profil imaginé autour d'une ouverture douce et gourmande, accompagnée de nuances boisées et légèrement épicées. L'ensemble évoque une identité traditionnelle, profonde et équilibrée. 🍑🌿\n\n✨ Texture & présentation :\n💎 Sélection 3X Filtre\n🤲 Univers résineux et authentique\n🇲🇦 Inspiration marocaine\n👑 Identité classique et élégante\n\n🏆 Le verdict :\nUne signature de caractère, entre douceur miellée, notes boisées et profondeur résineuse. Peach Oz porte une identité sobre, authentique et distinguée. 🍑👑🔥",
          tarifs: [
            { weight: "5G", price: 50.0 },
            { weight: "10G", price: 80.0 },
            { weight: "20G", price: 140.0 },
            { weight: "50G", price: 250.0 },
            { weight: "100G", price: 400.0 },
          ],
        },
      ],
    },
    {
      id: "HASH",
      name: "HASH 🌰",
      type: "HASH",
      quality: "HASH 🌰",
      image: "CategHash.png", // Ton image de catégorie Weed

      products: [
        {
          id: "Jaune Mousseux 🌰",
          flag: "🇲🇦",
          name: "Jaune Mousseux 🌰",
          farm: "🌾 No Farm 🌾",
          promoEligible: true,
          type: "Weed",
          image: "ProductJM.png",
          video: "VideoJM.mp4",
          description:
            "Jaune Mousseux 🌰\n\n Une sélection au profil gourmand et bien équilibré, inspirée de l’univers emblématique de Mario. Cette variété se distingue par ses notes fruitées, sucrées et légèrement terreuses, avec une belle intensité aromatique dès l’ouverture. 🔥💎\n\n 👃 Profil aromatique :\n 🍓 Fruits rouges sucrés\n 🍄 Notes terreuses légères\n 🍬 Bonbon fruité\n 🍋 Petite touche d’agrumes\n 🌿 Fond végétal doux et naturel\n\n 👅 Goût :\n En bouche, Mario développe une attaque fruitée et sucrée, suivie de notes plus rondes et légèrement terreuses. La fumée reste douce, agréable et laisse un arrière-goût gourmand avec une petite fraîcheur citronnée. 😮‍💨🍄\n\n ✨ Effets généralement recherchés :\n 😄 Bonne humeur et euphorie\n 🧠 Esprit léger et détendu\n 🎮 Sensation agréable et conviviale\n 💆 Relaxation corporelle progressive\n 🌙 Parfaite pour se poser tranquillement\n\n 🏆 Le verdict :\n Une variété originale, fruitée et facile à apprécier, idéale pour les amateurs de profils sucrés avec une légère touche terreuse. Mario combine gourmandise, équilibre et bonne vibe dans une sélection pleine de caractère. 🍄⭐🔥💎",
          tarifs: [
            { weight: "10g", price: 50.0 },
            { weight: "25g", price: 110.0 },
            { weight: "50g", price: 180.0 },
            { weight: "100g", price: 310.0 },
          ],
        },
      ],
    },
     {
      id: "EXTRA",
      name: "EXTRA 🔞",
      type: "EXTRA",
      quality: "EXTRA 🔞",
      image: "CategExtra.png",

      // 👇 Sous-catégories de EXTRA
      farms: [
        {
          id: "COKE",
          name: "COKE 🥚",
          image: "",
          badgeText: "",
          products: [
            {
              id: "Pink Scales 🪸",
              flag: "🇱🇧",
              name: "Pink Scales 🪸",
              farm: "🌾 No Farm 🌾",
              promoEligible: true,
              type: "Weed",
              image: "ProductPink.png",
              video: "VideoPink.mp4",
              description: "100% de pureter ",
              tarifs: [
                { weight: "1g", price: 80.0 },
                { weight: "2g", price: 140.0 },
                { weight: "5g", price: 320.0 },
                { weight: "10g", price: 600.0 },
              ],
            },
            {
              id: "La Colombienne",
              flag: "🇨🇴",
              name: "La Colombienne 🇨🇴",
              farm: "🌾 No Farm 🌾",
              promoEligible: true,
              /* clickable: false, */
              type: "Weed",
              image: "Product777.png",
              video: "Video777.mp4",
              description: "94% de pureter ",
              tarifs: [
                { weight: "1g", price: 60.0 },
                { weight: "2g", price: 100.0 },
                { weight: "5g", price: 200.0 },
                { weight: "10g", price: 370.0 },
              ],
            },
          ],
        },

        {
          id: "extasy",
          name: "extasy 🍬",
          image: "",
          badgeText: "",
          products: [
            {
              id: "Blue",
              flag: "💎",
              name: "Blue 💙",
              farm: "🌾 No Farm 🌾",
              promoEligible: true,
              type: "Weed",
              image: "ProductBL.png",
              video: "VideoBL.mp4",
              description: "",
              tarifs: [
                { weight: "1", price: 10.0 },
                { weight: "5", price: 30.0 },
                { weight: "10", price: 50.0 },
              ],
            },
          ],
        },
        {
          id: "ketamine",
          name: "ketamine 🔥",
          image: "",
          badgeText: "",
          products: [
            {
              id: "Needles 💠",
              flag: "💎",
              name: "Needles 💠",
              farm: "🌾 No Farm 🌾",
              promoEligible: true,
              type: "Weed",
              image: "ProductNeed.jpg",
              video: "VideoNedd.mp4",
              description: "",
              tarifs: [
                { weight: "1g", price: 20.0 },
                { weight: "2g", price: 30.0 },
                { weight: "5g", price: 50.0 },
                { weight: "10g", price: 90.0 },
              ],
            },
          ],
        },
      ],
    },
  /*
        // ============================================================
    // CATEGORIE 3 : PACKS DE NOEL 🎄
    // ============================================================
    {
        id: 'PACKS',
        name: '⏳ PACK 2025 ⌛️',
        type: 'Pack',
        quality: '⭐️ Offres Spéciales', // S'affichera dans le filtre "Sélection du chef"
        image: 'CategPack2025.png', // ⚠️ Pense à mettre une image festive ici

        // PAS DE FARMS, DIRECTEMENT LES PRODUITS
        products: [
            {
                id: '🌟 PACK 150 🌟',
                flag: '🎁',
                name: '🌟 PACK 150 🌟',
                farm: '🚨 MEGA PACK 2026 📅',
                promoEligible: false, // En général pas de code promo sur les packs déjà remisés
                type: 'Pack',
                image: '', // L'image du pack
                video: '', // Tu peux mettre une vidéo de l'ensemble si tu as

                // 'targetId' doit être l'ID EXACT du produit vers lequel tu veux aller
                packContents: [
                    { name: '5g : Cali Us ( au choix ) 🇺🇸', targetId: 'CALI_USA' },
                    { name: '5g : Frozen Sift Hash ⚡️🌬️ ', targetId: 'FrozenSource' },
                    { name: '5g : 🛖 120u Premium 2026 ( au choix ) ', targetId: '120U_PREMIUM' },
                ],
                
                // Description formatée avec les sauts de ligne
                description: 'Qualité lourde, terps ouverts à fond 🤤🌿🔥',
                
                tarifs: [
                    { weight: 'LE PACK 📦', price: 150.00 },
                ]
            },
            {
                id: '🔥 PACK 300 🔥',
                flag: '🎁',
                name: '🔥 PACK 300 🔥',
                farm: '🚨 MEGA PACK 2026 📅',
                promoEligible: false, // En général pas de code promo sur les packs déjà remisés
                type: 'Pack',
                image: '', // L'image du pack
                video: '', // Tu peux mettre une vidéo de l'ensemble si tu as

                // 'targetId' doit être l'ID EXACT du produit vers lequel tu veux aller
                packContents: [
                    { name: '10g : Cali 🇨🇦💎', targetId: 'PurpleBud' },
                    { name: '10g : Frozen Sift 🫒❄️', targetId: 'Frozensift' },
                    { name: '10g : Fresh Frozen 🪵🧊', targetId: 'Buchettes' },
                    { name: '2g : KGF Static 🇲🇦✨', targetId: '220u' } // usa'ai mis StaticUSA en exemple, mets l'ID de ta Cali
                ],
                
                // Description formatée avec les sauts de ligne
                description: 'Qualité lourde, terps ouverts à fond 🤤🌿🔥',
                
                tarifs: [
                    { weight: 'LE PACK 📦', price: 300.00 },
                ]
            },
            {
                id: '💥 PACK 600 💥',
                flag: '🎁',
                name: '💥 PACK 600 💥',
                farm: '🚨 MEGA PACK 2026 📅',
                promoEligible: false, // En général pas de code promo sur les packs déjà remisés
                type: 'Pack',
                image: '', // L'image du pack
                video: '', // Tu peux mettre une vidéo de l'ensemble si tu as

                // 'targetId' doit être l'ID EXACT du produit vers lequel tu veux aller
                packContents: [
                    { name: '25g : Cali 🇨🇦💎', targetId: 'PurpleBud' },
                    { name: '20g : Frozen Sift 🫒❄️', targetId: 'Frozensift' },
                    { name: '20g : Fresh Frozen 🪵🧊', targetId: 'Buchettes' },
                ],
                
                // Description formatée avec les sauts de ligne
                description: 'Qualité lourde, terps ouverts à fond 🤤🌿🔥',
                
                tarifs: [
                    { weight: 'LE PACK 📦', price: 300.00 },
                ]
            }
        ]
    } */
  ].filter(category => category && typeof category === "object");

  // Accepter les catégories vides et celles qui regroupent des sous-catégories.
  for (const [index, category] of appData.entries()) {
    category.id = String(category.id ?? ("category-" + index));
    category.name = String(category.name || category.quality || category.id);
    if (!Array.isArray(category.farms)) delete category.farms;
    if (category.farms) {
      category.farms = category.farms.filter(Boolean);
      for (const farm of category.farms) {
        if (!Array.isArray(farm.products)) farm.products = [];
      }
    }
    if (!Array.isArray(category.products) || !category.products.length) {
      if (category.farms?.length) delete category.products;
      else category.products = [];
    }
  }

  // --- VARIABLES D'ÉTAT ---
  let cart = [];
  let currentFilters = {
    searchTerm: "",
    quality: "all",
    farm: "all",
  };
  let currentView = "categories"; // 'categories', 'farms', ou 'products'
  let currentCategoryId = null; // Garde en mémoire la catégorie sélectionnée
  let currentFarmId = null; // Garde en mémoire la farm sélectionnée
  let appliedPromo = null; // Pour suivre le code promo
  let paymentMethod = "Espèce"; // Méthode de paiement par défaut

  // --- DÉFINIS TES CODES PROMO ICI ---
  const validPromoCodes = {
    /*   "": {
            type: 'fixed', // 'percent' (pourcentage) ou 'fixed' (fixe)
            value: 10,       // 20%
            appliesTo: 'eligible', // 'eligible' (articles marqués) ou 'all' (tout le panier)
            cumulative: false // <-- AJOUTE CETTE LIGNE
        },
        "": {
            type: 'fixed', // 'percent' (pourcentage) ou 'fixed' (fixe)
            value: 10,       // 20%
            appliesTo: 'eligible', // 'eligible' (articles marqués) ou 'all' (tout le panier)
            cumulative: false // <-- AJOUTE CETTE LIGNE
        } */
    /*  "WELCOME5": {
             type: 'percent',   // 20%
             value: 20,        // 20%
             appliesTo: 'all' // S'applique à tout
         } */
    // Ajoute d'autres codes ici
    // ADD CUMULABLE FONCTION POUR PLUTARD
  };

  // --- SÉLECTEURS D'ÉLÉMENTS DU DOM ---
  const pages = document.querySelectorAll(".page:not(#page-loader)");
  const productListContainer = document.getElementById("product-list");

  const filterContainer = document.querySelector(".filters");

  // --- NOUVEAUX SÉLECTEURS POUR CHAQUE FILTRE ---
  const searchFilterWrapper =
    document.getElementById("search-filter").parentElement;
  const qualityFilterWrapper =
    document.getElementById("quality-filter").parentElement;
  const farmFilterWrapper =
    document.getElementById("farm-filter").parentElement;
  // --- FIN NOUVEAUX SÉLECTEURS ---

  // --- HELPER : TROUVER UN PRODUIT PAR SON ID ---
  function getProductById(productId) {
    for (const category of appData) {
      // 1. Cherche dans les produits directs (Nouveau cas)
      if (category.products) {
        const product = category.products.find((p) => p.id === productId);
        if (product) return product;
      }

      // 2. Cherche dans les farms (Ancien cas)
      if (category.farms) {
        for (const farm of category.farms) {
          const product = farm.products.find((p) => p.id === productId);
          if (product) return product;
        }
      }
    }
    return undefined; // Non trouvé
  }

  // L'ordre de la liste définit aussi les nouveautés mises en avant dans les promos.
  const newIds = [
    "Le grappe fruit", "Chocolate", "Tropical Hashish",
    "XPress Lemon Barado🍋✨", "Cayenne Sherbet⛽️🍦", "Filtred",
  ];

  function addNewBadge(container, product) {
    if (!newIds.includes(product.id)) return;
    const badge = document.createElement("span");
    badge.className = "new-badge";
    badge.textContent = "NEW";
    container.appendChild(badge);
  }

  // La sélection du 31 utilise les produits du catalogue. Aucune copie des prix.
  const promoEnd = Date.parse("2027-01-01T00:00:00+01:00");
  const promoBanner = document.getElementById("frozen-deal");
  const promoTools = document.getElementById("promo31-tools");
  const promoTabs = document.getElementById("promo31-tabs");
  const qualitySelect = document.getElementById("quality-filter");
  const searchInput = document.getElementById("search-filter");
  const normalPlaceholder = searchInput.placeholder;
  let promoFamily = "all";
  let promoOrigin = null;

  function available(item) {
    return !!item && item.clickable !== false && !item.outOfStock && item.stock !== 0
      && item.available !== false && item.active !== false && !item.hidden;
  }

  function availableProducts(category) {
    if (!available(category)) return [];
    return [
      ...(category.products || []),
      ...(category.farms || []).filter(available).flatMap(farm => farm.products || []),
    ].filter(available);
  }

  function hasSale(product) {
    return Array.isArray(product?.tarifs) && product.tarifs.some(t => available(t) && salePrice(t));
  }

  function promoProducts() {
    if (Date.now() >= promoEnd) return [];
    const families = { FROZEN: "Frozen", STATIC: "Static", WEED: "Cali" };
    const seen = new Set();
    const entries = [];
    for (const category of appData) {
      for (const product of availableProducts(category)) {
        if (!hasSale(product) || seen.has(product.id)) continue;
        seen.add(product.id);
        const priority = newIds.indexOf(product.id);
        entries.push({
          product,
          family: families[category.id] || category.name,
          rank: priority < 0 ? newIds.length : priority,
        });
      }
    }
    return entries.sort((a, b) => a.rank - b.rank);
  }

  function resetPromoView() {
    currentView = "categories";
    currentCategoryId = currentFarmId = promoOrigin = null;
    promoFamily = "all";
    currentFilters.searchTerm = searchInput.value = "";
    currentFilters.farm = "all";
  }

  function openPromos() {
    if (!promoProducts().length) {
      renderHomePage();
      return;
    }
    resetPromoView();
    currentView = "promos31";
    renderHomePage();
    window.scrollTo(0, 0);
    promoTools.querySelector("button").focus({ preventScroll: true });
  }

  // Retirer seulement cette rubrique le 1er janvier, même si la mini-app reste ouverte.
  function syncPromos() {
    const entries = promoProducts();
    if (!entries.length && currentView === "promos31") resetPromoView();
    promoBanner.hidden = currentView !== "categories" || !entries.length;
    promoTools.hidden = currentView !== "promos31";
    const option = qualitySelect.querySelector('[value="promos31"]');
    if (!entries.length) option?.remove();
    else if (!option && qualitySelect.options.length) {
      qualitySelect.add(new Option("✦ Promos du 31", "promos31"), 1);
    }
    searchInput.placeholder = currentView === "promos31" ? "Rechercher un produit ou une farm…" : normalPlaceholder;
    return entries;
  }

  function checkDeadline() {
    if (Date.now() >= promoEnd && (currentView === "promos31" || !promoBanner.hidden
      || qualitySelect.querySelector('[value="promos31"]'))) renderHomePage();
  }
  function scheduleDeadline() {
    const remaining = promoEnd - Date.now();
    if (remaining > 0) setTimeout(scheduleDeadline, Math.min(remaining, 2147483647));
    else checkDeadline();
  }
  promoBanner.addEventListener("click", openPromos);
  document.addEventListener("visibilitychange", checkDeadline);
  window.addEventListener("pageshow", checkDeadline);
  scheduleDeadline();

  document.getElementById("promo31-back").addEventListener("click", () => {
    resetPromoView();
    renderHomePage();
    window.scrollTo(0, 0);
    if (!promoBanner.hidden) promoBanner.focus({ preventScroll: true });
  });

  function renderPromos(entries) {
    searchFilterWrapper.style.display = "flex";
    qualityFilterWrapper.style.display = farmFilterWrapper.style.display = "none";
    productListContainer.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    const families = [...new Set(entries.map(row => row.family))];
    if (!families.includes(promoFamily)) promoFamily = "all";
    const query = currentFilters.searchTerm.trim().toLowerCase();
    const matches = entries.filter(({ product, family }) =>
      [product.name, product.type, product.farm, family].join(" ").toLowerCase().includes(query)
    );
    promoTabs.replaceChildren();
    for (const family of ["all", ...families]) {
      const count = matches.filter(row => family === "all" || row.family === family).length;
      const tab = document.createElement("button");
      tab.type = "button";
      tab.textContent = (family === "all" ? "Tout" : family) + " · " + count;
      tab.setAttribute("aria-pressed", String(family === promoFamily));
      tab.disabled = !count && family !== "all";
      tab.addEventListener("click", () => {
        promoFamily = family;
        renderHomePage();
        promoTabs.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
      });
      promoTabs.appendChild(tab);
    }
    productListContainer.replaceChildren();
    const visible = matches.filter(row => promoFamily === "all" || row.family === promoFamily);
    if (!visible.length) {
      productListContainer.innerHTML = '<p class="no-results">Aucune promo trouvée pour cette recherche.</p>';
    }
    for (const { product, family } of visible) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "product-card product-item-card promo31-product";
      card.dataset.productId = product.id;
      const image = document.createElement("img");
      image.alt = "";
      image.loading = "lazy";
      image.addEventListener("error", () => image.remove(), { once: true });
      if (product.image) image.src = product.image;
      const info = document.getElementById("promo31-info").content.cloneNode(true);
      info.querySelector(".promo31-family").textContent = family;
      info.querySelector(".name").textContent = product.name;
      info.querySelector(".farm").textContent = product.farm || product.type;
      info.querySelector(".price").innerHTML = cardPrice(product.tarifs.filter(available));
      if (product.image) card.appendChild(image);
      addNewBadge(card, product);
      card.appendChild(info);
      productListContainer.appendChild(card);
    }
  }

  // --- NAVIGATION ---
  function showPage(pageId) {
    // 👇 AJOUT STRATÉGIQUE : Coupe toutes les vidéos instantanément au changement de page
    document.querySelectorAll("video").forEach((video) => {
      video.pause();
    });
    pages.forEach((p) => p.classList.remove("active"));
    // S'assure que la page existe avant de l'activer
    const page = document.getElementById(pageId);
    if (page) {
      page.classList.add("active");
    }
    if (pageId === "page-home" && promoOrigin) {
      const { card, top } = promoOrigin;
      promoOrigin = null;
      if (currentView === "promos31" && card.isConnected) {
        window.scrollTo(0, top);
        card.focus({ preventScroll: true });
      }
    }

    // --- GESTION AUTOMATIQUE DES BOUTONS NAV ---
    const homeNav = document.getElementById("nav-menu");
    const infoNav = document.getElementById("nav-info"); // On ajoute l'info
    const contactNav = document.getElementById("nav-contact");
    const avisNav = document.getElementById("nav-avis"); // <-- AJOUT ICI

    // On reset tout
    homeNav.classList.remove("active");
    infoNav.classList.remove("active");
    contactNav.classList.remove("active");
    if (avisNav) avisNav.classList.remove("active"); // <-- AJOUT ICI

    // On active le bon
    if (pageId === "page-contact") {
      contactNav.classList.add("active");
    } else if (pageId === "page-info") {
      infoNav.classList.add("active");
    } else if (pageId === "page-avis") {
      // <-- LA NOUVELLE CONDITION
      if (avisNav) avisNav.classList.add("active");
    } else {
      // Pour page-home, page-produit, panier, etc.
      homeNav.classList.add("active");
    }
  }

  // --- LOGIQUE D'AFFICHAGE ---

  // --- MODIFIÉ : renderHomePage ---

  function renderHomePage() {
    const deals = syncPromos();
    // Toujours afficher le conteneur principal des filtres
    filterContainer.style.display = "flex";

    // On enlève les anciens boutons "retour"
    const existingBackBtnCat = filterContainer.querySelector(
      ".back-to-categories-btn",
    );
    if (existingBackBtnCat) existingBackBtnCat.remove();
    const existingBackBtnFarm =
      filterContainer.querySelector(".back-to-farms-btn");
    if (existingBackBtnFarm) existingBackBtnFarm.remove();

    if (currentView === "promos31") {
      renderPromos(deals);
    } else if (currentView === "categories") {
      renderCategoryList();

      // --- GESTION DES FILTRES (Vue Catégorie) ---
      searchFilterWrapper.style.display = "none";
      farmFilterWrapper.style.display = "none";
      qualityFilterWrapper.style.display = "flex"; // On montre QUE la qualité

      // --- GESTION DU STYLE DE GRILLE ---
      productListContainer.style.gridTemplateColumns = "repeat(1, 1fr)";
    } else if (currentView === "farms") {
      renderFarmList(currentCategoryId);

      // --- GESTION DES FILTRES (Vue Farms) ---
      searchFilterWrapper.style.display = "none";
      farmFilterWrapper.style.display = "none"; // Pas de filtres pour les farms
      qualityFilterWrapper.style.display = "none";

      // --- GESTION DU STYLE DE GRILLE ---
      productListContainer.style.gridTemplateColumns = "repeat(1, 1fr)"; // 1 colonne pour les farms

      // --- AJOUT BOUTON RETOUR (vers Catégories) ---
      const category = appData.find((c) => c.id === currentCategoryId);
      const backButton = document.createElement("button");
      backButton.className = "back-to-categories-btn"; // CLASSE IMPORTANTE
      backButton.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg> ${category.name}`;

      filterContainer.prepend(backButton);
    } else if (currentView === "simple_products") {
      updateFarmFilter(currentCategoryId);

      renderProductListSimple(currentCategoryId);

      // --- GESTION DES FILTRES ---
      // 1. On AFFICHE la barre de recherche
      searchFilterWrapper.style.display = "flex";

      // 2. On AFFICHE le filtre Farm
      farmFilterWrapper.style.display = "flex";

      // 3. On CACHE le filtre Qualité ("Sélection du chef")
      qualityFilterWrapper.style.display = "none";

      // --- AJOUT BOUTON RETOUR (vers Catégories) ---
      const category = appData.find((c) => c.id === currentCategoryId);
      const backButton = document.createElement("button");
      backButton.className = "back-to-categories-btn";
      backButton.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg> ${category.name}`;


      filterContainer.prepend(backButton);

      // --- GESTION DU STYLE DE GRILLE ---
      productListContainer.style.gridTemplateColumns = "repeat(2, 1fr)";
    } else if (currentView === "products") {
      updateFarmFilter(currentCategoryId, currentFarmId);

      renderProductList(currentCategoryId, currentFarmId);

      // --- GESTION DES FILTRES (Vue Produit) ---
      searchFilterWrapper.style.display = "flex";
      farmFilterWrapper.style.display = "flex"; // On montre les filtres produits
      qualityFilterWrapper.style.display = "none"; // On cache la qualité

      // --- GESTION DU STYLE DE GRILLE ---
      productListContainer.style.gridTemplateColumns = "repeat(2, 1fr)"; // 2 colonnes

      // --- AJOUT BOUTON RETOUR (vers Farms) ---
      const category = appData.find((c) => c.id === currentCategoryId);
      const farm = category.farms.find((f) => f.id === currentFarmId);
      const backButton = document.createElement("button");
      backButton.className = "back-to-farms-btn"; // CLASSE IMPORTANTE
      backButton.innerHTML = `<svg width="24"
             height="24"
              viewBox="0 0 24 24"
              ><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>  ${farm.name}`;

      filterContainer.prepend(backButton);
    }
  }

  // --- FONCTION MODIFIÉE : Filtre intelligent par Sous-Catégorie ---
  function updateFarmFilter(categoryId, subCategoryId = null) {
    const category = appData.find((c) => c.id === categoryId);
    const farmFilter = document.getElementById("farm-filter");

    if (!category) return;

    let availableFarms = [];

    // CAS 1 : On est dans une sous-catégorie précise (ex: Cali USA)
    if (subCategoryId && category.farms) {
      const subCategory = category.farms.find((f) => f.id === subCategoryId);
      if (subCategory) {
        subCategory.products.forEach((p) => {
          if (p.farm) availableFarms.push(p.farm);
        });
      }
    }
    // CAS 2 : On est dans une catégorie globale ou simple (ex: Packs Noel ou tout voir)
    else {
      if (category.farms) {
        // Si c'est une catégorie à tiroirs, on prend tout
        category.farms.forEach((sub) => {
          sub.products.forEach((p) => {
            if (p.farm) availableFarms.push(p.farm);
          });
        });
      } else if (category.products) {
        // Si c'est une catégorie simple
        category.products.forEach((p) => {
          if (p.farm) availableFarms.push(p.farm);
        });
      }
    }

    // 2. On enlève les doublons
    const uniqueFarms = ["all", ...new Set(availableFarms)];

    // 3. On génère le HTML
    const currentValue = currentFilters.farm;

    farmFilter.innerHTML = uniqueFarms
      .map(
        (farm) =>
          `<option value="${farm}">${farm === "all" ? "👨‍🌾  -  Toutes les farms" : farm}</option>`,
      )
      .join("");

    // 4. On remet la valeur si elle existe toujours
    if (uniqueFarms.includes(currentValue)) {
      farmFilter.value = currentValue;
    } else {
      farmFilter.value = "all";
      currentFilters.farm = "all";
    }
  }

  // --- MODIFIÉ : renderCategoryList ---
  // Prend en compte le filtre qualité
  function renderCategoryList() {
    const filteredCategories = appData.filter((category) => {
      const searchMatch = category.name
        .toLowerCase()
        .includes(currentFilters.searchTerm.toLowerCase());
      // --- AJOUT ---
      const qualityMatch =
        currentFilters.quality === "all" ||
        category.quality === currentFilters.quality;
      return searchMatch && qualityMatch;
      // --- FIN AJOUT ---
    });

    productListContainer.innerHTML = "";
    if (filteredCategories.length === 0) {
      productListContainer.innerHTML =
        '<p class="no-results">Aucune catégorie ne correspond à votre recherche.</p>';
      return;
    }

    const packs = filteredCategories.filter(c => c.directProductId === discoveryPack.id || c.directProductId === frozenPack.id);
    if (packs.length) {
      const shelf = document.createElement("div");
      shelf.className = "pack-shelf";
      packs.forEach(category => shelf.appendChild(packCard(category)));
      productListContainer.appendChild(shelf);
    }
    filteredCategories.forEach((category) => {
      if (packs.includes(category)) return;
      const card = document.createElement("div");
      card.className = "category-card";
      card.dataset.categoryId = category.id;
      const hasPromo = availableProducts(category).some(hasSale);

      const image = document.createElement("img");
      image.alt = category.name;
      image.addEventListener("error", () => {
        const label = document.createElement("span");
        label.className = "category-label";
        label.textContent = category.name;
        image.replaceWith(label);
      }, { once: true });
      image.src = category.image;
      card.appendChild(image);
      if (hasPromo) {
        const badge = document.createElement("span");
        badge.className = "category-promo";
        badge.textContent = "PROMO";
        card.appendChild(badge);
      }
      productListContainer.appendChild(card);
    });
  }

  // --- NOUVELLE FONCTION ---
  // Affiche la liste des FARMS pour une catégorie
  // --- FONCTION MODIFIÉE : Affichage liste bouton ---
  function renderFarmList(categoryId) {
    const category = appData.find((c) => c.id === categoryId);
    if (!category) {
      productListContainer.innerHTML =
        '<p class="no-results">Catégorie non trouvée.</p>';
      return;
    }

    const farms = category.farms;

    // On change le style de la grille pour avoir une seule colonne (liste verticale)
    productListContainer.style.gridTemplateColumns = "1fr";
    productListContainer.style.gap = "10px"; // Espacement entre les boutons

    productListContainer.innerHTML = "";
    if (farms.length === 0) {
      productListContainer.innerHTML =
        '<p class="no-results">Aucune farm trouvée.</p>';
      return;
    }

    farms.forEach((farm) => {
      const btn = document.createElement("div");
      // On change la classe pour ne plus utiliser le style "card"
      btn.className = "farm-list-btn";
      btn.dataset.farmId = farm.id;

      if (farm.clickable === false) {
        btn.classList.add("unclickable");
      }

      const productCount = farm.products.length;
      const countText = productCount > 0 ? `${productCount} prod.` : "";

      // Structure : Icone | Nom + Badge | Flèche
      btn.innerHTML = `
            <div class="farm-btn-left">
                
                <div class="farm-btn-info">
                    <span class="farm-btn-title">${farm.name}</span>
                    <span class="farm-btn-subtitle">${farm.badgeText || countText}</span>
                </div>
            </div>
            <div class="farm-btn-right">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b1cc9a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </div>
        `;
      productListContainer.appendChild(btn);
    });
  }

  // Affiche la liste des PRODUITS (Version corrigée : Pleine largeur + Sans image vide)
  function renderProductListSimple(categoryId) {
    const category = appData.find((c) => c.id === categoryId);
    if (!category || !category.products) {
      productListContainer.innerHTML =
        '<p class="no-results">Aucun produit ne correspond à cette catégorie.</p>';
      return;
    }

    // Mise à jour du filtre farm intelligent
    if (typeof updateFarmFilter === "function") updateFarmFilter(categoryId);

    // On filtre le tableau products
    const filteredProducts = category.products.filter((product) => {
      const searchMatch = product.name
        .toLowerCase()
        .includes(currentFilters.searchTerm.toLowerCase());
      const farmMatch =
        currentFilters.farm === "all" || product.farm === currentFilters.farm;
      return searchMatch && farmMatch;
    });

    productListContainer.innerHTML = "";
    if (filteredProducts.length === 0) {
      productListContainer.innerHTML =
        '<p class="no-results">Aucun produit trouvé.</p>';
      return;
    }

    filteredProducts.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card product-item-card";
      card.dataset.productId = product.id;

      // --- 1. LOGIQUE PLEINE LARGEUR ---
      // Si c'est un Pack, on ajoute la classe spéciale
      if (product.type === "Pack" || product.id === "PackNoel2025") {
        card.classList.add("full-width");
      }

      if (product.clickable === false) card.classList.add("unclickable");

      let flagHTML = product.flag
        ? `<span class="product-flag">${product.flag}</span>`
        : "";

      // --- 2. LOGIQUE IMAGE (On affiche seulement si elle existe) ---
      let imgHTML = "";
      if (product.image && product.image !== "") {
        imgHTML = `<img src="${product.image}" alt="${product.name}">`;
      }

      card.innerHTML = `
            ${imgHTML}
            <div class="info">
                <div class="name">${product.name} ${flagHTML}</div>
                <div class="farm">${product.farm}</div> 
                <div class="price">${cardPrice(product.tarifs)}</div>
            </div>
        `;
      addNewBadge(card, product);
      productListContainer.appendChild(card);
    });
  }
  // Affiche la liste des PRODUITS pour une farm
  function renderProductList(categoryId, farmId) {
    const category = appData.find((c) => c.id === categoryId);
    if (!category) {
      productListContainer.innerHTML =
        '<p class="no-results">Catégorie non trouvée.</p>';
      return;
    }
    const farm = category.farms.find((f) => f.id === farmId);
    if (!farm) {
      productListContainer.innerHTML =
        '<p class="no-results">Farm non trouvée.</p>';
      return;
    }
    const filteredProducts = farm.products.filter((product) => {
      const searchMatch = product.name
        .toLowerCase()
        .includes(currentFilters.searchTerm.toLowerCase());
      // On a supprimé 'qualityMatch'. Le choix de la catégorie suffit.
      const farmMatch =
        currentFilters.farm === "all" || product.farm === currentFilters.farm;

      return searchMatch && farmMatch; // On retourne sans le qualityMatch
    });

    productListContainer.innerHTML = "";
    if (filteredProducts.length === 0) {
      productListContainer.innerHTML =
        '<p class="no-results">Aucun produit ne correspond à votre recherche.</p>';
      return;
    }

    filteredProducts.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card product-item-card";
      card.dataset.productId = product.id;

      // Si c'est le Pack de Noël (vérifie bien que l'ID est correct), on met la classe large
      if (product.id === "PackNoel2025" || product.type === "Pack") {
        card.classList.add("full-width");
      }

      if (product.clickable === false) {
        card.classList.add("unclickable");
      }

      let flagHTML = product.flag
        ? `<span class="product-flag">${product.flag}</span>`
        : "";

      card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="info">
                    <div class="name">${product.name} ${flagHTML}</div>
                    <div class="farm">${product.farm}</div>
                    <div class="price">${cardPrice(product.tarifs)}</div>
                </div>
            `;
      addNewBadge(card, product);
      productListContainer.appendChild(card);
    });
  }

  function packPriceLabel(pack) {
    return pack.tarifs[0].price.toLocaleString("fr-FR") + " €";
  }

  function packCard(category) {
    const isFrozen = category.directProductId === frozenPack.id;
    const template = document.getElementById(isFrozen ? "frozen-card" : "discovery-card");
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.categoryId = category.id;
    card.querySelector("[data-pack-price]").textContent = packPriceLabel(category.products[0]);
    return card;
  }

  function startPackSheet(container, templateId, pack) {
    container.replaceChildren(document.getElementById(templateId).content.cloneNode(true));
    const form = container.querySelector("form");
    const submit = form.querySelector(".pack-submit");
    const status = form.querySelector(".pack-status");
    form.querySelectorAll("[data-pack-price]").forEach(el => el.textContent = packPriceLabel(pack));
    showPage("page-product");
    window.scrollTo(0, 0);
    return { form, submit, status };
  }

  function putPackInCart(product, composition) {
    const tariff = product.tarifs[0];
    addToCart(product.id, tariff.weight, tariff.price, null, composition);
    showPage("page-cart");
    window.scrollTo(0, 0);
  }

  // Toutes les références actives de la catégorie Frozen, même sans champ packCBD.
  function frozenChoices(grams) {
    const category = appData.find(c => c.id === "FROZEN");
    return availableProducts(category).filter(product => {
      const tariffs = product.tarifs || [];
      const portion = tariffs.find(t => t?.weight?.replace(/\s/g, "").toLowerCase() === grams + "g");
      return portion ? available(portion) : tariffs.some(available);
    });
  }

  function caliChoices() {
    return appData.flatMap(availableProducts).filter(product => product.packCBD === "Cali");
  }

  // Les 5 g de Cali sont répartis entre les références actives.
  // Pour deux variétés, chacune reçoit 2 g et le client choisit celle qui reçoit 1 g de plus.
  function setupCali(form, calis) {
    const base = Math.floor(5 / calis.length);
    const extras = 5 % calis.length;
    const area = form.querySelector("#cali-options");
    const help = form.querySelector("#cali-help");
    const count = form.querySelector("#cali-count");
    help.textContent = extras === 1
      ? "Choisis la Cali en " + (base + 1) + " g. " +
          (calis.length === 2 ? "L’autre reste à 2 g." : "Les autres restent à 1 g chacune.")
      : extras === 0 ? "1 g de chaque Cali." : base === 0
        ? "Choisis 5 variétés de 1 g."
        : "Choisis deux Cali en 2 g. La troisième reste à 1 g.";
    area.setAttribute("role", extras === 1 ? "radiogroup" : "group");
    const inputs = calis.map(product => {
      const label = document.createElement("label");
      label.className = "pack-choice";
      label.innerHTML = '<input><span class="pack-tile"><strong></strong><small></small><i aria-hidden="true"></i></span>';
      const input = label.querySelector("input");
      input.type = extras === 1 ? "radio" : "checkbox";
      input.name = "cali";
      input.value = product.id;
      label.querySelector("strong").textContent = product.name;
      area.appendChild(label);
      return input;
    });
    return function readCali() {
      const selected = inputs.filter(input => input.checked).length;
      const choices = [];
      inputs.forEach((input, i) => {
        input.disabled = extras !== 1 && selected >= extras && !input.checked;
        const grams = base + Number(input.checked);
        input.parentElement.querySelector("small").textContent = grams + " g";
        const product = calis[i];
        if (grams && available(product)) choices.push({ id: product.id, name: product.name, grams });
      });
      const grams = choices.reduce((sum, choice) => sum + choice.grams, 0);
      count.textContent = grams + " / 5 g";
      return grams === 5 && selected === extras ? choices : null;
    };
  }

  // Un même sélecteur pour les deux recettes. Les trois ou cinq portions sont indépendantes.
  function renderPackSheet(container, pack) {
    const { form, submit, status } = startPackSheet(container, "frozen-sheet", pack);
    const jungle = pack === discoveryPack;
    const { portions, grams } = pack;
    const frozenTotal = portions * grams;
    const products = frozenChoices(grams);
    const calis = jungle ? caliChoices() : [];
    form.classList.toggle("jungle-form", jungle);
    form.querySelector("#pack-weight").textContent = pack.tarifs[0].weight + " au total";
    form.querySelector("#pack-recipe").textContent = jungle ? "10 g Frozen + 5 g Cali" : "3 × 10 g de Frozen";
    form.querySelector("#frozen-heading").textContent = "Frozen · " + portions + " × " + grams + " g";
    form.querySelector("#cali-section").hidden = !jungle;
    if (!products.length || (jungle && calis.length < 2)) {
      form.querySelectorAll("section").forEach(section => section.hidden = true);
      status.textContent = "Ce pack est momentanément indisponible.";
      return;
    }
    const readCali = jungle ? setupCali(form, calis) : null;
    const counter = form.querySelector("#frozen-count");
    const progress = form.querySelector("#frozen-progress");
    const area = form.querySelector("#frozen-portions");
    const rows = [];
    const groups = new Map();
    for (const product of products) {
      const farm = product.farm || "Autres";
      if (!groups.has(farm)) groups.set(farm, []);
      groups.get(farm).push(product);
    }

    for (let n = 1; n <= portions; n++) {
      const row = document.getElementById("frozen-portion").content.firstElementChild.cloneNode(true);
      row.querySelector(".portion-no").textContent = String(n);
      row.querySelector(".portion-weight").textContent = grams + " g";
      const select = row.querySelector("select");
      select.name = "frozen-" + n;
      select.setAttribute("aria-label", "Portion " + n + " de " + grams + " g");
      for (const [farm, items] of groups) {
        const group = document.createElement("optgroup");
        group.label = farm;
        for (const product of items) group.appendChild(new Option(product.name, product.id));
        select.appendChild(group);
      }
      area.appendChild(row);
      const step = document.createElement("span");
      progress.appendChild(step);
      rows.push({ row, select, step, label: row.querySelector(".portion-farm") });
    }

    function refresh() {
      const active = new Map(frozenChoices(grams).map(product => [product.id, product]));
      const frozen = [];
      for (const { row, select, step, label } of rows) {
        const product = active.get(select.value);
        if (!product) select.value = "";
        row.classList.toggle("filled", !!product);
        step.classList.toggle("chosen", !!product);
        label.textContent = product?.farm ? "· " + product.farm : "";
        if (product) {
          const { id, name, farm } = product;
          frozen.push({ id, name, farm, grams });
        }
      }
      const calis = readCali ? readCali() : [];
      counter.textContent = (frozen.length * grams) + " / " + frozenTotal + " g";
      submit.disabled = frozen.length !== portions || !calis;
      status.classList.toggle("complete", !submit.disabled);
      const left = portions - frozen.length;
      status.textContent = left > 0
        ? (left === 1 ? "Encore une portion" : "Encore " + left + " portions") + " de Frozen à choisir."
        : !calis ? "Termine ta sélection de Cali." : "Pack complet · " + pack.tarifs[0].weight;
      return { frozen, calis };
    }

    form.addEventListener("change", refresh);
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (submit.disabled || !document.getElementById("page-product").classList.contains("active")) return;
      const composition = refresh();
      if (submit.disabled) return;
      submit.disabled = true;
      putPackInCart(pack, composition);
    });
    refresh();
  }

  function quantityControls(item) {
    return `<div class="quantity-selector">
              <button class="quantity-btn" data-action="decrease" data-id="${item.id}" aria-label="Retirer une unité">−</button>
              <span class="quantity">${item.quantity}</span>
              <button class="quantity-btn" data-action="increase" data-id="${item.id}" aria-label="Ajouter une unité">+</button>
            </div>`;
  }

  // Les poids affichés et ceux du message proviennent du même instantané de la composition.
  function packGroups(pack) {
    const groups = [{ title: "Frozen", choices: pack.frozen }];
    if (pack.calis.length) groups.push({ title: "Cali", choices: pack.calis });
    return groups.map(({ title, choices }) => ({
      title: title + " · " + choices.reduce((sum, choice) => sum + choice.grams, 0) + " g",
      choices,
    }));
  }

  function packLine(choice) {
    return choice.grams + " g · " + choice.name + (choice.farm ? " (" + choice.farm + ")" : "");
  }

  function renderPackItem(item, index = null) {
    const confirmation = index !== null;
    const details = packGroups(item.pack).map(group => {
      const lines = group.choices.map(choice => {
        const line = packLine(choice).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
        return `<p class="${choice.grams === 3 ? "double" : ""}">${line}</p>`;
      }).join("");
      return `<div><b>${group.title}</b>${lines}</div>`;
    }).join("");
    return `<div class="cart-item pack-item${item.productId === frozenPack.id ? " frozen-item" : ""}">
      <header>
        <strong>${confirmation ? (index + 1) + ". " : ""}${item.name}</strong>
        <small>${item.quantity} × ${item.weight} · ${item.unitPrice} € par pack</small>
      </header>
      <strong>${item.totalPrice} €</strong>
      <div class="pack-detail" aria-label="Composition par pack">${details}</div>
      ${confirmation ? "" : `<small>Quantité de packs</small>${quantityControls(item)}`}
    </div>`;
  }

  // Affiche la page de détail d'un produit
  function renderProductPage(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const pageTitle = document.getElementById("product-page-title");
    pageTitle.textContent = product.name;
    addNewBadge(pageTitle, product);
    const detailsContainer = document.getElementById("product-details-content");
    const oldVideo = document.querySelector("#page-product .product-video");
    if (oldVideo) oldVideo.style.display = "none";
    const isPack = product === discoveryPack || product === frozenPack;
    detailsContainer.classList.toggle("pack-open", isPack);
    if (isPack) return renderPackSheet(detailsContainer, product);

    // --- 1. GESTION INTELLIGENTE DES MÉDIAS ---
    let galleryHTML = "";
    let hasMedia = false;

    // Images
    let mediaItems = [];
    if (product.images && product.images.length > 0) {
      mediaItems = product.images;
    } else if (product.image && product.image !== "") {
      mediaItems = [product.image];
    }

    if (mediaItems.length > 0) {
      hasMedia = true;
      galleryHTML += mediaItems
        .map(
          (imgSrc) => `
                <div class="gallery-item"><img src="${imgSrc}" alt="${product.name}"></div>
            `,
        )
        .join("");
    }

    // Vidéos
    if (product.videos && product.videos.length > 0) {
      hasMedia = true;
      product.videos.forEach((videoSrc) => {
        galleryHTML += `
                    <div class="gallery-item">
                        <video controls playsinline poster="${product.image || ""}">
                            <source src="${videoSrc}" type="video/mp4">
                        </video>
                    </div>`;
      });
    } else if (product.video && product.video !== "") {
      hasMedia = true;
      galleryHTML += `
                <div class="gallery-item">
                    <video controls playsinline poster="${product.image || ""}">
                        <source src="${product.video}" type="video/mp4">
                    </video>
                </div>`;
    }

    // --- 2. LE RESTE (OPTIONS, DESCRIPTION, TARIFS) ---

    // --- GESTION DU CONTENU PACK (Liens internes) ---
    let packLinksHTML = "";
    if (product.packContents && product.packContents.length > 0) {
      const links = product.packContents
        .map(
          (item) => `
            <div class="pack-item-btn" data-target-id="${item.targetId}">
                <span>${item.name}</span>
                <span class="pack-arrow">›</span>
            </div>
        `,
        )
        .join("");

      packLinksHTML = `
            <div class="pack-content-container">
                <div style="color:#bbd5b1; font-size:0.9rem; margin-bottom:5px;">📦 CONTENU DU PACK :</div>
                ${links}
            </div>
        `;
    }
    let variantsHTML = "";
    if (product.jars && product.jars.length > 0) {
      const buttonsHTML = product.jars
        .map(
          (jar, index) => `
                <div class="variant-btn ${index === 0 ? "active " + jar.colorClass : ""}" 
                     data-name="${jar.name} ${jar.emoji}" 
                     data-color-class="${jar.colorClass}">
                    <span class="emoji">${jar.emoji}</span>
                    <span class="text">${jar.name}</span>
                </div>
            `,
        )
        .join("");
      variantsHTML = `<div class="variant-selector-container"><div class="variant-title">${product.variantTitle || "Choisir une option :"}</div><div class="variant-grid">${buttonsHTML}</div></div>`;
    } else if (product.options && product.options.length > 0) {
      variantsHTML = `<div class="product-options-container" style="margin-bottom: 15px;"><label style="color: #bbd5b1; font-size: 0.9rem; margin-bottom: 5px; display:block;">Choisir :</label><select id="product-variant-select" style="width: 100%; padding: 12px; border-radius: 8px; background: #102e18; color: white; border: 1px solid #194926;">${product.options.map((opt) => `<option value="${opt}">${opt}</option>`).join("")}</select></div>`;
    }

    let tarifsHTML = product.tarifs
      .map(
        (tarif) => `
            <div class="tarif-item">
                <div class="box-tarif">
                ${tarif.badge ? `<span class="tarif-badge">${tarif.badge}</span>` : ""} <div class="tarif-wieght">${tarif.weight}</div>
                    <div class="tarif-price">
    ${salePrice(tarif) ? priceMarkup(tarif) : `<span class="current-price">${priceMarkup(tarif)}</span>`}
</div>
                </div>
                <button class="add-to-cart-btn" data-product-id="${product.id}" data-weight="${tarif.weight}" data-price="${tarif.price}">
                    <svg width="20" height="20"><use href="#icon-cart"/></svg>
                </button>
            </div>
        `,
      )
      .join("");

    let descriptionHTML = product.description
      ? `<p class="product-description">${product.description.replace(/\n/g, "<br>")}</p>`
      : "";

    // --- 3. INJECTION (On cache la galerie si pas de média) ---
    detailsContainer.innerHTML = `
            ${hasMedia ? `<div class="product-gallery-wrapper">${galleryHTML}</div>` : ""}
            ${hasMedia ? `<div class="gallery-counter">Swipe ➡️</div>` : ""}
            
            <div class="name" style="margin-top: ${hasMedia ? "0" : "20px"}">${product.name}</div>
            <div class="farm">${product.farm}</div>
            ${packLinksHTML} ${descriptionHTML}
                        ${variantsHTML}
            <h4 class="tarifs-title">💰 Tarifs disponibles :</h4>
            <div class="tarifs-grid-container">${tarifsHTML}</div>
        `;

    showPage("page-product");

    // Réattache les événements pour les variantes + stocke la strain choisie sur les boutons panier
    if (product.jars && product.jars.length > 0) {
      const variantBtns = detailsContainer.querySelectorAll(".variant-btn");
      const cartBtns = detailsContainer.querySelectorAll(".add-to-cart-btn");

      const variantClasses = [
        "style-purple",
        "style-red",
        "style-green",
        "style-yellow",
        "style-orange",
        "style-brown",
        "style-passion",
        "style-melon",
        "style-gold",
        "style-cherry",
        "style-glue",
        "style-blue",
        "style-pink",
        "style-indigo",
        "style-silver",
        "style-white",
        "style-grape",
        "style-fanta",
        "style-dark",
      ];

      const updateCartButtonsVariant = (activeBtn) => {
        const selectedVariant = activeBtn ? activeBtn.dataset.name : "";
        const colorClass = activeBtn ? activeBtn.dataset.colorClass : "";

        cartBtns.forEach((cartBtn) => {
          // 👇 IMPORTANT : on garde la strain choisie directement sur le bouton Ajouter
          cartBtn.dataset.variant = selectedVariant;

          cartBtn.classList.remove(...variantClasses);
          if (colorClass) cartBtn.classList.add(colorClass);
        });
      };

      // Variante par défaut = première saveur
      updateCartButtonsVariant(variantBtns[0]);

      variantBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          variantBtns.forEach((b) => {
            b.classList.remove("active");
            if (b.dataset.colorClass) b.classList.remove(b.dataset.colorClass);
          });

          this.classList.add("active");
          if (this.dataset.colorClass)
            this.classList.add(this.dataset.colorClass);

          updateCartButtonsVariant(this);

          tg?.HapticFeedback?.selectionChanged?.();
        });
      });
    }
  }

  // Met à jour l'affichage du panier (CORRIGÉ : Cache l'image si vide)
  function renderCart() {
    const cartContainer = document.getElementById("cart-items-container");
    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Votre panier est vide.</p>";
      document.getElementById("cart-total-price").innerText = "0.00€";
      updateCartCount();
      return;
    }

    cartContainer.innerHTML = cart
      .map(
        (item) => item.pack ? renderPackItem(item) : `
            <div class="cart-item">
                ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ""}
                
                <div class="item-details">
                    <div class="name" style="white-space: pre-line;">${item.name}</div>
                    <div class="gram" >${item.weight} - ${item.unitPrice.toFixed(2)}€</div>
                    <div class="price">${item.totalPrice.toFixed(2)}€</div>
                </div>
                ${quantityControls(item)}
            </div>
        `,
      )
      .join("");

    const total = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    document.getElementById("cart-total-price").innerText =
      `${total.toFixed(2)}€`;
    updateCartCount();
  }

  // Affiche la page de confirmation (VERSION WHATSAPP DIRECT)
  function renderConfirmation() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    // --- Logique de calcul des prix (inchangée) ---
    let subTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    let discount = 0;
    let discountableAmount = 0;

    if (appliedPromo) {
      const promo = validPromoCodes[appliedPromo];
      if (promo.appliesTo === "eligible") {
        cart.forEach((item) => {
          const product = getProductById(item.productId);
          if (product && product.promoEligible) {
            discountableAmount += item.totalPrice;
          }
        });
      } else {
        discountableAmount = subTotal;
      }
      if (promo.type === "percent") {
        discount = (discountableAmount * promo.value) / 100;
      } else {
        discount = promo.value;
      }
    }
    if (discount > subTotal) discount = subTotal;
    const totalPrice = subTotal - discount;
    // --- Fin calcul ---

    // Mise à jour du résumé
    document.getElementById("confirmation-items-count").innerText =
      `${totalItems} article${totalItems > 1 ? "s" : ""}`;
    document.getElementById("confirmation-total-price").innerText =
      `${totalPrice.toFixed(2)}€`;

    // Liste des articles
    const itemsList = document.getElementById("confirmation-items-list");
    itemsList.innerHTML = cart
      .map(
        (item, index) => item.pack ? renderPackItem(item, index) : `
         <div class="cart-item">
            ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ""}

            <div class="item-details">
                <div>${index + 1}. ${item.name}</div>
                <div>Quantité: ${item.quantity}x ${item.weight}</div>
                <div>Prix unitaire: ${item.unitPrice.toFixed(2)}€</div>
            </div>
        </div>
    `,
      )
      .join("");

    // UI Promo
    const promoInputContainer = document.getElementById(
      "promo-input-container",
    );
    const promoAppliedContainer = document.getElementById(
      "promo-applied-container",
    );
    if (appliedPromo) {
      promoInputContainer.style.display = "none";
      promoAppliedContainer.style.display = "flex";
      document.getElementById("promo-applied-text").innerText =
        `Code "${appliedPromo}" appliqué !`;
    } else {
      promoInputContainer.style.display = "flex";
      promoAppliedContainer.style.display = "none";
      document.getElementById("promo-code-input").value = "";
    }

    // UI Paiement
    document.querySelectorAll(".payment-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.method === paymentMethod);
    });

    // Résumé final
    const summaryContainer = document.getElementById("confirmation-summary");
    let summaryHTML = `
        <div class="summary-line">
            <span>Sous-total:</span>
            <span>${subTotal.toFixed(2)}€</span>
        </div>
    `;
    if (discount > 0) {
      summaryHTML += `
        <div class="summary-line discount">
            <span>Réduction:</span>
            <span>-${discount.toFixed(2)}€</span>
        </div>
        `;
    }
    summaryHTML += `
        <div class="summary-line total">
            <span>💰 Total final:</span>
            <span>${totalPrice.toFixed(2)}€</span>
        </div>
    `;
    summaryContainer.innerHTML = summaryHTML;

    // --- MODIFICATION POUR WHATSAPP DIRECT ---
    const copyBtn = document.getElementById("copy-order-btn");
    const contactBtn = document.getElementById("confirm-order-button");

    // 1. On CACHE le bouton "Copier" car il ne sert plus
    if (copyBtn) copyBtn.style.display = "none";

    // 2. On configure le bouton "Confirmer" pour être actif tout de suite
    if (contactBtn) {
      contactBtn.classList.remove("secondary-action-btn"); // Enlève le gris
      contactBtn.classList.add("main-action-btn"); // Met le rouge (ou couleur principale)
      contactBtn.disabled = false; // Active le clic
      contactBtn.innerHTML = "CONFIRMER SUR WHATSAPP 📞"; // Change le texte
    }

    showPage("page-confirmation");
  }
  // Affiche la page de contact (inchangé)
  function renderContactPage() {
    const linksContainer = document.getElementById("contact-links-container");
    linksContainer.innerHTML = contactLinks
      .map(
        (link) => `
        <a href="${link.url}" class="contact-link ${link.className}" target="_blank">
        
            <span>${link.text}</span>
        </a>
        `,
      )
      .join("");
  }

  // Met à jour le compteur du panier (inchangé)
  function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll(".cart-count");
    cartCountElements.forEach((el) => {
      el.innerText = count;
      el.style.display = count > 0 ? "flex" : "none";
    });
  }

  // --- MODIFIÉ : populateFilters ---
  function populateFilters() {
    const searchFilter = document.getElementById("search-filter");
    const qualityFilter = document.getElementById("quality-filter");
    const farmFilter = document.getElementById("farm-filter");

    // 1. On récupère TOUS les produits de l'app pour trouver toutes les farms
    const allNestedProducts = [];
    appData.forEach((category) => {
      if (category.farms) {
        category.farms.forEach((farm) =>
          allNestedProducts.push(...farm.products),
        );
      } else if (category.products) {
        allNestedProducts.push(...category.products);
      }
    });

    // 2. On remplit le filtre QUALITÉ (Pour la page d'accueil)
    const categoryQualities = appData.map((c) => c.quality).filter(Boolean); // filter Boolean enlève les vides
    const qualities = ["all", ...new Set(categoryQualities)];
    qualityFilter.innerHTML = qualities
      .map(
        (q) =>
          `<option value="${q}">${q === "all" ? "Sélection du chef" : q}</option>`,
      )
      .join("");

    // 3. On remplit le filtre FARM (Pour la page produits)
    // On récupère la propriété 'farm' de chaque produit
    const productFarms = allNestedProducts.map((p) => p?.farm).filter((f) => f); // Garde seulement si une farm est définie
    const farms = ["all", ...new Set(productFarms)];

    farmFilter.innerHTML = farms
      .map(
        (farm) =>
          `<option value="${farm}">${farm === "all" ? "👨‍🌾  -  Toutes les farms" : farm}</option>`,
      )
      .join("");

    // 4. Les écouteurs d'événements
    searchFilter.addEventListener("input", (e) => {
      currentFilters.searchTerm = e.target.value;
      renderHomePage();
    });

    qualityFilter.addEventListener("change", (e) => {
      if (e.target.value === "promos31") {
        qualityFilter.value = currentFilters.quality;
        openPromos();
        return;
      }
      currentFilters.quality = e.target.value;
      renderHomePage();
    });

    farmFilter.addEventListener("change", (e) => {
      currentFilters.farm = e.target.value;
      renderHomePage();
    });
  }

  // --- NOTIFICATION (inchangé) ---
  let notificationTimeout;
  function showNotification(message) {
    const notification = document.getElementById("notification-toast");
    if (!notification) return;

    clearTimeout(notificationTimeout);
    notification.classList.remove("show");
    void notification.offsetWidth;

    notification.innerText = message;
    notification.classList.add("show");

    notificationTimeout = setTimeout(() => {
      notification.classList.remove("show");
    }, 3000);
  }

  // --- LOGIQUE DU PANIER ---

  function addToCart(productId, weight, price, variant = null, pack = null) {
    const recipe = productId === discoveryPack.id ? discoveryPack : productId === frozenPack.id ? frozenPack : null;
    if (recipe && (pack?.frozen?.length !== recipe.portions ||
        pack.frozen.some(item => item.grams !== recipe.grams) ||
        pack.calis.reduce((n, item) => n + item.grams, 0) !== (recipe === discoveryPack ? 5 : 0))) return;
    // L'ordre des portions ne change pas la composition, la répartition des Cali oui.
    const compositionKey = pack && {
      frozen: pack.frozen.map(choice => choice.id).sort(),
      calis: pack.calis.map(choice => [choice.id, choice.grams]),
    };
    const cartItemId = pack
      ? productId + "-" + encodeURIComponent(JSON.stringify(compositionKey))
      : `${productId}-${weight}-${variant ? variant.replace(/\s+/g, "") : "default"}`;

    const existingItem = cart.find((item) => item.id === cartItemId);
    const product = getProductById(productId);

    // On prépare le nom à afficher (ex: "120u (Papaya Bomb)")
    const displayName = variant
      ? `${product.name} \n👉 ${variant}`
      : product.name;

    if (existingItem) {
      existingItem.quantity++;
      existingItem.totalPrice = existingItem.quantity * existingItem.unitPrice;
    } else {
      cart.push({
        id: cartItemId,
        productId: productId,
        name: displayName, // On utilise le nom avec la variante
        image: product.image,
        weight: weight,
        quantity: 1,
        unitPrice: price,
        totalPrice: price,
        variant, pack,
      });
    }
    renderCart();
    tg?.HapticFeedback?.notificationOccurred?.("success");
    showNotification(pack ? "✓ Pack ajouté" : "✅ Produit ajouté au panier !");
  }
  // updateQuantity (inchangé)
  function updateQuantity(cartItemId, action) {
    const item = cart.find((i) => i.id === cartItemId);
    if (!item) return;

    if (action === "increase") {
      item.quantity++;
    } else if (action === "decrease") {
      item.quantity--;
    }

    if (item.quantity <= 0) {
      cart = cart.filter((i) => i.id !== cartItemId);
    } else {
      item.totalPrice = item.quantity * item.unitPrice;
    }
    renderCart();
  }

  // --- FORMATAGE DU MESSAGE WHATSAPP (STYLE PRO & EMOJIS) ---
  function formatOrderMessage() {
    // --- 1. CALCULS (Inchangés) ---
    let subTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    let discount = 0;
    let discountableAmount = 0;

    if (appliedPromo) {
      const promo = validPromoCodes[appliedPromo];
      if (promo.appliesTo === "eligible") {
        cart.forEach((item) => {
          const product = getProductById(item.productId);
          if (product && product.promoEligible) {
            discountableAmount += item.totalPrice;
          }
        });
      } else {
        discountableAmount = subTotal;
      }
      if (promo.type === "percent") {
        discount = (discountableAmount * promo.value) / 100;
      } else {
        discount = promo.value;
      }
    }
    if (discount > subTotal) discount = subTotal;
    const totalPrice = subTotal - discount;

    // --- 2. CONSTRUCTION DU MESSAGE (NOUVEAU DESIGN) ---

    // En-tête
    let message = "*🛒 DÉTAIL DE LA COMMANDE:*\n\n";

    // Boucle sur les articles
    cart.forEach((item, index) => {
      const product = getProductById(item.productId);

      // On reprend le vrai nom du produit, sans la variante collée dedans
      const cleanName = product
        ? product.name.toUpperCase()
        : item.name.replace(/\n/g, " ").toUpperCase();

      // Ligne 1 : Numéro + Nom du produit
      message += `*${index + 1}. ${cleanName}*\n`;

      if (item.pack) {
        message += "Composition par pack\n";
        for (const group of packGroups(item.pack)) {
          message += `*${group.title}*\n`;
          for (const choice of group.choices) message += "  • " + packLine(choice) + "\n";
        }
      }

      // Ligne spéciale si une strain/saveur est sélectionnée
      if (item.variant) {
        message += `• Strain: ${item.variant.toUpperCase()}\n`;
      }

      // Quantité
      message += `• Quantité: ${item.quantity}x ${item.weight}\n`;

      // Prix unitaire
      message += `• Prix unitaire: ${item.unitPrice.toFixed(2)}€\n`;

      // Total de la ligne
      message += `• Total: ${item.totalPrice.toFixed(2)}€\n\n`;
    });

    // Résumé financier
    // Si promo, on affiche le détail, sinon juste le total
    if (discount > 0) {
      message += `Sous-total: ${subTotal.toFixed(2)}€\n`;
      message += `Réduction (${appliedPromo}): -${discount.toFixed(2)}€\n`;
      message += `\n*💰 TOTAL: ${totalPrice.toFixed(2)}€*\n`;
    } else {
      message += `*💰 TOTAL: ${totalPrice.toFixed(2)}€*\n`;
    }

    // Pied de page
    message += `\n📍 Livraison à convenir\n`;
    message += `💳 Paiement: ${paymentMethod}`;

    return message;
  }

  // --- NOUVELLE FONCTION POUR COPIER DANS LE PRESSE-PAPIERS ---
  function copyToClipboard(text) {
    if (navigator.clipboard) {
      // API moderne et sécurisée
      navigator.clipboard.writeText(text).then(
        () => {
          showNotification("✅ Commande copiée ! Colle-la dans le chat.");
          tg?.HapticFeedback?.notificationOccurred?.("success");
        },
        (err) => {
          showNotification("❌ Erreur en copiant le message");
        },
      );
    } else {
      // Ancien fallback (pour certains navigateurs)
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed"; // Hors de l'écran
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        showNotification("✅ Commande copiée ! Colle-la dans le chat.");
        tg?.HapticFeedback?.notificationOccurred?.("success");
      } catch (err) {
        showNotification("❌ Erreur en copiant le message");
      }
      document.body.removeChild(textArea);
    }
  }

  // --- GESTION PAGE AVIS ---

  // 1. Bouton vers le canal Potato
  /*     const btnChannel = document.getElementById('btn-open-channel');
    if (btnChannel) {
        btnChannel.addEventListener('click', function() {
            // Remplace par ton vrai lien de canal
            const channelLink = "https://dympt.org/RetourP420"; 
            
            // Ouvre le lien via Telegram
            tg.openLink(channelLink); 
        });
    }
 */
  // 2. (Optionnel) Zoom sur l'image quand on clique dessus
  window.openImage = function (imgElement) {
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("img-in-modal");

    modal.style.display = "flex";
    modalImg.src = imgElement.src;
    tg?.BackButton?.show(); // Affiche le bouton retour natif

    // Clic pour fermer
    modal.onclick = function () {
      modal.style.display = "none";
      tg?.BackButton?.hide(); // Cache le bouton retour
    };

    // Gestion du bouton retour physique/natif Telegram
    tg?.onEvent("backButtonClicked", function () {
      modal.style.display = "none";
      tg?.BackButton?.hide();
    });
  };
  // --- GESTION DES ÉVÉNEMENTS ---

  // Clics sur la barre de navigation
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const pageId = item.dataset.page;
      if (!pageId) return;

      // Les lignes gérant la classe 'active' ont été supprimées
      // showPage(pageId) s'en occupe maintenant.

      if (pageId === "page-contact") {
        renderContactPage();
      }

      if (pageId === "page-home") {
        resetPromoView();
        // On reset TOUS les filtres
        currentFilters.searchTerm = "";
        currentFilters.quality = "all";
        currentFilters.farm = "all";
        document.getElementById("search-filter").value = "";
        document.getElementById("quality-filter").value = "all";
        document.getElementById("farm-filter").value = "all";

        renderHomePage();
      }

      showPage(pageId);
    });
  });

  // Clics sur le reste de la page
  document.body.addEventListener("click", async function (e) {
    const target = e.target;

    if (target.closest("#copy-order-btn")) {
      let message = formatOrderMessage();
      message = message.replace(/\*/g, "");

      copyToClipboard(message);

      // --- AJOUT : Inverser les styles des boutons ---
      const copyBtn = document.getElementById("copy-order-btn");
      const contactBtn = document.getElementById("confirm-order-button");

      // Copier devient Gris (secondary)
      copyBtn.classList.remove("main-action-btn");
      copyBtn.classList.add("secondary-action-btn");

      // Contacter devient Rouge (main) et est activé
      contactBtn.classList.remove("secondary-action-btn");
      contactBtn.classList.add("main-action-btn");
      contactBtn.disabled = false; // <-- ON DÉVERROUILLE LE BOUTON
      return; // On s'arrête là
    }

    // Gère l'accordéon sur la page contact
    const accordionHeader = target.closest(".accordion-header");
    if (accordionHeader) {
      const accordionItem = accordionHeader.parentElement;

      // On ferme les autres items
      document
        .querySelectorAll("#page-info .accordion-item.active")
        .forEach((item) => {
          if (item !== accordionItem) {
            item.classList.remove("active");
          }
        });

      // On ouvre/ferme l'item cliqué
      accordionItem.classList.toggle("active");
      return; // On arrête là pour ne pas déclencher d'autres clics
    }

    // 1. Clic sur une carte CATÉGORIE
    const categoryCard = target.closest(".category-card");
    if (categoryCard) {
      const category = appData.find(
        (c) => c.id === categoryCard.dataset.categoryId,
      );

      if (category.directProductId) {
        renderProductPage(category.directProductId);
        return;
      }
      if (category.products) {
        // Si la catégorie a des produits directement (pas de sous-catégorie)
        currentView = "simple_products"; // <-- NOUVEL ÉTAT
        currentCategoryId = category.id;
      } else if (category.farms) {
        // Si la catégorie a des farms
        currentView = "farms";
        currentCategoryId = category.id;
      } else {
        return; // Ne fait rien si la catégorie est vide
      }

      // On reset les filtres et on lance la page
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";
      renderHomePage();
      return;
    }
    // 2. MODIFIÉ : Clic sur un BOUTON FARM (Anciennement "carte farm")
    const farmBtn = target.closest(".farm-list-btn"); // <-- J'ai changé le nom de la classe ici
    if (farmBtn) {
      if (farmBtn.classList.contains("unclickable")) {
        return;
      }

      currentView = "products";
      currentFarmId = farmBtn.dataset.farmId;

      // On reset les filtres
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";

      renderHomePage();
      return;
    }
    // 3. Clic sur une carte PRODUIT
    const productCard = target.closest(".product-item-card");
    if (productCard) {
      if (productCard.classList.contains("unclickable")) {
        return;
      }
      if (currentView === "promos31") {
        if (Date.now() >= promoEnd) {
          renderHomePage();
          return;
        }
        promoOrigin = { card: productCard, top: window.scrollY };
      }
      renderProductPage(productCard.dataset.productId);
      window.scrollTo(0, 0);
      return;
    }

    // 4. NOUVEAU : Clic sur le bouton "Retour" (vers Catégories)
    if (target.closest(".back-to-categories-btn")) {
      currentView = "categories";
      currentCategoryId = null;
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";
      renderHomePage();
      return;
    }

    // 5. NOUVEAU : Clic sur le bouton "Retour" (vers Farms)
    if (target.closest(".back-to-farms-btn")) {
      currentView = "farms";
      currentFarmId = null;
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";
      renderHomePage();
      return;
    }

    // Clic sur "Appliquer" le code promo
    if (target.closest("#apply-promo-btn")) {
      const input = document.getElementById("promo-code-input");
      const code = input.value.toUpperCase(); // Mets en majuscule

      if (validPromoCodes[code]) {
        appliedPromo = code;
        tg?.HapticFeedback?.notificationOccurred?.("success");
        showNotification("✅ Code promo appliqué !");
      } else {
        appliedPromo = null; // Reset au cas où
        tg?.HapticFeedback?.notificationOccurred?.("error");
        showNotification("❌ Code promo invalide.");
      }
      renderConfirmation(); // Met à jour la page de confirmation
    }

    // Clic sur "Supprimer" le code promo
    if (target.closest("#remove-promo-btn")) {
      appliedPromo = null;
      showNotification("Code promo retiré.");
      renderConfirmation(); // Met à jour la page
    }

    // Clic sur un bouton de paiement
    if (target.closest(".payment-btn")) {
      paymentMethod = target.closest(".payment-btn").dataset.method;
      // Pas besoin de rafraîchir toute la page, juste les boutons
      document.querySelectorAll(".payment-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.method === paymentMethod);
      });
    }

    // Clic sur "Ajouter au panier"
    if (target.closest(".add-to-cart-btn")) {
      const btn = target.closest(".add-to-cart-btn");

      // 👇 On lit la strain directement depuis le bouton cliqué
      let selectedVariant = btn.dataset.variant || null;

      // Fallback ancien système select
      if (!selectedVariant) {
        const variantSelect = document.getElementById("product-variant-select");
        if (variantSelect) {
          selectedVariant = variantSelect.value;
        }
      }

      addToCart(
        btn.dataset.productId,
        btn.dataset.weight,
        parseFloat(btn.dataset.price),
        selectedVariant,
      );
    }

    // Clic sur les boutons de quantité
    if (target.closest(".quantity-btn")) {
      const btn = target.closest(".quantity-btn");
      updateQuantity(btn.dataset.id, btn.dataset.action);
    }

    // Clic sur le bouton "fermer"
    if (target.closest(".close-button")) {
      showPage("page-home");
      // La gestion des classes 'active' est maintenant dans showPage
    }

    // Clic sur "Continuer les achats"
    if (target.closest("#cart-continue-shopping")) {
      showPage("page-home");
      // La gestion des classes 'active' est maintenant dans showPage
    }

    // Clic sur les boutons "retour" (des pages produits, panier...)
    if (target.closest(".back-button")) {
      showPage("page-home");
      // La gestion des classes 'active' est maintenant dans showPage
    }

    // Clic sur le bouton du panier
    if (target.closest("#home-cart-button")) {
      renderCart();
      showPage("page-cart");
    }

    // Clic sur "Commander"
    if (target.closest("#checkout-button")) {
      renderConfirmation();
    }

    // Clic sur "Modifier"
    if (target.closest("#confirmation-modify-order")) {
      showPage("page-cart");
    }

    // Clic sur un produit DANS un Pack
    if (target.closest(".pack-item-btn")) {
      const btn = target.closest(".pack-item-btn");
      const targetId = btn.dataset.targetId;

      // On charge la page du produit ciblé
      renderProductPage(targetId);
      return;
    }
    // Clic sur "Confirmer la commande" (VERSION WHATSAPP DIRECT)
    if (target.closest("#confirm-order-button")) {
      // 1. TON NUMÉRO WHATSAPP (Format international sans le +)
      const myPhoneNumber = "33758827572";

      // 2. On prépare le message
      let message = formatOrderMessage();

      // 3. On encode le message pour qu'il passe dans une URL
      const encodedMessage = encodeURIComponent(message);

      // 4. On crée le lien magique WhatsApp
      const whatsappUrl = `https://wa.me/${myPhoneNumber}?text=${encodedMessage}`;

      // 5. On ouvre WhatsApp
      if (tg) tg.openLink(whatsappUrl);
      else window.location.href = whatsappUrl;
    }
  });

  // --- INITIALISATION DE L'APP ---
  function init() {
    setTimeout(() => {
      populateFilters();
      renderHomePage(); // Affiche les catégories au début
      updateCartCount();
      showPage("page-home");
    }, 1500);
  }

  init();
});
