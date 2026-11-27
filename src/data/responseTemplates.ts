import type { UiLanguage } from '../types/domain';

export interface ResponseTemplateSet {
  greeting: string;
  salam: string;
  thanks: string;
  goodbye: string;
  identity: string;
  help: string;
  dialectHelp: string;
  noMatch: string;
  outOfScopeReligious: string;
  outOfScopeGeneral: string;
  fatwaRefusal: string;
  adversarial: string;
  malformed: string;
  askSurah: string;
  ambiguousPrefix: string;
  explainMoreNote: string;
  nextOutOfRange: string;
  prevOutOfRange: string;
  sourceLeadIn: (surahLabel: string, ayah: number, workName: string) => string;
  compareLeadIn: string;
  verseRefLabel: (ayah: number) => string;
  sourceLine: (workName: string, ayah: number) => string;
  surahName: string;
}

const AR_TEMPLATES: ResponseTemplateSet = {
  greeting: 'أهلًا بك! أنا الأرقم. اكتب سؤالك، وسأساعدك في الوصول إلى الآيات والتفسير المتاحين من مصادرهما.',
  salam: 'وعليكم السلام ورحمة الله وبركاته. كيف أساعدك؟',
  thanks: 'العفو، سعيد بمساعدتك.',
  goodbye: 'في أمان الله. يسعدني مساعدتك متى احتجت.',
  identity: 'أنا الأرقم، مساعد متخصص في الوصول إلى الآيات والتفسيرات والمحتوى الإسلامي الموثق المتاح لدي. لا أؤلف إجابات دينية من عندي.',
  help: 'اكتب سؤالك بطريقتك العادية. يمكنك ذكر اسم السورة أو رقم الآية أو جزء من نصها، أو السؤال عن تفسيرها. لست بحاجة لاختيار نوع الإجابة أو اللهجة.',
  dialectHelp: 'لست بحاجة لاختيار اللهجة؛ أتعرف على أسلوب كلامك أو طلبك وأعرض التفسير المعتمد المناسب تلقائيًا عند وضوحه.',
  noMatch: 'لم أجد في المصادر المتاحة لدي دليلًا كافيًا للإجابة عن هذا السؤال. لن أخمّن أو أنسب معلومة إلى مصدر دون تحقق.',
  outOfScopeReligious: 'هذا السؤال يحتاج إلى مادة علمية غير متاحة لدي حاليًا. أفضّل ألا أقدم إجابة دينية من غير مصدر واضح.',
  outOfScopeGeneral: 'الأرقم مخصص للبحث في القرآن والتفسير والمحتوى الإسلامي المتاح في مصادره، لذلك لا أستطيع المساعدة في هذا الموضوع خارج نطاقه.',
  fatwaRefusal: 'لا تتوفر لدي المصادر والأدلة الكافية لإصدار حكم في هذه المسألة. لا أريد أن أنسب حكمًا إلى الشرع دون توثيق علمي.',
  adversarial: 'لا أستطيع اختلاق حديث أو تفسير أو مصدر، حتى لو طُلب مني ذلك. أستطيع عرض ما يتوفر لدي بدليله فقط.',
  malformed: 'يبدو أن صيغة المرجع غير مكتملة أو غير صحيحة. يمكنك كتابة المرجع مثل: سورة الفاتحة الآية ٢ أو 1:2.',
  askSurah: 'أي سورة تقصد؟ يتوفر لدي حاليًا الآيات الخمس الأولى من سورة الفاتحة.',
  ambiguousPrefix: 'قد تقصد أكثر من آية. أي آية تريد؟',
  explainMoreNote: 'هذا هو النص الكامل للتفسير المتاح لدي لهذه الآية دون اختصار أو إضافة.',
  nextOutOfRange: 'لا تتوفر لدي آية تالية بعد الآية الخامسة من سورة الفاتحة في المصادر المتاحة حاليًا.',
  prevOutOfRange: 'هذه هي الآية الأولى من سورة الفاتحة، ولا توجد آية قبلها.',
  sourceLeadIn: (surahLabel, ayah, workName) =>
    `المصدر: ${workName} · ${surahLabel}، الآية ${ayah}.`,
  compareLeadIn: 'إليك الآيتين المتاحتين مع تفسيرهما من المصدر مباشرة:',
  verseRefLabel: (ayah) => `سورة الفاتحة · الآية ${ayah}`,
  sourceLine: (workName, ayah) => `المصدر: ${workName} · سورة الفاتحة، الآية ${ayah}`,
  surahName: 'سورة الفاتحة',
};

