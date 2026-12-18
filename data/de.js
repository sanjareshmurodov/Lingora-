const vocabA1 = [
  { word: 'Morgen', options: ['Ertalab', 'Kechqurun', 'Tun', 'Tush'], correct: 0, example: 'Jeden Morgen trinke ich warmen Tee.', exampleUz: 'Men har kuni ertalab iliq choy ichaman.', level: 'A1', topic: 'daily life' },
  { word: 'Fenster', options: ['Eshik', 'Deraza', 'Devor', 'Shift'], correct: 1, example: 'Bitte öffnen Sie das Fenster.', exampleUz: 'Iltimos, derazani oching.', level: 'A1', topic: 'daily life' },
  { word: 'Uhr', options: ['Kalit', 'Soat', 'Ko‘zgu', 'Daftar'], correct: 1, example: 'Meine Uhr zeigt acht Uhr.', exampleUz: 'Soatim sakkizni ko‘rsatmoqda.', level: 'A1', topic: 'daily life' },
  { word: 'Sauber', options: ['Kir', 'Toza', 'Eski', 'Og‘ir'], correct: 1, example: 'Das Zimmer ist hell und sauber.', exampleUz: 'Xona yorug‘ va toza.', level: 'A1', topic: 'daily life' },
  { word: 'Schlafen', options: ['Uxlamoq', 'Yugurmoq', 'Kulmoq', 'O‘qimoq'], correct: 0, example: 'Kinder sollten acht Stunden schlafen.', exampleUz: 'Bolalar sakkiz soat uxlashi kerak.', level: 'A1', topic: 'daily life' },
  { word: 'Fahrkarte', options: ['Chipta', 'Chamadon', 'Xarita', 'Pasport'], correct: 0, example: 'Ich habe eine Fahrkarte gekauft.', exampleUz: 'Men chipta sotib oldim.', level: 'A1', topic: 'travel' },
  { word: 'Bahnhof', options: ['Aeroport', 'Vokzal', 'Bekat', 'Do‘kon'], correct: 1, example: 'Wir treffen uns am Bahnhof.', exampleUz: 'Biz vokzalda uchrashamiz.', level: 'A1', topic: 'travel' },
  { word: 'Stadtplan', options: ['Shahar xaritasi', 'Rasm', 'Maktub', 'Kitob'], correct: 0, example: 'Mit dem Stadtplan finden wir das Museum.', exampleUz: 'Shahar xaritasi bilan muzeyni topamiz.', level: 'A1', topic: 'travel' },
  { word: 'Hotel', options: ['Shifoxona', 'Mehmonxona', 'Kutubxona', 'Bozor'], correct: 1, example: 'Unser Hotel liegt im Zentrum.', exampleUz: 'Mehmonxonamiz markazda joylashgan.', level: 'A1', topic: 'travel' },
  { word: 'Brot', options: ['Non', 'Sut', 'Guruch', 'Go‘sht'], correct: 0, example: 'Frisches Brot schmeckt sehr gut.', exampleUz: 'Yangi non juda mazali.', level: 'A1', topic: 'food' },
  { word: 'Wasser', options: ['Choy', 'Suv', 'Sharbat', 'Qahva'], correct: 1, example: 'Trinken Sie im Sommer viel Wasser.', exampleUz: 'Yozda ko‘proq suv iching.', level: 'A1', topic: 'food' },
  { word: 'Apfel', options: ['Uzum', 'Olma', 'Nok', 'Shaftoli'], correct: 1, example: 'Sie isst einen roten Apfel.', exampleUz: 'U bitta qizil olma yemoqda.', level: 'A1', topic: 'food' },
  { word: 'Abendessen', options: ['Nonushta', 'Tushlik', 'Kechki ovqat', 'Shirinlik'], correct: 2, example: 'Wir essen um sieben zu Abend.', exampleUz: 'Biz soat yettida kechki ovqatlanamiz.', level: 'A1', topic: 'food' },
  { word: 'Süß', options: ['Sho‘r', 'Achchiq', 'Shirin', 'Nordon'], correct: 2, example: 'Diese Melone ist sehr süß.', exampleUz: 'Bu qovun juda shirin.', level: 'A1', topic: 'food' },
  { word: 'Büro', options: ['Ofis', 'Zavod', 'Bozor', 'Maydon'], correct: 0, example: 'Mein Vater arbeitet im Büro.', exampleUz: 'Otam ofisda ishlaydi.', level: 'A1', topic: 'work' },
  { word: 'Arbeit', options: ['Ta’til', 'Ish', 'Maosh', 'Dam'], correct: 1, example: 'Diese Arbeit macht mir Spaß.', exampleUz: 'Bu ish menga zavq bag‘ishlaydi.', level: 'A1', topic: 'work' },
  { word: 'Team', options: ['Jamoa', 'Rahbar', 'Mijoz', 'Xona'], correct: 0, example: 'Unser Team arbeitet gut zusammen.', exampleUz: 'Jamoamiz birgalikda yaxshi ishlaydi.', level: 'A1', topic: 'work' },
  { word: 'Tisch', options: ['Stul', 'Stol', 'Javon', 'Gilam'], correct: 1, example: 'Das Heft liegt auf dem Tisch.', exampleUz: 'Daftar stol ustida turibdi.', level: 'A1', topic: 'work' },
  { word: 'Schule', options: ['Maktab', 'Bog‘cha', 'Teatr', 'Kafe'], correct: 0, example: 'Die Schule beginnt um acht Uhr.', exampleUz: 'Maktab soat sakkizda boshlanadi.', level: 'A1', topic: 'education' },
  { word: 'Lehrer', options: ['O‘quvchi', 'O‘qituvchi', 'Shifokor', 'Muhandis'], correct: 1, example: 'Unser Lehrer erklärt alles klar.', exampleUz: 'O‘qituvchimiz hammasini aniq tushuntiradi.', level: 'A1', topic: 'education' },
  { word: 'Buch', options: ['Qalam', 'Kitob', 'Sumka', 'Doska'], correct: 1, example: 'Ich lese ein interessantes Buch.', exampleUz: 'Men qiziqarli kitob o‘qiyapman.', level: 'A1', topic: 'education' },
  { word: 'Stift', options: ['Ruchka / Qalam', 'Chizg‘ich', 'O‘chirg‘ich', 'Qaychi'], correct: 0, example: 'Kann ich deinen Stift kurz haben?', exampleUz: 'Ruchkangni bir daqiqaga olsam maylimi?', level: 'A1', topic: 'education' },
  { word: 'Mutter', options: ['Ota', 'Ona', 'Opa', 'Xola'], correct: 1, example: 'Meine Mutter kocht sehr gut.', exampleUz: 'Onam juda mazali ovqat pishiradilar.', level: 'A1', topic: 'family' },
  { word: 'Bruder', options: ['Aka / Uka', 'Opa / Singil', 'Amaki', 'Bobo'], correct: 0, example: 'Mein kleiner Bruder lernt Deutsch.', exampleUz: 'Ukam nemis tilini o‘rganmoqda.', level: 'A1', topic: 'family' },
  { word: 'Haus', options: ['Ko‘cha', 'Uy', 'Hovli', 'Qishloq'], correct: 1, example: 'Unser Haus ist hell und ruhig.', exampleUz: 'Uyimiz yorug‘ va tinch.', level: 'A1', topic: 'family' },
  { word: 'Kind', options: ['Katta', 'Bola', 'Qo‘shni', 'Do‘st'], correct: 1, example: 'Das Kind malt ein blaues Haus.', exampleUz: 'Bola ko‘k uy rasmini chizmoqda.', level: 'A1', topic: 'family' },
  { word: 'Handy', options: ['Mobil telefon', 'Televizor', 'Soat', 'Kamera'], correct: 0, example: 'Mein Handy liegt auf dem Tisch.', exampleUz: 'Telefonim stol ustida turibdi.', level: 'A1', topic: 'technology' },
  { word: 'Bildschirm', options: ['Tugma', 'Ekran', 'Sim', 'Batareya'], correct: 1, example: 'Der Bildschirm ist groß und klar.', exampleUz: 'Ekran katta va tiniq.', level: 'A1', topic: 'technology' },
  { word: 'Nachricht', options: ['Xabar', 'Telefon raqami', 'Manzil', 'Fayl'], correct: 0, example: 'Ich habe deine Nachricht gelesen.', exampleUz: 'Xabaringizni o‘qidim.', level: 'A1', topic: 'technology' },
  { word: 'Taste', options: ['Tugma', 'Ekran', 'Ovoz', 'Rasm'], correct: 0, example: 'Drücken Sie die grüne Taste.', exampleUz: 'Yashil tugmani bosing.', level: 'A1', topic: 'technology' },
];

