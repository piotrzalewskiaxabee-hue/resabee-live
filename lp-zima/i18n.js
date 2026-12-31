// Tłumaczenia live.resabee.com. Język z przeglądarki, nadpisanie: ?lang=pl|en|cs|hu|lt|lv|et|ru|uk
const LANGS={pl:'pl-PL',en:'en-GB',cs:'cs-CZ',hu:'hu-HU',lt:'lt-LT',lv:'lv-LV',et:'et-EE',ru:'ru-RU',uk:'uk-UA'};
const LANG=(()=>{const q=new URLSearchParams(location.search).get('lang');if(q&&LANGS[q])return q;
  if(self!==top)try{if(LANGS[sessionStorage.lang])return sessionStorage.lang}catch(e){}   // podgląd osadzony w ramce
  const al={cz:'cs',ua:'uk',ee:'et'};for(const l of (navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'pl'])){let c=String(l).toLowerCase().split('-')[0];c=al[c]||c;if(LANGS[c])return c}return 'en'})();
const LOC=LANGS[LANG];
const I18N={
pl:{ui:{title:'Mapa wyszukiwań Black Week 2026 na żywo | Resabee Travel Tech',desc:'Na żywo: czego szukają klienci biur podróży w Black Week 2026. Liczba wyszukiwań, najpopularniejsze kierunki i filtry. Technologia Resabee Travel Tech.',h1:'Mapa wyszukiwań',lead:'Śledź na żywo, czego szukają klienci biur podróży {date}.',todayL:'Wyszukiwania dziś',share:'Udostępnij dane',mapAria:'Mapa wyszukiwań z Polski do kierunków wakacyjnych',legS:'wyszukiwanie',legT:'najczęściej szukane',pitch:'Za tym ruchem stoi technologia <b>Resabee Travel Tech</b>. Rezerwacje, sprzedaż i back-office biura podróży w jednej platformie, gotowej na szczyt sezonu.',cta:'Umów demo',cardsAria:'Statystyki wyszukiwań',board:'Tablica wyszukiwań',live:'na żywo',hTime:'Godz.',hFrom:'Wylot',hTo:'Kierunek',hDate:'Termin',boardAria:'Najnowsze wyszukiwania',top:'Najpopularniejsze kierunki',more:'Zobacz więcej',less:'Zobacz mniej',filters:'Najczęściej wybierane filtry',close:'Zamknij',alt:'Grafika z aktualną liczbą wyszukiwań, top kierunkami i filtrami',li:'Opublikuj na LinkedIn',native:'Udostępnij',toastDl:'Grafika została pobrana. W LinkedIn kliknij ikonę zdjęcia i dodaj ją do posta.',toastShare:'Wybierz LinkedIn. Tekst posta jest też w schowku, gdyby się nie wkleił.',toastClip:'Tekst posta jest w schowku. Wklej go we wpisie.',cardToday:'WYSZUKIWANIA OFERT DZIŚ',cardTop:'TOP KIERUNKI',cardFlt:'NAJCZĘŚCIEJ WYBIERANE FILTRY',cardFoot:'Mapa wyszukiwań na żywo',lang:'Język'},
  post:(n,top,url)=>`Black Week w turystyce na żywo: ${n} wyszukiwań ofert dziś. Najczęściej szukany kierunek: ${top}. Zobacz mapę: ${url} #BlackWeek #turystyka #Resabee`},
en:{ui:{title:'Black Week 2026 live travel search map | Resabee Travel Tech',desc:'Live: what travel agency customers are searching for during Black Week 2026. Search volume, top destinations and filters. Powered by Resabee Travel Tech.',h1:'Travel search map',lead:'Follow live what travel agency customers are searching for on {date}.',todayL:'Searches today',share:'Share data',mapAria:'Map of searches from Poland to holiday destinations',legS:'search',legT:'most searched',pitch:'This traffic runs on <b>Resabee Travel Tech</b>. Bookings, sales and travel agency back-office in one platform, ready for peak season.',cta:'Book a demo',cardsAria:'Search statistics',board:'Search board',live:'live',hTime:'Time',hFrom:'From',hTo:'Destination',hDate:'Date',boardAria:'Latest searches',top:'Top destinations',more:'Show more',less:'Show less',filters:'Most used filters',close:'Close',alt:'Graphic with the current search count, top destinations and filters',li:'Post on LinkedIn',native:'Share',toastDl:'The graphic has been downloaded. In LinkedIn, click the photo icon and add it to your post.',toastShare:'Choose LinkedIn. The post text is also on your clipboard in case it does not paste.',toastClip:'The post text is on your clipboard. Paste it into your post.',cardToday:'HOLIDAY SEARCHES TODAY',cardTop:'TOP DESTINATIONS',cardFlt:'MOST USED FILTERS',cardFoot:'Live travel search map',lang:'Language'},
  post:(n,top,url)=>`Black Week in travel, live: ${n} holiday searches today. Most searched destination: ${top}. See the map: ${url} #BlackWeek #travel #Resabee`},
cs:{ui:{title:'Mapa vyhledávání zájezdů Black Week 2026 živě | Resabee Travel Tech',desc:'Živě: co hledají klienti cestovních kanceláří během Black Week 2026. Počet vyhledávání, nejoblíbenější destinace a filtry. Technologie Resabee Travel Tech.',h1:'Mapa vyhledávání',lead:'Sledujte živě, co dnes ({date}) hledají klienti cestovních kanceláří.',todayL:'Vyhledávání dnes',share:'Sdílet data',mapAria:'Mapa vyhledávání z Polska do prázdninových destinací',legS:'vyhledávání',legT:'nejhledanější',pitch:'Za tímto provozem stojí technologie <b>Resabee Travel Tech</b>. Rezervace, prodej a back-office cestovní kanceláře na jedné platformě, připravené na vrchol sezóny.',cta:'Domluvit demo',cardsAria:'Statistiky vyhledávání',board:'Tabule vyhledávání',live:'živě',hTime:'Čas',hFrom:'Odlet',hTo:'Destinace',hDate:'Termín',boardAria:'Nejnovější vyhledávání',top:'Nejoblíbenější destinace',more:'Zobrazit více',less:'Zobrazit méně',filters:'Nejčastěji používané filtry',close:'Zavřít',alt:'Grafika s aktuálním počtem vyhledávání, top destinacemi a filtry',li:'Publikovat na LinkedIn',native:'Sdílet',toastDl:'Grafika byla stažena. Na LinkedIn klikněte na ikonu fotografie a přidejte ji do příspěvku.',toastShare:'Vyberte LinkedIn. Text příspěvku je také ve schránce, kdyby se nevložil.',toastClip:'Text příspěvku je ve schránce. Vložte ho do příspěvku.',cardToday:'VYHLEDÁVÁNÍ ZÁJEZDŮ DNES',cardTop:'TOP DESTINACE',cardFlt:'NEJČASTĚJŠÍ FILTRY',cardFoot:'Mapa vyhledávání živě',lang:'Jazyk'},
  post:(n,top,url)=>`Black Week v cestovním ruchu živě: dnes už ${n} vyhledávání zájezdů. Nejhledanější destinace: ${top}. Podívejte se na mapu: ${url} #BlackWeek #cestovniruch #Resabee`},
hu:{ui:{title:'Black Week 2026 élő utazáskeresési térkép | Resabee Travel Tech',desc:'Élőben: mit keresnek az utazási irodák ügyfelei a Black Week 2026 idején. Keresések száma, legnépszerűbb úti célok és szűrők. Resabee Travel Tech technológia.',h1:'Keresési térkép',lead:'Kövesse élőben, mit keresnek ma ({date}) az utazási irodák ügyfelei.',todayL:'Mai keresések',share:'Adatok megosztása',mapAria:'Keresések térképe Lengyelországból a nyaralási úti célokba',legS:'keresés',legT:'legkeresettebb',pitch:'A forgalom mögött a <b>Resabee Travel Tech</b> technológiája áll. Foglalás, értékesítés és utazási irodai back-office egyetlen platformon, felkészülve a főszezonra.',cta:'Demó foglalása',cardsAria:'Keresési statisztikák',board:'Keresési tábla',live:'élő',hTime:'Idő',hFrom:'Indulás',hTo:'Úti cél',hDate:'Időpont',boardAria:'Legújabb keresések',top:'Legnépszerűbb úti célok',more:'Több mutatása',less:'Kevesebb mutatása',filters:'Leggyakrabban használt szűrők',close:'Bezárás',alt:'Grafika az aktuális keresésszámmal, top úti célokkal és szűrőkkel',li:'Közzététel a LinkedInen',native:'Megosztás',toastDl:'A grafika letöltődött. A LinkedInen kattintson a fotó ikonra, és adja hozzá a bejegyzéshez.',toastShare:'Válassza a LinkedInt. A bejegyzés szövege a vágólapon is megvan, ha nem illesztődne be.',toastClip:'A bejegyzés szövege a vágólapon van. Illessze be a bejegyzésbe.',cardToday:'MAI UTAZÁSKERESÉSEK',cardTop:'TOP ÚTI CÉLOK',cardFlt:'LEGGYAKORIBB SZŰRŐK',cardFoot:'Élő keresési térkép',lang:'Nyelv'},
  post:(n,top,url)=>`Black Week az utazásban élőben: ma már ${n} utazáskeresés. A legkeresettebb úti cél: ${top}. Nézze meg a térképet: ${url} #BlackWeek #utazas #Resabee`},
lt:{ui:{title:'Black Week 2026 kelionių paieškų žemėlapis tiesiogiai | Resabee Travel Tech',desc:'Tiesiogiai: ko ieško kelionių agentūrų klientai per Black Week 2026. Paieškų skaičius, populiariausios kryptys ir filtrai. Resabee Travel Tech technologija.',h1:'Paieškų žemėlapis',lead:'Stebėkite tiesiogiai, ko šiandien ({date}) ieško kelionių agentūrų klientai.',todayL:'Paieškos šiandien',share:'Dalintis duomenimis',mapAria:'Paieškų iš Lenkijos į atostogų kryptis žemėlapis',legS:'paieška',legT:'dažniausiai ieškoma',pitch:'Už šio srauto stovi <b>Resabee Travel Tech</b> technologija. Rezervacijos, pardavimai ir kelionių agentūros back-office vienoje platformoje, pasirengusioje sezono piko metui.',cta:'Užsakyti demonstraciją',cardsAria:'Paieškų statistika',board:'Paieškų tablo',live:'tiesiogiai',hTime:'Laikas',hFrom:'Išvykimas',hTo:'Kryptis',hDate:'Data',boardAria:'Naujausios paieškos',top:'Populiariausios kryptys',more:'Rodyti daugiau',less:'Rodyti mažiau',filters:'Dažniausiai naudojami filtrai',close:'Uždaryti',alt:'Grafikas su dabartiniu paieškų skaičiumi, populiariausiomis kryptimis ir filtrais',li:'Paskelbti LinkedIn',native:'Dalintis',toastDl:'Grafikas atsisiųstas. LinkedIn spustelėkite nuotraukos piktogramą ir pridėkite jį prie įrašo.',toastShare:'Pasirinkite LinkedIn. Įrašo tekstas taip pat yra iškarpinėje, jei neįsiklijuotų.',toastClip:'Įrašo tekstas yra iškarpinėje. Įklijuokite jį į įrašą.',cardToday:'KELIONIŲ PAIEŠKOS ŠIANDIEN',cardTop:'TOP KRYPTYS',cardFlt:'DAŽNIAUSI FILTRAI',cardFoot:'Paieškų žemėlapis tiesiogiai',lang:'Kalba'},
  post:(n,top,url)=>`Black Week turizme tiesiogiai: šiandien jau ${n} kelionių paieškų. Dažniausiai ieškoma kryptis: ${top}. Žiūrėkite žemėlapį: ${url} #BlackWeek #keliones #Resabee`},
lv:{ui:{title:'Black Week 2026 ceļojumu meklējumu karte tiešraidē | Resabee Travel Tech',desc:'Tiešraidē: ko meklē ceļojumu aģentūru klienti Black Week 2026 laikā. Meklējumu skaits, populārākie galamērķi un filtri. Resabee Travel Tech tehnoloģija.',h1:'Meklējumu karte',lead:'Sekojiet tiešraidē, ko ceļojumu aģentūru klienti meklē šodien ({date}).',todayL:'Meklējumi šodien',share:'Kopīgot datus',mapAria:'Meklējumu karte no Polijas uz atpūtas galamērķiem',legS:'meklējums',legT:'visvairāk meklētie',pitch:'Aiz šīs plūsmas stāv <b>Resabee Travel Tech</b> tehnoloģija. Rezervācijas, pārdošana un ceļojumu aģentūras back-office vienā platformā, gatavā sezonas maksimumam.',cta:'Pieteikt demo',cardsAria:'Meklējumu statistika',board:'Meklējumu tablo',live:'tiešraidē',hTime:'Laiks',hFrom:'Izlido',hTo:'Galamērķis',hDate:'Datums',boardAria:'Jaunākie meklējumi',top:'Populārākie galamērķi',more:'Rādīt vairāk',less:'Rādīt mazāk',filters:'Biežāk izmantotie filtri',close:'Aizvērt',alt:'Grafika ar pašreizējo meklējumu skaitu, populārākajiem galamērķiem un filtriem',li:'Publicēt LinkedIn',native:'Kopīgot',toastDl:'Grafika ir lejupielādēta. LinkedIn noklikšķiniet uz foto ikonas un pievienojiet to ierakstam.',toastShare:'Izvēlieties LinkedIn. Ieraksta teksts ir arī starpliktuvē, ja tas neielīmējas.',toastClip:'Ieraksta teksts ir starpliktuvē. Ielīmējiet to ierakstā.',cardToday:'CEĻOJUMU MEKLĒJUMI ŠODIEN',cardTop:'TOP GALAMĒRĶI',cardFlt:'BIEŽĀKIE FILTRI',cardFoot:'Meklējumu karte tiešraidē',lang:'Valoda'},
  post:(n,top,url)=>`Black Week tūrismā tiešraidē: šodien jau ${n} ceļojumu meklējumi. Visvairāk meklētais galamērķis: ${top}. Skatiet karti: ${url} #BlackWeek #turisms #Resabee`},
et:{ui:{title:'Black Week 2026 reisiotsingute kaart otse | Resabee Travel Tech',desc:'Otse: mida otsivad reisibüroode kliendid Black Week 2026 ajal. Otsingute arv, populaarseimad sihtkohad ja filtrid. Resabee Travel Tech tehnoloogia.',h1:'Otsingute kaart',lead:'Jälgi otse, mida reisibüroode kliendid täna ({date}) otsivad.',todayL:'Otsinguid täna',share:'Jaga andmeid',mapAria:'Otsingute kaart Poolast puhkusesihtkohtadesse',legS:'otsing',legT:'enim otsitud',pitch:'Selle liikluse taga on <b>Resabee Travel Tech</b> tehnoloogia. Broneeringud, müük ja reisibüroo back-office ühel platvormil, valmis hooaja tipuks.',cta:'Broneeri demo',cardsAria:'Otsingute statistika',board:'Otsingute tabloo',live:'otse',hTime:'Aeg',hFrom:'Väljub',hTo:'Sihtkoht',hDate:'Kuupäev',boardAria:'Viimased otsingud',top:'Populaarseimad sihtkohad',more:'Näita rohkem',less:'Näita vähem',filters:'Enim kasutatud filtrid',close:'Sulge',alt:'Graafik praeguse otsingute arvu, populaarseimate sihtkohtade ja filtritega',li:'Postita LinkedInis',native:'Jaga',toastDl:'Graafik on alla laaditud. Klõpsa LinkedInis fotoikoonil ja lisa see postitusele.',toastShare:'Vali LinkedIn. Postituse tekst on ka lõikelaual, kui see ei kleepu.',toastClip:'Postituse tekst on lõikelaual. Kleebi see postitusse.',cardToday:'REISIOTSINGUD TÄNA',cardTop:'TOP SIHTKOHAD',cardFlt:'ENIM KASUTATUD FILTRID',cardFoot:'Otsingute kaart otse',lang:'Keel'},
  post:(n,top,url)=>`Black Week turismis otse: täna juba ${n} reisiotsingut. Enim otsitud sihtkoht: ${top}. Vaata kaarti: ${url} #BlackWeek #turism #Resabee`},
ru:{ui:{title:'Карта поиска туров Black Week 2026 онлайн | Resabee Travel Tech',desc:'Онлайн: что ищут клиенты турагентств во время Black Week 2026. Количество поисков, популярные направления и фильтры. Технология Resabee Travel Tech.',h1:'Карта поиска туров',lead:'Следите в реальном времени, что ищут клиенты турагентств сегодня, {date}.',todayL:'Поисков сегодня',share:'Поделиться данными',mapAria:'Карта поисков из Польши по туристическим направлениям',legS:'поиск',legT:'чаще всего ищут',pitch:'За этим трафиком стоит технология <b>Resabee Travel Tech</b>. Бронирования, продажи и бэк-офис турагентства на одной платформе, готовой к пику сезона.',cta:'Записаться на демо',cardsAria:'Статистика поисков',board:'Табло поисков',live:'онлайн',hTime:'Время',hFrom:'Вылет',hTo:'Направление',hDate:'Дата',boardAria:'Последние поиски',top:'Популярные направления',more:'Показать больше',less:'Показать меньше',filters:'Самые популярные фильтры',close:'Закрыть',alt:'Графика с текущим числом поисков, топ-направлениями и фильтрами',li:'Опубликовать в LinkedIn',native:'Поделиться',toastDl:'Графика загружена. В LinkedIn нажмите на значок фото и добавьте её к публикации.',toastShare:'Выберите LinkedIn. Текст публикации также в буфере обмена, если он не вставится.',toastClip:'Текст публикации в буфере обмена. Вставьте его в публикацию.',cardToday:'ПОИСКОВ ТУРОВ СЕГОДНЯ',cardTop:'ТОП НАПРАВЛЕНИЯ',cardFlt:'ПОПУЛЯРНЫЕ ФИЛЬТРЫ',cardFoot:'Карта поиска туров онлайн',lang:'Язык'},
  post:(n,top,url)=>`Black Week в туризме онлайн: сегодня уже ${n} поисков туров. Самое популярное направление: ${top}. Смотрите карту: ${url} #BlackWeek #туризм #Resabee`},
uk:{ui:{title:'Карта пошуку турів Black Week 2026 наживо | Resabee Travel Tech',desc:'Наживо: що шукають клієнти турагенцій під час Black Week 2026. Кількість пошуків, найпопулярніші напрямки та фільтри. Технологія Resabee Travel Tech.',h1:'Карта пошуку турів',lead:'Стежте наживо, що шукають клієнти турагенцій сьогодні, {date}.',todayL:'Пошуків сьогодні',share:'Поділитися даними',mapAria:'Карта пошуків з Польщі до туристичних напрямків',legS:'пошук',legT:'найчастіше шукають',pitch:'За цим трафіком стоїть технологія <b>Resabee Travel Tech</b>. Бронювання, продажі та бек-офіс турагенції на одній платформі, готовій до піку сезону.',cta:'Записатися на демо',cardsAria:'Статистика пошуків',board:'Табло пошуків',live:'наживо',hTime:'Час',hFrom:'Виліт',hTo:'Напрямок',hDate:'Дата',boardAria:'Останні пошуки',top:'Найпопулярніші напрямки',more:'Показати більше',less:'Показати менше',filters:'Найчастіше обрані фільтри',close:'Закрити',alt:'Графіка з поточною кількістю пошуків, топ-напрямками та фільтрами',li:'Опублікувати в LinkedIn',native:'Поділитися',toastDl:'Графіку завантажено. У LinkedIn натисніть на значок фото та додайте її до допису.',toastShare:'Оберіть LinkedIn. Текст допису також у буфері обміну, якщо він не вставиться.',toastClip:'Текст допису в буфері обміну. Вставте його в допис.',cardToday:'ПОШУКІВ ТУРІВ СЬОГОДНІ',cardTop:'ТОП НАПРЯМКИ',cardFlt:'ПОПУЛЯРНІ ФІЛЬТРИ',cardFoot:'Карта пошуку турів наживо',lang:'Мова'},
  post:(n,top,url)=>`Black Week у туризмі наживо: сьогодні вже ${n} пошуків турів. Найпопулярніший напрямок: ${top}. Дивіться карту: ${url} #BlackWeek #туризм #Resabee`}
};
// kraje: kolejność jak w kluczach PL
const CTRY_KEYS=['Egipt','Turcja','Hiszpania','Grecja','Tunezja','Cypr','Bułgaria','Albania','Maroko','Portugalia','Wyspy Zielonego Przylądka','ZEA','Oman','Tanzania','Dominikana','Meksyk','Kuba','Tajlandia','Malediwy','Sri Lanka'];
const CTRY={
en:'Egypt|Turkey|Spain|Greece|Tunisia|Cyprus|Bulgaria|Albania|Morocco|Portugal|Cape Verde|UAE|Oman|Tanzania|Dominican Republic|Mexico|Cuba|Thailand|Maldives|Sri Lanka',
cs:'Egypt|Turecko|Španělsko|Řecko|Tunisko|Kypr|Bulharsko|Albánie|Maroko|Portugalsko|Kapverdy|SAE|Omán|Tanzanie|Dominikánská republika|Mexiko|Kuba|Thajsko|Maledivy|Srí Lanka',
hu:'Egyiptom|Törökország|Spanyolország|Görögország|Tunézia|Ciprus|Bulgária|Albánia|Marokkó|Portugália|Zöld-foki-szigetek|EAE|Omán|Tanzánia|Dominikai Köztársaság|Mexikó|Kuba|Thaiföld|Maldív-szigetek|Srí Lanka',
lt:'Egiptas|Turkija|Ispanija|Graikija|Tunisas|Kipras|Bulgarija|Albanija|Marokas|Portugalija|Žaliasis Kyšulys|JAE|Omanas|Tanzanija|Dominikos Respublika|Meksika|Kuba|Tailandas|Maldyvai|Šri Lanka',
lv:'Ēģipte|Turcija|Spānija|Grieķija|Tunisija|Kipra|Bulgārija|Albānija|Maroka|Portugāle|Kaboverde|AAE|Omāna|Tanzānija|Dominikāna|Meksika|Kuba|Taizeme|Maldīvija|Šrilanka',
et:'Egiptus|Türgi|Hispaania|Kreeka|Tuneesia|Küpros|Bulgaaria|Albaania|Maroko|Portugal|Roheneemesaared|AÜE|Omaan|Tansaania|Dominikaani Vabariik|Mehhiko|Kuuba|Tai|Maldiivid|Sri Lanka',
ru:'Египет|Турция|Испания|Греция|Тунис|Кипр|Болгария|Албания|Марокко|Португалия|Кабо-Верде|ОАЭ|Оман|Танзания|Доминикана|Мексика|Куба|Таиланд|Мальдивы|Шри-Ланка',
uk:'Єгипет|Туреччина|Іспанія|Греція|Туніс|Кіпр|Болгарія|Албанія|Марокко|Португалія|Кабо-Верде|ОАЕ|Оман|Танзанія|Домінікана|Мексика|Куба|Таїланд|Мальдіви|Шрі-Ланка'};
// miasta: wersja międzynarodowa + wyjątki per język
const CITY_KEYS=['Hurghada','Marsa Alam','Sharm el-Sheikh','Antalya','Alanya','Bodrum','Teneryfa','Gran Canaria','Fuerteventura','Majorka','Costa del Sol','Kreta','Rodos','Korfu','Zakynthos','Djerba','Monastir','Larnaka','Złote Piaski','Durres','Agadir','Madera','Sal','Dubaj','Salalah','Zanzibar','Punta Cana','Cancun','Varadero','Phuket','Malediwy','Sri Lanka'];
const CITY_INT='Hurghada|Marsa Alam|Sharm el-Sheikh|Antalya|Alanya|Bodrum|Tenerife|Gran Canaria|Fuerteventura|Mallorca|Costa del Sol|Crete|Rhodes|Corfu|Zakynthos|Djerba|Monastir|Larnaca|Golden Sands|Durrës|Agadir|Madeira|Sal|Dubai|Salalah|Zanzibar|Punta Cana|Cancún|Varadero|Phuket|Maldives|Sri Lanka';
const CITY_X={
cs:{Kreta:'Kréta',Rodos:'Rhodos',Korfu:'Korfu',Larnaka:'Larnaka','Złote Piaski':'Zlaté písky',Dubaj:'Dubaj',Malediwy:'Maledivy','Sri Lanka':'Srí Lanka'},
hu:{Kreta:'Kréta',Rodos:'Rodosz',Korfu:'Korfu',Larnaka:'Lárnaka','Złote Piaski':'Napospart',Dubaj:'Dubaj',Malediwy:'Maldív-szigetek','Sri Lanka':'Srí Lanka'},
lt:{Kreta:'Kreta',Rodos:'Rodas',Korfu:'Korfu',Larnaka:'Larnaka','Złote Piaski':'Auksinės Smiltys',Dubaj:'Dubajus',Malediwy:'Maldyvai','Sri Lanka':'Šri Lanka'},
lv:{Kreta:'Krēta',Rodos:'Rodosa',Korfu:'Korfu',Larnaka:'Larnaka','Złote Piaski':'Zelta smiltis',Dubaj:'Dubaija',Malediwy:'Maldīvija','Sri Lanka':'Šrilanka'},
et:{Kreta:'Kreeta',Rodos:'Rhodos',Korfu:'Korfu',Larnaka:'Larnaka','Złote Piaski':'Kuldsed liivad',Malediwy:'Maldiivid'}};
const CITY_CYR={
ru:'Хургада|Марса-Алам|Шарм-эль-Шейх|Анталья|Аланья|Бодрум|Тенерифе|Гран-Канария|Фуэртевентура|Майорка|Коста-дель-Соль|Крит|Родос|Корфу|Закинф|Джерба|Монастир|Ларнака|Золотые Пески|Дуррес|Агадир|Мадейра|Сал|Дубай|Салала|Занзибар|Пунта-Кана|Канкун|Варадеро|Пхукет|Мальдивы|Шри-Ланка',
uk:'Хургада|Марса-Алам|Шарм-ель-Шейх|Анталія|Аланія|Бодрум|Тенерифе|Гран-Канарія|Фуертевентура|Майорка|Коста-дель-Соль|Крит|Родос|Корфу|Закінф|Джерба|Монастір|Ларнака|Золоті Піски|Дуррес|Агадір|Мадейра|Сал|Дубай|Салала|Занзібар|Пунта-Кана|Канкун|Варадеро|Пхукет|Мальдіви|Шрі-Ланка'};
const APT_KEYS=['Warszawa','Katowice','Kraków','Wrocław','Poznań','Gdańsk','Rzeszów','Lublin','Szczecin','Bydgoszcz','Łódź','Modlin'];
const APT_X={en:{Warszawa:'Warsaw'},cs:{Warszawa:'Varšava','Kraków':'Krakov','Wrocław':'Vratislav'},hu:{Warszawa:'Varsó','Kraków':'Krakkó'},lt:{Warszawa:'Varšuva','Kraków':'Krokuva'},lv:{Warszawa:'Varšava','Kraków':'Krakova'},et:{Warszawa:'Varssavi'},
  ru:'Варшава|Катовице|Краков|Вроцлав|Познань|Гданьск|Жешув|Люблин|Щецин|Быдгощ|Лодзь|Модлин',uk:'Варшава|Катовіце|Краків|Вроцлав|Познань|Гданськ|Жешув|Люблін|Щецін|Бидгощ|Лодзь|Модлін'};
