const vocabA1 = [
  { word: 'Утро', options: ['Ertalab', 'Kechqurun', 'Tun', 'Tush'], correct: 0, example: 'Каждое утро я пью зелёный чай.', exampleUz: 'Men har kuni ertalab ko‘k choy ichaman.', level: 'A1', topic: 'daily life' },
  { word: 'Окно', options: ['Eshik', 'Deraza', 'Devor', 'Shift'], correct: 1, example: 'Откройте окно, пожалуйста.', exampleUz: 'Iltimos, derazani oching.', level: 'A1', topic: 'daily life' },
  { word: 'Часы', options: ['Kalit', 'Soat', 'Ko‘zgu', 'Daftar'], correct: 1, example: 'Мои часы показывают восемь.', exampleUz: 'Soatim sakkizni ko‘rsatmoqda.', level: 'A1', topic: 'daily life' },
  { word: 'Чистый', options: ['Kir', 'Toza', 'Eski', 'Og‘ir'], correct: 1, example: 'В комнате чистый воздух.', exampleUz: 'Xonada toza havo bor.', level: 'A1', topic: 'daily life' },
  { word: 'Спать', options: ['Uxlamoq', 'Yugurmoq', 'Kulmoq', 'O‘qimoq'], correct: 0, example: 'Ребёнку пора спать.', exampleUz: 'Bolaning uxlash vaqti bo‘ldi.', level: 'A1', topic: 'daily life' },
  { word: 'Билет', options: ['Chipta', 'Chamadon', 'Xarita', 'Pasport'], correct: 0, example: 'Я купил билет на поезд.', exampleUz: 'Men poyezdga chipta sotib oldim.', level: 'A1', topic: 'travel' },
  { word: 'Вокзал', options: ['Aeroport', 'Vokzal', 'Bekat', 'Do‘kon'], correct: 1, example: 'Мы встретились на вокзале.', exampleUz: 'Biz vokzalda uchrashdik.', level: 'A1', topic: 'travel' },
  { word: 'Карта', options: ['Xarita', 'Rasm', 'Maktub', 'Kitob'], correct: 0, example: 'На карте легко найти дорогу.', exampleUz: 'Xaritadan yo‘lni topish oson.', level: 'A1', topic: 'travel' },
  { word: 'Гостиница', options: ['Shifoxona', 'Mehmonxona', 'Kutubxona', 'Bozor'], correct: 1, example: 'Наша гостиница в центре города.', exampleUz: 'Mehmonxonamiz shahar markazida joylashgan.', level: 'A1', topic: 'travel' },
  { word: 'Хлеб', options: ['Non', 'Sut', 'Guruch', 'Go‘sht'], correct: 0, example: 'Свежий хлеб лежит на столе.', exampleUz: 'Yangi non stol ustida turibdi.', level: 'A1', topic: 'food' },
  { word: 'Вода', options: ['Choy', 'Suv', 'Sharbat', 'Qahva'], correct: 1, example: 'Пейте больше чистой воды.', exampleUz: 'Ko‘proq toza suv iching.', level: 'A1', topic: 'food' },
  { word: 'Яблоко', options: ['Uzum', 'Olma', 'Nok', 'Shaftoli'], correct: 1, example: 'Это красное яблоко очень сладкое.', exampleUz: 'Bu qizil olma juda shirin.', level: 'A1', topic: 'food' },
  { word: 'Ужин', options: ['Nonushta', 'Tushlik', 'Kechki ovqat', 'Shirinlik'], correct: 2, example: 'Ужин будет готов в семь.', exampleUz: 'Kechki ovqat soat yettida tayyor bo‘ladi.', level: 'A1', topic: 'food' },
  { word: 'Сладкий', options: ['Sho‘r', 'Achchiq', 'Shirin', 'Nordon'], correct: 2, example: 'Я люблю сладкий виноград.', exampleUz: 'Men shirin uzumni yaxshi ko‘raman.', level: 'A1', topic: 'food' },
  { word: 'Офис', options: ['Ofis', 'Zavod', 'Bozor', 'Maydon'], correct: 0, example: 'Мой брат работает в офисе.', exampleUz: 'Akam ofisda ishlaydi.', level: 'A1', topic: 'work' },
  { word: 'Работа', options: ['Ta’til', 'Ish', 'Maosh', 'Dam'], correct: 1, example: 'Эта работа мне очень нравится.', exampleUz: 'Bu ish menga juda yoqadi.', level: 'A1', topic: 'work' },
  { word: 'Команда', options: ['Jamoa', 'Rahbar', 'Mijoz', 'Xona'], correct: 0, example: 'У нас дружная команда.', exampleUz: 'Bizda ahil jamoa bor.', level: 'A1', topic: 'work' },
  { word: 'Стол', options: ['Stul', 'Stol', 'Javon', 'Gilam'], correct: 1, example: 'Тетрадь лежит на столе.', exampleUz: 'Daftar stol ustida yotibdi.', level: 'A1', topic: 'work' },
  { word: 'Школа', options: ['Maktab', 'Bog‘cha', 'Teatr', 'Kafe'], correct: 0, example: 'Школа открывается в восемь утра.', exampleUz: 'Maktab ertalab sakkizda ochiladi.', level: 'A1', topic: 'education' },
  { word: 'Учитель', options: ['O‘quvchi', 'O‘qituvchi', 'Shifokor', 'Muhandis'], correct: 1, example: 'Наш учитель объясняет понятно.', exampleUz: 'O‘qituvchimiz tushunarli qilib tushuntiradi.', level: 'A1', topic: 'education' },
  { word: 'Книга', options: ['Qalam', 'Kitob', 'Sumka', 'Doska'], correct: 1, example: 'Я читаю интересную книгу.', exampleUz: 'Men qiziqarli kitob o‘qiyapman.', level: 'A1', topic: 'education' },
  { word: 'Ручка', options: ['Ruchka', 'Chizg‘ich', 'O‘chirg‘ich', 'Qaychi'], correct: 0, example: 'Дайте мне, пожалуйста, ручку.', exampleUz: 'Iltimos, menga ruchka bering.', level: 'A1', topic: 'education' },
  { word: 'Мама', options: ['Ota', 'Ona', 'Opa', 'Xola'], correct: 1, example: 'Мама готовит вкусный плов.', exampleUz: 'Onam mazali palov pishiradilar.', level: 'A1', topic: 'family' },
  { word: 'Брат', options: ['Aka / Uka', 'Opa / Singil', 'Amaki', 'Bobo'], correct: 0, example: 'Мой младший брат учится в школе.', exampleUz: 'Ukam maktabda o‘qiydi.', level: 'A1', topic: 'family' },
  { word: 'Дом', options: ['Ko‘cha', 'Uy', 'Hovli', 'Qishloq'], correct: 1, example: 'Наш дом светлый и уютный.', exampleUz: 'Uyimiz yorug‘ va shinam.', level: 'A1', topic: 'family' },
  { word: 'Ребёнок', options: ['Katta', 'Bola', 'Qo‘shni', 'Do‘st'], correct: 1, example: 'Ребёнок рисует красивый дом.', exampleUz: 'Bola chiroyli uy rasmini chizmoqda.', level: 'A1', topic: 'family' },
  { word: 'Телефон', options: ['Telefon', 'Televizor', 'Soat', 'Kamera'], correct: 0, example: 'Мой телефон заряжается.', exampleUz: 'Telefonim quvvatlanmoqda.', level: 'A1', topic: 'technology' },
  { word: 'Экран', options: ['Tugma', 'Ekran', 'Sim', 'Batareya'], correct: 1, example: 'Экран телефона очень яркий.', exampleUz: 'Telefon ekrani juda yorqin.', level: 'A1', topic: 'technology' },
  { word: 'Почта', options: ['Elektron pochta / Pochta', 'Telefon raqami', 'Manzil', 'Fayl'], correct: 0, example: 'Я отправил письмо на почту.', exampleUz: 'Men pochtaga xat yubordim.', level: 'A1', topic: 'technology' },
  { word: 'Кнопка', options: ['Tugma', 'Ekran', 'Ovoz', 'Rasm'], correct: 0, example: 'Нажмите зелёную кнопку.', exampleUz: 'Yashil tugmani bosing.', level: 'A1', topic: 'technology' },
];