const vocabA2 = [
  { word: 'Gewohnheit', options: ['Odat', 'Reja', 'Xato', 'Orzu'], correct: 0, example: 'Tägliches Lesen ist eine gute Gewohnheit.', exampleUz: 'Har kuni o‘qish — yaxshi odat.', level: 'A2', topic: 'daily life' },
  { word: 'Nachbar', options: ['Hamkasb', 'Qo‘shni', 'Qarindosh', 'Sinfdosh'], correct: 1, example: 'Unser Nachbar hilft uns oft.', exampleUz: 'Qo‘shnimiz bizga tez-tez yordam beradi.', level: 'A2', topic: 'daily life' },
  { word: 'Zeitplan', options: ['Ta’til', 'Jadval', 'Hisob', 'Sovg‘a'], correct: 1, example: 'Schau zuerst in deinen Zeitplan.', exampleUz: 'Avval jadvalingga qara.', level: 'A2', topic: 'daily life' },
  { word: 'Beschäftigt', options: ['Bo‘sh', 'Band', 'Tinch', 'Yalqov'], correct: 1, example: 'Am Montag bin ich sehr beschäftigt.', exampleUz: 'Dushanba kuni men juda band bo‘laman.', level: 'A2', topic: 'daily life' },
  { word: 'Gepäck', options: ['Chipta', 'Yuk / Bagaj', 'Kassa', 'Yo‘lak'], correct: 1, example: 'Bitte achten Sie auf Ihr Gepäck.', exampleUz: 'Iltimos, yukingizga e’tibor bering.', level: 'A2', topic: 'travel' },
  { word: 'Reise', options: ['Sayohat / Safar', 'Bekat', 'Manzil', 'Kechikish'], correct: 0, example: 'Die Reise nach Samarkand war schön.', exampleUz: 'Samarqandga safar chiroyli o‘tdi.', level: 'A2', topic: 'travel' },
  { word: 'Fahrgast', options: ['Haydovchi', 'Yo‘lovchi', 'Nazoratchi', 'Mexanik'], correct: 1, example: 'Jeder Fahrgast braucht ein Ticket.', exampleUz: 'Har bir yo‘lovchiga chipta kerak.', level: 'A2', topic: 'travel' },
  { word: 'Richtung', options: ['Yo‘nalish', 'Masofa', 'Tezlik', 'Chegara'], correct: 0, example: 'Wir gehen in die richtige Richtung.', exampleUz: 'Biz to‘g‘ri yo‘nalishda ketyapmiz.', level: 'A2', topic: 'travel' },
  { word: 'Ankommen', options: ['Jo‘namoq', 'Yetib kelmoq', 'Kechikmoq', 'Qaytmoq'], correct: 1, example: 'Der Zug wird pünktlich ankommen.', exampleUz: 'Poyezd o‘z vaqtida yetib keladi.', level: 'A2', topic: 'travel' },
  { word: 'Rezept', options: ['Retsept', 'Idish', 'Hisob', 'Taom'], correct: 0, example: 'Dieses Kuchenrezept ist ganz einfach.', exampleUz: 'Bu tort retsepti juda oddiy.', level: 'A2', topic: 'food' },
  { word: 'Lecker', options: ['Mazali', 'Tuzsiz', 'Sovuq', 'Achchiq'], correct: 0, example: 'Die Suppe schmeckt wirklich lecker.', exampleUz: 'Sho‘rva haqiqatan ham mazali.', level: 'A2', topic: 'food' },
  { word: 'Kellner', options: ['Oshpaz', 'Ofitsiant', 'Kassir', 'Mijoz'], correct: 1, example: 'Der Kellner bringt uns die Karte.', exampleUz: 'Ofitsiant bizga menyuni olib kelmoqda.', level: 'A2', topic: 'food' },
  { word: 'Gesund', options: ['Zararli', 'Sog‘lom / Foydali', 'Yog‘li', 'Qimmat'], correct: 1, example: 'Frisches Gemüse ist sehr gesund.', exampleUz: 'Yangi sabzavotlar juda foydali.', level: 'A2', topic: 'food' },
  { word: 'Gehalt', options: ['Soliq', 'Maosh', 'Qarz', 'Xarajat'], correct: 1, example: 'Sie bekommt ihr Gehalt am Monatsende.', exampleUz: 'U maoshini oy oxirida oladi.', level: 'A2', topic: 'work' },
  { word: 'Besprechung', options: ['Yig‘ilish', 'Tanaffus', 'Bayram', 'Safar'], correct: 0, example: 'Die Besprechung beginnt um zehn.', exampleUz: 'Yig‘ilish soat o‘nda boshlanadi.', level: 'A2', topic: 'work' },
  { word: 'Leiter', options: ['Xodim', 'Rahbar', 'Hamkor', 'Stajyor'], correct: 1, example: 'Der Leiter unterstützt unsere Idee.', exampleUz: 'Rahbar g‘oyamizni qo‘llab-quvvatlaydi.', level: 'A2', topic: 'work' },
  { word: 'Frist', options: ['Boshlanish', 'Muddat', 'Reja', 'Hisobot'], correct: 1, example: 'Wir halten die Frist problemlos ein.', exampleUz: 'Biz muddatga muammosiz rioya qilamiz.', level: 'A2', topic: 'work' },
  { word: 'Übung', options: ['Mashq', 'Imtihon', 'Ta’til', 'Qoida'], correct: 0, example: 'Diese Übung verbessert die Aussprache.', exampleUz: 'Bu mashq talaffuzni yaxshilaydi.', level: 'A2', topic: 'education' },
  { word: 'Wörterbuch', options: ['Daftar', 'Lug‘at', 'Darslik', 'Jadval'], correct: 1, example: 'Suche das Wort im Wörterbuch.', exampleUz: 'So‘zni lug‘atdan qidir.', level: 'A2', topic: 'education' },
  { word: 'Hausaufgabe', options: ['Sinf ishi', 'Uy vazifasi', 'Nazorat ishi', 'Ma’ruza'], correct: 1, example: 'Hast du deine Hausaufgabe gemacht?', exampleUz: 'Uy vazifangni bajardingmi?', level: 'A2', topic: 'education' },
  { word: 'Verbessern', options: ['Yomonlashtirmoq', 'Yaxshilamoq', 'Unutmoq', 'To‘xtatmoq'], correct: 1, example: 'Kurze Texte verbessern das Lesen.', exampleUz: 'Qisqa matnlar o‘qishni yaxshilaydi.', level: 'A2', topic: 'education' },
  { word: 'Verwandte', options: ['Begonalar', 'Qarindoshlar', 'Qo‘shnilar', 'Hamkasblar'], correct: 1, example: 'Zum Fest kommen viele Verwandte.', exampleUz: 'Bayramga ko‘plab qarindoshlar kelishadi.', level: 'A2', topic: 'family' },
  { word: 'Unterstützung', options: ['Qo‘llab-quvvatlash', 'Rad etish', 'Tanqid', 'Kechikish'], correct: 0, example: 'Die Unterstützung der Familie hilft mir.', exampleUz: 'Oilaning qo‘llab-quvvatlashi menga yordam beradi.', level: 'A2', topic: 'family' },
  { word: 'Feiern', options: ['Unutmoq', 'Nishonlamoq', 'Bekor qilmoq', 'Yashirmoq'], correct: 1, example: 'Wir feiern heute seinen Geburtstag.', exampleUz: 'Bugun uning tug‘ilgan kunini nishonlaymiz.', level: 'A2', topic: 'family' },
  { word: 'Eltern', options: ['Farzandlar', 'Ota-ona', 'Nabiralar', 'Jiyanlar'], correct: 1, example: 'Meine Eltern wohnen in Taschkent.', exampleUz: 'Ota-onam Toshkentda yashaydilar.', level: 'A2', topic: 'family' },
  { word: 'Passwort', options: ['Foydalanuvchi', 'Parol', 'Havola', 'Fayl'], correct: 1, example: 'Wähle ein sicheres Passwort.', exampleUz: 'Xavfsiz parol tanla.', level: 'A2', topic: 'technology' },
  { word: 'Herunterladen', options: ['Yuklab olmoq', 'O‘chirmoq', 'Chop etmoq', 'Ulashmoq'], correct: 0, example: 'Man kann die Datei schnell herunterladen.', exampleUz: 'Faylni tezda yuklab olish mumkin.', level: 'A2', topic: 'technology' },
  { word: 'Tastatur', options: ['Sichqoncha', 'Klaviatura', 'Ekran', 'Karnay'], correct: 1, example: 'Diese Tastatur schreibt sehr leise.', exampleUz: 'Bu klaviatura juda jim yozadi.', level: 'A2', topic: 'technology' },
  { word: 'Anzeige', options: ['Xabar / E’lon', 'Rasm', 'Video', 'Papka'], correct: 0, example: 'Auf dem Bildschirm erscheint eine Anzeige.', exampleUz: 'Ekranda xabar paydo bo‘ladi.', level: 'A2', topic: 'technology' },
  { word: 'Akku', options: ['Zaryadlovchi', 'Batareya / Akku', 'Xotira', 'Tarmoq'], correct: 1, example: 'Der Akku hält den ganzen Tag.', exampleUz: 'Batareya kun bo‘yi yetadi.', level: 'A2', topic: 'technology' },
];

