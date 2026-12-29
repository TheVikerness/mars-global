type PaymentOption = [name: string, details: string]

type ProjectCopy = {
  life: string
  amenities: [string, string, string]
  viewPhoto: string
  location: string
  district: string
  directions: string
  explore: string
  map: {
    alt: string
    caption: string
    avenue: string
    street: string
    park: [string, string]
    garden: string
  }
  howToBuy: string
  viewing: string
  purchase: [PaymentOption, PaymentOption, PaymentOption]
  disclaimer: string
  backToTop: string
  callback: {
    complete: string
    summary: string
    done: string
    nameError: string
    phoneError: string
    unit: (id: string, area: string) => string
    intro: string
    name: string
    fullName: string
    phone: string
    privacy: string
  }
}

export const projectCopy: Record<'en' | 'ru' | 'kk', ProjectCopy> = {
  en: {
    life: 'Life at Alma Hills',
    amenities: [
      'A winding footpath connects both buildings through a private, car-free garden. Benches sit beneath the trees, with space to play on the lawn.',
      'Three-metre ceilings and full-height windows bring daylight deep into each home. Every layout includes a private balcony.',
      'Step inside to a staffed reception desk, a quiet seating area and lifts straight down to the underground garage.',
    ],
    viewPhoto: 'View photo',
    location: 'Location',
    district: 'Bostandyk District, Almaty',
    directions: 'Alma Hills sits just north of Al-Farabi Avenue, between First President’s Park and the Botanical Garden.',
    explore: 'Explore the district',
    map: {
      alt: 'Concept map of Alma Hills near Al-Farabi Avenue',
      caption: 'Illustrative location',
      avenue: 'Al-Farabi Ave',
      street: 'Navoi St',
      park: ['First President’s', 'Park'],
      garden: 'Botanical Garden',
    },
    howToBuy: 'How to buy',
    viewing: 'Have an apartment in mind? Talk to our team about a viewing or a payment plan.',
    purchase: [
      ['Full payment', 'Choose your apartment, review the price and handover date, then arrange a single payment at signing.'],
      ['Installments', 'Try a sample plan with a 30% deposit and the balance split into 12 monthly payments. Ask for a schedule for your preferred apartment.'],
      ['Mortgage', 'Pick a layout and request a call to discuss bank financing. Your lender determines the available terms and down payment.'],
    ],
    disclaimer: 'Demo project. Apartment details, prices and purchase terms are illustrative.',
    backToTop: 'Back to top',
    callback: {
      complete: 'Demo complete',
      summary: 'The request form is ready for the sales team’s contact system. No details were saved or sent.',
      done: 'Done',
      nameError: 'Please enter your name.',
      phoneError: 'Enter a phone number with 7 to 15 digits.',
      unit: (id, area) => `Apartment ${id} · ${area} at Alma Hills`,
      intro: 'Ask about a layout, pricing or a visit to Alma Hills.',
      name: 'Your name',
      fullName: 'Full name',
      phone: 'Phone number',
      privacy: 'Demo only. No contact details will be saved or sent.',
    },
  },
  ru: {
    life: 'Жизнь в Alma Hills',
    amenities: [
      'Дорожка между двумя домами ведёт через закрытый сад без машин. Под деревьями стоят скамейки, а на лужайке можно играть с детьми.',
      'Трёхметровые потолки и окна в пол наполняют комнаты дневным светом. В каждой квартире есть свой балкон.',
      'В холле вас встретит администратор. Здесь можно отдохнуть в тихой зоне с креслами или спуститься на лифте в подземный паркинг.',
    ],
    viewPhoto: 'Открыть фото',
    location: 'Расположение',
    district: 'Алматы, Бостандыкский район',
    directions: 'Alma Hills расположен к северу от проспекта Аль-Фараби, между Парком Первого Президента и Ботаническим садом.',
    explore: 'Посмотреть район на карте',
    map: {
      alt: 'Схема расположения Alma Hills рядом с проспектом Аль-Фараби',
      caption: 'Примерное расположение',
      avenue: 'пр. Аль-Фараби',
      street: 'ул. Навои',
      park: ['Парк Первого', 'Президента'],
      garden: 'Ботанический сад',
    },
    howToBuy: 'Как купить',
    viewing: 'Выбрали квартиру? Договоритесь о просмотре или обсудите с нами условия оплаты.',
    purchase: [
      ['Полная оплата', 'Выберите квартиру, уточните стоимость и срок передачи ключей. При подписании договора внесите всю сумму.'],
      ['Рассрочка', 'Например, можно внести 30% стоимости сразу, а остаток выплатить за 12 месяцев. Запросите график платежей для выбранной квартиры.'],
      ['Ипотека', 'Выберите планировку и закажите звонок, чтобы обсудить ипотеку. Условия кредита и размер первоначального взноса определяет банк.'],
    ],
    disclaimer: 'Демонстрационный проект. Характеристики квартир, цены и условия покупки приведены для примера.',
    backToTop: 'В начало страницы',
    callback: {
      complete: 'Форма проверена',
      summary: 'Это демонстрационная форма. Мы не сохранили ваши данные и не отправили их в отдел продаж.',
      done: 'Готово',
      nameError: 'Введите ваше имя.',
      phoneError: 'Укажите номер телефона от 7 до 15 цифр.',
      unit: (id, area) => `Квартира ${id} · ${area} · Alma Hills`,
      intro: 'Узнайте о планировках и ценах или договоритесь о просмотре квартиры в Alma Hills.',
      name: 'Ваше имя',
      fullName: 'Имя и фамилия',
      phone: 'Номер телефона',
      privacy: 'Демоверсия. Мы не сохраняем и не отправляем ваши контактные данные.',
    },
  },
  kk: {
    life: 'Alma Hills-тегі өмір',
    amenities: [
      'Екі үйді жалғайтын жаяу жүргіншілер жолы көлік кірмейтін жабық бақ арқылы өтеді. Ағаш саясында орындықтар бар, ал көгалда балалар ойнай алады.',
      'Төбенің биіктігі үш метр. Еденнен төбеге дейінгі терезелерден бөлмеге күн сәулесі мол түседі. Әр пәтердің өз балконы бар.',
      'Кіреберісте сізді әкімші қарсы алады. Мұнда тыныш жерде отырып демалуға немесе лифтпен жерасты тұрағына түсуге болады.',
    ],
    viewPhoto: 'Суретті ашу',
    location: 'Орналасқан жері',
    district: 'Алматы, Бостандық ауданы',
    directions: 'Alma Hills әл-Фараби даңғылының солтүстігінде, Тұңғыш Президент саябағы мен Ботаникалық бақтың арасында орналасқан.',
    explore: 'Ауданды картадан көру',
    map: {
      alt: 'Әл-Фараби даңғылы маңындағы Alma Hills кешенінің орналасу сызбасы',
      caption: 'Шамамен орналасқан жері',
      avenue: 'әл-Фараби даңғ.',
      street: 'Науаи көш.',
      park: ['Тұңғыш Президент', 'саябағы'],
      garden: 'Ботаникалық бақ',
    },
    howToBuy: 'Сатып алу жолдары',
    viewing: 'Пәтер таңдадыңыз ба? Пәтерді көруге жазылыңыз немесе төлем шарттарын бізбен талқылаңыз.',
    purchase: [
      ['Толық төлем', 'Пәтерді таңдап, бағасы мен кілтті тапсыру мерзімін нақтылаңыз. Шартқа қол қойған кезде соманы толық төлеңіз.'],
      ['Бөліп төлеу', 'Мысалы, пәтер құнының 30%-ын бірден, ал қалғанын 12 айға бөліп төлеуге болады. Таңдаған пәтеріңіз үшін төлем кестесін сұраңыз.'],
      ['Ипотека', 'Пәтердің жоспарын таңдап, ипотека шарттарын талқылау үшін қоңырауға тапсырыс беріңіз. Несие шарттары мен бастапқы жарна мөлшерін банк белгілейді.'],
    ],
    disclaimer: 'Жобаның демо нұсқасы. Пәтер сипаттамалары, бағалар мен сатып алу шарттары мысал ретінде берілген.',
    backToTop: 'Беттің басына оралу',
    callback: {
      complete: 'Деректер тексерілді',
      summary: 'Бұл өтінімнің үлгісі ғана. Деректеріңіз сақталған жоқ және сату бөліміне жіберілген жоқ.',
      done: 'Дайын',
      nameError: 'Атыңызды енгізіңіз.',
      phoneError: '7–15 цифрдан тұратын телефон нөмірін енгізіңіз.',
      unit: (id, area) => `Alma Hills · ${id} пәтері · ${area}`,
      intro: 'Alma Hills пәтерлерінің жоспары мен бағасын біліңіз немесе пәтерді көруге жазылыңыз.',
      name: 'Атыңыз',
      fullName: 'Аты-жөніңіз',
      phone: 'Телефон нөмірі',
      privacy: 'Демо нұсқасы. Байланыс деректеріңіз сақталмайды және ешқайда жіберілмейді.',
    },
  },
}
