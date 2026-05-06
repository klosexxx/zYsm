// Полный объект переводов для всех поддерживаемых языков
const translations = {
    ru: {
        // Шапка и навигация
        logo: 'Байкинский сельсовет',
        'nav-main': 'Главная',
        'nav-about': 'О нашем поселении',
        'nav-services': 'Услуги',
        'nav-map': 'Интерактивная карта',
        'nav-cabinet': 'Личный кабинет',

        // Слайдер на главной
        slide1: 'В Караидельском районе мужчине предстоит отбыть лишение свободы за повторную пьяную езду',
        slide2: 'Возбуждено уголовное дело о мошенничестве при реализации нацпроекта',
        slide3: 'Осторожно: БЕШЕНСТВО!',
        'slide-date': 'февраля 2026',

        // Приветствие и контакты
        welcome: 'Приветствие от главы',
        'welcome-text': 'Уважаемые жители и гости села Байки! Самое ценное — это наши люди. Байкинцы отличаются своим трудолюбием, патриотизмом и культурой. Рад приветствовать вас на официальном сайте. С уважением, Глава сельского поселения Хаматов Ильнур Фингатович.',
        contacts: 'Контакты администрации',
        fio: 'ФИО',
        position: 'Должность',
        schedule: 'График и контакты',
        head: 'Глава сельского поселения',
        manager: 'Управляющий делами',

        // Модальные окна
        'record-title': 'Записаться на приём к главе',
        'problem-title': 'Сообщить о проблеме',
        send: 'Отправить',

        // Заголовки страниц
        'services-title': 'Электронные услуги',
        'map-title': 'Интерактивная карта поселения',
        'cabinet-title': 'Личный кабинет жителя',

        // Футер
        'footer-text': 'Официальный сайт администрации Байкинского сельсовета © 2026',

        // Дополнительные ключи для страниц категорий (можно добавлять по мере необходимости)
        'doc-title-mezhnat': 'Межнациональные отношения',
        'doc-title-admin': 'Документы Администрации',
        'doc-title-soveta': 'Документы Совета',
        'doc-title-budget': 'Использование бюджетных средств',
        'doc-title-proekty': 'Проекты НПА',
        'doc-title-slushaniya': 'Публичные слушания',
        'doc-title-vystupleniya': 'Тексты официальных выступлений',
        'doc-title-ustav': 'Устав сельского поселения',
        'doc-title-federal': 'Федеральные НПА',
        'doc-title-vodoemy': 'Безопасность на водоемах',
        'doc-title-vybory': 'Выборы',
        'doc-title-genplany': 'Генеральные планы',
        'doc-title-chs': 'Защита от ЧС и ГО',
        'doc-title-pravoporyadok': 'Правопорядок',
        'doc-title-mchs': 'Памятки МЧС',
        'doc-title-pozhar': 'Противопожарная безопасность',
        'doc-title-antiterror': 'Противодействие экстремизму',
        'doc-title-ekologiya': 'Экология',
        'doc-title-energo': 'Энергосбережение',
        'doc-title-zhkh': 'НПА в сфере ЖКХ',
        'doc-title-lgoty': 'Информация о льготах',
        'doc-title-kontakty': 'Контактная информация',
        'doc-title-programmy': 'Муниципальные программы',
        'doc-title-proverki': 'Планы проверок',
        'doc-title-obzhalovanie': 'Порядок обжалования НПА',
        'doc-title-rezultaty': 'Результаты проверок',
        'doc-title-statistika': 'Статистические данные',
        'doc-title-formy': 'Формы обращений граждан',
        'doc-title-dohody': 'Сведения о доходах',
        'doc-title-kvalifikaciya': 'Квалификационные требования',
        'doc-title-sluzhba': 'Муниципальная служба',
        'doc-title-munuslugi': 'Муниципальные услуги',
        'doc-title-zakazy': 'Муниципальные заказы',
        'doc-title-postuplenie': 'Порядок поступления на службу',
        'doc-title-reglamenty': 'Регламенты услуг',
        'doc-title-vakansii': 'Сведения о вакансиях',
        'doc-title-konkursy': 'Условия и результаты конкурсов',

        // Боковая панель (общие элементы)
        'friends-sites': 'Сайты наших друзей',
        'pay-taxes': 'Заплатите налоги!',
        'taxes-text': 'Уважаемые налогоплательщики! С сервиса «Заплати налоги» можно осуществить оплату налогов.',
        'our-polls': 'Наши опросы',
        'poll-text': 'Приглашаем принять участие в голосовании на нашем сайте',
        'important-phones': 'Телефоны. Это важно!',
        'doc-categories': 'Категории документов',
        'external-resources': 'Внешние ресурсы'
    },

    ba: {
        // Башкирский перевод
        logo: 'Байҡы ауыл советы',
        'nav-main': 'Баш бит',
        'nav-about': 'Ауыл тураһында',
        'nav-services': 'Хеҙмәттәр',
        'nav-map': 'Интерактив карта',
        'nav-cabinet': 'Шәхси кабинет',

        slide1: 'Ҡараиҙел районында ир-ат иректән мәхрүм ителә...',
        slide2: 'Нацпроектты гамәлгә ашырыу ваҡытында мошенничество буйынса енәйәт эше асылған',
        slide3: 'Иғтибар: ҠОТОРМА!',
        'slide-date': '2026 йылдың феврале',

        welcome: 'Башлыҡтан сәләм',
        'welcome-text': 'Ҡәҙерле ауыл халҡы һәм ҡунаҡтар! Иң ҡиммәтлеһе — беҙҙең кешеләр. Байҡылар үҙҙәренең тырышлығы, патриотизмы һәм мәҙәниәте менән айырылып тора. Рәсми сайтта һеҙҙе күреүемә шатмын. Ихтирам менән, Ауыл биләмәһе башлығы Хаматов Ильнур Фингатович.',
        contacts: 'Администрация контакттары',
        fio: 'ФИО',
        position: 'Вазифа',
        schedule: 'График һәм контакттар',
        head: 'Ауыл биләмәһе башлығы',
        manager: 'Идара итеүсе эштәр буйынса',

        'record-title': 'Башлыҡҡа язылыу',
        'problem-title': 'Проблема тураһында белдереү',
        send: 'Ебәреү',

        'services-title': 'Электрон хеҙмәттәр',
        'map-title': 'Ауыл биләмәһенең интерактив картаһы',
        'cabinet-title': 'Халҡың шәхси кабинеты',

        'footer-text': 'Байҡы ауыл советы администрацияһының рәсми сайты © 2026',

        // Заголовки категорий (аналогично, можно перевести позже)
        'doc-title-mezhnat': 'Милләт-ара мөнәсәбәттәр',
        // ... остальные ключи можно добавить по аналогии

        'friends-sites': 'Дуҫтар сайттары',
        'pay-taxes': 'Һалымдарҙы түләгеҙ!',
        'taxes-text': 'Хөрмәтле һалым түләүселәр! «Һалымдарҙы түләү» сервисы аша һалымдарҙы түләү мөмкин.',
        'our-polls': 'Беҙҙең һорауламалар',
        'poll-text': 'Сайтыбыҙҙа тауыш биреүҙә ҡатнашығыҙ',
        'important-phones': 'Телефондар. Был мөһим!',
        'doc-categories': 'Документтар категориялары',
        'external-resources': 'Тышҡы ресурстар'
    },

    tt: {
        // Татарский перевод
        logo: 'Байки авыл советы',
        'nav-main': 'Баш бит',
        'nav-about': 'Авыл турында',
        'nav-services': 'Хезмәтләр',
        'nav-map': 'Интерактив карта',
        'nav-cabinet': 'Шәхси кабинет',

        slide1: 'Караидел районында ир-ат иректән мәхрүм ителә...',
        slide2: 'Нацпроектны гамәлгә ашыру вакытында мошенничество буенча җинаять эше ачылган',
        slide3: 'Сак булыгыз: КОТОРМА!',
        'slide-date': '2026 елның феврале',

        welcome: 'Башлыктан сәлам',
        'welcome-text': 'Кадерле авыл халкы һәм кунаклар! Иң кыйммәтле — безнең кешеләр. Байкилылар үз тырышлыгы, патриотизмы һәм мәдәнияте белән аерылып тора. Рәсми сайтта сезне күрүемә шатмын. Хөрмәт белән, Авыл биләмәсе башлыгы Хаматов Ильнур Фингатович.',
        contacts: 'Администрация контактлары',
        fio: 'ФИО',
        position: 'Вазифа',
        schedule: 'График һәм контактлар',
        head: 'Авыл биләмәсе башлыгы',
        manager: 'Идарә итүче эшләр буенча',

        'record-title': 'Башлыкка язылу',
        'problem-title': 'Проблема турында белдерү',
        send: 'Җибәрү',

        'services-title': 'Электрон хезмәтләр',
        'map-title': 'Авыл биләмәсенең интерактив картасы',
        'cabinet-title': 'Халыкның шәхси кабинеты',

        'footer-text': 'Байки авыл советы администрациясенең рәсми сайты © 2026',

        'friends-sites': 'Дуслар сайтлары',
        'pay-taxes': 'Салымнарны түләгез!',
        'taxes-text': 'Хөрмәтле салым түләүчеләр! «Салымнарны түләү» сервисы аша салымнарны түләү мөмкин.',
        'our-polls': 'Безнең сораулар',
        'poll-text': 'Сайтыбызда тавыш бирүдә катнашыгыз',
        'important-phones': 'Телефоннар. Бу мөһим!',
        'doc-categories': 'Документлар категорияләре',
        'external-resources': 'Тышкы ресурслар'
    },

    en: {
        // English translation
        logo: 'Baykinsky Village Council',
        'nav-main': 'Home',
        'nav-about': 'About Us',
        'nav-services': 'Services',
        'nav-map': 'Interactive Map',
        'nav-cabinet': 'Personal Account',

        slide1: 'In Karaidel district, a man will serve imprisonment for repeated drunk driving',
        slide2: 'Criminal case opened for fraud in national project implementation',
        slide3: 'Caution: RABIES!',
        'slide-date': 'February 2026',

        welcome: 'Greeting from the Head',
        'welcome-text': 'Dear residents and guests of Bayki village! The most valuable is our people. Bayki residents are distinguished by their diligence, patriotism and culture. I am glad to welcome you to the official website. Sincerely, Head of the Rural Settlement Khamatov Ilnur Fingatovich.',
        contacts: 'Administration Contacts',
        fio: 'Full Name',
        position: 'Position',
        schedule: 'Schedule and Contacts',
        head: 'Head of Rural Settlement',
        manager: 'Administrative Manager',

        'record-title': 'Make an Appointment with the Head',
        'problem-title': 'Report a Problem',
        send: 'Send',

        'services-title': 'Electronic Services',
        'map-title': 'Interactive Map of the Settlement',
        'cabinet-title': 'Resident Personal Account',

        'footer-text': 'Official website of Baykinsky Village Council Administration © 2026',

        'friends-sites': 'Friends Sites',
        'pay-taxes': 'Pay your taxes!',
        'taxes-text': 'Dear taxpayers! You can pay taxes using the "Pay taxes" service.',
        'our-polls': 'Our Polls',
        'poll-text': 'Take part in voting on our website',
        'important-phones': 'Important Phones',
        'doc-categories': 'Document Categories',
        'external-resources': 'External Resources'
    }
};

