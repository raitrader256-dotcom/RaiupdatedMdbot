# RAI MD BOT — Hosting Guide

Source code only. No tokens, no paired sessions are included — you add your own.

## 1. Requirements
- Node.js 18 or newer
- Your own Telegram bot token (from @BotFather)
- Your own Groq API key (optional, for AI commands)
- A host with a persistent disk/volume if you want paired WhatsApp sessions to survive redeploys (Railway, Render disk, VPS, etc.)

## 2. Environment variables
Set these in your host's Environment Variables panel (or a local `.env` file — see `.env.example` for names only):

| Variable | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Your own BotFather token |
| `GROQ_API_KEY` | Your own Groq key (optional) |
| `OWNER_NUMBER` | Your WhatsApp number with country code, digits only |
| `OWNER_NUMBERS` | Comma-separated owner numbers (optional) |
| `OWNER_TELEGRAM_ID` | Your Telegram numeric ID (optional) |
| `SESSION_DIR` | Folder for WhatsApp sessions, e.g. `/data/sessions` on a mounted volume |
| `PORT` | Port your host gives you (often set automatically) |
| `PAIR_BASE_URL` | Your public site URL, e.g. `https://your-app.example.com` (optional) |

Never put real tokens in code, GitHub, or chat. Environment variables only.

## 3. Install and start
```bash
npm install
npm start
```
Start command for hosting panels: `npm start` (runs `node index.js`).

## 4. Pair WhatsApp
1. Open your deployed site's `/pair` page (or use the Telegram bot's PAIR option).
2. Enter the WhatsApp number with country code (digits only, no `+`).
3. WhatsApp > Linked Devices > Link with phone number instead, and enter the code shown.
4. Pair from ONE place only (web OR Telegram, not both at the same time).
5. After linking, send `.menu` in your own WhatsApp chat to test.

## 5. Notes
- Sessions are stored in `SESSION_DIR`. Without a persistent volume, redeploys will log everyone out and they must pair again.
- Some downloader/AI commands use third-party APIs; where a key was removed it shows `YOUR_API_KEY` — replace with your own key if you use those commands.
- Keep your `.env` and session folder private. Anyone with them can control the bot/numbers.
