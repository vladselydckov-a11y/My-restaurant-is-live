'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const tabs = [
  { id: 'today', label: 'День' },
  { id: 'week', label: 'Неделя' },
  { id: 'dishes', label: 'Блюда' },
  { id: 'orders', label: 'Заказы' },
  { id: 'chat', label: 'Чат' },
  { id: 'notify', label: 'Уведомл.' },
  { id: 'access', label: 'Доступ' }
];


const demoMenuItems = [
  { name: 'Пицца Пепперони', category: 'Пицца', price: 920 },
  { name: 'Цезарь с курицей', category: 'Салаты', price: 810 },
  { name: 'Бургер BBQ', category: 'Бургеры', price: 890 },
  { name: 'Паста Карбонара', category: 'Паста', price: 900 },
  { name: 'Чизкейк', category: 'Десерты', price: 650 },
  { name: 'Морс ягодный', category: 'Напитки', price: 350 },
  { name: 'Латте', category: 'Напитки', price: 400 },
  { name: 'Картофель фри', category: 'Закуски', price: 300 }
];

const demoWaiters = ['Анна', 'Илья', 'Максим', 'София'];
const demoChannels = ['Зал', 'Доставка', 'Самовывоз'];

function formatMoney(value) {
  return `${Number(value || 0).toLocaleString('ru-RU')} ₽`;
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createDemoOrder(id) {
  const itemCount = Math.floor(Math.random() * 3) + 1;
  const items = [];

  for (let i = 0; i < itemCount; i += 1) {
    const item = pickRandom(demoMenuItems);
    const quantity = Math.random() > 0.78 ? 2 : 1;
    items.push({ ...item, quantity });
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const channel = pickRandom(demoChannels);
  const now = new Date();

  return {
    id: 1000 + id,
    time: now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    table: channel === 'Зал' ? `Стол ${Math.floor(Math.random() * 12) + 1}` : channel,
    channel,
    waiter: pickRandom(demoWaiters),
    items,
    total,
    status: 'новый'
  };
}

function promoteStatus(status) {
  if (status === 'новый') return Math.random() > 0.35 ? 'готовится' : 'новый';
  if (status === 'готовится') return Math.random() > 0.55 ? 'выдан' : 'готовится';
  return status;
}

function MetricCard({ metric }) {
  return (
    <div className="card">
      <div className="metric-label">{metric.label}</div>
      <div className="metric-value">{metric.value}</div>
      <div className={`delta ${metric.status}`}>{metric.delta}</div>
    </div>
  );
}

function RankingTable({ items, type }) {
  return (
    <div className="card table">
      {items.map((item, index) => (
        <div className="row" key={`${item.name}-${index}`}>
          <div className="rank">{index + 1}</div>
          <div>
            <div className="name">{item.name}</div>
            <div className="small">
              {type === 'waiters'
                ? `${item.checks} чеков • ср. чек ${item.avgCheck}`
                : item.issue
                  ? `${item.category} • ${item.issue}`
                  : `${item.category} • ${item.amount}`}
            </div>
          </div>
          <div className="money">{item.revenue}</div>
        </div>
      ))}
    </div>
  );
}

function WeekBars({ days }) {
  const max = Math.max(...days.map((day) => day.revenue), 1);

  return (
    <div className="card">
      {days.map((day) => (
        <div key={day.day} className="bar-line">
          <div className="bar-head">
            <span>{day.day}</span>
            <span>{day.revenue ? `${day.revenue.toLocaleString('ru-RU')} ₽` : 'нет данных'}</span>
          </div>
          <div className="bar-bg">
            <div className="bar-fill" style={{ width: `${Math.max((day.revenue / max) * 100, day.revenue ? 8 : 0)}%` }} />
          </div>
          {day.checks > 0 && <div className="small">{day.checks} чеков • ср. чек {day.avgCheck.toLocaleString('ru-RU')} ₽</div>}
        </div>
      ))}
    </div>
  );
}

function AlertList({ alerts }) {
  return (
    <div className="stack">
      {alerts.map((alert) => (
        <div className={`card alert ${alert.level}`} key={alert.title}>
          <div className="name">{alert.title}</div>
          <div className="small">{alert.text}</div>
        </div>
      ))}
    </div>
  );
}

function AiChat({ summary }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Задай вопрос по ресторану. Например: “почему просел средний чек?” или “где теряем деньги?”' }
  ]);
  const [question, setQuestion] = useState('');
  const [sending, setSending] = useState(false);
  const inputRef = useRef(null);

  async function ask(nextQuestion) {
    const text = String(nextQuestion || question).trim();
    if (!text || sending) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setQuestion('');
    setSending(true);

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text })
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.answer || 'Нет ответа.' }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Не получилось получить ответ. Проверь API route и логи Vercel.' }]);
    } finally {
      setSending(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }

  return (
    <div className="chat-wrap">
      <div className="card ai-card">
        <h3>AI-операционный директор</h3>
        <p>{summary.ai.summary}</p>
      </div>

      <div className="quick-grid">
        {summary.ai.exampleQuestions.map((item) => (
          <button className="quick" key={item} onClick={() => ask(item)}>{item}</button>
        ))}
      </div>

      <div className="chat-box">
        {messages.map((message, index) => (
          <div className={`bubble ${message.role}`} key={`${message.role}-${index}`}>{message.text}</div>
        ))}
        {sending && <div className="bubble assistant">Думаю по цифрам...</div>}
      </div>

      <div className="ask-row">
        <textarea
          ref={inputRef}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Спроси: где просадка по выручке?"
          rows={2}
        />
        <button className="primary send" onClick={() => ask()} disabled={sending}>➤</button>
      </div>
    </div>
  );
}


