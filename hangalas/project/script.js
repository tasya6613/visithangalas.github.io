// ========== ДАННЫЕ ДЛЯ СТРАНИЦ ==========
const pagesData = {
    home: { render: () => renderHomePage() },
    district: { render: () => renderDistrictPage() },
    attractions: { render: () => renderAttractionsPage() },
    'attr-lena-pillars': { render: () => renderAttrLenaPillarsPage() },
    'attr-buluus': { render: () => renderAttrBuluusPage() },
    'attr-zoo': { render: () => renderAttrZooPage() },
    'attr-kuruluur': { render: () => renderAttrKuruluurPage() },
    'attr-tukulans': { render: () => renderAttrTukulansPage() },
    'attr-kullaty': { render: () => renderAttrKullatyPage() },
    'attr-mammoth': { render: () => renderAttrMammothPage() },
    tours: { render: () => renderToursPage() },
    'lena-tour': { render: () => renderLenaTourPage() },
    'inyakutia': { render: () => renderInYakutiaPage() },
    stay: { render: () => renderStayPage() },
    eat: { render: () => renderEatPage() },
    see: { render: () => renderSeePage() },
    map: { render: () => renderMapPage() },
    contacts: { render: () => renderContactsPage() }
};

// ========== ГЛАВНАЯ СТРАНИЦА ==========
function renderHomePage() {
    const html = `
        <section class="hero-section">
            <div class="slider-container">
                <div class="slider" id="slider">
                    <div class="slide active">
                        <img src="https://мойбизнес14.рф/wp-content/uploads/2022/08/94532354_264136924740263_7315574104455325494_n-1-896x640-1.jpeg" alt="Хангаласский Район">
                    </div>
                    <div class="slide">
                        <img src="https://avatars.mds.yandex.net/i?id=bdb3ab582f73e20f650187990243f7de_l-5299402-images-thumbs&n=13" alt="Ленские столбы">
                    </div>
                    <div class="slide">
                        <img src="https://archive.ysia.ru/wp-content/uploads/2016/06/17A5308-Razreshenie-rabochego-stola.jpg" alt="Ысыах">
                    </div>
                    <div class="slide">
                        <img src="https://www.signbusiness.ru/upload/resize_cache/iblock/a90/800_800_1/11.jpg" alt="Ханалас">
                    </div>
                </div>
                <button class="slider-btn prev">❮</button>
                <button class="slider-btn next">❯</button>
                <div class="slider-dots" id="sliderDots">
                    <span class="dot active"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                </div>
            </div>
            <div class="hero-info">
                <div class="info-card">
                    <h2>${t('home_welcome')}</h2>
                    <p>${t('home_desc1')}</p>
                    <p>${t('home_desc2')}</p>
                    <div class="info-features">
                        <div class="feature"><span class="feature-icon">❖</span></div>
                        <div class="feature"><span class="feature-icon">❖</span></div>
                        <div class="feature"><span class="feature-icon">❖</span></div>
                        <div class="feature"><span class="feature-icon">❖</span></div>
                        <div class="feature"><span class="feature-icon">❖</span></div>    
                        <div class="feature"><span class="feature-icon">❖</span></div>    
                        <div class="feature"><span class="feature-icon">❖</span></div>    
                    </div>
                </div>
            </div>
        </section>
    `;
    document.getElementById('main-content').innerHTML = html;
    initSlider();
}

let currentSlide = 0;
let slideInterval;
let slides, dots, prevBtn, nextBtn;

function initSlider() {
    slides = document.querySelectorAll('.slide');
    dots = document.querySelectorAll('.dot');
    prevBtn = document.querySelector('.prev');
    nextBtn = document.querySelector('.next');
    currentSlide = 0;
    if (!slides.length) return;
    function showSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    function nextSlide() { showSlide(currentSlide + 1); resetInterval(); }
    function prevSlide() { showSlide(currentSlide - 1); resetInterval(); }
    function resetInterval() { clearInterval(slideInterval); slideInterval = setInterval(nextSlide, 5000); }
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    dots.forEach((dot, index) => { dot.addEventListener('click', () => { showSlide(index); resetInterval(); }); });
    slideInterval = setInterval(nextSlide, 5000);
}

// ========== СТРАНИЦА "О РАЙОНЕ" ==========
function renderDistrictPage() {
    const html = `
        <div class="page-container">
            <h1 class="page-title">${t('district_title')}</h1>
            <p class="page-description">${t('district_subtitle')}</p>
            <div class="info-block"><h3>${t('district_geo_title')}</h3><p>${t('district_geo_text')}</p></div>
            <div class="info-block"><h3>${t('district_climate_title')}</h3><p>${t('district_climate_text')}</p><ul><li><strong>${t('district_climate_temp_jan')}:</strong> ${t('district_climate_temp_jan_value')}</li><li><strong>${t('district_climate_temp_jul')}:</strong> ${t('district_climate_temp_jul_value')}</li><li><strong>${t('district_climate_annual')}:</strong> ${t('district_climate_annual_value')}</li><li><strong>${t('district_climate_record_low')}:</strong> ${t('district_climate_record_low_value')}</li><li><strong>${t('district_climate_record_high')}:</strong> ${t('district_climate_record_high_value')}</li></ul></div>
            <div class="info-block"><h3>${t('district_transport_title')}</h3><p>${t('district_transport_text')}</p><ul><li><strong>${t('district_transport_road')}:</strong> ${t('district_transport_road_value')}</li><li><strong>${t('district_transport_river')}:</strong> ${t('district_transport_river_value')}</li><li><strong>${t('district_transport_air')}:</strong> ${t('district_transport_air_value')}</li><li><strong>${t('district_transport_bus')}:</strong> ${t('district_transport_bus_value')}</li></ul></div>
            <div class="info-block"><h3>${t('district_history_title')}</h3><p>${t('district_history_text')}</p><ul><li><strong>${t('district_person1')}</strong></li><li><strong>${t('district_person2')}</strong></li><li><strong>${t('district_person3')}</strong></li><li><strong>${t('district_person4')}</strong></li></ul></div>
            <div class="info-block"><h3>${t('district_traditions_title')}</h3><p>${t('district_traditions_text')}</p><ul><li><strong>${t('district_tradition_1_name')}</strong> — ${t('district_tradition_1_desc')}</li><li><strong>${t('district_tradition_2_name')}</strong> — ${t('district_tradition_2_desc')}</li><li><strong>${t('district_tradition_3_name')}</strong> — ${t('district_tradition_3_desc')}</li><li><strong>${t('district_tradition_4_name')}</strong> — ${t('district_tradition_4_desc')}</li><li><strong>${t('district_tradition_5_name')}</strong> — ${t('district_tradition_5_desc')}</li></ul></div>
            <div class="info-block"><h3>${t('district_famous_title')}</h3><ul><li><strong>${t('district_famous1')}</strong></li><li><strong>${t('district_famous2')}</strong></li><li><strong>${t('district_famous3')}</strong></li><li><strong>${t('district_famous4')}</strong></li><li><strong>${t('district_famous5')}</strong></li></ul></div>
            <div class="info-block"><h3>${t('district_population_title')}</h3><p>${t('district_population_text')}</p></div>
        </div>
    `;
    document.getElementById('main-content').innerHTML = html;
}