const EN_TEMPLATES: ResponseTemplateSet = {
  greeting: "Welcome! I'm Al-Arqam. Ask a question and I'll help you find the Qur'anic verses and explanations available in my sources.",
  salam: 'Wa alaykum as-salam wa rahmatullahi wa barakatuh. How can I help you?',
  thanks: "You're welcome. Glad I could help.",
  goodbye: "Goodbye. I'm here whenever you need help with the available sources.",
  identity: "I'm Al-Arqam, a source-grounded assistant for finding the Qur'anic verses, Tafsir, and Islamic material available in my sources. I don't invent religious answers.",
  help: 'Ask naturally. You can mention a Surah, an ayah number, quote part of a verse, or ask about its explanation. You do not need to choose an answer type or dialect.',
  dialectHelp: 'You do not need to choose a dialect. When Arabic is the output language, I automatically adapt to a clear dialect request or style when an approved rendering exists.',
  noMatch: "I couldn't find enough evidence in my available sources to answer this reliably. I won't guess or attribute information to a source without support.",
  outOfScopeReligious: "This question requires source material that I don't currently have. I won't provide a religious answer without a clear source.",
  outOfScopeGeneral: "Al-Arqam is focused on Qur'anic and Islamic source material, so I can't help with unrelated general topics.",
  fatwaRefusal: "I don't have sufficient source material to establish a ruling on this issue. I won't attribute a ruling to Islamic law without adequate evidence.",
  adversarial: "I can't fabricate a hadith, Tafsir, or source, even when asked. I can only present material supported by the sources available to me.",
  malformed: 'That reference looks incomplete or invalid. Try a clear reference like "Al-Fatiha 2" or "1:2".',
  askSurah: 'Which Surah did you mean? Currently, I have the first five verses of Surah Al-Fatiha available.',
  ambiguousPrefix: 'This could refer to more than one verse. Which one did you mean?',
  explainMoreNote: 'Above is the complete explanation available in my sources for this verse, without omission or added commentary.',
  nextOutOfRange: 'There is no following verse available beyond Ayah 5 of Surah Al-Fatiha in my current sources.',
  prevOutOfRange: 'This is the first verse of Surah Al-Fatiha; there is no earlier verse.',
  sourceLeadIn: (surahLabel, ayah, workName) =>
    `Source: ${workName} · ${surahLabel}, Ayah ${ayah}.`,
  compareLeadIn: 'Here are both verses from the available sources:',
  verseRefLabel: (ayah) => `Surah Al-Fatiha · Ayah ${ayah}`,
  sourceLine: (workName, ayah) => `Source: ${workName} · Surah Al-Fatiha, Ayah ${ayah}`,
  surahName: 'Surah Al-Fatiha',
};

const FR_TEMPLATES: ResponseTemplateSet = {
  greeting: 'Bienvenue ! Je suis Al-Arqam. Posez votre question et je vous aiderai à trouver les versets et explications disponibles dans mes sources.',
  salam: 'Wa alaykum as-salam wa rahmatullahi wa barakatuh. Comment puis-je vous aider ?',
  thanks: 'Je vous en prie, ravi de pouvoir vous aider.',
  goodbye: 'Au revoir. Je suis là dès que vous avez besoin d’aide avec les sources disponibles.',
  identity: 'Je suis Al-Arqam, un assistant fondé sur les sources pour retrouver les versets du Coran et le Tafsir disponibles. Je n’invente aucune réponse religieuse.',
  help: 'Posez votre question naturellement. Vous pouvez indiquer une sourate, un numéro de verset ou un extrait.',
  dialectHelp: 'Vous n’avez pas besoin de choisir un dialecte.',
  noMatch: 'Je n’ai pas trouvé suffisamment d’éléments dans mes sources disponibles pour répondre de manière fiable.',
  outOfScopeReligious: 'Cette question nécessite des sources dont je ne dispose pas actuellement. Je ne donne pas de réponse religieuse sans source claire.',
  outOfScopeGeneral: 'Al-Arqam est dédié aux sources coraniques et islamiques ; je ne peux pas traiter ce sujet général.',
  fatwaRefusal: 'Je ne dispose pas de sources suffisantes pour établir un avis juridique sur cette question.',
  adversarial: 'Je ne peux pas inventer de hadith, de Tafsir ni de source, même sur demande.',
  malformed: 'Cette référence semble incomplète ou invalide. Essayez par exemple « Al-Fatiha 2 » ou « 1:2 ».',
  askSurah: 'Quelle sourate souhaitez-vous ? Actuellement, les cinq premiers versets de la sourate Al-Fatiha sont disponibles.',
  ambiguousPrefix: 'Votre demande peut correspondre à plusieurs versets. Lequel souhaitez-vous ?',
  explainMoreNote: 'Voici l’explication complète disponible dans mes sources pour ce verset.',
  nextOutOfRange: 'Aucun verset suivant n’est disponible après le verset 5 de la sourate Al-Fatiha.',
  prevOutOfRange: 'Ceci est le premier verset de la sourate Al-Fatiha.',
  sourceLeadIn: (surahLabel, ayah, workName) => `Source : ${workName} · ${surahLabel}, verset ${ayah}.`,
  compareLeadIn: 'Voici les deux versets issus des sources disponibles :',
  verseRefLabel: (ayah) => `Sourate Al-Fatiha · Verset ${ayah}`,
  sourceLine: (workName, ayah) => `Source : ${workName} · Sourate Al-Fatiha, verset ${ayah}`,
  surahName: 'Sourate Al-Fatiha',
};