const vocabA2 = [
  { word: 'Привычка', options: ['Odat', 'Reja', 'Xato', 'Orzu'], correct: 0, example: 'Читать каждый день — полезная привычка.', exampleUz: 'Har kuni o‘qish — foydali odat.', level: 'A2', topic: 'daily life' },
  { word: 'Сосед', options: ['Hamkasb', 'Qo‘shni', 'Qarindosh', 'Sinfdosh'], correct: 1, example: 'Наш сосед очень добрый человек.', exampleUz: 'Qo‘shnimiz juda mehribon inson.', level: 'A2', topic: 'daily life' },
  { word: 'Расписание', options: ['Ta’til', 'Jadval', 'Hisob', 'Sovg‘a'], correct: 1, example: 'Посмотрите расписание занятий.', exampleUz: 'Darslar jadvaliga qarang.', level: 'A2', topic: 'daily life' },
  { word: 'Занятой', options: ['Bo‘sh', 'Band', 'Tinch', 'Yalqov'], correct: 1, example: 'Сегодня у меня занятой день.', exampleUz: 'Bugun mening kunim juda band.', level: 'A2', topic: 'daily life' },
  { word: 'Багаж', options: ['Chipta', 'Yuk / Bagaj', 'Kassa', 'Yo‘lak'], correct: 1, example: 'Не оставляйте багаж без присмотра.', exampleUz: 'Yukingizni qarovsiz qoldirmang.', level: 'A2', topic: 'travel' },
  { word: 'Поездка', options: ['Sayohat / Safar', 'Bekat', 'Manzil', 'Kechikish'], correct: 0, example: 'Поездка в Бухару прошла отлично.', exampleUz: 'Buxoroga safar a’lo darajada o‘tdi.', level: 'A2', topic: 'travel' },
  { word: 'Пассажир', options: ['Haydovchi', 'Yo‘lovchi', 'Nazoratchi', 'Mexanik'], correct: 1, example: 'Каждый пассажир должен иметь билет.', exampleUz: 'Har bir yo‘lovchida chipta bo‘lishi kerak.', level: 'A2', topic: 'travel' },
  { word: 'Направление', options: ['Yo‘nalish', 'Masofa', 'Tezlik', 'Chegara'], correct: 0, example: 'Мы выбрали правильное направление.', exampleUz: 'Biz to‘g‘ri yo‘nalishni tanladik.', level: 'A2', topic: 'travel' },
  { word: 'Прибыть', options: ['Jo‘namoq', 'Yetib kelmoq', 'Kechikmoq', 'Qaytmoq'], correct: 1, example: 'Поезд должен прибыть вовремя.', exampleUz: 'Poyezd o‘z vaqtida yetib kelishi kerak.', level: 'A2', topic: 'travel' },
  { word: 'Рецепт', options: ['Retsept', 'Idish', 'Hisob', 'Taom'], correct: 0, example: 'Бабушка поделилась рецептом пирога.', exampleUz: 'Buvim pirog retsepti bilan bo‘lishdilar.', level: 'A2', topic: 'food' },
  { word: 'Вкусный', options: ['Mazali', 'Tuzsiz', 'Sovuq', 'Achchiq'], correct: 0, example: 'Суп получился очень вкусным.', exampleUz: 'Sho‘rva juda mazali chiqdi.', level: 'A2', topic: 'food' },
  { word: 'Официант', options: ['Oshpaz', 'Ofitsiant', 'Kassir', 'Mijoz'], correct: 1, example: 'Официант быстро принёс меню.', exampleUz: 'Ofitsiant menyuni tez olib keldi.', level: 'A2', topic: 'food' },
  { word: 'Полезный', options: ['Zararli', 'Foydali', 'Yog‘li', 'Qimmat'], correct: 1, example: 'Овощи и фрукты — полезная еда.', exampleUz: 'Sabzavot va mevalar — foydali taom.', level: 'A2', topic: 'food' },
  { word: 'Зарплата', options: ['Soliq', 'Maosh', 'Qarz', 'Xarajat'], correct: 1, example: 'Он получил зарплату в пятницу.', exampleUz: 'U juma kuni maoshini oldi.', level: 'A2', topic: 'work' },
  { word: 'Собрание', options: ['Yig‘ilish', 'Tanaffus', 'Bayram', 'Safar'], correct: 0, example: 'Собрание начнётся через десять минут.', exampleUz: 'Yig‘ilish o‘n daqiqadan keyin boshlanadi.', level: 'A2', topic: 'work' },
  { word: 'Руководитель', options: ['Xodim', 'Rahbar', 'Hamkor', 'Stajyor'], correct: 1, example: 'Руководитель поддержал нашу идею.', exampleUz: 'Rahbar g‘oyamizni qo‘llab-quvvatladi.', level: 'A2', topic: 'work' },
  { word: 'Срок', options: ['Boshlanish', 'Muddat', 'Reja', 'Hisobot'], correct: 1, example: 'Мы сдали проект точно в срок.', exampleUz: 'Biz loyihani aynan muddatida topshirdik.', level: 'A2', topic: 'work' },
  { word: 'Практика', options: ['Amaliyot / Mashq', 'Imtihon', 'Ta’til', 'Qoida'], correct: 0, example: 'Язык требует ежедневной практики.', exampleUz: 'Til har kunlik amaliyotni talab qiladi.', level: 'A2', topic: 'education' },
  { word: 'Словарь', options: ['Daftar', 'Lug‘at', 'Darslik', 'Jadval'], correct: 1, example: 'Проверьте это слово в словаре.', exampleUz: 'Bu so‘zni lug‘atdan tekshiring.', level: 'A2', topic: 'education' },
  { word: 'Задание', options: ['Topshiriq / Vazifa', 'Tanaffus', 'Savol', 'Baholar'], correct: 0, example: 'Я уже выполнил домашнее задание.', exampleUz: 'Men uy vazifasini allaqachon bajardim.', level: 'A2', topic: 'education' },
  { word: 'Улучшить', options: ['Yomonlashtirmoq', 'Yaxshilamoq', 'Unutmoq', 'To‘xtatmoq'], correct: 1, example: 'Чтение помогает улучшить память.', exampleUz: 'O‘qish xotirani yaxshilashga yordam beradi.', level: 'A2', topic: 'education' },
  { word: 'Родственник', options: ['Begona', 'Qarindosh', 'Qo‘shni', 'Hamkasb'], correct: 1, example: 'На праздник пришли все родственники.', exampleUz: 'Bayramga barcha qarindoshlar kelishdi.', level: 'A2', topic: 'family' },
  { word: 'Поддержка', options: ['Qo‘llab-quvvatlash', 'Rad etish', 'Tanqid', 'Kechikish'], correct: 0, example: 'Поддержка семьи очень важна.', exampleUz: 'Oilaning qo‘llab-quvvatlashi juda muhim.', level: 'A2', topic: 'family' },
  { word: 'Праздновать', options: ['Unutmoq', 'Nishonlamoq', 'Bekor qilmoq', 'Yashirmoq'], correct: 1, example: 'Мы будем праздновать день рождения.', exampleUz: 'Biz tug‘ilgan kunni nishonlaymiz.', level: 'A2', topic: 'family' },
  { word: 'Родители', options: ['Farzandlar', 'Ota-ona', 'Nabiralar', 'Jiyanlar'], correct: 1, example: 'Мои родители живут в Ташкенте.', exampleUz: 'Ota-onam Toshkentda yashaydilar.', level: 'A2', topic: 'family' },
  { word: 'Пароль', options: ['Foydalanuvchi', 'Parol', 'Havola', 'Fayl'], correct: 1, example: 'Придумайте надёжный пароль.', exampleUz: 'Ishonchli parol o‘ylab toping.', level: 'A2', topic: 'technology' },
  { word: 'Скачать', options: ['Yuklab olmoq', 'O‘chirmoq', 'Chop etmoq', 'Ulashmoq'], correct: 0, example: 'Вы можете скачать аудиоурок.', exampleUz: 'Siz audio darsni yuklab olishingiz mumkin.', level: 'A2', topic: 'technology' },
  { word: 'Клавиатура', options: ['Sichqoncha', 'Klaviatura', 'Ekran', 'Karnay'], correct: 1, example: 'Новая клавиатура работает очень тихо.', exampleUz: 'Yangi klaviatura juda jim ishlaydi.', level: 'A2', topic: 'technology' },
  { word: 'Сообщение', options: ['Xabar', 'Rasm', 'Video', 'Papka'], correct: 0, example: 'Я получил ваше сообщение.', exampleUz: 'Men sizning xabaringizni oldim.', level: 'A2', topic: 'technology' },
  { word: 'Батарея', options: ['Zaryadlovchi', 'Batareya', 'Xotira', 'Tarmoq'], correct: 1, example: 'Батарея держит заряд весь день.', exampleUz: 'Batareya quvvatni kun bo‘yi ushlab turadi.', level: 'A2', topic: 'technology' },
];

