const vocabA1 = [
  { word: 'Morning', options: ['Ertalab', 'Kechqurun', 'Tun', 'Tushlik'], correct: 0, example: 'I drink warm tea every morning.', exampleUz: 'Men har kuni ertalab iliq choy ichaman.', level: 'A1', topic: 'daily life' },
  { word: 'Window', options: ['Eshik', 'Deraza', 'Devor', 'Tom'], correct: 1, example: 'Please open the window for fresh air.', exampleUz: 'Toza havo kirishi uchun derazani oching.', level: 'A1', topic: 'daily life' },
  { word: 'Clock', options: ['Kalit', 'Soat', 'Daftar', 'Ko‘zgu'], correct: 1, example: 'The clock on the wall shows eight.', exampleUz: 'Devordagi soat sakkizni ko‘rsatmoqda.', level: 'A1', topic: 'daily life' },
  { word: 'Clean', options: ['Kir', 'Toza', 'Eski', 'Og‘ir'], correct: 1, example: 'Keep your desk clean and tidy.', exampleUz: 'Stolingizni toza va tartibli saqlang.', level: 'A1', topic: 'daily life' },
  { word: 'Sleep', options: ['Uxlamoq', 'Yugurmoq', 'Kulmoq', 'O‘qimoq'], correct: 0, example: 'Children need to sleep eight hours.', exampleUz: 'Bolalar sakkiz soat uxlashi kerak.', level: 'A1', topic: 'daily life' },
  { word: 'Ticket', options: ['Chipta', 'Chamadon', 'Xarita', 'Pasport'], correct: 0, example: 'I bought a train ticket online.', exampleUz: 'Men onlayn tarzda poyezd chiptasi sotib oldim.', level: 'A1', topic: 'travel' },
  { word: 'Airport', options: ['Vokzal', 'Aeroport', 'Bekat', 'Bandargoh'], correct: 1, example: 'We arrived at the airport early.', exampleUz: 'Biz aeroportga ertaroq yetib keldik.', level: 'A1', topic: 'travel' },
  { word: 'Map', options: ['Xarita', 'Rasm', 'Kitob', 'Maktub'], correct: 0, example: 'Use this map to find the museum.', exampleUz: 'Muzeyni topish uchun bu xaritadan foydalaning.', level: 'A1', topic: 'travel' },
  { word: 'Hotel', options: ['Shifoxona', 'Mehmonxona', 'Kutubxona', 'Do‘kon'], correct: 1, example: 'Our hotel is near the city center.', exampleUz: 'Mehmonxonamiz shahar markaziga yaqin.', level: 'A1', topic: 'travel' },
  { word: 'Bread', options: ['Non', 'Sut', 'Guruch', 'Go‘sht'], correct: 0, example: 'Fresh bread smells wonderful.', exampleUz: 'Yangi pishgan nonning hidi juda yoqimli.', level: 'A1', topic: 'food' },
  { word: 'Water', options: ['Choy', 'Suv', 'Sharbat', 'Qahva'], correct: 1, example: 'Drink plenty of water during summer.', exampleUz: 'Yozda ko‘proq suv iching.', level: 'A1', topic: 'food' },
  { word: 'Apple', options: ['Uzum', 'Olma', 'Nok', 'Shaftoli'], correct: 1, example: 'She eats one red apple after lunch.', exampleUz: 'U tushlikdan keyin bitta qizil olma yeydi.', level: 'A1', topic: 'food' },
  { word: 'Dinner', options: ['Nonushta', 'Tushlik', 'Kechki ovqat', 'Shirinlik'], correct: 2, example: 'We have dinner together at seven.', exampleUz: 'Biz soat yettida birga kechki ovqatlanamiz.', level: 'A1', topic: 'food' },
  { word: 'Sweet', options: ['Sho‘r', 'Achchiq', 'Shirin', 'Nordon'], correct: 2, example: 'This melon is very sweet.', exampleUz: 'Bu qovun juda shirin ekan.', level: 'A1', topic: 'food' },
  { word: 'Office', options: ['Ofis', 'Zavod', 'Bozor', 'Maydon'], correct: 0, example: 'My father works in a bright office.', exampleUz: 'Otam yorug‘ ofisda ishlaydi.', level: 'A1', topic: 'work' },
  { word: 'Job', options: ['Ta’til', 'Ish', 'Maosh', 'Dam'], correct: 1, example: 'He found a new job last month.', exampleUz: 'U o‘tgan oy yangi ish topdi.', level: 'A1', topic: 'work' },
  { word: 'Team', options: ['Jamoa', 'Rahbar', 'Mijoz', 'Xona'], correct: 0, example: 'Our team finishes tasks on time.', exampleUz: 'Jamoamiz vazifalarni o‘z vaqtida tugatadi.', level: 'A1', topic: 'work' },
  { word: 'Desk', options: ['Stul', 'Yozuv stoli', 'Javon', 'Gilam'], correct: 1, example: 'My laptop is on the wooden desk.', exampleUz: 'Noutbukim yog‘och stol ustida turibdi.', level: 'A1', topic: 'work' },
  { word: 'School', options: ['Maktab', 'Bog‘cha', 'Teatr', 'Kafe'], correct: 0, example: 'The school opens at eight o’clock.', exampleUz: 'Maktab soat sakkizda ochiladi.', level: 'A1', topic: 'education' },
  { word: 'Teacher', options: ['O‘quvchi', 'O‘qituvchi', 'Shifokor', 'Muhandis'], correct: 1, example: 'Our teacher explains grammar clearly.', exampleUz: 'O‘qituvchimiz grammatikani aniq tushuntiradi.', level: 'A1', topic: 'education' },
  { word: 'Book', options: ['Qalam', 'Kitob', 'Sumka', 'Doska'], correct: 1, example: 'This book has many useful examples.', exampleUz: 'Bu kitobda ko‘plab foydali misollar bor.', level: 'A1', topic: 'education' },
  { word: 'Pen', options: ['Ruchka', 'Chizg‘ich', 'O‘chirg‘ich', 'Qaychi'], correct: 0, example: 'May I borrow your blue pen?', exampleUz: 'Ko‘k ruchkangizni olib tursam maylimi?', level: 'A1', topic: 'education' },
  { word: 'Mother', options: ['Ota', 'Ona', 'Opa', 'Xola'], correct: 1, example: 'My mother cooks delicious plov.', exampleUz: 'Onam mazali palov pishiradilar.', level: 'A1', topic: 'family' },
  { word: 'Brother', options: ['Aka / Uka', 'Opa / Singil', 'Amaki', 'Bobo'], correct: 0, example: 'My younger brother studies math.', exampleUz: 'Ukam matematika fanini o‘qiydi.', level: 'A1', topic: 'family' },
  { word: 'Home', options: ['Ko‘cha', 'Uy', 'Hovli', 'Qishloq'], correct: 1, example: 'Everyone feels safe at home.', exampleUz: 'Hamma o‘z uyida o‘zini xavfsiz his qiladi.', level: 'A1', topic: 'family' },
  { word: 'Child', options: ['Katta', 'Bola', 'Qo‘shni', 'Do‘st'], correct: 1, example: 'The child is drawing a blue house.', exampleUz: 'Bola ko‘k uy rasmini chizmoqda.', level: 'A1', topic: 'family' },
  { word: 'Phone', options: ['Telefon', 'Televizor', 'Soat', 'Kamera'], correct: 0, example: 'Turn off your phone during class.', exampleUz: 'Dars paytida telefoningizni o‘chirib qo‘ying.', level: 'A1', topic: 'technology' },
  { word: 'Screen', options: ['Tugma', 'Ekran', 'Sim', 'Batareya'], correct: 1, example: 'Do not sit too close to the screen.', exampleUz: 'Ekranga juda yaqin o‘tirmang.', level: 'A1', topic: 'technology' },
  { word: 'Email', options: ['Elektron pochta', 'Qog‘oz xat', 'Telefon raqami', 'Manzil'], correct: 0, example: 'Send me an email with the file.', exampleUz: 'Menga faylni elektron pochta orqali yuboring.', level: 'A1', topic: 'technology' },
  { word: 'Click', options: ['O‘chirmoq', 'Bosmoq (klik)', 'Chizmoq', 'Saqlamoq'], correct: 1, example: 'Click the green button to start.', exampleUz: 'Boshlash uchun yashil tugmani bosing.', level: 'A1', topic: 'technology' },
];