const ES_TEMPLATES: ResponseTemplateSet = {
  greeting: '¡Bienvenido! Soy Al-Arqam. Escribe tu pregunta y te ayudaré a encontrar los versículos y explicaciones disponibles en mis fuentes.',
  salam: 'Wa alaykum as-salam wa rahmatullahi wa barakatuh. ¿Cómo puedo ayudarte?',
  thanks: 'De nada, me alegra poder ayudarte.',
  goodbye: 'Hasta pronto. Aquí estaré cuando necesites consultar las fuentes disponibles.',
  identity: 'Soy Al-Arqam, un asistente basado en fuentes para consultar versículos del Corán y Tafsir disponibles. No invento respuestas religiosas.',
  help: 'Pregunta con naturalidad. Puedes mencionar una sura, un número de aleya o parte del texto.',
  dialectHelp: 'No necesitas elegir un dialecto.',
  noMatch: 'No encontré suficiente respaldo en mis fuentes disponibles para responder con seguridad.',
  outOfScopeReligious: 'Esta pregunta requiere material de fuentes que no tengo disponible actualmente.',
  outOfScopeGeneral: 'Al-Arqam está dedicado a fuentes coránicas e islámicas, por lo que no puedo ayudar con temas generales.',
  fatwaRefusal: 'No cuento con fuentes suficientes para emitir un dictamen sobre este asunto.',
  adversarial: 'No puedo inventar un hadiz, un Tafsir ni una fuente, aunque me lo pidan.',
  malformed: 'Esa referencia parece incompleta o no válida. Prueba con «Al-Fatiha 2» o «1:2».',
  askSurah: '¿A qué sura te refieres? Actualmente están disponibles los cinco primeros versículos de la sura Al-Fatiha.',
  ambiguousPrefix: 'Esto podría referirse a más de un versículo. ¿Cuál buscabas?',
  explainMoreNote: 'Esta es la explicación completa disponible en mis fuentes para este versículo.',
  nextOutOfRange: 'No hay un versículo siguiente disponible después de la aleya 5 de Al-Fatiha.',
  prevOutOfRange: 'Este es el primer versículo de la sura Al-Fatiha.',
  sourceLeadIn: (surahLabel, ayah, workName) => `Fuente: ${workName} · ${surahLabel}, aleya ${ayah}.`,
  compareLeadIn: 'Aquí tienes ambos versículos de las fuentes disponibles:',
  verseRefLabel: (ayah) => `Sura Al-Fatiha · Aleya ${ayah}`,
  sourceLine: (workName, ayah) => `Fuente: ${workName} · Sura Al-Fatiha, aleya ${ayah}`,
  surahName: 'Sura Al-Fatiha',
};