const vocabB1 = [
  { word: 'Распорядок', options: ['Kun tartibi', 'Tasodif', 'Sarguzasht', 'Tanaffus'], correct: 0, example: 'Чёткий распорядок дня экономит время.', exampleUz: 'Aniq kun tartibi vaqtni tejaydi.', level: 'B1', topic: 'daily life' },
  { word: 'Терпение', options: ['Shoshilish', 'Sabr-toqat', 'G‘azab', 'Qo‘rquv'], correct: 1, example: 'Терпение помогает достичь цели.', exampleUz: 'Sabr maqsadga erishishga yordam beradi.', level: 'B1', topic: 'daily life' },
  { word: 'Решение', options: ['Savol', 'Qaror', 'Shubha', 'Bahona'], correct: 1, example: 'Мы приняли правильное решение.', exampleUz: 'Biz to‘g‘ri qaror qabul qildik.', level: 'B1', topic: 'daily life' },
  { word: 'Надёжный', options: ['Ishonchli', 'Shubhali', 'Qimmat', 'Vaqtinchalik'], correct: 0, example: 'Это надёжный способ выучить слова.', exampleUz: 'Bu so‘zlarni o‘rganishning ishonchli usuli.', level: 'B1', topic: 'daily life' },
  { word: 'Назначение', options: ['Jo‘nash joyi', 'Belgilangan manzil', 'Bekat', 'Chipta'], correct: 1, example: 'Пункт назначения уже близко.', exampleUz: 'Belgilangan manzil allaqachon yaqin.', level: 'B1', topic: 'travel' },
  { word: 'Жильё', options: ['Turar joy', 'Transport', 'Sug‘urta', 'Ekskursiya'], correct: 0, example: 'Мы заранее нашли удобное жильё.', exampleUz: 'Biz oldindan qulay turar joy topdik.', level: 'B1', topic: 'travel' },
  { word: 'Таможня', options: ['Bojxona', 'Kassa', 'Kutish zali', 'Mehmonxona'], correct: 0, example: 'Контроль на таможне прошёл быстро.', exampleUz: 'Bojxonadagi tekshiruv tez o‘tdi.', level: 'B1', topic: 'travel' },
  { word: 'Исследовать', options: ['Tark etmoq', 'Tadqiq / kashf qilmoq', 'Yopmoq', 'Bekor qilmoq'], correct: 1, example: 'Туристы любят исследовать старые улицы.', exampleUz: 'Sayyohlar eski ko‘chalarni o‘rganishni yaxshi ko‘radilar.', level: 'B1', topic: 'travel' },
  { word: 'Задержка', options: ['Tezlashish', 'Kechikish', 'Boshlanish', 'Jo‘nash'], correct: 1, example: 'Из-за тумана произошла задержка рейса.', exampleUz: 'Tuman tufayli reys kechikishi yuz berdi.', level: 'B1', topic: 'travel' },
  { word: 'Ингредиент', options: ['Masalliq / tarkibiy qism', 'Idish', 'Ovqatlanish', 'Hisob'], correct: 0, example: 'Свежая зелень — главный ингредиент.', exampleUz: 'Yangi ko‘katlar — asosiy masalliq.', level: 'B1', topic: 'food' },
  { word: 'Питание', options: ['Ovqatlanish / oziqlanish', 'Pishirish', 'Buyurtma', 'Ta’m'], correct: 0, example: 'Правильное питание даёт энергию.', exampleUz: 'To‘g‘ri ovqatlanish kuch-quvvat beradi.', level: 'B1', topic: 'food' },
  { word: 'Напиток', options: ['Shirinlik', 'Ichimlik', 'Salat', 'Non'], correct: 1, example: 'Выберите любой горячий напиток.', exampleUz: 'Istalgan issiq ichimlikni tanlang.', level: 'B1', topic: 'food' },
  { word: 'Аппетит', options: ['Ishtaha', 'Chanqoqlik', 'Charchoq', 'Ta’m'], correct: 0, example: 'После прогулки появился хороший аппетит.', exampleUz: 'Sayrdan keyin yaxshi ishtaha ochildi.', level: 'B1', topic: 'food' },
  { word: 'Возможность', options: ['To‘siq', 'Imkoniyat', 'Xato', 'Qarz'], correct: 1, example: 'Не упустите эту возможность.', exampleUz: 'Bu imkoniyatni qo‘ldan boy bermang.', level: 'B1', topic: 'work' },
  { word: 'Опыт', options: ['Tajriba', 'Orzu', 'Taxmin', 'Qoida'], correct: 0, example: 'У него большой опыт работы.', exampleUz: 'Uning katta ish tajribasi bor.', level: 'B1', topic: 'work' },
  { word: 'Коллега', options: ['Mijoz', 'Hamkasb', 'Raqib', 'Boshliq'], correct: 1, example: 'Коллега помог мне с отчётом.', exampleUz: 'Hamkasbim menga hisobotda yordam berdi.', level: 'B1', topic: 'work' },
  { word: 'Достичь', options: ['Yo‘qotmoq', 'Erishmoq', 'Qoldirmoq', 'Kutmoq'], correct: 1, example: 'Упорство помогает достичь успеха.', exampleUz: 'Qat’iyat muvaffaqiyatga erishishga yordam beradi.', level: 'B1', topic: 'work' },
  { word: 'Беглость', options: ['Ravonlik', 'Sekinlik', 'Qo‘rquv', 'Charchoq'], correct: 0, example: 'Диалоги развивают беглость речи.', exampleUz: 'Dialoglar nutq ravonligini rivojlantiradi.', level: 'B1', topic: 'education' },
  { word: 'Знание', options: ['Bilim', 'Shovqin', 'Xavf', 'Yordam'], correct: 0, example: 'Знание языков открывает новые двери.', exampleUz: 'Tillarni bilish yangi eshiklarni ochadi.', level: 'B1', topic: 'education' },
  { word: 'Исследование', options: ['Tadqiqot', 'Takrorlash', 'Tarjima', 'Imtihon'], correct: 0, example: 'Студенты провели научное исследование.', exampleUz: 'Talabalar ilmiy tadqiqot o‘tkazdilar.', level: 'B1', topic: 'education' },
  { word: 'Вдохновлять', options: ['Taqiqlamoq', 'Ilhomlantirmoq', 'Kechikmoq', 'Buzmoq'], correct: 1, example: 'Хорошие наставники вдохновляют учеников.', exampleUz: 'Yaxshi ustozlar o‘quvchilarni ilhomlantiradilar.', level: 'B1', topic: 'education' },
  { word: 'Поколение', options: ['Avlod', 'Oila', 'Qarindosh', 'Qo‘shni'], correct: 0, example: 'Новое поколение быстро осваивает технологии.', exampleUz: 'Yangi avlod texnologiyalarni tez o‘zlashtiradi.', level: 'B1', topic: 'family' },
  { word: 'Ответственность', options: ['Mas’uliyat', 'Erkinlik', 'Dam olish', 'Odat'], correct: 0, example: 'Он берёт на себя ответственность.', exampleUz: 'U mas’uliyatni o‘z zimmasiga oladi.', level: 'B1', topic: 'family' },
  { word: 'Традиция', options: ['An’ana', 'Qonun', 'Yangilik', 'Sayohat'], correct: 0, example: 'Гостеприимство — наша семейная традиция.', exampleUz: 'Mehmondo‘stlik — bizning oilaviy an’anamiz.', level: 'B1', topic: 'family' },
  { word: 'Уважение', options: ['Hurmat', 'Rashk', 'Bahs', 'Shubha'], correct: 0, example: 'Взаимное уважение укрепляет семью.', exampleUz: 'O‘zaro hurmat oilani mustahkamlaydi.', level: 'B1', topic: 'family' },
  { word: 'Устройство', options: ['Qurilma', 'Dastur', 'Tarmoq', 'Xabar'], correct: 0, example: 'Приложение работает на любом устройстве.', exampleUz: 'Ilova har qanday qurilmada ishlaydi.', level: 'B1', topic: 'technology' },
  { word: 'Безопасность', options: ['Xavfsizlik', 'Tezlik', 'Aloqa', 'Dizayn'], correct: 0, example: 'Мы заботимся о безопасности данных.', exampleUz: 'Biz ma’lumotlar xavfsizligi haqida qayg‘uramiz.', level: 'B1', topic: 'technology' },
  { word: 'Обновление', options: ['O‘chirish', 'Yangilanish', 'Nusxalash', 'Saqlash'], correct: 1, example: 'Вышло новое обновление системы.', exampleUz: 'Tizimning yangi yangilanishi chiqdi.', level: 'B1', topic: 'technology' },
  { word: 'Соединение', options: ['Ulanish / Aloqa', 'Uzilish', 'Zaryad', 'Ekran'], correct: 0, example: 'Для урока нужно стабильное соединение.', exampleUz: 'Dars uchun barqaror internet aloqasi kerak.', level: 'B1', topic: 'technology' },
  { word: 'Эффективный', options: ['Samarasiz', 'Samarali', 'Qiyin', 'Oddiy'], correct: 1, example: 'Это очень эффективный метод обучения.', exampleUz: 'Bu juda samarali o‘qitish usuli.', level: 'B1', topic: 'technology' },
];