const vocabB1 = [
  { word: 'Alltag', options: ['Kundalik hayot', 'Tasodif', 'Sarguzasht', 'Tanaffus'], correct: 0, example: 'Musik macht unseren Alltag schöner.', exampleUz: 'Musiqa kundalik hayotimizni go‘zallashtiradi.', level: 'B1', topic: 'daily life' },
  { word: 'Geduld', options: ['Shoshilish', 'Sabr', 'G‘azab', 'Qo‘rquv'], correct: 1, example: 'Beim Lernen braucht man viel Geduld.', exampleUz: 'O‘rganishda ko‘p sabr kerak bo‘ladi.', level: 'B1', topic: 'daily life' },
  { word: 'Entscheidung', options: ['Savol', 'Qaror', 'Shubha', 'Bahona'], correct: 1, example: 'Das war eine kluge Entscheidung.', exampleUz: 'Bu aqlli qaror bo‘ldi.', level: 'B1', topic: 'daily life' },
  { word: 'Zuverlässig', options: ['Ishonchli', 'Shubhali', 'Qimmat', 'Vaqtinchalik'], correct: 0, example: 'Er ist ein zuverlässiger Freund.', exampleUz: 'U ishonchli do‘st.', level: 'B1', topic: 'daily life' },
  { word: 'Reiseziel', options: ['Jo‘nash joyi', 'Sayohat manzili', 'Bekat', 'Chipta'], correct: 1, example: 'Bukhara ist ein beliebtes Reiseziel.', exampleUz: 'Buxoro — mashhur sayohat manzili.', level: 'B1', topic: 'travel' },
  { word: 'Unterkunft', options: ['Turar joy', 'Transport', 'Sug‘urta', 'Ekskursiya'], correct: 0, example: 'Wir haben eine ruhige Unterkunft gebucht.', exampleUz: 'Biz tinch turar joy band qildik.', level: 'B1', topic: 'travel' },
  { word: 'Zoll', options: ['Bojxona', 'Kassa', 'Kutish zali', 'Mehmonxona'], correct: 0, example: 'Am Zoll zeigen wir den Reisepass.', exampleUz: 'Bojxonada pasportni ko‘rsatamiz.', level: 'B1', topic: 'travel' },
  { word: 'Entdecken', options: ['Tark etmoq', 'Kashf qilmoq', 'Yopmoq', 'Bekor qilmoq'], correct: 1, example: 'Wir möchten die Altstadt entdecken.', exampleUz: 'Biz eski shaharni kashf qilishni xohlaymiz.', level: 'B1', topic: 'travel' },
  { word: 'Verspätung', options: ['Tezlashish', 'Kechikish', 'Boshlanish', 'Jo‘nash'], correct: 1, example: 'Der Zug hat zehn Minuten Verspätung.', exampleUz: 'Poyezd o‘n daqiqa kechikmoqda.', level: 'B1', topic: 'travel' },
  { word: 'Zutat', options: ['Masalliq', 'Idish', 'Ovqatlanish', 'Hisob'], correct: 0, example: 'Frische Kräuter sind eine wichtige Zutat.', exampleUz: 'Yangi ko‘katlar muhim masalliqdir.', level: 'B1', topic: 'food' },
  { word: 'Ernährung', options: ['Ovqatlanish', 'Pishirish', 'Buyurtma', 'Ta’m'], correct: 0, example: 'Gesunde Ernährung stärkt den Körper.', exampleUz: 'Sog‘lom ovqatlanish tanani chiniqtiradi.', level: 'B1', topic: 'food' },
  { word: 'Getränk', options: ['Shirinlik', 'Ichimlik', 'Salat', 'Non'], correct: 1, example: 'Welches Getränk möchten Sie bestellen?', exampleUz: 'Qaysi ichimlikni buyurtma qilmoqchisiz?', level: 'B1', topic: 'food' },
  { word: 'Appetit', options: ['Ishtaha', 'Chanqoqlik', 'Charchoq', 'Ta’m'], correct: 0, example: 'Guten Appetit beim Mittagessen!', exampleUz: 'Tushlikda yoqimli ishtaha!', level: 'B1', topic: 'food' },
  { word: 'Möglichkeit', options: ['To‘siq', 'Imkoniyat', 'Xato', 'Qarz'], correct: 1, example: 'Das ist eine gute Möglichkeit zu üben.', exampleUz: 'Bu mashq qilish uchun yaxshi imkoniyat.', level: 'B1', topic: 'work' },
  { word: 'Erfahrung', options: ['Tajriba', 'Orzu', 'Taxmin', 'Qoida'], correct: 0, example: 'Sie hat viel Erfahrung im Unterricht.', exampleUz: 'Uning dars berishda katta tajribasi bor.', level: 'B1', topic: 'work' },
  { word: 'Kollege', options: ['Mijoz', 'Hamkasb', 'Raqib', 'Boshliq'], correct: 1, example: 'Mein Kollege erklärt mir das Projekt.', exampleUz: 'Hamkasbim menga loyihani tushuntirmoqda.', level: 'B1', topic: 'work' },
  { word: 'Erreichen', options: ['Yo‘qotmoq', 'Erishmoq', 'Qoldirmoq', 'Kutmoq'], correct: 1, example: 'Mit Fleiß kann man jedes Ziel erreichen.', exampleUz: 'Mehnatsevarlik bilan har qanday maqsadga erishish mumkin.', level: 'B1', topic: 'work' },
  { word: 'Flüssigkeit', options: ['Ravonlik / Suyuqlik', 'Sekinlik', 'Qo‘rquv', 'Charchoq'], correct: 0, example: 'Dialoge fördern die sprachliche Flüssigkeit.', exampleUz: 'Dialoglar nutq ravonligini oshiradi.', level: 'B1', topic: 'education' },
  { word: 'Wissen', options: ['Bilim', 'Shovqin', 'Xavf', 'Yordam'], correct: 0, example: 'Neues Wissen macht uns selbstbewusst.', exampleUz: 'Yangi bilim bizga ishonch bag‘ishlaydi.', level: 'B1', topic: 'education' },
  { word: 'Forschung', options: ['Tadqiqot', 'Takrorlash', 'Tarjima', 'Imtihon'], correct: 0, example: 'Die Studenten präsentieren ihre Forschung.', exampleUz: 'Talabalar o‘z tadqiqotlarini taqdim etmoqdalar.', level: 'B1', topic: 'education' },
  { word: 'Ermutigen', options: ['Taqiqlamoq', 'Ruhlantirmoq', 'Kechikmoq', 'Buzmoq'], correct: 1, example: 'Gute Lehrer ermutigen ihre Schüler.', exampleUz: 'Yaxshi o‘qituvchilar o‘quvchilarni ruhlantiradilar.', level: 'B1', topic: 'education' },
  { word: 'Generation', options: ['Avlod', 'Oila', 'Qarindosh', 'Qo‘shni'], correct: 0, example: 'Jede Generation lernt etwas Neues.', exampleUz: 'Har bir avlod yangi narsani o‘rganadi.', level: 'B1', topic: 'family' },
  { word: 'Verantwortung', options: ['Mas’uliyat', 'Erkinlik', 'Dam olish', 'Odat'], correct: 0, example: 'Er übernimmt gern Verantwortung.', exampleUz: 'U mas’uliyatni mamnuniyat bilan zimmasiga oladi.', level: 'B1', topic: 'family' },
  { word: 'Tradition', options: ['An’ana', 'Qonun', 'Yangilik', 'Sayohat'], correct: 0, example: 'Gastfreundschaft ist eine schöne Tradition.', exampleUz: 'Mehmondo‘stlik — go‘zal an’ana.', level: 'B1', topic: 'family' },
  { word: 'Respekt', options: ['Hurmat', 'Rashk', 'Bahs', 'Shubha'], correct: 0, example: 'Respekt ist die Basis jeder Familie.', exampleUz: 'Hurmat — har bir oilaning asosi.', level: 'B1', topic: 'family' },
  { word: 'Gerät', options: ['Qurilma', 'Dastur', 'Tarmoq', 'Xabar'], correct: 0, example: 'Dieses Gerät spart viel Strom.', exampleUz: 'Bu qurilma ko‘p elektr tejaydi.', level: 'B1', topic: 'technology' },
  { word: 'Sicherheit', options: ['Xavfsizlik', 'Tezlik', 'Aloqa', 'Dizayn'], correct: 0, example: 'Digitale Sicherheit wird immer wichtiger.', exampleUz: 'Raqamli xavfsizlik tobora muhimlashmoqda.', level: 'B1', topic: 'technology' },
  { word: 'Aktualisieren', options: ['O‘chirish', 'Yangilamoq', 'Nusxalash', 'Saqlash'], correct: 1, example: 'Bitte aktualisieren Sie die App.', exampleUz: 'Iltimos, ilovani yangilang.', level: 'B1', topic: 'technology' },
  { word: 'Verbindung', options: ['Ulanish / Aloqa', 'Uzilish', 'Zaryad', 'Ekran'], correct: 0, example: 'Wir brauchen eine stabile Verbindung.', exampleUz: 'Bizga barqaror aloqa kerak.', level: 'B1', topic: 'technology' },
  { word: 'Lösung', options: ['Muammo', 'Yechim', 'Savol', 'Buyruq'], correct: 1, example: 'Gemeinsam finden wir eine gute Lösung.', exampleUz: 'Birgalikda yaxshi yechim topamiz.', level: 'B1', topic: 'technology' },
];