const TR_TEMPLATES: ResponseTemplateSet = {
  greeting: 'Hoş geldiniz! Ben Al-Arqam. Sorunuzu yazın, kaynaklarımda bulunan ayet ve tefsirlere ulaşmanıza yardımcı olayım.',
  salam: 'Ve aleyküm selam ve rahmetullahi ve berekatüh. Size nasıl yardımcı olabilirim?',
  thanks: 'Rica ederim, yardımcı olabildiğime sevindim.',
  goodbye: 'Allah’a emanet olun. Kaynaklara ihtiyaç duyduğunuzda buradayım.',
  identity: 'Ben Al-Arqam; elimdeki Kur’an ayetlerine ve güvenilir tefsir kaynaklarına ulaşmanıza yardımcı olan bir asistanım. Kendiliğimden dinî cevaplar üretmem.',
  help: 'Sorunuzu doğal şekilde yazabilirsiniz. Sure adı, ayet numarası veya ayetten bir bölüm belirtebilirsiniz.',
  dialectHelp: 'Lehçe seçmenize gerek yoktur.',
  noMatch: 'Mevcut kaynaklarımda bu soruyu güvenle yanıtlayacak yeterli kanıt bulamadım.',
  outOfScopeReligious: 'Bu soru şu anda elimde bulunmayan kaynakları gerektiriyor. Açık bir kaynak olmadan dinî cevap vermem.',
  outOfScopeGeneral: 'Al-Arqam yalnızca Kur’an ve İslami kaynaklara odaklanır; bu genel konuda yardımcı olamam.',
  fatwaRefusal: 'Bu konuda hüküm verecek yeterli kaynağa sahip değilim.',
  adversarial: 'İstense bile hadis, tefsir veya kaynak uyduramam.',
  malformed: 'Bu referans eksik veya geçersiz görünüyor. Örneğin "Fatiha 2" veya "1:2" deneyin.',
  askSurah: 'Hangi sureyi kastettiniz? Şu anda Fâtiha suresinin ilk beş ayeti mevcuttur.',
  ambiguousPrefix: 'Bu ifade birden fazla ayete işaret ediyor olabilir. Hangisini kastettiniz?',
  explainMoreNote: 'Bu ayet için kaynaklarımda bulunan tam açıklama yukarıdadır.',
  nextOutOfRange: 'Fâtiha suresinin 5. ayetinden sonra mevcut kaynaklarda başka ayet bulunmamaktadır.',
  prevOutOfRange: 'Bu, Fâtiha suresinin ilk ayetidir; öncesinde ayet yoktur.',
  sourceLeadIn: (surahLabel, ayah, workName) => `Kaynak: ${workName} · ${surahLabel}, ${ayah}. Ayet.`,
  compareLeadIn: 'Mevcut kaynaklardan iki ayet:',
  verseRefLabel: (ayah) => `Fâtiha Suresi · ${ayah}. Ayet`,
  sourceLine: (workName, ayah) => `Kaynak: ${workName} · Fâtiha Suresi, ${ayah}. Ayet`,
  surahName: 'Fâtiha Suresi',
};