const FLT_KEYS=['All inclusive','Hotel 4* i więcej','Promocja Black Week','Przy plaży','First minute','Dla rodzin z dziećmi','Ocena 8+','Last minute','Aquapark','Dziecko gratis'];
const FLT={
en:'All inclusive|4* hotel and above|Black Week deal|Beachfront|First minute|Family friendly|Rating 8+|Last minute|Aquapark|Free child place',
cs:'All inclusive|Hotel 4* a více|Akce Black Week|U pláže|First minute|Pro rodiny s dětmi|Hodnocení 8+|Last minute|Aquapark|Dítě zdarma',
hu:'All inclusive|4*-os vagy jobb szálloda|Black Week akció|Tengerparti|First minute|Családbarát|Értékelés 8+|Last minute|Aquapark|Gyermek ingyen',
lt:'All inclusive|4* ir aukštesnės klasės viešbutis|Black Week akcija|Prie paplūdimio|First minute|Šeimoms su vaikais|Įvertinimas 8+|Last minute|Vandens parkas|Vaikas nemokamai',
lv:'All inclusive|4* un augstākas klases viesnīca|Black Week akcija|Pie pludmales|First minute|Ģimenēm ar bērniem|Vērtējums 8+|Last minute|Akvaparks|Bērns bez maksas',
et:'All inclusive|4* ja kõrgem hotell|Black Weeki pakkumine|Ranna ääres|First minute|Lastega peredele|Hinnang 8+|Last minute|Veepark|Laps tasuta',
ru:'Всё включено|Отель 4* и выше|Акция Black Week|У пляжа|Раннее бронирование|Для семей с детьми|Оценка 8+|Горящие туры|Аквапарк|Ребёнок бесплатно',
uk:'Все включено|Готель 4* і вище|Акція Black Week|Біля пляжу|Раннє бронювання|Для сімей з дітьми|Оцінка 8+|Гарячі тури|Аквапарк|Дитина безкоштовно'};
const zipD=(keys,str)=>{const v=str.split('|'),o={};keys.forEach((k,i)=>o[k]=v[i]);return o};
const TR={ctry:LANG==='pl'?{}:zipD(CTRY_KEYS,CTRY[LANG]),flt:LANG==='pl'?{}:zipD(FLT_KEYS,FLT[LANG]),
  city:LANG==='pl'?{}:CITY_CYR[LANG]?zipD(CITY_KEYS,CITY_CYR[LANG]):Object.assign(zipD(CITY_KEYS,CITY_INT),CITY_X[LANG]||{}),
  apt:LANG==='pl'?{}:typeof APT_X[LANG]==='string'?zipD(APT_KEYS,APT_X[LANG]):(APT_X[LANG]||{})};
