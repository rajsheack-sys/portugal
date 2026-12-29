# Portugal

Free personal phone-call AI handler for Kon. Completely free — no number to buy, no paid service.

When an **unsaved number** calls Kon's own number and **Free Auto-Answer** is ON (with permissions allowed), Portugal answers the call, greets in a male Tamil voice: "வணக்கம். நான் கடவுள்.", asks deep questions one by one, records the caller's reply after each question, then says Kira will contact later and **cuts the call**. It **never** connects the call to Kira, even if urgent. Collect & Cut only.

Default questions:
1. உங்கள் பெயர் என்ன?
2. எங்கிருந்து பேசுகிறீர்கள்?
3. எதற்காக அழைத்தீர்கள்? விவரமாகச் சொல்லுங்கள்.
4. இது அவசரமான விஷயமா?
5. திரும்ப அழைக்க வேண்டிய எண் எது?

## Only unsaved numbers (default ON)
- **Saved contacts ring normally** — Portugal does not answer or handle them.
- Only numbers **not saved in contacts** are answered by the AI handler. Unknown/private/no-number calls are treated as unsaved and handled.
- This needs the **Contacts (READ_CONTACTS) permission**. If it is not granted, Portugal answers **nobody** (safe default).
- Toggle: **📇 Only unsaved numbers** in the app (default ON). Turning it OFF makes Portugal handle all callers again.
- Number matching compares the last 10 digits (ignores +91 / 0 / spaces).

## Setup
1. Install `Portugal.apk` on the phone.
2. Open Portugal, turn **Free Auto-Answer ON**, allow all permissions **including Contacts** (needed so saved contacts ring normally and only unsaved numbers are handled).
3. In **⚙️ Instruction Settings**, edit instruction / greeting / questions / closing line if wanted, set Answer delay (1) and Record caller reply (10), press **Save**.
4. Press **▶ Test Voice** — it reads aloud the greeting text currently in the Greeting box (even before Save) in a male Tamil voice. Edited greeting/questions/closing text is spoken with the phone's Tamil TTS (male voice if available; the exact voice may differ by phone). Default lines use the embedded male-voice mp3s.
5. Test: call your number from another phone. Portugal should answer, ask the questions one by one, record replies, then cut the call. Check **Caller Messages** in the app.
6. **📞 Missed Calls** in Settings shows who called you — number, name if saved, date/time, and Missed/Answered/Rejected — whether you answered or not (needs Call Log permission; installed app only).

## Honest limits
Free auto-answer may not work on all phones or Android versions. The caller hears questions through the speakerphone; replies are recorded through the microphone, not directly from call audio. Portugal asks fixed questions and records answers — it is not a full AI conversation. The browser/Pages page is only for managing settings; auto-answer works only in the installed app.

## Files
- `Portugal.apk` — installable Android app (debug-signed).
- `index.html`, `manifest.webmanifest`, `service-worker.js`, `icon.png`, `icon-192.png` — installable web app (PWA) for managing settings.
- `greeting-ta.mp3`, `q1.mp3`–`q5.mp3`, `close.mp3` — male native Tamil voice lines (ta-IN-ValluvarNeural).
- `portal-demo.mp4` — labeled demo simulation (not a real phone recording).