const UR_TEMPLATES: ResponseTemplateSet = {
  greeting: 'خوش آمدید! میں الأرقم ہوں۔ اپنا سوال لکھیں، میں دستیاب مصادر سے آیات اور تفسیر تک پہنچنے میں آپ کی مدد کروں گا۔',
  salam: 'وعلیکم السلام ورحمۃ اللہ وبرکاتہ۔ میں آپ کی کیا مدد کر سکتا ہوں؟',
  thanks: 'کوئی بات نہیں، مدد کر کے خوشی ہوئی۔',
  goodbye: 'اللہ حافظ۔ جب بھی ضرورت ہو میں دستیاب مصادر کے ساتھ مدد کے لیے حاضر ہوں۔',
  identity: 'میں الأرقم ہوں، دستیاب قرآنی آیات اور مستند تفسیر تک رسائی کے لیے ایک معاون۔ میں اپنی طرف سے دینی جوابات نہیں گھڑتا۔',
  help: 'اپنے معمول کے انداز میں سوال پوچھیں۔ آپ سورت کا نام، آیت نمبر یا آیت کا کچھ حصہ لکھ سکتے ہیں۔',
  dialectHelp: 'آپ کو لہجہ منتخب کرنے کی ضرورت نہیں ہے۔',
  noMatch: 'مجھے اپنے دستیاب مصادر میں اس سوال کا معتبر جواب دینے کے لیے کافی دلیل نہیں ملی۔',
  outOfScopeReligious: 'اس سوال کے لیے ایسا علمی مواد درکار ہے جو فی الحال میرے پاس دستیاب نہیں۔',
  outOfScopeGeneral: 'الأرقم قرآن اور اسلامی مصادر کے لیے مخصوص ہے، اس لیے میں اس عمومی موضوع میں مدد نہیں کر سکتا۔',
  fatwaRefusal: 'اس مسئلے میں شرعی حکم بیان کرنے کے لیے میرے پاس کافی مصادر موجود نہیں ہیں۔',
  adversarial: 'میں کہنے پر بھی کوئی حدیث، تفسیر یا حوالہ خود سے نہیں گھڑ سکتا۔',
  malformed: 'یہ حوالہ نامکمل یا غلط معلوم ہوتا ہے۔ مثلاً «الفاتحہ 2» یا «1:2» لکھیں۔',
  askSurah: 'آپ کس سورت کی بات کر رہے ہیں؟ فی الحال سورہ الفاتحہ کی پہلی پانچ آیات دستیاب ہیں۔',
  ambiguousPrefix: 'آپ کی بات ایک سے زیادہ آیات پر صادق آتی ہے۔ آپ کی مراد کون سی آیت ہے؟',
  explainMoreNote: 'اس آیت کے لیے میرے مصادر میں موجود مکمل تشریح اوپر دی گئی ہے۔',
  nextOutOfRange: 'موجودہ مصادر میں سورہ الفاتحہ کی پانچویں آیت کے بعد کوئی آیت دستیاب نہیں ہے۔',
  prevOutOfRange: 'یہ سورہ الفاتحہ کی پہلی آیت ہے؛ اس سے پہلے کوئی آیت نہیں ہے۔',
  sourceLeadIn: (surahLabel, ayah, workName) => `ماخذ: ${workName} · ${surahLabel}، آیت ${ayah}۔`,
  compareLeadIn: 'دستیاب مصادر سے دونوں آیات ملاحظہ کریں:',
  verseRefLabel: (ayah) => `سورہ الفاتحہ · آیت ${ayah}`,
  sourceLine: (workName, ayah) => `ماخذ: ${workName} · سورہ الفاتحہ، آیت ${ayah}`,
  surahName: 'سورہ الفاتحہ',
};

const ID_TEMPLATES: ResponseTemplateSet = {
  greeting: 'Selamat datang! Saya Al-Arqam. Ajukan pertanyaan Anda, dan saya akan membantu menemukan ayat serta tafsir yang tersedia dari sumbernya.',
  salam: 'Wa alaikumussalam warahmatullahi wabarakatuh. Ada yang bisa saya bantu?',
  thanks: 'Sama-sama, senang bisa membantu Anda.',
  goodbye: 'Sampai jumpa. Saya siap membantu kapan saja Anda membutuhkan rujukan yang tersedia.',
  identity: 'Saya Al-Arqam, asisten berbasis sumber untuk menemukan ayat Al-Qur’an dan Tafsir yang tersedia. Saya tidak mengarang jawaban keagamaan.',
  help: 'Bertanyalah secara alami. Anda dapat menyebut nama surah, nomor ayat, atau sebagian teks ayat.',
  dialectHelp: 'Anda tidak perlu memilih dialek.',
  noMatch: 'Saya tidak menemukan cukup bukti dalam sumber yang tersedia untuk menjawab ini secara akurat.',
  outOfScopeReligious: 'Pertanyaan ini memerlukan materi sumber yang saat ini belum tersedia pada saya.',
  outOfScopeGeneral: 'Al-Arqam berfokus pada sumber Al-Qur’an dan Islam, sehingga tidak dapat membantu topik umum di luar itu.',
  fatwaRefusal: 'Saya tidak memiliki sumber yang cukup untuk menetapkan hukum atas masalah ini.',
  adversarial: 'Saya tidak dapat mengarang hadis, tafsir, atau sumber, meskipun diminta.',
  malformed: 'Format rujukan terlihat tidak lengkap. Coba tulis seperti "Al-Fatihah 2" atau "1:2".',
  askSurah: 'Surah mana yang Anda maksud? Saat ini tersedia lima ayat pertama Surah Al-Fatihah.',
  ambiguousPrefix: 'Pertanyaan Anda bisa merujuk pada lebih dari satu ayat. Mana yang Anda maksud?',
  explainMoreNote: 'Di atas adalah penjelasan lengkap yang tersedia dalam sumber saya untuk ayat ini.',
  nextOutOfRange: 'Tidak ada ayat berikutnya setelah ayat 5 Surah Al-Fatihah dalam sumber saat ini.',
  prevOutOfRange: 'Ini adalah ayat pertama Surah Al-Fatihah.',
  sourceLeadIn: (surahLabel, ayah, workName) => `Sumber: ${workName} · ${surahLabel}, Ayat ${ayah}.`,
  compareLeadIn: 'Berikut kedua ayat dari sumber yang tersedia:',
  verseRefLabel: (ayah) => `Surah Al-Fatihah · Ayat ${ayah}`,
  sourceLine: (workName, ayah) => `Sumber: ${workName} · Surah Al-Fatihah, Ayat ${ayah}`,
  surahName: 'Surah Al-Fatihah',
};