// ========== СТРАНИЦА "ДОСТОПРИМЕЧАТЕЛЬНОСТИ" ==========
function renderAttractionsPage() {
    const attractions = [
        { name: t('attr_lena_pillars'), desc: t('attr_lena_pillars_desc'), img: "https://ethnomir.ru/upload/medialibrary/dd9/lenskie_stolby_1140.jpg", page: 'attr-lena-pillars' },
        { name: t('attr_buluus'), desc: t('attr_buluus_desc'), img: "https://cs11.pikabu.ru/video/2020/05/31/3/og_og_159089683834995975.jpg", page: 'attr-buluus' },
        { name: t('attr_zoo'), desc: t('attr_zoo_desc'), img: "https://ysia.ru/wp-content/uploads/2021/11/zoopark.jpg", page: 'attr-zoo' },
        { name: t('attr_kuruluur'), desc: t('attr_kuruluur_desc'), img: "https://cdn.culture.ru/images/ff165c5e-52f9-5847-82fd-60dd1e1b2cae", page: 'attr-kuruluur' },
        { name: t('attr_tukulans'), desc: t('attr_tukulans_desc'), img: "https://media.s7cdn.online/api/v1/img/resize/1072/*/webp/media.s7cdn.online/S7PCabinService/media/ccf91685-43fc-44f1-90bc-e982e2d61a57?ns=s7Media&v=1&iopts=q:75", page: 'attr-tukulans' },
        { name: t('attr_kullaty'), desc: t('attr_kullaty_desc'), img: "https://ysia.ru/wp-content/uploads/2020/06/Bez-nazvaniya-121-e1591600371753.jpg", page: 'attr-kullaty' },
        { name: t('attr_mammoth'), desc: t('attr_mammoth_desc'), img: "https://n1s1.hsmedia.ru/3f/dc/0b/3fdc0b2fa151dea1fac6607df0028054/656x437_1_8a1439adb4f3316a698d5763de83c271@3000x1994_0xgZTNhw9R_3212887518213499840.jpg.webp", page: 'attr-mammoth' }
    ];
    let cardsHtml = '';
    for (let item of attractions) {
        cardsHtml += `<div class="card" data-page="${item.page}" style="cursor:pointer;"><img src="${item.img}" alt="${item.name}" class="card-img"><div class="card-content"><h3 class="card-title">${item.name}</h3><p class="card-text">${item.desc}</p></div></div>`;
    }
    const html = `<div class="page-container"><h1 class="page-title">${t('attractions_title')}</h1><p class="page-description">${t('attractions_subtitle')}</p><div class="cards-grid">${cardsHtml}</div></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelectorAll('.card[data-page]').forEach(card => {
        card.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            if (page) navigateTo(page);
        });
    });
}

// ========== СТРАНИЦЫ ДОСТОПРИМЕЧАТЕЛЬНОСТЕЙ ==========
function renderAttrLenaPillarsPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('attr_lena_pillars')}</h1><div class="attraction-gallery"><img src="https://ethnomir.ru/upload/medialibrary/dd9/lenskie_stolby_1140.jpg" class="gallery-main-img"><div class="gallery-thumbs"><img src="https://www.mnr.gov.ru/upload/iblock/7f8/31do3ppb24drmycvnbdm4mcnq73f2xd3/1.%20Фото%20Ленских%20столбов.JPG"><img src="https://avatars.mds.yandex.net/i?id=bdb3ab582f73e20f650187990243f7de_l-5299402-images-thumbs&n=13"></div></div><div class="info-block"><h3>📝 Описание</h3><p>Ленские столбы — величественные скалы высотой до 300 метров, протянувшиеся на 40 км вдоль берега реки Лены. Возраст — 540–560 млн лет. В 2012 году включены в список Всемирного наследия ЮНЕСКО.</p></div><div class="info-block"><h3>📍 Адрес</h3><p>Хангаласский улус, природный парк «Ленские столбы». Координаты: 61°06′ с.ш. 127°21′ в.д.</p></div><div class="info-block"><h3>🚗 Как добраться</h3><p>Из Якутска до Покровска (85 км, 1,5 часа). Далее на катере вверх по Лене (60 км). Зимой — по зимнику.</p></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">← Назад</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelectorAll('.gallery-thumbs img').forEach(t => t.addEventListener('click', function(){ document.querySelector('.gallery-main-img').src = this.src; }));
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('attractions'));
}

function renderAttrBuluusPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('attr_buluus')}</h1><div class="attraction-gallery"><img src="https://cs11.pikabu.ru/video/2020/05/31/3/og_og_159089683834995975.jpg" class="gallery-main-img"></div><div class="info-block"><h3>📝 Описание</h3><p>Булуус — массив подземного льда, который не тает даже летом. Температура льда не поднимается выше −4°C. Священное место местных жителей.</p></div><div class="info-block"><h3>📍 Адрес</h3><p>Хангаласский улус, 20 км от села Октемцы. Координаты: 61°20′ с.ш. 129°04′ в.д.</p></div><div class="info-block"><h3>🚗 Как добраться</h3><p>Из Якутска до Октемцы (60 км, 1 час), далее 20 км по просёлочной дороге. Лучше на внедорожнике.</p></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">← Назад</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('attractions'));
}

function renderAttrZooPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('attr_zoo')}</h1><div class="attraction-gallery"><img src="https://ysia.ru/wp-content/uploads/2021/11/zoopark.jpg" class="gallery-main-img"></div><div class="info-block"><h3>📝 Описание</h3><p>Единственный в мире зоопарк в условиях вечной мерзлоты. Более 150 видов: белый медведь, амурский тигр, снежный барс. Создан в 2001 году.</p></div><div class="info-block"><h3>📍 Адрес</h3><p>Покровский тракт, 50-й км. Координаты: 61°40′ с.ш. 129°21′ в.д.</p></div><div class="info-block"><h3>🚗 Как добраться</h3><p>Из Якутска 50 км (40–50 минут). Автобусы до остановки «Зоопарк».</p></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">← Назад</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('attractions'));
}

function renderAttrKuruluurPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('attr_kuruluur')}</h1><div class="attraction-gallery"><img src="https://cdn.culture.ru/images/ff165c5e-52f9-5847-82fd-60dd1e1b2cae" class="gallery-main-img"></div><div class="info-block"><h3>📝 Описание</h3><p>Живописный каскад водопадов на реке Менда. Природные ванны для купания. Окружён тайгой.</p></div><div class="info-block"><h3>📍 Адрес</h3><p>Река Менда, правобережье Лены. Координаты: 61°19′ с.ш. 129°33′ в.д.</p></div><div class="info-block"><h3>🚗 Как добраться</h3><p>Из Якутска 110 км (2 часа). Нужен внедорожник. Есть организованные туры.</p></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">← Назад</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('attractions'));
}

function renderAttrTukulansPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('attr_tukulans')}</h1><div class="attraction-gallery"><img src="https://media.s7cdn.online/api/v1/img/resize/1072/*/webp/media.s7cdn.online/S7PCabinService/media/ccf91685-43fc-44f1-90bc-e982e2d61a57?ns=s7Media&v=1&iopts=q:75" class="gallery-main-img"></div><div class="info-block"><h3>📝 Описание</h3><p>Песчаные дюны среди тайги — остатки древней пустыни (20–15 тыс. лет). Высота до 40 м. «Поющие пески».</p></div><div class="info-block"><h3>📍 Адрес</h3><p>Левый берег Лены, устье реки Буотама. Координаты: 61°14′ с.ш. 128°37′ в.д.</p></div><div class="info-block"><h3>🚗 Как добраться</h3><p>До Покровска (85 км), далее катером 40 км. Зимой по зимнику.</p></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">← Назад</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('attractions'));
}

function renderAttrKullatyPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('attr_kullaty')}</h1><div class="attraction-gallery"><img src="https://ysia.ru/wp-content/uploads/2020/06/Bez-nazvaniya-121-e1591600371753.jpg" class="gallery-main-img"></div><div class="info-block"><h3>📝 Описание</h3><p>Историческое место — стоянка предков хангаласских якутов. Родина Тыгын Дархана. Проводятся обряды и реконструкции.</p></div><div class="info-block"><h3>📍 Адрес</h3><p>Вблизи села Октемцы. Координаты: 61°28′ с.ш. 129°10′ в.д.</p></div><div class="info-block"><h3>🚗 Как добраться</h3><p>Из Якутска до Октемцы (60 км, 1 час), далее 3–5 км пешком или на авто.</p></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">← Назад</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('attractions'));
}

function renderAttrMammothPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('attr_mammoth')}</h1><div class="attraction-gallery"><img src="https://n1s1.hsmedia.ru/3f/dc/0b/3fdc0b2fa151dea1fac6607df0028054/656x437_1_8a1439adb4f3316a698d5763de83c271@3000x1994_0xgZTNhw9R_3212887518213499840.jpg.webp" class="gallery-main-img"></div><div class="info-block"><h3>📝 Описание</h3><p>Кладбище мамонта — уникальное палеонтологическое местонахождение останков мамонтовой фауны, расположенное недалеко от села Ой Хангаласского улуса. Здесь были обнаружены многочисленные кости, бивни и зубы мамонтов, шерстистых носорогов и других животных ледникового периода.</p></div><div class="info-block"><h3>📍 Адрес</h3><p>Хангаласский улус, окрестности села Ой. Координаты: 61°32′ с.ш. 129°11′ в.д.</p></div><div class="info-block"><h3>🚗 Как добраться</h3><p>Из Якутска до Покровска (85 км), далее 12 км до села Ой. От села Ой — 3 км по просёлочной дороге.</p></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">← Назад</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('attractions'));
}

// ========== СТРАНИЦА "ТУРЫ" ==========
function renderToursPage() {
    const bases = [
        { name: t('tour_lena_name'), desc: t('tour_lena_desc'), img: "https://avatars.mds.yandex.net/i?id=0e27f3e09871c2045e0b2ca3a67b5277_sr-16712412-images-thumbs&n=13", page: 'lena-tour' },
        { name: t('tour_inyakutia_name'), desc: t('tour_inyakutia_desc'), img: "https://sun9-50.userapi.com/impg/KHsvNlu2lF0YbyIdIbemUn4MPfj30Ej6MrYspw/7mvB12D1I3U.jpg?size=1280x1263&quality=95&sign=290e55253073c68b17696970e68a54cd&type=album", page: 'inyakutia' },
    ];
    let cardsHtml = '';
    for (let item of bases) {
        cardsHtml += `<div class="card" data-page="${item.page ? item.page : ''}"><img src="${item.img}" alt="${item.name}" class="card-img"><div class="card-content"><h3 class="card-title">${item.name}</h3><p class="card-text">${item.desc}</p></div></div>`;
    }
    const html = `<div class="page-container"><h1 class="page-title">${t('tours_title')}</h1><p class="page-description">${t('tours_subtitle')}</p><div class="cards-grid">${cardsHtml}</div></div>`;
    document.getElementById('main-content').innerHTML = html;
    document.querySelectorAll('.card[data-page]').forEach(card => {
        card.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            if (page) navigateTo(page);
        });
    });
}

// ========== СТРАНИЦА "ЛЕНА ТУР" ==========
function renderLenaTourPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('lena_tour_title')}</h1><p class="page-description">${t('lena_tour_subtitle')}</p><div class="info-block" style="margin-bottom:1.5rem;"><h3>📞 Контакты</h3><p><strong>Телефон:</strong> +7 (924) 177-38-08</p><p><strong>Электронная почта:</strong> lenatour@internet.ru</p><p><strong>Сайт:</strong> lena-tour-yakutia.ru</p></div><div class="tab-headers"><div class="tab-header active" data-tab="tab-lena-1">${t('tab_deer')}</div><div class="tab-header" data-tab="tab-lena-2">${t('tab_sinsk')}</div><div class="tab-header" data-tab="tab-lena-3">${t('tab_winter_lena')}</div><div class="tab-header" data-tab="tab-lena-4">${t('tab_khandyga')}</div></div><div class="tab-contents"><div class="tab-content active" id="tab-lena-1"><div class="tour-detail"><img src="https://welcome.mosreg.ru/cache/thumbs/thumb_1280__539788429.jpg" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_deer')}</h3><p>${t('tour_deer_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_deer_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_deer_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_deer_transport')}</li><li><strong>${t('tour_food')}:</strong> ${t('tour_deer_food')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_deer_price')}</p></div></div></div><div class="tab-content" id="tab-lena-2"><div class="tour-detail"><img src="https://powerofterritory.ru/images_event/12969/yakutia-sinskie-pillars-v1-1-1.jpg" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_sinsk')}</h3><p>${t('tour_sinsk_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_sinsk_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_sinsk_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_sinsk_transport')}</li><li><strong>${t('tour_food')}:</strong> ${t('tour_sinsk_food')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_sinsk_price')}</p></div></div></div><div class="tab-content" id="tab-lena-3"><div class="tour-detail"><img src="https://sakhaday.ru/wp-content/uploads/2024/04/xLUe1Qgn8Hj.jpg.pagespeed.ic.8vQ6RTKHIy.jpg" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_winter_lena')}</h3><p>${t('tour_winter_lena_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_winter_lena_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_winter_lena_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_winter_lena_transport')}</li><li><strong>${t('tour_food')}:</strong> ${t('tour_winter_lena_food')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_winter_lena_price')}</p></div></div></div><div class="tab-content" id="tab-lena-4"><div class="tour-detail"><img src="https://ic.pics.livejournal.com/odynokiy/14027220/142454/142454_original.jpg" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_khandyga')}</h3><p>${t('tour_khandyga_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_khandyga_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_khandyga_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_khandyga_transport')}</li><li><strong>${t('tour_food')}:</strong> ${t('tour_khandyga_food')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_khandyga_price')}</p></div></div></div></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">${t('back_btn')}</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    const tabHeaders = document.querySelectorAll('.tab-header');
    const tabContents = document.querySelectorAll('.tab-content');
    tabHeaders.forEach(header => header.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        tabHeaders.forEach(h => h.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    }));
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('tours'));
}

// ========== СТРАНИЦА "инЯкутия" ==========
function renderInYakutiaPage() {
    const html = `<div class="page-container"><h1 class="page-title">${t('inyakutia_title')}</h1><p class="page-description">${t('inyakutia_subtitle')}</p><div class="info-block" style="margin-bottom:1.5rem;"><h3>📞 Контакты</h3><p><strong>Телефоны:</strong> +7 (914) 273-59-00, +7 (914) 274-88-33</p><p><strong>Электронная почта:</strong> go@inyakutia.ru</p><p><strong>Официальный сайт:</strong> www.inyakutia.ru, www.inyakutia.com</p></div><div class="tab-headers"><div class="tab-header active" data-tab="tab-inya-1">${t('tab_indigirka')}</div><div class="tab-header" data-tab="tab-inya-2">${t('tab_oymyakon')}</div><div class="tab-header" data-tab="tab-inya-3">${t('tab_lena_raft')}</div><div class="tab-header" data-tab="tab-inya-4">${t('tab_sinyaya')}</div></div><div class="tab-contents"><div class="tab-content active" id="tab-inya-1"><div class="tour-detail"><img src="https://турыроссии.рф/upload/webp_cache/o0g11jouribd6o44y04wzqk94zkz834x_1600x900_2.webp" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_indigirka')}</h3><p>${t('tour_indigirka_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_indigirka_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_indigirka_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_indigirka_transport')}</li><li><strong>${t('tour_accommodation')}:</strong> ${t('tour_indigirka_accommodation')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_indigirka_price')}</p></div></div></div><div class="tab-content" id="tab-inya-2"><div class="tour-detail"><img src="https://avatars.mds.yandex.net/i?id=4b9364020f31bdaa20785971181b4e29_l-5648447-images-thumbs&n=13" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_oymyakon')}</h3><p>${t('tour_oymyakon_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_oymyakon_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_oymyakon_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_oymyakon_transport')}</li><li><strong>${t('tour_accommodation')}:</strong> ${t('tour_oymyakon_accommodation')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_oymyakon_price')}</p></div></div></div><div class="tab-content" id="tab-inya-3"><div class="tour-detail"><img src="https://s0.rbk.ru/v6_top_pics/media/img/5/35/347446216715355.webp" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_lena_raft')}</h3><p>${t('tour_lena_raft_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_lena_raft_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_lena_raft_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_lena_raft_transport')}</li><li><strong>${t('tour_food')}:</strong> ${t('tour_lena_raft_food')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_lena_raft_price')}</p></div></div></div><div class="tab-content" id="tab-inya-4"><div class="tour-detail"><img src="https://avatars.mds.yandex.net/i?id=5370872e65adf57d155bc9ea19d0102b_l-5233368-images-thumbs&n=13" class="tour-detail-img"><div class="tour-detail-info"><h3>${t('tab_sinyaya')}</h3><p>${t('tour_sinyaya_desc')}</p><ul><li><strong>${t('tour_duration')}:</strong> ${t('tour_sinyaya_duration')}</li><li><strong>${t('tour_season')}:</strong> ${t('tour_sinyaya_season')}</li><li><strong>${t('tour_transport')}:</strong> ${t('tour_sinyaya_transport')}</li><li><strong>${t('tour_food')}:</strong> ${t('tour_sinyaya_food')}</li></ul><p class="tour-price"><strong>💰 ${t('tour_price')}:</strong> ${t('tour_sinyaya_price')}</p></div></div></div></div><button class="back-btn" style="margin-top:2rem;padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;border-radius:5px;">${t('back_btn')}</button></div>`;
    document.getElementById('main-content').innerHTML = html;
    const tabHeaders = document.querySelectorAll('.tab-header');
    const tabContents = document.querySelectorAll('.tab-content');
    tabHeaders.forEach(header => header.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        tabHeaders.forEach(h => h.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    }));
    document.querySelector('.back-btn').addEventListener('click', () => navigateTo('tours'));
}

// ========== СТРАНИЦА "ГДЕ ОСТАНОВИТЬСЯ" ==========
function renderStayPage() {
    const hotels = [
        { name: t('stay_naraada'), desc: t('stay_naraada_desc'), price: t('stay_naraada_price'), img: "https://avatars.mds.yandex.net/i?id=e7e99b811f99e6a29d134e958e72583e_l-5362606-images-thumbs&n=13" },
        { name: t('stay_lena_pillars'), desc: t('stay_lena_pillars_desc'), price: t('stay_lena_pillars_price'), img: "https://cdn.worldota.net/t/1024x768/extranet/33/a5/33a59831f49facfb6a8ef79f5583b4c627d5c1a2.jpeg" },
    ];
    let cardsHtml = '';
    for (let item of hotels) {
        cardsHtml += `<div class="card"><img src="${item.img}" alt="${item.name}" class="card-img"><div class="card-content"><h3 class="card-title">${item.name}</h3><p class="card-text">${item.desc}</p><p style="color:#c28a5c;font-weight:600;margin-top:0.8rem;">💰 ${item.price}</p></div></div>`;
    }
    document.getElementById('main-content').innerHTML = `<div class="page-container"><h1 class="page-title">${t('stay_title')}</h1><p class="page-description">${t('stay_subtitle')}</p><div class="cards-grid">${cardsHtml}</div></div>`;
}

// ========== СТРАНИЦА "ГДЕ ПОЕСТЬ" ==========
function renderEatPage() {
    const places = [
        { name: t('eat_orto_doidu'), desc: t('eat_orto_doidu_desc'), cuisine: t('eat_cuisine_author'), img: "https://profdiscount.com/uploads/images/partners/galleries/2022-12-11/Yn7gFbgkfCfaLAn7SgONRjzEoPjVHDCx8oZ7Cp51.jpg" },
        { name: t('eat_raimuss'), desc: t('eat_raimuss_desc'), cuisine: t('eat_cuisine_confectionery'), img: "https://i.oneme.ru/i?r=BTE2sh_eZW7g8kugOdIm2NotbJC5Xi5WGfOP22tzvP2kHv9I1bGB1FS2a7JFYyjEkug" },
        { name: t('eat_ramen'), desc: t('eat_ramen_desc'), cuisine: t('eat_cuisine_korean'), img: "https://sun9-59.userapi.com/s/v1/ig2/JnH806wX52E4hXRDZg1nj5W0fPFI0vkjCCI-dTg83VqxJlCJSvAjiB48LAbRp8qabw08W4LqTv7-T7ZQMyIbQWPr.jpg?quality=95&as=32x24,48x36,72x54,108x81,160x120,240x180,360x270,480x360,540x405,640x480,720x540,1080x810,1280x960,1440x1080,2560x1920&from=bu&u=QSY5fI7eJ6WoCLo5xd0QAb8-9HlMjcpUX_0FtMMUav0&cs=2560x0" },
    ];
    let cardsHtml = '';
    for (let item of places) {
        cardsHtml += `<div class="card"><img src="${item.img}" alt="${item.name}" class="card-img"><div class="card-content"><h3 class="card-title">${item.name}</h3><p class="card-text">${item.desc}</p><p style="color:#c28a5c;font-weight:500;margin-top:0.8rem;">🍴 ${item.cuisine}</p></div></div>`;
    }
    document.getElementById('main-content').innerHTML = `<div class="page-container"><h1 class="page-title">${t('eat_title')}</h1><p class="page-description">${t('eat_subtitle')}</p><div class="cards-grid">${cardsHtml}</div></div>`;
}

// ========== СТРАНИЦА "ЧТО ПОСМОТРЕТЬ" (с музеями) ==========
function renderSeePage() {
    const places = [
        { name: "Краеведческий музей г. Покровска", desc: "Богатая коллекция экспонатов: от древних окаменелостей до современного искусства.", type: "Музей", img: "https://cdn.culture.ru/images/eab52766-11dc-5efb-ab51-b825e6bb5f11" },
        { name: "Природный парк «Ленские столбы»", desc: "Прогулки по экологическим тропам, смотровые площадки, музей под открытым небом. Внесён в список ЮНЕСКО.", type: "Природный парк", img: "https://www.mnr.gov.ru/upload/iblock/7f8/31do3ppb24drmycvnbdm4mcnq73f2xd3/1.%20Фото%20Ленских%20столбов.JPG" },
        { name: "Этнографический комплекс «Орто дойду»", desc: "На территории есть банкетный зал в национальном стиле, тёплые домики, ледовая горка, катание на ватрушках и снегоходах.", type: "Этно-парк", img: "https://goru.travel/storage/app/uploads/public/5ac/33d/e2b/5ac33de2b9d8b315736742.jpg" },
        { name: "Дом-музей Серго Орджоникидзе", desc: "Выдающийся государственный деятель, внёсший значительный вклад в историю Якутии и страны.", type: "Музей", img: "https://static.mk.ru/upload/entities/2025/06/27/10/articles/detailPicture/74/1d/51/4e/d9a4ee2f2d050e15199518a04d52a7ea.jpg" },
        { name: "Водопад Еланка", desc: "Природное явление в Республике Саха (Якутия), расположенное в посёлке Еланка Хангаласского района.", type: "Водопад", img: "https://avatars.mds.yandex.net/i?id=3cfd6e2342f774c693f618d6caa4033d_l-7570549-images-thumbs&n=13" },
        { name: "Дом-музей М.Е. Николаева", desc: "Посвящён первому президенту Республики Саха (Якутия), уроженцу Хангаласского улуса.", type: "Музей", img: "https://nikolaevcentre.ru/uploads/news/img/middle/1758926977_68d7188103581.jpeg" },
        { name: "Краеведческий музей с. Октемцы", desc: "Школьный музей с экспозицией по истории наслега.", type: "Музей", img: "https://avatars.mds.yandex.net/i?id=fce162f45b3c1bfc51df9462e8a329cea74e59a3-8365662-images-thumbs&n=13&n=13&w=345&h=230" },
        { name: "Краеведческий музей с. Улахан-Ан", desc: "Сельский музей истории и культуры.", type: "Музей", img: "https://ysia.ru/wp-content/uploads/2022/10/10d18276-7d25-4402-9188-5a7756fbea08.jpg" },
        { name: "Литературный музей С.П. Данилова", desc: "Посвящён народному писателю Якутии Софрону Петровичу Данилову.", type: "Музей", img: "https://avatars.mds.yandex.net/i?id=95eca4734f49e4e7aba9ca9647c442e57205efcd-5248728-images-thumbs&n=13&n=13&w=345&h=230" },
    ];
    let cardsHtml = '';
    for (let item of places) {
        cardsHtml += `<div class="card"><img src="${item.img}" alt="${item.name}" class="card-img"><div class="card-content"><h3 class="card-title">${item.name}</h3><p class="card-text">${item.desc}</p><p style="color:#c28a5c;font-weight:500;margin-top:0.8rem;">🏷️ ${item.type}</p></div></div>`;
    }
    document.getElementById('main-content').innerHTML = `<div class="page-container"><h1 class="page-title">${t('see_title')}</h1><p class="page-description">${t('see_subtitle')}</p><div class="cards-grid">${cardsHtml}</div></div>`;
}

// ========== СТРАНИЦА "КАРТА" ==========
function renderMapPage() {
    document.getElementById('main-content').innerHTML = `<div class="page-container"><h1 class="page-title">${t('map_title')}</h1><p class="page-description">${t('map_subtitle')}</p><div id="map" style="width:100%;height:500px;border-radius:10px;margin-bottom:20px;"></div><div class="info-block"><h3>${t('map_key_points_title')}</h3><ul><li><strong>${t('map_point_center')}</strong> — ${t('map_point_center_desc')}</li><li><strong>🏛️ ${t('map_point_lena')}</strong> — ${t('map_point_lena_desc')}</li><li><strong>🏜️ ${t('map_point_tukulans')}</strong> — ${t('map_point_tukulans_desc')}</li><li><strong>🧊 ${t('map_point_buluus')}</strong> — ${t('map_point_buluus_desc')}</li><li><strong>🦁 ${t('map_point_zoo')}</strong> — ${t('map_point_zoo_desc')}</li><li><strong>💧 ${t('map_point_kuruluur')}</strong> — ${t('map_point_kuruluur_desc')}</li></ul></div><div class="info-block"><h3>${t('map_how_to_get_title')}</h3><p>${t('map_how_to_get_text')}</p></div></div>`;
    initMap();
}

function initMap() {
    const map = L.map('map').setView([61.3, 128.5], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map);
    const landmarks = [
        { name: t('map_marker_pokrovsk'), coords: [61.4842, 129.1467], desc: t('map_marker_pokrovsk_desc'), icon: '🏙️' },
        { name: t('map_marker_lena'), coords: [61.1069, 127.3617], desc: t('map_marker_lena_desc'), icon: '🏛️' },
        { name: t('map_marker_tukulans'), coords: [61.240282, 128.62152], desc: t('map_marker_tukulans_desc'), icon: '🏜️' },
        { name: t('map_marker_buluus'), coords: [61.3378, 129.0686], desc: t('map_marker_buluus_desc'), icon: '🧊' },
        { name: t('map_marker_zoo'), coords: [61.6794, 129.3519], desc: t('map_marker_zoo_desc'), icon: '🦁' },
        { name: t('map_marker_kuruluur'), coords: [61.3200, 129.5500], desc: t('map_marker_kuruluur_desc'), icon: '💧' }
    ];
    landmarks.forEach(place => {
        const customIcon = L.divIcon({ html: `<div style="font-size:30px;text-align:center;line-height:1;">${place.icon}</div>`, className: 'custom-marker', iconSize: [40, 40], iconAnchor: [20, 40], popupAnchor: [0, -40] });
        L.marker(place.coords, { icon: customIcon }).addTo(map).bindPopup(`<div style="text-align:center;"><strong style="font-size:16px;">${place.icon} ${place.name}</strong><br><span style="font-size:13px;color:#555;">${place.desc}</span></div>`);
    });
    L.circle([61.3, 128.5], { color: '#c28a5c', fillColor: '#c28a5c', fillOpacity: 0.05, radius: 150000 }).addTo(map);
}

// ========== СТРАНИЦА "КОНТАКТЫ" ==========
function renderContactsPage() {
    document.getElementById('main-content').innerHTML = `<div class="page-container"><h1 class="page-title">${t('contacts_title')}</h1><p class="page-description">${t('contacts_subtitle')}</p><div class="contact-table"><div class="contact-row"><div class="contact-label">📞 ${t('contacts_phone_label')}:</div><div class="contact-value">+7 (914) 104-46-46</div></div><div class="contact-row"><div class="contact-label">📠 ${t('contacts_fax_label')}:</div><div class="contact-value">+7 (914) 104-46-46</div></div><div class="contact-row"><div class="contact-label">✉️ ${t('contacts_email_label')}:</div><div class="contact-value">lenatour@internet.ru</div></div><div class="contact-row"><div class="contact-label">🌐 ${t('contacts_web_label')}:</div><div class="contact-value">www.lena-tour-yakutia.ru</div></div><div class="contact-row"><div class="contact-label">📍 ${t('contacts_address_label')}:</div><div class="contact-value">${t('contacts_address_value')}</div></div><div class="contact-row"><div class="contact-label">🕒 ${t('contacts_hours_label')}:</div><div class="contact-value">${t('contacts_hours_value')}</div></div></div><div class="info-block" style="margin-top:1.5rem;"><h3>📱 ${t('contacts_social_title')}</h3><p>📘 Instagram: @lenatour_ykt</p><p>📖 Telegram: t.me/lenatour</p><p>📌 ВКонтакте: vk.com/lenatour</p></div><div class="info-block"><h3>👥 ${t('contacts_center_title')}</h3><p>${t('contacts_center_text')}</p><p style="margin-top:1rem;"><strong>${t('contacts_hotline')}:</strong> +7 (914) 104-46-46 (${t('contacts_24h')})</p></div><div class="map-placeholder"><p>🏢 <strong>${t('contacts_how_to_find')}</strong></p><p>${t('contacts_how_to_find_text')}</p></div></div>`;
}

// ========== НАВИГАЦИЯ ==========
function navigateTo(pageId) {
    const page = pagesData[pageId];
    if (page && page.render) {
        page.render();
        const navBtns = document.querySelectorAll('.nav-btn');
        navBtns.forEach(btn => {
            const btnPage = btn.getAttribute('data-page');
            btn.classList.toggle('active', btnPage === pageId);
        });
        updateNavigation();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const navLinks = document.getElementById('navLinks');
        if (navLinks && navLinks.classList.contains('show')) navLinks.classList.remove('show');
    }
}

// ========== ОБРАБОТЧИКИ СОБЫТИЙ ==========
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-page')));
    });
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));
    navigateTo('home');
});

// ========== ПЕРЕВОДЫ ==========
const translations = {
    'nav_home': { ru: 'Главная', en: 'Home', sah: 'Сүрүн' },
    'nav_district': { ru: 'О районе', en: 'About District', sah: 'Улуус туһунан' },
    'nav_attractions': { ru: 'Достопримечательности', en: 'Attractions', sah: 'Кэрэхсэбиллээх сирдэр' },
    'nav_tours': { ru: 'Туры', en: 'Tours', sah: 'Турдар' },
    'nav_stay': { ru: 'Где остановиться', en: 'Where to Stay', sah: 'Ханна тохтуурга' },
    'nav_eat': { ru: 'Где поесть', en: 'Where to Eat', sah: 'Ханна аһыырга' },
    'nav_see': { ru: 'Что посмотреть', en: 'What to See', sah: 'Тугу көрөргө' },
    'nav_map': { ru: 'Карта', en: 'Map', sah: 'Каарта' },
    'nav_contacts': { ru: 'Контакты', en: 'Contacts', sah: 'Билсэр сирдэр' },
    'home_welcome': { ru: 'Добро пожаловать в Хангаласский улус!', en: 'Welcome to Khangalassky District!', sah: 'Хаҥалас улууһугар ньиргиччи биэрэбит!' },
        'home_desc1': { ru: 'Хангаласский улус — живописный уголок Якутии на берегах великой реки Лены. Здесь возвышаются знаменитые Ленские столбы, внесённые в список ЮНЕСКО, шумят водопады, поют песчаные дюны Тукуланов, а древние ледники не тают даже летом. Это родина выдающихся людей, земля с богатой историей, самобытной культурой народа саха и уникальной природой, где каждый найдёт своё приключение.', en: 'Khangalassky District is a picturesque corner of Yakutia on the banks of the great Lena River. Here rise the famous Lena Pillars, included in the UNESCO list, waterfalls roar, the sand dunes of Tukulans sing, and ancient glaciers do not melt even in summer. This is the birthplace of outstanding people, a land with a rich history, original culture of the Sakha people and unique nature, where everyone will find their own adventure.', sah: 'Хаҥалас улууһа — улуу Өлүөнэ өрүс кытылыгар турар Саха сирин кэрэ муннуга. Манна ЮНЕСКО испииһэгэр киирбит аатырбыт Өлүөнэ очуостара үрдүктүк халыйаллар, күрүлгэннэр тыаһыыллар, Тукулаан кумахтара ыллыыллар, былыргы муустар сайын да ууллубаттар. Бу биллиилээх дьон төрөөбүт сирэ, баай устуоруйалаах, саха норуотун төрүт култууралаах уонна ураты айылҕалаах сир, манна хас биирдии киһи бэйэтин сырыыталарын булуо.' },
    'home_desc2': { ru: 'Образован в 1930 году.', en: 'Formed in 1930.', sah: '1930 сыллаахха тэриллибитэ.' },
    'district_title': { ru: 'О Хангаласском районе', en: 'About District', sah: 'Улуус туһунан' },
    'district_subtitle': { ru: 'Земля с богатейшей историей', en: 'Land with history', sah: 'Баай устуоруйалаах сир' },
    'district_geo_title': { ru: '🏞️ Географическое положение', en: '🏞️ Location', sah: '🏞️ География' },
    'district_geo_text': { ru: 'Расположен в центральной части Якутии.', en: 'Located in central Yakutia.', sah: 'Саха сирин киин өттүгэр баар.' },
    'district_climate_title': { ru: '🌡️ Климат', en: '🌡️ Climate', sah: '🌡️ Климат' },
    'district_climate_text': { ru: 'Резко континентальный.', en: 'Sharply continental.', sah: 'Тосту континентальнай.' },
    'district_climate_temp_jan': { ru: 'Средняя t января', en: 'Avg Jan', sah: 'Тохсунньу орто t' },
    'district_climate_temp_jan_value': { ru: '−45°C', en: '−45°C', sah: '−45°C' },
    'district_climate_temp_jul': { ru: 'Средняя t июля', en: 'Avg Jul', sah: 'От ыйын орто t' },
    'district_climate_temp_jul_value': { ru: '+20°C до +30°C', en: '+20°C to +30°C', sah: '+20°C – +30°C' },
    'district_climate_annual': { ru: 'Осадков в год', en: 'Precipitation', sah: 'Сөҥүү' },
    'district_climate_annual_value': { ru: '200–250 мм', en: '200–250 mm', sah: '200–250 мм' },
    'district_climate_record_low': { ru: 'Абс. минимум', en: 'Record low', sah: 'Абс. минимум' },
    'district_climate_record_low_value': { ru: '−63°C', en: '−63°C', sah: '−63°C' },
    'district_climate_record_high': { ru: 'Абс. максимум', en: 'Record high', sah: 'Абс. максимум' },
    'district_climate_record_high_value': { ru: '+37°C', en: '+37°C', sah: '+37°C' },
    'district_transport_title': { ru: '🚌 Транспорт', en: '🚌 Transport', sah: '🚌 Транспорт' },
    'district_transport_text': { ru: 'Развитая инфраструктура.', en: 'Developed infrastructure.', sah: 'Сайдыылаах.' },
    'district_transport_road': { ru: 'Автодороги', en: 'Roads', sah: 'Суоллар' },
    'district_transport_road_value': { ru: 'Федеральная трасса «Лена».', en: 'Federal highway "Lena".', sah: '«Лена» трасса.' },
    'district_transport_river': { ru: 'Речной транспорт', en: 'River', sah: 'Өрүс' },
    'district_transport_river_value': { ru: 'Река Лена, паромы.', en: 'Lena River, ferries.', sah: 'Өлүөнэ, паромнар.' },
    'district_transport_air': { ru: 'Воздушное', en: 'Air', sah: 'Салгун' },
    'district_transport_air_value': { ru: 'Аэропорт Якутск (85 км).', en: 'Yakutsk Airport (85 km).', sah: 'Дьокуускай (85 км).' },
    'district_transport_bus': { ru: 'Автобусы', en: 'Buses', sah: 'Автобустар' },
    'district_transport_bus_value': { ru: 'Рейсы каждые 30–60 мин.', en: 'Every 30–60 min.', sah: '30–60 мүн аайы.' },
    'district_history_title': { ru: '📜 История', en: '📜 History', sah: '📜 Устуоруйа' },
    'district_history_text': { ru: 'Образован 10 февраля 1930 года.', en: 'Formed Feb 10, 1930.', sah: '1930 сыл олунньу 10 күнүгэр.' },
    'district_person1': { ru: 'М.Е. Николаев', en: 'M. Nikolaev', sah: 'М.Е. Николаев' },
    'district_person2': { ru: 'С.П. Данилов', en: 'S. Danilov', sah: 'С.П. Данилов' },
    'district_person3': { ru: 'Г.В. Ксенофонтов', en: 'G. Ksenofontov', sah: 'Г.В. Ксенофонтов' },
    'district_person4': { ru: 'Тыгын Дархан', en: 'Tygyn Darkhan', sah: 'Тыгын Дархан' },
    'district_famous_title': { ru: '✨ Чем славится', en: '✨ Famous for', sah: '✨ Туоҕунан биллэр' },
    'district_famous1': { ru: 'Ленские столбы (ЮНЕСКО)', en: 'Lena Pillars (UNESCO)', sah: 'Өлүөнэ очуостара' },
    'district_famous2': { ru: 'Зоопарк Орто Дойду', en: 'Orto Doidu Zoo', sah: 'Орто Дойду' },
    'district_famous3': { ru: 'Ледник Булуус', en: 'Buluus Glacier', sah: 'Булуус' },
    'district_famous4': { ru: 'Водопад Курулуур', en: 'Kuruluur', sah: 'Курулуур' },
    'district_famous5': { ru: 'Тукуланы', en: 'Tukulans', sah: 'Тукулааннар' },
    'district_population_title': { ru: '👥 Население', en: '👥 Population', sah: '👥 Нэһилиэнньэ' },
    'district_population_text': { ru: 'Около 35 тыс. человек.', en: 'About 35 thousand.', sah: '35 тыһ. киһи.' },
    'district_traditions_title': { ru: '🛷 Традиционные занятия', en: '🛷 Traditions', sah: '🛷 Үгэс дьарыктар' },
    'district_traditions_text': { ru: 'Коневодство, скотоводство.', en: 'Horse breeding, cattle.', sah: 'Сылгы, сүөһү.' },
    'district_tradition_1_name': { ru: 'Коневодство', en: 'Horse Breeding', sah: 'Сылгы' },
    'district_tradition_1_desc': { ru: 'Якутская лошадь.', en: 'Yakut horse.', sah: 'Саха ата.' },
    'district_tradition_2_name': { ru: 'Скотоводство', en: 'Cattle', sah: 'Сүөһү' },
    'district_tradition_2_desc': { ru: 'Молочные продукты.', en: 'Dairy products.', sah: 'Үүт астара.' },
    'district_tradition_3_name': { ru: 'Охота', en: 'Hunting', sah: 'Булт' },
    'district_tradition_3_desc': { ru: 'Пушной зверь.', en: 'Fur animals.', sah: 'Түүлээх.' },
    'district_tradition_4_name': { ru: 'Рыболовство', en: 'Fishing', sah: 'Балык' },
    'district_tradition_4_desc': { ru: 'Нельма, осётр.', en: 'Nelma, sturgeon.', sah: 'Ньылбы, хайыр.' },
    'district_tradition_5_name': { ru: 'Ремёсла', en: 'Crafts', sah: 'Илиинэн' },
    'district_tradition_5_desc': { ru: 'Резьба, плетение.', en: 'Carving, weaving.', sah: 'Ойуулааһын.' },
    'attractions_title': { ru: 'Достопримечательности', en: 'Attractions', sah: 'Кэрэхсэбиллээх сирдэр' },
    'attractions_subtitle': { ru: 'Главные места', en: 'Main places', sah: 'Сүрүн сирдэр' },
    'attr_lena_pillars': { ru: 'Ленские столбы', en: 'Lena Pillars', sah: 'Өлүөнэ очуостара' },
    'attr_lena_pillars_desc': { ru: 'Скалы до 300 м, ЮНЕСКО.', en: 'Cliffs up to 300 m, UNESCO.', sah: '300 м таастар, ЮНЕСКО.' },
    'attr_buluus': { ru: 'Ледник Булус', en: 'Buluus Glacier', sah: 'Булуус' },
    'attr_buluus_desc': { ru: 'Нетающий лёд.', en: 'Non-melting ice.', sah: 'Ууллубат муус.' },
    'attr_zoo': { ru: 'Зоопарк Орто Дойду', en: 'Orto Doidu Zoo', sah: 'Орто Дойду' },
    'attr_zoo_desc': { ru: '150+ видов.', en: '150+ species.', sah: '150+ көрүҥ.' },
    'attr_kuruluur': { ru: 'Водопад Курулуур', en: 'Kuruluur Waterfall', sah: 'Курулуур' },
    'attr_kuruluur_desc': { ru: 'Каскады на р. Менда.', en: 'Cascades on Menda.', sah: 'Мэндэҕэ.' },
    'attr_tukulans': { ru: 'Тукуланы', en: 'Tukulans', sah: 'Тукулааннар' },
    'attr_tukulans_desc': { ru: 'Поющие пески.', en: 'Singing sands.', sah: 'Ыллыыр кумахтар.' },
    'attr_kullaty': { ru: 'Куллаты', en: 'Kullaty', sah: 'Куллаты' },
    'attr_kullaty_desc': { ru: 'Родина Тыгын Дархана.', en: 'Birthplace of Tygyn.', sah: 'Тыгын төрөөбүт сирэ.' },
    'attr_mammoth': { ru: 'Кладбище мамонта', en: 'Mammoth Cemetery', sah: 'Маамант уҥуохтара' },
    'attr_mammoth_desc': { ru: 'Останки фауны у с. Ой.', en: 'Fauna remains near Oy.', sah: 'Ой таһыгар.' },
    'tours_title': { ru: 'Туроператоры', en: 'Tour Operators', sah: 'Туроператордар' },
    'tours_subtitle': { ru: 'Лучшие предложения', en: 'Best offers', sah: 'Бастыҥ этиилэр' },
    'tour_lena_name': { ru: 'Лена Тур', en: 'Lena Tour', sah: 'Лена Тур' },
    'tour_lena_desc': { ru: 'Однодневные туры.', en: 'One-day tours.', sah: 'Биир күннээх турдар.' },
    'tour_inyakutia_name': { ru: 'инЯкутия', en: 'inYakutia', sah: 'инЯкутия' },
    'tour_inyakutia_desc': { ru: 'Туры в Якутию.', en: 'Tours to Yakutia.', sah: 'Саха сиригэр турдар.' },
    'tour_duration': { ru: 'Длительность', en: 'Duration', sah: 'Уһуна' },
    'tour_season': { ru: 'Сезон', en: 'Season', sah: 'Сезона' },
    'tour_transport': { ru: 'Транспорт', en: 'Transport', sah: 'Транспорт' },
    'tour_food': { ru: 'Питание', en: 'Food', sah: 'Ас' },
    'tour_accommodation': { ru: 'Проживание', en: 'Accommodation', sah: 'Олорор сир' },
    'tour_price': { ru: 'Стоимость', en: 'Price', sah: 'Сыаната' },
    'lena_tour_title': { ru: 'Лена Тур', en: 'Lena Tour', sah: 'Лена Тур' },
    'lena_tour_subtitle': { ru: 'Однодневные туры', en: 'One-day tours', sah: 'Биир күннээх' },
    'tab_deer': { ru: '🦌 Северные олени', en: '🦌 Reindeer', sah: '🦌 Табалар' },
    'tab_sinsk': { ru: '🎵 Синские столбы', en: '🎵 Sinsk Pillars', sah: '🎵 Сиинэ' },
    'tab_winter_lena': { ru: '❄️ Зимние Столбы', en: '❄️ Winter Pillars', sah: '❄️ Кыһыҥҥы' },
    'tab_khandyga': { ru: '🏔️ Хандыга', en: '🏔️ Khandyga', sah: '🏔️ Хаандыга' },
    'tour_deer_desc': { ru: 'Знакомство с оленеводами.', en: 'Meet reindeer herders.', sah: 'Табаһыттары кытта.' },
    'tour_deer_duration': { ru: '8 часов', en: '8 hours', sah: '8 чаас' },
    'tour_deer_season': { ru: 'круглый год', en: 'all year', sah: 'сыл тухары' },
    'tour_deer_transport': { ru: 'микроавтобус', en: 'minibus', sah: 'микроавтобус' },
    'tour_deer_food': { ru: 'традиционный обед', en: 'traditional lunch', sah: 'традиционнай эбиэт' },
    'tour_deer_price': { ru: 'от 4 500 ₽', en: 'from 4,500 RUB', sah: '4 500 ₽' },
    'tour_sinsk_desc': { ru: 'Поющие скалы.', en: 'Singing rocks.', sah: 'Ыллыыр таастар.' },
    'tour_sinsk_duration': { ru: '10 часов', en: '10 hours', sah: '10 чаас' },
    'tour_sinsk_season': { ru: 'июнь – сентябрь', en: 'Jun–Sep', sah: 'бэс–балаҕан' },
    'tour_sinsk_transport': { ru: 'катер', en: 'boat', sah: 'катер' },
    'tour_sinsk_food': { ru: 'ланч-бокс', en: 'lunch box', sah: 'ланч-бокс' },
    'tour_sinsk_price': { ru: 'от 6 000 ₽', en: 'from 6,000 RUB', sah: '6 000 ₽' },
    'tour_winter_lena_desc': { ru: 'Ледяное царство.', en: 'Ice kingdom.', sah: 'Муус хоруоллуга.' },
    'tour_winter_lena_duration': { ru: '12 часов', en: '12 hours', sah: '12 чаас' },
    'tour_winter_lena_season': { ru: 'декабрь – март', en: 'Dec–Mar', sah: 'ахсынньы – кулун тутар' },
    'tour_winter_lena_transport': { ru: 'УАЗ / снегоход', en: 'UAZ / snowmobile', sah: 'УАЗ / хаар' },
    'tour_winter_lena_food': { ru: 'горячий обед', en: 'hot lunch', sah: 'итии эбиэт' },
    'tour_winter_lena_price': { ru: 'от 7 500 ₽', en: 'from 7,500 RUB', sah: '7 500 ₽' },
    'tour_khandyga_desc': { ru: 'Ворота в восточную Якутию.', en: 'Gateway to Eastern Yakutia.', sah: 'Илин Саха аана.' },
    'tour_khandyga_duration': { ru: '14 часов', en: '14 hours', sah: '14 чаас' },
    'tour_khandyga_season': { ru: 'май – октябрь', en: 'May–Oct', sah: 'ыам ыйа – алтынньы' },
    'tour_khandyga_transport': { ru: 'внедорожник', en: 'SUV', sah: 'внедорожник' },
    'tour_khandyga_food': { ru: 'кафе, паёк', en: 'cafe, rations', sah: 'кафе, паёк' },
    'tour_khandyga_price': { ru: 'от 8 000 ₽', en: 'from 8,000 RUB', sah: '8 000 ₽' },
    'inyakutia_title': { ru: 'инЯкутия', en: 'inYakutia', sah: 'инЯкутия' },
    'inyakutia_subtitle': { ru: 'Туры в Якутию', en: 'Tours to Yakutia', sah: 'Саха сиригэр' },
    'tab_indigirka': { ru: '❄️ Индигирка', en: '❄️ Indigirka', sah: '❄️ Индигирка' },
    'tab_oymyakon': { ru: '🗺️ Якутск–Оймякон–Магадан', en: '🗺️ Yakutsk–Oymyakon–Magadan', sah: '🗺️ Дьокуускай–Өймөкөөн–Магадаан' },
    'tab_lena_raft': { ru: '🚣 Сплав по Лене', en: '🚣 Lena Rafting', sah: '🚣 Өлүөнэ' },
    'tab_sinyaya': { ru: '🏞️ Река Синяя', en: '🏞️ Sinyaya River', sah: '🏞️ Сиинэ' },
    'tour_indigirka_desc': { ru: 'Суровая река.', en: 'Severe river.', sah: 'Тыйыс өрүс.' },
    'tour_indigirka_duration': { ru: '5 дней', en: '5 days', sah: '5 күн' },
    'tour_indigirka_season': { ru: 'январь–апрель', en: 'Jan–Apr', sah: 'тохсунньу–муус устар' },
    'tour_indigirka_transport': { ru: 'УАЗ / вездеход', en: 'UAZ', sah: 'УАЗ' },
    'tour_indigirka_accommodation': { ru: 'зимовья', en: 'winter huts', sah: 'кыстыктар' },
    'tour_indigirka_price': { ru: 'от 45 000 ₽', en: 'from 45,000 RUB', sah: '45 000 ₽' },
    'tour_oymyakon_desc': { ru: 'Трасса «Колыма».', en: 'Kolyma Highway.', sah: '«Колыма».' },
    'tour_oymyakon_duration': { ru: '10 дней', en: '10 days', sah: '10 күн' },
    'tour_oymyakon_season': { ru: 'февраль–апрель', en: 'Feb–Apr', sah: 'олунньу–муус устар' },
    'tour_oymyakon_transport': { ru: 'внедорожник', en: 'SUV', sah: 'внедорожник' },
    'tour_oymyakon_accommodation': { ru: 'гостиницы', en: 'hotels', sah: 'гостиницалар' },
    'tour_oymyakon_price': { ru: 'от 120 000 ₽', en: 'from 120,000 RUB', sah: '120 000 ₽' },
    'tour_lena_raft_desc': { ru: 'Великая река Лена.', en: 'Great Lena River.', sah: 'Улуу Өлүөнэ.' },
    'tour_lena_raft_duration': { ru: '7 дней', en: '7 days', sah: '7 күн' },
    'tour_lena_raft_season': { ru: 'июнь–август', en: 'Jun–Aug', sah: 'бэс–атырдьах' },
    'tour_lena_raft_transport': { ru: 'рафты', en: 'rafts', sah: 'рафтар' },
    'tour_lena_raft_food': { ru: 'походное', en: 'camping', sah: 'поход' },
    'tour_lena_raft_price': { ru: 'от 55 000 ₽', en: 'from 55,000 RUB', sah: '55 000 ₽' },
    'tour_sinyaya_desc': { ru: 'Жемчужина Якутии.', en: 'Pearl of Yakutia.', sah: 'Саха чүүччүтэ.' },
    'tour_sinyaya_duration': { ru: '5 дней', en: '5 days', sah: '5 күн' },
    'tour_sinyaya_season': { ru: 'июнь–сентябрь', en: 'Jun–Sep', sah: 'бэс–балаҕан' },
    'tour_sinyaya_transport': { ru: 'байдарки', en: 'kayaks', sah: 'байдаркалар' },
    'tour_sinyaya_food': { ru: 'походное', en: 'camping', sah: 'поход' },
    'tour_sinyaya_price': { ru: 'от 42 000 ₽', en: 'from 42,000 RUB', sah: '42 000 ₽' },
    'stay_title': { ru: 'Где остановиться', en: 'Where to Stay', sah: 'Ханна тохтуурга' },
    'stay_subtitle': { ru: 'Гостиницы и базы', en: 'Hotels', sah: 'Гостиницалар' },
    'stay_naraada': { ru: 'Naraada Village', en: 'Naraada Village', sah: 'Naraada Village' },
    'stay_naraada_desc': { ru: 'Коттеджи у Лены.', en: 'Cottages by Lena.', sah: 'Өлүөнэҕэ.' },
    'stay_naraada_price': { ru: 'от 13 470 ₽', en: 'from 13,470 RUB', sah: '13 470 ₽' },
    'stay_lena_pillars': { ru: 'Ленские Столбы', en: 'Lena Pillars', sah: 'Өлүөнэ очуостара' },
    'stay_lena_pillars_desc': { ru: 'Гостевые дома.', en: 'Guest houses.', sah: 'Ыалдьыт дьиэлэрэ.' },
    'stay_lena_pillars_price': { ru: 'от 10 000 ₽', en: 'from 10,000 RUB', sah: '10 000 ₽' },
    'eat_title': { ru: 'Где поесть', en: 'Where to Eat', sah: 'Ханна аһыырга' },
    'eat_subtitle': { ru: 'Кафе и рестораны', en: 'Cafes', sah: 'Кафелар' },
    'eat_orto_doidu': { ru: 'Орто Дойду', en: 'Orto Doidu', sah: 'Орто Дойду' },
    'eat_orto_doidu_desc': { ru: 'Авторские блюда.', en: 'Author\'s dishes.', sah: 'Ааптарскай ас.' },
    'eat_raimuss': { ru: 'Раймусс', en: 'Raimuss', sah: 'Раймусс' },
    'eat_raimuss_desc': { ru: 'Десерты.', en: 'Desserts.', sah: 'Десерттар.' },
    'eat_ramen': { ru: 'Ра\'мен Шоп', en: 'Ra\'men Shop', sah: 'Ра\'мен Шоп' },
    'eat_ramen_desc': { ru: 'Вкус Кореи.', en: 'Taste of Korea.', sah: 'Корея амтана.' },
    'eat_cuisine_author': { ru: 'Авторская', en: 'Author\'s', sah: 'Ааптарскай' },
    'eat_cuisine_confectionery': { ru: 'Кондитерская', en: 'Confectionery', sah: 'Кондитерскай' },
    'eat_cuisine_korean': { ru: 'Корейская', en: 'Korean', sah: 'Корейскай' },
    'see_title': { ru: 'Что посмотреть', en: 'What to See', sah: 'Тугу көрөргө' },
    'see_subtitle': { ru: 'Музеи и парки', en: 'Museums & parks', sah: 'Музейдар' },
    'see_museum': { ru: 'Краеведческий музей', en: 'Local Lore Museum', sah: 'Кыраайы үөрэтэр' },
    'see_museum_desc': { ru: 'Богатая коллекция.', en: 'Rich collection.', sah: 'Баай коллекция.' },
    'see_lena_park': { ru: 'Парк Ленские столбы', en: 'Lena Pillars Park', sah: 'Өлүөнэ очуостара' },
    'see_lena_park_desc': { ru: 'Экотропы, ЮНЕСКО.', en: 'Ecotrails, UNESCO.', sah: 'Экоыллыктар.' },
    'see_orto_doidu': { ru: 'Этнокомплекс', en: 'Ethnocomplex', sah: 'Этнокомплекс' },
    'see_orto_doidu_desc': { ru: 'Банкетный зал.', en: 'Banquet hall.', sah: 'Банкетнай саала.' },
    'see_ordzhonikidze': { ru: 'Дом-музей Орджоникидзе', en: 'Ordzhonikidze Museum', sah: 'Орджоникидзе' },
    'see_ordzhonikidze_desc': { ru: 'Гос. деятель.', en: 'Statesman.', sah: 'Гос. деятель.' },
    'see_elanka': { ru: 'Водопад Еланка', en: 'Elanka Waterfall', sah: 'Еланка' },
    'see_elanka_desc': { ru: 'Природное явление.', en: 'Natural phenomenon.', sah: 'Айылҕа.' },
    'see_type_museum': { ru: 'Музей', en: 'Museum', sah: 'Музей' },
    'see_type_park': { ru: 'Парк', en: 'Park', sah: 'Паарка' },
    'see_type_ethno': { ru: 'Этно', en: 'Ethno', sah: 'Этно' },
    'see_type_waterfall': { ru: 'Водопад', en: 'Waterfall', sah: 'Күрүлгэн' },
    'map_title': { ru: 'Карта', en: 'Map', sah: 'Каарта' },
    'map_subtitle': { ru: 'Центр — Покровск.', en: 'Center — Pokrovsk.', sah: 'Киин — Покровскай.' },
    'map_key_points_title': { ru: '🗺️ Ключевые точки', en: '🗺️ Key Points', sah: '🗺️ Сүрүн точкалар' },
    'map_point_center': { ru: 'Центр', en: 'Center', sah: 'Киин' },
    'map_point_center_desc': { ru: 'Покровск', en: 'Pokrovsk', sah: 'Покровскай' },
    'map_point_lena': { ru: 'Ленские столбы', en: 'Lena Pillars', sah: 'Өлүөнэ' },
    'map_point_lena_desc': { ru: '60 км от Покровска', en: '60 km', sah: '60 км' },
    'map_point_tukulans': { ru: 'Тукуланы', en: 'Tukulans', sah: 'Тукулааннар' },
    'map_point_tukulans_desc': { ru: 'Песчаные дюны', en: 'Sand dunes', sah: 'Кумах' },
    'map_point_buluus': { ru: 'Булуус', en: 'Buluus', sah: 'Булуус' },
    'map_point_buluus_desc': { ru: 'Подземный лёд', en: 'Ice', sah: 'Муус' },
    'map_point_zoo': { ru: 'Орто-Дойду', en: 'Orto-Doidu', sah: 'Орто-Дойду' },
    'map_point_zoo_desc': { ru: 'Зоопарк', en: 'Zoo', sah: 'Зоопарка' },
    'map_point_kuruluur': { ru: 'Курулуур', en: 'Kuruluur', sah: 'Курулуур' },
    'map_point_kuruluur_desc': { ru: 'Водопад', en: 'Waterfall', sah: 'Күрүлгэн' },
    'map_how_to_get_title': { ru: '🚗 Как добраться', en: '🚗 How to Get', sah: '🚗 Хайдах' },
    'map_how_to_get_text': { ru: 'Трасса «Лена», 85 км.', en: 'Highway "Lena", 85 km.', sah: '«Лена», 85 км.' },
    'map_marker_pokrovsk': { ru: 'Покровск', en: 'Pokrovsk', sah: 'Покровскай' },
    'map_marker_pokrovsk_desc': { ru: 'Адм. центр', en: 'Admin center', sah: 'Адм. киин' },
    'map_marker_lena': { ru: 'Ленские столбы', en: 'Lena Pillars', sah: 'Өлүөнэ' },
    'map_marker_lena_desc': { ru: 'ЮНЕСКО', en: 'UNESCO', sah: 'ЮНЕСКО' },
    'map_marker_tukulans': { ru: 'Тукуланы', en: 'Tukulans', sah: 'Тукулааннар' },
    'map_marker_tukulans_desc': { ru: 'Поющие пески', en: 'Singing sands', sah: 'Ыллыыр' },
    'map_marker_buluus': { ru: 'Булуус', en: 'Buluus', sah: 'Булуус' },
    'map_marker_buluus_desc': { ru: 'Нетающий лёд', en: 'Non-melting', sah: 'Ууллубат' },
    'map_marker_zoo': { ru: 'Орто-Дойду', en: 'Orto-Doidu', sah: 'Орто-Дойду' },
    'map_marker_zoo_desc': { ru: 'Зоопарк', en: 'Zoo', sah: 'Зоопарка' },
    'map_marker_kuruluur': { ru: 'Курулуур', en: 'Kuruluur', sah: 'Курулуур' },
    'map_marker_kuruluur_desc': { ru: 'Каскады', en: 'Cascades', sah: 'Каскадтар' },
    'contacts_title': { ru: 'Контакты', en: 'Contacts', sah: 'Билсэр сирдэр' },
    'contacts_subtitle': { ru: 'Свяжитесь с нами', en: 'Contact us', sah: 'Сибээстэһиҥ' },
    'contacts_phone_label': { ru: 'Телефон', en: 'Phone', sah: 'Төлөппүөн' },
    'contacts_fax_label': { ru: 'Факс', en: 'Fax', sah: 'Факс' },
    'contacts_email_label': { ru: 'Email', en: 'Email', sah: 'Email' },
    'contacts_web_label': { ru: 'Сайт', en: 'Website', sah: 'Саайт' },
    'contacts_address_label': { ru: 'Адрес', en: 'Address', sah: 'Аадырыс' },
    'contacts_address_value': { ru: 'село Ой, улица Адама Скрябина, дом 25', en: 'village of Oi, Adam Skryabin Street, 25', sah: 'Ой сэлиэнньэ, Адам Скрябин уулуссата, 25 дьиэ' },
    'contacts_hours_label': { ru: 'Режим работы', en: 'Hours', sah: 'Үлэ бириэмэтэ' },
    'contacts_hours_value': { ru: 'Пн-Пт 09-18, Сб 10-15', en: 'Mon-Fri 09-18, Sat 10-15', sah: 'Бн-Бс 09-18' },
    'contacts_social_title': { ru: '📱 Соцсети', en: '📱 Social', sah: '📱 Соцситим' },
    'contacts_center_title': { ru: '👥 Турцентр', en: '👥 Tour Center', sah: '👥 Туркиин' },
    'contacts_center_text': { ru: 'Помощь туристам.', en: 'Help for tourists.', sah: 'Туристарга көмө.' },
    'contacts_hotline': { ru: 'Горячая линия', en: 'Hotline', sah: 'Түргэн линия' },
    'contacts_24h': { ru: '24/7', en: '24/7', sah: '24/7' },
    'contacts_how_to_find': { ru: 'Как найти', en: 'How to find', sah: 'Хайдах буларга' },
    'contacts_how_to_find_text': { ru: '678012, Республика Саха (Якутия), Хангаласский муниципальный район, сельское поселение Немюгюнский наслег, село Ой, улица Адама Скрябина, дом 25.', en: '678012, Republic of Sakha (Yakutia), Khangalassky Municipal District, Nemyugyonsky Rural Settlement, Oi Village, Adam Skryabin Street, 25.', sah: '678012, Саха Өрөспүүбүлүкэтэ, Хаҥалас муниципальнай оройуона, Ньурба нэһилиэгэ, Ой, Адам Скрябин уулуссата, 25 дьиэ.' },
    'back_btn': { ru: '← Назад к турам', en: '← Back to tours', sah: '← Турдарга' },
    'back_to_attractions': { ru: '← Назад к достопримечательностям', en: '← Back to attractions', sah: '← Кэрэхсэбиллээххэ' }
};

let currentLang = 'ru';

function t(key) {
    return (translations[key] && translations[key][currentLang]) ? translations[key][currentLang] : key;
}

function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-lang') === lang));
    localStorage.setItem('site_lang', lang);
    updateNavigation();
    const activeBtn = document.querySelector('.nav-btn.active');
    navigateTo(activeBtn ? activeBtn.getAttribute('data-page') : 'home');
}

function updateNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        const page = btn.getAttribute('data-page');
        if (translations['nav_' + page]) btn.textContent = t('nav_' + page);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('site_lang');
    if (savedLang && ['ru','en','sah'].includes(savedLang)) {
        currentLang = savedLang;
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-lang') === savedLang));
    }
    document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang'))));
});