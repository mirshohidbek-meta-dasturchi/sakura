# SAKURA Education Center

Premium, responsive multi-page education-center website built with HTML5, CSS3 and Vanilla JavaScript (ES6+). No frontend framework is used.

## Included pages

- Home, About, Courses, English, IELTS, SAT, Mathematics
- Teachers, Teacher Details, Reviews, Achievements, Gallery, FAQ, Contact
- Registration, Student Dashboard, Admin Panel, Free Level Test

## Features

- Burgundy / cherry-red / pink / white brand system
- Responsive navigation, dark/light theme, scroll progress and preloader
- Course catalog search, 17 course entries and level-based pricing
- Price rule: `470000 + (level - 1) * 20000`
- Registration form with validation and Telegram serverless function
- 18 sample teacher portraits; all are illustrative stock portraits, not actual Sakura staff
- Gallery lightbox, FAQ accordion and 15-question English placement quiz
- Demo student dashboard and demo admin application viewer

## Run locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub

1. Create a new GitHub repository.
2. Upload the complete contents of this folder (keep the folder structure).
3. Commit and push the files.

## Netlify deployment

1. Import the GitHub repository into Netlify.
2. Set the publish directory to `.` (already specified in `netlify.toml`).
3. Netlify detects the function in `netlify/functions`.
4. In Site configuration → Environment variables, add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
5. Trigger a new deploy.

## Vercel deployment

1. Import the GitHub repository into Vercel.
2. Keep the project as a static site; `vercel.json` routes serverless functions under `/api`.
3. In Project Settings → Environment Variables, add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
4. Redeploy after adding environment variables.

## Telegram bot setup

1. Create a bot with Telegram's official BotFather.
2. Copy the bot token and keep it secret.
3. Add the bot to the administrator chat/group, or start the bot in a direct chat.
4. Obtain the destination chat ID using a trusted Telegram bot-management workflow.
5. Add both values as server environment variables on Netlify or Vercel. Never put the token in frontend JavaScript or commit it to GitHub.
6. Submit a test application and confirm the notification reaches the intended chat.

The browser sends registration data to `/api/apply`. The Netlify redirect maps this to the Netlify function; Vercel serves `api/apply.js` directly.

## Pricing

All courses begin at 470,000 UZS per month. Each level adds 20,000 UZS. Levels 1–8 therefore cost 470,000 / 490,000 / 510,000 / 530,000 / 550,000 / 570,000 / 590,000 / 610,000 UZS.

## Important production notes

- The dashboard and admin panel are demonstrations only. They use browser-local data and are not secure authentication systems. Do not use them to store real student records.
- The demo admin password is `sakura-demo-2026`; it is not a security boundary. Replace the demo with server-side authentication, role-based authorization and a database before production.
- Course descriptions, sample statistics, teacher names/photos, reviews, achievements, contact details and schedules are placeholders. Verify and replace them with real center information before publishing. Do not present illustrative portraits or unverified scores as real staff or student achievements.
- The placement test is a basic illustrative quiz, not an official CEFR/IELTS assessment.
- Some photos and fonts load from Unsplash and Google Fonts, so internet access is needed for those remote assets. Replace them with locally licensed images if fully offline hosting is required.
- Netlify and Vercel functions are separate deployment targets. Deploy to one platform at a time and configure its matching environment variables.


## Kengaytirilgan sahifalar

Loyiha endi 36 ta HTML sahifadan iborat. Qo‘shimcha bo‘limlar: Pricing, Schedule, Events, Student Life, Online Learning, Level Placement, Scholarships, Learning Resources, How to Enroll, Privacy Policy, Terms of Use, Speaking Club, CEFR, Kids English, Academic English, National Certificate va Course Details. Barcha sahifalarda umumiy navigatsiya va footer mavjud.