const tt=k=>(I18N[LANG].ui[k]??I18N.pl.ui[k]), cityN=c=>TR.city[c]||c, ctryN=c=>TR.ctry[c]||c, fltN=f=>TR.flt[f]||f, aptN=c=>TR.apt[c]||c;
const fmtDate=(d,o)=>new Intl.DateTimeFormat(LOC,o||{day:'numeric',month:'long'}).format(d);

// ===== Motyw: Ferie zimowe 2027 =====
const FERIE={
 "pl": {
  "h1b": "Ferie zimowe 2027",
  "lead": "Zima za oknem, lato w wyszukiwarce. Sprawdź na żywo, dokąd klienci biur podróży chcą lecieć w terminie ferii swojego województwa.",
  "todayL": "Wyszukiwania na ferie dziś",
  "all": "Wszystkie terminy",
  "now": "trwają teraz",
  "end": "zakończone",
  "note": "Liczymy tylko wyloty w terminie ferii województwa, w którym leży lotnisko.",
  "src": "Terminy ferii: MEN",
  "mapPl": "Mapa województw z terminami ferii i lotniskami",
  "pick": "Wybierz termin ferii",
  "title": "Mapa wyszukiwań Ferie zimowe 2027 na żywo | Resabee Travel Tech",
  "desc": "Na żywo: dokąd klienci biur podróży chcą lecieć w ferie zimowe 2027. Terminy ferii według województw, najpopularniejsze kierunki i filtry.",
  "post": "❄️ Ferie na stoku czy pod palmą? ☀️ Resabee Travel Tech pokazuje na żywo, dokąd podróżni chcą lecieć w terminie ferii swojego województwa. Zobacz mapę 👇 {url} #Ferie2027 #Turystyka #Resabee",
  "sample": "Podgląd: dane przykładowe"
 },
 "en": {
  "h1b": "Polish winter break 2027",
  "lead": "Winter outside, summer in the search box. See live where travel agency customers want to fly during the school break in their region of Poland.",
  "todayL": "Winter break searches today",
  "all": "All dates",
  "now": "on now",
  "end": "finished",
  "note": "We count only departures that fall within the school break of the region where the airport is located.",
  "src": "Break dates: Polish Ministry of Education",
  "mapPl": "Map of Polish regions with school break dates and airports",
  "pick": "Choose break dates",
  "title": "Polish winter break 2027 live travel search map | Resabee Travel Tech",
  "desc": "Live: where travel agency customers want to fly during the Polish winter school break 2027. Dates by region, top destinations and filters.",
  "post": "❄️ Winter break on the slopes or under a palm tree? ☀️ Resabee Travel Tech shows live where travellers want to fly during the 2027 school break in Poland. See the map 👇 {url} #WinterBreak #Travel #Resabee",
  "sample": "Preview: sample data"
 },
 "cs": {
  "h1b": "Zimní prázdniny v Polsku 2027",
  "lead": "Za oknem zima, ve vyhledávači léto. Sledujte živě, kam chtějí klienti cestovních kanceláří letět o zimních prázdninách ve svém polském vojvodství.",
  "todayL": "Vyhledávání na prázdniny dnes",
  "all": "Všechny termíny",
  "now": "právě probíhají",
  "end": "skončily",
  "note": "Počítáme jen odlety v termínu prázdnin vojvodství, ve kterém leží letiště.",
  "src": "Termíny prázdnin: polské ministerstvo školství",
  "mapPl": "Mapa polských vojvodství s termíny prázdnin a letišti",
  "pick": "Vyberte termín prázdnin",
  "title": "Mapa vyhledávání: zimní prázdniny v Polsku 2027 živě | Resabee Travel Tech",
  "desc": "Živě: kam chtějí klienti cestovních kanceláří letět o zimních prázdninách v Polsku 2027.",
  "post": "❄️ Prázdniny na svahu, nebo pod palmou? ☀️ Resabee Travel Tech živě ukazuje, kam chtějí cestovatelé letět o zimních prázdninách v Polsku. Podívejte se na mapu 👇 {url} #ZimniPrazdniny #CestovniRuch #Resabee",
  "sample": "Náhled: ukázková data"
 },
 "hu": {
  "h1b": "Lengyel téli szünet 2027",
  "lead": "Kint tél, a keresőben nyár. Kövesse élőben, hová szeretnének repülni az utazási irodák ügyfelei a lengyel vajdaságok téli szünetében.",
  "todayL": "Mai téli szüneti keresések",
  "all": "Minden időpont",
  "now": "most zajlik",
  "end": "véget ért",
  "note": "Csak azokat az indulásokat számoljuk, amelyek a repülőtér vajdaságának téli szünetére esnek.",
  "src": "A szünet időpontjai: lengyel oktatási minisztérium",
  "mapPl": "Lengyel vajdaságok térképe a téli szünet időpontjaival és a repülőterekkel",
  "pick": "Válasszon időpontot",
  "title": "Lengyel téli szünet 2027 élő keresési térkép | Resabee Travel Tech",
  "desc": "Élőben: hová szeretnének repülni az utazási irodák ügyfelei a 2027-es lengyel téli szünetben.",
  "post": "❄️ Téli szünet a sípályán vagy pálmafa alatt? ☀️ A Resabee Travel Tech élőben mutatja, hová szeretnének repülni az utazók a lengyel téli szünetben. Nézze meg a térképet 👇 {url} #TeliSzunet #Utazas #Resabee",
  "sample": "Előnézet: mintaadatok"
 },
 "lt": {
  "h1b": "Žiemos atostogos Lenkijoje 2027",
  "lead": "Už lango žiema, paieškoje vasara. Stebėkite tiesiogiai, kur kelionių agentūrų klientai nori skristi per savo Lenkijos vaivadijos žiemos atostogas.",
  "todayL": "Žiemos atostogų paieškos šiandien",
  "all": "Visos datos",
  "now": "vyksta dabar",
  "end": "pasibaigė",
  "note": "Skaičiuojame tik išvykimus per vaivadijos, kurioje yra oro uostas, atostogas.",
  "src": "Atostogų datos: Lenkijos švietimo ministerija",
  "mapPl": "Lenkijos vaivadijų žemėlapis su atostogų datomis ir oro uostais",
  "pick": "Pasirinkite atostogų datas",
  "title": "Žiemos atostogų Lenkijoje 2027 paieškų žemėlapis | Resabee Travel Tech",
  "desc": "Tiesiogiai: kur kelionių agentūrų klientai nori skristi per 2027 m. žiemos atostogas Lenkijoje.",
  "post": "❄️ Atostogos ant kalno ar po palme? ☀️ Resabee Travel Tech tiesiogiai rodo, kur keliautojai nori skristi per žiemos atostogas Lenkijoje. Žiūrėkite žemėlapį 👇 {url} #ZiemosAtostogos #Keliones #Resabee",
  "sample": "Peržiūra: pavyzdiniai duomenys"
 },
 "lv": {
  "h1b": "Ziemas brīvlaiks Polijā 2027",
  "lead": "Aiz loga ziema, meklētājā vasara. Sekojiet tiešraidē, kurp ceļojumu aģentūru klienti vēlas lidot savas Polijas vojevodistes ziemas brīvlaikā.",
  "todayL": "Brīvlaika meklējumi šodien",
  "all": "Visi datumi",
  "now": "notiek tagad",
  "end": "beidzies",
  "note": "Skaitām tikai izlidošanas tās vojevodistes brīvlaikā, kurā atrodas lidosta.",
  "src": "Brīvlaika datumi: Polijas Izglītības ministrija",
  "mapPl": "Polijas vojevodistu karte ar brīvlaika datumiem un lidostām",
  "pick": "Izvēlieties brīvlaika datumus",
  "title": "Ziemas brīvlaiks Polijā 2027: meklējumu karte tiešraidē | Resabee Travel Tech",
  "desc": "Tiešraidē: kurp ceļojumu aģentūru klienti vēlas lidot Polijas ziemas brīvlaikā 2027.",
  "post": "❄️ Brīvlaiks kalnos vai zem palmas? ☀️ Resabee Travel Tech tiešraidē rāda, kurp ceļotāji vēlas lidot ziemas brīvlaikā Polijā. Skatiet karti 👇 {url} #ZiemasBrivlaiks #Turisms #Resabee",
  "sample": "Priekšskatījums: parauga dati"
 },
 "et": {
  "h1b": "Poola talvevaheaeg 2027",
  "lead": "Akna taga talv, otsingus suvi. Jälgi otse, kuhu reisibüroode kliendid tahavad oma Poola vojevoodkonna talvevaheajal lennata.",
  "todayL": "Vaheaja otsinguid täna",
  "all": "Kõik kuupäevad",
  "now": "käib praegu",
  "end": "lõppenud",
  "note": "Loeme ainult väljumisi, mis jäävad lennujaama vojevoodkonna koolivaheajale.",
  "src": "Vaheaja kuupäevad: Poola haridusministeerium",
  "mapPl": "Poola vojevoodkondade kaart vaheaegade ja lennujaamadega",
  "pick": "Vali vaheaja kuupäevad",
  "title": "Poola talvevaheaeg 2027: otsingute kaart otse | Resabee Travel Tech",
  "desc": "Otse: kuhu reisibüroode kliendid tahavad 2027. aasta Poola talvevaheajal lennata.",
  "post": "❄️ Vaheaeg mäenõlval või palmi all? ☀️ Resabee Travel Tech näitab otse, kuhu reisijad tahavad Poola talvevaheajal lennata. Vaata kaarti 👇 {url} #Talvevaheaeg #Turism #Resabee",
  "sample": "Eelvaade: näidisandmed"
 },
 "ru": {
  "h1b": "Зимние каникулы в Польше 2027",
  "lead": "За окном зима, в поиске лето. Смотрите в реальном времени, куда клиенты турагентств хотят лететь на каникулах в своём воеводстве.",
  "todayL": "Поисков на каникулы сегодня",
  "all": "Все даты",
  "now": "идут сейчас",
  "end": "завершились",
  "note": "Учитываем только вылеты в период каникул воеводства, где находится аэропорт.",
  "src": "Даты каникул: Министерство образования Польши",
  "mapPl": "Карта воеводств Польши с датами каникул и аэропортами",
  "pick": "Выберите даты каникул",
  "title": "Карта поиска туров: зимние каникулы в Польше 2027 онлайн | Resabee Travel Tech",
  "desc": "Онлайн: куда клиенты турагентств хотят лететь на зимних каникулах в Польше в 2027 году.",
  "post": "❄️ Каникулы на склоне или под пальмой? ☀️ Resabee Travel Tech в реальном времени показывает, куда путешественники хотят лететь на зимних каникулах в Польше. Смотрите карту 👇 {url} #ЗимниеКаникулы #Туризм #Resabee",
  "sample": "Предпросмотр: демонстрационные данные"
 },
 "uk": {
  "h1b": "Зимові канікули в Польщі 2027",
  "lead": "За вікном зима, у пошуку літо. Дивіться наживо, куди клієнти турагенцій хочуть летіти на канікулах у своєму воєводстві.",
  "todayL": "Пошуків на канікули сьогодні",
  "all": "Усі дати",
  "now": "тривають зараз",
  "end": "завершилися",
  "note": "Враховуємо лише вильоти в період канікул воєводства, де розташований аеропорт.",
  "src": "Дати канікул: Міністерство освіти Польщі",
  "mapPl": "Карта воєводств Польщі з датами канікул та аеропортами",
  "pick": "Оберіть дати канікул",
  "title": "Карта пошуку турів: зимові канікули в Польщі 2027 наживо | Resabee Travel Tech",
  "desc": "Наживо: куди клієнти турагенцій хочуть летіти на зимових канікулах у Польщі 2027 року.",
  "post": "❄️ Канікули на схилі чи під пальмою? ☀️ Resabee Travel Tech наживо показує, куди мандрівники хочуть летіти на зимових канікулах у Польщі. Дивіться карту 👇 {url} #ЗимовіКанікули #Туризм #Resabee",
  "sample": "Попередній перегляд: зразкові дані"
 }
};
for(const l in FERIE){const {post,...ui}=FERIE[l];Object.assign(I18N[l].ui,ui);I18N[l].post=url=>post.replace('{url}',url)}
const FLT2_KEYS=['Hotel 4*','Hotel 5*','Dwa posiłki','Wycieczki objazdowe','Ocena 4.5+'];
const FLT2={"en": "4* hotel|5* hotel|Half board|Tours|Rating 4.5+", "cs": "Hotel 4*|Hotel 5*|Polopenze|Poznávací zájezdy|Hodnocení 4,5+", "hu": "4*-os szálloda|5*-os szálloda|Félpanzió|Körutazások|Értékelés 4,5+", "lt": "4* viešbutis|5* viešbutis|Pusryčiai ir vakarienė|Pažintinės kelionės|Įvertinimas 4,5+", "lv": "4* viesnīca|5* viesnīca|Brokastis un vakariņas|Apskates ceļojumi|Vērtējums 4,5+", "et": "4* hotell|5* hotell|Poolpansion|Ringreisid|Hinnang 4,5+", "ru": "Отель 4*|Отель 5*|Полупансион|Экскурсионные туры|Оценка 4,5+", "uk": "Готель 4*|Готель 5*|Напівпансіон|Екскурсійні тури|Оцінка 4,5+"};
if(FLT2[LANG])Object.assign(TR.flt,zipD(FLT2_KEYS,FLT2[LANG]));
const VOIV={"ru": {"śląskie": "Силезское", "opolskie": "Опольское", "wielkopolskie": "Великопольское", "zachodniopomorskie": "Западно-Поморское", "świętokrzyskie": "Свентокшиское", "kujawsko-pomorskie": "Куявско-Поморское", "podlaskie": "Подляское", "dolnośląskie": "Нижнесилезское", "podkarpackie": "Подкарпатское", "małopolskie": "Малопольское", "pomorskie": "Поморское", "warmińsko-mazurskie": "Варминьско-Мазурское", "łódzkie": "Лодзинское", "mazowieckie": "Мазовецкое", "lubelskie": "Люблинское", "lubuskie": "Любушское"}, "uk": {"śląskie": "Сілезьке", "opolskie": "Опольське", "wielkopolskie": "Великопольське", "zachodniopomorskie": "Західнопоморське", "świętokrzyskie": "Свентокшиське", "kujawsko-pomorskie": "Куявсько-Поморське", "podlaskie": "Підляське", "dolnośląskie": "Нижньосілезьке", "podkarpackie": "Підкарпатське", "małopolskie": "Малопольське", "pomorskie": "Поморське", "warmińsko-mazurskie": "Вармінсько-Мазурське", "łódzkie": "Лодзьке", "mazowieckie": "Мазовецьке", "lubelskie": "Люблінське", "lubuskie": "Любуське"}};
const voivN=v=>(VOIV[LANG]||{})[v]||v;
// kraje spoza słownika CTRY: nazwa z przeglądarki na podstawie kodu ISO
const ISO={'Włochy':'IT',Kenia:'KE',Chorwacja:'HR',Malta:'MT',Austria:'AT',Francja:'FR',Jordania:'JO',Izrael:'IL',Katar:'QA',Indie:'IN',Wietnam:'VN','Czarnogóra':'ME',Gruzja:'GE',Senegal:'SN',Gambia:'GM',Seszele:'SC',Aruba:'AW',Mauritius:'MU',Indonezja:'ID',Jamajka:'JM',Kostaryka:'CR',Panama:'PA',Brazylia:'BR'};
const ctryX=c=>TR.ctry[c]||(LANG!=='pl'&&ISO[c]?new Intl.DisplayNames([LOC],{type:'region'}).of(ISO[c]):c);
const destN=k=>TR.city[k]||ctryX(k);
if(LANG==='ru')Object.assign(TR.apt,{Radom:'Радом','Olsztyn-Mazury':'Ольштын-Мазуры','Zielona Góra':'Зелёна-Гура'});
if(LANG==='uk')Object.assign(TR.apt,{Radom:'Радом','Olsztyn-Mazury':'Ольштин-Мазури','Zielona Góra':'Зелена-Гура'});
const WAVE={"pl": ["Fala ferii", "Zatrzymaj falę", "kierunek", "Ferie przechodzą przez Polskę. Kliknij termin albo województwo, żeby zatrzymać."], "en": ["Break wave", "Pause the wave", "destination", "The school break moves across Poland. Click a term or a region to stop it."], "cs": ["Vlna prázdnin", "Zastavit vlnu", "destinace", "Prázdniny postupují Polskem. Klikněte na termín nebo vojvodství a vlna se zastaví."], "hu": ["Szünethullám", "Hullám megállítása", "úti cél", "A téli szünet végigvonul Lengyelországon. Kattintson egy időpontra vagy vajdaságra a megállításhoz."], "lt": ["Atostogų banga", "Sustabdyti bangą", "kryptis", "Atostogos keliauja per Lenkiją. Spustelėkite datas arba vaivadiją, kad sustabdytumėte."], "lv": ["Brīvlaika vilnis", "Apturēt vilni", "galamērķis", "Brīvlaiks virzās cauri Polijai. Noklikšķiniet uz datumiem vai vojevodistes, lai apturētu."], "et": ["Vaheaja laine", "Peata laine", "sihtkoht", "Vaheaeg liigub üle Poola. Klõpsa kuupäevadel või vojevoodkonnal, et peatada."], "ru": ["Волна каникул", "Остановить волну", "направление", "Каникулы идут по Польше волной. Нажмите на даты или воеводство, чтобы остановить."], "uk": ["Хвиля канікул", "Зупинити хвилю", "напрямок", "Канікули йдуть Польщею хвилею. Натисніть на дати або воєводство, щоб зупинити."]};
for(const l in WAVE){const [wave,pause,legDest,waveHint]=WAVE[l];Object.assign(I18N[l].ui,{wave,pause,legDest,waveHint})}