const vocabA2 = [
  { word: 'Habit', options: ['Odat', 'Reja', 'Xato', 'Orzu'], correct: 0, example: 'Reading daily is a healthy habit.', exampleUz: 'Har kuni o‘qish — foydali odat.', level: 'A2', topic: 'daily life' },
  { word: 'Neighbor', options: ['Hamkasb', 'Qo‘shni', 'Qarindosh', 'Sinfdosh'], correct: 1, example: 'Our neighbor watered our plants.', exampleUz: 'Qo‘shnimiz gullarimizga suv quyib turdi.', level: 'A2', topic: 'daily life' },
  { word: 'Schedule', options: ['Ta’til', 'Jadval', 'Hisob', 'Sovg‘a'], correct: 1, example: 'Check your schedule before booking.', exampleUz: 'Band qilishdan oldin jadvalingizni tekshiring.', level: 'A2', topic: 'daily life' },
  { word: 'Busy', options: ['Bo‘sh', 'Band', 'Tinch', 'Yalqov'], correct: 1, example: 'I am quite busy on Monday mornings.', exampleUz: 'Dushanba ertalab men ancha band bo‘laman.', level: 'A2', topic: 'daily life' },
  { word: 'Luggage', options: ['Chipta', 'Yuk / Bagaj', 'Kassa', 'Yo‘lak'], correct: 1, example: 'Please keep your luggage beside you.', exampleUz: 'Iltimos, yukingizni yoningizda saqlang.', level: 'A2', topic: 'travel' },
  { word: 'Journey', options: ['Sayohat / Safar', 'Bekat', 'Manzil', 'Kechikish'], correct: 0, example: 'The train journey took four hours.', exampleUz: 'Poyezd safari to‘rt soat davom etdi.', level: 'A2', topic: 'travel' },
  { word: 'Passenger', options: ['Haydovchi', 'Yo‘lovchi', 'Nazoratchi', 'Mexanik'], correct: 1, example: 'Every passenger must wear a seatbelt.', exampleUz: 'Har bir yo‘lovchi xavfsizlik kamarini taqishi shart.', level: 'A2', topic: 'travel' },
  { word: 'Direction', options: ['Yo‘nalish', 'Masofa', 'Tezlik', 'Chegara'], correct: 0, example: 'Can you show me the right direction?', exampleUz: 'Menga to‘g‘ri yo‘nalishni ko‘rsata olasizmi?', level: 'A2', topic: 'travel' },
  { word: 'Arrive', options: ['Jo‘namoq', 'Yetib kelmoq', 'Kechikmoq', 'Qaytmoq'], correct: 1, example: 'The flight will arrive at noon.', exampleUz: 'Samolyot tushda yetib keladi.', level: 'A2', topic: 'travel' },
  { word: 'Recipe', options: ['Retsept', 'Idish', 'Hisob-kitob', 'Taom'], correct: 0, example: 'This cake recipe is easy to follow.', exampleUz: 'Bu tort retseptini tayyorlash oson.', level: 'A2', topic: 'food' },
  { word: 'Delicious', options: ['Mazali', 'Tuzsiz', 'Sovuq', 'Achchiq'], correct: 0, example: 'The soup was warm and delicious.', exampleUz: 'Sho‘rva issiq va juda mazali edi.', level: 'A2', topic: 'food' },
  { word: 'Waiter', options: ['Oshpaz', 'Ofitsiant', 'Kassir', 'Mijoz'], correct: 1, example: 'The waiter brought the menu quickly.', exampleUz: 'Ofitsiant menyuni tezda olib keldi.', level: 'A2', topic: 'food' },
  { word: 'Healthy', options: ['Zararli', 'Foydali / Sog‘lom', 'Yog‘li', 'Qimmat'], correct: 1, example: 'Vegetables are part of a healthy diet.', exampleUz: 'Sabzavotlar sog‘lom ovqatlanishning bir qismidir.', level: 'A2', topic: 'food' },
  { word: 'Salary', options: ['Soliq', 'Maosh', 'Qarz', 'Xarajat'], correct: 1, example: 'She received her monthly salary today.', exampleUz: 'U bugun oylik maoshini oldi.', level: 'A2', topic: 'work' },
  { word: 'Meeting', options: ['Yig‘ilish', 'Tanaffus', 'Bayram', 'Safar'], correct: 0, example: 'The team meeting starts in ten minutes.', exampleUz: 'Jamoa yig‘ilishi o‘n daqiqadan keyin boshlanadi.', level: 'A2', topic: 'work' },
  { word: 'Manager', options: ['Xodim', 'Menejer / Boshqaruvchi', 'Hamkor', 'Stajyor'], correct: 1, example: 'Ask the manager for final approval.', exampleUz: 'Yakuniy tasdiq uchun menejerdan so‘rang.', level: 'A2', topic: 'work' },
  { word: 'Deadline', options: ['Boshlanish', 'Oxirgi muddat', 'Reja', 'Hisobot'], correct: 1, example: 'We met the project deadline easily.', exampleUz: 'Biz loyiha muddatiga bemalol ulgurdik.', level: 'A2', topic: 'work' },
  { word: 'Practice', options: ['Mashq / Amaliyot', 'Imtihon', 'Ta’til', 'Qoida'], correct: 0, example: 'Speaking needs daily practice.', exampleUz: 'Gapirish har kunlik mashqni talab qiladi.', level: 'A2', topic: 'education' },
  { word: 'Dictionary', options: ['Daftar', 'Lug‘at', 'Darslik', 'Jadval'], correct: 1, example: 'Look up unfamiliar words in a dictionary.', exampleUz: 'Notanish so‘zlarni lug‘atdan qidiring.', level: 'A2', topic: 'education' },
  { word: 'Homework', options: ['Sinf ishi', 'Uy vazifasi', 'Nazorat ishi', 'Ma’ruza'], correct: 1, example: 'Finish your homework before watching TV.', exampleUz: 'Televizor ko‘rishdan oldin uy vazifangizni bajaring.', level: 'A2', topic: 'education' },
  { word: 'Improve', options: ['Yomonlashmoq', 'Yaxshilamoq', 'Unutmoq', 'To‘xtatmoq'], correct: 1, example: 'Short stories help improve reading speed.', exampleUz: 'Qisqa hikoyalar o‘qish tezligini yaxshilaydi.', level: 'A2', topic: 'education' },
  { word: 'Relative', options: ['Begona', 'Qarindosh', 'Qo‘shni', 'Hamkasb'], correct: 1, example: 'Many relatives visited us for Navruz.', exampleUz: 'Navro‘zda ko‘plab qarindoshlarimiznikiga kelishdi.', level: 'A2', topic: 'family' },
  { word: 'Support', options: ['Qo‘llab-quvvatlash', 'Rad etish', 'Tanqid', 'Kechikish'], correct: 0, example: 'Family support gives us strength.', exampleUz: 'Oila qo‘llab-quvvatlashi bizga kuch beradi.', level: 'A2', topic: 'family' },
  { word: 'Celebrate', options: ['Unutmoq', 'Nishonlamoq', 'Bekor qilmoq', 'Yashirmoq'], correct: 1, example: 'We celebrate birthdays with a cake.', exampleUz: 'Biz tug‘ilgan kunlarni tort bilan nishonlaymiz.', level: 'A2', topic: 'family' },
  { word: 'Parent', options: ['Farzand', 'Ota-ona', 'Nabira', 'Jiyan'], correct: 1, example: 'Each parent wants the best for their child.', exampleUz: 'Har bir ota-ona farzandi uchun eng yaxshisini xohlaydi.', level: 'A2', topic: 'family' },
  { word: 'Password', options: ['Foydalanuvchi', 'Parol', 'Havola', 'Fayl'], correct: 1, example: 'Never share your password with strangers.', exampleUz: 'Parolingizni hech qachon begonalarga bermang.', level: 'A2', topic: 'technology' },
  { word: 'Download', options: ['Yuklab olmoq', 'O‘chirmoq', 'Chop etmoq', 'Ulashmoq'], correct: 0, example: 'You can download the audio lesson.', exampleUz: 'Audio darsni yuklab olishingiz mumkin.', level: 'A2', topic: 'technology' },
  { word: 'Keyboard', options: ['Sichqoncha', 'Klaviatura', 'Ekran', 'Karnay'], correct: 1, example: 'This wireless keyboard is very quiet.', exampleUz: 'Bu simsiz klaviatura juda jim ishlaydi.', level: 'A2', topic: 'technology' },
  { word: 'Message', options: ['Xabar', 'Rasm', 'Video', 'Papka'], correct: 0, example: 'I received your text message just now.', exampleUz: 'Matnli xabaringizni hozirgina oldim.', level: 'A2', topic: 'technology' },
  { word: 'Battery', options: ['Zaryadlovchi', 'Batareya', 'Xotira', 'Tarmoq'], correct: 1, example: 'My phone battery is almost empty.', exampleUz: 'Telefonim batareyasi deyarli tugab qoldi.', level: 'A2', topic: 'technology' },
];

