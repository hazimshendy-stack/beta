import type { UiDictionary } from '../types';

export const frDictionary: UiDictionary = {
  brandName: 'Al-Arqam',
  brandSubtitle: 'Connaissance du Coran et de la Sunna fondée sur les sources',
  releaseBadge: 'Version 0.01',
  nav: {
    home: 'Recherche et exploration',
    verses: 'Cinq versets',
    about: 'À propos d’Al-Arqam',
    skipToContent: 'Aller au contenu principal',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    localeSelectorLabel: 'Choisir la langue ou le dialecte',
    arabicGroupLabel: 'Arabe standard',
    dialectGroupLabel: 'Dialectes arabes',
    internationalGroupLabel: 'Langues',
  },
  home: {
    heroTitle: 'Recherche coranique fondée sur les sources',
    heroDescription:
      'Al-Arqam est un espace de lecture et de recherche dédié au Noble Coran et au Tafsir vérifié. La version 0.01 propose une recherche locale déterministe sur les cinq premiers versets de la sourate Al-Fatiha.',
    scopeNotice:
      'Portée de la version 0.01 : recherche locale déterministe sur les 5 premiers versets d’Al-Fatiha uniquement. Sans IA générative ni fatwas.',
    searchPlaceholder: 'Entrez une référence ou un passage, ex. 1:1, الفاتحة ٢ ou sourate Al-Fatiha verset 5',
    searchButton: 'Rechercher',
    clearButton: 'Effacer',
    examplesHeading: 'Exemples rapides pour les cinq versets disponibles',
    exampleQueries: [
      { ayah: 1, label: 'Al-Fatiha 1', query: 'sourate Al-Fatiha verset 1' },
      { ayah: 2, label: 'Al-Fatiha 2', query: '1:2' },
      { ayah: 3, label: 'Al-Fatiha 3', query: 'Al-Fatiha 3' },
      { ayah: 4, label: 'Al-Fatiha 4', query: '1/4' },
      { ayah: 5, label: 'Al-Fatiha 5', query: 'sourate Al-Fatiha verset 5' },
    ],
    browseHeading: 'Parcourir les cinq versets disponibles',
    browseDescription: 'Sélectionnez un verset pour ouvrir sa page de lecture complète avec Tafsir al-Muyassar.',
  },
  verse: {
    surahLabel: 'Sourate Al-Fatiha',
    ayahLabel: 'Verset',
    referencePrefix: '1:',
    openDetail: 'Ouvrir la page du verset',
    previousAyah: 'Verset précédent',
    nextAyah: 'Verset suivant',
    backToWorkspace: 'Retour à la recherche',
    tafsirHeading: 'Tafsir al-Muyassar',
    sourceLabelTitle: 'Source',
    sourceName: 'Tafsir al-Muyassar (التفسير الميسر)',
    provenanceNote:
      'Texte arabe fourni par le propriétaire du projet pour ce prototype ; à vérifier par rapport à l’édition de référence avant tout usage savant public.',
    dialectBadge: 'Adaptation dialectale',
    dialectNotice: 'Ce rendu est une adaptation dialectale de la source arabe.',
  },
  status: {
    sourceOriginalLabel: 'Source arabe originale',
    sourceOriginalNote: 'Texte arabe original conservé à l’identique.',
    ownerApprovedLabel: 'Approuvé par le propriétaire du projet (Version 0.01)',
    ownerApprovedNote:
      'Ce statut atteste uniquement l’approbation du propriétaire du projet pour la version 0.01 et ne constitue pas une certification savante indépendante.',
    pendingReviewLabel: 'En attente de révision',
    pendingReviewNote: 'Le rendu de ce verset pour cette langue est en attente de révision.',
  },
  emptyStates: {
    noMatchTitle: 'Aucun verset correspondant',
    noMatchBody:
      'La version 0.01 ne couvre que les cinq premiers versets de la sourate Al-Fatiha. Essayez une référence (1:1–1:5).',
    ambiguousTitle: 'Plusieurs versets correspondent',
    ambiguousBody: 'Votre requête correspond à plusieurs versets disponibles. Choisissez celui souhaité :',
    outsideDatasetTitle: 'Hors du périmètre de la version 0.01',
    outsideDatasetBody:
      'Cette question ou référence dépasse les cinq versets fournis d’Al-Fatiha. La version 0.01 ne répond pas aux questions générales ni aux fatwas.',
    malformedTitle: 'Format de référence incomplet',
    malformedBody: 'Veuillez saisir une référence claire de sourate et de verset.',
    supportedExamplesLabel: 'Formats pris en charge :',
    supportedExamples: ['1:1', 'sourate Al-Fatiha verset 2', 'الفاتحة ٢', 'Al-Fatiha 5'],
  },
  about: {
    title: 'À propos d’Al-Arqam',
    subtitle: 'Approche fondée sur les sources et limites de la version 0.01',
    visionTitle: 'Vision à long terme',
    visionBody:
      'Al-Arqam vise à devenir un système de connaissances islamiques centré sur le Coran, la Sunna, le Tafsir et le fiqh sourcé, fondé sur une recherche rigoureuse sans invention de réponses.',
    releaseTitle: 'Périmètre de la version 0.01',
    releaseBody:
      'Cette première version pose les bases de l’interface, des 14 langues et dialectes, de la présentation coranique et de la recherche locale déterministe sur les cinq premiers versets d’Al-Fatiha.',
    approvalTitle: 'Approbation et provenance',
    approvalBody:
      'Les 65 rendus en dialectes arabes et autres langues ont été approuvés par le propriétaire du projet pour la version 0.01 uniquement, sans prétendre à une certification savante indépendante.',
    boundariesTitle: 'Ce que cette version ne fait pas',
    boundariesItems: [
      'Aucune IA générative, aucun LLM ni appel d’API externe.',
      'Aucune émission de fatwa ni réponse à des questions religieuses ouvertes.',
      'Aucun suivi utilisateur ni transmission de requêtes.',
    ],
  },
  notFound: {
    title: 'Page introuvable',
    body: 'L’itinéraire demandé n’est pas disponible dans la version 0.01.',
    backHome: 'Retour à l’accueil',
  },
  footer: {
    localOnlyNotice: 'Toutes les recherches s’exécutent localement dans votre navigateur.',
  },
};