const extraDuelWordsRU = [
  { word: 'Успех', options: ['Muvaffaqiyat', 'Xato', 'Kutish', 'Shubha'], correct: 0, level: 'A2' },
  { word: 'Объяснить', options: ['Yashirmoq', 'Tushuntirmoq', 'Unutmoq', 'Buzmoq'], correct: 1, level: 'A2' },
  { word: 'Вовремя', options: ['Kech', 'O‘z vaqtida', 'Hech qachon', 'Sekin'], correct: 1, level: 'A2' },
  { word: 'Совет', options: ['Maslahat', 'Savol', 'Buyruq', 'Jazo'], correct: 0, level: 'A2' },
  { word: 'Преимущество', options: ['Kamchilik', 'Afzallik', 'To‘siq', 'Yo‘qotish'], correct: 1, level: 'B1' },
  { word: 'Внимательно', options: ['Shoshilib', 'E’tibor bilan', 'Beparvo', 'Baland'], correct: 1, level: 'A2' },
  { word: 'Цель', options: ['Maqsad', 'Boshlanish', 'Sabab', 'Natija'], correct: 0, level: 'A2' },
  { word: 'Доверие', options: ['Qo‘rquv', 'Ishonch', 'Rashk', 'G‘azab'], correct: 1, level: 'B1' },
  { word: 'Развитие', options: ['Rivojlanish', 'To‘xtash', 'Qaytish', 'Kamayish'], correct: 0, level: 'B1' },
  { word: 'Результат', options: ['Boshlanish', 'Natija', 'Sabab', 'Shubha'], correct: 1, level: 'A2' },
  { word: 'Честный', options: ['Halol / Rostgo‘y', 'Ayyor', 'Sekin', 'Arzon'], correct: 0, level: 'B1' },
  { word: 'Свобода', options: ['Chegara', 'Erkinlik', 'Qoida', 'Jarima'], correct: 1, level: 'B1' },
  { word: 'Тихий', options: ['Shovqinli', 'Tinch / Jim', 'Tez', 'Qorong‘i'], correct: 1, level: 'A1' },
  { word: 'Улыбка', options: ['Tabassum', 'Yig‘i', 'Qo‘rquv', 'G‘azab'], correct: 0, level: 'A1' },
  { word: 'Друг', options: ['Dushman', 'Do‘st', 'Begona', 'Nazoratchi'], correct: 1, level: 'A1' },
  { word: 'Погода', options: ['Ob-havo', 'Fasl', 'Soat', 'Yil'], correct: 0, level: 'A1' },
  { word: 'Весна', options: ['Qish', 'Kuz', 'Bahor', 'Yoz'], correct: 2, level: 'A1' },
  { word: 'Сад', options: ['Bog‘', 'Bozor', 'Ko‘prik', 'Bino'], correct: 0, level: 'A1' },
  { word: 'Сильный', options: ['Zaif', 'Kuchli', 'Yengil', 'Kichik'], correct: 1, level: 'A1' },
  { word: 'Быстро', options: ['Sekin', 'Tez', 'Uzoq', 'Qisqa'], correct: 1, level: 'A1' },
  { word: 'Память', options: ['Xotira', 'Orzu', 'Taxmin', 'Savol'], correct: 0, level: 'A2' },
  { word: 'Сравнить', options: ['Solishtirmoq', 'Ajratmoq', 'Yashirmoq', 'Unutmoq'], correct: 0, level: 'B1' },
  { word: 'Защитить', options: ['Buzmoq', 'Himoya qilmoq', 'Tashlamoq', 'Sotmoq'], correct: 1, level: 'B1' },
  { word: 'Польза', options: ['Zarar', 'Foyda', 'Xavf', 'To‘siq'], correct: 1, level: 'B1' },
  { word: 'Усилие', options: ['Harakat / Sa’y-harakat', 'Dangasalik', 'Tanaffus', 'Bahona'], correct: 0, level: 'B1' },
  { word: 'Предложить', options: ['Taqiqlamoq', 'Taklif qilmoq', 'Rad etmoq', 'Unutmoq'], correct: 1, level: 'B1' },
  { word: 'Мнение', options: ['Fikr', 'Dalil', 'Qonun', 'Buyruq'], correct: 0, level: 'B1' },
  { word: 'Равновесие', options: ['Muvozanat', 'Shovqin', 'Buzilish', 'Shoshilish'], correct: 0, level: 'B1' },
  { word: 'Осторожный', options: ['Ehtiyotkor', 'Shoshqaloq', 'Beparvo', 'Qo‘pol'], correct: 0, level: 'A2' },
  { word: 'Готовить', options: ['Tayyorlamoq', 'Tugatmoq', 'Bekor qilmoq', 'Kechikmoq'], correct: 0, level: 'A2' },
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

const grammarLevelsRU = {
  A1: [
    { prompt: '“Я иду ___ университет.” To‘g‘ri predlogni tanlang:', options: ['на', 'в', 'у', 'к'], correct: 1, explanation: 'Bino yoki muassasa ichiga yo‘nalishda “в” predlogi ishlatiladi.' },
    { prompt: '“Моё любимое ___” — bo‘sh joyga qaysi ot mos keladi?', options: ['книга', 'фильм', 'время', 'город'], correct: 2, explanation: '“Моё любимое” (средний род) bilan средний родdagi “время” so‘zi moslashadi.' },
    { prompt: '“Вчера мы ___ в парке.”', options: ['гуляем', 'гуляли', 'будем гулять', 'гуляю'], correct: 1, explanation: '“Вчера” o‘tgan zamonni bildiradi; ko‘plikda “гуляли” ishlatiladi.' },
    { prompt: '“Это ___ новый телефон.” (“я” olmoshiga tegishli)', options: ['моя', 'мой', 'моё', 'мои'], correct: 1, explanation: '“Телефон” — мужской род, shuning uchun “мой” ishlatiladi.' },
  ],
  A2: [
    { prompt: '“У меня нет ___.” (“время” so‘zining to‘g‘ri shakli)', options: ['время', 'времени', 'времён', 'временем'], correct: 1, explanation: '“Нет” so‘zidan keyin Родительный падеж keladi: времени.' },
    { prompt: '“Я говорю ___ русски.” To‘g‘ri shaklni tanlang:', options: ['в', 'на', 'по-', 'о'], correct: 2, explanation: 'Tillarda gapirishda “по-русски”, “по-английски” ishlatiladi.' },
    { prompt: '“Она дала книгу ___.” (друг → Дательный падеж)', options: ['друг', 'друга', 'другу', 'другом'], correct: 2, explanation: '“Дать кому?” savoliga Дательный падеж javob beradi: другу.' },
  ],
  B1: [
    { prompt: '“Вчера я ___ интересную книгу.” (tugallangan natijali harakat)', options: ['читал', 'прочитал', 'читаю', 'буду читать'], correct: 1, explanation: 'Tugallangan natijali harakat uchun СВ fe’li “прочитал” ishlatiladi.' },
    { prompt: '“Если будет хорошая погода, мы ___ за город.”', options: ['поедем', 'ехали', 'ездим', 'поехали'], correct: 0, explanation: 'Kelasi zamondagi shart gapda asosiy qismda kelasi zamon (поедем) ishlatiladi.' },
    { prompt: '“Письмо было ___ вовремя.”', options: ['написал', 'написано', 'пишет', 'написать'], correct: 1, explanation: 'Средний род (письмо) bilan qisqa majhul sifatdosh: написано.' },
  ],
};

const readingPassagesRU = [
  {
    level: 'A1',
    passage: 'Каждое утро Тимур встаёт в семь часов. Он умывается, делает лёгкую зарядку и завтракает с семьёй. В восемь часов Тимур выходит из дома и идёт пешком в школу, потому что она находится совсем рядом.',
    questions: [
      {
        prompt: 'Timur maktabga qanday boradi?',
        options: ['Avtobusda', 'Piyoda', 'Metroda', 'Velosipedda'],
        correct: 1,
        explanation: 'Matnda “идёт пешком в школу” (piyoda boradi) deb yozilgan.',
      },
      {
        prompt: 'Timur soat nechada uydan chiqadi?',
        options: ['Soat yettida', 'Soat sakkizda', 'Soat to‘qqizda', 'Olti yarimda'],
        correct: 1,
        explanation: 'Matnda “в восемь часов Тимур выходит из дома” deyilgan.',
      },
    ],
  },
  {
    level: 'A2',
    passage: 'В субботу наша семья поехала на рынок за свежими фруктами и овощами. Мы купили сладкий виноград, яблоки и ароматный хлеб. По дороге домой мы зашли в небольшое кафе, выпили горячий чай и обсудили летнюю поездку в горы.',
    questions: [
      {
        prompt: 'Oila shanba kuni bozordan nima sotib oldi?',
        options: ['Yangi meva va non', 'Kitob va daftar', 'Yangi kiyim', 'Telefon'],
        correct: 0,
        explanation: 'Matnda uzum, olma va non sotib olgani aytilgan.',
      },
      {
        prompt: 'Uyga qaytayotib ular kafeda nima ichishdi?',
        options: ['Qahva', 'Issiq choy', 'Sovuq sharbat', 'Sut'],
        correct: 1,
        explanation: 'Matnda “выпили горячий чай” (issiq choy ichishdi) deyilgan.',
      },
      {
        prompt: 'Kafeda ular qaysi rejani muhokama qilishdi?',
        options: ['Yozgi tog‘ safarini', 'Maktab imtihonini', 'Ofis yig‘ilishini', 'Ta’mirlash ishlarini'],
        correct: 0,
        explanation: '“Обсудили летнюю поездку в горы” — yozgi tog‘ safarini muhokama qilishdi.',
      },
    ],
  },
  {
    level: 'B1',
    passage: 'Многие ученики считают, что для изучения языка нужно заниматься по три часа подряд. Однако короткие ежедневные занятия по пятнадцать минут дают более устойчивый результат. Регулярное повторение слов и короткие диалоги помогают мозгу запоминать материал без лишней усталости.',
    questions: [
      {
        prompt: 'Matnga ko‘ra qanday mashg‘ulot barqaror natija beradi?',
        options: ['Har kuni 15 daqiqa muntazam shug‘ullanish', 'Haftada bir marta 3 soat o‘qish', 'Faqat qoidalarni yodlash', 'Takrorlashsiz o‘qish'],
        correct: 0,
        explanation: 'Matnda “короткие ежедневные занятия по пятнадцать минут” ta’kidlangan.',
      },
      {
        prompt: 'Muntazam takrorlash nimaga yordam beradi?',
        options: ['Ortiqcha charchoqsiz eslab qolishga', 'Vaqtni yo‘qotishga', 'Faqat yozishga', 'Tez unutishga'],
        correct: 0,
        explanation: '“Запоминать материал без лишней усталости” — charchoqsiz eslab qolish.',
      },
    ],
  },
  {
    level: 'B1',
    passage: 'Современные технологии изменили формат работы во многих компаниях. Сегодня коллеги могут обмениваться файлами онлайн, проводить короткие видеовстречи и следить за сроками проектов с любого устройства. При этом главным условием успеха остаётся личная ответственность каждого сотрудника.',
    questions: [
      {
        prompt: 'Bugungi kunda hamkasblar loyiha muddatlarini qanday kuzatishlari mumkin?',
        options: ['Istalgan qurilmadan onlayn tarzda', 'Faqat qog‘oz jurnalda', 'Yilda bir marta majlisda', 'Faqat pochta orqali'],
        correct: 0,
        explanation: 'Matnda “с любого устройства” (istalgan qurilmadan) deb yozilgan.',
      },
      {
        prompt: 'Matnga ko‘ra muvaffaqiyatning asosiy sharti nima?',
        options: ['Har bir xodimning shaxsiy mas’uliyati', 'Uzoq majlislar', 'Qimmat telefon', 'Katta ofis'],
        correct: 0,
        explanation: '“Личная ответственность каждого сотрудника” — shaxsiy mas’uliyat.',
      },
      {
        prompt: 'Hamkasblar fayllarni qanday almashadilar?',
        options: ['Onlayn tarzda', 'Fleshkada', 'Faks orqali', 'Maktub bilan'],
        correct: 0,
        explanation: '“Обмениваться файлами онлайн” — onlayn almashadilar.',
      },
    ],
  },
];

const listeningLevelsRU = {
  A1: [
    { type: 'listen-choice', audioText: 'Доброе утро, как дела?', audioLang: 'ru-RU', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Xayrli tong, ishlar qalay?', 'Xayrli kech, qayerga ketyapsiz?', 'Kechirasiz, soat necha bo‘ldi?', 'Ko‘rishguncha!'], correct: 0, explanation: '“Доброе утро, как дела?” — “Xayrli tong, ishlar qalay?”' },
    { type: 'listen-dictation', audioText: 'Откройте окно пожалуйста', audioLang: 'ru-RU', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Откройте окно пожалуйста', explanation: 'To‘g‘ri matn: “Откройте окно, пожалуйста” (Iltimos, derazani oching).' },
    { prompt: '“Повторите, пожалуйста, помедленнее.” nimani so‘raydi?', options: ['Sekinroq qaytarishni', 'Balandroq gapirishni', 'Yozib berishni', 'Tezroq ketishni'], correct: 0, explanation: '“Помедленнее” — sekinroq degani, suhbatdoshdan sekinroq qaytarishni so‘raydi.' },
    { prompt: '“Извините, где выход?” savolini eshitsangiz, odam nimani izlamoqda?', options: ['Chiqish eshigini', 'Kirish joyini', 'Kassani', 'Stolni'], correct: 0, explanation: '“Выход” — chiqish joyi.' },
    { prompt: '“Говорите громче, пожалуйста.” nimani anglatadi?', options: ['Balandroq gapiring, iltimos', 'Sekinroq gapiring', 'Jim turing', 'Yozib bering'], correct: 0, explanation: '“Громче” — balandroq ovozda.' },
  ],
  A2: [
    { type: 'listen-choice', audioText: 'Где находится ближайшая остановка?', audioLang: 'ru-RU', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Eng yaqin bekat qayerda joylashgan?', 'Chipta qancha turadi?', 'Poyezd qachon keladi?', 'Mehmonxona uzoqdami?'], correct: 0, explanation: '“Где находится ближайшая остановка?” — “Eng yaqin bekat qayerda joylashgan?”' },
    { type: 'listen-dictation', audioText: 'Принесите пожалуйста зелёный чай', audioLang: 'ru-RU', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Принесите пожалуйста зелёный чай', explanation: 'To‘g‘ri matn: “Принесите, пожалуйста, зелёный чай” (Iltimos, ko‘k choy olib keling).' },
    { prompt: 'Rus tilida urg‘usiz “о” harfi ko‘pincha qanday o‘qiladi?', options: ['“а” ga yaqin', '“у” ga yaqin', '“и” ga yaqin', 'O‘qilmaydi'], correct: 0, explanation: 'Akanie qoidasiga ko‘ra urg‘usiz “о” tovushi “а” kabi eshitiladi (молоко → малако).' },
    { prompt: '“Что вы имеете в виду?” iborasi nimani anglatadi?', options: ['Nimani nazarda tutyapsiz?', 'Qayerda yashaysiz?', 'Soat necha bo‘ldi?', 'Qachon kelasiz?'], correct: 0, explanation: 'Suhbatdoshning fikrini aniqlashtirish uchun ishlatiladi.' },
    { prompt: '“Поезд отправляется с третьего пути” e’loni qayerda yangraydi?', options: ['Vokzalda', 'Aeroportda', 'Kutubxonada', 'Kafeda'], correct: 0, explanation: '“Поезд” va “путь” poyezd vokzaliga xos.' },
    { prompt: '“Здравствуйте” so‘zidagi qaysi harf talaffuzda tushib qoladi?', options: ['Birinchi “в” harfi', '“з” harfi', '“д” harfi', '“т” harfi'], correct: 0, explanation: 'Tez nutqda birinchi “в” o‘qilmaydi: здраствуйте.' },
  ],
  B1: [
    { type: 'listen-choice', audioText: 'Не могли бы вы уточнить эту деталь?', audioLang: 'ru-RU', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Shu tafsilotni aniqlashtira olasizmi?', 'Boshqa mavzuga o‘taylikmi?', 'Hozir tanaffus qilamizmi?', 'Hammasi tayyormi?'], correct: 0, explanation: '“Не могли бы вы уточнить эту деталь?” — “Shu tafsilotni aniqlashtira olasizmi?”' },
    { type: 'listen-dictation', audioText: 'Регулярная практика приносит успех', audioLang: 'ru-RU', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Регулярная практика приносит успех', explanation: 'To‘g‘ri matn: “Регулярная практика приносит успех” (Muntazam amaliyot muvaffaqiyat keltiradi).' },
    { prompt: '“Я перезвоню вам через пять минут” iborasi nimani bildiradi?', options: ['Besh daqiqadan keyin qayta qo‘ng‘iroq qilaman', 'Raqam band', 'Xat yozaman', 'Qo‘ng‘iroq qilmang'], correct: 0, explanation: '“Перезвоню” — qayta qo‘ng‘iroq qilaman.' },
    { prompt: '“Солнце” so‘zida qaysi harf talaffuz qilinmaydi?', options: ['“л” harfi', '“с” harfi', '“н” harfi', '“ц” harfi'], correct: 0, explanation: '“Солнце” /сонцэ/ tarzida “л” tovushisiz aytiladi.' },
    { prompt: '“К сожалению, связь прерывается” nimani anglatadi?', options: ['Afsuski, aloqa uzilib qolyapti', 'Aloqa juda yaxshi', 'Internet tezlashdi', 'Hammasi tushunarli'], correct: 0, explanation: '“Связь прерывается” — qo‘ng‘iroq yoki aloqa uzilyapti.' },
  ],
};

const speakingLevelsRU = {
  A1: [
    { type: 'speak-phrase', audioLang: 'ru-RU', targetPhrase: 'Очень приятно познакомиться', hintUz: 'Tanishganimdan juda xursandman', prompt: 'Quyidagi iborani aniq talaffuz qiling:', explanation: '“Очень приятно познакомиться” — tanishuvda tabiiy ibora.' },
    { type: 'speak-phrase', audioLang: 'ru-RU', targetPhrase: 'Я пью чай каждое утро', hintUz: 'Men har kuni ertalab choy ichaman', prompt: 'Quyidagi gapni talaffuz qiling:', explanation: 'Kundalik odat haqida sodda gap.' },
    { prompt: 'Tanishuvda “Tanishganimdan xursandman” qanday aytiladi?', options: ['Очень приятно!', 'До свидания!', 'Сколько времени?', 'Где вокзал?'], correct: 0, explanation: '“Очень приятно!” — tanishuvda eng ko‘p ishlatiladigan ibora.' },
    { prompt: 'Do‘konda narxni so‘rashning tabiiy shakli qaysi?', options: ['Сколько это стоит?', 'Какой твой цена?', 'Деньги сколько?', 'Где цена здесь?'], correct: 0, explanation: '“Сколько это стоит?” — “Bu qancha turadi?” degan standart savol.' },
    { prompt: 'Minnatdorlikka javoban qaysi ibora aytiladi?', options: ['Пожалуйста / Не за что', 'До свидания', 'Извините меня', 'Очень плохо'], correct: 0, explanation: '“Спасибо”ga javoban “Пожалуйста” yoki “Не за что” deyiladi.' },
  ],
  A2: [
    { type: 'speak-phrase', audioLang: 'ru-RU', targetPhrase: 'Не могли бы вы помочь', hintUz: 'Yordam bera olmaysizmi', prompt: 'Quyidagi iltimosni talaffuz qiling:', explanation: '“Не могли бы вы помочь” — muloyim yordam so‘rash.' },
    { prompt: 'Xushmuomala iltimos bildirish uchun qaysi ibora mos?', options: ['Не могли бы вы помочь?', 'Ты должен помочь!', 'Помогай сейчас!', 'Зачем помогать?'], correct: 0, explanation: '“Не могли бы вы...?” — rus tilida eng muloyim murojaat shakllaridan biridir.' },
    { prompt: 'Yo‘l so‘rash uchun odobli murojaat qaysi?', options: ['Извините, как пройти к метро?', 'Эй, где метро!', 'Покажи дорогу быстро!', 'Метро туда?'], correct: 0, explanation: '“Извините, как пройти...” — madaniyatli yo‘l so‘rash.' },
    { prompt: 'Kafeda buyurtma berishda qaysi shakl eng tabiiy?', options: ['Принесите, пожалуйста, зелёный чай.', 'Дай чай мне!', 'Хочу чай сейчас.', 'Чай сюда!'], correct: 0, explanation: '“Принесите, пожалуйста...” — muloyim buyurtma.' },
  ],
  B1: [
    { type: 'speak-phrase', audioLang: 'ru-RU', targetPhrase: 'На мой взгляд практика очень важна', hintUz: 'Mening nazarimda amaliyot juda muhim', prompt: 'Quyidagi fikrni ravon talaffuz qiling:', explanation: '“На мой взгляд...” bilan fikr bildirish.' },
    { prompt: 'O‘z fikringizni bildirish uchun qaysi kirish so‘zi mos?', options: ['На мой взгляд, ...', 'По моей голове, ...', 'Через мой ум, ...', 'Без моего слова, ...'], correct: 0, explanation: '“На мой взгляд” — “Mening nazarimda / fikrimcha”.' },
    { prompt: 'Suhbatdosh fikrini tasdiqlaganda qaysi ibora ishlatiladi?', options: ['Я с вами полностью согласен.', 'Это совсем не так.', 'Не говорите так.', 'Мне всё равно.'], correct: 0, explanation: '“Я с вами полностью согласен” — “Men sizga to‘liq qo‘shilaman.”' },
    { prompt: 'Aniqlik kiritishni so‘rash uchun qaysi gap mos?', options: ['Не могли бы вы уточнить эту деталь?', 'Хватит об этом.', 'Я не слушаю.', 'Говорите другое.'], correct: 0, explanation: '“Уточнить деталь” — tafsilotni aniqlashtirish.' },
    { prompt: 'Suhbatni chiroyli yakunlash uchun qaysi ibora mos?', options: ['Был рад пообщаться с вами!', 'Конец разговора.', 'Ухожу сейчас.', 'Больше не звоните.'], correct: 0, explanation: '“Был рад пообщаться” — “Siz bilan suhbatlashganimdan xursand bo‘ldim.”' },
  ],
};

const flattenLevels = (levelsObj) => [
  ...(levelsObj.A1 || []),
  ...(levelsObj.A2 || []),
  ...(levelsObj.B1 || []),
];

const readingQuestionsRU = readingPassagesRU.flatMap((p) =>
  p.questions.map((q) => ({
    ...q,
    level: p.level,
    passage: p.passage,
  }))
);

const readingLevelsRU = {
  A1: readingQuestionsRU.filter((q) => q.level === 'A1'),
  A2: readingQuestionsRU.filter((q) => q.level === 'A2'),
  B1: readingQuestionsRU.filter((q) => q.level === 'B1'),
};

const vocabLevelsRU = {
  A1: vocabA1,
  A2: vocabA2,
  B1: vocabB1,
};

export const RU_DATA = {
  code: 'RU',
  name: 'Rus tili',
  label: 'Rus tili',
  opponent: 'Алексей',
  heroCard: { word: 'Привет', translation: 'Salom', hint: 'Do‘stona salomlashuv' },
  skills: [
    {
      id: 'vocabulary',
      title: 'Lug‘at',
      subtitle: 'So‘z boyligi va kartochkalar (A1–B1)',
      levels: vocabLevelsRU,
      questions: flattenLevels(vocabLevelsRU).map(toPracticeQuestion),
    },
    {
      id: 'grammar',
      title: 'Grammatika',
      subtitle: 'Tushunarli qoidalar va misollar',
      levels: grammarLevelsRU,
      questions: flattenLevels(grammarLevelsRU),
    },
    {
      id: 'reading',
      title: 'O‘qish',
      subtitle: 'Matnlar va ma’no tahlili',
      levels: readingLevelsRU,
      questions: readingQuestionsRU,
    },
    {
      id: 'listening',
      title: 'Tinglash',
      subtitle: 'Talaffuz va audio mashqlar',
      levels: listeningLevelsRU,
      questions: flattenLevels(listeningLevelsRU),
    },
    {
      id: 'speaking',
      title: 'Gapirish',
      subtitle: 'Jonli dialog va nutq mashqlari',
      levels: speakingLevelsRU,
      questions: flattenLevels(speakingLevelsRU),
    },
  ],
  duelWords: [
    ...flattenLevels(vocabLevelsRU).map(({ word, options, correct, level }) => ({
      word,
      options,
      correct,
      level,
    })),
    ...extraDuelWordsRU,
  ],
};