const vocabB1 = [
  { word: 'Routine', options: ['Kun tartibi', 'Tasodif', 'Sarguzasht', 'Tanaffus'], correct: 0, example: 'A steady morning routine reduces stress.', exampleUz: 'Barqaror ertalabki kun tartibi stressni kamaytiradi.', level: 'B1', topic: 'daily life' },
  { word: 'Patience', options: ['Shoshilish', 'Sabr-toqat', 'G‘azab', 'Qo‘rquv'], correct: 1, example: 'Learning a new language requires patience.', exampleUz: 'Yangi til o‘rganish sabr-toqat talab qiladi.', level: 'B1', topic: 'daily life' },
  { word: 'Decision', options: ['Savol', 'Qaror', 'Shubha', 'Bahona'], correct: 1, example: 'Think carefully before making a decision.', exampleUz: 'Qaror qabul qilishdan oldin yaxshilab o‘ylang.', level: 'B1', topic: 'daily life' },
  { word: 'Reliable', options: ['Ishonchli', 'Shubhali', 'Qimmat', 'Vaqtinchalik'], correct: 0, example: 'She is a reliable friend in hard times.', exampleUz: 'U qiyin damlarda ishonchli do‘st.', level: 'B1', topic: 'daily life' },
  { word: 'Destination', options: ['Jo‘nash joyi', 'Boriladigan manzil', 'Bekat', 'Chipta'], correct: 1, example: 'Samarkand is a popular travel destination.', exampleUz: 'Samarqand — mashhur sayohat manzili.', level: 'B1', topic: 'travel' },
  { word: 'Accommodation', options: ['Turar joy', 'Transport', 'Sug‘urta', 'Ekskursiya'], correct: 0, example: 'We booked affordable accommodation near the station.', exampleUz: 'Vokzal yaqinida hamyonbop turar joy band qildik.', level: 'B1', topic: 'travel' },
  { word: 'Customs', options: ['Bojxona', 'Kassa', 'Kutish zali', 'Mehmonxona'], correct: 0, example: 'Show your passport at the customs desk.', exampleUz: 'Bojxona peshtaxtasida pasportingizni ko‘rsating.', level: 'B1', topic: 'travel' },
  { word: 'Explore', options: ['Tark etmoq', 'Tadqiq / kashf qilmoq', 'Yopmoq', 'Bekor qilmoq'], correct: 1, example: 'We walked around to explore the old town.', exampleUz: 'Eski shaharni kashf qilish uchun piyoda aylandik.', level: 'B1', topic: 'travel' },
  { word: 'Delay', options: ['Tezlashish', 'Kechikish', 'Boshlanish', 'Jo‘nash'], correct: 1, example: 'Heavy fog caused a two-hour delay.', exampleUz: 'Qalin tuman ikki soatlik kechikishga sabab bo‘ldi.', level: 'B1', topic: 'travel' },
  { word: 'Ingredient', options: ['Masalliq / tarkibiy qism', 'Idish', 'Ovqatlanish', 'Hisob'], correct: 0, example: 'Fresh herbs are the secret ingredient here.', exampleUz: 'Yangi ko‘katlar bu yerda asosiy masalliqdir.', level: 'B1', topic: 'food' },
  { word: 'Nutrition', options: ['Oziqlanish / ozuqa qiymati', 'Pishirish', 'Buyurtma', 'Ta’m'], correct: 0, example: 'Good nutrition helps children grow strong.', exampleUz: 'To‘g‘ri oziqlanish bolalarning sog‘lom o‘sishiga yordam beradi.', level: 'B1', topic: 'food' },
  { word: 'Beverage', options: ['Shirinlik', 'Ichimlik', 'Salat', 'Non'], correct: 1, example: 'Choose any hot or cold beverage.', exampleUz: 'Istalgan issiq yoki sovuq ichimlikni tanlang.', level: 'B1', topic: 'food' },
  { word: 'Appetite', options: ['Ishtaha', 'Chanqoqlik', 'Charchoq', 'Ta’m'], correct: 0, example: 'Walking outside gave me a great appetite.', exampleUz: 'Tashqarida sayr qilish ishtahamni ochdi.', level: 'B1', topic: 'food' },
  { word: 'Opportunity', options: ['To‘siq', 'Imkoniyat', 'Xato', 'Qarz'], correct: 1, example: 'This internship is a great opportunity.', exampleUz: 'Bu amaliyot — ajoyib imkoniyat.', level: 'B1', topic: 'work' },
  { word: 'Experience', options: ['Tajriba', 'Orzu', 'Taxmin', 'Qoida'], correct: 0, example: 'She has five years of teaching experience.', exampleUz: 'Uning besh yillik o‘qituvchilik tajribasi bor.', level: 'B1', topic: 'work' },
  { word: 'Colleague', options: ['Mijoz', 'Hamkasb', 'Raqib', 'Boshliq'], correct: 1, example: 'My colleague helped me finish the report.', exampleUz: 'Hamkasbim hisobotni tugatishda yordam berdi.', level: 'B1', topic: 'work' },
  { word: 'Achieve', options: ['Yo‘qotmoq', 'Erishmoq', 'Qoldirmoq', 'Kutmoq'], correct: 1, example: 'Clear goals help you achieve more.', exampleUz: 'Aniq maqsadlar ko‘proq natijaga erishishga yordam beradi.', level: 'B1', topic: 'work' },
  { word: 'Fluency', options: ['Ravonlik', 'Sekinlik', 'Qo‘rquv', 'Charchoq'], correct: 0, example: 'Daily conversation builds speaking fluency.', exampleUz: 'Kundalik suhbat nutq ravonligini oshiradi.', level: 'B1', topic: 'education' },
  { word: 'Knowledge', options: ['Bilim', 'Shovqin', 'Xavf', 'Yordam'], correct: 0, example: 'Sharing knowledge benefits the whole class.', exampleUz: 'Bilim ulashish butun sinfga foyda keltiradi.', level: 'B1', topic: 'education' },
  { word: 'Research', options: ['Tadqiqot', 'Takrorlash', 'Tarjima', 'Imtihon'], correct: 0, example: 'Students presented their science research.', exampleUz: 'Talabalar o‘z ilmiy tadqiqotlarini taqdim etdilar.', level: 'B1', topic: 'education' },
  { word: 'Encourage', options: ['Taqiqlamoq', 'Ruhlantirmoq', 'Kechikmoq', 'Buzmoq'], correct: 1, example: 'Good mentors encourage learners to keep trying.', exampleUz: 'Yaxshi ustozlar o‘rganuvchilarni harakatdan to‘xtamaslikka ruhlantiradi.', level: 'B1', topic: 'education' },
  { word: 'Generation', options: ['Avlod', 'Oila', 'Qarindosh', 'Qo‘shni'], correct: 0, example: 'Each generation learns new skills.', exampleUz: 'Har bir avlod yangi ko‘nikmalarni o‘zlashtiradi.', level: 'B1', topic: 'family' },
  { word: 'Responsibility', options: ['Mas’uliyat', 'Erkinlik', 'Dam olish', 'Odat'], correct: 0, example: 'Caring for pets teaches responsibility.', exampleUz: 'Uy hayvonlariga g‘amxo‘rlik mas’uliyatni o‘rgatadi.', level: 'B1', topic: 'family' },
  { word: 'Tradition', options: ['An’ana', 'Qonun', 'Yangilik', 'Sayohat'], correct: 0, example: 'Hospitality is a proud family tradition.', exampleUz: 'Mehmondo‘stlik — faxrli oilaviy an’ana.', level: 'B1', topic: 'family' },
  { word: 'Respect', options: ['Hurmat', 'Rashk', 'Bahs', 'Shubha'], correct: 0, example: 'Mutual respect keeps families strong.', exampleUz: 'O‘zaro hurmat oilani mustahkamlaydi.', level: 'B1', topic: 'family' },
  { word: 'Device', options: ['Qurilma', 'Dastur', 'Tarmoq', 'Xabar'], correct: 0, example: 'Sync your notes across every device.', exampleUz: 'Qaydlaringizni har bir qurilmada sinxronlang.', level: 'B1', topic: 'technology' },
  { word: 'Security', options: ['Xavfsizlik', 'Tezlik', 'Aloqa', 'Dizayn'], correct: 0, example: 'Two-step login improves account security.', exampleUz: 'Ikki bosqichli kirish hisob xavfsizligini oshiradi.', level: 'B1', topic: 'technology' },
  { word: 'Update', options: ['O‘chirish', 'Yangilash', 'Nusxalash', 'Saqlash'], correct: 1, example: 'Install the latest update for better speed.', exampleUz: 'Yaxshiroq tezlik uchun oxirgi yangilanishni o‘rnating.', level: 'B1', topic: 'technology' },
  { word: 'Connection', options: ['Ulanish / Aloqa', 'Uzilish', 'Zaryad', 'Ekran'], correct: 0, example: 'A stable internet connection is needed.', exampleUz: 'Barqaror internet ulanishi kerak bo‘ladi.', level: 'B1', topic: 'technology' },
  { word: 'Solution', options: ['Muammo', 'Yechim', 'Savol', 'Buyruq'], correct: 1, example: 'We found a smart software solution.', exampleUz: 'Biz aqlli dasturiy yechim topdik.', level: 'B1', topic: 'technology' },
];

