export function buildDataBrief(summary) {
  const metrics = summary.metrics.map((m) => `${m.label}: ${m.value} (${m.delta})`).join('\n');
  const topDishes = summary.topDishes.map((d, i) => `${i + 1}. ${d.name}: ${d.amount}, ${d.revenue}`).join('\n');
  const lowDishes = summary.lowDishes.map((d, i) => `${i + 1}. ${d.name}: ${d.amount}, ${d.revenue}, проблема: ${d.issue}`).join('\n');
  const waiters = summary.waiters.map((w, i) => `${i + 1}. ${w.name}: ${w.revenue}, чеков ${w.checks}, средний чек ${w.avgCheck}`).join('\n');
  const week = summary.week.map((d) => `${d.day}: ${d.revenue.toLocaleString('ru-RU')} ₽, чеков ${d.checks}, средний чек ${d.avgCheck} ₽`).join('\n');
  const alerts = summary.alerts.map((a) => `- ${a.title}: ${a.text}`).join('\n');

  return `Ресторан: ${summary.restaurant.name}\nПериод: ${summary.period.title}, сравнение ${summary.period.compareTitle}\n\nМЕТРИКИ\n${metrics}\n\nНЕДЕЛЯ\n${week}\n\nТОП БЛЮД\n${topDishes}\n\nСЛАБЫЕ БЛЮДА\n${lowDishes}\n\nОФИЦИАНТЫ\n${waiters}\n\nСИГНАЛЫ\n${alerts}`;
}

export function getDemoAnswer(question, summary) {
  const q = String(question || '').toLowerCase();
  const revenue = summary.metrics.find((m) => m.key === 'revenue');
  const avgCheck = summary.metrics.find((m) => m.key === 'avgCheck');
  const foodcost = summary.metrics.find((m) => m.key === 'foodcost');
  const discounts = summary.metrics.find((m) => m.key === 'discounts');
  const topDish = summary.topDishes[0];
  const lowDish = summary.lowDishes[0];
  const weakWaiter = [...summary.waiters].sort((a, b) => a.rawAvgCheck - b.rawAvgCheck)[0];

  if (q.includes('выруч') || q.includes('касс')) {
    return `Выручка сегодня ${revenue.value}, это ${revenue.delta} к прошлой пятнице. Рост есть, но он не идеальный: гостей больше, а средний чек ${avgCheck.value} и он ${avgCheck.delta}. Значит ресторан привёл людей, но недобрал деньги в каждом заказе. Главный рычаг на сегодня: допродажа напитков, десертов и закусок.`;
  }

  if (q.includes('средн') || q.includes('чек')) {
    return `Средний чек просел до ${avgCheck.value} (${avgCheck.delta}). При этом чеков 143, гостей 168. Это похоже не на проблему трафика, а на слабую допродажу. Проверь официанта ${weakWaiter.name}: у него средний чек ${weakWaiter.avgCheck}, ниже остальных.`;
  }

  if (q.includes('блюд') || q.includes('топ')) {
    return `Главное блюдо по выручке: ${topDish.name}, ${topDish.amount}, ${topDish.revenue}. Слабая позиция: ${lowDish.name}, ${lowDish.amount}, ${lowDish.revenue}. Я бы вынес ${topDish.name} в промо для вечерней смены, а по ${lowDish.name} проверил наличие, презентацию и предложение официантами.`;
  }

  if (q.includes('фуд') || q.includes('себесто')) {
    return `Фудкост сейчас ${foodcost.value}, динамика ${foodcost.delta}. Это красная зона. Нужно проверить себестоимость топовых блюд, списания, порции и закупочные цены. Начни с блюд, которые дают большой оборот: ${summary.topDishes.slice(0, 3).map((d) => d.name).join(', ')}.`;
  }

  if (q.includes('скид') || q.includes('потер')) {
    return `Скидки сегодня ${discounts.value}, рост ${discounts.delta}. Возможные потери: скидки, просевший средний чек, высокий фудкост и слабые допродажи. Быстрый контроль: посмотреть скидки по официантам и сменам, затем сравнить средний чек каждого сотрудника.`;
  }

  return `Короткий вывод: ресторан растёт по выручке, но теряет часть денег в среднем чеке, скидках и фудкосте. Сегодня стоит дать смене конкретную задачу: к каждому второму чеку предлагать напиток или десерт, а управляющему проверить скидки и официанта ${weakWaiter.name}.`;
}
