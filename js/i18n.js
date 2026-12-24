/* XKS Auto Parts — language switcher (EN / FR / AR / RU).
   English is the source language: it lives in index.html / main.js and is
   NOT duplicated here. FR / AR / RU dictionaries live in this file.
   Default is ALWAYS English on first visit. A language is restored only
   when the visitor chose it before via the switcher (localStorage
   "xks-lang"). The browser language is never read.
   Product data (OE numbers, brands, engine/model codes, refs) is never
   translated. Messages sent to Shawn (WhatsApp / email) stay in English. */
(function () {
  "use strict";

  var LANG_KEY = "xks-lang";
  var LANGS = ["en", "fr", "ar", "ru"];
  var RTL = { ar: true };
  var LOCALES = { en: "en-US", fr: "fr-FR", ar: "ar-u-nu-latn", ru: "ru-RU" };

  /* Keys are either semantic ids (static HTML, data-i18n) or the English
     source string itself (JS-rendered copy: t("...") falls back to the key,
     which is the English text). */
  var STR = {
    fr: {
      /* header / nav */
      "nav.home": "Accueil",
      "nav.find": "Trouver des pièces",
      "nav.browse": "Parcourir les pièces",
      "nav.enquiry": "Liste de demande",
      "nav.catalogues": "Catalogues",
      "nav.products": "Produits",
      "nav.about": "À propos",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "header.whatsapp": "WhatsApp",
      /* hero */
      "hero.title": "Pièces auto complètes de Chine",
      "hero.tagline": "Pour les pièces auto en gros, venez chez <strong>XKS</strong>.",
      "hero.intro": "Pièces de qualité OE pour voitures particulières, destinées aux grossistes, distributeurs et importateurs — expédiées de Guangzhou, en Chine, vers votre marché.",
      "hero.point1": "Qualité standard OE",
      "hero.point2": "Aucun minimum de commande pour les articles en stock",
      "hero.point3": "Garantie 1 an",
      "hero.point4": "Prix de gros même pour une seule pièce",
      "hero.chat": "Discuter sur WhatsApp",
      "hero.catalogues": "Parcourir les catalogues",
      "hero.note": "Envoyez-nous le modèle de voiture ou le numéro OE — nous vous enverrons notre prix.",
      /* trust bar */
      "trust.1.t": "Qualité standard OE",
      "trust.1.s": "Qualité garantie",
      "trust.2.t": "Aucun MOQ",
      "trust.2.s": "Pour les articles en stock",
      "trust.3.t": "Garantie 1 an",
      "trust.3.s": "Service après-vente",
      "trust.4.t": "Prix de gros même pour une seule pièce",
      "trust.4.s": "Même pour une seule pièce",
      /* product video */
      "video.kicker": "Vidéo produits",
      "video.title": "Nos produits en stock",
      "video.lead": "Pompes à eau, tendeurs de courroie, galets enrouleurs, plaquettes de frein, moyeux de roue, bobines d'allumage, crémaillères de direction et plus — qualité OE, prêts à expédier de Guangzhou.",
      "oe.kicker": "Numéros OE",
      "oe.title": "Numéros OE populaires",
      "oe.lead": "Parcourez 3 567 pièces par numéro OE, 31 marques — Toyota, Nissan, Hyundai, Kia, Mitsubishi, Honda et plus. Touchez un numéro OE pour voir la pièce et demander un devis sur WhatsApp.",
      "oe.button": "Parcourir les numéros OE",
      /* find parts */
      "find.kicker": "Trouver des pièces",
      "find.title": "Trouvez la pièce qu'il vous faut",
      "find.lead": "Commencez par la marque de votre véhicule, ou envoyez-nous le numéro OE. Nous vérifions la compatibilité et envoyons un devis.",
      "find.step1": "1. Choisissez la marque de votre véhicule",
      "find.step1hint": "Touchez une marque pour ouvrir son catalogue de pièces (téléchargement PDF gratuit).",
      "find.brandph": "Tapez une marque, ex. Toyota, Nissan, Hyundai…",
      "find.nomatch": "Aucune marque ne correspond à votre recherche — essayez le catalogue complet ci-dessous, ou envoyez-nous le numéro OE.",
      "find.step2": "2. Ou demandez par numéro OE",
      "find.step2hint": "Saisissez le numéro OE (équipement d'origine) et, si vous le connaissez, le modèle de voiture. Nous ouvrirons WhatsApp avec votre message prêt à envoyer.",
      "find.oeph": "Numéro OE, ex. 16100-09250",
      "find.modelph": "Modèle de voiture (facultatif), ex. Toyota Hilux 2018",
      "find.ask": "Demander sur WhatsApp",
      "find.add": "+ Ajouter à la liste de demande",
      "find.fitment": "<strong>Remarque :</strong> la compatibilité dépend du modèle exact, de l'année, du marché et de la période de production. En cas de doute, envoyez-nous une photo de l'ancienne pièce avec le numéro OE et nous confirmerons avant d'établir le devis.",
      /* browse parts */
      "browse.kicker": "Parcourir les pièces",
      "browse.title": "Rechercher parmi 5 507 pièces par numéro OE",
      "browse.lead": "Toutes les lignes de pièces de nos catalogues, consultables ici. Tapez un numéro OE, un nom de produit ou un code moteur — puis demandez un devis sur WhatsApp, ou ajoutez des pièces à votre liste de demande et envoyez-les toutes en une fois. Les prix sont établis par numéro OE ; rien sur cette page n'est tarifé.",
      "browse.searchph": "Rechercher numéro OE, produit ou code moteur — ex. 16620-28011, water pump, 1AZ-FE…",
      "browse.allbrands": "Toutes les marques (31)",
      "browse.allsystems": "Tous les systèmes",
      "sys.engine": "Système moteur (2 443)",
      "sys.cooling": "Refroidissement et carburant (0)",
      "sys.chassis": "Châssis, suspension et direction (586)",
      "sys.braking": "Freinage (0)",
      "sys.transmission": "Transmission et chaîne cinématique (0)",
      "sys.safety": "Sécurité carrosserie et airbags (0)",
      "sys.electrical": "Électricité et éclairage (307)",
      "sys.exterior": "Pièces extérieures de carrosserie (0)",
      "sys.ac": "Climatisation (0)",
      "sys.wear": "Autres pièces d'usure (0)",
      "browse.alltypes": "Tous les types de produits",
      "browse.meta.initial": "5 507 pièces répertoriées — les gammes moteur, châssis, direction, freinage et électrique sont dans la liste en ligne.",
      "pager.prev": "← Précédent",
      "pager.next": "Suivant →",
      "browse.fitment": "<strong>Remarque :</strong> la liste en ligne couvre nos gammes moteur, châssis, suspension, direction, freinage et électrique. Pour la transmission, la carrosserie, la climatisation et les autres systèmes, envoyez le numéro OE sur WhatsApp — notre gamme est plus large que la liste en ligne. La compatibilité dépend toujours du modèle exact, de l'année, du marché et de la période de production ; nous vérifions donc par numéro OE ou par une photo de l'ancienne pièce avant d'établir le devis.",
      /* enquiry list */
      "enq.kicker": "Demande de devis",
      "enq.title": "Envoyez-nous votre liste de demande",
      "enq.lead": "Choisissez des pièces dans la liste Parcourir les pièces, ou saisissez vous-même les numéros OE. Envoyez toute la liste en une fois sur WhatsApp ou par e-mail — nous répondrons avec un devis. Aucun compte nécessaire ; votre liste est enregistrée dans ce navigateur.",
      "enq.step1": "1. Ajoutez vous-même les numéros OE",
      "enq.step1hint": "Saisissez un numéro OE et, si vous le connaissez, le produit ou le modèle de voiture. Cliquez ensuite sur « Ajouter à la liste ».",
      "enq.oeph": "Numéro OE, ex. 16620-28011",
      "enq.noteph": "Produit ou modèle de voiture (facultatif)",
      "enq.add": "Ajouter à la liste",
      "enq.step2": "2. Votre liste de demande",
      "enq.empty": "Votre liste est vide. Recherchez des pièces ci-dessus et cliquez sur « + Ajouter à la liste de demande » sur une pièce, ou ajoutez un numéro OE ici.",
      "enq.step3": "3. Vos coordonnées (facultatif)",
      "enq.nameph": "Votre nom",
      "enq.modelph": "Modèle de voiture, ex. Toyota Hilux 2018",
      "enq.noteph2": "Autre chose à nous signaler ? (facultatif)",
      "enq.sendwa": "Envoyer via WhatsApp",
      "enq.sendemail": "Envoyer par e-mail",
      "enq.clear": "Vider la liste",
      "enq.tip": "Astuce : pour une longue liste, l'e-mail fonctionne généralement mieux que WhatsApp. Nous répondons avec un devis — les prix sont établis par numéro OE, et nous vérifions la compatibilité avant d'établir le devis.",
      /* catalogues */
      "cat.kicker": "Catalogues",
      "cat.title": "Catalogues de pièces — téléchargement gratuit",
      "cat.lead": "31 catalogues par marque plus un catalogue complet couvrant toutes les marques. Les catalogues indiquent les numéros de pièces et les applications par véhicule. Les prix sont établis par numéro OE sur WhatsApp — aucune liste de prix à l'intérieur.",
      "cat.full.title": "Catalogue complet — Toutes les marques",
      "cat.full.text": "462 pages, 3 336 lignes de pièces, 31 marques dans un seul fichier. Commencez ici si vous vendez plusieurs marques.",
      "cat.full.btn": "Télécharger le catalogue complet (34,8 Mo)",
      "cat.note": "Catalogues par marque :",
      "cat.download": "Télécharger le PDF",
      "cat.meta": "{p} pages · {s} Mo",
      /* products */
      "prod.kicker": "Produits",
      "prod.title": "Dix systèmes, gamme complète de pièces pour voitures particulières",
      "prod.lead": "Des pièces moteur aux pièces d'usure — un seul fournisseur pour toute votre gamme. Modèles japonais, allemands, coréens, américains et chinois.",
      "prod.sys1.name": "Système moteur",
      "prod.sys1.desc": "Ensembles de tendeurs de courroie, poulies folles, chaînes et courroies de distribution, pompes à eau, bobines d'allumage, turbocompresseurs, pistons, soupapes et plus encore.",
      "prod.sys2.name": "Refroidissement et carburant",
      "prod.sys2.desc": "Radiateurs, condenseurs, ventilateurs électriques, pompes à carburant, filtres à carburant et pièces associées.",
      "prod.sys3.name": "Châssis, suspension et direction",
      "prod.sys3.desc": "Amortisseurs, bras de suspension, crémaillères de direction, moyeux de roue, rotules, pompes de direction assistée et silentblocs.",
      "prod.sys4.name": "Freinage",
      "prod.sys4.desc": "Plaquettes de frein, disques de frein, tambours, étriers, maîtres-cylindres, pompes ABS et capteurs.",
      "prod.sys5.name": "Transmission et chaîne cinématique",
      "prod.sys5.desc": "Kits d'embrayage, plateaux de pression, butées de débrayage, corps de soupapes, différentiels et joints d'huile.",
      "prod.sys6.name": "Sécurité carrosserie et airbags",
      "prod.sys6.desc": "Câbles spiralés, airbags, modules d'airbag, capteurs de collision, ceintures de sécurité et prétensionneurs.",
      "prod.sys7.name": "Électricité et éclairage",
      "prod.sys7.desc": "Alternateurs, démarreurs, phares, feux arrière, moteurs d'essuie-glace, avertisseurs, faisceaux de câblage et relais.",
      "prod.sys8.name": "Pièces extérieures de carrosserie",
      "prod.sys8.desc": "Pare-chocs, grilles, ailes, portes, capots, rétroviseurs, vitres et garnitures.",
      "prod.sys9.name": "Climatisation",
      "prod.sys9.desc": "Compresseurs de climatisation, détendeurs, évaporateurs, moteurs de soufflerie et déshydrateurs.",
      "prod.sys10.name": "Autres pièces d'usure",
      "prod.sys10.desc": "Filtres à huile, à air et d'habitacle, joints d'huile, durites, colliers et autres consommables à forte rotation.",
      "prod.ninecap": "Quelques-uns de nos produits — embrayages de ventilateur, silentblocs de bras de suspension, bobines d'allumage, poulies folles, pompes de direction assistée, moyeux de roue, ensembles de tendeurs de courroie, pompes à eau et crémaillères de direction.",
      "prod.photos.title": "Photos d'échantillons de produits",
      "prod.photos.lead": "Photos réelles d'articles en stock — pompes à eau, moyeux de roue, ensembles de tendeurs de courroie, poulies folles, crémaillères de direction, bobines d'allumage et plus encore. Indiquez-nous le numéro OE ou le modèle de voiture et nous confirmerons la disponibilité et enverrons un devis.",
      "prod.gallery.note": "Les photos sont des échantillons uniquement. Nous fournissons par numéro OE et modèle de véhicule — envoyez le numéro OE ou une photo de l'ancienne pièce pour une correspondance exacte.",
      /* about */
      "about.kicker": "Pourquoi XKS",
      "about.title": "Des pièces de qualité, un partenariat fiable",
      "why.1.t": "Qualité standard OE",
      "why.1.d": "Pièces fabriquées selon le standard OE, qualité garantie — pour que vos clients reviennent.",
      "why.2.t": "Aucun minimum pour les articles en stock",
      "why.2.d": "Commandez ce dont vous avez besoin. Les produits en stock n'ont pas de quantité minimale de commande.",
      "why.3.t": "Garantie 1 an",
      "why.3.d": "Support après-vente complet sur les pièces que nous fournissons.",
      "why.4.t": "Prix de gros même pour une seule pièce",
      "why.4.d": "Une seule pièce ou une commande complète — chaque commande est tarifée au prix de gros.",
      "about.p1": "<strong><span class=\"notranslate\" translate=\"no\">Guangzhou Xinkaisheng Auto Parts Co., Ltd.</span> (广州鑫凯盛汽车配件有限公司， XKS Auto Parts)</strong> est basée à Guangzhou, en Chine. Nous fournissons une gamme complète de pièces pour voitures particulières aux grossistes, distributeurs et importateurs — principalement au Kenya, au Nigeria, en Tanzanie et sur d'autres marchés africains — couvrant les modèles japonais, allemands, coréens, américains et chinois.",
      "about.p2": "Notre promesse est simple : haute qualité, excellent rapport qualité-prix, et des pièces que vous pouvez vendre en toute confiance — aucun client perdu à cause d'une mauvaise qualité, aucun problème répété de service après-vente.",
      "about.li1": "Gamme complète sur dix systèmes, 31 marques, plus de 3 300 références",
      "about.li2": "Stock disponible pour les articles à forte rotation, expédition groupée depuis la Chine",
      "about.li3": "Un seul contact sur WhatsApp pour les catalogues, les vérifications de compatibilité et les devis",
      "about.p3": "<strong>Comment travailler avec nous :</strong> envoyez le modèle de voiture ou le numéro OE sur WhatsApp — ou une photo de l'ancienne pièce. Nous vérifions la compatibilité et envoyons un devis. Les produits en stock n'ont pas de quantité minimale, et chaque pièce que nous fournissons est couverte par une garantie d'un an.",
      /* faq */
      "faq.kicker": "FAQ",
      "faq.title": "Questions fréquentes",
      "faq.lead": "Des réponses courtes. Pour toute autre question, contactez-nous sur WhatsApp.",
      "faq.q1": "Comment obtenir un prix ?",
      "faq.a1": "Envoyez le numéro OE et, si vous le connaissez, le modèle de voiture sur WhatsApp — ou envoyez une photo de l'ancienne pièce. Nous vérifions la compatibilité et répondons avec un devis. Vous pouvez aussi rassembler plusieurs pièces dans votre <a href=\"#enquiry\">liste de demande</a> et les envoyer toutes en une fois sur WhatsApp ou par e-mail. Les prix sont établis par numéro OE ; il n'y a pas de liste de prix sur ce site.",
      "faq.q2": "Y a-t-il une quantité minimale de commande ?",
      "faq.a2": "Non. Les produits en stock n'ont pas de quantité minimale — commandez ce dont vous avez besoin.",
      "faq.q3": "Quelle garantie offrez-vous ?",
      "faq.a3": "Une garantie d'un an sur les pièces que nous fournissons, avec un service après-vente.",
      "faq.q4": "Quel type de pièces fournissez-vous ?",
      "faq.a4": "Pièces de rechange de qualité OE pour voitures particulières, fabriquées en Chine, couvrant dix systèmes et 31 marques de véhicules. Les pièces sont fournies dans un emballage neutre.",
      "faq.q5": "Proposez-vous un emballage personnalisé et la gravure des pièces ?",
      "faq.a5": "Oui. Nous proposons un emballage personnalisé et un service de gravure (marquage) des pièces — demandez-nous les détails sur WhatsApp. Nous refusons de fabriquer des emballages de marque contrefaits et nous nous opposons fermement à la contrefaçon.",
      "faq.q6": "Comment vérifier qu'une pièce conviendra à ma voiture ?",
      "faq.a6": "La compatibilité dépend du modèle exact, de l'année, du marché et de la période de production. Vérifiez par numéro OE ou par une photo de l'ancienne pièce avant de commander, et nous contrôlerons avant d'établir le devis.",
      "faq.q7": "Comment fonctionne la livraison ?",
      "faq.a7": "Les pièces sont expédiées depuis Guangzhou, en Chine. Demandez-nous sur WhatsApp les options de fret vers votre pays.",
      "faq.q8": "Puis-je télécharger vos catalogues ?",
      "faq.a8": "Oui — 31 catalogues par marque plus le catalogue complet sont téléchargeables gratuitement en PDF dans la section Catalogues ci-dessus. Ils indiquent les numéros de pièces et les applications par véhicule.",
      /* contact */
      "contact.kicker": "Contact",
      "contact.title": "Parlez-nous sur WhatsApp",
      "contact.lead": "Le moyen le plus rapide de nous joindre : envoyez le modèle de voiture ou le numéro OE et nous répondrons rapidement.",
      "contact.hours": "Lun–Sam, 09:00–23:00 (heure de Pékin)",
      "contact.emailh": "E-mail",
      "contact.emailtext": "Pour les catalogues, les devis et la coopération commerciale.",
      "contact.sendemail": "Envoyer un e-mail",
      "contact.address": "Adresse",
      "contact.follow": "Suivez-nous",
      "contact.followtext": "Actualités, photos de produits et mises à jour du stock sur nos pages sociales.",
      /* footer */
      "footer.tagline": "Pièces auto complètes de Chine.<br>Qualité standard OE · Aucun MOQ · Garantie 1 an",
      "footer.browse": "Parcourir",
      "footer.follow": "Suivez-nous",
      "footer.contact": "Contact",
      "footer.rights": "Tous droits réservés.",
      /* floating buttons */
      "float.whatsapp": "WhatsApp",
      "float.enquiry": "Liste de demande",
      /* JS-rendered copy (keys are the English source strings) */
      "Please enter an OE number first.": "Veuillez d'abord saisir un numéro OE.",
      "This OE number is already in your enquiry list.": "Ce numéro OE figure déjà dans votre liste de demande.",
      "Added ✓": "Ajouté ✓",
      "+ Enquiry List": "+ Ajouter à la liste de demande",
      "Already in List": "Déjà dans la liste",
      "Part": "Pièce",
      "Model code: ": "Code modèle : ",
      "Qty": "Qté",
      "Remove": "Supprimer",
      "Ask on WhatsApp": "Demander sur WhatsApp",
      "Brand: ": "Marque : ",
      "Engine / model code: ": "Code moteur / modèle : ",
      "System: ": "Système : ",
      "OE not listed in catalogue": "OE non indiqué au catalogue",
      "No parts from this system are in the online list yet — we carry a wider range than the online list shows. Send the OE number on WhatsApp and we will check it for you.": "Aucune pièce de ce système ne figure encore dans la liste en ligne — notre gamme est plus large que la liste en ligne. Envoyez le numéro OE sur WhatsApp et nous vérifierons pour vous.",
      "No parts match your search. Check the OE number, or send it to us on WhatsApp and we will check it for you.": "Aucune pièce ne correspond à votre recherche. Vérifiez le numéro OE, ou envoyez-le-nous sur WhatsApp et nous vérifierons pour vous.",
      "Page 0 of 0": "Page 0 sur 0",
      "Page {c} of {p} — showing {a}–{b} of {t}": "Page {c} sur {p} — affichage de {a} à {b} sur {t}",
      " — sample product photo": " — photo d'échantillon de produit",
      "browse.meta": {
        one: "{n} pièce trouvée — les gammes moteur, châssis, direction, freinage et électrique sont dans la liste en ligne.",
        other: "{n} pièces trouvées — les gammes moteur, châssis, direction, freinage et électrique sont dans la liste en ligne."
      }
    },
    ar: {
      /* header / nav */
      "nav.home": "الرئيسية",
      "nav.find": "البحث عن قطع",
      "nav.browse": "تصفح القطع",
      "nav.enquiry": "الاستفسارات",
      "nav.catalogues": "الكتالوجات",
      "nav.products": "المنتجات",
      "nav.about": "من نحن",
      "nav.faq": "الأسئلة",
      "nav.contact": "اتصل بنا",
      "header.whatsapp": "واتساب",
      /* hero */
      "hero.title": "قطع غيار سيارات كاملة من الصين",
      "hero.tagline": "لقطع غيار السيارات بالجملة، تعال إلى <strong>XKS</strong>.",
      "hero.intro": "قطع غيار سيارات بجودة المعدات الأصلية لتجار الجملة والموزعين والمستوردين — تُشحن من قوانغتشو، الصين، إلى سوقك.",
      "hero.point1": "جودة بمعايير المعدات الأصلية",
      "hero.point2": "لا حد أدنى للطلب على القطع المتوفرة",
      "hero.point3": "ضمان لمدة سنة",
      "hero.point4": "سعر الجملة حتى لقطعة واحدة",
      "hero.chat": "تحدث معنا على واتساب",
      "hero.catalogues": "تصفح الكتالوجات",
      "hero.note": "أرسل لنا طراز السيارة أو رقم OE — وسنرسل لك سعرنا.",
      /* trust bar */
      "trust.1.t": "جودة بمعايير OE",
      "trust.1.s": "جودة مضمونة",
      "trust.2.t": "لا حد أدنى للطلب",
      "trust.2.s": "للقطع المتوفرة",
      "trust.3.t": "ضمان لمدة سنة",
      "trust.3.s": "دعم ما بعد البيع",
      "trust.4.t": "سعر الجملة حتى لقطعة واحدة",
      "trust.4.s": "حتى لقطعة واحدة",
      /* product video */
      "video.kicker": "فيديو المنتجات",
      "video.title": "منتجاتنا المتوفرة في المخزون",
      "video.lead": "مضخات مياه، شدادات سير، بكرات وسيطة، فحمات فرامل، صرر عجلات، كويلات إشعال، علب دركسون والمزيد — جودة OE، جاهزة للشحن من قوانغتشو.",
      "oe.kicker": "أرقام OE",
      "oe.title": "أرقام OE الشائعة",
      "oe.lead": "تصفح 3,567 قطعة برقم OE عبر 31 علامة — تويوتا ونيسان وهيونداي وكيا وميتسوبيشي وهوندا والمزيد. اضغط رقم OE لرؤية القطعة وطلب السعر عبر واتساب.",
      "oe.button": "تصفح أرقام OE",
      /* find parts */
      "find.kicker": "البحث عن قطع",
      "find.title": "ابحث عن القطعة التي تحتاجها",
      "find.lead": "ابدأ بعلامة سيارتك، أو أرسل لنا رقم OE. نتحقق من التوافق ونرسل لك عرض سعر.",
      "find.step1": "1. اختر علامة سيارتك",
      "find.step1hint": "اضغط على علامة لفتح كتالوج قطعها (تنزيل PDF مجاني).",
      "find.brandph": "اكتب علامة، مثل Toyota أو Nissan أو Hyundai…",
      "find.nomatch": "لا توجد علامة مطابقة لبحثك — جرّب الكتالوج الكامل أدناه، أو أرسل لنا رقم OE.",
      "find.step2": "2. أو اسأل برقم OE",
      "find.step2hint": "أدخل رقم OE (المعدات الأصلية)، وإن كنت تعرفه، طراز السيارة. سنفتح واتساب ورسالتك جاهزة للإرسال.",
      "find.oeph": "رقم OE، مثل 16100-09250",
      "find.modelph": "طراز السيارة (اختياري)، مثل Toyota Hilux 2018",
      "find.ask": "اسأل على واتساب",
      "find.add": "+ أضف إلى قائمة الاستفسار",
      "find.fitment": "<strong>ملاحظة:</strong> يعتمد التوافق على الطراز الدقيق والسنة والسوق وفترة الإنتاج. إذا لم تكن متأكداً، أرسل لنا صورة للقطعة القديمة مع رقم OE وسنتأكد قبل إرسال السعر.",
      /* browse parts */
      "browse.kicker": "تصفح القطع",
      "browse.title": "ابحث بين 5,507 قطعة برقم OE",
      "browse.lead": "كل بنود القطع من كتالوجاتنا، قابلة للبحث هنا. اكتب رقم OE أو اسم منتج أو رمز محرك — ثم اطلب عرض سعر على واتساب، أو أضف القطع إلى قائمة الاستفسار وأرسلها كلها دفعة واحدة. الأسعار تُحدد لكل رقم OE؛ ولا يوجد سعر على هذه الصفحة.",
      "browse.searchph": "ابحث برقم OE أو المنتج أو رمز المحرك — مثل 16620-28011، water pump، 1AZ-FE…",
      "browse.allbrands": "كل العلامات (31)",
      "browse.allsystems": "كل الأنظمة",
      "sys.engine": "نظام المحرك (2,443)",
      "sys.cooling": "التبريد والوقود (0)",
      "sys.chassis": "الشاسيه والتعليق والتوجيه (586)",
      "sys.braking": "الفرامل (0)",
      "sys.transmission": "ناقل الحركة ومجموعة النقل (0)",
      "sys.safety": "سلامة الهيكل والوسائد الهوائية (0)",
      "sys.electrical": "الكهرباء والإضاءة (307)",
      "sys.exterior": "قطع الهيكل الخارجية (0)",
      "sys.ac": "تكييف الهواء (0)",
      "sys.wear": "قطع التآكل الأخرى (0)",
      "browse.alltypes": "كل أنواع القطع",
      "browse.meta.initial": "5,507 قطعة مدرجة — خطوط المحرك والشاسيه والتوجيه والفرامل والكهرباء موجودة في القائمة الإلكترونية.",
      "pager.prev": "السابق →",
      "pager.next": "← التالي",
      "browse.fitment": "<strong>ملاحظة:</strong> تغطي القائمة الإلكترونية خطوط المحرك والشاسيه والتعليق والتوجيه والفرامل والكهرباء لدينا. بالنسبة لناقل الحركة والهيكل وتكييف الهواء والأنظمة الأخرى، أرسل رقم OE على واتساب — لدينا تشكيلة أوسع مما تظهره القائمة الإلكترونية. يعتمد التوافق دائماً على الطراز الدقيق والسنة والسوق وفترة الإنتاج، لذلك نتحقق عبر رقم OE أو صورة للقطعة القديمة قبل إرسال السعر.",
      /* enquiry list */
      "enq.kicker": "طلب عرض سعر",
      "enq.title": "أرسل لنا قائمة الاستفسار",
      "enq.lead": "اختر القطع من قائمة تصفح القطع، أو اكتب أرقام OE بنفسك. أرسل القائمة كاملة دفعة واحدة على واتساب أو بالبريد الإلكتروني — وسنرد عليك بعرض سعر. لا حاجة لحساب؛ قائمتك محفوظة في هذا المتصفح.",
      "enq.step1": "1. أضف أرقام OE بنفسك",
      "enq.step1hint": "اكتب رقم OE، وإن كنت تعرفه، المنتج أو طراز السيارة. ثم اضغط على «أضف إلى القائمة».",
      "enq.oeph": "رقم OE، مثل 16620-28011",
      "enq.noteph": "المنتج أو طراز السيارة (اختياري)",
      "enq.add": "أضف إلى القائمة",
      "enq.step2": "2. قائمة الاستفسار الخاصة بك",
      "enq.empty": "قائمتك فارغة. ابحث عن القطع أعلاه واضغط على «+ أضف إلى قائمة الاستفسار» على أي قطعة، أو أضف رقم OE هنا.",
      "enq.step3": "3. بياناتك (اختياري)",
      "enq.nameph": "اسمك",
      "enq.modelph": "طراز السيارة، مثل Toyota Hilux 2018",
      "enq.noteph2": "هل هناك شيء آخر يجب أن نعرفه؟ (اختياري)",
      "enq.sendwa": "إرسال عبر واتساب",
      "enq.sendemail": "إرسال بالبريد الإلكتروني",
      "enq.clear": "مسح القائمة",
      "enq.tip": "نصيحة: لقائمة طويلة، البريد الإلكتروني عادة أفضل من واتساب. نرد بعرض سعر — الأسعار تُحدد لكل رقم OE، ونتحقق من التوافق قبل إرسال السعر.",
      /* catalogues */
      "cat.kicker": "الكتالوجات",
      "cat.title": "كتالوجات القطع — تنزيل مجاني",
      "cat.lead": "31 كتالوجاً لعلامة واحدة بالإضافة إلى كتالوج كامل يغطي جميع العلامات. تسرد الكتالوجات أرقام القطع وتطبيقات المركبات. تُحدد الأسعار لكل رقم OE على واتساب — ولا توجد قائمة أسعار داخلها.",
      "cat.full.title": "الكتالوج الكامل — جميع العلامات",
      "cat.full.text": "462 صفحة، و3,336 بند قطعة، و31 علامة في ملف واحد. ابدأ من هنا إذا كنت تتعامل مع عدة علامات.",
      "cat.full.btn": "تنزيل الكتالوج الكامل (34.8 م.ب.)",
      "cat.note": "كتالوجات العلامات الفردية:",
      "cat.download": "تنزيل PDF",
      "cat.meta": "{p} صفحة · {s} م.ب.",
      /* products */
      "prod.kicker": "المنتجات",
      "prod.title": "عشرة أنظمة، تشكيلة كاملة من قطع سيارات الركاب",
      "prod.lead": "من قطع المحرك إلى قطع التآكل — مورّد واحد لتشكيلتك الكاملة. طرازات يابانية وألمانية وكورية وأمريكية وصينية.",
      "prod.sys1.name": "نظام المحرك",
      "prod.sys1.desc": "مجموعات شداد السير، والبكرات الوسيطة، وسلاسل وأحزمة التوقيت، ومضخات المياه، وملفات الإشعال، والشواحن التوربينية، والمكابس، والصمامات وغيرها.",
      "prod.sys2.name": "التبريد والوقود",
      "prod.sys2.desc": "المشعات، والمكثفات، والمراوح الكهربائية، ومضخات الوقود، وفلاتر الوقود والقطع ذات الصلة.",
      "prod.sys3.name": "الشاسيه والتعليق والتوجيه",
      "prod.sys3.desc": "ممتصات الصدمات، وأذرع التحكم، وعلب التوجيه، ومجموعات محور العجلة، والوصلات الكروية، ومضخات التوجيه المعزز والبطانات.",
      "prod.sys4.name": "الفرامل",
      "prod.sys4.desc": "وسادات الفرامل، وأقراص الفرامل، والطنابير، والملاقط، وأسطوانات الفرامل الرئيسية، ومضخات ABS والحساسات.",
      "prod.sys5.name": "ناقل الحركة ومجموعة النقل",
      "prod.sys5.desc": "أطقم القابض، وأقراص الضغط، ومحامل التحرير، وأجسام الصمامات، والتروس التفاضلية وموانع تسرب الزيت.",
      "prod.sys6.name": "سلامة الهيكل والوسائد الهوائية",
      "prod.sys6.desc": "النوابض الحلزونية، والوسائد الهوائية، ووحدات الوسائد الهوائية، وحساسات الاصطدام، وأحزمة الأمان والشدادات المسبقة.",
      "prod.sys7.name": "الكهرباء والإضاءة",
      "prod.sys7.desc": "المولدات، وبادئات التشغيل، والمصابيح الأمامية، والمصابيح الخلفية، ومحركات المساحات، والأبواق، وضفائر الأسلاك والمرحلات.",
      "prod.sys8.name": "قطع الهيكل الخارجية",
      "prod.sys8.desc": "المصدات، والشبكات، والرفارف، والأبواب، وأغطية المحرك، والمرايا، والزجاج والزخارف.",
      "prod.sys9.name": "تكييف الهواء",
      "prod.sys9.desc": "ضواغط التكييف، وصمامات التمدد، والمبخرات، ومحركات المنفاخ ومجففات الاستقبال.",
      "prod.sys10.name": "قطع التآكل الأخرى",
      "prod.sys10.desc": "فلاتر الزيت والهواء والمقصورة، وموانع تسرب الزيت، والخراطيم، والمشابك وغيرها من المواد الاستهلاكية سريعة الحركة.",
      "prod.ninecap": "بعض منتجاتنا — قوابض المراوح، وبطانات أذرع التحكم، وملفات الإشعال، والبكرات الوسيطة، ومضخات التوجيه المعزز، ومجموعات محور العجلة، ومجموعات شداد السير، ومضخات المياه وعلب التوجيه.",
      "prod.photos.title": "صور عينات من المنتجات",
      "prod.photos.lead": "صور حقيقية لقطع متوفرة — مضخات المياه، ومجموعات محور العجلة، ومجموعات شداد السير، والبكرات الوسيطة، وعلب التوجيه، وملفات الإشعال وغيرها. أخبرنا برقم OE أو طراز السيارة وسنتأكد من التوفر ونرسل لك عرض سعر.",
      "prod.gallery.note": "الصور عينات فقط. نورد حسب رقم OE وطراز المركبة — أرسل رقم OE أو صورة للقطعة القديمة لمطابقة دقيقة.",
      /* about */
      "about.kicker": "لماذا XKS",
      "about.title": "قطع عالية الجودة، وشراكة موثوقة",
      "why.1.t": "جودة بمعايير المعدات الأصلية",
      "why.1.d": "قطع مصنوعة وفق معايير المعدات الأصلية، بجودة مضمونة — ليستمر عملاؤك في العودة إليك.",
      "why.2.t": "لا حد أدنى للطلب على القطع المتوفرة",
      "why.2.d": "اطلب ما تحتاجه. القطع المتوفرة ليس لها حد أدنى لكمية الطلب.",
      "why.3.t": "ضمان لمدة سنة",
      "why.3.d": "دعم كامل لما بعد البيع على القطع التي نوردها.",
      "why.4.t": "سعر الجملة حتى لقطعة واحدة",
      "why.4.d": "قطعة واحدة أو طلب كامل — كل طلب يُسعَّر بسعر الجملة.",
      "about.p1": "<strong><span class=\"notranslate\" translate=\"no\">Guangzhou Xinkaisheng Auto Parts Co., Ltd.</span> (广州鑫凯盛汽车配件有限公司， XKS Auto Parts)</strong> مقرها في قوانغتشو، الصين. نورد تشكيلة كاملة من قطع سيارات الركاب لتجار الجملة والموزعين والمستوردين — بشكل رئيسي في كينيا ونيجيريا وتنزانيا وأسواق أفريقية أخرى — وتغطي الطرازات اليابانية والألمانية والكورية والأمريكية والصينية.",
      "about.p2": "وعدنا بسيط: جودة عالية، وقيمة ممتازة، وقطع يمكنك بيعها بثقة — لا عملاء تخسرهم بسبب سوء الجودة، ولا مشاكل متكررة في خدمة ما بعد البيع.",
      "about.li1": "تشكيلة كاملة عبر عشرة أنظمة، و31 علامة، وأكثر من 3,300 بند",
      "about.li2": "مخزون متوفر للقطع سريعة الحركة، وشحن موحد من الصين",
      "about.li3": "جهة اتصال واحدة على واتساب للكتالوجات والتحقق من التوافق وعروض الأسعار",
      "about.p3": "<strong>كيف تتعامل معنا:</strong> أرسل طراز السيارة أو رقم OE على واتساب — أو صورة للقطعة القديمة. نتحقق من التوافق ونرسل عرض سعر. القطع المتوفرة ليس لها حد أدنى للطلب، وكل قطعة نوردها مشمولة بضمان لمدة سنة.",
      /* faq */
      "faq.kicker": "الأسئلة الشائعة",
      "faq.title": "الأسئلة الشائعة",
      "faq.lead": "إجابات قصيرة. لأي سؤال آخر — اسألنا على واتساب.",
      "faq.q1": "كيف أحصل على سعر؟",
      "faq.a1": "أرسل رقم OE، وإن كنت تعرفه، طراز السيارة على واتساب — أو أرسل صورة للقطعة القديمة. نتحقق من التوافق ونرد بعرض سعر. يمكنك أيضاً جمع عدة قطع في <a href=\"#enquiry\">قائمة الاستفسار</a> وإرسالها كلها دفعة واحدة على واتساب أو بالبريد الإلكتروني. تُحدد الأسعار لكل رقم OE؛ ولا توجد قائمة أسعار على هذا الموقع.",
      "faq.q2": "هل يوجد حد أدنى لكمية الطلب؟",
      "faq.a2": "لا. القطع المتوفرة ليس لها حد أدنى للطلب — اطلب ما تحتاجه.",
      "faq.q3": "ما الضمان الذي تقدمونه؟",
      "faq.a3": "ضمان لمدة سنة على القطع التي نوردها، مع دعم ما بعد البيع.",
      "faq.q4": "ما نوع القطع التي توردونها؟",
      "faq.a4": "قطع غيار ما بعد البيع بجودة المعدات الأصلية لسيارات الركاب، مصنوعة في الصين، عبر عشرة أنظمة و31 علامة مركبات. تُورد القطع في تغليف محايد.",
      "faq.q5": "هل تقدمون تغليفاً مخصصاً ونقشاً على القطع؟",
      "faq.a5": "نعم. ندعم التغليف المخصص وخدمة النقش (الكتابة) على القطع — اسألنا على واتساب للتفاصيل. نرفض صنع تغليف مقلد للعلامات التجارية ونتخذ موقفاً حازماً ضد التعدي على الحقوق.",
      "faq.q6": "كيف أتأكد من أن القطعة ستناسب سيارتي؟",
      "faq.a6": "يعتمد التوافق على الطراز الدقيق والسنة والسوق وفترة الإنتاج. تأكد عبر رقم OE أو صورة للقطعة القديمة قبل الطلب، وسنتحقق قبل إرسال السعر.",
      "faq.q7": "كيف تتم عملية الشحن؟",
      "faq.a7": "تُشحن القطع من قوانغتشو، الصين. اسألنا على واتساب عن خيارات الشحن إلى بلدك.",
      "faq.q8": "هل يمكنني تنزيل كتالوجاتكم؟",
      "faq.a8": "نعم — 31 كتالوجاً لعلامة واحدة بالإضافة إلى الكتالوج الكامل متاحة للتنزيل المجاني بصيغة PDF في قسم الكتالوجات أعلاه. تسرد أرقام القطع وتطبيقات المركبات.",
      /* contact */
      "contact.kicker": "اتصل بنا",
      "contact.title": "تحدث معنا على واتساب",
      "contact.lead": "أسرع طريقة للوصول إلينا: أرسل طراز السيارة أو رقم OE وسنرد عليك بسرعة.",
      "contact.hours": "الاثنين–السبت، 09:00–23:00 (بتوقيت بكين)",
      "contact.emailh": "البريد الإلكتروني",
      "contact.emailtext": "للكتالوجات وعروض الأسعار والتعاون التجاري.",
      "contact.sendemail": "إرسال بريد إلكتروني",
      "contact.address": "العنوان",
      "contact.follow": "تابعنا",
      "contact.followtext": "الأخبار وصور المنتجات وتحديثات المخزون على صفحاتنا الاجتماعية.",
      /* footer */
      "footer.tagline": "قطع غيار سيارات كاملة من الصين.<br>جودة بمعايير OE · لا حد أدنى للطلب · ضمان سنة",
      "footer.browse": "تصفح",
      "footer.follow": "تابعنا",
      "footer.contact": "اتصل بنا",
      "footer.rights": "جميع الحقوق محفوظة.",
      /* floating buttons */
      "float.whatsapp": "واتساب",
      "float.enquiry": "قائمة الاستفسار",
      /* JS-rendered copy */
      "Please enter an OE number first.": "يرجى إدخال رقم OE أولاً.",
      "This OE number is already in your enquiry list.": "رقم OE هذا موجود بالفعل في قائمة الاستفسار الخاصة بك.",
      "Added ✓": "تمت الإضافة ✓",
      "+ Enquiry List": "+ أضف إلى قائمة الاستفسار",
      "Already in List": "موجود في القائمة",
      "Part": "قطعة",
      "Model code: ": "رمز الطراز: ",
      "Qty": "الكمية",
      "Remove": "إزالة",
      "Ask on WhatsApp": "اسأل على واتساب",
      "Brand: ": "العلامة: ",
      "Engine / model code: ": "رمز المحرك / الطراز: ",
      "System: ": "النظام: ",
      "OE not listed in catalogue": "رقم OE غير مذكور في الكتالوج",
      "No parts from this system are in the online list yet — we carry a wider range than the online list shows. Send the OE number on WhatsApp and we will check it for you.": "لا توجد قطع من هذا النظام في القائمة الإلكترونية بعد — لدينا تشكيلة أوسع مما تظهره القائمة الإلكترونية. أرسل رقم OE على واتساب وسنتحقق لك.",
      "No parts match your search. Check the OE number, or send it to us on WhatsApp and we will check it for you.": "لا توجد قطع مطابقة لبحثك. تحقق من رقم OE، أو أرسله لنا على واتساب وسنتحقق لك.",
      "Page 0 of 0": "الصفحة 0 من 0",
      "Page {c} of {p} — showing {a}–{b} of {t}": "الصفحة {c} من {p} — عرض {a}–{b} من {t}",
      " — sample product photo": " — صورة عينة من المنتج",
      "browse.meta": {
        one: "تم العثور على قطعة واحدة — خطوط المحرك والشاسيه والتوجيه والفرامل والكهرباء موجودة في القائمة الإلكترونية.",
        other: "تم العثور على {n} قطعة — خطوط المحرك والشاسيه والتوجيه والفرامل والكهرباء موجودة في القائمة الإلكترونية."
      }
    },
    ru: {
      /* header / nav */
      "nav.home": "Главная",
      "nav.find": "Найти запчасть",
      "nav.browse": "Каталог запчастей",
      "nav.enquiry": "Список запросов",
      "nav.catalogues": "Каталоги",
      "nav.products": "Продукция",
      "nav.about": "О нас",
      "nav.faq": "FAQ",
      "nav.contact": "Контакты",
      "header.whatsapp": "WhatsApp",
      /* hero */
      "hero.title": "Полный ассортимент автозапчастей из Китая",
      "hero.tagline": "Оптовая продажа автозапчастей — это <strong>XKS</strong>.",
      "hero.intro": "Автозапчасти качества OE для легковых автомобилей оптовикам, дистрибьюторам и импортёрам — с доставкой из Гуанчжоу, Китай, на ваш рынок.",
      "hero.point1": "Качество стандарта OE",
      "hero.point2": "Без минимального заказа на складские товары",
      "hero.point3": "Гарантия 1 год",
      "hero.point4": "Оптовая цена даже за одну деталь",
      "hero.chat": "Написать в WhatsApp",
      "hero.catalogues": "Смотреть каталоги",
      "hero.note": "Пришлите нам модель автомобиля или номер OE — и мы отправим вам цену.",
      /* trust bar */
      "trust.1.t": "Качество стандарта OE",
      "trust.1.s": "Качество гарантировано",
      "trust.2.t": "Без мин. заказа",
      "trust.2.s": "На складские товары",
      "trust.3.t": "Гарантия 1 год",
      "trust.3.s": "Послепродажная поддержка",
      "trust.4.t": "Оптовая цена даже за одну деталь",
      "trust.4.s": "Даже за одну деталь",
      /* product video */
      "video.kicker": "Видео продукции",
      "video.title": "Наша продукция на складе",
      "video.lead": "Водяные насосы, натяжители ремня, обводные ролики, тормозные колодки, ступицы, катушки зажигания, рулевые рейки и многое другое — качество OE, готово к отправке из Гуанчжоу.",
      "oe.kicker": "Номера OE",
      "oe.title": "Популярные номера OE",
      "oe.lead": "Просмотрите 3 567 запчастей по номеру OE, 31 бренд — Toyota, Nissan, Hyundai, Kia, Mitsubishi, Honda и другие. Нажмите номер OE, чтобы увидеть деталь и запросить цену в WhatsApp.",
      "oe.button": "Смотреть номера OE",
      /* find parts */
      "find.kicker": "Найти запчасть",
      "find.title": "Найдите нужную запчасть",
      "find.lead": "Начните с марки автомобиля или пришлите номер OE. Мы проверим совместимость и отправим цену.",
      "find.step1": "1. Выберите марку автомобиля",
      "find.step1hint": "Нажмите на марку, чтобы открыть каталог запчастей (бесплатная загрузка PDF).",
      "find.brandph": "Введите марку, например Toyota, Nissan, Hyundai…",
      "find.nomatch": "Ни одна марка не подходит — попробуйте полный каталог ниже или пришлите нам номер OE.",
      "find.step2": "2. Или спросите по номеру OE",
      "find.step2hint": "Введите номер OE (оригинального оборудования) и, если знаете, модель автомобиля. Мы откроем WhatsApp с готовым сообщением.",
      "find.oeph": "Номер OE, например 16100-09250",
      "find.modelph": "Модель автомобиля (необязательно), например Toyota Hilux 2018",
      "find.ask": "Спросить в WhatsApp",
      "find.add": "+ В список запросов",
      "find.fitment": "<strong>Обратите внимание:</strong> совместимость зависит от точной модели, года, рынка и периода производства. Если не уверены, пришлите фото старой детали вместе с номером OE, и мы проверим перед расчётом цены.",
      /* browse parts */
      "browse.kicker": "Каталог запчастей",
      "browse.title": "Поиск по 5 507 запчастям по номеру OE",
      "browse.lead": "Все позиции из наших каталогов — с поиском здесь. Введите номер OE, название детали или код двигателя — затем запросите цену в WhatsApp или добавьте детали в список запросов и отправьте всё сразу. Цены указываются по номеру OE; на этой странице цен нет.",
      "browse.searchph": "Поиск по номеру OE, названию или коду двигателя — например 16620-28011, water pump, 1AZ-FE…",
      "browse.allbrands": "Все марки (31)",
      "browse.allsystems": "Все системы",
      "sys.engine": "Система двигателя (2 443)",
      "sys.cooling": "Охлаждение и топливо (0)",
      "sys.chassis": "Шасси, подвеска и рулевое управление (586)",
      "sys.braking": "Тормозная система (0)",
      "sys.transmission": "Трансмиссия и привод (0)",
      "sys.safety": "Безопасность кузова и подушки безопасности (0)",
      "sys.electrical": "Электрика и освещение (307)",
      "sys.exterior": "Наружные детали кузова (0)",
      "sys.ac": "Кондиционирование (0)",
      "sys.wear": "Прочие расходники (0)",
      "browse.alltypes": "Все типы запчастей",
      "browse.meta.initial": "В списке 5 507 запчастей — в онлайн-списке представлены линейки двигателя, шасси, рулевого управления, тормозов и электрики.",
      "pager.prev": "← Назад",
      "pager.next": "Далее →",
      "browse.fitment": "<strong>Обратите внимание:</strong> онлайн-список охватывает наши линейки двигателя, шасси, подвески, рулевого управления, тормозов и электрики. По трансмиссии, кузову, кондиционированию и другим системам пришлите номер OE в WhatsApp — наш ассортимент шире, чем показано онлайн. Совместимость всегда зависит от точной модели, года, рынка и периода производства, поэтому мы проверяем по номеру OE или фото старой детали перед расчётом цены.",
      /* enquiry list */
      "enq.kicker": "Запрос цены",
      "enq.title": "Отправьте нам список запросов",
      "enq.lead": "Выберите детали в списке каталога или введите номера OE сами. Отправьте весь список сразу в WhatsApp или по e-mail — мы ответим с ценой. Аккаунт не нужен; список сохраняется в этом браузере.",
      "enq.step1": "1. Добавьте номера OE сами",
      "enq.step1hint": "Введите номер OE и, если знаете, товар или модель автомобиля. Затем нажмите «Добавить в список».",
      "enq.oeph": "Номер OE, например 16620-28011",
      "enq.noteph": "Товар или модель автомобиля (необязательно)",
      "enq.add": "Добавить в список",
      "enq.step2": "2. Ваш список запросов",
      "enq.empty": "Ваш список пуст. Найдите детали выше и нажмите «+ В список запросов» на любой детали или добавьте номер OE здесь.",
      "enq.step3": "3. Ваши данные (необязательно)",
      "enq.nameph": "Ваше имя",
      "enq.modelph": "Модель автомобиля, например Toyota Hilux 2018",
      "enq.noteph2": "Что-то ещё нам нужно знать? (необязательно)",
      "enq.sendwa": "Отправить через WhatsApp",
      "enq.sendemail": "Отправить по e-mail",
      "enq.clear": "Очистить список",
      "enq.tip": "Совет: для длинного списка e-mail обычно удобнее, чем WhatsApp. Мы ответим с ценой — цены указываются по номеру OE, а совместимость мы проверяем перед расчётом.",
      /* catalogues */
      "cat.kicker": "Каталоги",
      "cat.title": "Каталоги запчастей — бесплатная загрузка",
      "cat.lead": "31 каталог по маркам плюс один полный каталог по всем маркам. В каталогах указаны номера деталей и применимость к автомобилям. Цены — по номеру OE в WhatsApp, прайс-листа внутри нет.",
      "cat.full.title": "Полный каталог — все марки",
      "cat.full.text": "462 страницы, 3 336 позиций, 31 марка в одном файле. Начните отсюда, если работаете с несколькими марками.",
      "cat.full.btn": "Скачать полный каталог (34,8 МБ)",
      "cat.note": "Каталоги по маркам:",
      "cat.download": "Скачать PDF",
      "cat.meta": "{p} стр. · {s} МБ",
      /* products */
      "prod.kicker": "Продукция",
      "prod.title": "Десять систем — полный ассортимент запчастей для легковых автомобилей",
      "prod.lead": "От деталей двигателя до расходников — один поставщик на весь ваш ассортимент. Японские, немецкие, корейские, американские и китайские модели.",
      "prod.sys1.name": "Система двигателя",
      "prod.sys1.desc": "Натяжители ремня в сборе, обводные ролики, цепи и ремни ГРМ, водяные насосы, катушки зажигания, турбокомпрессоры, поршни, клапаны и многое другое.",
      "prod.sys2.name": "Охлаждение и топливо",
      "prod.sys2.desc": "Радиаторы, конденсаторы, электровентиляторы, топливные насосы, топливные фильтры и смежные детали.",
      "prod.sys3.name": "Шасси, подвеска и рулевое управление",
      "prod.sys3.desc": "Амортизаторы, рычаги подвески, рулевые рейки, ступицы колёс в сборе, шаровые опоры, насосы ГУР и сайлентблоки.",
      "prod.sys4.name": "Тормозная система",
      "prod.sys4.desc": "Тормозные колодки, диски, барабаны, суппорты, главные цилиндры, насосы ABS и датчики.",
      "prod.sys5.name": "Трансмиссия и привод",
      "prod.sys5.desc": "Комплекты сцепления, корзины сцепления, выжимные подшипники, гидроблоки, дифференциалы и сальники.",
      "prod.sys6.name": "Безопасность кузова и подушки безопасности",
      "prod.sys6.desc": "Подрулевые шлейфы, подушки безопасности, модули подушек, датчики удара, ремни безопасности и преднатяжители.",
      "prod.sys7.name": "Электрика и освещение",
      "prod.sys7.desc": "Генераторы, стартеры, фары, задние фонари, моторы стеклоочистителей, звуковые сигналы, жгуты проводки и реле.",
      "prod.sys8.name": "Наружные детали кузова",
      "prod.sys8.desc": "Бамперы, решётки, крылья, двери, капоты, зеркала, стёкла и молдинги.",
      "prod.sys9.name": "Кондиционирование",
      "prod.sys9.desc": "Компрессоры кондиционера, расширительные клапаны, испарители, моторы вентилятора и ресиверы-осушители.",
      "prod.sys10.name": "Прочие расходники",
      "prod.sys10.desc": "Масляные, воздушные и салонные фильтры, сальники, шланги, хомуты и другие быстрорасходуемые материалы.",
      "prod.ninecap": "Некоторые наши товары — муфты вентилятора, сайлентблоки рычагов, катушки зажигания, обводные ролики, насосы ГУР, ступицы колёс в сборе, натяжители ремня в сборе, водяные насосы и рулевые рейки.",
      "prod.photos.title": "Фото образцов продукции",
      "prod.photos.lead": "Реальные фото складских товаров — водяные насосы, ступицы колёс в сборе, натяжители ремня в сборе, обводные ролики, рулевые рейки, катушки зажигания и многое другое. Сообщите номер OE или модель автомобиля — мы подтвердим наличие и отправим цену.",
      "prod.gallery.note": "Фото — только образцы. Мы подбираем по номеру OE и модели автомобиля — пришлите номер OE или фото старой детали для точного подбора.",
      /* about */
      "about.kicker": "Почему XKS",
      "about.title": "Качественные запчасти, надёжное партнёрство",
      "why.1.t": "Качество стандарта OE",
      "why.1.d": "Детали, изготовленные по стандарту OE, с гарантией качества — чтобы ваши клиенты возвращались снова.",
      "why.2.t": "Без минимального заказа на складские товары",
      "why.2.d": "Заказывайте столько, сколько нужно. На складские товары нет минимального количества заказа.",
      "why.3.t": "Гарантия 1 год",
      "why.3.d": "Полная послепродажная поддержка на поставляемые нами детали.",
      "why.4.t": "Оптовая цена даже за одну деталь",
      "why.4.d": "Одна деталь или полный заказ — каждый заказ по оптовой цене.",
      "about.p1": "<strong><span class=\"notranslate\" translate=\"no\">Guangzhou Xinkaisheng Auto Parts Co., Ltd.</span> (广州鑫凯盛汽车配件有限公司， XKS Auto Parts)</strong> находится в Гуанчжоу, Китай. Мы поставляем полный ассортимент запчастей для легковых автомобилей оптовикам, дистрибьюторам и импортёрам — в основном в Кению, Нигерию, Танзанию и на другие африканские рынки — для японских, немецких, корейских, американских и китайских моделей.",
      "about.p2": "Наше обещание простое: высокое качество, отличная цена и детали, которые можно продавать с уверенностью — никаких потерянных клиентов из-за плохого качества и никаких повторяющихся проблем с обслуживанием.",
      "about.li1": "Полный ассортимент: десять систем, 31 марка, более 3 300 позиций",
      "about.li2": "Складские запасы ходовых товаров, консолидированная отправка из Китая",
      "about.li3": "Один контакт в WhatsApp для каталогов, проверки совместимости и цен",
      "about.p3": "<strong>Как с нами работать:</strong> пришлите модель автомобиля или номер OE в WhatsApp — или фото старой детали. Мы проверим совместимость и отправим цену. На складские товары нет минимального заказа, а на каждую поставляемую деталь действует гарантия 1 год.",
      /* faq */
      "faq.kicker": "FAQ",
      "faq.title": "Часто задаваемые вопросы",
      "faq.lead": "Короткие ответы. Остальное — спрашивайте в WhatsApp.",
      "faq.q1": "Как узнать цену?",
      "faq.a1": "Пришлите номер OE и, если знаете, модель автомобиля в WhatsApp — или фото старой детали. Мы проверим совместимость и ответим с ценой. Можно также собрать несколько деталей в <a href=\"#enquiry\">список запросов</a> и отправить всё сразу в WhatsApp или по e-mail. Цены указываются по номеру OE; прайс-листа на сайте нет.",
      "faq.q2": "Есть ли минимальное количество заказа?",
      "faq.a2": "Нет. На складские товары нет минимального заказа — заказывайте столько, сколько нужно.",
      "faq.q3": "Какую гарантию вы предоставляете?",
      "faq.a3": "Гарантия 1 год на поставляемые нами детали, с послепродажной поддержкой.",
      "faq.q4": "Какие запчасти вы поставляете?",
      "faq.a4": "Запчасти качества OE для легковых автомобилей, произведённые в Китае, по десяти системам и 31 марке автомобилей. Детали поставляются в нейтральной упаковке.",
      "faq.q5": "Предлагаете ли вы индивидуальную упаковку и гравировку деталей?",
      "faq.a5": "Да. Мы предлагаем индивидуальную упаковку и гравировку деталей (нанесение надписей) — подробности уточняйте в WhatsApp. Мы отказываемся делать поддельную фирменную упаковку и твёрдо выступаем против контрафакта.",
      "faq.q6": "Как убедиться, что деталь подойдёт к моему автомобилю?",
      "faq.a6": "Совместимость зависит от точной модели, года, рынка и периода производства. Проверьте по номеру OE или фото старой детали перед заказом, и мы проверим перед расчётом цены.",
      "faq.q7": "Как работает доставка?",
      "faq.a7": "Детали отправляются из Гуанчжоу, Китай. Уточняйте варианты доставки в вашу страну в WhatsApp.",
      "faq.q8": "Можно ли скачать ваши каталоги?",
      "faq.a8": "Да — 31 каталог по маркам плюс полный каталог доступны бесплатно в PDF в разделе «Каталоги» выше. В них указаны номера деталей и применимость к автомобилям.",
      /* contact */
      "contact.kicker": "Контакты",
      "contact.title": "Свяжитесь с нами в WhatsApp",
      "contact.lead": "Самый быстрый способ связаться с нами: пришлите модель автомобиля или номер OE, и мы быстро ответим.",
      "contact.hours": "Пн–Сб, 09:00–23:00 (пекинское время)",
      "contact.emailh": "E-mail",
      "contact.emailtext": "По каталогам, ценам и деловому сотрудничеству.",
      "contact.sendemail": "Написать письмо",
      "contact.address": "Адрес",
      "contact.follow": "Мы в соцсетях",
      "contact.followtext": "Новости, фото продукции и обновления склада на наших страницах в соцсетях.",
      /* footer */
      "footer.tagline": "Полный ассортимент автозапчастей из Китая.<br>Качество стандарта OE · Без мин. заказа · Гарантия 1 год",
      "footer.browse": "Навигация",
      "footer.follow": "Мы в соцсетях",
      "footer.contact": "Контакты",
      "footer.rights": "Все права защищены.",
      /* floating buttons */
      "float.whatsapp": "WhatsApp",
      "float.enquiry": "Список запросов",
      /* JS-rendered copy */
      "Please enter an OE number first.": "Сначала введите номер OE.",
      "This OE number is already in your enquiry list.": "Этот номер OE уже есть в вашем списке запросов.",
      "Added ✓": "Добавлено ✓",
      "+ Enquiry List": "+ В список запросов",
      "Already in List": "Уже в списке",
      "Part": "Деталь",
      "Model code: ": "Код модели: ",
      "Qty": "Кол-во",
      "Remove": "Удалить",
      "Ask on WhatsApp": "Спросить в WhatsApp",
      "Brand: ": "Марка: ",
      "Engine / model code: ": "Код двигателя / модели: ",
      "System: ": "Система: ",
      "OE not listed in catalogue": "Номер OE не указан в каталоге",
      "No parts from this system are in the online list yet — we carry a wider range than the online list shows. Send the OE number on WhatsApp and we will check it for you.": "Запчастей этой системы пока нет в онлайн-списке — наш ассортимент шире, чем показано онлайн. Пришлите номер OE в WhatsApp, и мы проверим.",
      "No parts match your search. Check the OE number, or send it to us on WhatsApp and we will check it for you.": "По вашему запросу ничего не найдено. Проверьте номер OE или пришлите его нам в WhatsApp, и мы проверим.",
      "Page 0 of 0": "Страница 0 из 0",
      "Page {c} of {p} — showing {a}–{b} of {t}": "Страница {c} из {p} — показано {a}–{b} из {t}",
      " — sample product photo": " — фото образца товара",
      "browse.meta": {
        one: "Найдена {n} запчасть — в онлайн-списке представлены линейки двигателя, шасси, рулевого управления, тормозов и электрики.",
        few: "Найдено запчасти: {n} — в онлайн-списке представлены линейки двигателя, шасси, рулевого управления, тормозов и электрики.",
        many: "Найдено запчастей: {n} — в онлайн-списке представлены линейки двигателя, шасси, рулевого управления, тормозов и электрики."
      }
    }
  };

  /* English plural fallback for the result-count line. */
  var EN_PLURAL = {
    "browse.meta": {
      one: "{n} part found — engine, steering and electrical lines are in the online list.",
      other: "{n} parts found — engine, steering and electrical lines are in the online list."
    }
  };

  /* Product-type names (data column 1) and system names, keyed by English.
     Gallery captions reuse the same dictionary. Brand names are NOT here. */
  var TYPE = {
    fr: {
      "Alternator Pulley": "Poulie d'alternateur",
      "Belt Kit": "Kit de courroie",
      "Belt Tensioner Assembly": "Ensemble de tendeur de courroie",
      "Control Arms": "Bras de suspension",
      "Cooling Fan Motor": "Moteur de ventilateur de refroidissement",
      "Crankshaft Pulley": "Poulie de vilebrequin",
      "Clock Spring": "Câble spiralé",
      "Drive Shaft": "Arbre de transmission",
      "Engine Mount": "Support moteur",
      "Fuel Injector": "Injecteur de carburant",
      "Fuel Pump Assembly": "Ensemble de pompe à carburant",
      "Idler Pulley": "Poulie folle",
      "Ignition Coil": "Bobine d'allumage",
      "Oxygen Sensor": "Sonde lambda",
      "Power Steering Pump": "Pompe de direction assistée",
      "Power Window Switch": "Interrupteur de lève-vitre",
      "Sample Product": "Produit d'échantillon",
      "Spark Plug Wires": "Faisceau d'allumage",
      "Steering Gear": "Boîtier de direction",
      "Steering Rack": "Crémaillère de direction",
      "Thermostat": "Thermostat",
      "Timing Belt Kit": "Kit de courroie de distribution",
      "Timing Chain Kit": "Kit de chaîne de distribution",
      "Timing Chain Tensioner": "Tendeur de chaîne de distribution",
      "Timing Tensioner": "Tendeur de distribution",
      "Water Pump": "Pompe à eau",
      "Wheel Hub Assembly": "Moyeu de roue"
    },
    ar: {
      "Alternator Pulley": "بكرة المولد",
      "Belt Kit": "طقم سير",
      "Belt Tensioner Assembly": "مجموعة شداد السير",
      "Control Arms": "أذرع التحكم",
      "Cooling Fan Motor": "محرك مروحة التبريد",
      "Crankshaft Pulley": "بكرة عمود المرفق",
      "Clock Spring": "نابض حلزوني",
      "Drive Shaft": "عمود الإدارة",
      "Engine Mount": "قاعدة المحرك",
      "Fuel Injector": "حاقن الوقود",
      "Fuel Pump Assembly": "مجموعة مضخة الوقود",
      "Idler Pulley": "بكرة وسيطة",
      "Ignition Coil": "ملف الإشعال",
      "Oxygen Sensor": "حساس الأكسجين",
      "Power Steering Pump": "مضخة التوجيه المعزز",
      "Power Window Switch": "مفتاح النافذة الكهربائية",
      "Sample Product": "منتج عينة",
      "Spark Plug Wires": "أسلاك شمعات الإشعال",
      "Steering Gear": "علبة تروس التوجيه",
      "Steering Rack": "علبة التوجيه",
      "Thermostat": "ثرموستات",
      "Timing Belt Kit": "طقم حزام التوقيت",
      "Timing Chain Kit": "طقم سلسلة التوقيت",
      "Timing Chain Tensioner": "شداد سلسلة التوقيت",
      "Timing Tensioner": "شداد التوقيت",
      "Water Pump": "مضخة المياه",
      "Wheel Hub Assembly": "مجموعة محور العجلة"
    },
    ru: {
      "Alternator Pulley": "Шкив генератора",
      "Belt Kit": "Комплект ремня",
      "Belt Tensioner Assembly": "Натяжитель ремня в сборе",
      "Control Arms": "Рычаги подвески",
      "Cooling Fan Motor": "Мотор вентилятора охлаждения",
      "Crankshaft Pulley": "Шкив коленвала",
      "Clock Spring": "Подрулевой шлейф",
      "Drive Shaft": "Приводной вал",
      "Engine Mount": "Опора двигателя",
      "Fuel Injector": "Топливная форсунка",
      "Fuel Pump Assembly": "Топливный насос в сборе",
      "Idler Pulley": "Обводной ролик",
      "Ignition Coil": "Катушка зажигания",
      "Oxygen Sensor": "Датчик кислорода",
      "Power Steering Pump": "Насос ГУР",
      "Power Window Switch": "Кнопка стеклоподъёмника",
      "Sample Product": "Образец товара",
      "Spark Plug Wires": "Высоковольтные провода",
      "Steering Gear": "Рулевой механизм",
      "Steering Rack": "Рулевая рейка",
      "Thermostat": "Термостат",
      "Timing Belt Kit": "Комплект ремня ГРМ",
      "Timing Chain Kit": "Комплект цепи ГРМ",
      "Timing Chain Tensioner": "Натяжитель цепи ГРМ",
      "Timing Tensioner": "Натяжитель ГРМ",
      "Water Pump": "Водяной насос",
      "Wheel Hub Assembly": "Ступица колеса в сборе"
    }
  };

  var SYSTEM = {
    fr: {
      "Engine System": "Système moteur",
      "Cooling & Fuel": "Refroidissement et carburant",
      "Chassis, Suspension & Steering": "Châssis, suspension et direction",
      "Braking": "Freinage",
      "Transmission & Drivetrain": "Transmission et chaîne cinématique",
      "Body Safety & Airbag": "Sécurité carrosserie et airbags",
      "Electrical & Lighting": "Électricité et éclairage",
      "Body Exterior Parts": "Pièces extérieures de carrosserie",
      "Air Conditioning": "Climatisation",
      "Other Wear Parts": "Autres pièces d'usure"
    },
    ar: {
      "Engine System": "نظام المحرك",
      "Cooling & Fuel": "التبريد والوقود",
      "Chassis, Suspension & Steering": "الشاسيه والتعليق والتوجيه",
      "Braking": "الفرامل",
      "Transmission & Drivetrain": "ناقل الحركة ومجموعة النقل",
      "Body Safety & Airbag": "سلامة الهيكل والوسائد الهوائية",
      "Electrical & Lighting": "الكهرباء والإضاءة",
      "Body Exterior Parts": "قطع الهيكل الخارجية",
      "Air Conditioning": "تكييف الهواء",
      "Other Wear Parts": "قطع التآكل الأخرى"
    },
    ru: {
      "Engine System": "Система двигателя",
      "Cooling & Fuel": "Охлаждение и топливо",
      "Chassis, Suspension & Steering": "Шасси, подвеска и рулевое управление",
      "Braking": "Тормозная система",
      "Transmission & Drivetrain": "Трансмиссия и привод",
      "Body Safety & Airbag": "Безопасность кузова и подушки безопасности",
      "Electrical & Lighting": "Электрика и освещение",
      "Body Exterior Parts": "Наружные детали кузова",
      "Air Conditioning": "Кондиционирование",
      "Other Wear Parts": "Прочие расходники"
    }
  };

  /* ---------- engine ---------- */
  var lang = "en";

  function dict() { return STR[lang] || {}; }

  function sub(s, vars) {
    if (!vars) return s;
    return s.replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] !== undefined ? vars[k] : m;
    });
  }

  function t(key, vars) {
    var v = dict()[key];
    /* English fallback is the key itself — still substitute {vars} in it. */
    if (v === undefined || (typeof v === "object" && v !== null)) return sub(key, vars);
    return sub(v, vars);
  }

  function pickForm(forms, n) {
    if (forms.few === undefined && forms.many === undefined) {
      /* fr: 0 and 1 use singular; ar/en: 1 uses singular. */
      return (lang === "fr" ? n <= 1 : n === 1) ? forms.one : forms.other;
    }
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return forms.one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms.few || forms.other;
    if (m10 === 0 || (m10 >= 5 && m10 <= 9) || (m100 >= 11 && m100 <= 14)) return forms.many || forms.other;
    return forms.other;
  }

  function fmtNum(n) {
    try { return n.toLocaleString(LOCALES[lang] || "en-US"); }
    catch (e) { return String(n); }
  }

  function plural(key, n) {
    var forms = dict()[key];
    if (forms === undefined || typeof forms !== "object") forms = EN_PLURAL[key];
    if (forms === undefined) return String(n);
    return sub(pickForm(forms, n), { n: fmtNum(n) });
  }

  function tType(name) {
    var d = TYPE[lang] || {};
    return d[name] !== undefined ? d[name] : name;
  }

  function tSystem(name) {
    var d = SYSTEM[lang] || {};
    return d[name] !== undefined ? d[name] : name;
  }

  function applyStatic() {
    var d = dict();
    var i, els, el, key;
    els = document.querySelectorAll("[data-i18n]");
    for (i = 0; i < els.length; i++) {
      el = els[i]; key = el.getAttribute("data-i18n");
      if (el._i18nOrig === undefined) el._i18nOrig = el.textContent;
      var v = d[key];
      el.textContent = (v !== undefined && typeof v === "string") ? v : el._i18nOrig;
    }
    els = document.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < els.length; i++) {
      el = els[i]; key = el.getAttribute("data-i18n-html");
      if (el._i18nOrigHtml === undefined) el._i18nOrigHtml = el.innerHTML;
      var vh = d[key];
      el.innerHTML = (vh !== undefined && typeof vh === "string") ? vh : el._i18nOrigHtml;
    }
    els = document.querySelectorAll("[data-i18n-ph]");
    for (i = 0; i < els.length; i++) {
      el = els[i]; key = el.getAttribute("data-i18n-ph");
      if (el._i18nOrigPh === undefined) el._i18nOrigPh = el.getAttribute("placeholder") || "";
      var vp = d[key];
      el.setAttribute("placeholder", (vp !== undefined && typeof vp === "string") ? vp : el._i18nOrigPh);
    }
    /* Gallery captions + alt text come from the product-type dictionary. */
    els = document.querySelectorAll("[data-i18n-type]");
    for (i = 0; i < els.length; i++) {
      el = els[i];
      var name = el.getAttribute("data-i18n-type");
      var cap = el.querySelector("figcaption");
      var img = el.querySelector("img");
      if (cap) cap.textContent = tType(name);
      if (img) img.setAttribute("alt", tType(name) + t(" — sample product photo"));
    }
    /* Catalogue card size lines: data-i18n-meta="pages|sizeMB". */
    els = document.querySelectorAll("[data-i18n-meta]");
    for (i = 0; i < els.length; i++) {
      el = els[i];
      if (el._i18nOrigMeta === undefined) el._i18nOrigMeta = el.textContent;
      if (lang === "en") { el.textContent = el._i18nOrigMeta; continue; }
      var parts = (el.getAttribute("data-i18n-meta") || "").split("|");
      var size = parts[1] || "";
      if (lang === "fr" || lang === "ru") size = size.replace(".", ",");
      el.textContent = sub(t("cat.meta"), { p: parts[0] || "", s: size });
    }
  }

  function applyLang(next, opts) {
    if (LANGS.indexOf(next) === -1) next = "en";
    lang = next;
    if (!opts || opts.save !== false) {
      try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", RTL[lang] ? "rtl" : "ltr");
    applyStatic();
    var btns = document.querySelectorAll(".lang-switch [data-lang]");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-lang") === lang;
      btns[i].classList.toggle("active", active);
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
    document.dispatchEvent(new CustomEvent("xks-lang-change", { detail: { lang: lang } }));
  }

  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".lang-switch [data-lang]") : null;
    if (b) applyLang(b.getAttribute("data-lang"));
  });

  /* First visit is always English. Restore a saved choice only when the
     visitor picked it before via the switcher. Browser language is never
     consulted. */
  var saved = null;
  try { saved = window.localStorage.getItem(LANG_KEY); } catch (e) {}
  applyLang(saved && LANGS.indexOf(saved) !== -1 ? saved : "en", { save: false });

  window.XKS_I18N = {
    get lang() { return lang; },
    setLang: applyLang,
    t: t,
    tType: tType,
    tSystem: tSystem,
    fmtNum: fmtNum,
    plural: plural,
    LANGS: LANGS
  };
})();