const extraDuelWordsEN = [
  { word: 'Curiosity', options: ['Qiziqish', 'Beparvolik', 'G‘azab', 'Tinchlik'], correct: 0, level: 'B1' },
  { word: 'Creative', options: ['Oddiy', 'Ijodkor', 'Sovuq', 'Sekin'], correct: 1, level: 'B1' },
  { word: 'Challenge', options: ['Sinov / Qiyinchilik', 'Mukofot', 'Tanaffus', 'Javob'], correct: 0, level: 'B1' },
  { word: 'Discover', options: ['Yopmoq', 'Kashf qilmoq', 'Unutmoq', 'Qaytmoq'], correct: 1, level: 'A2' },
  { word: 'Honest', options: ['Rostgo‘y', 'Ayyor', 'Jim', 'Baland'], correct: 0, level: 'A2' },
  { word: 'Freedom', options: ['Qamoq', 'Erkinlik', 'Chegara', 'Qoidalar'], correct: 1, level: 'B1' },
  { word: 'Progress', options: ['Orqaga ketish', 'Taraqqiyot', 'To‘xtash', 'Xato'], correct: 1, level: 'B1' },
  { word: 'Quiet', options: ['Shovqinli', 'Tinch / Jim', 'Tez', 'Qorong‘i'], correct: 1, level: 'A1' },
  { word: 'Smile', options: ['Tabassum', 'Yig‘i', 'Qo‘rquv', 'G‘azab'], correct: 0, level: 'A1' },
  { word: 'Friend', options: ['Dushman', 'Do‘st', 'Begona', 'Nazoratchi'], correct: 1, level: 'A1' },
  { word: 'Weather', options: ['Ob-havo', 'Fasl', 'Soat', 'Yil'], correct: 0, level: 'A1' },
  { word: 'Spring', options: ['Qish', 'Kuz', 'Bahor', 'Yoz'], correct: 2, level: 'A1' },
  { word: 'Garden', options: ['Bog‘', 'Bozor', 'Ko‘prik', 'Bino'], correct: 0, level: 'A1' },
  { word: 'Strong', options: ['Zaif', 'Kuchli', 'Yengil', 'Kichik'], correct: 1, level: 'A1' },
  { word: 'Fast', options: ['Sekin', 'Tez', 'Uzoq', 'Qisqa'], correct: 1, level: 'A1' },
  { word: 'Borrow', options: ['Qarzga olmoq', 'Sotmoq', 'Sovg‘a qilmoq', 'Yo‘qotmoq'], correct: 0, level: 'A2' },
  { word: 'Careful', options: ['Ehtiyotkor', 'Shoshqaloq', 'Beparvo', 'Qo‘pol'], correct: 0, level: 'A2' },
  { word: 'Explain', options: ['Yashirmoq', 'Tushuntirmoq', 'Unutmoq', 'Buzmoq'], correct: 1, level: 'A2' },
  { word: 'Prepare', options: ['Tayyorlanmoq', 'Tugatmoq', 'Bekor qilmoq', 'Kechikmoq'], correct: 0, level: 'A2' },
  { word: 'Useful', options: ['Foydasiz', 'Foydali', 'Zararli', 'Qiyin'], correct: 1, level: 'A2' },
  { word: 'Memory', options: ['Xotira', 'Orzu', 'Taxmin', 'Savol'], correct: 0, level: 'A2' },
  { word: 'Success', options: ['Mag‘lubiyat', 'Muvaffaqiyat', 'Xato', 'Kutish'], correct: 1, level: 'A2' },
  { word: 'Compare', options: ['Solishtirmoq', 'Ajratmoq', 'Yashirmoq', 'Unutmoq'], correct: 0, level: 'B1' },
  { word: 'Protect', options: ['Buzmoq', 'Himoya qilmoq', 'Tashlamoq', 'Sotmoq'], correct: 1, level: 'B1' },
  { word: 'Benefit', options: ['Zarar', 'Foyda', 'Xavf', 'To‘siq'], correct: 1, level: 'B1' },
  { word: 'Effort', options: ['Harakat / Sa’y-harakat', 'Dangasalik', 'Tanaffus', 'Bahona'], correct: 0, level: 'B1' },
  { word: 'Suggest', options: ['Taqiqlamoq', 'Taklif qilmoq', 'Rad etmoq', 'Unutmoq'], correct: 1, level: 'B1' },
  { word: 'Opinion', options: ['Fikr', 'Dalil', 'Qonun', 'Buyruq'], correct: 0, level: 'B1' },
  { word: 'Purpose', options: ['Natija', 'Maqsad', 'Xato', 'Chegara'], correct: 1, level: 'B1' },
  { word: 'Balance', options: ['Muvozanat', 'Shovqin', 'Buzilish', 'Shoshilish'], correct: 0, level: 'B1' },
];

