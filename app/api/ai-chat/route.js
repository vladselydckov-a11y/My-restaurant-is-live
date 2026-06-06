import { NextResponse } from 'next/server';
import { sampleSummary } from '../../../lib/sampleData';
import { buildDataBrief, getDemoAnswer } from '../../../lib/analytics';

export async function POST(request) {
  try {
    const body = await request.json();
    const question = String(body?.question || '').trim();

    if (!question) {
      return NextResponse.json({ answer: 'Напиши вопрос по ресторану: про выручку, средний чек, блюда, официантов, фудкост или скидки.' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        answer: getDemoAnswer(question, sampleSummary),
        mode: 'demo_without_openai_key'
      });
    }

    const dataBrief = buildDataBrief(sampleSummary);

    const aiResponse = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        input: [
          {
            role: 'system',
            content: [
              {
                type: 'input_text',
                text: 'Ты AI-операционный директор ресторана. Отвечай по-русски, коротко, конкретно, только по данным. Не выдумывай цифры. Если данных не хватает, скажи каких именно. Формат: 1 короткий вывод, затем 2-4 действия.'
              }
            ]
          },
          {
            role: 'user',
            content: [
              {
                type: 'input_text',
                text: `Данные ресторана:\n${dataBrief}\n\nВопрос владельца: ${question}`
              }
            ]
          }
        ]
      })
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('OpenAI error:', errorText);
      return NextResponse.json({
        answer: getDemoAnswer(question, sampleSummary),
        mode: 'fallback_after_openai_error'
      });
    }

    const data = await aiResponse.json();
    const answer = data.output_text || data.output?.flatMap((item) => item.content || []).map((part) => part.text).filter(Boolean).join('\n') || getDemoAnswer(question, sampleSummary);

    return NextResponse.json({ answer, mode: 'openai' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ answer: 'Ошибка AI-чата. Проверь логи Vercel и переменную OPENAI_API_KEY.' }, { status: 500 });
  }
}
