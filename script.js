const translations = {
    ru: {
        nav_about: 'О нас', nav_services: 'Услуги', nav_prices: 'Прайс', nav_masters: 'Мастера', nav_contacts: 'Контакты',
        hero_sub: 'BEAUTY & WELLNESS STUDIO RIGA', hero_title: 'Искусство создания вашего идеального образа', hero_btn: 'Записаться онлайн',
        about_title: 'Философия красоты', about_p1: 'В AURA мы создали пространство, где время замедляется. Наш салон в тихом центре Риги — это оазис для тех, кто ценит исключительное качество.', about_p2: 'Мы объединили передовые технологии с классическими ритуалами красоты.', about_btn: 'Услуги',
        serv_hair_t: 'Волосы', serv_hair_d: 'Авторские окрашивания и уходы от топ-стилистов.',
        serv_nail_t: 'Ногти', serv_nail_d: 'Эстетика до кончиков пальцев: безупречный уход.',
        serv_face_t: 'Лицо', serv_face_d: 'Инновационная косметология для здоровья вашей кожи.',
        serv_eye_t: 'Взгляд', serv_eye_d: 'Архитектура бровей для выразительного образа.',
        price_title: 'Меню услуг', tab_hair: 'Стиль', tab_nails: 'Ногти', tab_cosm: 'Лицо',
        p_h1: 'Женская стрижка', p_h3: 'Окрашивание в один тон', p_h4: 'Сложное окрашивание', p_h5: 'Уход K18 Platinum',
        p_n1: 'Маникюр Gelish', p_n2: 'Аппаратный педикюр', p_n3: 'SPA-уход для рук',
        p_c1: 'HydraFacial очищение', p_c3: 'Скульптурный массаж', p_c4: 'Архитектура бровей',
        mast_title: 'Наши эксперты', m1_name: 'Елена Смирнова', m1_pos: 'Арт-директор / Топ-стилист',
        m2_name: 'Анна Берзиня', m2_pos: 'Nail-эстетист', m3_name: 'Кристина Озола', m3_pos: 'Врач-косметолог',
        faq_title: 'Вопросы и ответы', faq_q1: 'Как забронировать время?', faq_a1: 'Через онлайн-форму или по телефону. Рекомендуем за 3-5 дней.',
        faq_q2: 'Есть ли подарочные карты?', faq_a2: 'Да, доступны сертификаты на любую сумму.',
        faq_q3: 'Можно ли с питомцем?', faq_a3: 'Да, мы pet-friendly для небольших собак.',
        footer_desc: 'Ваш премиальный опыт красоты в Риге.', c_addr_t: 'Адрес', c_addr_v: 'Rīga, Elizabetes iela 15', c_hours_t: 'График', c_hours_v: 'Пн — Сб: 09:00 - 20:00', c_social_t: 'Следите за нами'
    },
    en: {
        nav_about: 'About', nav_services: 'Services', nav_prices: 'Prices', nav_masters: 'Team', nav_contacts: 'Contacts',
        hero_sub: 'BEAUTY & WELLNESS STUDIO RIGA', hero_title: 'The art of creating your perfect look', hero_btn: 'Book Online',
        about_title: 'Beauty Philosophy', about_p1: 'At AURA, we created a space where time slows down. Our salon in the quiet center of Riga is an oasis for quality lovers.', about_p2: 'We combine advanced technologies with classical beauty rituals.', about_btn: 'Services',
        serv_hair_t: 'Hair', serv_hair_d: 'Signature coloring and treatments by top European stylists.',
        serv_nail_t: 'Nails', serv_nail_d: 'Aesthetics to the fingertips: flawless care.',
        serv_face_t: 'Face', serv_face_d: 'Innovative cosmetology for your skin health.',
        serv_eye_t: 'Gaze', serv_eye_d: 'Brow architecture and lash lift for an expressive look.',
        price_title: 'Service Menu', tab_hair: 'Style', tab_nails: 'Nails', tab_cosm: 'Cosm',
        p_h1: 'Women\'s Haircut', p_h3: 'One-tone Color', p_h4: 'Complex Color (Airtouch)', p_h5: 'K18 Platinum Care',
        p_n1: 'Gelish Manicure', p_n2: 'Hardware Pedicure', p_n3: 'Hand SPA Ritual',
        p_c1: 'HydraFacial Deep Clean', p_c3: 'Sculptural Face Massage', p_c4: 'Brow Architecture',
        mast_title: 'Our Experts', m1_name: 'Elena Smirnova', m1_pos: 'Art Director / Top Stylist',
        m2_name: 'Anna Berzina', m2_pos: 'Nail Esthetician', m3_name: 'Kristina Ozola', m3_pos: 'Cosmetologist',
        faq_title: 'Q&A', faq_q1: 'How to book?', faq_a1: 'Via online form or call us. We recommend 3-5 days in advance.',
        faq_q2: 'Gift cards?', faq_a2: 'Yes, elegant gift certificates are available.',
        faq_q3: 'Pet friendly?', faq_a3: 'Yes, we welcome small well-behaved dogs.',
        footer_desc: 'Your premium beauty experience in Riga.', c_addr_t: 'Location', c_addr_v: '15 Elizabetes St, Riga', c_hours_t: 'Hours', c_hours_v: 'Mon — Sat: 09:00 - 20:00', c_social_t: 'Social'
    }
};

function changeLang(lang, clickedButton) {
    document.querySelectorAll('[data-key]').forEach((el) => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => btn.classList.remove('active'));
    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    document.documentElement.lang = lang;
}

function showPrice(category, clickedTab) {
    document.querySelectorAll('.price-table').forEach((table) => table.classList.remove('active'));
    document.querySelectorAll('.price-tab').forEach((tab) => tab.classList.remove('active'));

    const activeTable = document.getElementById(category);
    if (activeTable) activeTable.classList.add('active');
    if (clickedTab) clickedTab.classList.add('active');
}

window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        changeLang(btn.dataset.lang, btn);
    });
});

document.querySelectorAll('.price-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
        showPrice(tab.dataset.category, tab);
    });
});

document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        item.classList.toggle('active');
    });
});

const burger = document.querySelector('.burger');
const navMenu = document.querySelector('.nav-menu');

if (burger && navMenu) {
    burger.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-open');
    });

    burger.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navMenu.classList.toggle('mobile-open');
        }
    });
}

document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            navMenu.classList.remove('mobile-open');
        }
    });
});
