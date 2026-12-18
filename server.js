const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const topics = ['말하기 속도', '추임새', '핵심 메시지', '돌발 질문', '시선 처리', '긴장 다루기', '전달력 원인 해석', '발성·호흡', '실제 청중 리허설', '이미지·매너'];
const prompts = [
  '내가 녹음한 발표의 실제 길이와 전사문을 바탕으로 분당 음절 수 계산을 도와줘. 청중과 목적에 맞는 속도 연습 방법을 제안해 줘.',
  '아래 전사문에서 실제로 기록된 음, 어 등의 반복 표현을 찾아줘. 전사에서 빠진 추임새는 알 수 없다고 표시해 줘.',
  '아래 발표 대본을 [청중]에게 [목적]으로 말한다. 핵심 메시지 한 문장을 맨 앞에 두고 논리 구조를 다시 짜 줘.',
  '너는 [회사] 면접관이야. 내 답변의 허점을 파고드는 질문을 하나씩 던지고, 내가 답하면 논리적 허점을 짚어 줘.',
  '내 발표 영상을 스스로 확인할 수 있도록 시선 처리 점검표를 만들어 줘. 직접 보지 않은 영상은 평가하지 마.'
];

app.disable('x-powered-by');
app.use(express.json({ limit: '1kb' }));

// 자가진단 결과 계산 (서버 처리, 저장하지 않음)
app.post('/api/diagnose', (req, res) => {
  const answers = req.body && req.body.answers;
  const valid = Array.isArray(answers) && answers.length === 10 &&
    answers.every(v => Number.isInteger(v) && v >= 1 && v <= 5);
  if (!valid) return res.status(400).json({ error: '10개 문항에 1~5 사이의 정수로 응답해 주세요.' });

  const ai = answers.slice(0, 5)
    .map((v, i) => (v >= 4 ? { index: i, topic: topics[i], prompt: prompts[i] } : null))
    .filter(Boolean);
  const expert = answers.slice(5)
    .map((v, i) => (v >= 4 ? { index: i + 5, topic: topics[i + 5] } : null))
    .filter(Boolean);
  res.set('Cache-Control', 'no-store').json({ ai, expert });
});

app.get('/healthz', (_req, res) => res.send('ok'));

app.use(express.static(path.join(__dirname, 'public')));

// 잘못된 JSON 등 오류 처리
app.use((err, _req, res, _next) => res.status(400).json({ error: '잘못된 요청입니다.' }));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
module.exports = app;
