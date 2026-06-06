export const sampleSummary = {
  restaurant: {
    id: 'demo-restaurant-1',
    name: 'Демо Ресторан',
    city: 'Москва',
    currency: '₽'
  },
  period: {
    date: '2026-06-06',
    title: 'Сегодня',
    compareTitle: 'к прошлой пятнице'
  },
  metrics: [
    { key: 'revenue', label: 'Выручка', value: '187 400 ₽', raw: 187400, delta: '+8.4%', status: 'good' },
    { key: 'checks', label: 'Чеки', value: '143', raw: 143, delta: '+3.1%', status: 'good' },
    { key: 'avgCheck', label: 'Средний чек', value: '1 310 ₽', raw: 1310, delta: '-4.7%', status: 'bad' },
    { key: 'guests', label: 'Гости', value: '168', raw: 168, delta: '+5.2%', status: 'good' },
    { key: 'foodcost', label: 'Фудкост', value: '32.6%', raw: 32.6, delta: '+4.1 п.п.', status: 'bad' },
    { key: 'discounts', label: 'Скидки', value: '11 800 ₽', raw: 11800, delta: '+12.0%', status: 'bad' }
  ],
  topDishes: [
    { name: 'Пицца Пепперони', category: 'Пицца', amount: '42 шт.', rawAmount: 42, revenue: '38 600 ₽', rawRevenue: 38600 },
    { name: 'Цезарь с курицей', category: 'Салаты', amount: '37 шт.', rawAmount: 37, revenue: '29 970 ₽', rawRevenue: 29970 },
    { name: 'Бургер BBQ', category: 'Бургеры', amount: '31 шт.', rawAmount: 31, revenue: '27 590 ₽', rawRevenue: 27590 },
    { name: 'Паста Карбонара', category: 'Паста', amount: '26 шт.', rawAmount: 26, revenue: '23 400 ₽', rawRevenue: 23400 },
    { name: 'Морс ягодный', category: 'Напитки', amount: '24 шт.', rawAmount: 24, revenue: '8 400 ₽', rawRevenue: 8400 }
  ],
  lowDishes: [
    { name: 'Чизкейк', category: 'Десерты', amount: '6 шт.', rawAmount: 6, revenue: '3 900 ₽', rawRevenue: 3900, issue: 'продажи ниже среднего на 24%' },
    { name: 'Латте', category: 'Напитки', amount: '8 шт.', rawAmount: 8, revenue: '3 200 ₽', rawRevenue: 3200, issue: 'низкая допродажа к основным блюдам' },
    { name: 'Картофель фри', category: 'Закуски', amount: '9 шт.', rawAmount: 9, revenue: '2 700 ₽', rawRevenue: 2700, issue: 'нет роста в вечерней смене' }
  ],
  waiters: [
    { name: 'Анна', checks: 41, avgCheck: '1 620 ₽', rawAvgCheck: 1620, revenue: '66 420 ₽', rawRevenue: 66420 },
    { name: 'Илья', checks: 38, avgCheck: '1 430 ₽', rawAvgCheck: 1430, revenue: '54 340 ₽', rawRevenue: 54340 },
    { name: 'Максим', checks: 31, avgCheck: '1 080 ₽', rawAvgCheck: 1080, revenue: '33 480 ₽', rawRevenue: 33480 }
  ],
  week: [
    { day: 'Пн', revenue: 142000, checks: 119, avgCheck: 1193 },
    { day: 'Вт', revenue: 151000, checks: 126, avgCheck: 1198 },
    { day: 'Ср', revenue: 139000, checks: 114, avgCheck: 1219 },
    { day: 'Чт', revenue: 168000, checks: 135, avgCheck: 1244 },
    { day: 'Пт', revenue: 187400, checks: 143, avgCheck: 1310 },
    { day: 'Сб', revenue: 0, checks: 0, avgCheck: 0 },
    { day: 'Вс', revenue: 0, checks: 0, avgCheck: 0 }
  ],
  alerts: [
    { level: 'bad', title: 'Средний чек просел', text: 'Минус 4.7% к прошлой пятнице при росте гостей.' },
    { level: 'bad', title: 'Фудкост выше нормы', text: '32.6%. Желательно проверить себестоимость топовых блюд.' },
    { level: 'warn', title: 'Скидки растут', text: 'Скидки выше на 12%. Нужно проверить причины и смены.' }
  ],
  notifications: [
    { id: 'daily', title: 'Ежедневный отчёт', time: '09:00', enabled: true, prompt: 'Выручка, чеки, средний чек, топ блюд, проблемы, 3 действия на сегодня.' },
    { id: 'weekly', title: 'Недельный отчёт', time: 'Пн 10:00', enabled: true, prompt: 'Динамика недели, лучшие/слабые дни, блюда, официанты, фудкост, рекомендации.' },
    { id: 'alerts', title: 'Тревоги', time: 'Сразу', enabled: false, prompt: 'Сообщать, если выручка падает >15%, фудкост >35%, скидки растут >20%.' }
  ],
  users: [
    { name: 'Владелец', role: 'admin', access: 'Все дашборды, AI-чат, настройки' },
    { name: 'Управляющий', role: 'manager', access: 'День, неделя, официанты, уведомления' },
    { name: 'Шеф-повар', role: 'chef', access: 'Блюда, фудкост, стоп-лист' }
  ],
  dataSources: [
    { name: 'iiko', status: 'не подключено', hint: 'На MVP подключаем через CSV/Excel или n8n.' },
    { name: 'Google Sheets', status: 'можно подключить быстро', hint: 'Подходит для первой демки и ручных выгрузок.' },
    { name: 'Supabase', status: 'следующий шаг', hint: 'Нужна база для нескольких ресторанов и истории.' }
  ],
  ai: {
    summary: 'Выручка выше прошлого аналогичного дня, но средний чек просел. Основная зона роста — допродажа напитков и десертов. Фудкост и скидки требуют проверки.',
    recommendations: [
      'Поставить официантам фокус дня: напиток + десерт к каждому второму чеку.',
      'Проверить обеденное окно: при росте гостей средний чек ниже нормы.',
      'Сверить фудкост по пицце и салатам, потому что они дают основной оборот.',
      'Посмотреть скидки по сменам и сотрудникам.'
    ],
    exampleQuestions: [
      'Почему выросла выручка?',
      'Что не так со средним чеком?',
      'Какие блюда сегодня тянут кассу?',
      'Что сказать официантам перед сменой?',
      'Где ресторан теряет деньги?'
    ]
  }
};
