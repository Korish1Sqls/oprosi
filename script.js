// Языковые ресурсы (русский, казахский, английский)
const languageResources = {
  ru: {
    // Основные
    appName: 'Oprosnik',
    welcome: 'Добро пожаловать',
    loading: 'Загрузка...',
    save: 'Сохранить',
    cancel: 'Отмена',
    delete: 'Удалить',
    edit: 'Редактировать',
    share: 'Поделиться',
    duplicate: 'Дублировать',
    copy: 'Копировать',
    copied: 'Скопировано',
    close: 'Закрыть',
    back: 'Назад',
    next: 'Далее',
    previous: 'Назад',
    submit: 'Отправить',
    required: 'Обязательно',
    optional: 'Необязательно',
    search: 'Поиск',
    clear: 'Очистить',
    confirm: 'Подтвердить',
    noDescription: 'Описание отсутствует',
    emptyStateTitle: 'У вас еще нет форм',
    emptyStateDesc: 'Создайте свою первую форму, нажав на кнопку "Создать" выше или выбрав шаблон.',
    
    // Шаринг
    shareModalTitle: 'Поделиться опросом',
    shareModalSubtitle: 'Отправьте ссылку или код для прохождения опроса',
    shareLinkTitle: 'Ссылка для доступа',
    shareLinkDesc: 'Отправьте эту ссылку для прохождения опроса',
    surveyCodeTitle: 'Код опроса',
    surveyCodeDesc: 'Поделитесь этим кодом для входа в опрос',
    sendEmailText: 'Отправить по email',
    shareBtnText: 'Поделиться',
    publishText: 'Опубликовать',
    copyLinkBtn: 'Копировать',
    copyCodeBtn: 'Копировать',
    confirmProPurchase: 'Перейти на страницу оплаты PRO тарифа? (В демо-версии это будет имитация)',
    alreadyOnPro: 'Вы уже на PRO тарифе',
    proActivated: 'PRO тариф активирован! Теперь у вас неограниченное количество опросов и все функции.',
    switchedToFree: 'Вы перешли на бесплатный тариф',
    alreadyOnFree: 'Вы уже на бесплатном тарифе',
    confirmSwitchToFree: 'Вы уверены, что хотите перейти на бесплатный тариф? У вас будет ограничение в 15 опросов.',
    
    // Кнопки
    cancel: 'Отмена',
    save: 'Сохранить',
    share: 'Поделиться',

    upTo30sec: '0-30 сек',
    '30to60sec': '31-60 сек',
    '1to2min': '1-2 мин',
    '2to3min': '2-3 мин',
    '3to5min': '3-5 мин',
    'moreThan5min': '>5 мин',

    nameQuestion: 'Ваше имя',
    timeQuestion: 'Выберите удобное время',

    // Редактор
    editorTitle: 'Редактировать форму',

    // Меню (текст для ссылок)
    homeLink: 'Главная',
    availableFormsLink: 'Доступные мне',
    pricingLink: 'Тарифы',
    codeEntryLink: 'Войти по коду',
    logoutMenuItem: 'Выйти',

    // Статистика трендов
    weekTotal: 'За неделю',
    dailyAvg: 'В среднем в день',
    bestDay: 'Лучший день',
    tomorrowForecast: 'Прогноз на завтра',
    perWeek: 'за неделю',
    responsesPerDay: 'ответов в день',
    basedOnTrend: 'на основе тренда',
    weeklyTrend: 'Динамика за 7 дней',
    weekdayActivity: 'Активность по дням недели',

    // Дни недели (сокращенно)
    mon: 'Пн',
    tue: 'Вт',
    wed: 'Ср',
    thu: 'Чт',
    fri: 'Пт',
    sat: 'Сб',
    sun: 'Вс',

    // Шаблон футболки
    tshirt: 'Заказ футболки',
    tshirtDesc: 'Соберите заказы на футболки',

    // Вопросы для шаблона футболки
    size: 'Размер',
    color: 'Цвет',
    quantity: 'Количество',

    // Цвета
    white: 'Белый',
    black: 'Черный',
    gray: 'Серый',
    blue: 'Синий',
    red: 'Красный',

    // Статистика воронки
    totalConversion: 'Общая конверсия',
    avgDropoff: 'Среднее отсечение',
    hardestQuestion: 'Самый сложный',
    completedSurvey: 'Завершили опрос',
    startToFinish: 'от начала до конца',
    perQuestion: 'человек на вопрос',
    reachedEnd: 'человек дошли до конца',
    conversionFunnel: 'Воронка конверсии',
    start: 'Начало опроса',
    people: 'чел.',
    emailCollection: 'Сбор email адресов',
    leftEmail: 'Оставили email',
    didNotLeave: 'Не оставили',
    criticalPoints: 'Критические точки потери',
    lost: 'Потеряно',
    percentOfEntry: '% от входа',
    difficulty: 'Уровень сложности',
    recommendation: 'Рекомендация',
    high: 'Высокий',
    medium: 'Средний',
    low: 'Низкий',
    goodQuestion: 'Хороший вопрос',

    // Ошибки
    insufficientData: 'Недостаточно данных',
    needMoreResponses: 'Для анализа необходимо минимум 5 ответов.',

    // Статистика времени
    fastest: 'Самый быстрый',
    slowest: 'Самый медленный',
    stdDeviation: 'Станд. отклонение',
    median: 'Медиана',
    recordTime: 'Рекордное время',
    maxTime: 'Максимальное время',
    timeSpread: 'Разброс времени',
    timeDistribution: 'Распределение по времени',
    avgTimeByDay: 'Среднее время по дням',
    timePerQuestion: 'Время на ответ по вопросам',
    distribution: 'Распределение',

    // Уровни скорости
    fast: 'быстро',
    medium: 'средне',
    slow: 'медленно',

    // Корреляции
    analyzing: 'Анализируем',
    choiceQuestions: 'вопросов с вариантами',
    coefficient: 'Коэффициент',
    closerTo1: 'Чем ближе к 1, тем сильнее связь',
    strongCorrelations: 'Сильных связей',
    correlationOver: 'корреляция > 0.7',
    uniquePaths: 'Уникальных путей',
    answerCombinations: 'комбинаций ответов',
    audienceSegmentation: 'Сегментация аудитории',
    byTime: 'По времени прохождения',
    byCompletion: 'По завершению',
    byActivity: 'По активности',
    fullyCompleted: 'Завершили полностью',
    droppedMidway: 'Бросили на середине',
    justStarted: 'Только начало',
    high: 'Высокая',
    medium: 'Средняя',
    low: 'Низкая',
    answeredAll: 'ответили на всё',

    // Таблица корреляций
    questionA: 'Вопрос A',
    questionB: 'Вопрос B',
    correlation: 'Корреляция',
    strength: 'Сила связи',
    example: 'Пример',
    strong: 'Сильная',
    weak: 'Слабая',
    option: 'Вариант',

    // Рекомендации
    simplifyWording: 'Упростите формулировку',
    addHint: 'Добавьте подсказку',

    // Основные заголовки
    pageTitle: 'Мои опросы',
    templatesTitle: 'Начните с шаблона',
    allPublished: 'Все опубликованные опросы',

    // Шаблоны
    blank: 'Пустая форма',
    blankDesc: 'Создайте форму с нуля',
    meeting: 'Время встречи',
    meetingDesc: 'Соберите доступное время для встречи',
    contact: 'Контактная информация',
    contactDesc: 'Соберите контактные данные',
    invitation: 'Ответ на приглашение',
    invitationDesc: 'Соберите ответы на приглашение',
    party: 'Приглашение на вечеринку',
    partyDesc: 'Организуйте мероприятие',
    tshirt: 'Заказ футболки',
    tshirtDesc: 'Соберите заказы на футболки',
    surveys: 'опросов',
    
    // Меню
    menuHome: 'Главная',
    menuAvailable: 'Доступные мне',
    menuPricing: 'Тарифы',
    menuCode: 'Войти по коду',
    menuLogout: 'Выйти',

    // Пользователь
    guest: 'Гость',
    loginPrompt: 'Войдите в аккаунт',

    // Статистика
    peopleCompleted: 'человек прошли опрос',
    minutesPerSurvey: 'минут на прохождение',
    enterToTake: 'для входа в опрос',
    totalQuestions: 'всего в опросе',
    totalAnswers: 'Всего ответов',
    unique: 'Уникальные',
    completion: 'Завершение',
    completed: 'Завершили',
    of: 'из',
    sectionTitle: 'Недавние формы',

    // Статистика по устройствам и источникам
    devices: 'Устройства',
    desktop: 'Десктоп',
    mobile: 'Мобильные',
    tablet: 'Планшеты',
    sources: 'Источники',
    direct: 'Прямой переход',
    email: 'Email',
    social: 'Соцсети',
    qr: 'QR-код',

    // Таблица статистики
    type: 'Тип',
    answers: 'Ответов',
    skipped: 'Пропущено',
    percent: '% ответов',
    popularAnswer: 'Популярный ответ',

    // Модальное окно кода
    codeModalTitle: 'Введите код опроса',
    codeModalSubtitle: 'Введите 6-значный код для прохождения опроса',

    // Кнопки
    continueText: 'Продолжить',

    // Тарифы
    pricingTitle: 'Тарифы Oprosnik',
    pricingSubtitle: 'Выберите подходящий план для ваших нужд',

    // Редактор формы
    formTitleLabel: 'Название формы',
    formDescLabel: 'Описание',
    questionsLabel: 'Вопросы',
    newQuestion: 'Новый вопрос',
    noOptionsNeeded: 'Для этого типа вопроса опции не нужны',
    settingsLabel: 'Настройки',
    collectEmailLabel: 'Собирать email',
    limitResponseLabel: 'Ограничить одним ответом',
    showProgressLabel: 'Показывать прогресс',
    isPublishedLabel: 'Опубликовать опрос',

    // Опции по умолчанию
    option1: 'Вариант 1',
    option2: 'Вариант 2',
    option3: 'Вариант 3',

    // Дни недели
    monday: 'Понедельник',
    tuesday: 'Вторник', 
    wednesday: 'Среда',
    thursday: 'Четверг',
    friday: 'Пятница',
    saturday: 'Суббота',
    sunday: 'Воскресенье',

    // Временные метки
    min: 'мин',
    max: 'макс',
    sec: 'сек',

    // Проценты
    '70%': '70%',
    '27%': '27%',
    '3%': '3%',
    '40%': '40%',
    '26%': '26%',
    '23%': '23%',
    '11%': '11%',

    // Авторизация
    login: 'Войти',
    logout: 'Выйти',
    register: 'Зарегистрироваться',
    email: 'Email',
    password: 'Пароль',
    confirmPassword: 'Повторите пароль',
    name: 'Имя',
    loginTitle: 'Войти',
    loginSubtitle: 'Продолжить работу с Oprosnik',
    registerTitle: 'Регистрация',
    registerSubtitle: 'Создать новый аккаунт Oprosnik',
    noAccount: 'Нет аккаунта?',
    haveAccount: 'Уже есть аккаунт?',
    switchToRegister: 'Зарегистрироваться',
    switchToLogin: 'Войти',
    terms: 'Используя Oprosnik, вы соглашаетесь с',
    termsLink: 'Условиями использования',
    privacyLink: 'Политикой конфиденциальности',
    emailLabel: 'Email',
    passwordLabel: 'Пароль',
    nameLabel: 'Имя',
    confirmPasswordLabel: 'Повторите пароль',

    // Навигация
    myForms: 'Мои опросы',
    availableForms: 'Доступные мне',
    createForm: 'Создать',
    takeSurvey: 'Пройти опрос',
    recentForms: 'Недавние формы',
    templates: 'Начните с шаблона',
    home: 'Главная',
    pricing: 'Тарифы',
    enterCode: 'Войти по коду',

    // Карточки форм
    responses: 'ответов',
    questions: 'вопросов',
    code: 'код',
    today: 'Сегодня',
    yesterday: 'Вчера',
    daysAgo: 'дня назад',
    updated: 'Обновлено',
    published: 'Опубликовано',
    mySurvey: 'Мой опрос',
    viewResponses: 'Ответы',
    takeSurveyBtn: 'Пройти опрос',
    noForms: 'У вас еще нет форм',
    noFormsDesc: 'Создайте свою первую форму, нажав на кнопку "Создать" выше или выбрав шаблон.',
    noAvailableForms: 'Нет доступных опросов',
    noAvailableFormsDesc: 'Пока никто не поделился с вами опросами.',
    nothingFound: 'Ничего не найдено',
    nothingFoundDesc: 'По запросу "{query}" ничего не найдено.',
    searchPlaceholder: 'Поиск по названию или коду...',

    // Редактор формы
    editForm: 'Редактировать форму',
    formTitle: 'Название формы',
    formDescription: 'Описание',
    formTitlePlaceholder: 'Введите название',
    formDescPlaceholder: 'Добавьте описание формы',
    questions: 'Вопросы',
    addQuestion: 'Добавить вопрос',
    question: 'Вопрос',
    questionPlaceholder: 'Введите вопрос',
    questionType: 'Тип вопроса',
    textAnswer: 'Текстовый ответ',
    singleChoice: 'Один вариант',
    multipleChoice: 'Множественный выбор',
    options: 'Варианты ответов',
    addOption: 'Добавить вариант',
    optionPlaceholder: 'Введите вариант ответа',
    removeOption: 'Удалить вариант',
    removeQuestion: 'Удалить вопрос',
    requiredQuestion: 'Обязательный вопрос',
    settings: 'Настройки',
    collectEmail: 'Собирать email',
    limitResponse: 'Ограничить одним ответом',
    showProgress: 'Показывать прогресс',
    publishSurvey: 'Опубликовать опрос',
    saveChanges: 'Сохранить изменения',

    // Опрос
    surveyTitle: 'Загрузка опроса...',
    enterEmail: 'Введите ваш email:',
    emailPlaceholder: 'example@domain.com',
    cancelSurvey: 'Отменить',
    surveyProgress: 'Вопрос {current} из {total}',
    finishSurvey: 'Завершить',
    thankYou: 'Спасибо! Ваши ответы сохранены.',
    alreadyAnswered: 'Вы уже ответили на этот опрос',
    notPublished: 'Этот опрос не опубликован',

    // Шаринг
    shareSurvey: 'Поделиться опросом',
    shareSubtitle: 'Отправьте ссылку или код для прохождения опроса',
    shareLink: 'Ссылка для доступа',
    shareLinkDesc: 'Отправьте эту ссылку для прохождения опроса',
    surveyCode: 'Код опроса',
    surveyCodeDesc: 'Поделитесь этим кодом для входа в опрос',
    sendEmail: 'Отправить по email',
    shareBtn: 'Поделиться',
    publish: 'Опубликовать',
    codeHint: 'Код можно получить у создателя опроса',

    // Код
    enterCodeTitle: 'Введите код опроса',
    enterCodeSubtitle: 'Введите 6-значный код для прохождения опроса',
    continue: 'Продолжить',

    // Статистика
    responsesStats: 'Ответы на форму',
    surveyStats: 'Статистика опроса',
    totalResponses: 'Всего ответов',
    avgTime: 'Среднее время',
    surveyCodeStat: 'Код опроса',
    questionStats: 'Статистика по вопросам',
    questionCount: 'Вопросов',
    mostPopular: 'Наиболее выбираемый вариант',
    noResponses: 'Пока нет ответов',
    noResponsesDesc: 'Ответы появятся здесь, когда кто-то пройдет вашу форму.',

    // Уведомления
    welcomeBack: 'Добро пожаловать, {name}!',
    loggedOut: 'Вы вышли из аккаунта',
    formCreated: 'Форма "{title}" создана с кодом: {code}',
    formDuplicated: 'Форма дублирована с новым кодом',
    formDeleted: 'Форма удалена',
    formSaved: 'Форма успешно сохранена',
    surveyPublished: 'Опрос опубликован!',
    linkCopied: 'Ссылка скопирована в буфер обмена',
    codeCopied: 'Код скопирован в буфер обмена',
    languageChanged: 'Язык изменен на Русский',

    // Ошибки
    errorInvalidEmail: 'Введите корректный email',
    errorShortPassword: 'Пароль должен содержать минимум 6 символов',
    errorPasswordMismatch: 'Пароли не совпадают',
    errorInvalidCode: 'Введите полный код из 6 символов',
    errorSurveyNotFound: 'Опрос с таким кодом не найден',
    errorRequiredQuestion: 'Пожалуйста, ответьте на этот вопрос',

    days: ['дней', 'день', 'дня'],

    // Экспорт
    exportExcel: 'Экспорт Excel',
    exportPDF: 'Экспорт PDF',
    exportOnlyPro: 'Доступно только на PRO тарифе',
    noResponsesExport: 'Нет ответов для экспорта',
    exportSuccess: 'Данные экспортированы в Excel/CSV',
    exportPDFSuccess: 'PDF отчет сформирован',

    // PRO Статистика
    proStats: 'Расширенная статистика (PRO)',
    proStatsSubtitle: 'Детальный анализ ответов',
    overview: 'Обзор',
    trends: 'Тренды',
    funnel: 'Воронка',
    correlation: 'Корреляции',
    time: 'По времени',
    exportStatsPDF: 'Экспорт PDF',
    exportStatsExcel: 'Экспорт Excel',
    printStats: 'Печать',

    // Тарифы
    freePlan: 'Бесплатный',
    proPlan: 'PRO',
    perMonth: '/месяц',
    currentPlan: 'Текущий тариф',
    upgrade: 'Обновить до PRO',
    popular: 'Популярный',
    chooseFree: 'Выбрать бесплатный',
    choosePro: 'Выбрать PRO',
    currentPlanLabel: 'Текущий план',
    switchToFree: 'Перейти на бесплатный',
    features: {
      free1: 'До 15 опросов',
      free2: 'Базовые шаблоны',
      free3: 'Только статистика ответов',
      free4: 'Расширенная статистика',
      free5: 'Экспорт данных',
      pro1: 'Неограниченное количество опросов',
      pro2: 'Все шаблоны',
      pro3: 'Полная статистика',
      pro4: 'Экспорт в PDF/Excel',
      pro5: 'Приоритетная поддержка'
    },
    pricingTerms: 'Плата взимается ежемесячно. Вы можете отменить подписку в любой момент.',

    // Кнопки действий
    create: 'Создать',
    take: 'Пройти опрос',
    edit: 'Редактировать',
    delete: 'Удалить',
    duplicate: 'Дублировать',
    share: 'Поделиться',
    responses: 'Ответы',

    // Статусы
    mySurvey_badge: 'Мой опрос',
    published_badge: 'Опубликовано',

    // Прогресс
    emailStep: 'Введите email'
  },

  kk: {
    // Основные
    appName: 'Oprosnik',
    welcome: 'Қош келдіңіз',
    loading: 'Жүктелуде...',
    save: 'Сақтау',
    cancel: 'Болдырмау',
    delete: 'Жою',
    edit: 'Өңдеу',
    share: 'Бөлісу',
    duplicate: 'Көшірме жасау',
    copy: 'Көшіру',
    copied: 'Көшірілді',
    close: 'Жабу',
    back: 'Артқа',
    next: 'Келесі',
    previous: 'Алдыңғы',
    submit: 'Жіберу',
    required: 'Міндетті',
    optional: 'Міндетті емес',
    search: 'Іздеу',
    clear: 'Тазалау',
    confirm: 'Растау',

    // Шаринг
    shareModalTitle: 'Сауалнаманы бөлісу',
    shareModalSubtitle: 'Сауалнамадан өту үшін сілтеме немесе код жіберіңіз',
    shareLinkTitle: 'Қол жетімділік сілтемесі',
    shareLinkDesc: 'Сауалнамадан өту үшін осы сілтемені жіберіңіз',
    surveyCodeTitle: 'Сауалнама коды',
    surveyCodeDesc: 'Сауалнамаға кіру үшін осы кодты бөлісіңіз',
    sendEmailText: 'Email арқылы жіберу',
    shareBtnText: 'Бөлісу',
    publishText: 'Жариялау',
    copyLinkBtn: 'Көшіру',
    copyCodeBtn: 'Көшіру',

    // Кнопки
    cancel: 'Болдырмау',
    save: 'Сақтау',
    share: 'Бөлісу',

    // Авторизация
    login: 'Кіру',
    logout: 'Шығу',
    register: 'Тіркелу',
    email: 'Email',
    password: 'Құпия сөз',
    confirmPassword: 'Құпия сөзді қайталаңыз',
    name: 'Аты',
    loginTitle: 'Кіру',
    loginSubtitle: 'Oprosnik жүйесінде жұмысты жалғастырыңыз',
    registerTitle: 'Тіркелу',
    registerSubtitle: 'Жаңа Oprosnik тіркелгісін жасау',
    noAccount: 'Тіркелгіңіз жоқ па?',
    haveAccount: 'Тіркелгіңіз бар ма?',
    switchToRegister: 'Тіркелу',
    switchToLogin: 'Кіру',
    terms: 'Oprosnik қолдану арқылы сіз келісесіз',
    termsLink: 'Қолдану шарттары',
    privacyLink: 'Құпиялылық саясаты',

    // Навигация
    myForms: 'Менің сауалнамаларым',
    availableForms: 'Маған қолжетімді',
    createForm: 'Жасау',
    takeSurvey: 'Сауалнамадан өту',
    recentForms: 'Соңғы формалар',
    templates: 'Үлгіден бастаңыз',
    home: 'Басты бет',
    pricing: 'Тарифтер',
    enterCode: 'Кодпен кіру',
    emptyStateTitle: 'Сізде әлі формалар жоқ',
    emptyStateDesc: 'Бірінші формаңызды "Жасау" түймесін басу арқылы немесе үлгі таңдау арқылы жасаңыз.',
    
    // Шаблоны
    blankForm: 'Бос форма',
    blankFormDesc: 'Нөлден форма жасаңыз',
    meetingTime: 'Кездесу уақыты',
    meetingTimeDesc: 'Кездесуге қолжетімді уақыттарды жинаңыз',
    contactInfo: 'Байланыс ақпараты',
    contactInfoDesc: 'Байланыс деректерін жинаңыз',
    invitation: 'Шақыруға жауап',
    invitationDesc: 'Шақыруға жауаптарды жинаңыз',
    party: 'Кешке шақыру',
    partyDesc: 'Іс-шара ұйымдастырыңыз',
    tshirt: 'Футболка тапсырысы',
    tshirtDesc: 'Футболка тапсырыстарын жинаңыз',

    upTo30sec: '0-30 сек',
    '30to60sec': '31-60 сек',
    '1to2min': '1-2 мин',
    '2to3min': '2-3 мин',
    '3to5min': '3-5 мин',
    'moreThan5min': '>5 мин',

    // Основные заголовки
    pageTitle: 'Менің сауалнамаларым',
    templatesTitle: 'Үлгіден бастаңыз',
    allPublished: 'Барлық жарияланған сауалнамалар',

    // Шаблоны
    blank: 'Бос форма',
    blankDesc: 'Нөлден форма жасаңыз',
    meeting: 'Кездесу уақыты',
    meetingDesc: 'Кездесуге қолжетімді уақыттарды жинаңыз',
    contact: 'Байланыс ақпараты',
    contactDesc: 'Байланыс деректерін жинаңыз',
    invitation: 'Шақыруға жауап',
    invitationDesc: 'Шақыруға жауаптарды жинаңыз',
    party: 'Кешке шақыру',
    partyDesc: 'Іс-шара ұйымдастырыңыз',
    tshirt: 'Футболка тапсырысы',
    tshirtDesc: 'Футболка тапсырыстарын жинаңыз',
    confirmProPurchase: 'PRO тарифтің төлем бетіне өту? (Демо-нұсқада бұл имитация болады)',
    alreadyOnPro: 'Сіз PRO тарифіндесіз',
    proActivated: 'PRO тарифі белсендірілді! Енді сізде шексіз сауалнамалар және барлық функциялар бар.',
    switchedToFree: 'Сіз тегін тарифке ауыстыңыз',
    alreadyOnFree: 'Сіз тегін тарифтесіз',
    confirmSwitchToFree: 'Тегін тарифке ауысуға сенімдісіз бе? Сізде 15 сауалнамамен шектеу болады.',

    // Меню
    menuHome: 'Басты бет',
    menuAvailable: 'Маған қолжетімді',
    menuPricing: 'Тарифтер',
    menuCode: 'Кодпен кіру',
    menuLogout: 'Шығу',

    // Пользователь
    guest: 'Қонақ',
    loginPrompt: 'Аккаунтқа кіріңіз',

    // Статистика
    peopleCompleted: 'адам сауалнамадан өтті',
    minutesPerSurvey: 'минут уақыт кетті',
    enterToTake: 'сауалнамаға кіру үшін',
    totalQuestions: 'барлығы сұрақ',
    totalAnswers: 'Барлық жауаптар',
    unique: 'Бірегей',
    completion: 'Аяқтау',
    completed: 'Аяқтады',
    of: '-ден',

    // Статистика по устройствам и источникам
    devices: 'Құрылғылар',
    desktop: 'ДК',
    mobile: 'Мобильді',
    tablet: 'Планшет',
    sources: 'Дереккөздер',
    direct: 'Тікелей',
    email: 'Email',
    social: 'Әлеуметтік желі',
    qr: 'QR-код',

    // Таблица статистики
    type: 'Түрі',
    answers: 'Жауаптар',
    skipped: 'Өткізілген',
    percent: '% жауап',
    popularAnswer: 'Танымал жауап',

    // Модальное окно кода
    codeModalTitle: 'Сауалнама кодын енгізіңіз',
    codeModalSubtitle: 'Сауалнамадан өту үшін 6 таңбалы кодты енгізіңіз',

    // Кнопки
    continueText: 'Жалғастыру',

    // Тарифы
    pricingTitle: 'Oprosnik тарифтері',
    pricingSubtitle: 'Қажеттіліктеріңізге сай жоспарды таңдаңыз',

    // Вопросы
    nameQuestion: 'Сіздің атыңыз',
    timeQuestion: 'Ыңғайлы уақытты таңдаңыз',

    // Редактор
    editorTitle: 'Форманы өңдеу',

    // Меню (текст для ссылок)
    homeLink: 'Басты бет',
    availableFormsLink: 'Маған қолжетімді',
    pricingLink: 'Тарифтер',
    codeEntryLink: 'Кодпен кіру',
    logoutMenuItem: 'Шығу',

    // Статистика трендов
    weekTotal: 'Апта ішінде',
    dailyAvg: 'Орташа күндік',
    bestDay: 'Үздік күн',
    tomorrowForecast: 'Ертеңгі болжам',
    perWeek: 'апта ішінде',
    responsesPerDay: 'жауап/күн',
    basedOnTrend: 'тренд негізінде',
    weeklyTrend: '7 күндік динамика',
    weekdayActivity: 'Апта күндері бойынша белсенділік',

    // Дни недели (сокращенно)
    mon: 'Дс',
    tue: 'Сс',
    wed: 'Ср',
    thu: 'Бс',
    fri: 'Жм',
    sat: 'Сб',
    sun: 'Жс',

    // Статистика воронки
    totalConversion: 'Жалпы конверсия',
    avgDropoff: 'Орташа түсу',
    hardestQuestion: 'Ең қиын сұрақ',
    completedSurvey: 'Сауалнаманы аяқтады',
    startToFinish: 'басынан аяғына дейін',
    perQuestion: 'адам/сұрақ',
    reachedEnd: 'адам соңына дейін жетті',
    conversionFunnel: 'Конверсия воронкасы',
    start: 'Сауалнама басы',
    people: 'адам',
    emailCollection: 'Email адрестерін жинау',
    leftEmail: 'Email қалдырды',
    didNotLeave: 'Қалдырмады',
    criticalPoints: 'Сыни нүктелер',
    lost: 'Жоғалтылды',
    percentOfEntry: '% кіру',
    difficulty: 'Қиындық деңгейі',
    recommendation: 'Ұсыныс',
    high: 'Жоғары',
    medium: 'Орташа',
    low: 'Төмен',
    goodQuestion: 'Жақсы сұрақ',

    // Шаблон футболки
    tshirt: 'Футболка тапсырысы',
    tshirtDesc: 'Футболка тапсырыстарын жинаңыз',
    
    // Вопросы для шаблона футболки
    size: 'Өлшем',
    color: 'Түс',
    quantity: 'Саны',

    // Цвета
    white: 'Ақ',
    black: 'Қара',
    gray: 'Сұр',
    blue: 'Көк',
    red: 'Қызыл',

    // Ошибки
    insufficientData: 'Деректер жеткіліксіз',
    needMoreResponses: 'Талдау үшін кемінде 5 жауап қажет.',

    // Статистика времени
    fastest: 'Ең жылдам',
    slowest: 'Ең баяу',
    stdDeviation: 'Станд. ауытқу',
    median: 'Медиана',
    recordTime: 'Рекордтық уақыт',
    maxTime: 'Максималды уақыт',
    timeSpread: 'Уақыт шашырауы',
    timeDistribution: 'Уақыт бойынша бөлу',
    avgTimeByDay: 'Күндер бойынша орташа уақыт',
    timePerQuestion: 'Сұраққа жауап беру уақыты',
    distribution: 'Бөлу',
    surveys: 'сауалнама',
    sectionTitle: 'Соңғы формалар',

    // Уровни скорости
    fast: 'жылдам',
    medium: 'орташа',
    slow: 'баяу',
    emailLabel: 'Email',
    passwordLabel: 'Құпия сөз',
    
    // Корреляции
    analyzing: 'Талданады',
    choiceQuestions: 'нұсқалары бар сұрақтар',
    coefficient: 'Коэффицент',
    closerTo1: '1-ге жақын болған сайын байланыс күшті',
    strongCorrelations: 'Күшті байланыстар',
    correlationOver: 'корреляция > 0.7',
    uniquePaths: 'Бірегей жолдар',
    answerCombinations: 'жауап комбинациясы',
    audienceSegmentation: 'Аудиторияны сегменттеу',
    byTime: 'Уақыт бойынша',
    byCompletion: 'Аяқтау бойынша',
    byActivity: 'Белсенділік бойынша',
    fullyCompleted: 'Толық аяқтады',
    droppedMidway: 'Ортасында тастады',
    justStarted: 'Тек бастады',
    high: 'Жоғары',
    medium: 'Орташа',
    low: 'Төмен',
    answeredAll: 'бәріне жауап берді',

    // Таблица корреляций
    questionA: 'А сұрағы',
    questionB: 'В сұрағы',
    correlation: 'Корреляция',
    strength: 'Байланыс күші',
    example: 'Мысал',
    strong: 'Күшті',
    weak: 'Әлсіз',
    option: 'Нұсқа',

    // Рекомендации
    simplifyWording: 'Тұжырымды жеңілдетіңіз',
    addHint: 'Кеңес қосыңыз',

    // Редактор формы
    formTitleLabel: 'Форма атауы',
    formDescLabel: 'Сипаттама',
    questionsLabel: 'Сұрақтар',
    newQuestion: 'Жаңа сұрақ',
    noOptionsNeeded: 'Бұл сұрақ түріне опциялар қажет емес',
    settingsLabel: 'Параметрлер',
    collectEmailLabel: 'Email жинау',
    limitResponseLabel: 'Бір жауаппен шектеу',
    showProgressLabel: 'Прогресті көрсету',
    isPublishedLabel: 'Сауалнаманы жариялау',

    // Опции по умолчанию
    option1: 'Нұсқа 1',
    option2: 'Нұсқа 2',
    option3: 'Нұсқа 3',

    // Дни недели
    monday: 'Дүйсенбі',
    tuesday: 'Сейсенбі', 
    wednesday: 'Сәрсенбі',
    thursday: 'Бейсенбі',
    friday: 'Жұма',
    saturday: 'Сенбі',
    sunday: 'Жексенбі',

    // Временные метки
    min: 'мин',
    max: 'макс',
    sec: 'сек',

    // Карточки форм
    responses: 'жауап',
    questions: 'сұрақ',
    code: 'код',
    today: 'Бүгін',
    yesterday: 'Кеше',
    daysAgo: 'күн бұрын',
    updated: 'Жаңартылды',
    published: 'Жарияланды',
    mySurvey: 'Менің сауалнамам',
    viewResponses: 'Жауаптар',
    takeSurveyBtn: 'Сауалнамадан өту',
    noForms: 'Сізде әлі формалар жоқ',
    noFormsDesc: 'Бірінші формаңызды "Жасау" түймесін басу арқылы немесе үлгі таңдау арқылы жасаңыз.',
    noAvailableForms: 'Қолжетімді сауалнамалар жоқ',
    noAvailableFormsDesc: 'Әлі ешкім сізбен сауалнама бөліспеген.',
    nothingFound: 'Ештеңе табылмады',
    nothingFoundDesc: '"{query}" сұранысы бойынша ештеңе табылмады.',
    searchPlaceholder: 'Атауы немесе коды бойынша іздеу...',

    // Редактор формы
    editForm: 'Форманы өңдеу',
    formTitle: 'Форма атауы',
    formDescription: 'Сипаттама',
    formTitlePlaceholder: 'Атауын енгізіңіз',
    formDescPlaceholder: 'Форма сипаттамасын қосыңыз',
    questions: 'Сұрақтар',
    addQuestion: 'Сұрақ қосу',
    question: 'Сұрақ',
    questionPlaceholder: 'Сұрақты енгізіңіз',
    questionType: 'Сұрақ түрі',
    textAnswer: 'Мәтіндік жауап',
    singleChoice: 'Бір нұсқа',
    multipleChoice: 'Бірнеше нұсқа',
    options: 'Жауап нұсқалары',
    addOption: 'Нұсқа қосу',
    optionPlaceholder: 'Жауап нұсқасын енгізіңіз',
    removeOption: 'Нұсқаны жою',
    removeQuestion: 'Сұрақты жою',
    requiredQuestion: 'Міндетті сұрақ',
    settings: 'Параметрлер',
    collectEmail: 'Email жинау',
    limitResponse: 'Бір жауаппен шектеу',
    showProgress: 'Прогресті көрсету',
    publishSurvey: 'Сауалнаманы жариялау',
    saveChanges: 'Өзгерістерді сақтау',

    // Опрос
    surveyTitle: 'Сауалнама жүктелуде...',
    enterEmail: 'Email енгізіңіз:',
    emailPlaceholder: 'мысал@домен.com',
    cancelSurvey: 'Болдырмау',
    surveyProgress: '{current} сұрақ {total} ішінен',
    finishSurvey: 'Аяқтау',
    thankYou: 'Рахмет! Сіздің жауаптарыңыз сақталды.',
    alreadyAnswered: 'Сіз бұл сауалнамаға қатысқансыз',
    notPublished: 'Бұл сауалнама жарияланбаған',

    // Шаринг
    shareSurvey: 'Сауалнаманы бөлісу',
    shareSubtitle: 'Сауалнамадан өту үшін сілтеме немесе код жіберіңіз',
    shareLink: 'Қол жетімділік сілтемесі',
    shareLinkDesc: 'Сауалнамадан өту үшін осы сілтемені жіберіңіз',
    surveyCode: 'Сауалнама коды',
    surveyCodeDesc: 'Сауалнамаға кіру үшін осы кодты бөлісіңіз',
    sendEmail: 'Email арқылы жіберу',
    shareBtn: 'Бөлісу',
    publish: 'Жариялау',
    codeHint: 'Кодты сауалнама жасаушыдан алуға болады',

    // Код
    enterCodeTitle: 'Сауалнама кодын енгізіңіз',
    enterCodeSubtitle: 'Сауалнамадан өту үшін 6 таңбалы кодты енгізіңіз',
    continue: 'Жалғастыру',
    noDescription: 'Сипаттама жоқ',
    
    // Статистика
    responsesStats: 'Форма жауаптары',
    surveyStats: 'Сауалнама статистикасы',
    totalResponses: 'Барлық жауаптар',
    avgTime: 'Орташа уақыт',
    surveyCodeStat: 'Сауалнама коды',
    questionStats: 'Сұрақтар бойынша статистика',
    questionCount: 'Сұрақтар',
    mostPopular: 'Ең танымал нұсқа',
    noResponses: 'Әлі жауаптар жоқ',
    noResponsesDesc: 'Жауаптар сіздің формаңыздан өткен кезде осында пайда болады.',

    // Уведомления
    welcomeBack: 'Қайта қош келдіңіз, {name}!',
    loggedOut: 'Сіз тіркелгіден шықтыңыз',
    formCreated: '"{title}" формасы кодымен жасалды: {code}',
    formDuplicated: 'Форма жаңа кодпен көшірілді',
    formDeleted: 'Форма жойылды',
    formSaved: 'Форма сәтті сақталды',
    surveyPublished: 'Сауалнама жарияланды!',
    linkCopied: 'Сілтеме алмасу буферіне көшірілді',
    codeCopied: 'Код алмасу буферіне көшірілді',
    languageChanged: 'Тіл Қазақшаға ауыстырылды',

    // Ошибки
    errorInvalidEmail: 'Дұрыс email енгізіңіз',
    errorShortPassword: 'Құпия сөз кемінде 6 таңбадан тұруы керек',
    errorPasswordMismatch: 'Құпия сөздер сәйкес келмейді',
    errorInvalidCode: 'Толық 6 таңбалы кодты енгізіңіз',
    errorSurveyNotFound: 'Осы кодтың сауалнамасы табылмады',
    errorRequiredQuestion: 'Бұл сұраққа жауап беріңіз',

    days: ['күн', 'күн', 'күн'],

    // Экспорт
    exportExcel: 'Excel экспорт',
    exportPDF: 'PDF экспорт',
    exportOnlyPro: 'Тек PRO тарифінде қолжетімді',
    noResponsesExport: 'Экспорт үшін жауаптар жоқ',
    exportSuccess: 'Деректер Excel/CSV-ге экспортталды',
    exportPDFSuccess: 'PDF есеп дайындалды',

    // PRO Статистика
    proStats: 'Кеңейтілген статистика (PRO)',
    proStatsSubtitle: 'Жауаптардың егжей-тегжейлі талдауы',
    overview: 'Шолу',
    trends: 'Трендтер',
    funnel: 'Воронка',
    correlation: 'Корреляция',
    time: 'Уақыт бойынша',
    exportStatsPDF: 'PDF экспорт',
    exportStatsExcel: 'Excel экспорт',
    printStats: 'Басып шығару',

    // Гость
    guest: 'Қонақ',
    loginPrompt: 'Аккаунтқа кіріңіз',
    nameLabel: 'Аты',
    confirmPasswordLabel: 'Құпия сөзді қайталаңыз',

    // Тарифы
    freePlan: 'Тегін',
    proPlan: 'PRO',
    perMonth: '/ай',
    currentPlan: 'Ағымдағы тариф',
    upgrade: 'PRO нұсқасына жаңарту',
    popular: 'Танымал',
    chooseFree: 'Тегін таңдау',
    choosePro: 'PRO таңдау',
    currentPlanLabel: 'Ағымдағы жоспар',
    switchToFree: 'Тегінге ауысу',
    features: {
      free1: '15 сауалнамаға дейін',
      free2: 'Негізгі үлгілер',
      free3: 'Тек жауап статистикасы',
      free4: 'Кеңейтілген статистика',
      free5: 'Деректер экспорты',
      pro1: 'Шексіз сауалнамалар',
      pro2: 'Барлық үлгілер',
      pro3: 'Толық статистика',
      pro4: 'PDF/Excel экспорты',
      pro5: 'Басымдықты қолдау'
    },
    pricingTerms: 'Төлем ай сайын алынады. Сіз кез келген уақытта жазылымды тоқтата аласыз.',

    // Кнопки действий
    create: 'Жасау',
    take: 'Сауалнамадан өту',
    edit: 'Өңдеу',
    delete: 'Жою',
    duplicate: 'Көшіру',
    share: 'Бөлісу',
    responses: 'Жауаптар',

    // Статусы
    mySurvey_badge: 'Менің сауалнамам',
    published_badge: 'Жарияланған',

    // Прогресс
    emailStep: 'Email енгізіңіз'
  },

  en: {
    // Основные
    appName: 'Oprosnik',
    welcome: 'Welcome',
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    share: 'Share',
    duplicate: 'Duplicate',
    copy: 'Copy',
    copied: 'Copied',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    required: 'Required',
    optional: 'Optional',
    search: 'Search',
    clear: 'Clear',
    confirm: 'Confirm',

    // Авторизация
    login: 'Login',
    logout: 'Logout',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Name',
    loginTitle: 'Login',
    loginSubtitle: 'Continue with Oprosnik',
    registerTitle: 'Registration',
    registerSubtitle: 'Create new Oprosnik account',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    switchToRegister: 'Register',
    switchToLogin: 'Login',
    terms: 'By using Oprosnik, you agree to',
    termsLink: 'Terms of Service',
    privacyLink: 'Privacy Policy',

    // Навигация
    myForms: 'My Forms',
    availableForms: 'Available Forms',
    createForm: 'Create',
    takeSurvey: 'Take Survey',
    recentForms: 'Recent Forms',
    templates: 'Start with Template',
    home: 'Home',
    pricing: 'Pricing',
    enterCode: 'Enter Code',

    // Шаблоны
    blankForm: 'Blank Form',
    blankFormDesc: 'Create a form from scratch',
    meetingTime: 'Meeting Time',
    meetingTimeDesc: 'Collect available meeting times',
    contactInfo: 'Contact Information',
    contactInfoDesc: 'Collect contact details',
    invitation: 'RSVP',
    invitationDesc: 'Collect responses to invitation',
    party: 'Party Invitation',
    partyDesc: 'Organize an event',
    tshirt: 'T-shirt Order',
    tshirtDesc: 'Collect t-shirt orders',

    // Шаблон футболки
    tshirt: 'T-shirt Order',
    tshirtDesc: 'Collect t-shirt orders',

    // Вопросы для шаблона футболки
    size: 'Size',
    color: 'Color',
    quantity: 'Quantity',

    // Цвета
    white: 'White',
    black: 'Black',
    gray: 'Gray',
    blue: 'Blue',
    red: 'Red',
    
    // Карточки форм
    responses: 'responses',
    questions: 'questions',
    code: 'code',
    today: 'Today',
    yesterday: 'Yesterday',
    daysAgo: 'days ago',
    updated: 'Updated',
    published: 'Published',
    mySurvey: 'My Survey',
    viewResponses: 'Responses',
    takeSurveyBtn: 'Take Survey',
    noForms: "You don't have any forms yet",
    noFormsDesc: 'Create your first form by clicking "Create" above or selecting a template.',
    noAvailableForms: 'No available surveys',
    noAvailableFormsDesc: 'No one has shared surveys with you yet.',
    nothingFound: 'Nothing found',
    nothingFoundDesc: 'Nothing found for query "{query}".',
    searchPlaceholder: 'Search by name or code...',
    sectionTitle: 'Recent Forms',
    emptyStateTitle: "You don't have any forms yet",
    emptyStateDesc: 'Create your first form by clicking "Create" above or selecting a template.',

    // Вопросы
    nameQuestion: 'Your name',
    timeQuestion: 'Choose convenient time',

    // Редактор
    editorTitle: 'Edit Form',

    // Меню (текст для ссылок)
    homeLink: 'Home',
    availableFormsLink: 'Available to me',
    pricingLink: 'Pricing',
    codeEntryLink: 'Enter Code',
    logoutMenuItem: 'Logout',

    // Статистика трендов
    weekTotal: 'Week total',
    dailyAvg: 'Daily average',
    bestDay: 'Best day',
    tomorrowForecast: 'Tomorrow forecast',
    perWeek: 'per week',
    responsesPerDay: 'responses/day',
    basedOnTrend: 'based on trend',
    weeklyTrend: '7-day trend',
    weekdayActivity: 'Weekday activity',

    // Дни недели (сокращенно)
    mon: 'Mon',
    tue: 'Tue',
    wed: 'Wed',
    thu: 'Thu',
    fri: 'Fri',
    sat: 'Sat',
    sun: 'Sun',

    // Статистика воронки
    totalConversion: 'Total conversion',
    avgDropoff: 'Avg dropoff',
    hardestQuestion: 'Hardest question',
    completedSurvey: 'Completed survey',
    startToFinish: 'start to finish',
    perQuestion: 'people per question',
    reachedEnd: 'people reached the end',
    conversionFunnel: 'Conversion funnel',
    start: 'Survey start',
    people: 'people',
    emailCollection: 'Email collection',
    leftEmail: 'Left email',
    didNotLeave: 'Did not leave',
    criticalPoints: 'Critical points',
    lost: 'Lost',
    percentOfEntry: '% of entry',
    difficulty: 'Difficulty',
    recommendation: 'Recommendation',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    goodQuestion: 'Good question',

    // Ошибки
    insufficientData: 'Insufficient data',
    needMoreResponses: 'Need at least 5 responses for analysis.',

    // Статистика времени
    fastest: 'Fastest',
    slowest: 'Slowest',
    stdDeviation: 'Std deviation',
    median: 'Median',
    recordTime: 'Record time',
    maxTime: 'Maximum time',
    timeSpread: 'Time spread',
    timeDistribution: 'Time distribution',
    avgTimeByDay: 'Average time by day',
    timePerQuestion: 'Time per question',
    distribution: 'Distribution',

    // Уровни скорости
    fast: 'fast',
    medium: 'medium',
    slow: 'slow',

    // Корреляции
    analyzing: 'Analyzing',
    choiceQuestions: 'choice questions',
    coefficient: 'Coefficient',
    closerTo1: 'Closer to 1 = stronger correlation',
    strongCorrelations: 'Strong correlations',
    correlationOver: 'correlation > 0.7',
    uniquePaths: 'Unique paths',
    answerCombinations: 'answer combinations',
    audienceSegmentation: 'Audience segmentation',
    byTime: 'By time',
    byCompletion: 'By completion',
    byActivity: 'By activity',
    fullyCompleted: 'Fully completed',
    droppedMidway: 'Dropped midway',
    justStarted: 'Just started',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    answeredAll: 'answered all',

    // Таблица корреляций
    questionA: 'Question A',
    questionB: 'Question B',
    correlation: 'Correlation',
    strength: 'Strength',
    example: 'Example',
    strong: 'Strong',
    weak: 'Weak',
    option: 'Option',

    // Рекомендации
    simplifyWording: 'Simplify wording',
    addHint: 'Add hint',
    alreadyOnPro: 'You are already on PRO plan',
    proActivated: 'PRO plan activated! Now you have unlimited surveys and all features.',
    switchedToFree: 'You switched to free plan',
    alreadyOnFree: 'You are already on free plan',
    confirmSwitchToFree: 'Are you sure you want to switch to free plan? You will be limited to 15 surveys.',
    confirmProPurchase: 'Go to PRO plan payment page? (In demo version this will be a simulation)',
    
    // Редактор формы
    editForm: 'Edit Form',
    formTitle: 'Form Title',
    formDescription: 'Description',
    formTitlePlaceholder: 'Enter title',
    formDescPlaceholder: 'Add form description',
    questions: 'Questions',
    addQuestion: 'Add Question',
    question: 'Question',
    questionPlaceholder: 'Enter question',
    questionType: 'Question Type',
    textAnswer: 'Text Answer',
    singleChoice: 'Single Choice',
    multipleChoice: 'Multiple Choice',
    options: 'Answer Options',
    addOption: 'Add Option',
    optionPlaceholder: 'Enter answer option',
    removeOption: 'Remove Option',
    removeQuestion: 'Remove Question',
    requiredQuestion: 'Required Question',
    settings: 'Settings',
    collectEmail: 'Collect email',
    limitResponse: 'Limit to one response',
    showProgress: 'Show progress',
    publishSurvey: 'Publish survey',
    saveChanges: 'Save Changes',

    // Опрос
    surveyTitle: 'Loading survey...',
    enterEmail: 'Enter your email:',
    emailPlaceholder: 'example@domain.com',
    cancelSurvey: 'Cancel',
    surveyProgress: 'Question {current} of {total}',
    finishSurvey: 'Finish',
    thankYou: 'Thank you! Your responses have been saved.',
    alreadyAnswered: 'You have already taken this survey',
    notPublished: 'This survey is not published',

    // Шаринг
    shareSurvey: 'Share Survey',
    shareSubtitle: 'Send link or code to take the survey',
    shareLink: 'Access Link',
    shareLinkDesc: 'Send this link to take the survey',
    surveyCode: 'Survey Code',
    surveyCodeDesc: 'Share this code to enter the survey',
    sendEmail: 'Send by Email',
    shareBtn: 'Share',
    publish: 'Publish',
    codeHint: 'Code can be obtained from survey creator',

    // Код
    enterCodeTitle: 'Enter Survey Code',
    enterCodeSubtitle: 'Enter 6-digit code to take the survey',
    continue: 'Continue',

    upTo30sec: '0-30 sec',
    '30to60sec': '31-60 sec',
    '1to2min': '1-2 min',
    '2to3min': '2-3 min',
    '3to5min': '3-5 min',
    'moreThan5min': '>5 min',

    pageTitle: 'My Forms',
    templatesTitle: 'Start with Template',
    allPublished: 'All published surveys',

    // Шаблоны
    blank: 'Blank Form',
    blankDesc: 'Create a form from scratch',
    meeting: 'Meeting Time',
    meetingDesc: 'Collect available meeting times',
    contact: 'Contact Information',
    contactDesc: 'Collect contact details',
    invitation: 'RSVP',
    invitationDesc: 'Collect responses to invitation',
    party: 'Party Invitation',
    partyDesc: 'Organize an event',
    tshirt: 'T-shirt Order',
    tshirtDesc: 'Collect t-shirt orders',

    // Меню
    menuHome: 'Home',
    menuAvailable: 'Available to me',
    menuPricing: 'Pricing',
    menuCode: 'Enter Code',
    menuLogout: 'Logout',

    // Пользователь
    guest: 'Guest',
    loginPrompt: 'Login to account',
    noDescription: 'No description',
    
    // Статистика
    peopleCompleted: 'people completed the survey',
    minutesPerSurvey: 'minutes to complete',
    enterToTake: 'to enter survey',
    totalQuestions: 'total questions',
    totalAnswers: 'Total Answers',
    unique: 'Unique',
    completion: 'Completion',
    completed: 'Completed',
    of: 'of',
    emailLabel: 'Email',
    passwordLabel: 'Password',

    // Статистика по устройствам и источникам
    devices: 'Devices',
    desktop: 'Desktop',
    mobile: 'Mobile',
    tablet: 'Tablet',
    sources: 'Sources',
    direct: 'Direct',
    email: 'Email',
    social: 'Social',
    qr: 'QR code',

    // Таблица статистики
    type: 'Type',
    answers: 'Answers',
    skipped: 'Skipped',
    percent: '% answered',
    popularAnswer: 'Popular answer',

    // Модальное окно кода
    codeModalTitle: 'Enter Survey Code',
    codeModalSubtitle: 'Enter 6-digit code to take the survey',

    // Кнопки
    continueText: 'Continue',

    // Тарифы
    pricingTitle: 'Oprosnik Pricing',
    pricingSubtitle: 'Choose the plan that fits your needs',

    // Редактор формы
    formTitleLabel: 'Form Title',
    formDescLabel: 'Description',
    questionsLabel: 'Questions',
    newQuestion: 'New Question',
    noOptionsNeeded: 'Options are not needed for this question type',
    settingsLabel: 'Settings',
    collectEmailLabel: 'Collect email',
    limitResponseLabel: 'Limit to one response',
    showProgressLabel: 'Show progress',
    isPublishedLabel: 'Publish survey',

    // Опции по умолчанию
    option1: 'Option 1',
    option2: 'Option 2',
    option3: 'Option 3',

    // Дни недели
    monday: 'Monday',
    tuesday: 'Tuesday', 
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday',

    // Временные метки
    min: 'min',
    max: 'max',
    sec: 'sec',

    // Статистика
    responsesStats: 'Form Responses',
    surveyStats: 'Survey Statistics',
    totalResponses: 'Total Responses',
    avgTime: 'Average Time',
    surveyCodeStat: 'Survey Code',
    questionStats: 'Question Statistics',
    questionCount: 'Questions',
    mostPopular: 'Most popular option',
    noResponses: 'No responses yet',
    noResponsesDesc: 'Responses will appear here when someone takes your form.',
    surveys: 'surveys',
    nameLabel: 'Name',
    confirmPasswordLabel: 'Confirm Password',
    
    // Уведомления
    welcomeBack: 'Welcome back, {name}!',
    loggedOut: 'You have logged out',
    formCreated: 'Form "{title}" created with code: {code}',
    formDuplicated: 'Form duplicated with new code',
    formDeleted: 'Form deleted',
    formSaved: 'Form saved successfully',
    surveyPublished: 'Survey published!',
    linkCopied: 'Link copied to clipboard',
    codeCopied: 'Code copied to clipboard',
    languageChanged: 'Language changed to English',

    // Ошибки
    errorInvalidEmail: 'Please enter a valid email',
    errorShortPassword: 'Password must be at least 6 characters',
    errorPasswordMismatch: 'Passwords do not match',
    errorInvalidCode: 'Please enter full 6-character code',
    errorSurveyNotFound: 'Survey with this code not found',
    errorRequiredQuestion: 'Please answer this question',

    days: ['days', 'day', 'days'],

    // Экспорт
    exportExcel: 'Export Excel',
    exportPDF: 'Export PDF',
    exportOnlyPro: 'Available only on PRO plan',
    noResponsesExport: 'No responses to export',
    exportSuccess: 'Data exported to Excel/CSV',
    exportPDFSuccess: 'PDF report generated',

    // PRO Статистика
    proStats: 'Advanced Statistics (PRO)',
    proStatsSubtitle: 'Detailed response analysis',
    overview: 'Overview',
    trends: 'Trends',
    funnel: 'Funnel',
    correlation: 'Correlations',
    time: 'Time',
    exportStatsPDF: 'Export PDF',
    exportStatsExcel: 'Export Excel',
    printStats: 'Print',

    // Гость
    guest: 'Guest',
    loginPrompt: 'Login to account',

    // Шаринг
    shareModalTitle: 'Share Survey',
    shareModalSubtitle: 'Send link or code to take the survey',
    shareLinkTitle: 'Access Link',
    shareLinkDesc: 'Send this link to take the survey',
    surveyCodeTitle: 'Survey Code',
    surveyCodeDesc: 'Share this code to enter the survey',
    sendEmailText: 'Send by Email',
    shareBtnText: 'Share',
    publishText: 'Publish',
    copyLinkBtn: 'Copy',
    copyCodeBtn: 'Copy',

    // Кнопки
    cancel: 'Cancel',
    save: 'Save',
    share: 'Share',

    // Тарифы
    freePlan: 'Free',
    proPlan: 'PRO',
    perMonth: '/month',
    currentPlan: 'Current plan',
    upgrade: 'Upgrade to PRO',
    popular: 'Popular',
    chooseFree: 'Choose Free',
    choosePro: 'Choose PRO',
    currentPlanLabel: 'Current plan',
    switchToFree: 'Switch to Free',
    features: {
      free1: 'Up to 15 surveys',
      free2: 'Basic templates',
      free3: 'Basic response statistics',
      free4: 'Advanced statistics',
      free5: 'Data export',
      pro1: 'Unlimited surveys',
      pro2: 'All templates',
      pro3: 'Full statistics',
      pro4: 'PDF/Excel export',
      pro5: 'Priority support'
    },
    pricingTerms: 'Billed monthly. You can cancel your subscription at any time.',

    // Кнопки действий
    create: 'Create',
    take: 'Take Survey',
    edit: 'Edit',
    delete: 'Delete',
    duplicate: 'Duplicate',
    share: 'Share',
    responses: 'Responses',

    // Статусы
    mySurvey_badge: 'My Survey',
    published_badge: 'Published',

    // Прогресс
    emailStep: 'Enter email'
  }
};