// Функция переключения языка
function changeLang(lang) {
    // Устанавливаем атрибут на body
    document.body.setAttribute('data-lang', lang);

    // Проходим по всем элементам с атрибутом data-lang-key
    document.querySelectorAll('[data-lang-key]').forEach(el => {
        const key = el.getAttribute('data-lang-key');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Сохраняем выбранный язык в localStorage
    localStorage.setItem('selectedLang', lang);

    // Обновляем активную кнопку языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        // Определяем язык кнопки по её тексту (можно также использовать data-атрибут)
        if (btn.textContent.includes('Русский') && lang === 'ru') btn.classList.add('active');
        if (btn.textContent.includes('Башҡорт') && lang === 'ba') btn.classList.add('active');
        if (btn.textContent.includes('Татарча') && lang === 'tt') btn.classList.add('active');
        if (btn.textContent.includes('English') && lang === 'en') btn.classList.add('active');
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Получаем сохранённый язык или устанавливаем русский по умолчанию
    const savedLang = localStorage.getItem('selectedLang') || 'ru';
    changeLang(savedLang);
});

// Слайдер (если есть на странице)
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
if (slides.length) {
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Модальные окна
function showModal(type) {
    const modal = document.getElementById(`modal-${type}`);
    if (modal) modal.style.display = 'flex';
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};

// Отправка формы
function submitForm(e) {
    e.preventDefault();
    alert('✅ Заявка успешно отправлена!');
    const modal = e.target.closest('.modal');
    if (modal) modal.style.display = 'none';
}

// Личный кабинет
function login() {
    const form = document.getElementById('login-form');
    const dash = document.getElementById('dashboard');
    if (form && dash) {
        form.style.animation = 'fadeIn 0.5s ease-in-out reverse';
        setTimeout(() => {
            form.style.display = 'none';
            dash.style.display = 'block';
            dash.style.animation = 'fadeIn 0.5s ease-in-out';
        }, 500);
    }
}

function logout() {
    const form = document.getElementById('login-form');
    const dash = document.getElementById('dashboard');
    if (form && dash) {
        dash.style.animation = 'fadeIn 0.5s ease-in-out reverse';
        setTimeout(() => {
            dash.style.display = 'none';
            form.style.display = 'block';
            form.style.animation = 'fadeIn 0.5s ease-in-out';
        }, 500);
    }
}