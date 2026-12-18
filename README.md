# cAn I speak?

Node.js + Express 웹서비스. 자가진단 결과는 서버(`POST /api/diagnose`)에서 계산하며 어떤 데이터도 저장하지 않습니다.

## 로컬 실행
```
npm install
npm start      # http://localhost:3000
```

## 구조
- `server.js` : Express 서버, 자가진단 API, 정적 파일 제공
- `public/index.html` : 기존 디자인·문구·메뉴 그대로의 화면
- `render.yaml` : Render 무료 배포 설정
- `original/` : 원본 HTML 보관

## 배포 (GitHub + Render, 무료)
1. GitHub에서 New repository 생성 (예: `can-i-speak`, Public)
2. 이 폴더에서 `git init` → `git add .` → `git commit -m "init"` → `git branch -M main` → `git remote add origin <저장소 URL>` → `git push -u origin main`
3. render.com 가입(GitHub 로그인) → New + → Web Service → 저장소 선택
4. Runtime: Node / Build Command: `npm install` / Start Command: `npm start` / Instance Type: Free
5. Create Web Service → 배포 완료 후 `https://<이름>.onrender.com` 접속

무료 플랜은 15분간 접속이 없으면 잠들어 첫 접속이 30~60초 걸릴 수 있습니다.