const extraDuelWordsDE = [
  { word: 'Erfolg', options: ['Muvaffaqiyat', 'Xato', 'Kechikish', 'Shovqin'], correct: 0, level: 'A2' },
  { word: 'Verstehen', options: ['Unutmoq', 'Tushunmoq', 'Yozmoq', 'Ko‘rmoq'], correct: 1, level: 'A1' },
  { word: 'Pünktlich', options: ['Kechikib', 'O‘z vaqtida', 'Sekin', 'Tez'], correct: 1, level: 'A2' },
  { word: 'Vertrauen', options: ['Ishonch', 'Qo‘rquv', 'G‘azab', 'Shubha'], correct: 0, level: 'B1' },
  { word: 'Vorbereiten', options: ['Buzmoq', 'Tayyorlanmoq', 'Tugatmoq', 'Qoldirmoq'], correct: 1, level: 'A2' },
  { word: 'Wichtig', options: ['Muhim', 'Oddiy', 'Arzon', 'Qisqa'], correct: 0, level: 'A1' },
  { word: 'Zukunft', options: ['O‘tmish', 'Bugun', 'Kelajak', 'Tarix'], correct: 2, level: 'B1' },
  { word: 'Freiheit', options: ['Chegara', 'Erkinlik', 'Qoida', 'Jarima'], correct: 1, level: 'B1' },
  { word: 'Ehrlich', options: ['Rostgo‘y', 'Ayyor', 'Sekin', 'Sovuq'], correct: 0, level: 'A2' },
  { word: 'Ziel', options: ['Maqsad', 'Sabab', 'Boshlanish', 'Xato'], correct: 0, level: 'A2' },
  { word: 'Fortschritt', options: ['Orqaga ketish', 'Taraqqiyot', 'To‘xtash', 'Tanaffus'], correct: 1, level: 'B1' },
  { word: 'Neugier', options: ['Beparvolik', 'Qiziqish', 'Charchoq', 'Tinchlik'], correct: 1, level: 'B1' },
  { word: 'Ruhig', options: ['Shovqinli', 'Tinch', 'Tez', 'Qorong‘i'], correct: 1, level: 'A1' },
  { word: 'Lächeln', options: ['Tabassum qilmoq', 'Yig‘lamoq', 'Qo‘rqmoq', 'Shoshilmoq'], correct: 0, level: 'A1' },
  { word: 'Freund', options: ['Dushman', 'Do‘st', 'Begona', 'Nazoratchi'], correct: 1, level: 'A1' },
  { word: 'Wetter', options: ['Ob-havo', 'Fasl', 'Soat', 'Yil'], correct: 0, level: 'A1' },
  { word: 'Frühling', options: ['Qish', 'Kuz', 'Bahor', 'Yoz'], correct: 2, level: 'A1' },
  { word: 'Garten', options: ['Bog‘', 'Bozor', 'Ko‘prik', 'Bino'], correct: 0, level: 'A1' },
  { word: 'Stark', options: ['Zaif', 'Kuchli', 'Yengil', 'Kichik'], correct: 1, level: 'A1' },
  { word: 'Schnell', options: ['Sekin', 'Tez', 'Uzoq', 'Qisqa'], correct: 1, level: 'A1' },
  { word: 'Erinnerung', options: ['Xotira', 'Orzu', 'Taxmin', 'Savol'], correct: 0, level: 'B1' },
  { word: 'Vergleichen', options: ['Solishtirmoq', 'Ajratmoq', 'Yashirmoq', 'Unutmoq'], correct: 0, level: 'B1' },
  { word: 'Schützen', options: ['Buzmoq', 'Himoya qilmoq', 'Tashlamoq', 'Sotmoq'], correct: 1, level: 'B1' },
  { word: 'Vorteil', options: ['Kamchilik', 'Afzallik / Foyda', 'Xavf', 'To‘siq'], correct: 1, level: 'B1' },
  { word: 'Bemühung', options: ['Sa’y-harakat', 'Dangasalik', 'Tanaffus', 'Bahona'], correct: 0, level: 'B1' },
  { word: 'Vorschlagen', options: ['Taqiqlamoq', 'Taklif qilmoq', 'Rad etmoq', 'Unutmoq'], correct: 1, level: 'B1' },
  { word: 'Meinung', options: ['Fikr', 'Dalil', 'Qonun', 'Buyruq'], correct: 0, level: 'A2' },
  { word: 'Gleichgewicht', options: ['Muvozanat', 'Shovqin', 'Buzilish', 'Shoshilish'], correct: 0, level: 'B1' },
  { word: 'Vorsichtig', options: ['Ehtiyotkor', 'Shoshqaloq', 'Beparvo', 'Qo‘pol'], correct: 0, level: 'A2' },
  { word: 'Erklären', options: ['Yashirmoq', 'Tushuntirmoq', 'Unutmoq', 'Buzmoq'], correct: 1, level: 'A2' },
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

const grammarLevelsDE = {
  A1: [
    { prompt: '“Ich ___ aus Usbekistan.” To‘g‘ri fe’l shaklini tanlang:', options: ['kommst', 'komme', 'kommt', 'kommen'], correct: 1, explanation: '“Ich” olmoshi bilan fe’lga -e qo‘shimchasi qo‘shiladi: ich komme.' },
    { prompt: '“Das Buch” so‘zining ko‘plik (Plural) artikli qaysi?', options: ['der', 'das', 'die', 'den'], correct: 2, explanation: 'Nemis tilida barcha ko‘plik otlar (Plural) “die” artiklini oladi.' },
    { prompt: '“Wir ___ heute Deutsch.”', options: ['lerne', 'lernst', 'lernen', 'lernt'], correct: 2, explanation: '“Wir” (biz) olmoshi bilan fe’l asosiy shaklda keladi: lernen.' },
    { prompt: '“Er ___ jeden Tag Tee.”', options: ['trinke', 'trinkst', 'trinkt', 'trinken'], correct: 2, explanation: '“Er / sie / es” bilan fe’lga -t qo‘shiladi: trinkt.' },
  ],
  A2: [
    { prompt: '“Ich gebe ___ Freund ein Buch.” (der Freund → Dativ)', options: ['der', 'den', 'dem', 'des'], correct: 2, explanation: '“Geben” fe’li Dativ talab qiladi; der → dem (dem Freund).' },
    { prompt: '“Gestern ___ ich ins Kino gegangen.”', options: ['habe', 'bin', 'war', 'werde'], correct: 1, explanation: 'Harakat fe’li “gehen” Perfekt zamonida “sein” (bin) bilan yasaladi.' },
    { prompt: '“Das ist ___ gute Idee!” (die Idee, Nominativ)', options: ['ein', 'eine', 'einen', 'einem'], correct: 1, explanation: 'Ayol jinsi (die Idee) uchun noaniq artikl — eine.' },
  ],
  B1: [
    { prompt: '“Ich lerne Deutsch, ___ ich in Berlin studieren möchte.”', options: ['weil', 'aber', 'oder', 'denn'], correct: 0, explanation: '“Weil” sabab ergash gapini bog‘laydi va fe’lni oxirga suradi.' },
    { prompt: '“Wenn ich mehr Zeit hätte, ___ ich ein Buch schreiben.”', options: ['werde', 'würde', 'habe', 'bin'], correct: 1, explanation: 'Konjunktiv II da “würde + Infinitiv” ishlatiladi.' },
    { prompt: '“Der Brief ___ gestern geschrieben.”', options: ['wird', 'wurde', 'hat', 'ist'], correct: 1, explanation: 'O‘tgan zamon majhul nisbati (Präteritum Passiv): wurde + Partizip II.' },
  ],
};

const readingPassagesDE = [
  {
    level: 'A1',
    passage: 'Amir steht jeden Morgen um halb sieben auf. Er trinkt eine Tasse Tee und isst frisches Brot. Um Viertel nach sieben geht er zur Bushaltestelle. Seine Schule ist nicht weit, und er kommt immer pünktlich zum Unterricht.',
    questions: [
      {
        prompt: 'Amir maktabga qachon keladi?',
        options: ['Har doim kechikib', 'Har doim o‘z vaqtida', 'Faqat tushda', 'Piyoda kelmaydi'],
        correct: 1,
        explanation: 'Matnda “kommt immer pünktlich” (har doim o‘z vaqtida keladi) deyilgan.',
      },
      {
        prompt: 'Amir nonushtada nima ichadi?',
        options: ['Qahva', 'Bir finjon choy', 'Sut', 'Sharbat'],
        correct: 1,
        explanation: 'Matnda “trinkt eine Tasse Tee” (bir finjon choy ichadi) deb yozilgan.',
      },
    ],
  },
  {
    level: 'A2',
    passage: 'Am Samstag ging unsere Familie auf den Markt, um frisches Obst und Gemüse zu kaufen. Wir wählten rote Äpfel, süße Melonen und frische Kräuter aus. Danach besuchten wir ein kleines Café, tranken Tee und sprachen über unsere Sommerreise nach Samarkand.',
    questions: [
      {
        prompt: 'Oila shanba kuni bozordan nima sotib oldi?',
        options: ['Yangi meva va sabzavot', 'Kitob va qalam', 'Yangi kiyim', 'Telefon'],
        correct: 0,
        explanation: 'Matnda “frisches Obst und Gemüse” (yangi meva va sabzavot) deyilgan.',
      },
      {
        prompt: 'Bozordan keyin ular qayerga kirishdi?',
        options: ['Kutubxonaga', 'Kichik kafega', 'Vokzalga', 'Mehmonxonaga'],
        correct: 1,
        explanation: 'Matnda “besuchten wir ein kleines Café” deyilgan.',
      },
      {
        prompt: 'Kafeda ular qaysi safar haqida gaplashishdi?',
        options: ['Samarqandga yozgi safar haqida', 'Berlinga safar haqida', 'Maktab ekskursiyasi haqida', 'Ish safari haqida'],
        correct: 0,
        explanation: '“Über unsere Sommerreise nach Samarkand” — Samarqandga yozgi safar.',
      },
    ],
  },
  {
    level: 'B1',
    passage: 'Viele Lernende glauben, dass sie am Wochenende stundenlang lernen müssen. Doch kurze tägliche Übungen von fünfzehn Minuten bringen oft bessere Ergebnisse. Wer jeden Tag ein paar Wörter wiederholt und kleine Dialoge spricht, baut Sicherheit auf und vermeidet unnötigen Stress.',
    questions: [
      {
        prompt: 'Matnga ko‘ra qanday o‘qish yaxshiroq natija beradi?',
        options: ['Har kuni 15 daqiqalik qisqa mashqlar', 'Faqat dam olish kuni soatlab o‘qish', 'Hech qachon takrorlamaslik', 'Faqat qoida yodlash'],
        correct: 0,
        explanation: 'Matnda “kurze tägliche Übungen von fünfzehn Minuten” ta’kidlangan.',
      },
      {
        prompt: 'Har kuni qisqa mashq qilish nimaning oldini oladi?',
        options: ['Ortiqcha stressning', 'Lug‘at boyishining', 'Ishonchning', 'Vaqt tejashning'],
        correct: 0,
        explanation: '“Vermeidet unnötigen Stress” — ortiqcha stressning oldini oladi.',
      },
    ],
  },
  {
    level: 'B1',
    passage: 'Moderne Arbeitsplätze nutzen digitale Werkzeuge für schnelle Kommunikation. Kollegen teilen Dateien online, klären Fragen in kurzen Gesprächen und behalten wichtige Fristen im Blick. Trotz der Technik bleibt gegenseitiges Vertrauen im Team der wichtigste Faktor für guten Erfolg.',
    questions: [
      {
        prompt: 'Hamkasblar fayllarni qanday bo‘lishadilar?',
        options: ['Onlayn tarzda', 'Qog‘ozda', 'Faks orqali', 'Pochta bilan'],
        correct: 0,
        explanation: 'Matnda “teilen Dateien online” deb yozilgan.',
      },
      {
        prompt: 'Texnologiyaga qaramay jamoada eng muhim omil nima?',
        options: ['O‘zaro ishonch', 'Katta ofis', 'Qimmat monitor', 'Uzoq majlislar'],
        correct: 0,
        explanation: '“Gegenseitiges Vertrauen im Team” — o‘zaro ishonch.',
      },
      {
        prompt: 'Jamoadagilar muhim muddatlarni qanday saqlashadi?',
        options: ['Nazoratda ushlab turishadi', 'Unutib qo‘yishadi', 'Bekor qilishadi', 'Kechiktirishadi'],
        correct: 0,
        explanation: '“Behalten wichtige Fristen im Blick” — muddatlarni ko‘zdan qochirmaydilar.',
      },
    ],
  },
];

const listeningLevelsDE = {
  A1: [
    { type: 'listen-choice', audioText: 'Guten Morgen, wie geht es Ihnen?', audioLang: 'de-DE', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Xayrli tong, ahvolingiz qanday?', 'Xayrli kech, qayerga ketyapsiz?', 'Kechirasiz, soat necha bo‘ldi?', 'Ko‘rishguncha!'], correct: 0, explanation: '“Guten Morgen, wie geht es Ihnen?” — “Xayrli tong, ahvolingiz qanday?”' },
    { type: 'listen-dictation', audioText: 'Bitte öffnen Sie das Fenster', audioLang: 'de-DE', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Bitte öffnen Sie das Fenster', explanation: 'To‘g‘ri matn: “Bitte öffnen Sie das Fenster” (Iltimos, derazani oching).' },
    { prompt: 'Nemis tilida “ei” harf birikmasi qanday talaffuz qilinadi?', options: ['“ay” deb', '“iy” deb', '“ey” deb', '“oy” deb'], correct: 0, explanation: 'Masalan, “eins” (bir) so‘zi “ayns” tarzida o‘qiladi.' },
    { prompt: '“ie” harf birikmasi (masalan, “lieben”) qanday o‘qiladi?', options: ['Cho‘ziq “i”', '“ay”', '“oy”', '“ye”'], correct: 0, explanation: '“ie” birikmasi nemis tilida cho‘ziq “i:” tovushini beradi.' },
    { prompt: '“Wie bitte?” iborasi suhbatda nimani bildiradi?', options: ['Kechirasiz, qaytarib yuboring?', 'Xayr', 'Rahmat', 'Marhamat'], correct: 0, explanation: 'Gapni eshitmay qolganda muloyim qayta so‘rash uchun ishlatiladi.' },
  ],
  A2: [
    { type: 'listen-choice', audioText: 'Wo ist die nächste Haltestelle?', audioLang: 'de-DE', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Eng yaqin bekat qayerda?', 'Chipta qancha turadi?', 'Poyezd qachon keladi?', 'Mehmonxona uzoqdami?'], correct: 0, explanation: '“Wo ist die nächste Haltestelle?” — “Eng yaqin bekat qayerda?”' },
    { type: 'listen-dictation', audioText: 'Ich hätte gern einen Tee', audioLang: 'de-DE', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Ich hätte gern einen Tee', explanation: 'To‘g‘ri matn: “Ich hätte gern einen Tee” (Bir choy ichmoqchi edim).' },
    { prompt: '“Können Sie das bitte langsamer sagen?” nimani so‘raydi?', options: ['Sekinroq aytishni', 'Balandroq aytishni', 'Yozib berishni', 'Ketishni'], correct: 0, explanation: '“Langsamer” — sekinroq degani.' },
    { prompt: '“Sch” harf birikmasi (masalan, “Schule”) qanday tovush beradi?', options: ['“sh”', '“ch”', '“s”', '“k”'], correct: 0, explanation: '“Sch” har doim “sh” tovushini beradi (Shule).' },
    { prompt: '“Der Zug fährt auf Gleis zwei ein” e’loni qayerda eshitiladi?', options: ['Vokzalda', 'Aeroportda', 'Maktabda', 'Do‘konda'], correct: 0, explanation: '“Zug” (poyezd) va “Gleis” (yo‘l/platforma) vokzalga xos.' },
    { prompt: '“eu” va “äu” birikmalari (masalan, “heute”) qanday eshitiladi?', options: ['“oy” deb', '“eu” deb', '“ay” deb', '“uv” deb'], correct: 0, explanation: '“Heute” so‘zi “hoyte” tarzida talaffuz qilinadi.' },
  ],
  B1: [
    { type: 'listen-choice', audioText: 'Könnten Sie das näher erklären?', audioLang: 'de-DE', prompt: 'Eshiting va tarjimasini tanlang:', options: ['Buni batafsilroq tushuntira olasizmi?', 'Boshqa mavzuga o‘taylikmi?', 'Hozir tanaffus qilamizmi?', 'Hammasi tayyormi?'], correct: 0, explanation: '“Könnten Sie das näher erklären?” — “Buni batafsilroq tushuntira olasizmi?”' },
    { type: 'listen-dictation', audioText: 'Tägliche Übung bringt Erfolg', audioLang: 'de-DE', prompt: 'Eshiting va eshitgan gapingizni yozing:', expectedText: 'Tägliche Übung bringt Erfolg', explanation: 'To‘g‘ri matn: “Tägliche Übung bringt Erfolg” (Kunlik mashq muvaffaqiyat keltiradi).' },
    { prompt: '“Ich rufe Sie gleich zurück” iborasi nimani bildiradi?', options: ['Hozir sizga qayta qo‘ng‘iroq qilaman', 'Raqam xato', 'Xayr', 'Keyin yozing'], correct: 0, explanation: '“Zurückrufen” — qayta qo‘ng‘iroq qilish.' },
    { prompt: '“st” birikmasi so‘z boshida (masalan, “Stadt”) qanday o‘qiladi?', options: ['“sht”', '“st”', '“zt”', '“ft”'], correct: 0, explanation: 'So‘z boshida “st” → “sht” tarzida talaffuz qilinadi (Shtadt).' },
    { prompt: '“Leider ist die Verbindung schlecht” nimani anglatadi?', options: ['Afsuski, aloqa yomon', 'Aloqa a’lo', 'Internet tezlashdi', 'Hammasi aniq'], correct: 0, explanation: '“Schlecht” — yomon, sifatsiz.' },
  ],
};

const speakingLevelsDE = {
  A1: [
    { type: 'speak-phrase', audioLang: 'de-DE', targetPhrase: 'Freut mich sehr', hintUz: 'Tanishganimdan juda xursandman', prompt: 'Quyidagi iborani aniq talaffuz qiling:', explanation: '“Freut mich sehr” — tanishuvda tabiiy ibora.' },
    { type: 'speak-phrase', audioLang: 'de-DE', targetPhrase: 'Ich trinke jeden Morgen Tee', hintUz: 'Men har kuni ertalab choy ichaman', prompt: 'Quyidagi gapni talaffuz qiling:', explanation: 'Kundalik odat haqida sodda gap.' },
    { prompt: 'Nemis tilida “Rahmat, hammasi joyida” qanday aytiladi?', options: ['Danke, alles gut!', 'Bitte, kein Haus!', 'Hallo, bis morgen!', 'Tschüss, viel Glück!'], correct: 0, explanation: '“Danke, alles gut!” — kundalik muloqotda eng ko‘p ishlatiladigan tabiiy javob.' },
    { prompt: 'O‘zingizni tanishtirishda qaysi gap to‘g‘ri?', options: ['Ich heiße Amir.', 'Ich bin heißen Amir.', 'Mein Name Amir ist.', 'Ich habe Amir.'], correct: 0, explanation: '“Ich heiße ...” — “Mening ismim ...” degan tabiiy shakl.' },
    { prompt: 'Xayrlashganda “Ko‘rishguncha!” qanday aytiladi?', options: ['Bis bald!', 'Guten Morgen!', 'Wie geht es?', 'Entschuldigung!'], correct: 0, explanation: '“Bis bald!” — “Tez orada ko‘rishguncha!” ma’nosini beradi.' },
  ],
  A2: [
    { type: 'speak-phrase', audioLang: 'de-DE', targetPhrase: 'Können Sie mir bitte helfen', hintUz: 'Menga yordam bera olasizmi, iltimos', prompt: 'Quyidagi iltimosni talaffuz qiling:', explanation: '“Können Sie mir bitte helfen” — muloyim yordam so‘rash.' },
    { prompt: 'Kafeda muloyim buyurtma berish uchun qaysi shakl mos?', options: ['Ich hätte gern einen Tee, bitte.', 'Gib mir Tee!', 'Will Tee jetzt.', 'Tee hier!'], correct: 0, explanation: '“Ich hätte gern...” — xushmuomala buyurtma berish usuli.' },
    { prompt: 'Yo‘l so‘rash uchun odobli murojaat qaysi?', options: ['Entschuldigung, wo ist der Bahnhof?', 'Hey, zeig Straße!', 'Bahnhof schnell!', 'Wo geht das?'], correct: 0, explanation: '“Entschuldigung, wo ist...” — muloyim savol.' },
    { prompt: 'Minnatdorlikka javoban nima deyiladi?', options: ['Gern geschehen!', 'Auf Wiedersehen!', 'Tut mir leid!', 'Sehr schlecht!'], correct: 0, explanation: '“Gern geschehen!” — “Arzimaydi / Jonim bilan!”' },
  ],
  B1: [
    { type: 'speak-phrase', audioLang: 'de-DE', targetPhrase: 'Meiner Meinung nach ist Übung wichtig', hintUz: 'Mening fikrimcha, mashq muhimdir', prompt: 'Quyidagi fikrni ravon talaffuz qiling:', explanation: '“Meiner Meinung nach...” bilan fikr bildirish.' },
    { prompt: 'Suhbatda fikr bildirish uchun qaysi ibora tabiiy?', options: ['Meiner Meinung nach ...', 'In meinem Kopf ...', 'Mit meinem Wort ...', 'Ohne meine Idee ...'], correct: 0, explanation: '“Meiner Meinung nach” — “Mening fikrimcha”.' },
    { prompt: 'Fikrga qo‘shilganingizni bildirish uchun qaysi gap mos?', options: ['Da stimme ich Ihnen voll zu.', 'Das ist ganz falsch.', 'Ich höre nicht zu.', 'Das interessiert mich nicht.'], correct: 0, explanation: '“Da stimme ich zu” — “Men bunga qo‘shilaman.”' },
    { prompt: 'Aniqlik kiritishni so‘rash uchun qaysi savol to‘g‘ri?', options: ['Könnten Sie das näher erklären?', 'Hören Sie auf.', 'Das ist egal.', 'Sagen Sie nichts.'], correct: 0, explanation: '“Näher erklären” — batafsilroq tushuntirib berish.' },
    { prompt: 'Suhbatni yakunlashda qaysi ibora chiroyli eshitiladi?', options: ['Es war schön, mit Ihnen zu sprechen.', 'Ende jetzt.', 'Ich gehe weg.', 'Rufen Sie nie an.'], correct: 0, explanation: '“Es war schön, mit Ihnen zu sprechen” — “Siz bilan suhbatlashish yoqimli bo‘ldi.”' },
  ],
};

const flattenLevels = (levelsObj) => [
  ...(levelsObj.A1 || []),
  ...(levelsObj.A2 || []),
  ...(levelsObj.B1 || []),
];

const readingQuestionsDE = readingPassagesDE.flatMap((p) =>
  p.questions.map((q) => ({
    ...q,
    level: p.level,
    passage: p.passage,
  }))
);

const readingLevelsDE = {
  A1: readingQuestionsDE.filter((q) => q.level === 'A1'),
  A2: readingQuestionsDE.filter((q) => q.level === 'A2'),
  B1: readingQuestionsDE.filter((q) => q.level === 'B1'),
};

const vocabLevelsDE = {
  A1: vocabA1,
  A2: vocabA2,
  B1: vocabB1,
};

export const DE_DATA = {
  code: 'DE',
  name: 'Nemis tili',
  label: 'Nemis tili',
  opponent: 'Lukas',
  heroCard: { word: 'Hallo', translation: 'Salom', hint: 'Kundalik salomlashuv' },
  skills: [
    {
      id: 'vocabulary',
      title: 'Lug‘at',
      subtitle: 'So‘z boyligi va kartochkalar (A1–B1)',
      levels: vocabLevelsDE,
      questions: flattenLevels(vocabLevelsDE).map(toPracticeQuestion),
    },
    {
      id: 'grammar',
      title: 'Grammatika',
      subtitle: 'Tushunarli qoidalar va misollar',
      levels: grammarLevelsDE,
      questions: flattenLevels(grammarLevelsDE),
    },
    {
      id: 'reading',
      title: 'O‘qish',
      subtitle: 'Matnlar va ma’no tahlili',
      levels: readingLevelsDE,
      questions: readingQuestionsDE,
    },
    {
      id: 'listening',
      title: 'Tinglash',
      subtitle: 'Talaffuz va audio mashqlar',
      levels: listeningLevelsDE,
      questions: flattenLevels(listeningLevelsDE),
    },
    {
      id: 'speaking',
      title: 'Gapirish',
      subtitle: 'Jonli dialog va nutq mashqlari',
      levels: speakingLevelsDE,
      questions: flattenLevels(speakingLevelsDE),
    },
  ],
  duelWords: [
    ...flattenLevels(vocabLevelsDE).map(({ word, options, correct, level }) => ({
      word,
      options,
      correct,
      level,
    })),
    ...extraDuelWordsDE,
  ],
};