const toPracticeQuestion = (item) => ({
  word: item.word,
  prompt: `“${item.word}” so‘zining o‘zbekcha ma’nosi qaysi?`,
  options: item.options,
  correct: item.correct,
  explanation: `${item.example} — ${item.exampleUz}`,
  level: item.level,
  topic: item.topic,
});

const grammarLevelsEN = {
  A1: [
    { prompt: '“She ___ to work by bus every morning.” Bo‘sh joyni to‘ldiring:', options: ['go', 'goes', 'going', 'is go'], correct: 1, explanation: 'Present Simple zamonida “he / she / it” bilan fe’lga -s/-es qo‘shiladi: goes.' },
    { prompt: '“___ you speak English?” To‘g‘ri yordamchi fe’lni tanlang:', options: ['Does', 'Do', 'Is', 'Are'], correct: 1, explanation: '“You” olmoshi bilan Present Simple savolida “Do” ishlatiladi.' },
    { prompt: '“There ___ three books on the desk.”', options: ['is', 'are', 'am', 'be'], correct: 1, explanation: 'Ko‘plikdagi otlar (three books) bilan “there are” qo‘llaniladi.' },
    { prompt: '“My brother ___ a student.”', options: ['am', 'is', 'are', 'be'], correct: 1, explanation: 'Birlikdagi uchinchi shaxs (my brother) bilan “is” ishlatiladi.' },
  ],
  A2: [
    { prompt: '“I have lived here ___ five years.”', options: ['since', 'for', 'during', 'from'], correct: 1, explanation: 'Vaqt oralig‘i (five years) bilan “for” predlogi ishlatiladi.' },
    { prompt: '“Yesterday we ___ to Samarkand by train.”', options: ['go', 'went', 'gone', 'going'], correct: 1, explanation: '“Yesterday” o‘tgan zamonni bildiradi; “go” fe’lining shakli — went.' },
    { prompt: '“This bag is ___ than that one.”', options: ['heavy', 'heavier', 'heaviest', 'more heavy'], correct: 1, explanation: 'Qisqa sifatlarning qiyosiy darajasi -ier bilan yasaladi: heavier.' },
  ],
  B1: [
    { prompt: '“They ___ watching a film when I called.”', options: ['was', 'were', 'are', 'is'], correct: 1, explanation: '“They” ko‘plik olmoshi bilan o‘tgan davomli zamonda “were” ishlatiladi.' },
    { prompt: '“If it rains tomorrow, we ___ stay at home.”', options: ['will', 'would', 'did', 'were'], correct: 0, explanation: 'Birinchi shart gap (First Conditional) da asosiy gapda “will” keladi.' },
    { prompt: '“The report ___ by the team yesterday.”', options: ['wrote', 'was written', 'is writing', 'writes'], correct: 1, explanation: 'O‘tgan zamon majhul nisbati (Past Passive): was + V3 (written).' },
  ],
};

