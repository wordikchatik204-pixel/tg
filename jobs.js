(() => {
    "use strict";

    const TAG = "[Explorer Jobs]";
    const STORAGE_KEY = "explorer_jobs_favorites";

    const jobs = [
    {
        id: "job-021",
        title: "Официант",
        company: "Restaurant Avenue",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "70 400–110 500 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "96% совпадение",
        description: "Обслуживание гостей, приём заказов и помощь в выборе блюд.",
        requirements: "Коммуникабельность, внимательность, грамотная речь.",
        conditions: "График 2/2, питание, чаевые."
    },
    {
        id: "job-022",
        title: "Бармен",
        company: "Lounge House",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "79 200–127 500 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "95% совпадение",
        description: "Приготовление напитков, работа за баром и обслуживание гостей.",
        requirements: "Опыт работы за баром, знание рецептур, общительность.",
        conditions: "Сменный график, чаевые, питание."
    },
    {
        id: "job-023",
        title: "Раннер",
        company: "Grand Restaurant",
        city: "Санкт-Петербург",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "59 800–83 600 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "94% совпадение",
        description: "Доставка готовых блюд из кухни к столикам, помощь официантам.",
        requirements: "Быстрота, внимательность, физическая выносливость.",
        conditions: "График 2/2, питание, обучение."
    },
    {
        id: "job-024",
        title: "Банкетный официант",
        company: "Event Hall",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "66 000–105 600 ₽",
        level: "Опыт приветствуется",
        employment: "Частичная занятость",
        match: "93% совпадение",
        description: "Обслуживание банкетов, свадеб, корпоративов и мероприятий.",
        requirements: "Вежливость, аккуратность, навыки сервиса.",
        conditions: "Гибкие смены, оплата за выход, питание."
    },
    {
        id: "job-025",
        title: "Помощник повара",
        company: "Kitchen Pro",
        city: "Казань",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "55 200–79 200 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "92% совпадение",
        description: "Подготовка продуктов, помощь поварам, поддержание порядка на кухне.",
        requirements: "Аккуратность, соблюдение санитарных норм.",
        conditions: "График 2/2, питание, обучение."
    },
    {
        id: "job-026",
        title: "Сушист",
        company: "Sushi Point",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "88 000–136 000 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "95% совпадение",
        description: "Приготовление суши и роллов, контроль качества продуктов.",
        requirements: "Опыт работы с японской кухней, знание технологических карт.",
        conditions: "Сменный график, питание, выплаты дважды в месяц."
    },
    {
        id: "job-027",
        title: "Пекарь",
        company: "Bread & Coffee",
        city: "Санкт-Петербург",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "66 000–101 200 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "91% совпадение",
        description: "Приготовление выпечки, теста и хлебобулочных изделий.",
        requirements: "Знание технологии выпечки, аккуратность.",
        conditions: "Сменный график, питание, оформление."
    },
    {
        id: "job-028",
        title: "Кондитер",
        company: "Sweet Studio",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "74 800–119 000 ₽",
        level: "Опыт от 2 лет",
        employment: "Полная занятость",
        match: "94% совпадение",
        description: "Изготовление десертов, тортов и кондитерских изделий.",
        requirements: "Опыт кондитерского производства, знание рецептур.",
        conditions: "График 5/2, питание, премии."
    },
    {
        id: "job-029",
        title: "Мойщик посуды",
        company: "City Restaurant",
        city: "Екатеринбург",
        mode: "Офлайн",
        categories: ["Общепит", "Сервис", "Офлайн"],
        salary: "46 000–66 000 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "90% совпадение",
        description: "Мытьё посуды, кухонного инвентаря и поддержание чистоты.",
        requirements: "Ответственность, аккуратность.",
        conditions: "Сменный график, питание, форма."
    },
    {
        id: "job-030",
        title: "Кухонный работник",
        company: "Food Factory",
        city: "Самара",
        mode: "Офлайн",
        categories: ["Общепит", "Сервис", "Офлайн"],
        salary: "50 600–70 400 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "89% совпадение",
        description: "Поддержание порядка на кухне, подготовка инвентаря и продуктов.",
        requirements: "Исполнительность, соблюдение санитарных норм.",
        conditions: "График 2/2, питание, стабильные выплаты."
    },
    {
        id: "job-031",
        title: "Горничная",
        company: "Royal Hotel",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Гостиницы", "Сервис", "Офлайн"],
        salary: "50 600–74 800 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "93% совпадение",
        description: "Уборка гостиничных номеров, смена белья и подготовка комнат.",
        requirements: "Аккуратность, внимательность, ответственность.",
        conditions: "Сменный график, форма, обучение."
    },
    {
        id: "job-032",
        title: "Клинер",
        company: "Clean Service",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Сервис", "Офлайн"],
        salary: "55 200–83 600 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "92% совпадение",
        description: "Уборка офисов, коммерческих помещений и общественных пространств.",
        requirements: "Аккуратность, исполнительность.",
        conditions: "Гибкие смены, инвентарь и форма предоставляются."
    },
    {
        id: "job-033",
        title: "Старший клинер",
        company: "Clean Group",
        city: "Санкт-Петербург",
        mode: "Офлайн",
        categories: ["Сервис", "Офлайн"],
        salary: "66 000–96 800 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "91% совпадение",
        description: "Контроль качества уборки и координация команды клинеров.",
        requirements: "Опыт клининга, организаторские навыки.",
        conditions: "График 5/2, премии, оформление."
    },
    {
        id: "job-034",
        title: "Администратор ресторана",
        company: "Bistro Central",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Сервис", "Офлайн"],
        salary: "79 200–119 000 ₽",
        level: "Опыт от 2 лет",
        employment: "Полная занятость",
        match: "95% совпадение",
        description: "Организация работы зала, управление персоналом и решение вопросов гостей.",
        requirements: "Опыт ресторанного сервиса, лидерские качества.",
        conditions: "График 2/2, питание, бонусы."
    },
    {
        id: "job-035",
        title: "Менеджер смены",
        company: "Fast Food City",
        city: "Казань",
        mode: "Офлайн",
        categories: ["Общепит", "Сервис", "Офлайн"],
        salary: "88 000–136 000 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "94% совпадение",
        description: "Организация смены, контроль стандартов обслуживания и работы команды.",
        requirements: "Управленческие навыки, опыт в общепите.",
        conditions: "Сменный график, премии, питание."
    },
    {
        id: "job-036",
        title: "Бариста",
        company: "Coffee Lab",
        city: "Новосибирск",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "55 200–83 600 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "92% совпадение",
        description: "Приготовление кофейных напитков, обслуживание гостей и работа с кассой.",
        requirements: "Общительность, аккуратность, желание учиться.",
        conditions: "Обучение, сменный график, скидки."
    },
    {
        id: "job-037",
        title: "Сотрудник ресепшена",
        company: "Park Hotel",
        city: "Сочи",
        mode: "Офлайн",
        categories: ["Гостиницы", "Сервис", "Офлайн"],
        salary: "59 800–88 000 ₽",
        level: "Опыт приветствуется",
        employment: "Полная занятость",
        match: "90% совпадение",
        description: "Приём гостей, регистрация заезда и выезда, работа с бронированиями.",
        requirements: "Грамотная речь, компьютерная грамотность, вежливость.",
        conditions: "Сменный график, питание, обучение."
    },
    {
        id: "job-038",
        title: "Специалист Room Service",
        company: "Premium Hotel",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Гостиницы", "Общепит", "Офлайн"],
        salary: "64 400–96 800 ₽",
        level: "Опыт приветствуется",
        employment: "Полная занятость",
        match: "91% совпадение",
        description: "Доставка заказов в номера и обслуживание гостей отеля.",
        requirements: "Вежливость, аккуратность, знание стандартов сервиса.",
        conditions: "Сменный график, питание, форма."
    },
    {
        id: "job-039",
        title: "Работник прачечной",
        company: "Hotel Service",
        city: "Краснодар",
        mode: "Офлайн",
        categories: ["Гостиницы", "Сервис", "Офлайн"],
        salary: "46 000–66 000 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "88% совпадение",
        description: "Стирка, глажка и сортировка гостиничного текстиля.",
        requirements: "Внимательность, аккуратность.",
        conditions: "График 2/2, обучение, форма."
    },
    {
        id: "job-040",
        title: "Менеджер банкетов",
        company: "Event Palace",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Гостиницы", "Сервис", "Офлайн"],
        salary: "88 000–136 000 ₽",
        level: "Опыт от 2 лет",
        employment: "Полная занятость",
        match: "95% совпадение",
        description: "Организация банкетов, координация мероприятий и взаимодействие с заказчиками.",
        requirements: "Опыт организации мероприятий, коммуникабельность.",
        conditions: "График 5/2, бонусы за мероприятия."
    },
    {
        id: "job-001",
        title: "Хостес",
        company: "Ресторан Maison",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Гостиницы", "Офлайн"],
        salary: "66 000–88 000 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "96% совпадение",
        description: "Встреча гостей, сопровождение к столикам, работа с бронированиями.",
        requirements: "Приятная коммуникация, опрятный внешний вид, грамотная речь.",
        conditions: "График 2/2, питание, обучение, выплаты два раза в месяц."
    },
    {
        id: "job-002",
        title: "Повар горячего цеха",
        company: "Food Hall",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "88 000–119 000 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "94% совпадение",
        description: "Приготовление блюд по технологическим картам, контроль качества и чистоты рабочего места.",
        requirements: "Опыт работы на кухне, знание санитарных норм.",
        conditions: "График 2/2, бесплатное питание, форма, своевременная оплата."
    },
    {
        id: "job-003",
        title: "Официант",
        company: "Urban Cafe",
        city: "Санкт-Петербург",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "70 400–110 500 ₽",
        level: "Можно без опыта",
        employment: "Полная занятость",
        match: "93% совпадение",
        description: "Обслуживание гостей, приём заказов, помощь с выбором блюд.",
        requirements: "Доброжелательность, внимательность, желание работать с людьми.",
        conditions: "Гибкий график, чаевые, питание за счёт компании."
    },
    {
        id: "job-004",
        title: "Бариста",
        company: "Coffee Point",
        city: "Казань",
        mode: "Офлайн",
        categories: ["Общепит", "Офлайн"],
        salary: "50 600–74 800 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "91% совпадение",
        description: "Приготовление кофе и напитков, обслуживание гостей, поддержание порядка.",
        requirements: "Общительность, аккуратность, готовность обучаться.",
        conditions: "Сменный график, обучение, скидки на продукцию."
    },
    {
        id: "job-005",
        title: "Администратор отеля",
        company: "Grand Hotel",
        city: "Москва",
        mode: "Офлайн",
        categories: ["Гостиницы", "Офлайн"],
        salary: "74 800–101 200 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "90% совпадение",
        description: "Заселение гостей, работа с бронированиями, консультации и решение вопросов.",
        requirements: "Грамотная речь, уверенная работа с компьютером, ответственность.",
        conditions: "Сменный график, корпоративное питание, обучение."
    },
    {
        id: "job-006",
        title: "Курьер",
        company: "Доставка 24",
        city: "Екатеринбург",
        mode: "Разъездная работа",
        categories: ["Доставка", "Офлайн"],
        salary: "79 200–127 500 ₽",
        level: "Без опыта",
        employment: "Полная или частичная занятость",
        match: "89% совпадение",
        description: "Доставка заказов клиентам по городу.",
        requirements: "Пунктуальность, смартфон, знание города.",
        conditions: "Свободный график, выплаты еженедельно, бонусы."
    },
    {
        id: "job-007",
        title: "Продавец-консультант",
        company: "Style Market",
        city: "Краснодар",
        mode: "Офлайн",
        categories: ["Продажи", "Офлайн"],
        salary: "59 800–83 600 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "88% совпадение",
        description: "Консультирование покупателей, помощь с выбором товаров, работа с кассой.",
        requirements: "Коммуникабельность, вежливость, ответственность.",
        conditions: "График 2/2, премии, скидки сотрудникам."
    },
    {
        id: "job-008",
        title: "Оператор call-центра",
        company: "Контакт",
        city: "Новосибирск",
        mode: "Удалённо",
        categories: ["Удалённо", "Офис"],
        salary: "50 600–79 200 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "87% совпадение",
        description: "Консультации клиентов по телефону, ответы на вопросы, оформление обращений.",
        requirements: "Грамотная речь, стабильный интернет, базовые навыки ПК.",
        conditions: "Удалённая работа, обучение, сменный график."
    },
    {
        id: "job-009",
        title: "Комплектовщик склада",
        company: "Logistic Pro",
        city: "Подмосковье",
        mode: "Офлайн",
        categories: ["Склад", "Офлайн"],
        salary: "70 400–105 600 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "86% совпадение",
        description: "Сборка заказов, проверка товаров и подготовка к отправке.",
        requirements: "Внимательность, аккуратность, готовность к активной работе.",
        conditions: "Сменный график, спецодежда, корпоративный транспорт."
    },
    {
        id: "job-010",
        title: "Уборщик помещений",
        company: "Business Center",
        city: "Самара",
        mode: "Офлайн",
        categories: ["Сервис", "Офлайн"],
        salary: "41 400–59 800 ₽",
        level: "Без опыта",
        employment: "Полная занятость",
        match: "85% совпадение",
        description: "Поддержание чистоты офисных помещений и общих зон.",
        requirements: "Аккуратность, ответственность, исполнительность.",
        conditions: "График 5/2, стабильные выплаты, инвентарь предоставляется."
    },
    {
        id: "job-011",
        title: "UI/UX-дизайнер",
        company: "Pixel Studio",
        city: "Москва",
        mode: "Удалённо",
        categories: ["Дизайн", "Удалённо"],
        salary: "119 000–170 000 ₽",
        level: "Middle",
        employment: "Полная занятость",
        match: "97% совпадение",
        description: "Проектирование интерфейсов сайтов и приложений, создание прототипов и дизайн-систем.",
        requirements: "Figma, UX/UI, адаптивный дизайн, портфолио.",
        conditions: "Удалённая работа, гибкий график, оформление по ТК РФ."
    },
    {
        id: "job-012",
        title: "Графический дизайнер",
        company: "Creative Lab",
        city: "Санкт-Петербург",
        mode: "Гибрид",
        categories: ["Дизайн", "Офлайн"],
        salary: "79 200–119 000 ₽",
        level: "Middle",
        employment: "Полная занятость",
        match: "94% совпадение",
        description: "Разработка рекламных материалов, баннеров, презентаций и фирменного стиля.",
        requirements: "Photoshop, Illustrator, композиция, портфолио.",
        conditions: "Гибридный формат, премии, профессиональное развитие."
    },
    {
        id: "job-013",
        title: "Веб-дизайнер",
        company: "WebCraft",
        city: "Казань",
        mode: "Удалённо",
        categories: ["Дизайн", "Удалённо"],
        salary: "88 000–136 000 ₽",
        level: "Middle",
        employment: "Полная занятость",
        match: "93% совпадение",
        description: "Создание дизайна сайтов и посадочных страниц, подготовка макетов для разработки.",
        requirements: "Figma, UI-дизайн, основы HTML и CSS.",
        conditions: "Удалённая работа, стабильная зарплата, оплачиваемый отпуск."
    },
    {
        id: "job-014",
        title: "Моушн-дизайнер",
        company: "Motion House",
        city: "Москва",
        mode: "Удалённо",
        categories: ["Дизайн", "Удалённо"],
        salary: "105 600–153 000 ₽",
        level: "Middle+",
        employment: "Полная занятость",
        match: "91% совпадение",
        description: "Создание анимации, рекламных роликов и графики для цифровых проектов.",
        requirements: "After Effects, Premiere Pro, чувство композиции.",
        conditions: "Удалённый формат, работа над интересными проектами."
    },
    {
        id: "job-015",
        title: "Дизайнер интерьеров",
        company: "Forma Design",
        city: "Екатеринбург",
        mode: "Офлайн",
        categories: ["Дизайн", "Офлайн"],
        salary: "96 800–144 500 ₽",
        level: "Опыт от 2 лет",
        employment: "Полная занятость",
        match: "90% совпадение",
        description: "Разработка дизайн-проектов квартир и коммерческих помещений.",
        requirements: "Портфолио, Archicad или Revit, 3D-визуализация.",
        conditions: "Работа в студии, проекты под ключ, премии."
    },
    {
        id: "job-016",
        title: "Frontend-разработчик",
        company: "Digital Works",
        city: "Москва",
        mode: "Удалённо",
        categories: ["IT и разработка", "Удалённо"],
        salary: "127 500–187 000 ₽",
        level: "Middle",
        employment: "Полная занятость",
        match: "96% совпадение",
        description: "Разработка интерфейсов веб-приложений и интеграция API.",
        requirements: "JavaScript, React, HTML, CSS, Git.",
        conditions: "Удалённая работа, оформление по ТК РФ."
    },
    {
        id: "job-017",
        title: "Backend-разработчик",
        company: "Core Systems",
        city: "Санкт-Петербург",
        mode: "Гибрид",
        categories: ["IT и разработка", "Офлайн"],
        salary: "144 500–212 500 ₽",
        level: "Middle+",
        employment: "Полная занятость",
        match: "95% совпадение",
        description: "Разработка серверной части приложений и API.",
        requirements: "Node.js, SQL, REST API, Git.",
        conditions: "Гибридный график, премии, обучение."
    },
    {
        id: "job-018",
        title: "Python-разработчик",
        company: "TechPoint",
        city: "Казань",
        mode: "Удалённо",
        categories: ["IT и разработка", "Удалённо"],
        salary: "136 000–204 000 ₽",
        level: "Middle",
        employment: "Полная занятость",
        match: "93% совпадение",
        description: "Разработка сервисов и автоматизация процессов.",
        requirements: "Python, FastAPI или Django, SQL.",
        conditions: "Удалённая работа, гибкий график."
    },
    {
        id: "job-019",
        title: "QA-инженер",
        company: "Quality Lab",
        city: "Москва",
        mode: "Удалённо",
        categories: ["IT и разработка", "Удалённо"],
        salary: "88 000–136 000 ₽",
        level: "Middle",
        employment: "Полная занятость",
        match: "91% совпадение",
        description: "Тестирование веб-приложений, поиск ошибок и проверка функций.",
        requirements: "Тест-дизайн, DevTools, Postman, API.",
        conditions: "Удалённый формат, оплачиваемый отпуск."
    },
    {
        id: "job-020",
        title: "Системный администратор",
        company: "IT Support",
        city: "Екатеринбург",
        mode: "Офлайн",
        categories: ["IT и разработка", "Офлайн"],
        salary: "79 200–119 000 ₽",
        level: "Опыт от 1 года",
        employment: "Полная занятость",
        match: "89% совпадение",
        description: "Обслуживание компьютеров, серверов и корпоративной сети.",
        requirements: "Windows, Linux, сети, администрирование серверов.",
        conditions: "График 5/2, стабильные выплаты."
    },];

    const categoryMap = {
    "Все": null,
    "Удалённо": "Удалённо",
    "Дизайн": "Дизайн",
    "IT и разработка": "IT и разработка",
    "Общепит": "Общепит",
    "Гостиницы": "Гостиницы",
    "Продажи": "Продажи",
    "Доставка": "Доставка",
    "Склад": "Склад",
    "Сервис": "Сервис",
    "Офлайн": "Офлайн"
};

    const rail = document.querySelector(".rail");
    const categoryInputs = document.querySelectorAll('.chips input[name="cat"]');
    const liveCounter = document.querySelector(".live");
    const viewAllLink = document.querySelector(".section-head a");

    if (!rail || categoryInputs.length === 0) {
        console.error(TAG, "Не найдены элементы вакансий или категории");
        return;
    }

    let favorites = [];

    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        favorites = Array.isArray(stored) ? stored : [];
    } catch (error) {
        console.warn(TAG, "Не удалось загрузить избранное", error);
    }

    const originalCards = [...rail.querySelectorAll(".card")];

while (originalCards.length < jobs.length) {
    const template = originalCards[0].cloneNode(true);
    rail.appendChild(template);
    originalCards.push(template);
}

originalCards.forEach((card, index) => {
    if (index >= jobs.length) {
        card.remove();
    }
});

    function log(message, data) {
        console.log(TAG, message, data || "");
    }

    function saveFavorites() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        } catch (error) {
            console.error(TAG, "Ошибка сохранения избранного", error);
        }
    }

    function formatSalary(salary) {
        return salary.replace(/\s/g, " ");
    }

    function getJob(id) {
        return jobs.find(job => job.id === id);
    }

    function createStyles() {
        if (document.getElementById("jobsFunctionalStyles")) return;

        const style = document.createElement("style");
        style.id = "jobsFunctionalStyles";
        style.textContent = `
            .jobs-overlay {
                position: fixed;
                inset: 0;
                z-index: 100001;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 16px;
                background: rgba(0,0,0,.78);
                backdrop-filter: blur(9px);
                -webkit-backdrop-filter: blur(9px);
            }
            .jobs-overlay.is-open { display: flex; }
            .jobs-dialog {
                position: relative;
                width: 100%;
                max-width: 480px;
                max-height: 88dvh;
                overflow-y: auto;
                padding: 25px 21px;
                border: 1px solid rgba(217,183,121,.25);
                border-radius: 23px;
                background: #15120e;
                color: #f3ece0;
                box-shadow: 0 25px 100px rgba(0,0,0,.6);
            }
            .jobs-dialog h2 {
                margin: 12px 35px 8px 0;
                font-family: Fraunces, Georgia, serif;
                font-size: 25px;
                font-weight: 500;
            }
            .jobs-dialog p {
                margin: 12px 0;
                color: #bdb2a0;
                font-size: 13px;
                line-height: 1.65;
            }
            .jobs-dialog h3 {
                margin-top: 20px;
                color: #d9b779;
                font-size: 13px;
            }
            .jobs-dialog .jobs-salary {
                color: #f2dcab;
                font-size: 20px;
                font-weight: 800;
            }
            .jobs-close {
                position: absolute;
                top: 14px;
                right: 14px;
                width: 36px;
                height: 36px;
                border: 1px solid rgba(255,255,255,.12);
                border-radius: 11px;
                background: rgba(255,255,255,.05);
                color: #fff;
                font-size: 23px;
                cursor: pointer;
            }
            .jobs-action {
                width: 100%;
                min-height: 52px;
                margin-top: 16px;
                border: 0;
                border-radius: 14px;
                background: linear-gradient(110deg,#d9b779,#f2dcab);
                color: #1a150c;
                font-weight: 800;
                cursor: pointer;
            }
            .jobs-list-item {
                display: block;
                width: 100%;
                margin-top: 10px;
                padding: 14px;
                border: 1px solid rgba(255,244,220,.12);
                border-radius: 14px;
                background: rgba(255,248,232,.04);
                color: #f3ece0;
                text-align: left;
                cursor: pointer;
            }
            .jobs-list-item strong { display:block; margin-bottom:6px; }
            .jobs-list-item small { color:#bdb2a0; }
            .card.is-hidden { display:none !important; }
            .save.is-saved { color:#d9b779; border-color:#d9b779; }
            .save.is-saved svg { fill:rgba(217,183,121,.25); }
            .card, .card .go { cursor:pointer; }
        `;
        document.head.appendChild(style);
    }

    createStyles();

    const overlay = document.createElement("div");
    overlay.className = "jobs-overlay";
    overlay.id = "jobsOverlay";
    overlay.innerHTML = `
        <div class="jobs-dialog" role="dialog" aria-modal="true">
            <button class="jobs-close" type="button" aria-label="Закрыть">×</button>
            <div class="jobs-content"></div>
        </div>
    `;
    document.body.appendChild(overlay);

    const dialogContent = overlay.querySelector(".jobs-content");

    function closeOverlay() {
        overlay.classList.remove("is-open");
        dialogContent.innerHTML = "";
    }

    function openOverlay(content) {
        dialogContent.innerHTML = content;
        overlay.classList.add("is-open");
    }

    overlay.querySelector(".jobs-close").addEventListener("click", closeOverlay);

    overlay.addEventListener("click", event => {
        if (event.target === overlay) closeOverlay();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeOverlay();
    });

    function openJob(job) {
        if (!job) return;

        openOverlay(`
            <div class="eyebrow">ВАКАНСИЯ · ${job.category}</div>
            <h2>${job.title}</h2>
            <p>${job.company} · ${job.city} · ${job.mode}</p>
            <div class="jobs-salary">${formatSalary(job.salary)} <small>/ мес</small></div>
            <p>${job.employment} · ${job.level}</p>
            <h3>О вакансии</h3>
            <p>${job.description}</p>
            <h3>Требования</h3>
            <p>${job.requirements}</p>
            <h3>Условия</h3>
            <p>${job.conditions}</p>
            <button class="jobs-action" type="button" data-apply="${job.id}">
                Откликнуться
            </button>
        `);
    }

    function renderCard(card, job, index) {
        card.dataset.jobId = job.id;
        card.dataset.category = job.category;
        card.dataset.mode = job.mode;

        card.querySelector(".logo").textContent = job.company.charAt(0);
        card.querySelector(".match").textContent = job.match;
        card.querySelector("h3").textContent = job.title;
        card.querySelector("small").textContent =
            `${job.company} · ${job.city} · ${job.mode}`;

        const meta = card.querySelector(".meta");
        meta.innerHTML = `
            <span>${job.employment}</span>
            <span>${job.level}</span>
        `;

        card.querySelector(".pay").innerHTML =
            `${formatSalary(job.salary)} <em>/ мес</em>`;

        const saveButton = card.querySelector(".save");
        saveButton.classList.toggle("is-saved", favorites.includes(job.id));
        saveButton.setAttribute(
            "aria-label",
            favorites.includes(job.id) ? "Убрать из избранного" : "В избранное"
        );

        if (index === 1) {
            card.querySelector(".logo").classList.add("alt");
        }

        saveButton.addEventListener("click", event => {
            event.stopPropagation();

            if (favorites.includes(job.id)) {
                favorites = favorites.filter(id => id !== job.id);
            } else {
                favorites.push(job.id);
            }

            saveFavorites();
            renderCard(card, job, index);
            log("Избранное обновлено", job.id);
        });

        card.addEventListener("click", event => {
            if (event.target.closest(".save")) return;
            openJob(job);
        });
    }

    originalCards.forEach((card, index) => {
        const job = jobs[index];
        if (job) renderCard(card, job, index);
    });

    function updateCategory() {
    const selected = document.querySelector('.chips input[name="cat"]:checked');
    const label = selected?.parentElement?.querySelector("span")?.textContent.trim() || "Все";
    const filter = categoryMap[label];

    originalCards.forEach(card => {
        const job = getJob(card.dataset.jobId);
        const visible = !filter || job?.categories?.includes(filter);
        card.classList.toggle("is-hidden", !visible);
    });

    log("Категория выбрана", label);
}

    categoryInputs.forEach(input => {
        input.addEventListener("change", updateCategory);
    });

    if (viewAllLink) {
        viewAllLink.addEventListener("click", event => {
            event.preventDefault();

            const items = jobs.map(job => `
                <button class="jobs-list-item" type="button" data-open-job="${job.id}">
                    <strong>${job.title}</strong>
                    <small>${job.company} · ${job.city} · ${job.salary}</small>
                </button>
            `).join("");

            openOverlay(`
                <div class="eyebrow">EXPLORER JOBS</div>
                <h2>Все вакансии</h2>
                <p>Доступные вакансии в каталоге</p>
                ${items}
            `);
        });
    }

    overlay.addEventListener("click", event => {
        const item = event.target.closest("[data-open-job]");
        if (item) openJob(getJob(item.dataset.openJob));

        const applyButton = event.target.closest("[data-apply]");
        if (applyButton) {
            closeOverlay();
            const applicationButton = document.getElementById("openApplicationButton");

            if (applicationButton) {
                applicationButton.click();
            } else {
                alert("Сначала необходимо открыть анкету соискателя.");
            }
        }
    });

    const initialCount = jobs.length;
    if (liveCounter) {
        liveCounter.innerHTML = `<i></i> ${initialCount + 1890} вакансии в каталоге`;
    }

    updateCategory();
    log("Интерфейс вакансий инициализирован", { count: jobs.length });

})();