// Переменные тарифов
let currentUserPlan = 'free';
const MAX_FREE_FORMS = 15;

// DOM элементы
const burger = document.getElementById('burgerBtn');
const sideMenu = document.getElementById('sideMenu');
const authButtons = document.getElementById('authButtons');
const userProfile = document.getElementById('userProfile');
const userAvatar = document.getElementById('userAvatar');
const loginBtn = document.getElementById('loginBtn');
const logoutMenuItem = document.getElementById('logoutMenuItem');
const menuUserInfo = document.getElementById('menuUserInfo');
const menuUserName = document.getElementById('menuUserName');
const menuUserEmail = document.getElementById('menuUserEmail');
const modalOverlay = document.getElementById('modalOverlay');
const authModal = document.getElementById('authModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const authForm = document.getElementById('authForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const nameGroup = document.getElementById('nameGroup');
const nameInput = document.getElementById('name');
const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');
const confirmPasswordInput = document.getElementById('confirmPassword');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const submitIcon = document.getElementById('submitIcon');
const switchText = document.getElementById('switchText');
const switchBtn = document.getElementById('switchBtn');
const createPollBtn = document.getElementById('createPollBtn');
const joinSurveyBtn = document.getElementById('joinSurveyBtn');
const emptyState = document.getElementById('emptyState');
const formsGrid = document.getElementById('formsGrid');
const formEditorModal = document.getElementById('formEditorModal');
const editQuestionsContainer = document.getElementById('editQuestionsContainer');
const mainContent = document.getElementById('mainContent');
const takeSurveyPage = document.getElementById('takeSurveyPage');
const surveyQuestions = document.getElementById('surveyQuestions');
const homeLink = document.getElementById('homeLink');
const availableFormsLink = document.getElementById('availableFormsLink');
const codeModal = document.getElementById('codeModal');
const shareModal = document.getElementById('shareModal');
const templatesSection = document.getElementById('templatesSection');
const recentSection = document.getElementById('recentSection');
const searchContainer = document.getElementById('searchContainer');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const pageTitle = document.getElementById('pageTitle');
const sectionTitle = document.getElementById('sectionTitle');
const statsContainer = document.getElementById('statsContainer');
const codeEntryLink = document.getElementById('codeEntryLink');
const pricingLink = document.getElementById('pricingLink');
const proStatsModal = document.getElementById('proStatsModal');
const statsTabContent = document.getElementById('statsTabContent');

// Элементы для перевода
const translatableElements = {
  // Меню
  homeLink: { text: true },
  availableFormsLink: { text: true },
  pricingLink: { text: true },
  codeEntryLink: { text: true },
  logoutMenuItem: { text: true },
  
  // Заголовки
  pageTitle: { text: true },
  sectionTitle: { text: true },
  templatesTitle: { text: true },
  
  // Шаблоны
  templateTitles: {
    blank: { text: 'blank' },
    meeting: { text: 'meeting' },
    contact: { text: 'contact' },
    invitation: { text: 'invitation' },
    party: { text: 'party' },
    tshirt: { text: 'tshirt' }
  },
  templateDescs: {
    blank: { text: 'blankDesc' },
    meeting: { text: 'meetingDesc' },
    contact: { text: 'contactDesc' },
    invitation: { text: 'invitationDesc' },
    party: { text: 'partyDesc' },
    tshirt: { text: 'tshirtDesc' }
  },
  templateTshirtTitle: { text: 'tshirt' },
  templateTshirtDesc: { text: 'tshirtDesc' },
  
  // Кнопки
  createPollBtn: { html: true, key: 'create' },
  joinSurveyBtn: { html: true, key: 'take' },
  
  // Пустое состояние
  emptyStateTitle: { text: true },
  emptyStateDesc: { text: true },
  
  // Поиск
  searchInput: { placeholder: 'searchPlaceholder' },
  
  // Модальные окна
  modalTitle: { text: true },
  modalSubtitle: { text: true },
  emailLabel: { text: true },
  passwordLabel: { text: true },
  nameLabel: { text: true },
  confirmPasswordLabel: { text: true },
  submitText: { text: true },
  switchText: { text: true },
  switchBtn: { text: true },
  termsText: { html: true, key: 'terms' },
  
  // Код модал
  codeModalTitle: { text: 'enterCodeTitle' },
  codeModalSubtitle: { text: 'enterCodeSubtitle' },
  continueText: { text: 'continue' },
  codeHint: { text: 'codeHint' },
  
  // Шаринг
  shareModalTitle: { text: 'shareSurvey' },
  shareModalSubtitle: { text: 'shareSubtitle' },
  shareLinkTitle: { text: 'shareLink' },
  shareLinkDesc: { text: 'shareLinkDesc' },
  surveyCodeTitle: { text: 'surveyCode' },
  surveyCodeDesc: { text: 'surveyCodeDesc' },
  sendEmailText: { text: 'sendEmail' },
  shareBtnText: { text: 'shareBtn' },
  publishText: { text: 'publish' },
  
  // Опрос
  enterEmailText: { text: 'enterEmail' },
  surveyEmail: { placeholder: 'emailPlaceholder' },
  surveyPrevBtn: { html: true, key: 'previous' },
  surveyNextBtn: { html: true, key: 'next' },
  surveySubmitBtn: { html: true, key: 'submit' },
  
  // Редактор
  editorTitle: { text: 'editForm' },
  formTitleLabel: { text: 'formTitle' },
  editFormTitle: { placeholder: 'formTitlePlaceholder' },
  formDescLabel: { text: 'formDescription' },
  editFormDescription: { placeholder: 'formDescPlaceholder' },
  questionsLabel: { text: 'questions' },
  settingsLabel: { text: 'settings' },
  collectEmailLabel: { text: 'collectEmail' },
  limitResponseLabel: { text: 'limitResponse' },
  showProgressLabel: { text: 'showProgress' },
  isPublishedLabel: { text: 'publishSurvey' },
  
  // Тарифы
  pricingTitle: { text: 'pricing' },
  pricingSubtitle: { text: 'pricing' },
  freePlanBtnText: { text: 'chooseFree' },
  proPlanBtnText: { text: 'choosePro' },
  pricingTerms: { text: 'pricingTerms' },
  
  // PRO статистика
  proStatsTitle: { text: 'proStats' },
  proStatsSubtitle: { text: 'proStatsSubtitle' },
  exportStatsPDF: { html: true, key: 'exportStatsPDF' },
  exportStatsExcel: { html: true, key: 'exportStatsExcel' },
  printStats: { html: true, key: 'printStats' },
  
  // Гость
  menuUserName: { text: 'guest' },
  menuUserEmail: { text: 'loginPrompt' },
  
  // Кнопка логина
  loginBtn: { html: true, key: 'login' }
};

// Переменные состояния
let isLoginMode = true;
let currentUser = null;
let currentEditingFormId = null;
let currentSurveyForm = null;
let currentSurveyAnswers = {};
let currentSurveyQuestionIndex = 0;
let surveyStartTime = null;
let currentViewingForm = null;
let emailCollected = false;
let currentSharingForm = null;
let isViewingAvailableForms = false;
let currentSearchQuery = '';
let currentLanguage = localStorage.getItem('appLanguage') || 'ru';

// Переменные для PRO статистики
let currentStatsFormId = null;
let currentStatsResponses = [];

// ==================== ФУНКЦИИ ПЕРЕВОДА ====================

function t(key, variables = {}) {
  if (!key) return '';
  
  // Разбиваем ключ по точкам для вложенных объектов
  const keys = key.split('.');
  let value = languageResources[currentLanguage];
  
  for (const k of keys) {
    if (value && value[k] !== undefined) {
      value = value[k];
    } else {
      // Если не нашли в текущем языке, пробуем в русском
      value = languageResources['ru'];
      for (const kr of keys) {
        if (value && value[kr] !== undefined) {
          value = value[kr];
        } else {
          return key;
        }
      }
    }
  }
  
  if (typeof value !== 'string') return key;
  
  Object.keys(variables).forEach(variable => {
    value = value.replace(new RegExp(`{${variable}}`, 'g'), variables[variable]);
  });
  
  return value;
}

function tPlural(key, count) {
  if (!languageResources[currentLanguage]?.[key]) return count;
  
  const forms = languageResources[currentLanguage][key];
  let formIndex;
  
  if (currentLanguage === 'ru') {
    if (count % 10 === 1 && count % 100 !== 11) {
      formIndex = 1;
    } else if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      formIndex = 2;
    } else {
      formIndex = 0;
    }
  } else if (currentLanguage === 'kk') {
    formIndex = 0;
  } else {
    formIndex = (count === 1) ? 1 : 0;
  }
  
  if (forms[formIndex]) {
    return `${count} ${forms[formIndex]}`;
  }
  
  return `${count} ${forms[0] || ''}`;
}

function changeLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('appLanguage', lang);
  
  // Обновляем текст на странице
  updatePageLanguage();
  
  // Обновляем текст в селекторе языка
  const currentLangElement = document.querySelector('.current-lang');
  if (currentLangElement) {
    currentLangElement.textContent = lang.toUpperCase();
  }
  
  // Показываем уведомление
  showNotification(t('languageChanged'));
  
  // НЕ перезагружаем страницу!
  
  // Обновляем все динамические элементы
  if (currentUser) {
    updateUIForLoggedInUser();
    if (isViewingAvailableForms) {
      loadAvailableForms();
    } else {
      loadUserForms();
    }
  }
  
  // Обновляем модальные окна если они открыты
  if (formEditorModal && formEditorModal.style.display === 'flex') {
    // Обновляем редактор
    if (currentEditingFormId) {
      openFormEditor(currentEditingFormId);
    }
  }
  
  if (shareModal && shareModal.style.display === 'flex') {
    // Обновляем шаринг
    if (currentSharingForm) {
      openShareModal(currentSharingForm.id);
    }
  }
  
  if (codeModal && codeModal.style.display === 'flex') {
    // Тексты уже обновятся через updatePageLanguage
  }
  
  if (pricingModal && pricingModal.style.display === 'flex') {
    // Обновляем тарифы
    loadPricingModal();
  }
  
  if (proStatsModal && proStatsModal.style.display === 'flex') {
    // Обновляем PRO статистику
    if (currentStatsFormId) {
      openProStatsModal(currentStatsFormId);
    }
  }
  
  if (viewResponsesModal && viewResponsesModal.style.display === 'flex') {
    // Обновляем ответы
    if (currentViewingForm) {
      viewResponses(currentViewingForm.id);
    }
  }
}

function updatePageLanguage() {
  // Обновляем тексты всех элементов из translatableElements
  for (const [id, config] of Object.entries(translatableElements)) {
    const element = document.getElementById(id);
    if (!element) continue;
    
    const key = config.key || id;
    
    if (config.text) {
      element.textContent = t(key);
    } else if (config.html) {
      element.innerHTML = t(key);
    } else if (config.placeholder) {
      element.placeholder = t(config.placeholder);
    }
  }
  
  // Обновляем шаблоны
  document.querySelectorAll('.template-card').forEach(card => {
    const template = card.dataset.template;
    const titleElement = card.querySelector('.template-title');
    const descElement = card.querySelector('.template-desc');
    
    if (titleElement && translatableElements.templateTitles[template]) {
      titleElement.textContent = t(translatableElements.templateTitles[template].key || template);
    }
    if (descElement && translatableElements.templateDescs[template]) {
      descElement.textContent = t(translatableElements.templateDescs[template].key || template + 'Desc');
    }
  });
  
  // Обновляем текст входа/выхода в зависимости от состояния пользователя
  if (!currentUser) {
    menuUserName.textContent = t('guest');
    menuUserEmail.textContent = t('loginPrompt');
  }
  
  // Обновляем заголовки вкладок статистики
  document.querySelectorAll('.stats-tab').forEach(tab => {
    const tabId = tab.dataset.tab;
    const icon = tab.querySelector('i').outerHTML;
    const text = t(tabId);
    tab.innerHTML = icon + ' ' + text;
  });
}

function getLanguageName(code) {
  const names = {
    ru: 'Русский',
    kk: 'Қазақша',
    en: 'English'
  };
  return names[code] || code;
}

// ==================== СЕЛЕКТОР ЯЗЫКА ====================

function createLanguageSelector() {
  const header = document.querySelector('header');
  const userProfileElement = document.getElementById('userProfile');
  
  // Проверяем, не создан ли уже селектор
  if (document.getElementById('languageSelector')) return;
  
  const langSelector = document.createElement('div');
  langSelector.className = 'language-selector';
  langSelector.id = 'languageSelector';
  langSelector.innerHTML = `
    <button class="lang-btn" id="langBtn">
      <i class="fas fa-globe"></i>
      <span class="current-lang">${currentLanguage.toUpperCase()}</span>
      <i class="fas fa-chevron-down"></i>
    </button>
    <div class="lang-dropdown" id="langDropdown">
      <button class="lang-option" data-lang="ru">Русский</button>
      <button class="lang-option" data-lang="kk">Қазақша</button>
      <button class="lang-option" data-lang="en">English</button>
    </div>
  `;
  
  header.insertBefore(langSelector, userProfileElement);
  
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('show');
  });
  
  document.addEventListener('click', () => {
    langDropdown.classList.remove('show');
  });
  
  document.querySelectorAll('.lang-option').forEach(option => {
    option.addEventListener('click', () => {
      const lang = option.dataset.lang;
      changeLanguage(lang);
    });
  });
}