const readingPassagesEN = [
  {
    level: 'A1',
    passage: 'Aziza wakes up at six thirty every weekday. First, she washes her face and drinks a cup of green tea with fresh bread. At seven fifteen, she walks to the bus stop with her younger brother. They arrive at school before eight o’clock and greet their friends happily.',
    questions: [
      {
        prompt: 'Aziza maktabga kim bilan ketadi?',
        options: ['Ukasi bilan', 'Onasi bilan', 'Yolg‘iz', 'Qo‘shnisi bilan'],
        correct: 0,
        explanation: 'Matnda “with her younger brother” (ukasi bilan) deb ko‘rsatilgan.',
      },
      {
        prompt: 'Ular maktabga qachon yetib borishadi?',
        options: ['Soat sakkizdan keyin', 'Soat sakkizdan oldin', 'Tushda', 'Olti yarimda'],
        correct: 1,
        explanation: 'Matnda “before eight o’clock” (soat sakkizdan oldin) deyilgan.',
      },
    ],
  },
  {
    level: 'A2',
    passage: 'Last Saturday, our family visited the city market to buy ingredients for dinner. We chose bright tomatoes, sweet melons, and fresh herbs from a friendly farmer. After shopping, we stopped at a small cafe nearby, ordered two pots of tea, and talked about our upcoming trip to Bukhara.',
    questions: [
      {
        prompt: 'Oila shanba kuni bozorga nima uchun bordi?',
        options: ['Kechki ovqat uchun masalliq olishga', 'Yangi kiyim sotib olishga', 'Kitob qidirishga', 'Poyezdga chiqishga'],
        correct: 0,
        explanation: 'Matnda “to buy ingredients for dinner” (kechki ovqat masalliqlari uchun) deyilgan.',
      },
      {
        prompt: 'Xariddan keyin ular qayerda to‘xtashdi?',
        options: ['Mehmonxonada', 'Yaqin atrofdagi kichik kafeda', 'Kutubxonada', 'Vokzalda'],
        correct: 1,
        explanation: 'Matnda “stopped at a small cafe nearby” deb yozilgan.',
      },
      {
        prompt: 'Kafeda ular nima haqida suhbatlashishdi?',
        options: ['Uy vazifasi haqida', 'Buxoroga bo‘lajak safar haqida', 'Ob-havo haqida', 'Yangi ish haqida'],
        correct: 1,
        explanation: 'Ular “our upcoming trip to Bukhara” (Buxoroga safar) haqida gaplashishdi.',
      },
    ],
  },
  {
    level: 'B1',
    passage: 'Many learners believe they need hours of free time to improve a foreign language, yet short daily sessions often bring stronger results. Reading one short article, listening to a five-minute podcast, or reviewing ten flashcards every morning builds steady fluency without causing fatigue or stress.',
    questions: [
      {
        prompt: 'Matnga ko‘ra til o‘rganishda qaysi yondashuv yaxshiroq natija beradi?',
        options: ['Haftada bir marta ko‘p o‘qish', 'Har kuni qisqa, muntazam mashg‘ulotlar', 'Faqat grammatika yodlash', 'Hech qachon tinglamaslik'],
        correct: 1,
        explanation: 'Matnda “short daily sessions often bring stronger results” deb ta’kidlangan.',
      },
      {
        prompt: 'Qisqa kunlik mashqlar nimaning oldini oladi?',
        options: ['Charchoq va stressning', 'Lug‘at boyishining', 'Ravonlikning', 'Vaqt tejashning'],
        correct: 0,
        explanation: '“Without causing fatigue or stress” — charchoq va stress keltirib chiqarmaydi.',
      },
    ],
  },
  {
    level: 'B1',
    passage: 'Remote work has changed how modern teams communicate across different cities. Instead of long office meetings, colleagues now share clear digital updates, track project deadlines online, and rely on stable internet connections. While this flexibility saves travel time, good self-discipline remains essential for steady productivity.',
    questions: [
      {
        prompt: 'Masofaviy ish jamoalarga nimani tejashga yordam beradi?',
        options: ['Yo‘lga ketadigan vaqtni', 'Internet tezligini', 'Elektr energiyasini', 'Kompyuter xotirasini'],
        correct: 0,
        explanation: 'Matnda “saves travel time” (yo‘l vaqtini tejaydi) deb aytilgan.',
      },
      {
        prompt: 'Unumdorlikni saqlash uchun nima muhim deb ko‘rsatilgan?',
        options: ['Yaxshi o‘z-o‘zini boshqarish (intizom)', 'Uzoq majlislar', 'Qog‘oz hisobotlar', 'Kechikishlar'],
        correct: 0,
        explanation: '“Good self-discipline remains essential” — shaxsiy intizom muhim.',
      },
      {
        prompt: 'Xodimlar loyiha muddatlarini qayerda kuzatishadi?',
        options: ['Onlayn tarzda', 'Faqat telefonda', 'Devordagi qog‘ozda', 'Pochta orqali'],
        correct: 0,
        explanation: '“Track project deadlines online” — onlayn tarzda kuzatadilar.',
      },
    ],
  },
];