export const esDictionary: UiDictionary = {
  brandName: 'Al-Arqam',
  brandSubtitle: 'Conocimiento del Corán y la Sunna basado en fuentes',
  releaseBadge: 'Versión 0.01',
  nav: {
    home: 'Búsqueda y exploración',
    verses: 'Cinco versículos',
    about: 'Acerca de Al-Arqam',
    skipToContent: 'Ir al contenido principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    localeSelectorLabel: 'Seleccionar idioma o dialecto',
    arabicGroupLabel: 'Árabe estándar',
    dialectGroupLabel: 'Dialectos árabes',
    internationalGroupLabel: 'Idiomas',
  },
  home: {
    heroTitle: 'Búsqueda coránica basada en fuentes',
    heroDescription:
      'Al-Arqam es un espacio de lectura y consulta para el Noble Corán y el Tafsir verificado. La versión 0.01 ofrece búsqueda local determinista en los cinco primeros versículos de la sura Al-Fatiha.',
    scopeNotice:
      'Alcance de la versión 0.01: búsqueda local determinista solo en los primeros 5 versículos de Al-Fatiha. Sin IA generativa ni fetuas.',
    searchPlaceholder: 'Ingresa una referencia o frase, ej. 1:1, الفاتحة ٢ o sura Al-Fatiha aleya 5',
    searchButton: 'Buscar',
    clearButton: 'Limpiar',
    examplesHeading: 'Ejemplos rápidos de los cinco versículos disponibles',
    exampleQueries: [
      { ayah: 1, label: 'Al-Fatiha 1', query: 'sura Al-Fatiha versículo 1' },
      { ayah: 2, label: 'Al-Fatiha 2', query: '1:2' },
      { ayah: 3, label: 'Al-Fatiha 3', query: 'Al-Fatiha 3' },
      { ayah: 4, label: 'Al-Fatiha 4', query: '1/4' },
      { ayah: 5, label: 'Al-Fatiha 5', query: 'sura Al-Fatiha aleya 5' },
    ],
    browseHeading: 'Explorar los cinco versículos disponibles',
    browseDescription: 'Selecciona cualquier versículo para abrir su vista completa con Tafsir al-Muyassar.',
  },
  verse: {
    surahLabel: 'Sura Al-Fatiha',
    ayahLabel: 'Aleya',
    referencePrefix: '1:',
    openDetail: 'Abrir página del versículo',
    previousAyah: 'Versículo anterior',
    nextAyah: 'Versículo siguiente',
    backToWorkspace: 'Volver a la búsqueda',
    tafsirHeading: 'Tafsir al-Muyassar',
    sourceLabelTitle: 'Fuente',
    sourceName: 'Tafsir al-Muyassar (التفسير الميسر)',
    provenanceNote:
      'Texto árabe proporcionado por el propietario del proyecto para este prototipo; verificar con la edición autorizada antes de su uso académico público.',
    dialectBadge: 'Adaptación dialectal',
    dialectNotice: 'Esta versión es una adaptación dialectal de la fuente árabe.',
  },
  status: {
    sourceOriginalLabel: 'Fuente árabe original',
    sourceOriginalNote: 'Texto árabe original conservado literalmente.',
    ownerApprovedLabel: 'Aprobado por el propietario del proyecto (Versión 0.01)',
    ownerApprovedNote:
      'Este estado registra únicamente la aprobación del propietario del proyecto para la versión 0.01 y no constituye certificación académica independiente.',
    pendingReviewLabel: 'Pendiente de revisión',
    pendingReviewNote: 'La traducción de este versículo para este idioma está pendiente de revisión.',
  },
  emptyStates: {
    noMatchTitle: 'No se encontró ningún versículo',
    noMatchBody:
      'La versión 0.01 incluye únicamente los cinco primeros versículos de la sura Al-Fatiha. Prueba una referencia (1:1–1:5).',
    ambiguousTitle: 'Coincidencia con varios versículos',
    ambiguousBody: 'Tu búsqueda coincide con más de un versículo disponible. Elige el que buscas:',
    outsideDatasetTitle: 'Fuera del alcance de la versión 0.01',
    outsideDatasetBody:
      'Esta consulta o referencia está fuera de los cinco versículos incluidos de Al-Fatiha. La versión 0.01 no responde preguntas generales ni emite fetuas.',
    malformedTitle: 'Formato de referencia incompleto',
    malformedBody: 'Por favor ingresa una referencia clara de sura y versículo.',
    supportedExamplesLabel: 'Formatos admitidos:',
    supportedExamples: ['1:1', 'sura Al-Fatiha versículo 2', 'الفاتحة ٢', 'Al-Fatiha 5'],
  },
  about: {
    title: 'Acerca de Al-Arqam',
    subtitle: 'Diseño basado en fuentes y límites de la versión 0.01',
    visionTitle: 'Visión a largo plazo',
    visionBody:
      'Al-Arqam busca convertirse en un sistema de conocimiento islámico especializado en el Corán, la Sunna, el Tafsir y el fiqh documentado, basado en recuperación fiel a las fuentes.',
    releaseTitle: 'Alcance de la versión 0.01',
    releaseBody:
      'Esta primera versión establece la interfaz, los 14 idiomas y dialectos, la presentación coránica y la búsqueda local determinista sobre los cinco primeros versículos de Al-Fatiha.',
    approvalTitle: 'Aprobación y procedencia',
    approvalBody:
      'Las 65 versiones en dialectos árabes e idiomas fueron aprobadas por el propietario del proyecto para la versión 0.01 únicamente, sin implicar certificación académica independiente.',
    boundariesTitle: 'Lo que esta versión no hace',
    boundariesItems: [
      'No utiliza IA generativa, LLM ni APIs externas.',
      'No emite fetuas ni responde preguntas religiosas abiertas.',
      'No rastrea usuarios ni transmite consultas.',
    ],
  },
  notFound: {
    title: 'Página no encontrada',
    body: 'La ruta solicitada no está disponible en la versión 0.01.',
    backHome: 'Volver al inicio',
  },
  footer: {
    localOnlyNotice: 'Todas las búsquedas se ejecutan localmente en tu navegador.',
  },
};