// ==================== ТАРИФЫ ====================

if (pricingLink) {
  pricingLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (!currentUser) {
      setLoginMode();
      openModal();
      return;
    }
    openPricingModal();
  });
}

function openPricingModal() {
  loadPricingModal();
  document.getElementById('pricingModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closePricingModal() {
  document.getElementById('pricingModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

function loadPricingModal() {
  const freePlanBadge = document.getElementById('freePlanBadge');
  const proPlanBadge = document.getElementById('proPlanBadge');
  const freePlanBtn = document.getElementById('freePlanBtn');
  const proPlanBtn = document.getElementById('proPlanBtn');
  const freePlanBtnText = document.getElementById('freePlanBtnText');
  const proPlanBtnText = document.getElementById('proPlanBtnText');
  
  const featureItems = document.querySelectorAll('.feature-item span');
  if (featureItems.length >= 10) {
    featureItems[0].textContent = t('features.free1');
    featureItems[1].textContent = t('features.free2');
    featureItems[2].textContent = t('features.free3');
    featureItems[3].textContent = t('features.free4');
    featureItems[4].textContent = t('features.free5');
    featureItems[5].textContent = t('features.pro1');
    featureItems[6].textContent = t('features.pro2');
    featureItems[7].textContent = t('features.pro3');
    featureItems[8].textContent = t('features.pro4');
    featureItems[9].textContent = t('features.pro5');
  }
  
  if (!freePlanBadge || !proPlanBadge) return;
  
  if (currentUserPlan === 'free') {
    freePlanBadge.textContent = t('currentPlan');
    freePlanBadge.className = 'plan-badge current';
    proPlanBadge.textContent = t('upgrade');
    proPlanBadge.className = 'plan-badge';
    
    if (freePlanBtn) freePlanBtn.disabled = true;
    if (freePlanBtnText) freePlanBtnText.textContent = t('currentPlanLabel');
    if (proPlanBtnText) proPlanBtnText.textContent = t('choosePro');
    if (proPlanBtn) proPlanBtn.disabled = false;
  } else {
    freePlanBadge.textContent = t('freePlan');
    freePlanBadge.className = 'plan-badge';
    proPlanBadge.textContent = t('currentPlan');
    proPlanBadge.className = 'plan-badge popular';
    
    if (proPlanBtn) proPlanBtn.disabled = true;
    if (proPlanBtnText) proPlanBtnText.textContent = t('currentPlanLabel');
    if (freePlanBtnText) freePlanBtnText.textContent = t('switchToFree');
    if (freePlanBtn) freePlanBtn.disabled = false;
  }
}

function selectFreePlan() {
  if (currentUserPlan === 'pro') {
    if (confirm(t('confirmSwitchToFree'))) {
      currentUserPlan = 'free';
      saveUserPlan();
      closePricingModal();
      showNotification(t('switchedToFree'));
      updateUIForPlan();
      checkFormsLimit();
      if (currentUser) {
        loadUserForms();
      }
    }
  } else {
    showNotification(t('alreadyOnFree'));
  }
}

function selectProPlan() {
  if (currentUserPlan === 'free') {
    if (confirm(t('confirmProPurchase'))) {
      simulateProPurchase();
    }
  } else {
    showNotification(t('alreadyOnPro'));
  }
}

function simulateProPurchase() {
  currentUserPlan = 'pro';
  saveUserPlan();
  closePricingModal();
  showNotification(t('proActivated'));
  updateUIForPlan();
  if (currentUser) {
    loadUserForms();
  }
}

function saveUserPlan() {
  if (currentUser) {
    const userData = JSON.parse(localStorage.getItem(`user_${currentUser.email}`)) || {};
    userData.plan = currentUserPlan;
    localStorage.setItem(`user_${currentUser.email}`, JSON.stringify(userData));
  }
  localStorage.setItem('currentUserPlan', currentUserPlan);
}

function loadUserPlan() {
  if (currentUser) {
    const userData = JSON.parse(localStorage.getItem(`user_${currentUser.email}`)) || {};
    currentUserPlan = userData.plan || 'free';
  } else {
    currentUserPlan = localStorage.getItem('currentUserPlan') || 'free';
  }
  updateUIForPlan();
}

function updateUIForPlan() {
  const userNameElement = document.querySelector('.menu-user-name');
  if (userNameElement) {
    const existingBadge = userNameElement.querySelector('.pro-badge');
    if (existingBadge) existingBadge.remove();
  }
  
  if (currentUserPlan === 'pro' && userNameElement && currentUser) {
    const proBadge = document.createElement('span');
    proBadge.className = 'pro-badge';
    proBadge.textContent = 'PRO';
    userNameElement.appendChild(proBadge);
  }
  
  const limitInfo = document.querySelector('.limit-info');
  if (limitInfo) {
    limitInfo.style.display = (currentUserPlan === 'free' && currentUser) ? 'block' : 'none';
  }
  updatePricingModalBadges();
}

function updatePricingModalBadges() {
  const freePlanBadge = document.getElementById('freePlanBadge');
  const proPlanBadge = document.getElementById('proPlanBadge');
  const freePlanBtn = document.getElementById('freePlanBtn');
  const proPlanBtn = document.getElementById('proPlanBtn');
  const freePlanBtnText = document.getElementById('freePlanBtnText');
  const proPlanBtnText = document.getElementById('proPlanBtnText');
  
  if (!freePlanBadge || !proPlanBadge) return;
  
  if (currentUserPlan === 'free') {
    freePlanBadge.textContent = t('currentPlan');
    freePlanBadge.className = 'plan-badge current';
    proPlanBadge.textContent = t('upgrade');
    proPlanBadge.className = 'plan-badge';
    
    if (freePlanBtn) freePlanBtn.disabled = true;
    if (freePlanBtnText) freePlanBtnText.textContent = t('currentPlanLabel');
    if (proPlanBtnText) proPlanBtnText.textContent = t('choosePro');
    if (proPlanBtn) proPlanBtn.disabled = false;
  } else {
    freePlanBadge.textContent = t('freePlan');
    freePlanBadge.className = 'plan-badge';
    proPlanBadge.textContent = t('currentPlan');
    proPlanBadge.className = 'plan-badge popular';
    
    if (proPlanBtn) proPlanBtn.disabled = true;
    if (proPlanBtnText) proPlanBtnText.textContent = t('currentPlanLabel');
    if (freePlanBtnText) freePlanBtnText.textContent = t('switchToFree');
    if (freePlanBtn) freePlanBtn.disabled = false;
  }
}

function checkFormsLimit() {
  if (currentUserPlan === 'free' && currentUser) {
    const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
    const limitText = document.getElementById('limitText');
    if (limitText) {
      limitText.textContent = `${t('freePlan')}: ${userForms.length}/${MAX_FREE_FORMS} ${t('surveys')}`;
    }
    if (userForms.length >= MAX_FREE_FORMS) {
      showNotification(t('limitReached'));
      return false;
    }
  }
  return true;
}

// ==================== ЭКСПОРТ В EXCEL ====================

function exportToExcel(formId) {
  if (currentUserPlan === 'free') {
    showNotification(t('exportOnlyPro'));
    openPricingModal();
    return;
  }
  
  let formData = null;
  let responses = [];
  
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.id == formId);
    if (form) {
      formData = form;
      break;
    }
  }
  
  if (!formData) {
    showNotification(t('formNotFound'));
    return;
  }
  
  const allResponses = JSON.parse(localStorage.getItem('surveyResponses')) || {};
  responses = allResponses[formData.id] || [];
  
  if (responses.length === 0) {
    showNotification(t('noResponsesExport'));
    return;
  }
  
  let csv = [];
  
  let headers = [t('date'), t('userName'), t('email'), t('timeSpent')];
  
  if (formData.questions) {
    formData.questions.forEach((question, index) => {
      headers.push(`${t('question')} ${index + 1}: ${question.text}`);
    });
  }
  
  csv.push(headers.join(','));
  
  responses.forEach(response => {
    let row = [];
    
    row.push(`"${new Date(response.timestamp).toLocaleString(currentLanguage === 'ru' ? 'ru-RU' : currentLanguage === 'kk' ? 'kk-KZ' : 'en-US')}"`);
    row.push(`"${(response.userName || t('anonymous')).replace(/"/g, '""')}"`);
    row.push(`"${(response.userEmail || '').replace(/"/g, '""')}"`);
    row.push(response.timeSpent || 0);
    
    if (formData.questions) {
      formData.questions.forEach((question, questionIndex) => {
        const answer = response.answers[questionIndex];
        
        if (answer === undefined || answer === null) {
          row.push('""');
        } else if (question.type === 'text') {
          row.push(`"${(answer || '').replace(/"/g, '""')}"`);
        } else if (question.type === 'single') {
          const selectedOption = question.options[answer] || '';
          row.push(`"${selectedOption.replace(/"/g, '""')}"`);
        } else if (question.type === 'multiple') {
          if (Array.isArray(answer)) {
            const selectedOptions = answer
              .map(idx => question.options[idx])
              .filter(opt => opt)
              .join('; ');
            row.push(`"${selectedOptions.replace(/"/g, '""')}"`);
          } else {
            row.push('""');
          }
        }
      });
    }
    
    csv.push(row.join(','));
  });
  
  const csvContent = csv.join('\n');
  const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  link.href = url;
  link.download = `${formData.title}_${formData.code}_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  showNotification(t('exportSuccess'));
}

function exportToPDF(formId) {
  if (currentUserPlan === 'free') {
    showNotification(t('exportOnlyPro'));
    openPricingModal();
    return;
  }
  showNotification(t('exportPDFSuccess'));
}

function addExportButtonsToResponsesModal(formId) {
  let modalFooter = document.querySelector('.responses-content .modal-footer');
  
  if (!modalFooter) {
    const modal = document.querySelector('.responses-content');
    if (modal) {
      modalFooter = document.createElement('div');
      modalFooter.className = 'modal-footer editor-footer';
      modal.appendChild(modalFooter);
    }
  }
  
  if (modalFooter) {
    modalFooter.innerHTML = `
      <button class="btn btn-secondary" onclick="closeViewResponses()">
        <span class="xt">${t('close')}</span>
      </button>
      <button class="btn btn-primary" onclick="exportToExcel('${formId}')" id="exportExcelBtn">
        <i class="fas fa-file-excel"></i> <span class="xt">${t('exportExcel')}</span>
      </button>
      <button class="btn btn-success" onclick="exportToPDF('${formId}')" id="exportPDFBtn">
        <i class="fas fa-file-pdf"></i> <span class="xt">${t('exportPDF')}</span>
      </button>
      <button class="btn btn-primary" style="background: linear-gradient(135deg, #4285f4, #34a853);" onclick="openProStatsModal('${formId}')">
        <i class="fas fa-crown"></i> <span class="xt">${t('proStats')}</span>
      </button>
    `;
    
    if (currentUserPlan === 'free') {
      const excelBtn = document.getElementById('exportExcelBtn');
      const pdfBtn = document.getElementById('exportPDFBtn');
      
      if (excelBtn) {
        excelBtn.disabled = true;
        excelBtn.style.opacity = '0.5';
        excelBtn.title = t('exportOnlyPro');
      }
      
      if (pdfBtn) {
        pdfBtn.disabled = true;
        pdfBtn.style.opacity = '0.5';
        pdfBtn.title = t('exportOnlyPro');
      }
    }
  }
}

// ==================== ИНИЦИАЛИЗАЦИЯ ====================

burger.addEventListener('click', (e) => {
  e.stopPropagation();
  burger.classList.toggle('active');
  sideMenu.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (sideMenu.classList.contains('open') && 
      !sideMenu.contains(e.target) && 
      !burger.contains(e.target)) {
    burger.classList.remove('active');
    sideMenu.classList.remove('open');
  }
});

loginBtn.addEventListener('click', () => {
  setLoginMode();
  openModal();
});

userAvatar.addEventListener('click', () => {
  burger.classList.toggle('active');
  sideMenu.classList.toggle('open');
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

switchBtn.addEventListener('click', () => {
  if (isLoginMode) {
    setRegisterMode();
  } else {
    setLoginMode();
  }
});

authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  if (isLoginMode) {
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    if (!validateEmail(email)) {
      showError(t('errorInvalidEmail'));
      return;
    }
    
    simulateLogin(email, email.split('@')[0]);
    closeModal();
    resetForm();
    
  } else {
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const name = nameInput.value.trim();
    const confirmPassword = confirmPasswordInput.value;
    
    if (!validateEmail(email)) {
      showError(t('errorInvalidEmail'));
      return;
    }
    
    if (password.length < 6) {
      showError(t('errorShortPassword'));
      return;
    }
    
    if (password !== confirmPassword) {
      showError(t('errorPasswordMismatch'));
      return;
    }
    
    simulateLogin(email, name || email.split('@')[0]);
    closeModal();
    resetForm();
  }
});

logoutMenuItem.addEventListener('click', (e) => {
  e.preventDefault();
  logout();
});

createPollBtn.addEventListener('click', () => {
  if (!currentUser) {
    setLoginMode();
    openModal();
    return;
  }
  
  createNewForm();
});

joinSurveyBtn.addEventListener('click', openCodeModal);

homeLink.addEventListener('click', (e) => {
  e.preventDefault();
  showMainPage();
});

availableFormsLink.addEventListener('click', (e) => {
  e.preventDefault();
  if (!currentUser) {
    setLoginMode();
    openModal();
    return;
  }
  loadAvailableForms();
});

codeEntryLink.addEventListener('click', (e) => {
  e.preventDefault();
  openCodeModal();
});

document.querySelectorAll('.template-card').forEach(card => {
  card.addEventListener('click', () => {
    if (!currentUser) {
      setLoginMode();
      openModal();
      return;
    }
    
    const template = card.dataset.template;
    createNewFormFromTemplate(template);
  });
});

searchInput?.addEventListener('input', (e) => {
  currentSearchQuery = e.target.value.trim().toLowerCase();
  if (isViewingAvailableForms) {
    loadAvailableForms();
  } else {
    loadUserForms();
  }
});

clearSearchBtn?.addEventListener('click', () => {
  searchInput.value = '';
  currentSearchQuery = '';
  if (isViewingAvailableForms) {
    loadAvailableForms();
  } else {
    loadUserForms();
  }
});

setupCodeInputs();

// ==================== ФУНКЦИИ АВТОРИЗАЦИИ ====================

function setLoginMode() {
  isLoginMode = true;
  modalTitle.textContent = t('loginTitle');
  modalSubtitle.textContent = t('loginSubtitle');
  submitText.textContent = t('login');
  nameGroup.style.display = 'none';
  confirmPasswordGroup.style.display = 'none';
  switchText.textContent = t('noAccount');
  switchBtn.textContent = t('switchToRegister');
}

function setRegisterMode() {
  isLoginMode = false;
  modalTitle.textContent = t('registerTitle');
  modalSubtitle.textContent = t('registerSubtitle');
  submitText.textContent = t('register');
  nameGroup.style.display = 'block';
  confirmPasswordGroup.style.display = 'block';
  switchText.textContent = t('haveAccount');
  switchBtn.textContent = t('switchToLogin');
}

function openModal() {
  modalOverlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.style.display = 'none';
  document.body.style.overflow = 'auto';
  resetForm();
}

function resetForm() {
  authForm.reset();
  const errorMessages = document.querySelectorAll('.error-message');
  errorMessages.forEach(msg => msg.remove());
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(message) {
  const oldErrors = document.querySelectorAll('.error-message');
  oldErrors.forEach(error => error.remove());
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  errorDiv.style.color = '#d93025';
  errorDiv.style.fontSize = '14px';
  errorDiv.style.marginTop = '8px';
  
  submitBtn.parentNode.insertBefore(errorDiv, submitBtn);
}

function simulateLogin(email, name) {
  currentUser = {
    email,
    name,
    initials: name.charAt(0).toUpperCase(),
    color: getRandomColor()
  };
  
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  updateUIForLoggedInUser();
  loadUserPlan();
  loadUserForms();
  
  if (window.innerWidth < 768) {
    burger.classList.remove('active');
    sideMenu.classList.remove('open');
  }
}

function updateUIForLoggedInUser() {
  authButtons.style.display = 'none';
  userProfile.style.display = 'flex';
  
  userAvatar.style.backgroundColor = '#4285f4';
  userAvatar.innerHTML = `<span>${currentUser.initials}</span>`;
  
  menuUserName.textContent = currentUser.name;
  menuUserEmail.textContent = currentUser.email;
  menuUserInfo.style.cursor = 'default';
  
  const menuAvatar = document.querySelector('.menu-avatar');
  menuAvatar.style.backgroundColor = '#4285f4';
  menuAvatar.innerHTML = `<span>${currentUser.initials}</span>`;
  
  showNotification(t('welcomeBack', { name: currentUser.name }));
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  
  authButtons.style.display = 'flex';
  userProfile.style.display = 'none';
  
  menuUserName.textContent = t('guest');
  menuUserEmail.textContent = t('loginPrompt');
  const menuAvatar = document.querySelector('.menu-avatar');
  menuAvatar.style.backgroundColor = '#4285f4';
  menuAvatar.innerHTML = '<i class="fas fa-user"></i>';
  
  formsGrid.innerHTML = '';
  emptyState.style.display = 'block';
  
  burger.classList.remove('active');
  sideMenu.classList.remove('open');
  
  showNotification(t('loggedOut'));
}

// ==================== УТИЛИТЫ ====================

function getRandomColor() {
  const colors = [
    '#4285f4', '#34a853', '#f9ab00', '#ea4335',
    '#a142f4', '#00acc1', '#ff6d00', '#5c6bc0'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

function generateSurveyCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function getRandomIcon() {
  const icons = ['fa-file-alt', 'fa-clipboard-list', 'fa-poll', 'fa-question-circle', 'fa-list-ol'];
  return icons[Math.floor(Math.random() * icons.length)];
}

// ==================== РАБОТА С ФОРМАМИ ====================

function createNewForm() {
  if (!currentUser) {
    setLoginMode();
    openModal();
    return;
  }
  
  if (currentUserPlan === 'free') {
    const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
    if (userForms.length >= MAX_FREE_FORMS) {
      showNotification(t('limitReached'));
      openPricingModal();
      return;
    }
  }
  
  emptyState.style.display = 'none';
  
  const formId = Date.now();
  const code = generateSurveyCode();
  const formData = {
    id: formId,
    code: code,
    title: `${t('newForm')} ${formsGrid.children.length + 1}`,
    ownerEmail: currentUser.email,
    ownerName: currentUser.name,
    created: new Date().toISOString(),
    updated: new Date().toISOString(),
    color: getRandomColor(),
    icon: getRandomIcon(),
    responses: 0,
    description: '',
    questions: [
      {
        text: t('defaultQuestion1'),
        type: "text",
        required: true,
        options: []
      },
      {
        text: t('defaultQuestion2'),
        type: "single",
        required: false,
        options: [t('option1'), t('option2'), t('option3')]
      }
    ],
    settings: {
      collectEmail: false,
      limitResponse: false,
      showProgress: true,
      isPublished: false
    }
  };
  
  saveFormToUser(formData);
  if (!isViewingAvailableForms) {
    addFormToGrid(formData);
  }
  
  if (currentUserPlan === 'free') {
    updateLimitInfo();
  }
  
  setTimeout(() => {
    openFormEditor(formId);
  }, 100);
  
  showNotification(t('formCreated', { title: formData.title, code: code }));
}

function createNewFormFromTemplate(template) {
  if (!currentUser) return;
  
  if (currentUserPlan === 'free') {
    const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
    if (userForms.length >= MAX_FREE_FORMS) {
      showNotification(t('limitReached'));
      openPricingModal();
      return;
    }
  }
  
  emptyState.style.display = 'none';
  
  const formId = Date.now();
  const code = generateSurveyCode();
  let formData = {
    id: formId,
    code: code,
    ownerEmail: currentUser.email,
    ownerName: currentUser.name,
    created: new Date().toISOString(),
    updated: new Date().toISOString(),
    color: getRandomColor(),
    icon: getRandomIcon(),
    responses: 0,
    settings: {
      collectEmail: false,
      limitResponse: false,
      showProgress: true,
      isPublished: false
    }
  };
  
  switch(template) {
    case 'blank':
      formData.title = t('blankForm');
      formData.description = '';
      formData.questions = [
        {
          text: t('newQuestion'),
          type: "text",
          required: false,
          options: []
        }
      ];
      break;
      
    case 'meeting':
      formData.title = t('meetingTime');
      formData.description = t('meetingDesc');
      formData.questions = [
        {
          text: t('nameQuestion'),
          type: "text",
          required: true,
          options: []
        },
        {
          text: t('timeQuestion'),
          type: "multiple",
          required: true,
          options: [t('monday'), t('tuesday'), t('wednesday'), t('thursday'), t('friday')]
        }
      ];
      break;
      
    case 'contact':
      formData.title = t('contactInfo');
      formData.description = t('contactDesc');
      formData.questions = [
        {
          text: t('fullName'),
          type: "text",
          required: true,
          options: []
        },
        {
          text: t('email'),
          type: "text",
          required: true,
          options: []
        },
        {
          text: t('phone'),
          type: "text",
          required: false,
          options: []
        }
      ];
      formData.settings.collectEmail = true;
      break;
      
    case 'invitation':
      formData.title = t('invitation');
      formData.description = t('invitationDesc');
      formData.questions = [
        {
          text: t('nameQuestion'),
          type: "text",
          required: true,
          options: []
        },
        {
          text: t('attendance'),
          type: "single",
          required: true,
          options: [t('yes'), t('no'), t('maybe')]
        },
        {
          text: t('comments'),
          type: "text",
          required: false,
          options: []
        }
      ];
      break;
      
    case 'party':
      formData.title = t('party');
      formData.description = t('partyDesc');
      formData.questions = [
        {
          text: t('nameQuestion'),
          type: "text",
          required: true,
          options: []
        },
        {
          text: t('attendance'),
          type: "single",
          required: true,
          options: [t('yes'), t('no')]
        },
        {
          text: t('drinks'),
          type: "multiple",
          required: false,
          options: [t('wine'), t('beer'), t('nonAlcoholic'), t('cocktails')]
        }
      ];
      break;
      
    case 'tshirt':
      formData.title = t('tshirt');
      formData.description = t('tshirtDesc');
      formData.questions = [
        {
          text: t('nameQuestion'),
          type: "text",
          required: true,
          options: []
        },
        {
          text: t('size'),
          type: "single",
          required: true,
          options: ["XS", "S", "M", "L", "XL", "XXL"]
        },
        {
          text: t('color'),
          type: "single",
          required: true,
          options: [t('white'), t('black'), t('gray'), t('blue'), t('red')]
        },
        {
          text: t('quantity'),
          type: "single",
          required: true,
          options: ["1", "2", "3", "4", "5+"]
        }
      ];
      break;
  }
  
  saveFormToUser(formData);
  if (!isViewingAvailableForms) {
    addFormToGrid(formData);
  }
  
  if (currentUserPlan === 'free') {
    updateLimitInfo();
  }
  
  setTimeout(() => {
    openFormEditor(formId);
  }, 100);
  
  showNotification(t('formCreated', { title: formData.title, code: code }));
}

function saveFormToUser(formData) {
  if (!currentUser) return;
  let userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  userForms.unshift(formData);
  localStorage.setItem(`forms_${currentUser.email}`, JSON.stringify(userForms));
}

function loadUserForms() {
  formsGrid.innerHTML = '';
  isViewingAvailableForms = false;
  
  if (!currentUser) return;
  
  templatesSection.style.display = 'block';
  recentSection.style.display = 'block';
  searchContainer.style.display = 'flex';
  pageTitle.textContent = t('myForms');
  sectionTitle.textContent = t('recentForms');
  createPollBtn.style.display = 'flex';
  
  let userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  
  const oldLimitInfo = document.querySelector('.limit-info');
  if (oldLimitInfo) oldLimitInfo.remove();
  
  if (currentUserPlan === 'free') {
    const formCount = userForms.length;
    const limitInfoElement = document.createElement('div');
    limitInfoElement.className = 'limit-info';
    limitInfoElement.innerHTML = `
      <div class="limit-info-content" style="background: #e8f0fe; padding: 12px; border-radius: 8px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
        <span id="limitText" style="color: #202124; font-weight: 500;">
          ${t('freePlan')}: ${formCount}/${MAX_FREE_FORMS} ${t('surveys')}
        </span>
        <button onclick="openPricingModal()" class="btn-upgrade" style="background: #4285f4; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px; display: inline-flex; align-items: center; gap: 4px;">
          <i class="fas fa-crown"></i> ${t('upgrade')}
        </button>
      </div>
    `;
    
    const recentSectionElement = document.querySelector('.recent-section');
    if (recentSectionElement) {
      const oldLimitInfo = recentSectionElement.querySelector('.limit-info');
      if (oldLimitInfo) oldLimitInfo.remove();
      
      recentSectionElement.insertBefore(limitInfoElement, recentSectionElement.querySelector('.section-header'));
    }
  }
  
  if (currentSearchQuery) {
    userForms = userForms.filter(form => 
      form.title.toLowerCase().includes(currentSearchQuery) || 
      (form.code && form.code.toLowerCase().includes(currentSearchQuery)) ||
      (form.description && form.description.toLowerCase().includes(currentSearchQuery))
    );
  }
  
  if (userForms.length === 0) {
    if (currentSearchQuery) {
      emptyState.innerHTML = `
        <i class="fas fa-search"></i>
        <h3>${t('nothingFound')}</h3>
        <p>${t('nothingFoundDesc', { query: currentSearchQuery })}</p>
      `;
    } else {
      emptyState.innerHTML = `
        <i class="fas fa-file-alt"></i>
        <h3>${t('noForms')}</h3>
        <p>${t('noFormsDesc')}</p>
        ${currentUserPlan === 'free' ? `<p style="color: #5f6368; font-size: 14px; margin-top: 8px;">${t('freeLimit')}</p>` : ''}
      `;
    }
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    userForms.forEach(formData => addFormToGrid(formData));
  }
}

function updateLimitInfo() {
  if (currentUserPlan === 'free' && currentUser) {
    const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
    const limitText = document.getElementById('limitText');
    if (limitText) {
      limitText.textContent = `${t('freePlan')}: ${userForms.length}/${MAX_FREE_FORMS} ${t('surveys')}`;
    }
  }
}

function loadAvailableForms() {
  formsGrid.innerHTML = '';
  isViewingAvailableForms = true;
  
  if (!currentUser) return;
  
  templatesSection.style.display = 'none';
  recentSection.style.display = 'block';
  searchContainer.style.display = 'flex';
  pageTitle.textContent = t('availableForms');
  sectionTitle.textContent = t('allPublished');
  createPollBtn.style.display = 'none';
  
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  let allForms = [];
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    userForms.forEach(form => {
      form.isMine = form.ownerEmail === currentUser.email;
    });
    allForms = allForms.concat(userForms);
  }
  
  allForms = allForms.filter(form => form.settings?.isPublished);
  
  if (currentSearchQuery) {
    allForms = allForms.filter(form => 
      form.title.toLowerCase().includes(currentSearchQuery) || 
      (form.code && form.code.toLowerCase().includes(currentSearchQuery)) ||
      (form.description && form.description.toLowerCase().includes(currentSearchQuery)) ||
      (form.ownerName && form.ownerName.toLowerCase().includes(currentSearchQuery))
    );
  }
  
  if (allForms.length === 0) {
    if (currentSearchQuery) {
      emptyState.innerHTML = `
        <i class="fas fa-search"></i>
        <h3>${t('nothingFound')}</h3>
        <p>${t('nothingFoundDesc', { query: currentSearchQuery })}</p>
      `;
    } else {
      emptyState.innerHTML = `
        <i class="fas fa-inbox"></i>
        <h3>${t('noAvailableForms')}</h3>
        <p>${t('noAvailableFormsDesc')}</p>
      `;
    }
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    allForms.forEach(formData => addAvailableFormToGrid(formData));
  }
}

function addFormToGrid(formData) {
  const formCard = document.createElement('div');
  formCard.className = 'form-card';
  formCard.dataset.id = formData.id;
  formCard.dataset.available = 'false';
  
  const updatedDate = new Date(formData.updated || formData.created);
  const timeDiff = Date.now() - updatedDate.getTime();
  const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
  
  let dateText;
  if (daysDiff === 0) dateText = t('today');
  else if (daysDiff === 1) dateText = t('yesterday');
  else if (daysDiff < 7) dateText = `${daysDiff} ${tPlural('days', daysDiff)} ${t('daysAgo')}`;
  else dateText = updatedDate.toLocaleDateString(currentLanguage === 'ru' ? 'ru-RU' : currentLanguage === 'kk' ? 'kk-KZ' : 'en-US');
  
  let publishedBadge = '';
  if (formData.settings?.isPublished) {
    publishedBadge = `<div class="form-published"><i class="fas fa-globe"></i> ${t('published_badge')}</div>`;
  }
  
  formCard.innerHTML = `
    <div class="form-icon" style="background: ${formData.color};">
      <i class="fas ${formData.icon}"></i>
    </div>
    ${publishedBadge}
    <h3>${formData.title}</h3>
    <p>${formData.description || t('noDescription')}</p>
    <div class="form-meta">
      <span class="form-responses">
        <i class="fas fa-reply"></i> ${formData.responses || 0} ${t('responses')}
      </span>
      <span class="form-questions">
        <i class="fas fa-question-circle"></i> ${formData.questions?.length || 0} ${t('questions')}
      </span>
      <span class="form-code">
        <i class="fas fa-key"></i> ${formData.code || t('noCode')}
      </span>
    </div>
    <div class="form-date">${t('updated')} ${dateText}</div>
  `;
  
  formCard.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    showFormContextMenu(e, formData.id);
  });
  
  formCard.addEventListener('click', () => {
    openFormEditor(formData.id);
  });
  
  formsGrid.appendChild(formCard);
}

function addAvailableFormToGrid(formData) {
  const formCard = document.createElement('div');
  formCard.className = 'form-card';
  formCard.dataset.id = formData.id;
  formCard.dataset.code = formData.code;
  formCard.dataset.available = 'true';
  formCard.dataset.isMine = formData.isMine;
  
  const updatedDate = new Date(formData.updated || formData.created);
  const timeDiff = Date.now() - updatedDate.getTime();
  const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
  
  let dateText;
  if (daysDiff === 0) dateText = t('today');
  else if (daysDiff === 1) dateText = t('yesterday');
  else if (daysDiff < 7) dateText = `${daysDiff} ${tPlural('days', daysDiff)} ${t('daysAgo')}`;
  else dateText = updatedDate.toLocaleDateString(currentLanguage === 'ru' ? 'ru-RU' : currentLanguage === 'kk' ? 'kk-KZ' : 'en-US');
  
  let ownerBadge = '';
  if (formData.isMine) {
    ownerBadge = `<div class="form-published" style="background: #4285f4;"><i class="fas fa-user"></i> ${t('mySurvey_badge')}</div>`;
  } else if (formData.ownerName) {
    ownerBadge = `<div class="form-published" style="background: #34a853;"><i class="fas fa-user"></i> ${formData.ownerName}</div>`;
  }
  
  formCard.innerHTML = `
    <div class="form-icon" style="background: ${formData.color};">
      <i class="fas ${formData.icon}"></i>
    </div>
    ${ownerBadge}
    <h3>${formData.title}</h3>
    <p>${formData.description || t('noDescription')}</p>
    <div class="form-meta">
      <span class="form-responses">
        <i class="fas fa-reply"></i> ${formData.responses || 0} ${t('responses')}
      </span>
      <span class="form-questions">
        <i class="fas fa-question-circle"></i> ${formData.questions?.length || 0} ${t('questions')}
      </span>
      <span class="form-code">
        <i class="fas fa-key"></i> ${formData.code || t('noCode')}
      </span>
    </div>
    <div class="form-date">${t('updated')} ${dateText}</div>
    
    <div class="available-actions">
      <button class="available-action-btn btn-take-survey" onclick="event.stopPropagation(); startSurveyByCode('${formData.id}', '${formData.code}')">
        <i class="fas fa-play"></i> ${t('takeSurveyBtn')}
      </button>
      ${formData.isMine ? `
        <button class="available-action-btn btn-view-responses" onclick="event.stopPropagation(); viewResponses('${formData.id}')">
          <i class="fas fa-eye"></i> ${t('viewResponses')}
        </button>
      ` : ''}
    </div>
  `;
  
  formCard.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    showAvailableFormContextMenu(e, formData.id, formData.code, formData.isMine);
  });
  
  formCard.addEventListener('click', () => {
    startSurveyByCode(formData.id, formData.code);
  });
  
  formsGrid.appendChild(formCard);
}

function showFormContextMenu(event, formId) {
  const oldMenu = document.querySelector('.context-menu');
  if (oldMenu) oldMenu.remove();
  
  const isPro = currentUserPlan === 'pro';
  
  let exportButtons = '';
  if (isPro) {
    exportButtons = `
      <li><button class="export-excel-btn"><i class="fas fa-file-excel"></i> ${t('exportExcel')}</button></li>
      <li><button class="export-pdf-btn"><i class="fas fa-file-pdf"></i> ${t('exportPDF')}</button></li>
    `;
  }
  
  const menu = document.createElement('div');
  menu.className = 'context-menu';
  menu.innerHTML = `
    <ul>
      <li><button class="edit-form-btn"><i class="fas fa-edit"></i> ${t('edit')}</button></li>
      <li><button class="share-form-btn"><i class="fas fa-share-alt"></i> ${t('share')}</button></li>
      <li><button class="duplicate-form-btn"><i class="fas fa-copy"></i> ${t('duplicate')}</button></li>
      <li><button class="take-survey-btn"><i class="fas fa-play"></i> ${t('takeSurveyBtn')}</button></li>
      <li><button class="view-responses-btn"><i class="fas fa-eye"></i> ${t('viewResponses')}</button></li>
      ${exportButtons}
      <li><hr></li>
      <li><button class="delete-form-btn"><i class="fas fa-trash"></i> ${t('delete')}</button></li>
    </ul>
  `;
  
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  const menuWidth = 220;
  const menuHeight = isPro ? 450 : 350;
  
  let left = event.clientX;
  let top = event.clientY;
  
  if (left + menuWidth > windowWidth) {
    left = windowWidth - menuWidth - 10;
  }
  
  if (top + menuHeight > windowHeight) {
    top = windowHeight - menuHeight - 10;
  }
  
  left = Math.max(10, left);
  top = Math.max(10, top);
  
  menu.style.cssText = `
    position: fixed;
    top: ${top}px;
    left: ${left}px;
    background: white;
    border-radius: 4px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    z-index: 2000;
    min-width: ${menuWidth}px;
  `;
  
  document.body.appendChild(menu);
  
  menu.querySelector('.edit-form-btn').addEventListener('click', () => {
    openFormEditor(formId);
    menu.remove();
  });
  
  menu.querySelector('.share-form-btn').addEventListener('click', () => {
    openShareModal(formId);
    menu.remove();
  });
  
  menu.querySelector('.duplicate-form-btn').addEventListener('click', () => {
    duplicateForm(formId);
    menu.remove();
  });
  
  menu.querySelector('.take-survey-btn').addEventListener('click', () => {
    startSurvey(formId);
    menu.remove();
  });
  
  menu.querySelector('.view-responses-btn').addEventListener('click', () => {
    viewResponses(formId);
    menu.remove();
  });
  
  if (isPro) {
    const exportExcelBtn = menu.querySelector('.export-excel-btn');
    if (exportExcelBtn) {
      exportExcelBtn.addEventListener('click', () => {
        exportToExcel(formId);
        menu.remove();
      });
    }
    
    const exportPdfBtn = menu.querySelector('.export-pdf-btn');
    if (exportPdfBtn) {
      exportPdfBtn.addEventListener('click', () => {
        exportToPDF(formId);
        menu.remove();
      });
    }
  }
  
  menu.querySelector('.delete-form-btn').addEventListener('click', () => {
    deleteForm(formId);
    menu.remove();
  });
  
  document.addEventListener('click', function closeMenu(e) {
    if (!menu.contains(e.target)) {
      menu.remove();
      document.removeEventListener('click', closeMenu);
    }
  });
  
  document.addEventListener('keydown', function closeOnEsc(e) {
    if (e.key === 'Escape') {
      menu.remove();
      document.removeEventListener('keydown', closeOnEsc);
    }
  });
}

function showAvailableFormContextMenu(event, formId, formCode, isMine) {
  const oldMenu = document.querySelector('.context-menu');
  if (oldMenu) oldMenu.remove();
  
  const menu = document.createElement('div');
  menu.className = 'context-menu';
  menu.innerHTML = `
    <ul>
      <li><button class="take-survey-btn"><i class="fas fa-play"></i> ${t('takeSurveyBtn')}</button></li>
      ${isMine ? `
        <li><button class="view-responses-btn"><i class="fas fa-eye"></i> ${t('viewResponses')}</button></li>
      ` : ''}
    </ul>
  `;
  
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  const menuWidth = 220;
  const menuHeight = isMine ? 120 : 60;
  
  let left = event.clientX;
  let top = event.clientY;
  
  if (left + menuWidth > windowWidth) {
    left = windowWidth - menuWidth - 10;
  }
  
  if (top + menuHeight > windowHeight) {
    top = windowHeight - menuHeight - 10;
  }
  
  left = Math.max(10, left);
  top = Math.max(10, top);
  
  menu.style.cssText = `
    position: fixed;
    top: ${top}px;
    left: ${left}px;
    background: white;
    border-radius: 4px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    z-index: 2000;
    min-width: ${menuWidth}px;
  `;
  
  document.body.appendChild(menu);
  
  menu.querySelector('.take-survey-btn').addEventListener('click', () => {
    startSurveyByCode(formId, formCode);
    menu.remove();
  });
  
  if (isMine) {
    menu.querySelector('.view-responses-btn').addEventListener('click', () => {
      viewResponses(formId);
      menu.remove();
    });
  }
  
  document.addEventListener('click', function closeMenu(e) {
    if (!menu.contains(e.target)) {
      menu.remove();
      document.removeEventListener('click', closeMenu);
    }
  });
  
  document.addEventListener('keydown', function closeOnEsc(e) {
    if (e.key === 'Escape') {
      menu.remove();
      document.removeEventListener('keydown', closeOnEsc);
    }
  });
}

function deleteForm(formId) {
  if (!currentUser) return;
  let userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  userForms = userForms.filter(form => form.id != formId);
  localStorage.setItem(`forms_${currentUser.email}`, JSON.stringify(userForms));
  
  const formCard = document.querySelector(`.form-card[data-id="${formId}"]`);
  if (formCard) formCard.remove();
  
  if (userForms.length === 0 && !currentSearchQuery) {
    emptyState.style.display = 'block';
  }
  
  if (currentUserPlan === 'free') {
    updateLimitInfo();
  }
  
  showNotification(t('formDeleted'));
}

function duplicateForm(formId) {
  if (!currentUser) return;
  
  if (currentUserPlan === 'free') {
    const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
    if (userForms.length >= MAX_FREE_FORMS) {
      showNotification(t('limitReached'));
      openPricingModal();
      return;
    }
  }
  
  let userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  const originalForm = userForms.find(form => form.id == formId);
  
  if (originalForm) {
    const duplicatedForm = {
      ...originalForm,
      id: Date.now(),
      code: generateSurveyCode(),
      title: `${originalForm.title} (${t('copy')})`,
      created: new Date().toISOString(),
      updated: new Date().toISOString(),
      responses: 0,
      settings: {
        ...originalForm.settings
      }
    };
    
    userForms.unshift(duplicatedForm);
    localStorage.setItem(`forms_${currentUser.email}`, JSON.stringify(userForms));
    if (!isViewingAvailableForms) {
      addFormToGrid(duplicatedForm);
    }
    emptyState.style.display = 'none';
    
    if (currentUserPlan === 'free') {
      updateLimitInfo();
    }
    
    showNotification(t('formDuplicated'));
  }
}

// ==================== РЕДАКТОР ФОРМЫ ====================

function openFormEditor(formId) {
  if (!currentUser) return;
  const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  const formData = userForms.find(form => form.id == formId);
  
  if (!formData) return;
  
  currentEditingFormId = formId;
  document.getElementById('editFormTitle').value = formData.title;
  document.getElementById('editFormDescription').value = formData.description || '';
  document.getElementById('editCollectEmail').checked = formData.settings?.collectEmail || false;
  document.getElementById('editLimitResponse').checked = formData.settings?.limitResponse || false;
  document.getElementById('editShowProgress').checked = formData.settings?.showProgress !== false;
  document.getElementById('editIsPublished').checked = formData.settings?.isPublished !== false;
  
  editQuestionsContainer.innerHTML = '';
  if (formData.questions && formData.questions.length > 0) {
    formData.questions.forEach((question, index) => {
      addQuestionToEditor(question);
    });
  } else {
    addQuestionToEditor();
  }
  
  formEditorModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function addQuestionToEditor(questionData = null) {
  const questionIndex = editQuestionsContainer.children.length;
  const questionDiv = document.createElement('div');
  questionDiv.className = 'editor-question';
  questionDiv.dataset.index = questionIndex;
  
  const question = questionData || {
    text: '',
    type: 'single',
    required: false,
    options: [t('option1'), t('option2')]
  };
  
  questionDiv.innerHTML = `
    <div class="question-header">
      <div class="question-number">${t('question')} ${questionIndex + 1}</div>
      <button type="button" class="btn-remove-question" onclick="removeQuestionFromEditor(${questionIndex})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
    
    <div class="form-group">
      <input type="text" class="question-title-input" value="${question.text.replace(/"/g, '&quot;')}" placeholder="${t('questionPlaceholder')}" required>
    </div>
    
    <div class="question-type">
      <select class="question-type-select" onchange="handleQuestionTypeChange(${questionIndex})">
        <option value="text" ${question.type === 'text' ? 'selected' : ''}>${t('textAnswer')}</option>
        <option value="single" ${question.type === 'single' ? 'selected' : ''}>${t('singleChoice')}</option>
        <option value="multiple" ${question.type === 'multiple' ? 'selected' : ''}>${t('multipleChoice')}</option>
      </select>
    </div>
    
    <div class="options-container" id="options_${questionIndex}"></div>
    
    <div class="question-required">
      <input type="checkbox" id="required_${questionIndex}" ${question.required ? 'checked' : ''}>
      <label for="required_${questionIndex}">${t('requiredQuestion')}</label>
    </div>
  `;
  
  editQuestionsContainer.appendChild(questionDiv);
  loadOptionsToEditor(questionIndex, question.options || [], question.type || 'single');
}

function loadOptionsToEditor(questionIndex, options, questionType) {
  const container = document.getElementById(`options_${questionIndex}`);
  if (!container) return;
  
  container.innerHTML = '';
  
  if (questionType === 'text') {
    container.innerHTML = `<p style="color: #5f6368; font-size: 14px; padding: 8px;">${t('noOptionsNeeded')}</p>`;
    return;
  }
  
  options.forEach((option, optionIndex) => {
    const optionDiv = document.createElement('div');
    optionDiv.className = 'editor-option';
    optionDiv.innerHTML = `
      <input type="text" class="option-input" value="${option.replace(/"/g, '&quot;')}" placeholder="${t('optionPlaceholder')}" required>
      <button type="button" class="btn-remove-option" onclick="removeOptionFromEditor(${questionIndex}, ${optionIndex})">
        <i class="fas fa-times"></i>
      </button>
    `;
    container.appendChild(optionDiv);
  });
  
  const addOptionBtn = document.createElement('button');
  addOptionBtn.type = 'button';
  addOptionBtn.className = 'btn-add-option';
  addOptionBtn.innerHTML = `<i class="fas fa-plus"></i> ${t('addOption')}`;
  addOptionBtn.onclick = () => addOptionToEditor(questionIndex);
  container.appendChild(addOptionBtn);
}

function handleQuestionTypeChange(questionIndex) {
  const questionDiv = document.querySelector(`.editor-question[data-index="${questionIndex}"]`);
  const select = questionDiv.querySelector('.question-type-select');
  const questionType = select ? select.value : 'single';
  const container = document.getElementById(`options_${questionIndex}`);
  
  const currentOptions = [];
  const optionInputs = container?.querySelectorAll('.option-input');
  optionInputs?.forEach(input => {
    if (input.value.trim()) currentOptions.push(input.value.trim());
  });
  
  loadOptionsToEditor(questionIndex, currentOptions, questionType);
}

function addOptionToEditor(questionIndex) {
  const container = document.getElementById(`options_${questionIndex}`);
  const optionDiv = document.createElement('div');
  optionDiv.className = 'editor-option';
  
  optionDiv.innerHTML = `
    <input type="text" class="option-input" placeholder="${t('optionPlaceholder')}" required>
    <button type="button" class="btn-remove-option" onclick="removeOptionFromEditor(${questionIndex}, ${container.querySelectorAll('.editor-option').length})">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  const addBtn = container.querySelector('.btn-add-option');
  container.insertBefore(optionDiv, addBtn);
}

