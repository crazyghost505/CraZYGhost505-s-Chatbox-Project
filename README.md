# CraZYGhost505's Chatbox Project

แหล่งรวมโค้ดธีม **Streamlabs Chat Box** (Custom HTML / CSS / JS) สำหรับสตรีมเมอร์ รองรับทั้งภาษาไทยและภาษาอังกฤษ ออกแบบให้สามารถเพิ่มรูปแบบ Chatbox ใหม่ๆ แยกเป็นโฟลเดอร์ได้ในอนาคต พร้อมตัวจำลอง **Live Preview Simulator** สำหรับแก้ไขและดูผลแบบเรียลไทม์ทั้งบนเว็บและในเครื่อง

> **[ทดลองพรีวิวออนไลน์ทันที (Live Preview)](https://crazyghost505.github.io/CraZYGhost505-s-Chatbox-Project/preview.html)** — เลือกสลับธีม, ปรับขนาด, สี, ฟอนต์ และจำลองแชทได้โดยตรงบนเบราว์เซอร์

---

## รายการรูปแบบ Chatbox (Themes)

| โฟลเดอร์ | ชื่อรูปแบบ | สถานะ | พรีวิวออนไลน์ | จุดเด่น |
|---|---|---|---|---|
| [`chatbox-right/`](./chatbox-right) | **Glass Bubble Right** | พร้อมใช้งาน | [เปิดพรีวิว](https://crazyghost505.github.io/CraZYGhost505-s-Chatbox-Project/preview.html?theme=chatbox-right) | ชิดขวา, กล่องกระจกเบลอ, ป้ายชื่อลอยสีประจำตัว, เฟดขอบบน, รวมข้อความคนเดิม, ไฮไลต์ยศ, Jumbo Emote และ YouTube Emotes |
| [`chatbox-left/`](./chatbox-left) | **Glass Bubble Left** | พร้อมใช้งาน | [เปิดพรีวิว](https://crazyghost505.github.io/CraZYGhost505-s-Chatbox-Project/preview.html?theme=chatbox-left) | ชิดซ้าย (Mirror จาก `chatbox-right`), เข้าจากซ้าย (`fadeInLeft`), ป้ายชื่อและแถบยศชิดซ้าย, ครบทุกฟีเจอร์ JS/YouTube Emotes เหมือนกัน |
| *(ธีมในอนาคต)* | *เช่น `chatbox-minimal/`, `chatbox-center/`* | วางแผนเพิ่มเติม | - | เพิ่มโฟลเดอร์ใหม่ตามโครงสร้างมาตรฐานด้านล่างได้ทันที |

---

## โครงสร้างโปรเจกต์

แต่ละรูปแบบ Chatbox จะแยกอยู่ในโฟลเดอร์ของตัวเองเพื่อให้ก๊อปปี้ไปใช้ใน Streamlabs ได้สะดวกโดยไม่ปนกัน:

```text
chatbox project/
├── chatbox-right/              # รูปแบบที่ 1: Glass Bubble ชิดขวา
│   ├── index.html              # วางในแท็บ HTML ของ Streamlabs
│   ├── style.css               # วางในแท็บ CSS ของ Streamlabs
│   ├── main.js                 # วางในแท็บ JS ของ Streamlabs
│   └── preview.jpg             # ภาพตัวอย่างของธีม (สำหรับแสดงบน GitHub)
│
├── chatbox-left/               # รูปแบบที่ 2: Glass Bubble ชิดซ้าย
│   ├── index.html              # วางในแท็บ HTML ของ Streamlabs
│   ├── style.css               # วางในแท็บ CSS ของ Streamlabs
│   └── main.js                 # วางในแท็บ JS ของ Streamlabs
│
├── preview/                    # ตัวจำลอง Live Preview ในเครื่อง (ไม่ต้องลง package เพิ่ม)
│   ├── server.js               # สแกนโฟลเดอร์ธีมทั้งหมดในโปรเจกต์อัตโนมัติ
│   └── index.html              # มี Dropdown ให้สลับทดสอบแต่ละโฟลเดอร์ได้ทันที
├── preview.html                # หน้า Preview แบบ Static สำหรับเปิดเล่นบน GitHub Pages ได้เลย
├── themes.json                 # รายชื่อโฟลเดอร์ธีมสำหรับหน้า preview.html
├── start-preview.cmd           # ดับเบิลคลิกเพื่อเปิด Live Preview บน Windows
├── .vscode/settings.json       # ปิด Format on Save เฉพาะไฟล์ CSS เพื่อกัน {ตัวแปร} Streamlabs เสีย
├── .gitignore                  # กันไฟล์ขยะของระบบและคง .vscode/settings.json ไว้
├── LICENSE                     # MIT License
└── README.md
```

---

## วิธีนำไปใช้งานใน Streamlabs (ใช้ได้กับทุกรูปแบบ)

1. เลือกโฟลเดอร์รูปแบบที่ต้องการ (เช่น [`chatbox-right/`](./chatbox-right))
2. เข้าไปที่ **Streamlabs Dashboard → All Widgets → Chat Box**
3. เปิด **Custom HTML/CSS** เป็น **Enabled**
4. นำโค้ดจากโฟลเดอร์ธีมที่เลือกไปวางให้ตรงแท็บ:
   - **HTML** ← `index.html`
   - **CSS** ← `style.css`
   - **JS** ← `main.js` *(ถ้าธีมนั้นมีไฟล์ JS)*
5. กด **Save Settings** แล้วนำ **Widget URL** ไปใส่เป็น **Browser Source** ใน OBS / Streamlabs Desktop

> [!IMPORTANT]
> หากแก้ไขไฟล์ `style.css` ใน Editor อื่นที่มี Format on Save ระวังอย่าให้ตัวจัดรูปแบบตัดบรรทัดในตัวแปร Streamlabs เช่น `{background_color}`, `{font_size}`, `{text_color}`, `{message_hide_delay}` (ต้องอยู่บรรทัดเดียวกันและไม่มีช่องว่างหรือ `;` ข้างใน `{}`)

---

## คู่มือปรับแต่งแต่ละรูปแบบ

### 1. [`chatbox-right`](./chatbox-right) — Glass Bubble Right

<p align="center">
  <img src="./chatbox-right/preview.jpg" alt="chatbox-right preview" width="360" />
</p>

#### ฟีเจอร์ที่มีมาให้
- **Glass Bubble ชิดขวา + Top Fade:** กล่องข้อความโปร่งแสงเบลอฉากหลัง ยืดหดตามความยาวข้อความ และเฟดจางที่ขอบบนหน้าจอ
- **Floating Name Pill:** ป้ายชื่อลอยคร่อมขอบบนของกล่องข้อความ ดึงสีประจำตัวผู้ส่ง (`{color}`) มาเป็นพื้นหลังพร้อมชื่อสีขาวคมชัด และซ่อนช่องว่างอัตโนมัติเมื่อผู้ส่งไม่มี Badge
- **Message Grouping (`.is-grouped`):** รวมข้อความจากผู้ใช้คนเดิมที่พิมพ์ติดกันภายใน `45` วินาที โดยซ่อนป้ายชื่อซ้ำ และถ้าข้อความหัวกลุ่มเฟดหายหรือถูกลบ ระบบจะดันป้ายชื่อขึ้นมาแสดงบนข้อความถัดไปให้อัตโนมัติ (`.is-promoted`) เพื่อให้รู้เสมอว่าใครเป็นคนพิมพ์
- **Group-Synced Hide Delay & 3-Minute Idle Fade:** อ้างอิงเวลา `{message_hide_delay}` ของ Streamlabs จากข้อความสุดท้ายในกลุ่มแล้วเฟดหายพร้อมกันทั้งกลุ่มโดยไม่กระทบกลุ่มใหม่ของคนเดิม และหากแชทไม่มีความเคลื่อนไหวครบ `3` นาที (`IDLE_CHAT_HIDE_MS = 180000`) กล่องแชททั้งหมดจะค่อยๆ เฟดหายไป
- **Smooth Delete & Timeout Animation:** รองรับอีเวนต์ลบรายข้อความ (`delete-message`) และลบทั้งผู้ใช้เมื่อถูก Timeout (`delete-messages`) พร้อมอนิเมชั่นหดกล่องที่ถูกลบแล้วเลื่อนข้อความด้านบนลงมาด้านล่างอย่างนุ่มนวล
- **Role Highlights:** ไฮไลต์กรอบและแสงเรืองตามยศ รองรับทั้ง Twitch และ YouTube (`Owner / Broadcaster` เหลืองทอง, `Moderator` ฟ้า โดย **YouTube Mod** จะล็อกพื้นหลังป้ายชื่อเป็น `#5E84F1`, `VIP` ชมพูม่วง, `Member / Subscriber` ฟ้าม่วง)
- **Jumbo Emote (`.emote-only`):** เมื่อข้อความมีเฉพาะ Emote ไม่มีตัวอักษร จะซ่อนกรอบกระจกและขยายเป็นสติกเกอร์ลอยขนาด `2.2rem`
- **YouTube Emotes Support:** รองรับ **YouTube Global Emotes (100 ตัว)** + โหลด Unicode Shortcode เพิ่มเติมอัตโนมัติ และใส่ **Member Emotes** ของช่องตัวเองเพิ่มได้ (รองรับชื่อภาษาไทย เช่น `:_อะไรรร:`)

#### ค่าที่ปรับได้จากหน้า Streamlabs
- **Font Size:** ปรับได้อิสระ — โครงสร้างใช้หน่วย `rem` ที่ผูกกับ `html { font-size: {font_size}; }` ทำให้ทุกสัดส่วนสเกลตามอัตโนมัติ
- **Text Color:** กำหนดสีข้อความหลักในกล่องแชท
- **Background Color:** แนะนำตั้งเป็นโปร่งใส (`transparent` / `rgba(0,0,0,0)`)
- **Hide Delay:** เวลาที่จะให้ข้อความเลือนหาย

#### จุดปรับแต่งใน [`chatbox-right/style.css`](./chatbox-right/style.css)

| หมวดใน `style.css` | สิ่งที่ปรับได้บ่อย | ตำแหน่ง / ค่าตั้งต้น |
|---|---|---|
| **1–2. ฟอนต์** | เปลี่ยนฟอนต์ไทย (`IBM Plex Sans Thai` / `Noto Sans Thai`) | `body { font-family: ... }` |
| **2. เฟดขอบบน** | ช่วงความสูงที่ให้แชทด้านบนจางหาย | `mask-image: linear-gradient(... 8%, #000 22% ...)` |
| **3. ช่องว่างระหว่างกล่อง** | ระยะห่างระหว่างแชทแต่ละก้อน | `#log { gap: 1.25rem; }` |
| **4. สีพื้นหลัง Glass Bubble** | ความเข้มและความเบลอของกระจก | `#log>div { background: ...; backdrop-filter: blur(12px) ... }` |
| **5. ป้ายชื่อผู้ส่ง** | ระยะลอยทับขอบ, ความมน, สีชื่อ | `#log .meta { margin: -1rem 0 0; }` / `.name { color: #ffffff; }` |
| **7. รวมข้อความคนเดิม** | ระยะห่างเมื่อข้อความต่อกัน | `#log>div.is-grouped { margin-top: -0.9rem; }` |
| **8. สียศ** | สีขอบ, แสงเรืองแต่ละยศ และสีป้ายชื่อ YouTube Mod | `.role-broadcaster`, `.role-mod`, `.role-yt-mod .meta` (`#5E84F1`), `.role-vip`, `.role-sub` |
| **9. ขนาด Jumbo Emote** | ขนาดสติกเกอร์เมื่อส่งเฉพาะ Emote | `#log>div.emote-only .emote img { height: 2.2rem; }` |

> [!TIP]
> หากเปลี่ยนฟอนต์ใหม่แล้วตัวอักษรในป้ายชื่อดูลอยขึ้นหรือจมลงเล็กน้อย ให้ปรับค่า `top: 0.05rem;` ในคลาส `.name` ของ [`chatbox-right/style.css`](./chatbox-right/style.css)

#### เพิ่ม YouTube Member Emotes และปรับเวลา Group ใน [`chatbox-right/main.js`](./chatbox-right/main.js)

ใส่ชื่อและลิงก์ Emote ของช่องใน `CHANNEL_EMOTES` ด้านบนสุดของไฟล์ `chatbox-right/main.js`:

```javascript
const CHANNEL_EMOTES = {
    ':_name:': 'https://yt3.ggpht.com/xxxxxxxx=w96-h96-c-k-nd',
    ':_ชื่อ:': 'https://yt3.ggpht.com/yyyyyyyy=w96-h96-c-k-nd',
};
```

<details>
<summary>วิธีดึงรายชื่อ + ลิงก์ Emote จากหน้าแชท YouTube อย่างรวดเร็ว</summary>

1. เปิดหน้า **แชทไลฟ์ YouTube** ที่มีปุ่มเลือก Emote (ในบัญชีที่เป็นสมาชิกหรือเจ้าของช่อง)
2. กดปุ่มรูปหน้ายิ้ม (**Emoji Picker**) หนึ่งครั้งให้รูป Emote ของช่องโหลดขึ้นมา
3. กด `F12` → แท็บ **Console** → วางโค้ดนี้แล้วกด Enter:
   ```javascript
   (() => {
     const root = document.querySelector('ytd-live-chat-frame')?.contentDocument || document;
     const imgs = [...root.querySelectorAll('yt-emoji-picker-renderer img[src*="yt3.ggpht.com"]')];
     const out = {};
     for (const img of imgs) {
       const name = (img.alt || img.getAttribute('aria-label') || '').trim();
       if (name) out[name.startsWith(':') ? name : `:${name}:`] = img.src;
     }
     console.log(JSON.stringify(out, null, 2));
   })();
   ```
4. ก๊อปปี้เฉพาะ Emote ของช่องจากผลลัพธ์มาวางใน `CHANNEL_EMOTES` *(หากท้ายลิงก์เป็น `=w24-h24-c-k-nd` แนะนำเปลี่ยนเป็น `=w96-h96-c-k-nd` เพื่อให้คมชัดตอนแสดงแบบ Jumbo Emote)*

</details>

ปรับระยะเวลาการรวมข้อความจากคนเดิมและเวลาซ่อนแชทเมื่อไม่มีความเคลื่อนไหวได้ที่ `GROUP_WINDOW_MS` และ `IDLE_CHAT_HIDE_MS` (หน่วยมิลลิวินาที):
```javascript
const GROUP_WINDOW_MS = 45000;     // ค่าเริ่มต้น 45 วินาที
const IDLE_CHAT_HIDE_MS = 180000;  // ค่าเริ่มต้น 3 นาที (ซ่อนทั้งกล่องแชทเมื่อเงียบครบ 3 นาที)
```

---

### 2. [`chatbox-left`](./chatbox-left) — Glass Bubble Left

ใช้ฟีเจอร์ (รวมถึง Group-Synced Hide Delay, 3-Minute Idle Fade, Promoted Group Headers และ Smooth Delete Animation), โครงสร้าง HTML, การตั้งค่า `CHANNEL_EMOTES`, `GROUP_WINDOW_MS` และ `IDLE_CHAT_HIDE_MS` ใน [`chatbox-left/main.js`](./chatbox-left/main.js) เหมือนกับ `chatbox-right` ทุกประการ โดยปรับ CSS ใน [`chatbox-left/style.css`](./chatbox-left/style.css) ให้จัดชิดซ้ายแทน:

- กล่องข้อความและป้ายชื่อชิดซ้าย (`align-items: flex-start`, `text-align: left`)
- แอนิเมชันเข้าจากฝั่งซ้าย (`fadeInLeft`) และมุมหางกล่องชี้ซ้าย (`border-radius: 0.25rem 1rem 1rem 1rem`)
- ป้ายชื่อเยื้องซ้ายเล็กน้อย (`transform: translateX(-0.625rem)`) และแถบสีประจำยศย้ายไปอยู่ขอบซ้าย (`border-left: 3px solid ...`)

---

## พรีวิวออนไลน์บน GitHub (`preview.html`)

เปิดทดลองปรับแต่งธีมและจำลองแชทได้ทันทีโดยไม่ต้องติดตั้งอะไรเพิ่มที่:
- **หน้าหลัก (เลือกธีมจาก Dropdown):** [https://crazyghost505.github.io/CraZYGhost505-s-Chatbox-Project/preview.html](https://crazyghost505.github.io/CraZYGhost505-s-Chatbox-Project/preview.html)
- **เปิดดูธีมชิดขวา (`chatbox-right`):** [preview.html?theme=chatbox-right](https://crazyghost505.github.io/CraZYGhost505-s-Chatbox-Project/preview.html?theme=chatbox-right)
- **เปิดดูธีมชิดซ้าย (`chatbox-left`):** [preview.html?theme=chatbox-left](https://crazyghost505.github.io/CraZYGhost505-s-Chatbox-Project/preview.html?theme=chatbox-left)
- *(รองรับการเปิดผ่าน `htmlpreview.github.io` ด้วยเช่นกัน)*

---

## ทดสอบแก้ไขในเครื่องแบบ Real-time (Live Preview)

ต้องติดตั้ง **Node.js** (แนะนำ v18 ขึ้นไป ไม่ต้องลง `npm install` เพิ่ม):

- **วิธีที่ 1 (Windows):** ดับเบิลคลิกไฟล์ `start-preview.cmd`
- **วิธีที่ 2 (Terminal):**
  ```bash
  node preview/server.js
  ```
  แล้วเปิดเบราว์เซอร์ไปที่ **`http://localhost:3456`**

ตัวจำลองสามารถเลือกสลับธีมจาก **Dropdown (`Chatbox Theme`)** ตามโฟลเดอร์จริงที่มีอยู่ในโปรเจกต์ได้ทันที, เปลี่ยนพื้นหลังทดสอบ (`Checker`, `Dark Scene`, `Bright Scene`, `Chroma Green`), ปรับขนาดกรอบ OBS, ปรับ `{font_size}` / `{text_color}`, ตั้งค่าเวลาการหายของแชทแบบ Streamlabs (`Always Show` / `{message_hide_delay}`), ทดสอบสถานะแชทเงียบ (`Test 3m Idle Fade`), ยิงข้อความสแปมต่อเนื่อง (`Send x3 (Group/Spam)`), ทดสอบ Role (`Viewer`, `Subscriber / YT Member`, `VIP`, `Moderator`, `YouTube Moderator`, `Broadcaster / YT Owner`), **คลิกที่กล่องข้อความบนหน้าจอพรีวิวโดยตรง** หรือเลือกจากรายการเพื่อลบรายข้อความ / Timeout ผู้ใช้ดูอนิเมชั่นหดและเลื่อนข้อความลง และเห็นการแก้ไฟล์ของธีมที่เลือกอยู่สดๆ ทันทีที่กด Save

---

## แนวทางการเพิ่มรูปแบบ Chatbox ใหม่ในอนาคต

เมื่อต้องการเพิ่มธีมใหม่เข้ามาในโปรเจกต์ แนะนำให้ทำตามโครงสร้างนี้เพื่อความเป็นระเบียบ:

1. **สร้างโฟลเดอร์ใหม่** ที่ root ของโปรเจกต์ เช่น `chatbox-minimal/` หรือ `chatbox-center/`
2. **ใส่ไฟล์มาตรฐานของ Streamlabs** ไว้ข้างใน:
   - `index.html` (Custom HTML)
   - `style.css` (Custom CSS)
   - `main.js` (Custom JS — ถ้ามี)
   - `preview.jpg` หรือ `preview.png` (ภาพตัวอย่างสำหรับแสดงใน `README.md`)
3. **ทดสอบและอัปเดตรายชื่อธีม:**
   - เมื่อโฟลเดอร์ใหม่มี `index.html` และ `style.css` ตัว `preview/server.js` ในเครื่องจะสแกนเจออัตโนมัติ
   - เพิ่มชื่อโฟลเดอร์ใหม่ลงใน [`themes.json`](./themes.json) เพื่อให้หน้า [`preview.html`](./preview.html) บน GitHub แสดงใน Dropdown ด้วยทันที
4. **อัปเดต `README.md`:**
   - เพิ่มแถวธีมใหม่ในตาราง **รายการรูปแบบ Chatbox (Themes)** ด้านบน
   - เพิ่มหัวข้อย่อยใหม่ในหมวด **คู่มือปรับแต่งแต่ละรูปแบบ** พร้อมระบุตัวแปรหรือจุดปรับแต่งสำคัญของธีมนั้น
5. **กรณีใช้ `.vscode/settings.json`:** การปิด Format on Save สำหรับ CSS ถูกตั้งไว้ในระดับทั้งโปรเจกต์แล้ว สามารถใช้งานกับธีมใหม่ได้ทันทีโดยตัวแปร `{...}` ของ Streamlabs ไม่พัง

---

## License

เผยแพร่ภายใต้สัญญาอนุญาต [MIT License](./LICENSE) สามารถนำไปใช้งาน แก้ไข และแจกจ่ายต่อได้ฟรี