const listeningLevelsEN = {
  A1: [
    { type: 'listen-choice', audioText: 'Good morning, how are you?', audioLang: 'en-US', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Xayrli tong, qalaysiz?', 'Xayrli kech, qayerga ketyapsiz?', 'Kechirasiz, soat necha bo‘ldi?', 'Yaxshi tush ko‘ring!'], correct: 0, explanation: '“Good morning, how are you?” — “Xayrli tong, qalaysiz?”' },
    { type: 'listen-dictation', audioText: 'Please open the window', audioLang: 'en-US', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Please open the window', explanation: 'To‘g‘ri matn: “Please open the window” (Iltimos, derazani oching).' },
    { prompt: '“Could you say that again, please?” iborasi qachon ishlatiladi?', options: ['Gapni qaytarishni so‘rashda', 'Xayrlashishda', 'Minnatdorlikda', 'Kechikishda'], correct: 0, explanation: 'Suhbatdoshning gapini tushunmaganda muloyim qaytarishni so‘rash uchun ishlatiladi.' },
    { prompt: '“Excuse me, where is the exit?” gapini eshitsangiz, odam nimani qidirmoqda?', options: ['Chiqish eshigini', 'Kassani', 'Stolni', 'Avtobusni'], correct: 0, explanation: '“Exit” — chiqish joyini bildiradi.' },
    { prompt: '“Speak slowly, please.” nimani anglatadi?', options: ['Sekinroq gapiring, iltimos', 'Balandroq gapiring', 'Tezroq yozing', 'Jim turing'], correct: 0, explanation: 'Suhbatdoshdan sekinroq gapirishni so‘rash.' },
  ],
  A2: [
    { type: 'listen-choice', audioText: 'Where is the nearest station?', audioLang: 'en-US', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Eng yaqin bekat qayerda?', 'Chipta qancha turadi?', 'Poyezd qachon keladi?', 'Mehmonxona uzoqdami?'], correct: 0, explanation: '“Where is the nearest station?” — “Eng yaqin bekat qayerda?”' },
    { type: 'listen-dictation', audioText: 'I would like a cup of tea', audioLang: 'en-US', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'I would like a cup of tea', explanation: 'To‘g‘ri matn: “I would like a cup of tea” (Bir finjon choy ichmoqchi edim).' },
    { prompt: '“I didn’t catch the last word.” nimani anglatadi?', options: ['Oxirgi so‘zni eshitolmadim', 'Oxirgi so‘zni yozdim', 'Bu so‘zni bilaman', 'Tezroq gapiring'], correct: 0, explanation: '“Catch” bu kontekstda “eshitib ilg‘ab olish” ma’nosida keladi.' },
    { prompt: 'Qaysi so‘z jufti talaffuzda bir xil eshitiladi (homophones)?', options: ['Write / Right', 'Cat / Cut', 'Ship / Sheep', 'Live / Leave'], correct: 0, explanation: '“Write” va “Right” bir xil /raɪt/ tarzida talaffuz qilinadi.' },
    { prompt: '“Platform four, departing in five minutes” e’loni qayerda eshitiladi?', options: ['Poyezd vokzalida', 'Kutubxonada', 'Do‘konda', 'Maktabda'], correct: 0, explanation: '“Platform” va “departing” vokzal/stansiya e’lonlariga xos.' },
    { prompt: '“Knight” so‘zidagi qaysi harf talaffuzda o‘qilmaydi?', options: ['K harfi', 'N harfi', 'T harfi', 'Hamma harf o‘qiladi'], correct: 0, explanation: '“Knight” /naɪt/ deb o‘qiladi, boshidagi “k” talaffuz qilinmaydi.' },
  ],
  B1: [
    { type: 'listen-choice', audioText: 'Could you clarify that point?', audioLang: 'en-US', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Shu nuqtani aniqlashtirib bera olasizmi?', 'Boshqa mavzuga o‘taylikmi?', 'Hozir tanaffus qilamizmi?', 'Hammasi tayyormi?'], correct: 0, explanation: '“Could you clarify that point?” — “Shu nuqtani aniqlashtirib bera olasizmi?”' },
    { type: 'listen-dictation', audioText: 'Daily practice builds fluency', audioLang: 'en-US', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Daily practice builds fluency', explanation: 'To‘g‘ri matn: “Daily practice builds fluency” (Kunlik mashq ravonlikni oshiradi).' },
    { prompt: '“Pardon?” so‘zi ko‘tarilgan ohang (intonatsiya) bilan aytilsa nimani bildiradi?', options: ['Tushunmadim, qaytarib yuboring', 'Xayr', 'Roziman', 'Rahmat'], correct: 0, explanation: 'Ko‘tarilgan ohangdagi “Pardon?” muloyim qayta so‘rashdir.' },
    { prompt: '“Island” so‘zining to‘g‘ri talaffuzi qaysi?', options: ['/ˈaɪlənd/ (s o‘qilmaydi)', '/ˈɪzlənd/', '/ˈaɪslænd/', '/ɪsˈlənd/'], correct: 0, explanation: '“Island” so‘zidagi “s” harfi talaffuz qilinmaydi.' },
    { prompt: '“I’ll get back to you shortly” iborasi telefonda nimani bildiradi?', options: ['Tez orada sizga qayta aloqaga chiqaman', 'Qo‘ng‘iroqni o‘chiraman', 'Raqam xato', 'Keyinroq qo‘ng‘iroq qilmang'], correct: 0, explanation: '“Get back to someone” — qayta bog‘lanish, javob berish.' },
  ],
};

const speakingLevelsEN = {
  A1: [
    { type: 'speak-phrase', audioLang: 'en-US', targetPhrase: 'Nice to meet you', hintUz: 'Tanishganimdan xursandman', prompt: 'Quyidagi iborani aniq talaffuz qiling:', explanation: '“Nice to meet you” — tanishuvda eng ko‘p ishlatiladigan ibora.' },
    { type: 'speak-phrase', audioLang: 'en-US', targetPhrase: 'I drink tea every morning', hintUz: 'Men har kuni ertalab choy ichaman', prompt: 'Quyidagi gapni talaffuz qiling:', explanation: 'Ajoyib! Kundalik odat haqida sodda gap.' },
    { prompt: 'Tanishganda “Tanishganimdan xursandman” qanday aytiladi?', options: ['Nice to meet you!', 'See you yesterday!', 'How old is it?', 'Where are you go?'], correct: 0, explanation: '“Nice to meet you!” — tanishuvda eng tabiiy ibora.' },
    { prompt: 'Kafeda muloyim buyurtma berish uchun qaysi shakl to‘g‘ri?', options: ['Give me coffee!', 'I would like a coffee, please.', 'Want coffee now.', 'Coffee to me.'], correct: 1, explanation: '“I would like...” — xushmuomala so‘rovning standart shakli.' },
    { prompt: 'Yordam uchun minnatdorlik bildirganda qaysi javob mos?', options: ['You’re welcome!', 'No problem never!', 'Thank me!', 'Good morning!'], correct: 0, explanation: '“You’re welcome!” — “Arzimaydi!” ma’nosida ishlatiladi.' },
  ],
  A2: [
    { type: 'speak-phrase', audioLang: 'en-US', targetPhrase: 'Could you help me please', hintUz: 'Menga yordam bera olasizmi, iltimos', prompt: 'Quyidagi iltimosni talaffuz qiling:', explanation: '“Could you help me please” — muloyim yordam so‘rash.' },
    { prompt: 'Suhbatda fikringizni bildirish uchun eng tabiiy boshlanish qaysi?', options: ['In my opinion, ...', 'By my think, ...', 'On my head, ...', 'With my tell, ...'], correct: 0, explanation: '“In my opinion, ...” (Mening fikrimcha, ...) — eng keng tarqalgan tabiiy ibora.' },
    { prompt: 'Yo‘l so‘raganda xushmuomala boshlash qaysi?', options: ['Excuse me, could you tell me the way?', 'Hey, show road!', 'Tell me street now!', 'Where goes this?'], correct: 0, explanation: '“Excuse me, could you...” — muloyim murojaat.' },
    { prompt: 'Taklifni muloyim rad etish uchun qaysi ibora mos?', options: ['Thank you, maybe next time.', 'No, I hate it.', 'Go away.', 'Never ask me.'], correct: 0, explanation: '“Maybe next time” — odobli rad javobi.' },
  ],
  B1: [
    { type: 'speak-phrase', audioLang: 'en-US', targetPhrase: 'In my opinion daily practice is essential', hintUz: 'Mening fikrimcha, kunlik mashq juda muhim', prompt: 'Quyidagi fikrni ravon talaffuz qiling:', explanation: '“In my opinion...” bilan fikr bildirish.' },
    { prompt: 'Suhbatdosh fikriga qo‘shilganda qaysi iborani aytish mumkin?', options: ['That makes sense.', 'I am disagree.', 'No way possible.', 'Never mind you.'], correct: 0, explanation: '“That makes sense” — “Bu mantiqli / to‘g‘ri fikr” ma’nosida ishlatiladi.' },
    { prompt: 'Muzokarada aniqlik kiritish uchun qaysi gap mos?', options: ['Could you clarify that point?', 'Say something else!', 'I don’t care.', 'Stop talking now.'], correct: 0, explanation: '“Could you clarify...” — “Shu nuqtani aniqlashtirib bera olasizmi?”' },
    { prompt: 'Fikrni yumshoq tarzda qarshi chiqish bilan bildirish qaysi?', options: ['I see your point, however...', 'You are totally wrong!', 'That is false.', 'Listen to me only!'], correct: 0, explanation: '“I see your point, however...” — hurmat bilan boshqa fikr bildirish.' },
    { prompt: 'Suhbatni yakunlashda qaysi ibora tabiiy eshitiladi?', options: ['It was great talking to you.', 'Finish now.', 'I go away.', 'End of talk.'], correct: 0, explanation: '“It was great talking to you” — “Siz bilan suhbatlashish yoqimli bo‘ldi.”' },
  ],
};

const flattenLevels = (levelsObj) => [
  ...(levelsObj.A1 || []),
  ...(levelsObj.A2 || []),
  ...(levelsObj.B1 || []),
];

const readingQuestionsEN = readingPassagesEN.flatMap((p) =>
  p.questions.map((q) => ({
    ...q,
    level: p.level,
    passage: p.passage,
  }))
);

const readingLevelsEN = {
  A1: readingQuestionsEN.filter((q) => q.level === 'A1'),
  A2: readingQuestionsEN.filter((q) => q.level === 'A2'),
  B1: readingQuestionsEN.filter((q) => q.level === 'B1'),
};

const vocabLevelsEN = {
  A1: vocabA1,
  A2: vocabA2,
  B1: vocabB1,
};

export const EN_DATA = {
  code: 'EN',
  name: 'Ingliz tili',
  label: 'Ingliz tili',
  opponent: 'Oliver',
  heroCard: { word: 'Hello', translation: 'Salom', hint: 'Kundalik salomlashuv' },
  skills: [
    {
      id: 'vocabulary',
      title: 'Lug‘at',
      subtitle: 'So‘z boyligi va kartochkalar (A1–B1)',
      levels: vocabLevelsEN,
      questions: flattenLevels(vocabLevelsEN).map(toPracticeQuestion),
    },
    {
      id: 'grammar',
      title: 'Grammatika',
      subtitle: 'Tushunarli qoidalar va misollar',
      levels: grammarLevelsEN,
      questions: flattenLevels(grammarLevelsEN),
    },
    {
      id: 'reading',
      title: 'O‘qish',
      subtitle: 'Matnlar va ma’no tahlili',
      levels: readingLevelsEN,
      questions: readingQuestionsEN,
    },
    {
      id: 'listening',
      title: 'Tinglash',
      subtitle: 'Talaffuz va audio mashqlar',
      levels: listeningLevelsEN,
      questions: flattenLevels(listeningLevelsEN),
    },
    {
      id: 'speaking',
      title: 'Gapirish',
      subtitle: 'Jonli dialog va nutq mashqlari',
      levels: speakingLevelsEN,
      questions: flattenLevels(speakingLevelsEN),
    },
  ],
  duelWords: [
    ...flattenLevels(vocabLevelsEN).map(({ word, options, correct, level }) => ({
      word,
      options,
      correct,
      level,
    })),
    ...extraDuelWordsEN,
  ],
};