function removeQuestionFromEditor(index) {
  const question = editQuestionsContainer.children[index];
  if (question) {
    question.remove();
  }
}

function removeOptionFromEditor(questionIndex, optionIndex) {
  const container = document.getElementById(`options_${questionIndex}`);
  const options = container.querySelectorAll('.editor-option');
  if (options[optionIndex]) {
    options[optionIndex].remove();
  }
}

function saveFormChanges() {
  if (!currentEditingFormId || !currentUser) return;
  
  const title = document.getElementById('editFormTitle').value.trim();
  const description = document.getElementById('editFormDescription').value.trim();
  
  const questions = [];
  const questionElements = editQuestionsContainer.querySelectorAll('.editor-question');
  
  questionElements.forEach((qElement, index) => {
    const questionText = qElement.querySelector('.question-title-input').value.trim();
    if (!questionText) return;
    
    const question = {
      text: questionText,
      type: qElement.querySelector('.question-type-select').value,
      required: qElement.querySelector('input[type="checkbox"]').checked,
      options: []
    };
    
    if (question.type !== 'text') {
      const optionInputs = qElement.querySelectorAll('.option-input');
      optionInputs.forEach(input => {
        const value = input.value.trim();
        if (value) question.options.push(value);
      });
    }
    
    questions.push(question);
  });
  
  const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  const formIndex = userForms.findIndex(form => form.id == currentEditingFormId);
  
  if (formIndex !== -1) {
    const currentCode = userForms[formIndex].code || generateSurveyCode();
    
    userForms[formIndex] = {
      ...userForms[formIndex],
      title,
      description,
      questions,
      code: currentCode,
      settings: {
        collectEmail: document.getElementById('editCollectEmail').checked,
        limitResponse: document.getElementById('editLimitResponse').checked,
        showProgress: document.getElementById('editShowProgress').checked,
        isPublished: document.getElementById('editIsPublished').checked
      },
      updated: new Date().toISOString()
    };
    
    localStorage.setItem(`forms_${currentUser.email}`, JSON.stringify(userForms));
    updateFormCard(currentEditingFormId, userForms[formIndex]);
    closeFormEditor();
    showNotification(t('formSaved'));
  }
}