export const trDictionary: UiDictionary = {
  brandName: 'Al-Arqam',
  brandSubtitle: 'Kaynak Temelli Kur’an ve Sünnet Bilgisi',
  releaseBadge: 'Sürüm 0.01',
  nav: {
    home: 'Arama ve Keşif',
    verses: 'Beş Ayet',
    about: 'Al-Arqam Hakkında',
    skipToContent: 'Ana içeriğe geç',
    openMenu: 'Menüyü aç',
    closeMenu: 'Menüyü kapat',
    localeSelectorLabel: 'Dil veya lehçe seçin',
    arabicGroupLabel: 'Standart Arapça',
    dialectGroupLabel: 'Arapça Lehçeleri',
    internationalGroupLabel: 'Diller',
  },
  home: {
    heroTitle: 'Kaynak Temelli Kur’an Arama',
    heroDescription:
      'Al-Arqam, Yüce Kur’an ve güvenilir tefsir için sade bir okuma ve arama alanıdır. Sürüm 0.01, Fâtiha suresinin ilk beş ayeti üzerinde deterministik yerel arama sunar.',
    scopeNotice:
      'Sürüm 0.01 kapsamı: Yalnızca Fâtiha suresinin ilk 5 ayeti için yerel arama. Üretken yapay zekâ veya fetva yoktur.',
    searchPlaceholder: 'Referans veya ayet ifadesi girin, örn. 1:1, الفاتحة ٢ veya Fatiha suresi ayet 5',
    searchButton: 'Ara',
    clearButton: 'Temizle',
    examplesHeading: 'Mevcut beş ayet için hızlı örnekler',
    exampleQueries: [
      { ayah: 1, label: 'Fâtiha 1', query: 'Fatiha suresi ayet 1' },
      { ayah: 2, label: 'Fâtiha 2', query: '1:2' },
      { ayah: 3, label: 'Fâtiha 3', query: 'Fatiha 3' },
      { ayah: 4, label: 'Fâtiha 4', query: '1/4' },
      { ayah: 5, label: 'Fâtiha 5', query: 'Fatiha suresi ayet 5' },
    ],
    browseHeading: 'Mevcut beş ayete göz atın',
    browseDescription: 'Tefsirü’l-Müyesser ile tam okuma görünümünü açmak için bir ayet seçin.',
  },
  verse: {
    surahLabel: 'Fâtiha Suresi',
    ayahLabel: 'Ayet',
    referencePrefix: '1:',
    openDetail: 'Ayet sayfasını aç',
    previousAyah: 'Önceki ayet',
    nextAyah: 'Sonraki ayet',
    backToWorkspace: 'Aramaya dön',
    tafsirHeading: 'Tefsirü’l-Müyesser',
    sourceLabelTitle: 'Kaynak',
    sourceName: 'Tefsirü’l-Müyesser (التفسير الميسر)',
    provenanceNote:
      'Arapça metin bu prototip için proje sahibi tarafından sağlanmıştır; kamusal ilmî kullanım öncesinde yetkili baskı ile doğrulanmalıdır.',
    dialectBadge: 'Lehçe uyarlaması',
    dialectNotice: 'Bu metin Arapça kaynağın lehçe uyarlamasıdır.',
  },
  status: {
    sourceOriginalLabel: 'Özgün Arapça Kaynak',
    sourceOriginalNote: 'Sağlandığı şekliyle değiştirilmemiş özgün Arapça metin.',
    ownerApprovedLabel: 'Proje sahibi tarafından onaylandı (Sürüm 0.01)',
    ownerApprovedNote:
      'Bu durum yalnızca Sürüm 0.01 için proje sahibinin onayını belirtir; bağımsız ilmî onay anlamına gelmez.',
    pendingReviewLabel: 'İnceleme bekliyor',
    pendingReviewNote: 'Bu ayet ve dil için çeviri inceleme beklemektedir.',
  },
  emptyStates: {
    noMatchTitle: 'Eşleşen ayet bulunamadı',
    noMatchBody:
      'Sürüm 0.01 yalnızca Fâtiha suresinin ilk beş ayetini içerir. Bir referans (1:1–1:5) deneyin.',
    ambiguousTitle: 'Birden fazla ayet eşleşti',
    ambiguousBody: 'Sorgunuz birden fazla ayetle eşleşti. Lütfen istediğiniz ayeti seçin:',
    outsideDatasetTitle: 'Sürüm 0.01 kapsamı dışında',
    outsideDatasetBody:
      'Bu soru veya referans Fâtiha’nın ilk beş ayeti dışındadır. Sürüm 0.01 genel dinî soruları yanıtlamaz ve fetva vermez.',
    malformedTitle: 'Eksik referans biçimi',
    malformedBody: 'Lütfen açık bir sure ve ayet referansı girin.',
    supportedExamplesLabel: 'Desteklenen biçimler:',
    supportedExamples: ['1:1', 'Fatiha suresi ayet 2', 'الفاتحة ٢', 'Al-Fatiha 5'],
  },
  about: {
    title: 'Al-Arqam Hakkında',
    subtitle: 'Kaynak temelli yaklaşım ve Sürüm 0.01 sınırları',
    visionTitle: 'Uzun Vadeli Vizyon',
    visionBody:
      'Al-Arqam; Kur’an, Sünnet, tefsir ve delilli fıkıh alanlarında kaynak temelli erişim sunan, doğrulanabilir bilgiye dayalı bir İslami bilgi sistemi olmayı hedefler.',
    releaseTitle: 'Sürüm 0.01 Kapsamı',
    releaseBody:
      'Bu ilk sürüm arayüzü, 14 dil ve lehçe deneyimini, Mushaf sunumunu ve Fâtiha’nın ilk beş ayeti üzerinde deterministik yerel aramayı sunar.',
    approvalTitle: 'Onay ve Kaynak Bilgisi',
    approvalBody:
      'Altı Arapça lehçesi ve yedi dildeki 65 çeviri yalnızca Sürüm 0.01 için proje sahibi tarafından onaylanmıştır; bağımsız ilmî tasdik iddiası taşımaz.',
    boundariesTitle: 'Bu Sürümde Neler Yoktur',
    boundariesItems: [
      'Üretken yapay zekâ, LLM veya harici yapay zekâ API’leri yoktur.',
      'Fetva verme veya açık uçlu dinî soru yanıtlama yoktur.',
      'Kullanıcı takibi veya sorgu aktarımı yoktur.',
    ],
  },
  notFound: {
    title: 'Sayfa bulunamadı',
    body: 'İstenen sayfa Sürüm 0.01 içinde mevcut değil.',
    backHome: 'Ana sayfaya dön',
  },
  footer: {
    localOnlyNotice: 'Tüm aramalar tarayıcınızda yerel olarak çalışır.',
  },
};