function LiveOrdersDemo({ summary }) {
  const [orders, setOrders] = useState([]);
  const [running, setRunning] = useState(false);
  const [nextId, setNextId] = useState(1);
  const [demoRevenue, setDemoRevenue] = useState(0);

  function addDemoOrder() {
    setNextId((currentId) => {
      const order = createDemoOrder(currentId);
      setOrders((prev) => [order, ...prev.map((item) => ({ ...item, status: promoteStatus(item.status) }))].slice(0, 12));
      setDemoRevenue((value) => value + order.total);
      return currentId + 1;
    });
  }

  function resetDemo() {
    setRunning(false);
    setOrders([]);
    setNextId(1);
    setDemoRevenue(0);
  }

  useEffect(() => {
    if (!running) return undefined;
    const interval = setInterval(addDemoOrder, 2300);
    return () => clearInterval(interval);
  }, [running]);

  const activeOrders = orders.filter((order) => order.status !== 'выдан').length;
  const avgCheck = orders.length ? Math.round(demoRevenue / orders.length) : 0;
  const channelStats = demoChannels.map((channel) => ({
    channel,
    count: orders.filter((order) => order.channel === channel).length
  }));

  return (
    <div className="live-wrap">
      <div className="card live-hero">
        <div className="live-topline">
          <span className={`live-dot ${running ? 'on' : ''}`} />
          <span>{running ? 'Демо-поток заказов идёт' : 'Демо-поток на паузе'}</span>
        </div>
        <h3>Симулятор заказов</h3>
        <p>Нажми «Старт», и mini app начнёт создавать тестовые заказы: сумма, блюда, официант, стол и статус кухни. Это удобно показать клиенту без подключения iiko.</p>
        <div className="control-row">
          <button className="primary" onClick={() => setRunning((value) => !value)}>{running ? 'Пауза' : 'Старт'}</button>
          <button className="secondary" onClick={addDemoOrder}>+ Заказ</button>
          <button className="secondary" onClick={resetDemo}>Сброс</button>
        </div>
      </div>

      <div className="grid">
        <MetricCard metric={{ label: 'Заказы демо', value: String(orders.length), delta: running ? 'live' : 'пауза', status: running ? 'good' : 'neutral' }} />
        <MetricCard metric={{ label: 'Выручка демо', value: formatMoney(demoRevenue), delta: '+ тест', status: 'good' }} />
        <MetricCard metric={{ label: 'Средний чек', value: formatMoney(avgCheck), delta: orders.length ? 'считается' : 'нет заказов', status: orders.length ? 'good' : 'neutral' }} />
        <MetricCard metric={{ label: 'В работе', value: String(activeOrders), delta: 'кухня/зал', status: activeOrders > 5 ? 'bad' : 'good' }} />
      </div>

      <div className="section-title"><h2>Каналы заказов</h2></div>
      <div className="channel-grid">
        {channelStats.map((item) => (
          <div className="card mini-stat" key={item.channel}>
            <div className="metric-label">{item.channel}</div>
            <div className="metric-value">{item.count}</div>
          </div>
        ))}
      </div>

      <div className="section-title"><h2>Живая лента</h2></div>
      {orders.length === 0 ? (
        <div className="card empty-live">Пока заказов нет. Нажми «Старт» или «+ Заказ», чтобы оживить демо.</div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="card order-card" key={order.id}>
              <div className="order-head">
                <div>
                  <div className="name">Заказ #{order.id} • {order.table}</div>
                  <div className="small">{order.time} • официант {order.waiter}</div>
                </div>
                <div className={`status ${order.status}`}>{order.status}</div>
              </div>
              <div className="order-items">
                {order.items.map((item, index) => (
                  <div className="order-item" key={`${order.id}-${item.name}-${index}`}>
                    <span>{item.quantity}× {item.name}</span>
                    <span>{formatMoney(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <span>Итого</span>
                <strong>{formatMoney(order.total)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="notice-box">Для клиента это можно показывать как «боевой режим». В реальности эти события будут приходить не из симулятора, а из iiko через API, CSV, n8n или Supabase.</div>
    </div>
  );
}

function NotificationPanel({ notifications }) {
  return (
    <div className="stack">
      {notifications.map((item) => (
        <div className="card setting-card" key={item.id}>
          <div>
            <div className="name">{item.title}</div>
            <div className="small">Время: {item.time}</div>
            <div className="small">AI-инструкция: {item.prompt}</div>
          </div>
          <div className={`pill ${item.enabled ? 'on' : 'off'}`}>{item.enabled ? 'вкл' : 'выкл'}</div>
        </div>
      ))}
      <div className="notice-box">Следующий шаг: эти уведомления подключаются через n8n или backend cron и отправляются через Telegram Bot API.</div>
    </div>
  );
}

function AccessPanel({ users, dataSources }) {
  return (
    <div className="stack">
      <div className="section-title"><h2>Пользователи и роли</h2></div>
      {users.map((user) => (
        <div className="card setting-card" key={user.name}>
          <div>
            <div className="name">{user.name}</div>
            <div className="small">Роль: {user.role}</div>
            <div className="small">Доступ: {user.access}</div>
          </div>
        </div>
      ))}

      <div className="section-title"><h2>Источники данных</h2></div>
      {dataSources.map((source) => (
        <div className="card setting-card" key={source.name}>
          <div>
            <div className="name">{source.name}</div>
            <div className="small">Статус: {source.status}</div>
            <div className="small">{source.hint}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('today');
  const [summary, setSummary] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
    }

    async function load() {
      const initData = tg?.initData || '';

      const authResponse = await fetch('/api/auth', {
        method: 'POST',
        headers: initData ? { Authorization: `tma ${initData}` } : {}
      });
      const auth = await authResponse.json();
      setUser(auth.user || null);

      const summaryResponse = await fetch('/api/summary');
      const data = await summaryResponse.json();
      setSummary(data);
      setLoading(false);
    }

    load().catch(() => setLoading(false));
  }, []);

  const username = useMemo(() => {
    if (!user) return 'Гость';
    return user.first_name || user.username || 'Гость';
  }, [user]);

  if (loading || !summary) {
    return <main className="app"><div className="card">Загружаю отчёт...</div></main>;
  }

  return (
    <main className="app">
      <section className="hero">
        <div className="badge">Telegram Mini App • {username}</div>
        <h1>{summary.restaurant.name}</h1>
        <p>{summary.period.title}. Сравнение: {summary.period.compareTitle}. Следующий слой: iiko → n8n/Supabase → AI-чат.</p>
      </section>

      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === 'today' && (
        <>
          <div className="grid">
            {summary.metrics.map((metric) => <MetricCard metric={metric} key={metric.key} />)}
          </div>
          <div className="section-title"><h2>Сигналы</h2></div>
          <AlertList alerts={summary.alerts} />
          <div className="section-title"><h2>Топ блюд сегодня</h2></div>
          <RankingTable items={summary.topDishes.slice(0, 3)} />
        </>
      )}

      {activeTab === 'week' && (
        <>
          <div className="section-title"><h2>Выручка по дням</h2></div>
          <WeekBars days={summary.week} />
          <div className="section-title"><h2>Официанты</h2></div>
          <RankingTable items={summary.waiters} type="waiters" />
        </>
      )}

      {activeTab === 'dishes' && (
        <>
          <div className="section-title"><h2>Блюда по выручке</h2></div>
          <RankingTable items={summary.topDishes} />
          <div className="section-title"><h2>Слабые позиции</h2></div>
          <RankingTable items={summary.lowDishes} />
        </>
      )}

      {activeTab === 'orders' && <LiveOrdersDemo summary={summary} />}
      {activeTab === 'chat' && <AiChat summary={summary} />}
      {activeTab === 'notify' && <NotificationPanel notifications={summary.notifications} />}
      {activeTab === 'access' && <AccessPanel users={summary.users} dataSources={summary.dataSources} />}

      <div className="footer-actions">
        <button className="secondary" onClick={() => window.location.reload()}>Обновить</button>
        <button className="primary" onClick={() => window.Telegram?.WebApp?.close()}>Закрыть</button>
      </div>

      <div className="notice">
        MVP v3: добавлен live-симулятор заказов для демонстрации клиентам.
      </div>
    </main>
  );
}
