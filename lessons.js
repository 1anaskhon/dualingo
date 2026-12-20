/* ALGORA o‘quv dasturi: 5 bo‘lim, 20 dars, 40 ta mashq. */
const ALGORA_UNITS = [
  { id: "basics", title: "Python asoslari", subtitle: "Ilk kodlaringizni yozing", icon: "🐍", color: "blue" },
  { id: "variables", title: "O‘zgaruvchilar va turlar", subtitle: "Ma’lumotlar bilan tanishing", icon: "📦", color: "purple" },
  { id: "conditions", title: "Shart operatorlari", subtitle: "Kodga qaror qabul qildiring", icon: "🧭", color: "green" },
  { id: "loops", title: "Sikllar", subtitle: "Takrorlanuvchi ishlarni osonlashtiring", icon: "🔁", color: "orange" },
  { id: "lists", title: "Ro‘yxatlar va funksiyalar", subtitle: "Kodingizni tartibga soling", icon: "🧰", color: "pink" }
];

const ALGORA_LESSONS = [
  {
    id: "l01", unit: "basics", title: "Birinchi dastur", subtitle: "print() bilan tanishing", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Quyidagi kod ekranga nima chiqaradi?", code: "print(\"Salom, ALGORA!\")", options: ["Salom, ALGORA!", "print(Salom, ALGORA!)", "Hech narsa chiqmaydi", "Xatolik"], answer: 0, explanation: "print() qavs ichidagi qiymatni ekranga chiqaradi. Matn qo‘shtirnoq ichida yoziladi." },
      { type: "blocks", prompt: "Ekranga Salom! yozadigan kodni bloklardan tuzing.", blocks: ["print", "(", '"Salom!"', ")", "input"], answer: ["print", "(", '"Salom!"', ")"], joiner: "", explanation: "print(\"Salom!\") — bu Python’dagi eng sodda chiqarish buyrug‘i." }
    ]
  },
  {
    id: "l02", unit: "basics", title: "Izohlar yozish", subtitle: "Kodga eslatma qoldiring", duration: "3 daqiqa", questions: [
      { type: "mcq", prompt: "Python’da bir qatorli izoh qaysi belgi bilan boshlanadi?", options: ["//", "#", "<!--", "**"], answer: 1, explanation: "Python’da # belgisidan keyingi matn izoh hisoblanadi va bajarilmaydi." },
      { type: "fix", prompt: "Quyidagi kodga izoh belgisi yetishmayapti. Uni to‘g‘rilang.", starter: "Bu mening birinchi izohim", answer: "# Bu mening birinchi izohim", explanation: "Qator boshiga # qo‘shilsa, Python uni izoh sifatida qabul qiladi." }
    ]
  },
  {
    id: "l03", unit: "basics", title: "Bir nechta qiymat chiqarish", subtitle: "print() imkoniyatlari", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Bu kodning natijasi qanday bo‘ladi?", code: "print(\"Olma\", \"Anor\")", options: ["OlmaAnor", "Olma Anor", "\"Olma\", \"Anor\"", "Xatolik"], answer: 1, explanation: "print() bir nechta qiymatni odatda ular orasiga bitta bo‘sh joy qo‘yib chiqaradi." },
      { type: "blocks", prompt: "Ikkita so‘zni bitta print() orqali chiqaradigan kodni tuzing.", blocks: ["print", "(", '"Python"', ",", '"ajoyib"', ")", "#"], answer: ["print", "(", '"Python"', ",", '"ajoyib"', ")"], joiner: "", explanation: "print() ichida qiymatlar vergul bilan ajratiladi." }
    ]
  },
  {
    id: "l04", unit: "basics", title: "Matn va qo‘shtirnoq", subtitle: "String bilan ishlash", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Qaysi qatorda matn to‘g‘ri yozilgan?", options: ['ism = Anvar', 'ism = "Anvar"', 'ism = (Anvar)', 'ism = <Anvar>'], answer: 1, explanation: "Matn (str) odatda bir yoki ikki qo‘shtirnoq ichida yoziladi." },
      { type: "fix", prompt: "Koddagi yopilmagan qavsni tuzating.", starter: 'print("Xush kelibsiz"', answer: 'print("Xush kelibsiz")', explanation: "Har bir ochilgan qavsga mos yopiluvchi qavs bo‘lishi kerak." }
    ]
  },
  {
    id: "l05", unit: "variables", title: "O‘zgaruvchi nima?", subtitle: "Qiymatga nom bering", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Kod bajarilganda ekranga nima chiqadi?", code: 'ism = "Ali"\nprint(ism)', options: ["ism", "Ali", '"ism"', "Xatolik"], answer: 1, explanation: "ism o‘zgaruvchisiga Ali matni biriktirilgan. print(ism) uning qiymatini chiqaradi." },
      { type: "blocks", prompt: "yosh nomli o‘zgaruvchiga 16 qiymatini biriktiring.", blocks: ["yosh", "=", "16", "==", '"16"'], answer: ["yosh", "=", "16"], joiner: " ", explanation: "= belgisi qiymatni o‘zgaruvchiga biriktiradi. 16 qo‘shtirnoqsiz yozilgani uchun butun son." }
    ]
  },
  {
    id: "l06", unit: "variables", title: "Butun son — int", subtitle: "Sonlar bilan ishlash", duration: "3 daqiqa", questions: [
      { type: "mcq", prompt: "Qaysi qiymat int turiga kiradi?", options: ['"25"', "25", "25.0", "True"], answer: 1, explanation: "int — kasr qismi bo‘lmagan butun sonlar turi. 25.0 esa float hisoblanadi." },
      { type: "fix", prompt: "Natija 12 bo‘lishi uchun matnni butun songa aylantiring.", starter: 'son = "12"\nprint(son + 3)', answer: 'son = int("12")\nprint(son + 3)', explanation: "int() matn ko‘rinishidagi sonni butun songa aylantiradi. Shunda 12 + 3 = 15 bo‘ladi." }
    ]
  },
  {
    id: "l07", unit: "variables", title: "Kasr son va mantiqiy tur", subtitle: "float va bool", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "type(3.5) ifodasi qaysi turni bildiradi?", options: ["int", "str", "float", "bool"], answer: 2, explanation: "Nuqtali sonlar Python’da float turiga kiradi." },
      { type: "blocks", prompt: "faol o‘zgaruvchisiga mantiqiy rost qiymatini yozing.", blocks: ["faol", "=", "True", "False", '"True"'], answer: ["faol", "=", "True"], joiner: " ", explanation: "True va False — bool turining ikki qiymati. Ular qo‘shtirnoqsiz yoziladi." }
    ]
  },
  {
    id: "l08", unit: "variables", title: "Ma’lumot turini o‘zgartirish", subtitle: "int(), str(), float()", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Sonni matnga aylantirish uchun qaysi funksiya ishlatiladi?", options: ["int()", "str()", "float()", "bool()"], answer: 1, explanation: "str() qiymatni matn turiga o‘tkazadi." },
      { type: "fix", prompt: "Ikki qiymatni qo‘shishdan oldin matnni songa aylantiring.", starter: 'narx = "20"\nprint(narx + 5)', answer: 'narx = int("20")\nprint(narx + 5)', explanation: "int(\"20\") natijasi 20 soni bo‘ladi. Endi unga 5 ni qo‘shish mumkin." }
    ]
  },
  {
    id: "l09", unit: "conditions", title: "if sharti", subtitle: "Shartni tekshiring", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "age = 20 bo‘lsa, shart natijasi qanday?", code: "age = 20\nprint(age >= 18)", options: ["True", "False", "20", "Xatolik"], answer: 0, explanation: "20 soni 18 dan katta yoki teng, shuning uchun taqqoslash natijasi True." },
      { type: "blocks", prompt: "Harorat 30 dan yuqori bo‘lsa, 'Issiq' chiqaradigan shartni tuzing.", blocks: ["if", "harorat", ">", "30", ":", "    print(\"Issiq\")", "else"], answer: ["if", "harorat", ">", "30", ":", "    print(\"Issiq\")"], joiner: " ", explanation: "if dan keyin shart, undan so‘ng ikki nuqta yoziladi. Ichki buyruq chekinish bilan yoziladi." }
    ]
  },
  {
    id: "l10", unit: "conditions", title: "else — aks holda", subtitle: "Ikki yo‘ldan birini tanlang", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "if sharti False bo‘lsa va else mavjud bo‘lsa, qaysi qism bajariladi?", options: ["if qismi", "else qismi", "Ikkalasi ham", "Hech biri"], answer: 1, explanation: "if sharti bajarilmasa, else ichidagi buyruqlar bajariladi." },
      { type: "fix", prompt: "else qatoridan keyin yetishmayotgan ikki nuqtani qo‘ying.", starter: 'son = 3\nif son > 5:\n    print("Katta")\nelse\n    print("Kichik yoki teng")', answer: 'son = 3\nif son > 5:\n    print("Katta")\nelse:\n    print("Kichik yoki teng")', explanation: "else qatori ham ikki nuqta bilan tugaydi. Ichidagi buyruq chekinish bilan yoziladi." }
    ]
  },
  {
    id: "l11", unit: "conditions", title: "elif — qo‘shimcha shart", subtitle: "Bir nechta holatni tekshiring", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "elif qachon tekshiriladi?", options: ["Har doim birinchi", "Oldingi if/elif shartlari bajarilmaganda", "Faqat sikl ichida", "Dastur tugaganda"], answer: 1, explanation: "elif oldingi shartlar False bo‘lgandagina navbat bilan tekshiriladi." },
      { type: "blocks", prompt: "ball 80 yoki undan yuqori bo‘lsa, A bahosini chiqarish shartini tuzing.", blocks: ["if", "ball", ">=", "80", ":", "    print(\"A\")", "elif"], answer: ["if", "ball", ">=", "80", ":", "    print(\"A\")"], joiner: " ", explanation: "ball >= 80 ifodasi ball 80 ga teng yoki undan katta ekanini tekshiradi." }
    ]
  },
  {
    id: "l12", unit: "conditions", title: "Mantiqiy operatorlar", subtitle: "and, or, not", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "and operatori qachon True qaytaradi?", options: ["Kamida bittasi True bo‘lsa", "Ikkala shart ham True bo‘lsa", "Har doim", "Ikkalasi False bo‘lsa"], answer: 1, explanation: "and operatorida barcha shartlar rost bo‘lishi kerak." },
      { type: "fix", prompt: "Ikkala shart ham bajarilishini tekshiradigan operatorni yozing.", starter: 'yosh >= 13 or yosh <= 18', answer: 'yosh >= 13 and yosh <= 18', explanation: "Bu misolda yosh ikkala chegaraga ham mos kelishi kerak, shuning uchun and ishlatiladi." }
    ]
  },
  {
    id: "l13", unit: "loops", title: "for va range()", subtitle: "Takrorlashni boshlang", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Quyidagi sikl qaysi sonlarni chiqaradi?", code: "for i in range(3):\n    print(i)", options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"], answer: 1, explanation: "range(3) 0 dan boshlanib, 3 ga yetmasdan to‘xtaydi: 0, 1, 2." },
      { type: "blocks", prompt: "0 dan 2 gacha bo‘lgan sonlarni chiqaruvchi for siklini tuzing.", blocks: ["for i in range(3):", "    print(i)", "while True:", "break"], answer: ["for i in range(3):", "    print(i)"], joiner: "\n", explanation: "Sikl tanasi yangi qatorda va odatda 4 ta bo‘sh joy chekinish bilan yoziladi." }
    ]
  },
  {
    id: "l14", unit: "loops", title: "Ro‘yxat bo‘ylab yurish", subtitle: "for yordamida elementlar", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "ismlar = [\"Ali\", \"Zara\"] bo‘lsa, sikl necha marta ishlaydi?", code: "for ism in ismlar:\n    print(ism)", options: ["1 marta", "2 marta", "3 marta", "Cheksiz"], answer: 1, explanation: "Ro‘yxatda ikkita element bor, shuning uchun sikl ikki marta aylanadi." },
      { type: "blocks", prompt: "ismlar ro‘yxatidagi har bir ismni chiqaruvchi kodni tuzing.", blocks: ["for ism in ismlar:", "    print(ism)", "print(ismlar)", "if ism:"], answer: ["for ism in ismlar:", "    print(ism)"], joiner: "\n", explanation: "for ism in ismlar har bir elementni navbat bilan ism o‘zgaruvchisiga beradi." }
    ]
  },
  {
    id: "l15", unit: "loops", title: "while sikli", subtitle: "Shart rost ekan, takrorlang", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Quyidagi kod nima chiqaradi?", code: "i = 0\nwhile i < 3:\n    print(i)\n    i += 1", options: ["0, 1, 2", "1, 2, 3", "Faqat 3", "Cheksiz takrorlanadi"], answer: 0, explanation: "i har aylanishda bittaga oshadi. i 3 ga yetganda shart False bo‘ladi va sikl tugaydi." },
      { type: "fix", prompt: "Sikl to‘xtashi uchun i qiymatini har aylanishda oshiring.", starter: "i = 0\nwhile i < 3:\n    print(i)", answer: "i = 0\nwhile i < 3:\n    print(i)\n    i += 1", explanation: "i += 1 — i qiymatini bittaga oshirishning qisqa yozilishi. Bu shartning bir kun kelib False bo‘lishini ta’minlaydi." }
    ]
  },
  {
    id: "l16", unit: "loops", title: "break va continue", subtitle: "Sikl oqimini boshqaring", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "break operatori nima qiladi?", options: ["Joriy aylanishni o‘tkazib yuboradi", "Siklni darhol to‘xtatadi", "Dasturga izoh qo‘shadi", "Siklni boshidan boshlaydi"], answer: 1, explanation: "break eng yaqin siklni darhol yakunlaydi." },
      { type: "fix", prompt: "break operatorini sikl ichiga to‘g‘ri joylashtiring.", starter: "for i in range(5):\nif i == 3:\nbreak", answer: "for i in range(5):\n    if i == 3:\n        break", explanation: "Ichma-ich bloklar chekinish bilan yoziladi: if for ichida, break esa if ichida." }
    ]
  },
  {
    id: "l17", unit: "lists", title: "Ro‘yxatlar — list", subtitle: "Bir nechta qiymatni saqlang", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "mevalar = [\"olma\", \"anor\", \"uzum\"] bo‘lsa, mevalar[1] nimani qaytaradi?", options: ["olma", "anor", "uzum", "1"], answer: 1, explanation: "Ro‘yxat indekslari 0 dan boshlanadi. 1-indeksdagi element — anor." },
      { type: "blocks", prompt: "Uchta mevali ro‘yxatni to‘g‘ri yarating.", blocks: ["mevalar", "=", "[", '"olma"', ",", '"anor"', ",", '"uzum"', "]", "("], answer: ["mevalar", "=", "[", '"olma"', ",", '"anor"', ",", '"uzum"', "]"], joiner: " ", explanation: "List kvadrat qavslar ichida yoziladi, elementlar vergul bilan ajratiladi." }
    ]
  },
  {
    id: "l18", unit: "lists", title: "Ro‘yxatni o‘zgartirish", subtitle: "append() va len()", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "append() metodi nima qiladi?", options: ["Ro‘yxat oxiriga element qo‘shadi", "Ro‘yxatni o‘chiradi", "Ro‘yxatni saralaydi", "Elementlar sonini qaytaradi"], answer: 0, explanation: "append() yangi elementni ro‘yxat oxiriga qo‘shadi." },
      { type: "blocks", prompt: "mevalar ro‘yxatiga 'anor' elementini qo‘shing.", blocks: ["mevalar", ".", "append", "(", '"anor"', ")", "add"], answer: ["mevalar", ".", "append", "(", '"anor"', ")"], joiner: "", explanation: "mevalar.append(\"anor\") ro‘yxat oxiriga yangi element qo‘shadi." }
    ]
  },
  {
    id: "l19", unit: "lists", title: "Funksiya yaratish", subtitle: "def kalit so‘zi", duration: "4 daqiqa", questions: [
      { type: "mcq", prompt: "Python’da funksiya yaratish uchun qaysi kalit so‘z ishlatiladi?", options: ["function", "make", "def", "func"], answer: 2, explanation: "Python funksiyalari def kalit so‘zi bilan e’lon qilinadi." },
      { type: "fix", prompt: "Salomlash() funksiyasining nomi va qavsidan keyingi ikki nuqtani to‘g‘rilang.", starter: 'def salomlash()\n    print("Salom!")', answer: 'def salomlash():\n    print("Salom!")', explanation: "Funksiya sarlavhasi ikki nuqta bilan tugaydi, funksiya tanasi esa chekinish bilan yoziladi." }
    ]
  },
  {
    id: "l20", unit: "lists", title: "return va yakuniy mashq", subtitle: "Funksiyadan qiymat qaytaring", duration: "5 daqiqa", questions: [
      { type: "mcq", prompt: "Quyidagi funksiya qanday qiymat qaytaradi?", code: "def ikki_baravar(son):\n    return son * 2\n\nprint(ikki_baravar(4))", options: ["4", "6", "8", "son * 2"], answer: 2, explanation: "Funksiyaga 4 beriladi va return 4 * 2, ya’ni 8 qiymatini qaytaradi." },
      { type: "blocks", prompt: "Ikki son yig‘indisini qaytaradigan funksiya tanasini tuzing.", blocks: ["def yigindi(a, b):", "    return a + b", "    print(a + b)", "return"], answer: ["def yigindi(a, b):", "    return a + b"], joiner: "\n", explanation: "return hisoblangan qiymatni funksiya chaqirilgan joyga qaytaradi." }
    ]
  }
];