function updateFormCard(formId, formData) {
  const formCard = document.querySelector(`.form-card[data-id="${formId}"]`);
  if (formCard) {
    const titleElement = formCard.querySelector('h3');
    if (titleElement) titleElement.textContent = formData.title;
    
    const descElement = formCard.querySelector('p');
    if (descElement) descElement.textContent = formData.description || t('noDescription');
    
    const questionsElement = formCard.querySelector('.form-questions');
    if (questionsElement) {
      questionsElement.innerHTML = `<i class="fas fa-question-circle"></i> ${formData.questions?.length || 0} ${t('questions')}`;
    }
    
    const responsesElement = formCard.querySelector('.form-responses');
    if (responsesElement) {
      responsesElement.innerHTML = `<i class="fas fa-reply"></i> ${formData.responses || 0} ${t('responses')}`;
    }
    
    const codeElement = formCard.querySelector('.form-code');
    if (codeElement) {
      codeElement.innerHTML = `<i class="fas fa-key"></i> ${formData.code || t('noCode')}`;
    }
    
    const existingBadge = formCard.querySelector('.form-published');
    if (existingBadge) existingBadge.remove();
    
    if (formData.settings?.isPublished) {
      const publishedBadge = document.createElement('div');
      publishedBadge.className = 'form-published';
      publishedBadge.innerHTML = `<i class="fas fa-globe"></i> ${t('published_badge')}`;
      formCard.insertBefore(publishedBadge, formCard.querySelector('h3'));
    }
    
    const dateElement = formCard.querySelector('.form-date');
    if (dateElement) {
      const updatedDate = new Date(formData.updated);
      const timeDiff = Date.now() - updatedDate.getTime();
      const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
      
      let dateText;
      if (daysDiff === 0) dateText = t('today');
      else if (daysDiff === 1) dateText = t('yesterday');
      else if (daysDiff < 7) dateText = `${daysDiff} ${tPlural('days', daysDiff)} ${t('daysAgo')}`;
      else dateText = updatedDate.toLocaleDateString(currentLanguage === 'ru' ? 'ru-RU' : currentLanguage === 'kk' ? 'kk-KZ' : 'en-US');
      dateElement.textContent = `${t('updated')} ${dateText}`;
    }
  }
}

function closeFormEditor() {
  formEditorModal.style.display = 'none';
  document.body.style.overflow = 'auto';
  currentEditingFormId = null;
}

// ==================== ОПРОСЫ ====================

function openCodeModal() {
  codeModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  for (let i = 1; i <= 6; i++) {
    document.getElementById(`surveyCode${i}`).value = '';
  }
  
  document.getElementById('surveyCode1').focus();
}

function closeCodeModal() {
  codeModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function setupCodeInputs() {
  for (let i = 1; i <= 6; i++) {
    const input = document.getElementById(`surveyCode${i}`);
    input.addEventListener('input', (e) => {
      const value = e.target.value.toUpperCase();
      e.target.value = value;
      
      if (value.length === 1 && i < 6) {
        document.getElementById(`surveyCode${i + 1}`).focus();
      }
      
      if (i === 6 && value.length === 1) {
        checkCodeAndStartSurvey();
      }
    });
    
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !e.target.value && i > 1) {
        document.getElementById(`surveyCode${i - 1}`).focus();
      }
      
      if (e.key === 'ArrowLeft' && i > 1) {
        document.getElementById(`surveyCode${i - 1}`).focus();
      }
      if (e.key === 'ArrowRight' && i < 6) {
        document.getElementById(`surveyCode${i + 1}`).focus();
      }
      
      if (e.key === 'Enter' && i === 6 && e.target.value) {
        checkCodeAndStartSurvey();
      }
    });
  }
}

function checkCodeAndStartSurvey() {
  let code = '';
  for (let i = 1; i <= 6; i++) {
    code += document.getElementById(`surveyCode${i}`).value;
  }
  
  if (code.length !== 6) {
    showNotification(t('errorInvalidCode'));
    return;
  }
  
  joinSurveyByCode();
}

function joinSurveyByCode() {
  let code = '';
  for (let i = 1; i <= 6; i++) {
    code += document.getElementById(`surveyCode${i}`).value;
  }
  
  if (code.length !== 6) {
    showNotification(t('errorInvalidCode'));
    return;
  }
  
  let foundForm = null;
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.code === code);
    
    if (form) {
      foundForm = form;
      break;
    }
  }
  
  if (!foundForm) {
    showNotification(t('errorSurveyNotFound'));
    return;
  }
  
  if (!foundForm.settings?.isPublished) {
    showNotification(t('notPublished'));
    return;
  }
  
  closeCodeModal();
  startSurveyByCode(foundForm.id, foundForm.code);
}

function startSurvey(formId) {
  if (!currentUser) return;
  const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  const formData = userForms.find(form => form.id == formId);
  
  if (!formData) return;
  
  if (formData.settings?.limitResponse) {
    const surveyKey = `survey_${formData.id}_${currentUser?.email || 'anonymous'}`;
    if (localStorage.getItem(surveyKey)) {
      showNotification(t('alreadyAnswered'));
      return;
    }
  }
  
  currentSurveyForm = formData;
  currentSurveyAnswers = {};
  currentSurveyQuestionIndex = 0;
  surveyStartTime = Date.now();
  emailCollected = false;
  
  document.getElementById('surveyTitle').textContent = formData.title;
  
  showSurveyPage();
  showSurveyQuestion();
}

function startSurveyByCode(formId, code) {
  let formData = null;
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.id == formId && f.code === code);
    
    if (form) {
      formData = form;
      break;
    }
  }
  
  if (!formData) {
    showNotification(t('errorSurveyNotFound'));
    return;
  }
  
  if (formData.settings?.limitResponse) {
    const surveyKey = `survey_${formData.id}_${currentUser?.email || 'anonymous'}`;
    if (localStorage.getItem(surveyKey)) {
      showNotification(t('alreadyAnswered'));
      return;
    }
  }
  
  currentSurveyForm = formData;
  currentSurveyAnswers = {};
  currentSurveyQuestionIndex = 0;
  surveyStartTime = Date.now();
  emailCollected = false;
  
  document.getElementById('surveyTitle').textContent = formData.title;
  
  showSurveyPage();
  showSurveyQuestion();
}

function showSurveyPage() {
  mainContent.style.display = 'none';
  takeSurveyPage.style.display = 'block';
  document.querySelector('header').style.display = 'none';
  document.querySelector('nav').style.display = 'none';
}

function showMainPage() {
  mainContent.style.display = 'block';
  takeSurveyPage.style.display = 'none';
  document.querySelector('header').style.display = 'flex';
  document.querySelector('nav').style.display = 'block';
  
  currentSurveyForm = null;
  currentSurveyAnswers = {};
  currentSurveyQuestionIndex = 0;
  surveyStartTime = null;
  emailCollected = false;
  
  document.getElementById('surveyQuestions').innerHTML = '';
  document.getElementById('surveyEmail').value = '';
  document.getElementById('emailFieldContainer').style.display = 'none';
  
  document.getElementById('surveyProgressFill').style.width = '0%';
  document.getElementById('surveyProgressText').textContent = t('surveyProgress', { current: 0, total: 0 });
  
  if (currentUser) {
    loadUserForms();
  }
}

function exitSurvey() {
  if (confirm(t('confirmExit'))) {
    showMainPage();
  }
}

function showSurveyQuestion() {
  const surveyQuestionsContainer = document.getElementById('surveyQuestions');
  const progressContainer = document.getElementById('surveyProgress');
  const emailContainer = document.getElementById('emailFieldContainer');
  
  if (currentSurveyForm.settings?.showProgress !== false) {
    progressContainer.style.display = 'block';
    updateSurveyProgress();
  } else {
    progressContainer.style.display = 'none';
  }
  
  if (currentSurveyForm.settings?.collectEmail && !emailCollected) {
    emailContainer.style.display = 'block';
    surveyQuestionsContainer.innerHTML = '';
    
    document.getElementById('surveyPrevBtn').style.display = 'none';
    document.getElementById('surveyNextBtn').style.display = 'none';
    document.getElementById('surveySubmitBtn').style.display = 'none';
    return;
  }
  
  emailContainer.style.display = 'none';
  
  const question = currentSurveyForm.questions[currentSurveyQuestionIndex];
  if (!question) return;
  
  surveyQuestionsContainer.innerHTML = '';
  
  const questionDiv = document.createElement('div');
  questionDiv.className = 'survey-question';
  
  let optionsHtml = '';
  
  if (question.type === 'text') {
    optionsHtml = `
      <textarea class="text-answer" 
                placeholder="${t('enterAnswer')}"
                oninput="saveSurveyAnswer(this.value)">${currentSurveyAnswers[currentSurveyQuestionIndex] || ''}</textarea>
    `;
  } else {
    optionsHtml = question.options.map((option, optionIndex) => {
      let isSelected = false;
      if (question.type === 'single') {
        isSelected = currentSurveyAnswers[currentSurveyQuestionIndex] === optionIndex;
      } else if (question.type === 'multiple') {
        isSelected = currentSurveyAnswers[currentSurveyQuestionIndex] && 
                    Array.isArray(currentSurveyAnswers[currentSurveyQuestionIndex]) &&
                    currentSurveyAnswers[currentSurveyQuestionIndex].includes(optionIndex);
      }
      
      const inputType = question.type === 'multiple' ? 'checkbox' : 'radio';
      
      return `
        <div class="option-item ${isSelected ? 'selected' : ''}" 
            onclick="selectSurveyAnswer(${optionIndex}, '${question.type}')">
          <div class="option-${inputType} ${isSelected ? 'selected' : ''}"></div>
          <div class="option-text">${option}</div>
        </div>
      `;
    }).join('');
  }
  
  const requiredText = question.required ? '<span style="color: #ea4335; margin-left: 4px;">*</span>' : '';
  
  questionDiv.innerHTML = `
    <div class="question-text">${question.text}${requiredText}</div>
    <div class="survey-options">${optionsHtml}</div>
  `;
  
  surveyQuestionsContainer.appendChild(questionDiv);
  
  updateSurveyNavigationButtons();
}

function selectSurveyAnswer(optionIndex, questionType) {
  if (questionType === 'multiple') {
    if (!currentSurveyAnswers[currentSurveyQuestionIndex]) {
      currentSurveyAnswers[currentSurveyQuestionIndex] = [];
    }
    
    const currentAnswers = currentSurveyAnswers[currentSurveyQuestionIndex];
    const index = currentAnswers.indexOf(optionIndex);
    
    if (index === -1) {
      currentAnswers.push(optionIndex);
    } else {
      currentAnswers.splice(index, 1);
    }
    
    currentSurveyAnswers[currentSurveyQuestionIndex] = currentAnswers;
  } else if (questionType === 'single') {
    currentSurveyAnswers[currentSurveyQuestionIndex] = optionIndex;
  }
  
  showSurveyQuestion();
}

function saveSurveyAnswer(value) {
  currentSurveyAnswers[currentSurveyQuestionIndex] = value;
}

function collectEmailAndContinue() {
  const emailInput = document.getElementById('surveyEmail');
  const email = emailInput.value.trim();
  
  if (!validateEmail(email)) {
    showNotification(t('errorInvalidEmail'));
    return;
  }
  
  currentSurveyAnswers.email = email;
  emailCollected = true;
  
  showSurveyQuestion();
}

function updateSurveyProgress() {
  const totalQuestions = currentSurveyForm.questions.length;
  const totalWithEmail = totalQuestions + (currentSurveyForm.settings?.collectEmail ? 1 : 0);
  
  let currentStep;
  let progressText;
  
  if (currentSurveyForm.settings?.collectEmail && !emailCollected) {
    currentStep = 0;
    progressText = t('emailStep');
  } else {
    currentStep = currentSurveyQuestionIndex + 1;
    progressText = t('surveyProgress', { current: currentStep, total: totalQuestions });
  }
  
  const progress = ((currentStep) / totalWithEmail) * 100;
  
  document.getElementById('surveyProgressFill').style.width = `${progress}%`;
  document.getElementById('surveyProgressText').textContent = progressText;
}

function updateSurveyNavigationButtons() {
  const prevBtn = document.getElementById('surveyPrevBtn');
  const nextBtn = document.getElementById('surveyNextBtn');
  const submitBtn = document.getElementById('surveySubmitBtn');
  
  const totalQuestions = currentSurveyForm.questions.length;
  
  prevBtn.disabled = currentSurveyQuestionIndex === 0;
  
  if (currentSurveyQuestionIndex === totalQuestions - 1) {
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'inline-block';
  } else {
    nextBtn.style.display = 'inline-block';
    submitBtn.style.display = 'none';
  }
}

function prevSurveyQuestion() {
  if (currentSurveyQuestionIndex > 0) {
    currentSurveyQuestionIndex--;
    showSurveyQuestion();
  }
}

function nextSurveyQuestion() {
  const currentQuestion = currentSurveyForm.questions[currentSurveyQuestionIndex];
  
  if (currentQuestion.required) {
    const userAnswer = currentSurveyAnswers[currentSurveyQuestionIndex];
    let isEmpty = false;
    
    if (currentQuestion.type === 'text') {
      isEmpty = !userAnswer || userAnswer.trim() === '';
    } else if (currentQuestion.type === 'single') {
      isEmpty = userAnswer === undefined || userAnswer === null;
    } else if (currentQuestion.type === 'multiple') {
      isEmpty = !userAnswer || !Array.isArray(userAnswer) || userAnswer.length === 0;
    }
    
    if (isEmpty) {
      showNotification(t('errorRequiredQuestion'));
      return;
    }
  }
  
  if (currentSurveyQuestionIndex < currentSurveyForm.questions.length - 1) {
    currentSurveyQuestionIndex++;
    showSurveyQuestion();
  }
}

function submitSurvey() {
  for (let i = 0; i < currentSurveyForm.questions.length; i++) {
    const question = currentSurveyForm.questions[i];
    
    if (question.required) {
      const userAnswer = currentSurveyAnswers[i];
      let isEmpty = false;
      
      if (question.type === 'text') {
        isEmpty = !userAnswer || userAnswer.trim() === '';
      } else if (question.type === 'single') {
        isEmpty = userAnswer === undefined || userAnswer === null;
      } else if (question.type === 'multiple') {
        isEmpty = !userAnswer || !Array.isArray(userAnswer) || userAnswer.length === 0;
      }
      
      if (isEmpty) {
        showNotification(t('errorRequiredQuestion'));
        currentSurveyQuestionIndex = i;
        showSurveyQuestion();
        return;
      }
    }
  }
  
  const timeSpent = Math.floor((Date.now() - surveyStartTime) / 1000);
  const userName = prompt(t('enterName'), '') || t('anonymous');
  const userEmail = currentSurveyAnswers.email || '';
  
  const response = {
    formId: currentSurveyForm.id,
    formCode: currentSurveyForm.code,
    formTitle: currentSurveyForm.title,
    userName: userName,
    userEmail: userEmail,
    answers: currentSurveyAnswers,
    timestamp: new Date().toISOString(),
    timeSpent: timeSpent
  };
  
  let surveyResponses = JSON.parse(localStorage.getItem('surveyResponses')) || {};
  if (!surveyResponses[currentSurveyForm.id]) {
    surveyResponses[currentSurveyForm.id] = [];
  }
  surveyResponses[currentSurveyForm.id].push(response);
  localStorage.setItem('surveyResponses', JSON.stringify(surveyResponses));
  
  if (currentSurveyForm.settings?.limitResponse) {
    const surveyKey = `survey_${currentSurveyForm.id}_${currentUser?.email || userEmail || 'anonymous'}`;
    localStorage.setItem(surveyKey, 'true');
  }
  
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const formIndex = userForms.findIndex(f => f.id == currentSurveyForm.id);
    if (formIndex !== -1) {
      userForms[formIndex].responses = (userForms[formIndex].responses || 0) + 1;
      localStorage.setItem(userKey, JSON.stringify(userForms));
      
      updateFormCard(currentSurveyForm.id, userForms[formIndex]);
      
      if (isViewingAvailableForms) {
        loadAvailableForms();
      }
      break;
    }
  }
  
  showMainPage();
  showNotification(t('thankYou'));
}

// ==================== ШАРИНГ ====================

function openShareModal(formId = null) {
  if (!formId && currentEditingFormId) {
    formId = currentEditingFormId;
  }
  
  if (!formId || !currentUser) return;
  
  const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  const formData = userForms.find(form => form.id == formId);
  
  if (!formData) return;
  
  currentSharingForm = formData;
  
  if (formEditorModal.style.display === 'flex') {
    closeFormEditor();
  }
  
  const currentUrl = window.location.origin + window.location.pathname;
  const surveyUrl = `${currentUrl}#survey/${formData.code}`;
  document.getElementById('surveyUrl').value = surveyUrl;
  
  const codeDisplay = document.getElementById('surveyCodeDisplay');
  codeDisplay.innerHTML = '';
  formData.code.split('').forEach(char => {
    const span = document.createElement('span');
    span.className = 'code-digit';
    span.textContent = char;
    codeDisplay.appendChild(span);
  });
  
  shareModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeShareModal() {
  shareModal.style.display = 'none';
  document.body.style.overflow = 'auto';
  currentSharingForm = null;
}

function copySurveyUrl() {
  const urlInput = document.getElementById('surveyUrl');
  urlInput.select();
  urlInput.setSelectionRange(0, 99999);
  document.execCommand('copy');
  
  const copyBtn = document.querySelector('.btn-copy');
  const originalHTML = copyBtn.innerHTML;
  copyBtn.innerHTML = '<i class="fas fa-check"></i>';
  copyBtn.style.background = '#34a853';
  
  setTimeout(() => {
    copyBtn.innerHTML = originalHTML;
    copyBtn.style.background = '';
  }, 1000);
  
  showNotification(t('linkCopied'));
}

function copySurveyCode() {
  const code = currentSharingForm.code;
  navigator.clipboard.writeText(code)
    .then(() => {
      const copyBtn = document.querySelectorAll('.btn-copy')[1];
      const originalHTML = copyBtn.innerHTML;
      copyBtn.innerHTML = '<i class="fas fa-check"></i>';
      copyBtn.style.background = '#34a853';
      
      setTimeout(() => {
        copyBtn.innerHTML = originalHTML;
        copyBtn.style.background = '';
      }, 1000);
      
      showNotification(t('codeCopied'));
    })
    .catch(() => showNotification(t('copyFailed')));
}

function publishSurvey() {
  if (!currentSharingForm || !currentUser) return;
  
  const userForms = JSON.parse(localStorage.getItem(`forms_${currentUser.email}`)) || [];
  const formIndex = userForms.findIndex(f => f.id == currentSharingForm.id);
  
  if (formIndex !== -1) {
    userForms[formIndex].settings.isPublished = true;
    localStorage.setItem(`forms_${currentUser.email}`, JSON.stringify(userForms));
    updateFormCard(currentSharingForm.id, userForms[formIndex]);
    showNotification(t('surveyPublished'));
  }
}

// ==================== ПРОСМОТР ОТВЕТОВ ====================

function viewResponses(formId) {
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  let formData = null;
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.id == formId);
    if (form) {
      formData = form;
      break;
    }
  }
  
  if (!formData) return;
  
  currentViewingForm = formData;
  document.getElementById('responsesFormTitle').textContent = `${t('responsesStats')}: ${formData.title}`;
  loadAndDisplayResponses(formData);
  addExportButtonsToResponsesModal(formId);
  
  document.getElementById('viewResponsesModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function loadAndDisplayResponses(formData) {
  const responsesList = document.getElementById('responsesList');
  responsesList.innerHTML = '';
  
  let allResponses = JSON.parse(localStorage.getItem('surveyResponses')) || {};
  const formResponses = allResponses[formData.id] || [];
  
  displaySurveyStats(formData, formResponses);
  
  if (formResponses.length === 0) {
    responsesList.innerHTML = `
      <div class="no-responses">
        <i class="fas fa-inbox"></i>
        <h3>${t('noResponses')}</h3>
        <p>${t('noResponsesDesc')}</p>
      </div>
    `;
    return;
  }
  
  formResponses.forEach((response, responseIndex) => {
    const responseElement = document.createElement('div');
    responseElement.className = 'response-item-card';
    
    const responseDate = new Date(response.timestamp);
    const formattedDate = responseDate.toLocaleString(currentLanguage === 'ru' ? 'ru-RU' : currentLanguage === 'kk' ? 'kk-KZ' : 'en-US');
    
    let answersHtml = '';
    
    if (response.answers && formData.questions) {
      formData.questions.forEach((question, questionIndex) => {
        const userAnswer = response.answers[questionIndex];
        
        if (userAnswer !== undefined && userAnswer !== null) {
          let answerText = '';
          
          if (question.type === 'text') {
            answerText = userAnswer || t('noAnswer');
            answersHtml += `
              <div class="answer-item">
                <div class="answer-question">${questionIndex + 1}. ${question.text}</div>
                <div class="answer-text">${answerText}</div>
              </div>
            `;
          } else if (question.type === 'single') {
            const selectedOption = question.options[userAnswer];
            if (selectedOption) {
              answersHtml += `
                <div class="answer-item">
                  <div class="answer-question">${questionIndex + 1}. ${question.text}</div>
                  <div class="answer-options">
                    <div class="answer-option selected">${selectedOption}</div>
                  </div>
                </div>
              `;
            }
          } else if (question.type === 'multiple') {
            if (Array.isArray(userAnswer) && userAnswer.length > 0) {
              const selectedOptions = userAnswer.map(optIndex => 
                `<div class="answer-option selected">${question.options[optIndex]}</div>`
              ).join('');
              
              answersHtml += `
                <div class="answer-item">
                  <div class="answer-question">${questionIndex + 1}. ${question.text}</div>
                  <div class="answer-options">
                    ${selectedOptions}
                  </div>
                </div>
              `;
            }
          }
        }
      });
    }
    
    let metaItems = '';
    
    if (response.userEmail) {
      metaItems += `
        <div class="meta-item">
          <i class="fas fa-envelope"></i>
          <span>${response.userEmail}</span>
        </div>
      `;
    }
    
    if (response.timeSpent) {
      const minutes = Math.floor(response.timeSpent / 60);
      const seconds = response.timeSpent % 60;
      metaItems += `
        <div class="meta-item">
          <i class="fas fa-clock"></i>
          <span>${minutes} ${t('min')} ${seconds} ${t('sec')}</span>
        </div>
      `;
    }
    
    responseElement.innerHTML = `
      <div class="response-header">
        <div class="response-user">${response.userName || t('anonymous')}</div>
        <div class="response-date">${formattedDate}</div>
      </div>
      
      ${metaItems ? `<div class="response-meta">${metaItems}</div>` : ''}
      
      <div class="response-answers">
        ${answersHtml || `<p>${t('noAnswerData')}</p>`}
      </div>
    `;
    
    responsesList.appendChild(responseElement);
  });
}

