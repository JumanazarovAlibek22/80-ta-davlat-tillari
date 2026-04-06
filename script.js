        // Tillar va alifbolar ma'lumotlar bazasi
        const languagesData = [
            // Lotin alifbosi ishlatadigan tillar
            { name: "Ingliz tili", country: "Buyuk Britaniya, AQSh, Avstraliya, Kanada", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Ispan tili", country: "Ispaniya, Meksika, Argentina, Kolumbiya", script: "Lotin", scriptDesc: "Lotin alifbosi + Ñ (27 harf)", alphabet: "A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z" },
            { name: "Fransuz tili", country: "Fransiya, Kanada (Kvebek), Belgiya, Shveysariya", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf + diakritik belgilar)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z (é, è, ê, ë, ç, â, etc.)" },
            { name: "Nemis tili", country: "Germaniya, Avstriya, Shveysariya", script: "Lotin", scriptDesc: "Lotin alifbosi + Ä, Ö, Ü, ß", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß" },
            { name: "Italyan tili", country: "Italiya, Shveysariya", script: "Lotin", scriptDesc: "Lotin alifbosi (21 harf - J, K, W, X, Y faqat o'zlashmalarda)", alphabet: "A B C D E F G H I L M N O P Q R S T U V Z" },
            { name: "Portugal tili", country: "Portugaliya, Braziliya, Angola", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf + diakritik belgilar)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Niderland tili", country: "Niderlandiya, Belgiya", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Shved tili", country: "Shvetsiya, Finlyandiya", script: "Lotin", scriptDesc: "Lotin alifbosi + Å, Ä, Ö", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Å Ä Ö" },
            { name: "Daniya tili", country: "Daniya", script: "Lotin", scriptDesc: "Lotin alifbosi + Æ, Ø, Å", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Æ Ø Å" },
            { name: "Norveg tili", country: "Norvegiya", script: "Lotin", scriptDesc: "Lotin alifbosi + Æ, Ø, Å", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Æ Ø Å" },
            { name: "Fin tili", country: "Finlyandiya", script: "Lotin", scriptDesc: "Lotin alifbosi + Å, Ä, Ö", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Å Ä Ö" },
            { name: "Polyak tili", country: "Polsha", script: "Lotin", scriptDesc: "Lotin alifbosi (32 harf)", alphabet: "A Ą B C Ć D E Ę F G H I J K L Ł M N Ń O Ó P Q R S Ś T U V W X Y Z Ź Ż" },
            { name: "Chex tili", country: "Chexiya", script: "Lotin", scriptDesc: "Lotin alifbosi + diakritik belgilar", alphabet: "A Á B C Č D Ď E É Ě F G H Ch I Í J K L M N Ň O Ó P Q R Ř S Š T Ť U Ú Ů V W X Y Ý Z Ž" },
            { name: "Venger tili", country: "Vengriya", script: "Lotin", scriptDesc: "Lotin alifbosi (44 harf)", alphabet: "A Á B C Cs D Dz Dzs E É F G Gy H I Í J K L Ly M N Ny O Ó Ö Ő P Q R S Sz T Ty U Ú Ü Ű V W X Y Z Zs" },
            { name: "Rumin tili", country: "Ruminiya", script: "Lotin", scriptDesc: "Lotin alifbosi (31 harf)", alphabet: "A Ă Â B C D E F G H I Î J K L M N O P Q R S Ș T Ț U V W X Y Z" },
            { name: "Turk tili", country: "Turkiya, Kipr", script: "Lotin", scriptDesc: "Lotin alifbosi (29 harf)", alphabet: "A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z" },
            { name: "O'zbek tili", country: "O'zbekiston", script: "Lotin", scriptDesc: "Lotin alifbosi (29 harf)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Oʻ Gʻ Sh Ch" },
            { name: "Indonez tili", country: "Indoneziya", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Malay tili", country: "Malayziya, Bruney", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Suaxili tili", country: "Tanzaniya, Keniya, Uganda", script: "Lotin", scriptDesc: "Lotin alifbosi (24 harf - Q va X yo'q)", alphabet: "A B C D E F G H I J K L M N O P R S T U V W Y Z" },
            { name: "Xausa tili", country: "Nigeriya, Niger", script: "Lotin", scriptDesc: "Lotin alifbosi (Boko alifbosi)", alphabet: "A B Ɓ C D Ɗ E F G H I J K Ƙ L M N O R S T U V W Y Z" },
            { name: "Yoruba tili", country: "Nigeriya", script: "Lotin", scriptDesc: "Lotin alifbosi + diakritik belgilar", alphabet: "A B D E Ẹ F G Gb H I J K L M N O Ọ P R S Ṣ T U W Y" },
            { name: "Igbo tili", country: "Nigeriya", script: "Lotin", scriptDesc: "Lotin alifbosi", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Filippin tili (Tagalog)", country: "Filippin", script: "Lotin", scriptDesc: "Lotin alifbosi (28 harf)", alphabet: "A B C D E F G H I J K L M N Ñ Ng O P Q R S T U V W X Y Z" },
            { name: "Vyetnam tili", country: "Vyetnam", script: "Lotin", scriptDesc: "Lotin alifbosi + diakritik belgilar", alphabet: "A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y" },
            
            // Kirill alifbosi ishlatadigan tillar
            { name: "Rus tili", country: "Rossiya, Belarus, Qozogʻiston", script: "Kirill", scriptDesc: "Rus Kirill alifbosi (33 harf)", alphabet: "А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я" },
            { name: "Ukrain tili", country: "Ukraina", script: "Kirill", scriptDesc: "Ukrain Kirill alifbosi (33 harf)", alphabet: "А Б В Г Ґ Д Е Є Ж З И І Ї Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ь Ю Я" },
            { name: "Belarus tili", country: "Belarus", script: "Kirill", scriptDesc: "Belarus Kirill alifbosi (32 harf)", alphabet: "А Б В Г Д Е Ё Ж З І Й К Л М Н О П Р С Т У Ў Ф Х Ц Ч Ш Ы Ь Э Ю Я" },
            { name: "Serb tili", country: "Serbiya", script: "Kirill/Lotin", scriptDesc: "Serb Kirill alifbosi (30 harf)", alphabet: "А Б В Г Д Ђ Е Ж З И Ј К Л Љ М Н Њ О П Р С Т Ћ У Ф Х Ц Ч Џ Ш" },
            { name: "Bolgari tili", country: "Bolgariya", script: "Kirill", scriptDesc: "Bolgari Kirill alifbosi (30 harf)", alphabet: "А Б В Г Д Е Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ь Ю Я" },
            { name: "Makedon tili", country: "Shimoliy Makedoniya", script: "Kirill", scriptDesc: "Makedon Kirill alifbosi (31 harf)", alphabet: "А Б В Г Д Ѓ Е Ж З Ѕ И Ј К Л Љ М Н Њ О П Р С Т Ќ У Ф Х Ц Ч Џ Ш" },
            { name: "Qozoq tili", country: "Qozogʻiston", script: "Kirill/Lotin", scriptDesc: "Qozoq Kirill alifbosi (42 harf)", alphabet: "А Ә Б В Г Ғ Д Е Ё Ж З И Й К Қ Л М Н Ң О Ө П Р С Т У Ұ Ү Ф Х Һ Ц Ч Ш Щ Ъ Ы І Ь Э Ю Я" },
            { name: "Qirgʻiz tili", country: "Qirgʻiziston", script: "Kirill", scriptDesc: "Qirgʻiz Kirill alifbosi (36 harf)", alphabet: "А Б В Г Д Е Ё Ж З И Й К Л М Н Ң О Ө П Р С Т У Ү Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я" },
            { name: "Tojik tili", country: "Tojikiston", script: "Kirill", scriptDesc: "Tojik Kirill alifbosi (35 harf)", alphabet: "А Б В Г Ғ Д Е Ё Ж З И Ӣ Й К Қ Л М Н О П Р С Т У Ӯ Ф Х Ҳ Ч Ҷ Ш Ъ Э Ю Я" },
            { name: "Mongol tili", country: "Mongoliya", script: "Kirill", scriptDesc: "Mongol Kirill alifbosi (35 harf)", alphabet: "А Б В Г Д Е Ё Ж З И Й К Л М Н О Ө П Р С Т У Ү Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я" },
            
            // Arab yozuvi ishlatadigan tillar
            { name: "Arab tili", country: "Saudiya Arabistoni, Misr, Iroq, Jazoir va boshqalar", script: "Arab", scriptDesc: "Arab yozuvi (28 harf, oʻngdan chapga)", alphabet: "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي" },
            { name: "Fors tili", country: "Eron, Afgʻoniston, Tojikiston", script: "Arab", scriptDesc: "Fors-Arab yozuvi (32 harf)", alphabet: "ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی" },
            { name: "Pashtu tili", country: "Afgʻoniston, Pokiston", script: "Arab", scriptDesc: "Pashtu-Arab yozuvi (44 harf)", alphabet: "ا ب پ ت ټ ث ج ځ چ څ ح خ د ډ ذ ر ړ ز ژ ږ س ش ښ ص ض ط ظ ع غ ف ق ک ګ ل م ن ڼ و ه ي ې ى" },
            { name: "Urdu tili", country: "Pokiston, Hindiston", script: "Arab", scriptDesc: "Urdu-Arab yozuvi (38 harf)", alphabet: "ا ب پ ت ٹ ث ج چ ح خ د ڈ ذ ر ڑ ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ہ ھ ء ی ے" },
            { name: "Uygʻur tili", country: "Xitoy (Shinjon)", script: "Arab", scriptDesc: "Uygʻur-Arab yozuvi (32 harf)", alphabet: "ا ب پ ت ج چ خ د ر ز ژ س ش غ ف ق ك گ ڭ ل م ن ھ و ۇ ۆ ۈ ۋ ې ى ي" },
            { name: "Kurd tili (Sorani)", country: "Iroq, Eron", script: "Arab", scriptDesc: "Kurd-Arab yozuvi", alphabet: "ا ب پ ت ج چ ح خ د ر ڕ ز ژ س ش ع غ ف ڤ ق ك گ ل ڵ م ن ھ و ۆ ێ ي" },
            
            // Devanagari yozuvi ishlatadigan tillar
            { name: "Hindi tili", country: "Hindiston", script: "Devanagari", scriptDesc: "Devanagari yozuvi (47 belgi)", alphabet: "अ आ इ ई उ ऊ ऋ ए ऐ ओ औ क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह" },
            { name: "Marathi tili", country: "Hindiston", script: "Devanagari", scriptDesc: "Marathi Devanagari yozuvi", alphabet: "अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह ळ" },
            { name: "Nepal tili", country: "Nepal", script: "Devanagari", scriptDesc: "Nepal Devanagari yozuvi", alphabet: "अ आ इ ई उ ऊ ऋ ए ऐ ओ औ क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह क्ष त्र ज्ञ" },
            { name: "Sanskrit tili", country: "Hindiston (klassik)", script: "Devanagari", scriptDesc: "Sanskrit Devanagari yozuvi", alphabet: "अ आ इ ई उ ऊ ऋ ॠ ऌ ॡ ए ऐ ओ औ क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह" },
            
            // Xitoy yozuvi ishlatadigan tillar
            { name: "Xitoy tili (Mandarin)", country: "Xitoy, Tayvan, Singapur", script: "Xitoy yozuvi", scriptDesc: "Xitoy yozuvi (50,000+ belgi, 3500 tasi kundalik)", alphabet: "没有字母表 - 语标文字 (Minglab belgilar: 人, 山, 水, 火, 日, 月, 大, 小, 我, 你, 他, 她, 它, 们, 的, 了, 是, 不, 有, 无...)" },
            { name: "Yapon tili", country: "Yaponiya", script: "Xitoy yozuvi + Kana", scriptDesc: "Kanji (Xitoy belgilari) + Hiragana + Katakana", alphabet: "ひらがな: あいうえおかきくけこ... | カタカナ: アイウエオカキクケコ... | 漢字: 数千の文字" },
            { name: "Koreys tili", country: "Janubiy Koreya, Shimoliy Koreya", script: "Xitoy yozuvi (Hangul bilan)", scriptDesc: "Hangul (asosiy) + Hanja (Xitoy belgilari)", alphabet: "Hangul: ㄱ ㄲ ㄴ ㄷ ㄸ ㄹ ㅁ ㅂ ㅃ ㅅ ㅆ ㅇ ㅈ ㅉ ㅊ ㅋ ㅌ ㅍ ㅎ + ㅏ ㅐ ㅑ ㅒ ㅓ ㅔ ㅕ ㅖ ㅗ ㅘ ㅙ ㅚ ㅛ ㅜ ㅝ ㅞ ㅟ ㅠ ㅡ ㅢ ㅣ" },
            
            // Boshqa yozuv tizimlari
            { name: "Bengal tili", country: "Bangladesh, Hindiston", script: "Boshqa", scriptDesc: "Bengal yozuvi (50 belgi)", alphabet: "অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ ড় ঢ় য় ৎ" },
            { name: "Tamil tili", country: "Hindiston, Shri-Lanka", script: "Boshqa", scriptDesc: "Tamil yozuvi (31 belgi)", alphabet: "அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன" },
            { name: "Telugu tili", country: "Hindiston", script: "Boshqa", scriptDesc: "Telugu yozuvi (60 belgi)", alphabet: "అ ఆ ఇ ఈ ఉ ఊ ఋ ౠ ఌ ౡ ఎ ఏ ఐ ఒ ఓ ఔ క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ ట ఠ డ ఢ ణ త థ ద ధ న ప ఫ బ భ మ య ర ల వ శ ష స హ ళ క్ష జ్ఞ" },
            { name: "Gujarati tili", country: "Hindiston", script: "Boshqa", scriptDesc: "Gujarati yozuvi", alphabet: "અ આ ઇ ઈ ઉ ઊ ઋ એ ઐ ઓ ઔ ક ખ ગ ઘ ઙ ચ છ જ ઝ ઞ ટ ઠ ડ ઢ ણ ત થ દ ધ ન પ ફ બ ભ મ ય ર લ વ શ ષ સ હ ળ" },
            { name: "Punjabi tili (Gurmukhi)", country: "Hindiston, Pokiston", script: "Boshqa", scriptDesc: "Gurmukhi yozuvi (35 harf)", alphabet: "ੳ ਅ ੲ ਸ ਹ ਕ ਖ ਗ ਘ ਙ ਚ ਛ ਜ ਝ ਞ ਟ ਠ ਡ ਢ ਣ ਤ ਥ ਦ ਧ ਨ ਪ ਫ ਬ ਭ ਮ ਯ ਰ ਲ ਵ ੜ" },
            { name: "Kannada tili", country: "Hindiston", script: "Boshqa", scriptDesc: "Kannada yozuvi", alphabet: "ಅ ಆ ಇ ಈ ಉ ಊ ಋ ೠ ಎ ಏ ಐ ಒ ಓ ಔ ಕ ಖ ಗ ಘ ಙ ಚ ಛ ಜ ಝ ಞ ಟ ಠ ಡ ಢ ಣ ತ ಥ ದ ಧ ನ ಪ ಫ ಬ ಭ ಮ ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ" },
            { name: "Malayalam tili", country: "Hindiston", script: "Boshqa", scriptDesc: "Malayalam yozuvi", alphabet: "അ ആ ഇ ഈ ഉ ഊ ഋ ൠ ഌ ൡ എ ഏ ഐ ഒ ഓ ഔ ക ഖ ഗ ഘ ങ ച ഛ ജ ഝ ഞ ട ഠ ഡ ഢ ണ ത ഥ ദ ധ ന പ ഫ ബ ഭ മ യ ര ല വ ശ ഷ സ ഹ ള ഴ റ" },
            { name: "Tibet tili", country: "Xitoy (Tibet)", script: "Boshqa", scriptDesc: "Tibet yozuvi", alphabet: "ཀ ཁ ག ང ཅ ཆ ཇ ཉ ཏ ཐ ད ན པ ཕ བ མ ཙ ཚ ཛ ཝ ཞ ཟ འ ཡ ར ལ ཤ ས ཧ ཨ" },
            { name: "Myanma tili (Birma)", country: "Myanma", script: "Boshqa", scriptDesc: "Myanma yozuvi", alphabet: "ကခဂဃငစဆဇဈဉညဋဌဍဎဏတထဒဓနပဖဗဘမယရလဝသဟဠအ" },
            { name: "Tay tili", country: "Tayland", script: "Boshqa", scriptDesc: "Tay yozuvi (44 undosh, 32 unli)", alphabet: "ก ข ฃ ค ฅ ฆ ง จ ฉ ช ซ ฌ ญ ฎ ฏ ฐ ฑ ฒ ณ ด ต ถ ท ธ น บ ป ผ ฝ พ ฟ ภ ม ย ร ฤ ล ฦ ว ศ ษ ส ห ฬ อ ฮ" },
            { name: "Lao tili", country: "Laos", script: "Boshqa", scriptDesc: "Lao yozuvi", alphabet: "ກ ຂ ຄ ງ ຈ ສ ຊ ຍ ດ ຕ ຖ ທ ນ ບ ປ ຜ ຝ ພ ຟ ມ ຢ ຣ ລ ວ ຫ ອ ຮ" },
            { name: "Xmer tili", country: "Kambodja", script: "Boshqa", scriptDesc: "Xmer yozuvi", alphabet: "ក ខ គ ឃ ង ច ឆ ជ ឈ ញ ដ ឋ ឌ ឍ ណ ត ថ ទ ធ ន ប ផ ព ភ ម យ រ ល វ ស ហ ឡ អ" },
            { name: "Georgian tili", country: "Gruziya", script: "Boshqa", scriptDesc: "Mxedruli (Georgian yozuvi)", alphabet: "ა ბ გ დ ე ვ ზ თ ი კ ლ მ ნ ო პ ჟ რ ს ტ უ ფ ქ ღ ყ შ ჩ ც ძ წ ჭ ხ ჯ ჰ" },
            { name: "Arman tili", country: "Armaniston", script: "Boshqa", scriptDesc: "Arman yozuvi (39 harf)", alphabet: "Ա Բ Գ Դ Ե Զ Է Ը Թ Ժ Ի Լ Խ Ծ Կ Հ Ձ Ղ Ճ Մ Յ Ն Շ Ո Չ Պ Ջ Ռ Ս Վ Տ Ր Ց Ւ Փ Ք Օ Ֆ" },
            { name: "Yunon tili", country: "Gretsiya, Kipr", script: "Boshqa", scriptDesc: "Yunon alifbosi (24 harf)", alphabet: "Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω" },
            { name: "Ivrit tili", country: "Isroil", script: "Boshqa", scriptDesc: "Ivrit yozuvi (22 harf, oʻngdan chapga)", alphabet: "א ב ג ד ה ו ז ח ט י כ ל מ נ ס ע פ צ ק ר ש ת" },
            { name: "Amar tili", country: "Efiopiya", script: "Boshqa", scriptDesc: "Ge'ez yozuvi (Fidel)", alphabet: "ሀ ሁ ሂ ሃ ሄ ህ ሆ ለ ሉ ሊ ላ ሌ ል ሎ ሏ ሐ ሑ ሒ ሓ ሔ ሕ ሖ ሗ መ ሙ ሚ ማ ሜ ም ሞ ሟ ሠ ሡ ሢ ሣ ሤ ሥ ሦ ሧ ረ ሩ ሪ ራ ሬ ር ሮ ሯ ሰ ሱ ሲ ሳ ሴ ስ ሶ ሷ ሸ ሹ ሺ ሻ ሼ ሽ ሾ ሿ ቀ ቁ ቂ ቃ ቄ ቅ ቆ ቇ በ ቡ ቢ ባ ቤ ብ ቦ ቧ ቨ ቩ ቪ ቫ ቬ ቭ ቮ ቯ ተ ቱ ቲ ታ ቴ ት ቶ ቷ ቸ ቹ ቺ ቻ ቼ ች ቾ ቿ ኀ ኁ ኂ ኃ ኄ ኅ ኆ ኇ ኈ ኉ ኊ ኋ ኌ ኍ ነ ኑ ኒ ና ኔ ን ኖ ኗ ኘ ኙ ኚ ኛ ኜ ኝ ኞ ኟ አ ኡ ኢ ኣ ኤ እ ኦ ኧ ከ ኩ ኪ ካ ኬ ክ ኮ ኯ ኰ ኱ ኲ ኳ ኴ ኵ ኸ ኹ ኺ ኻ ኼ ኽ ኾ ወ ዉ ዊ ዋ ዌ ው ዎ ዏ ዐ ዑ ዒ ዓ ዔ ዕ ዖ ዘ ዙ ዚ ዛ ዜ ዝ ዞ ዟ ዠ ዡ ዢ ዣ ዤ ዥ ዦ ዧ የ ዩ ዪ ያ ዬ ይ ዮ ዯ ደ ዱ ዲ ዳ ዴ ድ ዶ ዷ ዸ ዹ ዺ ዻ ዼ ዽ ዾ ዿ ጀ ጁ ጂ ጃ ጄ ጅ ጆ ጇ ገ ጉ ጊ ጋ ጌ ግ ጎ ጏ ጐ ጑ ጒ ጓ ጔ ጕ ጠ ጡ ጢ ጣ ጤ ጥ ጦ ጧ ጨ ጩ ጪ ጫ ጬ ጭ ጮ ጯ ጰ ጱ ጲ ጳ ጴ ጵ ጶ ጷ ጸ ጹ ጺ ጻ ጼ ጽ ጾ ጿ ፀ ፁ ፂ ፃ ፄ ፅ ፆ ፇ ፈ ፉ ፊ ፋ ፌ ፍ ፎ ፏ ፐ ፑ ፒ ፓ ፔ ፕ ፖ ፗ" },
            { name: "Somali tili", country: "Somali", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Zulu tili", country: "Janubiy Afrika", script: "Lotin", scriptDesc: "Lotin alifbosi (26 harf)", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" },
            { name: "Kosa tili", country: "Janubiy Afrika", script: "Lotin", scriptDesc: "Lotin alifbosi + click undoshlari", alphabet: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z" }
        ];

        let currentFilter = "all";
        let searchTerm = "";

        function renderLanguages() {
            let filtered = languagesData.filter(lang => {
                // Filter by script
                if (currentFilter !== "all" && lang.script !== currentFilter) {
                    return false;
                }
                // Filter by search
                if (searchTerm) {
                    const term = searchTerm.toLowerCase();
                    return lang.name.toLowerCase().includes(term) ||
                           lang.country.toLowerCase().includes(term) ||
                           lang.script.toLowerCase().includes(term) ||
                           (lang.alphabet && lang.alphabet.toLowerCase().includes(term));
                }
                return true;
            });

            // Update stats
            document.getElementById("totalCount").innerText = filtered.length;
            const uniqueScripts = new Set(languagesData.map(l => l.script));
            document.getElementById("scriptCount").innerText = uniqueScripts.size;
            const uniqueCountries = new Set();
            languagesData.forEach(l => {
                l.country.split(", ").forEach(c => uniqueCountries.add(c));
            });
            document.getElementById("countryCount").innerText = uniqueCountries.size;

            const grid = document.getElementById("languagesGrid");
            if (filtered.length === 0) {
                grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px; background: white; border-radius: 15px;">Hech qanday til topilmadi. 😢</div>';
                return;
            }

            grid.innerHTML = filtered.map(lang => `
                <div class="language-card">
                    <div class="card-header">
                        <h3>${escapeHtml(lang.name)}</h3>
                        <div class="country">📍 ${escapeHtml(lang.country)}</div>
                    </div>
                    <div class="card-body">
                        <div class="script-info">
                            <div class="script-name">
                                <i>✍️</i> Yozuv tizimi: ${escapeHtml(lang.script)}
                            </div>
                            <div class="script-desc">${escapeHtml(lang.scriptDesc)}</div>
                            <div class="alphabet-preview">
                                <strong>Alifbo / Yozuv:</strong><br>
                                ${escapeHtml(lang.alphabet.substring(0, 200))}${lang.alphabet.length > 200 ? "..." : ""}
                            </div>
                        </div>
                        <span class="badge">${escapeHtml(lang.script)}</span>
                    </div>
                </div>
            `).join("");
        }

        function escapeHtml(str) {
            return str.replace(/[&<>]/g, function(m) {
                if (m === '&') return '&amp;';
                if (m === '<') return '&lt;';
                if (m === '>') return '&gt;';
                return m;
            });
        }

        // Event listeners
        document.getElementById("searchInput").addEventListener("input", (e) => {
            searchTerm = e.target.value;
            renderLanguages();
        });

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                currentFilter = btn.dataset.script;
                renderLanguages();
            });
        });

        // Initial render
        renderLanguages();