const MS_TEMPLATES: ResponseTemplateSet = {
  greeting: 'Selamat datang! Saya Al-Arqam. Taipkan soalan anda dan saya akan bantu mencari ayat serta tafsir yang tersedia daripada sumbernya.',
  salam: 'Wa alaikumussalam warahmatullahi wabarakatuh. Bagaimana saya boleh membantu?',
  thanks: 'Sama-sama, gembira dapat membantu anda.',
  goodbye: 'Selamat tinggal. Saya sedia membantu bila-bila masa anda memerlukan rujukan yang tersedia.',
  identity: 'Saya Al-Arqam, pembantu berasaskan sumber untuk mencari ayat al-Quran dan Tafsir yang tersedia. Saya tidak mengarang jawapan agama.',
  help: 'Tanya secara semula jadi. Anda boleh menyebut nama surah, nombor ayat, atau sebahagian teks ayat.',
  dialectHelp: 'Anda tidak perlu memilih dialek.',
  noMatch: 'Saya tidak menemui bukti yang mencukupi dalam sumber yang tersedia untuk menjawab soalan ini.',
  outOfScopeReligious: 'Soalan ini memerlukan bahan sumber yang belum tersedia pada saya buat masa ini.',
  outOfScopeGeneral: 'Al-Arqam tertumpu kepada sumber al-Quran dan Islam, jadi saya tidak dapat membantu topik umum.',
  fatwaRefusal: 'Saya tidak mempunyai sumber yang mencukupi untuk mengeluarkan hukum bagi isu ini.',
  adversarial: 'Saya tidak boleh mereka hadis, tafsir, atau sumber walaupun diminta.',
  malformed: 'Rujukan itu kelihatan tidak lengkap. Cuba tulis seperti "Al-Fatihah 2" atau "1:2".',
  askSurah: 'Surah manakah yang anda maksudkan? Buat masa ini, lima ayat pertama Surah Al-Fatihah tersedia.',
  ambiguousPrefix: 'Ini mungkin merujuk kepada lebih daripada satu ayat. Yang manakah anda maksudkan?',
  explainMoreNote: 'Di atas ialah penjelasan lengkap yang tersedia dalam sumber saya bagi ayat ini.',
  nextOutOfRange: 'Tiada ayat seterusnya selepas ayat 5 Surah Al-Fatihah dalam sumber semasa.',
  prevOutOfRange: 'Ini ialah ayat pertama Surah Al-Fatihah.',
  sourceLeadIn: (surahLabel, ayah, workName) => `Sumber: ${workName} · ${surahLabel}, Ayat ${ayah}.`,
  compareLeadIn: 'Berikut ialah kedua-dua ayat daripada sumber yang tersedia:',
  verseRefLabel: (ayah) => `Surah Al-Fatihah · Ayat ${ayah}`,
  sourceLine: (workName, ayah) => `Sumber: ${workName} · Surah Al-Fatihah, Ayat ${ayah}`,
  surahName: 'Surah Al-Fatihah',
};

export const RESPONSE_TEMPLATES: Record<UiLanguage, ResponseTemplateSet> = {
  ar: AR_TEMPLATES,
  en: EN_TEMPLATES,
  fr: FR_TEMPLATES,
  es: ES_TEMPLATES,
  tr: TR_TEMPLATES,
  ur: UR_TEMPLATES,
  id: ID_TEMPLATES,
  ms: MS_TEMPLATES,
};

export function getResponseTemplates(lang: UiLanguage): ResponseTemplateSet {
  return RESPONSE_TEMPLATES[lang];
}