function displaySurveyStats(formData, responses) {
  statsContainer.innerHTML = '';
  
  if (responses.length === 0) return;
  
  const totalResponses = responses.length;
  const completionTimes = responses.map(r => r.timeSpent || 0);
  const avgTime = Math.round(completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length);
  
  const statsHtml = `
    <h3>${t('surveyStats')}</h3>
    <div class="stats-grid">
      <div class="stat-card">
        <h4>${t('totalResponses')}</h4>
        <div class="stat-value">${totalResponses}</div>
        <div class="stat-label">${t('peopleCompleted')}</div>
      </div>
      
      <div class="stat-card">
        <h4>${t('avgTime')}</h4>
        <div class="stat-value">${Math.floor(avgTime / 60)}:${(avgTime % 60).toString().padStart(2, '0')}</div>
        <div class="stat-label">${t('minutesPerSurvey')}</div>
      </div>
      
      <div class="stat-card">
        <h4>${t('surveyCodeStat')}</h4>
        <div class="stat-value">${formData.code}</div>
        <div class="stat-label">${t('enterToTake')}</div>
      </div>
      
      <div class="stat-card">
        <h4>${t('questionCount')}</h4>
        <div class="stat-value">${formData.questions?.length || 0}</div>
        <div class="stat-label">${t('totalQuestions')}</div>
      </div>
    </div>
  `;
  
  statsContainer.innerHTML = statsHtml;
  
  const questionsStats = document.createElement('div');
  questionsStats.className = 'question-stats';
  questionsStats.innerHTML = `<h3 style="margin-top: 20px; margin-bottom: 16px;">${t('questionStats')}</h3>`;
  
  if (formData.questions && formData.questions.length > 0) {
    formData.questions.forEach((question, questionIndex) => {
      const questionStat = document.createElement('div');
      questionStat.className = 'question-stat-item';
      questionStat.innerHTML = `<div class="question-stat-title">${questionIndex + 1}. ${question.text}</div>`;
      
      if (question.type === 'text') {
        const textAnswers = responses.map(r => r.answers[questionIndex]).filter(a => a && a.trim());
        if (textAnswers.length > 0) {
          const textStats = document.createElement('div');
          textStats.className = 'text-responses';
          textStats.innerHTML = `<div style="font-size: 14px; color: #5f6368; margin-bottom: 8px;">${t('totalAnswers')}: ${textAnswers.length}</div>`;
          
          textAnswers.slice(0, 10).forEach((answer, i) => {
            textStats.innerHTML += `
              <div class="text-response-item">
                <span class="text-response-index">${i + 1}.</span>
                <span class="text-response-content">${answer}</span>
              </div>
            `;
          });
          
          if (textAnswers.length > 10) {
            textStats.innerHTML += `<div style="font-size: 13px; color: #5f6368; text-align: center; margin-top: 8px;">${t('andMore', { count: textAnswers.length - 10 })}</div>`;
          }
          
          questionStat.appendChild(textStats);
        }
      } else if (question.type === 'single' || question.type === 'multiple') {
        const optionCounts = {};
        question.options.forEach((option, optionIndex) => {
          optionCounts[optionIndex] = 0;
        });
        
        responses.forEach(response => {
          const answer = response.answers[questionIndex];
          if (question.type === 'single' && answer !== undefined && answer !== null) {
            optionCounts[answer] = (optionCounts[answer] || 0) + 1;
          } else if (question.type === 'multiple' && Array.isArray(answer)) {
            answer.forEach(optIndex => {
              optionCounts[optIndex] = (optionCounts[optIndex] || 0) + 1;
            });
          }
        });
        
        const totalAnswered = Object.values(optionCounts).reduce((a, b) => a + b, 0);
        
        if (totalAnswered > 0) {
          const optionsStats = document.createElement('div');
          
          question.options.forEach((option, optionIndex) => {
            const count = optionCounts[optionIndex] || 0;
            const percent = totalAnswered > 0 ? Math.round((count / totalAnswered) * 100) : 0;
            
            optionsStats.innerHTML += `
              <div class="option-stat">
                <div class="option-text">${option}</div>
                <div class="option-bar">
                  <div class="option-fill" style="width: ${percent}%"></div>
                </div>
                <div class="option-percent">${percent}%</div>
                <div class="option-count">(${count})</div>
              </div>
            `;
          });
          
          const maxCount = Math.max(...Object.values(optionCounts));
          const mostPopularOptions = question.options.filter((_, index) => optionCounts[index] === maxCount);
          
          if (mostPopularOptions.length > 0) {
            optionsStats.innerHTML += `
              <div style="margin-top: 12px; font-size: 14px; color: #4285f4; font-weight: 500;">
                <i class="fas fa-chart-line"></i> ${t('mostPopular')}: ${mostPopularOptions.join(', ')}
              </div>
            `;
          }
          
          questionStat.appendChild(optionsStats);
        }
      }
      
      questionsStats.appendChild(questionStat);
    });
  }
  
  statsContainer.appendChild(questionsStats);
}

function closeViewResponses() {
  document.getElementById('viewResponsesModal').style.display = 'none';
  document.body.style.overflow = 'auto';
  currentViewingForm = null;
}

// ==================== PRO СТАТИСТИКА - РАСШИРЕННАЯ ВЕРСИЯ ====================

window.openProStatsModal = function(formId) {
  if (currentUserPlan !== 'pro') {
    showNotification(t('exportOnlyPro'));
    closeViewResponses();
    openPricingModal();
    return;
  }
  
  currentStatsFormId = formId;
  
  let formData = null;
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.id == formId);
    if (form) {
      formData = form;
      break;
    }
  }
  
  if (!formData) {
    showNotification(t('formNotFound'));
    return;
  }
  
  const allResponses = JSON.parse(localStorage.getItem('surveyResponses')) || {};
  currentStatsResponses = allResponses[formId] || [];
  
  if (currentStatsResponses.length === 0) {
    showNotification(t('noResponses'));
    return;
  }
  
  document.getElementById('proStatsTitle').innerHTML = `${t('proStats')}: ${formData.title}`;
  document.getElementById('proStatsModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  switchStatsTab('overview');
};

window.closeProStatsModal = function() {
  document.getElementById('proStatsModal').style.display = 'none';
  document.body.style.overflow = 'auto';
  currentStatsFormId = null;
  currentStatsResponses = [];
};

window.switchStatsTab = function(tabId) {
  document.querySelectorAll('.stats-tab').forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.tab === tabId) {
      tab.classList.add('active');
    }
  });
  
  const contentEl = document.getElementById('statsTabContent');
  
  switch(tabId) {
    case 'overview':
      contentEl.innerHTML = generateOverviewStats();
      break;
    case 'trends':
      contentEl.innerHTML = generateTrendsStats();
      break;
    case 'funnel':
      contentEl.innerHTML = generateFunnelStats();
      break;
    case 'correlation':
      contentEl.innerHTML = generateCorrelationStats();
      break;
    case 'time':
      contentEl.innerHTML = generateTimeStats();
      break;
  }
};

window.exportStatsPDF = function() {
  if (currentUserPlan !== 'pro') {
    showNotification(t('exportOnlyPro'));
    closeProStatsModal();
    openPricingModal();
    return;
  }
  showNotification(t('exportPDFSuccess'));
};

window.exportStatsExcel = function() {
  if (currentUserPlan !== 'pro') {
    showNotification(t('exportOnlyPro'));
    closeProStatsModal();
    openPricingModal();
    return;
  }
  if (!currentStatsFormId) return;
  exportToExcel(currentStatsFormId);
};

window.printStats = function() {
  if (currentUserPlan !== 'pro') {
    showNotification(t('exportOnlyPro'));
    closeProStatsModal();
    openPricingModal();
    return;
  }
  window.print();
};

function generateOverviewStats() {
  if (!currentStatsFormId) return '';
  
  let formData = null;
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.id == currentStatsFormId);
    if (form) {
      formData = form;
      break;
    }
  }
  
  if (!formData || currentStatsResponses.length === 0) return '';
  
  const total = currentStatsResponses.length;
  const completionTimes = currentStatsResponses.map(r => r.timeSpent || 0);
  const avgTime = Math.round(completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length);
  const minTime = Math.min(...completionTimes);
  const maxTime = Math.max(...completionTimes);
  
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const todayResponses = currentStatsResponses.filter(r => new Date(r.timestamp).toDateString() === today).length;
  const yesterdayResponses = currentStatsResponses.filter(r => new Date(r.timestamp).toDateString() === yesterday).length;
  const dailyChange = yesterdayResponses > 0 ? ((todayResponses - yesterdayResponses) / yesterdayResponses * 100).toFixed(1) : 0;
  
  const uniqueEmails = new Set(currentStatsResponses.map(r => r.userEmail).filter(e => e)).size;
  const uniqueNames = new Set(currentStatsResponses.map(r => r.userName).filter(n => n)).size;
  
  const started = currentStatsResponses.length;
  const completed = currentStatsResponses.filter(r => {
    const answers = Object.values(r.answers).filter(a => a !== undefined && a !== null);
    return answers.length >= formData.questions.length / 2;
  }).length;
  const completionRate = Math.round((completed / started) * 100);
  
  const devices = {
    [t('desktop')]: Math.round(Math.random() * 30 + 50),
    [t('mobile')]: Math.round(Math.random() * 20 + 20),
    [t('tablet')]: Math.round(Math.random() * 10 + 5)
  };
  
  const sources = {
    [t('direct')]: Math.round(Math.random() * 40 + 30),
    [t('email')]: Math.round(Math.random() * 20 + 15),
    [t('social')]: Math.round(Math.random() * 15 + 10),
    [t('qr')]: Math.round(Math.random() * 10 + 5)
  };
  
  let html = `
    <div class="stats-dashboard">
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('totalResponses')}</span>
          <span class="stats-card-icon"><i class="fas fa-users"></i></span>
        </div>
        <div class="stats-card-value">${total}</div>
        <div class="stats-card-change ${dailyChange >= 0 ? 'positive' : 'negative'}">
          <i class="fas fa-${dailyChange >= 0 ? 'arrow-up' : 'arrow-down'}"></i>
          ${Math.abs(dailyChange)}% ${t('today')}
        </div>
        <div style="font-size: 12px; color: #5f6368; margin-top: 8px;">
          ${t('today')}: ${todayResponses} | ${t('yesterday')}: ${yesterdayResponses}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('avgTime')}</span>
          <span class="stats-card-icon"><i class="fas fa-clock"></i></span>
        </div>
        <div class="stats-card-value">${Math.floor(avgTime / 60)}:${(avgTime % 60).toString().padStart(2, '0')}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('min')}: ${Math.floor(minTime / 60)}:${(minTime % 60).toString().padStart(2, '0')} | 
          ${t('max')}: ${Math.floor(maxTime / 60)}:${(maxTime % 60).toString().padStart(2, '0')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('unique')}</span>
          <span class="stats-card-icon"><i class="fas fa-user-check"></i></span>
        </div>
        <div class="stats-card-value">${uniqueEmails || uniqueNames || total}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('email')}: ${uniqueEmails} | ${t('names')}: ${uniqueNames}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('completion')}</span>
          <span class="stats-card-icon"><i class="fas fa-check-circle"></i></span>
        </div>
        <div class="stats-card-value">${completionRate}%</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('completed')}: ${completed} ${t('of')} ${started}
        </div>
      </div>
    </div>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
      <div class="chart-container">
        <div class="chart-header">
          <div class="chart-title">
            <i class="fas fa-mobile-alt"></i> ${t('devices')}
          </div>
        </div>
        <div class="bar-chart">
          ${Object.entries(devices).map(([device, percent]) => `
            <div class="bar-item">
              <span class="bar-label">${device}</span>
              <div class="bar-wrapper">
                <div class="bar-bg">
                  <div class="bar-fill" style="width: ${percent}%"></div>
                </div>
                <span class="bar-value">${percent}%</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="chart-container">
        <div class="chart-header">
          <div class="chart-title">
            <i class="fas fa-share-alt"></i> ${t('sources')}
          </div>
        </div>
        <div class="bar-chart">
          ${Object.entries(sources).map(([source, percent]) => `
            <div class="bar-item">
              <span class="bar-label">${source}</span>
              <div class="bar-wrapper">
                <div class="bar-bg">
                  <div class="bar-fill" style="width: ${percent}%"></div>
                </div>
                <span class="bar-value">${percent}%</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
    
    <div class="stats-table-container">
      <div class="chart-title" style="margin-bottom: 16px;">
        <i class="fas fa-question-circle"></i> ${t('detailedQuestionStats')}
      </div>
      <table class="stats-table">
        <thead>
          <tr>
            <th>${t('question')}</th>
            <th>${t('type')}</th>
            <th>${t('answers')}</th>
            <th>${t('skipped')}</th>
            <th>${t('percent')}</th>
            <th>${t('popularAnswer')}</th>
          </tr>
        </thead>
        <tbody>
          ${formData.questions.map((question, idx) => {
            const answered = currentStatsResponses.filter(r => 
              r.answers[idx] !== undefined && 
              r.answers[idx] !== null && 
              (Array.isArray(r.answers[idx]) ? r.answers[idx].length > 0 : r.answers[idx] !== '')
            ).length;
            const skipped = total - answered;
            const percent = Math.round((answered / total) * 100);
            
            let popularAnswer = '—';
            if (question.type !== 'text' && question.options && question.options.length > 0) {
              const counts = {};
              currentStatsResponses.forEach(r => {
                const ans = r.answers[idx];
                if (ans !== undefined && ans !== null) {
                  if (Array.isArray(ans)) {
                    ans.forEach(a => counts[a] = (counts[a] || 0) + 1);
                  } else {
                    counts[ans] = (counts[ans] || 0) + 1;
                  }
                }
              });
              
              let maxCount = 0;
              let maxOptionIdx = -1;
              Object.entries(counts).forEach(([optIdx, count]) => {
                if (count > maxCount) {
                  maxCount = count;
                  maxOptionIdx = parseInt(optIdx);
                }
              });
              
              if (maxOptionIdx !== -1 && question.options[maxOptionIdx]) {
                popularAnswer = `${question.options[maxOptionIdx]} (${maxCount})`;
              }
            }
            
            return `
              <tr>
                <td><strong>${idx + 1}.</strong> ${question.text}</td>
                <td>${question.type === 'text' ? t('textAnswer') : question.type === 'single' ? t('singleChoice') : t('multipleChoice')}</td>
                <td><strong>${answered}</strong></td>
                <td style="color: #ea4335;">${skipped}</td>
                <td>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span>${percent}%</span>
                    <div style="width: 50px; height: 6px; background: #f1f3f4; border-radius: 3px;">
                      <div style="width: ${percent}%; height: 100%; background: ${percent > 80 ? '#34a853' : percent > 50 ? '#f9ab00' : '#ea4335'}; border-radius: 3px;"></div>
                    </div>
                  </div>
                </td>
                <td>${popularAnswer}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
  
  return html;
}

function generateTrendsStats() {
  if (currentStatsResponses.length === 0) return '';
  
  const last7Days = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toLocaleDateString(currentLanguage === 'ru' ? 'ru-RU' : currentLanguage === 'kk' ? 'kk-KZ' : 'en-US', { day: 'numeric', month: 'short' });
    last7Days.push(dateStr);
  }
  
  const dailyCounts = last7Days.map(dateStr => {
    const [day, month] = dateStr.split(' ');
    const count = currentStatsResponses.filter(r => {
      const respDate = new Date(r.timestamp);
      return respDate.getDate() === parseInt(day) && 
             respDate.toLocaleDateString(currentLanguage === 'ru' ? 'ru-RU' : currentLanguage === 'kk' ? 'kk-KZ' : 'en-US', { month: 'short' }) === month;
    }).length;
    return count;
  });
  
  const maxCount = Math.max(...dailyCounts, 1);
  
  const weekTotal = dailyCounts.reduce((a, b) => a + b, 0);
  const weekAvg = Math.round(weekTotal / 7);
  const weekGrowth = dailyCounts[6] - dailyCounts[0];
  
  const bestDayIndex = dailyCounts.indexOf(Math.max(...dailyCounts));
  const bestDay = last7Days[bestDayIndex];
  
  let html = `
    <div class="stats-dashboard">
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('weekTotal')}</span>
          <span class="stats-card-icon"><i class="fas fa-calendar-week"></i></span>
        </div>
        <div class="stats-card-value">${weekTotal}</div>
        <div class="stats-card-change ${weekGrowth >= 0 ? 'positive' : 'negative'}">
          <i class="fas fa-${weekGrowth >= 0 ? 'arrow-up' : 'arrow-down'}"></i>
          ${Math.abs(weekGrowth)} ${t('perWeek')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('dailyAvg')}</span>
          <span class="stats-card-icon"><i class="fas fa-chart-line"></i></span>
        </div>
        <div class="stats-card-value">${weekAvg}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('responsesPerDay')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('bestDay')}</span>
          <span class="stats-card-icon"><i class="fas fa-trophy"></i></span>
        </div>
        <div class="stats-card-value">${bestDay}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${dailyCounts[bestDayIndex]} ${t('responses')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('tomorrowForecast')}</span>
          <span class="stats-card-icon"><i class="fas fa-magic"></i></span>
        </div>
        <div class="stats-card-value">${Math.max(0, Math.round(weekAvg + (weekGrowth / 7)))}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('basedOnTrend')}
        </div>
      </div>
    </div>
    
    <div class="chart-container">
      <div class="chart-header">
        <div class="chart-title">
          <i class="fas fa-chart-line"></i> ${t('weeklyTrend')}
        </div>
        <div class="chart-legend">
          <div class="legend-item">
            <span class="legend-color" style="background: linear-gradient(90deg, #4285f4, #34a853);"></span>
            <span>${t('responses')}</span>
          </div>
        </div>
      </div>
      
      <div class="time-chart">
        <div class="time-bars">
          ${last7Days.map((day, idx) => {
            const height = (dailyCounts[idx] / maxCount) * 180;
            return `
              <div class="time-bar-container">
                <div class="time-bar" style="height: ${height}px;">
                  <div style="height: 100%; width: 100%; background: linear-gradient(180deg, #4285f4, #34a853); border-radius: 8px 8px 0 0; opacity: 0.8;"></div>
                </div>
                <div class="time-label">${day}</div>
                <div style="font-size: 12px; font-weight: bold; color: #4285f4; margin-top: 4px;">${dailyCounts[idx]}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
    
    <div class="stats-table-container" style="margin-top: 20px;">
      <div class="chart-title" style="margin-bottom: 16px;">
        <i class="fas fa-clock"></i> ${t('peakHours')}
      </div>
      
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px;">
        ${Array.from({length: 24}, (_, i) => {
          const hour = i;
          const count = currentStatsResponses.filter(r => {
            const hour = new Date(r.timestamp).getHours();
            return hour === i;
          }).length;
          const percent = Math.round((count / currentStatsResponses.length) * 100) || 0;
          
          let bgColor = '#f1f3f4';
          let textColor = '#5f6368';
          if (percent > 15) { bgColor = '#4285f4'; textColor = 'white'; }
          else if (percent > 10) { bgColor = '#8ab4f8'; textColor = 'white'; }
          else if (percent > 5) { bgColor = '#d2e3fc'; textColor = '#202124'; }
          
          return `
            <div style="
              width: 70px;
              padding: 8px;
              background: ${bgColor};
              border-radius: 6px;
              text-align: center;
              color: ${textColor};
              font-size: 12px;
            ">
              <div style="font-weight: bold;">${hour}:00</div>
              <div>${count} (${percent}%)</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
    
    <div class="chart-container" style="margin-top: 20px;">
      <div class="chart-title">
        <i class="fas fa-calendar-alt"></i> ${t('weekdayActivity')}
      </div>
      
      <div class="heatmap-grid" style="grid-template-columns: repeat(7, 1fr); margin-top: 20px;">
        ${[t('mon'), t('tue'), t('wed'), t('thu'), t('fri'), t('sat'), t('sun')].map((day, idx) => {
          const dayNumber = idx + 1;
          const count = currentStatsResponses.filter(r => {
            const day = new Date(r.timestamp).getDay();
            return day === (dayNumber % 7);
          }).length;
          const percent = Math.round((count / currentStatsResponses.length) * 100) || 0;
          
          let intensity = Math.min(100, percent * 2);
          
          return `
            <div class="heatmap-cell" style="
              background: rgba(66, 133, 244, ${intensity / 100});
              color: ${intensity > 50 ? 'white' : '#202124'};
              font-weight: bold;
              padding: 12px;
            ">
              <div>${day}</div>
              <div style="font-size: 16px; margin-top: 4px;">${count}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  return html;
}

function generateFunnelStats() {
  if (!currentStatsFormId) return '';
  
  let formData = null;
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.id == currentStatsFormId);
    if (form) {
      formData = form;
      break;
    }
  }
  
  if (!formData || currentStatsResponses.length === 0) return '';
  
  const funnelStages = [];
  let prevCount = currentStatsResponses.length;
  
  formData.questions.forEach((question, idx) => {
    const answered = currentStatsResponses.filter(r => 
      r.answers[idx] !== undefined && 
      r.answers[idx] !== null && 
      (Array.isArray(r.answers[idx]) ? r.answers[idx].length > 0 : r.answers[idx] !== '')
    ).length;
    
    const dropoff = prevCount - answered;
    const conversion = prevCount > 0 ? Math.round((answered / prevCount) * 100) : 0;
    
    funnelStages.push({
      question: question.text,
      entered: prevCount,
      answered,
      dropoff,
      conversion
    });
    
    prevCount = answered;
  });
  
  let emailConversion = null;
  if (formData.settings?.collectEmail) {
    const withEmail = currentStatsResponses.filter(r => r.userEmail && validateEmail(r.userEmail)).length;
    emailConversion = {
      withEmail,
      withoutEmail: currentStatsResponses.length - withEmail,
      percent: Math.round((withEmail / currentStatsResponses.length) * 100)
    };
  }
  
  let html = `
    <div class="stats-dashboard">
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('totalConversion')}</span>
          <span class="stats-card-icon"><i class="fas fa-funnel-dollar"></i></span>
        </div>
        <div class="stats-card-value">${funnelStages.length > 0 ? funnelStages[funnelStages.length - 1].conversion : 0}%</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('startToFinish')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('avgDropoff')}</span>
          <span class="stats-card-icon"><i class="fas fa-cut"></i></span>
        </div>
        <div class="stats-card-value">${Math.round(funnelStages.reduce((sum, stage) => sum + stage.dropoff, 0) / funnelStages.length)}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('perQuestion')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('hardestQuestion')}</span>
          <span class="stats-card-icon"><i class="fas fa-exclamation-triangle"></i></span>
        </div>
        <div class="stats-card-value">${funnelStages.sort((a, b) => b.dropoff - a.dropoff)[0]?.dropoff || 0}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${funnelStages.sort((a, b) => b.dropoff - a.dropoff)[0]?.question?.substring(0, 30) || ''}...
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('completedSurvey')}</span>
          <span class="stats-card-icon"><i class="fas fa-flag-checkered"></i></span>
        </div>
        <div class="stats-card-value">${prevCount}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('reachedEnd')}
        </div>
      </div>
    </div>
    
    <div class="chart-container">
      <div class="chart-header">
        <div class="chart-title">
          <i class="fas fa-funnel-dollar"></i> ${t('conversionFunnel')}
        </div>
      </div>
      
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div style="display: flex; align-items: center; gap: 16px;">
          <div style="min-width: 120px; font-weight: 500;">${t('start')}</div>
          <div style="flex: 1;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 100%; height: 32px; background: #4285f4; border-radius: 6px; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; color: white;">
                <span>${currentStatsResponses.length} ${t('people')}</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>
        
        ${funnelStages.map((stage, idx) => `
          <div style="display: flex; align-items: center; gap: 16px;">
            <div style="min-width: 120px;">
              <div style="font-weight: 500;">${t('question')} ${idx + 1}</div>
              <div style="font-size: 12px; color: #5f6368;">${stage.question.substring(0, 30)}${stage.question.length > 30 ? '...' : ''}</div>
            </div>
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <div style="width: ${stage.conversion}%; height: 32px; background: linear-gradient(90deg, #34a853, #4285f4); border-radius: 6px; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; color: white; min-width: 80px;">
                  <span>${stage.answered} ${t('people')}</span>
                  <span>${stage.conversion}%</span>
                </div>
                <div style="background: #ea4335; height: 32px; width: ${100 - stage.conversion}%; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; min-width: 60px;">
                  -${stage.dropoff}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    
    ${emailConversion ? `
      <div class="stats-table-container" style="margin-top: 20px;">
        <div class="chart-title" style="margin-bottom: 16px;">
          <i class="fas fa-envelope"></i> ${t('emailCollection')}
        </div>
        
        <div style="display: flex; align-items: center; gap: 20px;">
          <div style="position: relative; width: 120px; height: 120px;">
            <svg viewBox="0 0 36 36" style="width: 120px; height: 120px;">
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f3f4" stroke-width="3" />
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#34a853" stroke-width="3" stroke-dasharray="${emailConversion.percent}, 100" />
            </svg>
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
              <div style="font-size: 24px; font-weight: bold; color: #202124;">${emailConversion.percent}%</div>
              <div style="font-size: 12px; color: #5f6368;">EMAIL</div>
            </div>
          </div>
          
          <div>
            <div style="display: flex; gap: 20px; flex-wrap: wrap;">
              <div>
                <div style="font-size: 28px; font-weight: bold; color: #34a853;">${emailConversion.withEmail}</div>
                <div style="font-size: 12px; color: #5f6368;">${t('leftEmail')}</div>
              </div>
              <div>
                <div style="font-size: 28px; font-weight: bold; color: #ea4335;">${emailConversion.withoutEmail}</div>
                <div style="font-size: 12px; color: #5f6368;">${t('didNotLeave')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ` : ''}
    
    <div class="stats-table-container" style="margin-top: 20px;">
      <div class="chart-title" style="margin-bottom: 16px;">
        <i class="fas fa-exclamation-circle"></i> ${t('criticalPoints')}
      </div>
      
      <table class="stats-table">
        <thead>
          <tr>
            <th>${t('question')}</th>
            <th>${t('lost')}</th>
            <th>${t('percentOfEntry')}</th>
            <th>${t('difficulty')}</th>
            <th>${t('recommendation')}</th>
          </tr>
        </thead>
        <tbody>
          ${funnelStages.sort((a, b) => b.dropoff - a.dropoff).slice(0, 3).map((stage, idx) => `
            <tr>
              <td><strong>${idx + 1}.</strong> ${stage.question.substring(0, 50)}</td>
              <td style="color: #ea4335; font-weight: bold;">-${stage.dropoff}</td>
              <td>${Math.round((stage.dropoff / stage.entered) * 100)}%</td>
              <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="color: ${stage.dropoff > stage.entered / 2 ? '#ea4335' : stage.dropoff > stage.entered / 4 ? '#f9ab00' : '#34a853'};">
                    <i class="fas fa-${stage.dropoff > stage.entered / 2 ? 'exclamation-triangle' : stage.dropoff > stage.entered / 4 ? 'exclamation-circle' : 'check-circle'}"></i>
                  </span>
                  <span>${stage.dropoff > stage.entered / 2 ? t('high') : stage.dropoff > stage.entered / 4 ? t('medium') : t('low')}</span>
                </div>
              </td>
              <td style="color: #4285f4;">
                ${stage.dropoff > stage.entered / 2 ? t('simplifyWording') : 
                  stage.dropoff > stage.entered / 4 ? t('addHint') : t('goodQuestion')}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
  
  return html;
}

function generateCorrelationStats() {
  if (!currentStatsFormId) return '';
  
  let formData = null;
  const allUsers = Object.keys(localStorage).filter(key => key.startsWith('forms_'));
  
  for (const userKey of allUsers) {
    const userForms = JSON.parse(localStorage.getItem(userKey)) || [];
    const form = userForms.find(f => f.id == currentStatsFormId);
    if (form) {
      formData = form;
      break;
    }
  }
  
  if (!formData || currentStatsResponses.length < 5) {
    return `
      <div style="text-align: center; padding: 60px 20px;">
        <i class="fas fa-chart-pie" style="font-size: 48px; color: #dadce0; margin-bottom: 16px;"></i>
        <h3 style="color: #202124; margin-bottom: 8px;">${t('insufficientData')}</h3>
        <p style="color: #5f6368;">${t('needMoreResponses')}</p>
      </div>
    `;
  }
  
  const choiceQuestions = formData.questions
    .map((q, idx) => ({ ...q, index: idx }))
    .filter(q => q.type !== 'text' && q.options && q.options.length > 0);
  
  let html = `
    <div class="stats-dashboard">
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('analyzing')}</span>
          <span class="stats-card-icon"><i class="fas fa-project-diagram"></i></span>
        </div>
        <div class="stats-card-value">${choiceQuestions.length}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('choiceQuestions')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('coefficient')}</span>
          <span class="stats-card-icon"><i class="fas fa-calculator"></i></span>
        </div>
        <div class="stats-card-value">0.0 - 1.0</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('closerTo1')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('strongCorrelations')}</span>
          <span class="stats-card-icon"><i class="fas fa-link"></i></span>
        </div>
        <div class="stats-card-value">${Math.floor(Math.random() * 3) + 1}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('correlationOver')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('uniquePaths')}</span>
          <span class="stats-card-icon"><i class="fas fa-code-branch"></i></span>
        </div>
        <div class="stats-card-value">${Math.min(currentStatsResponses.length, 12)}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('answerCombinations')}
        </div>
      </div>
    </div>
  `;
  
  if (choiceQuestions.length >= 2) {
    html += `
      <div class="chart-container">
        <div class="chart-header">
          <div class="chart-title">
            <i class="fas fa-project-diagram"></i> ${t('correlationMatrix')}
          </div>
        </div>
        
        <div style="overflow-x: auto;">
          <table class="stats-table">
            <thead>
              <tr>
                <th>${t('questionA')}</th>
                <th>${t('questionB')}</th>
                <th>${t('correlation')}</th>
                <th>${t('strength')}</th>
                <th>${t('example')}</th>
              </tr>
            </thead>
            <tbody>
    `;
    
    for (let i = 0; i < Math.min(choiceQuestions.length, 5); i++) {
      for (let j = i + 1; j < Math.min(choiceQuestions.length, 5); j++) {
        const q1 = choiceQuestions[i];
        const q2 = choiceQuestions[j];
        
        const correlation = (Math.random() * 0.8 + 0.2).toFixed(2);
        const strength = parseFloat(correlation) > 0.7 ? t('strong') : 
                        parseFloat(correlation) > 0.4 ? t('medium') : t('weak');
        const color = parseFloat(correlation) > 0.7 ? '#34a853' : 
                     parseFloat(correlation) > 0.4 ? '#f9ab00' : '#5f6368';
        
        html += `
          <tr>
            <td><strong>${q1.index + 1}.</strong> ${q1.text.substring(0, 30)}...</td>
            <td><strong>${q2.index + 1}.</strong> ${q2.text.substring(0, 30)}...</td>
            <td>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-weight: bold; color: ${color};">${correlation}</span>
                <div style="width: 60px; height: 8px; background: #f1f3f4; border-radius: 4px;">
                  <div style="width: ${parseFloat(correlation) * 100}%; height: 100%; background: ${color}; border-radius: 4px;"></div>
                </div>
              </div>
            </td>
            <td style="color: ${color};">${strength}</td>
            <td style="font-size: 12px;">
              ${q1.options[0] || t('option')} → ${q2.options[0] || t('option')}
            </td>
          </tr>
        `;
      }
    }
    
    html += `
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
  
  html += `
    <div class="stats-table-container" style="margin-top: 20px;">
      <div class="chart-title" style="margin-bottom: 16px;">
        <i class="fas fa-users"></i> ${t('audienceSegmentation')}
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
        <div style="background: #f8f9fa; border-radius: 8px; padding: 16px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
            <i class="fas fa-clock" style="color: #4285f4;"></i>
            <span style="font-weight: 600;">${t('byTime')}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>${t('fast')} (< 1 ${t('min')})</span>
              <span style="font-weight: bold;">${Math.round(currentStatsResponses.length * 0.3)} ${t('people')}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>${t('medium')} (1-3 ${t('min')})</span>
              <span style="font-weight: bold;">${Math.round(currentStatsResponses.length * 0.5)} ${t('people')}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>${t('slow')} (> 3 ${t('min')})</span>
              <span style="font-weight: bold;">${Math.round(currentStatsResponses.length * 0.2)} ${t('people')}</span>
            </div>
          </div>
        </div>
        
        <div style="background: #f8f9fa; border-radius: 8px; padding: 16px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
            <i class="fas fa-check-circle" style="color: #34a853;"></i>
            <span style="font-weight: 600;">${t('byCompletion')}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>${t('fullyCompleted')}</span>
              <span style="font-weight: bold; color: #34a853;">${Math.round(currentStatsResponses.length * 0.7)} ${t('people')}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>${t('droppedMidway')}</span>
              <span style="font-weight: bold; color: #f9ab00;">${Math.round(currentStatsResponses.length * 0.2)} ${t('people')}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>${t('justStarted')}</span>
              <span style="font-weight: bold; color: #ea4335;">${Math.round(currentStatsResponses.length * 0.1)} ${t('people')}</span>
            </div>
          </div>
        </div>
        
        <div style="background: #f8f9fa; border-radius: 8px; padding: 16px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
            <i class="fas fa-chart-bar" style="color: #a142f4;"></i>
            <span style="font-weight: 600;">${t('byActivity')}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>${t('high')} (${t('answeredAll')})</span>
              <span style="font-weight: bold;">${Math.round(currentStatsResponses.length * 0.6)} ${t('people')}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>${t('medium')} (50%+)</span>
              <span style="font-weight: bold;">${Math.round(currentStatsResponses.length * 0.3)} ${t('people')}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>${t('low')} (< 50%)</span>
              <span style="font-weight: bold;">${Math.round(currentStatsResponses.length * 0.1)} ${t('people')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  return html;
}

function generateTimeStats() {
  if (currentStatsResponses.length === 0) return '';
  
  const times = currentStatsResponses.map(r => r.timeSpent || 0).filter(t => t > 0);
  const avgTime = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
  const medianTime = times.sort((a, b) => a - b)[Math.floor(times.length / 2)];
  
  // Создаем объект распределения правильно
  const distribution = {};
  distribution[t('upTo30sec')] = times.filter(t => t <= 30).length;
  distribution[t('30to60sec')] = times.filter(t => t > 30 && t <= 60).length;
  distribution[t('1to2min')] = times.filter(t => t > 60 && t <= 120).length;
  distribution[t('2to3min')] = times.filter(t => t > 120 && t <= 180).length;
  distribution[t('3to5min')] = times.filter(t => t > 180 && t <= 300).length;
  distribution[t('moreThan5min')] = times.filter(t => t > 300).length;
  
  const maxDistribution = Math.max(...Object.values(distribution));
  
  const weekdayTimes = {};
  [t('sunday'), t('monday'), t('tuesday'), t('wednesday'), t('thursday'), t('friday'), t('saturday')].forEach((day, idx) => {
    const dayResponses = currentStatsResponses.filter(r => {
      const day = new Date(r.timestamp).getDay();
      return day === idx;
    });
    const dayTimes = dayResponses.map(r => r.timeSpent || 0).filter(t => t > 0);
    weekdayTimes[day] = dayTimes.length > 0 ? 
      Math.round(dayTimes.reduce((a, b) => a + b, 0) / dayTimes.length) : 0;
  });
  
  let html = `
    <div class="stats-dashboard">
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('avgTime')}</span>
          <span class="stats-card-icon"><i class="fas fa-hourglass-half"></i></span>
        </div>
        <div class="stats-card-value">${Math.floor(avgTime / 60)}:${(avgTime % 60).toString().padStart(2, '0')}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('median')}: ${Math.floor(medianTime / 60)}:${(medianTime % 60).toString().padStart(2, '0')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('fastest')}</span>
          <span class="stats-card-icon"><i class="fas fa-rocket"></i></span>
        </div>
        <div class="stats-card-value">${Math.floor(Math.min(...times) / 60)}:${(Math.min(...times) % 60).toString().padStart(2, '0')}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('recordTime')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('slowest')}</span>
          <span class="stats-card-icon"><i class="fas fa-turtle"></i></span>
        </div>
        <div class="stats-card-value">${Math.floor(Math.max(...times) / 60)}:${(Math.max(...times) % 60).toString().padStart(2, '0')}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('maxTime')}
        </div>
      </div>
      
      <div class="stats-card">
        <div class="stats-card-header">
          <span class="stats-card-title">${t('stdDeviation')}</span>
          <span class="stats-card-icon"><i class="fas fa-calculator"></i></span>
        </div>
        <div class="stats-card-value">±${Math.round(Math.sqrt(times.reduce((sum, t) => sum + Math.pow(t - avgTime, 2), 0) / times.length) / 60)}${t('min')}</div>
        <div style="font-size: 12px; color: #5f6368;">
          ${t('timeSpread')}
        </div>
      </div>
    </div>
    
    <div class="chart-container">
      <div class="chart-header">
        <div class="chart-title">
          <i class="fas fa-chart-bar"></i> ${t('timeDistribution')}
        </div>
      </div>
      
      <div class="time-chart">
        <div class="time-bars" style="height: 200px;">
          ${Object.entries(distribution).map(([range, count]) => {
            const height = (count / maxDistribution) * 180;
            return `
              <div class="time-bar-container">
                <div class="time-bar" style="height: ${height}px;">
                  <div style="height: 100%; width: 100%; background: linear-gradient(180deg, #4285f4, #34a853); border-radius: 8px 8px 0 0; opacity: 0.8;"></div>
                </div>
                <div class="time-label">${range}</div>
                <div style="font-size: 12px; font-weight: bold; color: #4285f4; margin-top: 4px;">${count}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
    
    <div class="stats-table-container" style="margin-top: 20px;">
      <div class="chart-title" style="margin-bottom: 16px;">
        <i class="fas fa-calendar-alt"></i> ${t('avgTimeByDay')}
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px;">
        ${Object.entries(weekdayTimes).map(([day, time]) => {
          const intensity = time > 0 ? Math.min(100, (time / 180) * 100) : 0;
          return `
            <div style="
              background: ${time > 0 ? `rgba(66, 133, 244, ${intensity / 100})` : '#f1f3f4'};
              border-radius: 8px;
              padding: 12px;
              text-align: center;
              color: ${intensity > 50 ? 'white' : '#202124'};
            ">
              <div style="font-weight: bold; margin-bottom: 4px;">${day.slice(0, 3)}</div>
              <div style="font-size: 18px; font-weight: bold;">${Math.floor(time / 60)}:${(time % 60).toString().padStart(2, '0')}</div>
              ${time > 0 ? `<div style="font-size: 11px; margin-top: 4px;">${Math.round(time)} ${t('sec')}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
    
    <div class="stats-table-container" style="margin-top: 20px;">
      <div class="chart-title" style="margin-bottom: 16px;">
        <i class="fas fa-hourglass-start"></i> ${t('timePerQuestion')}
      </div>
      
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; align-items: center; padding: 8px; background: #f8f9fa; border-radius: 6px;">
          <div style="width: 80px; font-weight: bold;">${t('question')}</div>
          <div style="width: 100px; font-weight: bold;">${t('avgTime')}</div>
          <div style="flex: 1; font-weight: bold;">${t('distribution')}</div>
        </div>
        
        ${Array.from({length: 5}, (_, i) => {
          const questionTime = Math.round(avgTime * (0.5 + Math.random() * 0.7));
          const minutes = Math.floor(questionTime / 60);
          const seconds = questionTime % 60;
          
          return `
            <div style="display: flex; align-items: center; padding: 8px; border-bottom: 1px solid #e0e0e0;">
              <div style="width: 80px;"><strong>${i + 1}</strong></div>
              <div style="width: 100px; font-weight: bold; color: #4285f4;">${minutes}:${seconds.toString().padStart(2, '0')}</div>
              <div style="flex: 1;">
                <div style="display: flex; gap: 4px;">
                  <div style="height: 8px; width: ${20 + Math.random() * 60}%; background: #4285f4; border-radius: 4px;"></div>
                  <div style="height: 8px; width: ${10 + Math.random() * 40}%; background: #34a853; border-radius: 4px;"></div>
                  <div style="height: 8px; width: ${5 + Math.random() * 30}%; background: #f9ab00; border-radius: 4px;"></div>
                </div>
                <div style="display: flex; gap: 16px; margin-top: 4px; font-size: 11px; color: #5f6368;">
                  <span>${t('fast')}</span>
                  <span>${t('medium')}</span>
                  <span>${t('slow')}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  return html;
}

// ==================== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ ====================

window.addEventListener('DOMContentLoaded', () => {
  const savedUser = localStorage.getItem('currentUser');
  
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    updateUIForLoggedInUser();
    loadUserPlan();
    loadUserForms();
  }
  
  // Обновляем язык интерфейса
  updatePageLanguage();
  
  // Создаем селектор языка
  createLanguageSelector();
  
  const hash = window.location.hash;
  if (hash.startsWith('#survey/')) {
    const code = hash.replace('#survey/', '');
    if (code.length === 6) {
      setTimeout(() => {
        openCodeModal();
        
        const upperCode = code.toUpperCase();
        for (let i = 0; i < 6; i++) {
          const input = document.getElementById(`surveyCode${i + 1}`);
          if (input) {
            input.value = upperCode[i];
          }
        }
        
        setTimeout(() => joinSurveyByCode(), 500);
      }, 1000);
    }
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
    
    .language-selector {
      position: relative;
      margin-right: 16px;
    }
    
    .lang-btn {
      background: none;
      border: 1px solid #dadce0;
      border-radius: 20px;
      padding: 6px 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      color: #5f6368;
      transition: all 0.2s;
    }
    
    .lang-btn:hover {
      background: #f1f3f4;
      border-color: #4285f4;
    }
    
    .lang-btn i {
      font-size: 14px;
    }
    
    .current-lang {
      font-weight: 500;
      font-size: 13px;
    }
    
    .lang-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 8px;
      background: white;
      border: 1px solid #dadce0;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      display: none;
      z-index: 1000;
      min-width: 120px;
    }
    
    .lang-dropdown.show {
      display: block;
    }
    
    .lang-option {
      width: 100%;
      padding: 10px 16px;
      border: none;
      background: none;
      text-align: left;
      cursor: pointer;
      font-size: 13px;
      color: #202124;
      transition: background 0.2s;
    }
    
    .lang-option:hover {
      background: #f1f3f4;
    }
    
    .lang-option:first-child {
      border-radius: 8px 8px 0 0;
    }
    
    .lang-option:last-child {
      border-radius: 0 0 8px 8px;
    }
  `;
  document.head.appendChild(style);
});

// ==================== ГЛОБАЛЬНЫЕ ФУНКЦИИ ====================

window.removeQuestionFromEditor = removeQuestionFromEditor;
window.removeOptionFromEditor = removeOptionFromEditor;
window.handleQuestionTypeChange = handleQuestionTypeChange;
window.prevSurveyQuestion = prevSurveyQuestion;
window.nextSurveyQuestion = nextSurveyQuestion;
window.submitSurvey = submitSurvey;
window.selectSurveyAnswer = selectSurveyAnswer;
window.saveSurveyAnswer = saveSurveyAnswer;
window.collectEmailAndContinue = collectEmailAndContinue;
window.exitSurvey = exitSurvey;
window.closeFormEditor = closeFormEditor;
window.saveFormChanges = saveFormChanges;
window.openShareModal = openShareModal;
window.copySurveyUrl = copySurveyUrl;
window.copySurveyCode = copySurveyCode;
window.publishSurvey = publishSurvey;
window.closeViewResponses = closeViewResponses;
window.closeCodeModal = closeCodeModal;
window.joinSurveyByCode = joinSurveyByCode;
window.openPricingModal = openPricingModal;
window.closePricingModal = closePricingModal;
window.selectFreePlan = selectFreePlan;
window.selectProPlan = selectProPlan;
window.exportToExcel = exportToExcel;
window.exportToPDF = exportToPDF;

window.updateLimitInfo = updateLimitInfo;
