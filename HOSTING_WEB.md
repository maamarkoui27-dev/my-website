# 🌐 ECLIPSE EC Website — دليل رفع واستضافة الموقع مجاناً

المجلد جاهز 100% كموقع ثابت (**Static Website**: HTML + CSS + JS) مع صورة `assets/web server.gif` — يشتغل بسرعة عالية ومجاناً 24/7 بدون سيرفر مدفوع.

## 🚀 أسرع طرق الرفع والاستضافة مجاناً

### 1) Netlify Drop (الأسهل على الإطلاق — سحب وإفلات في 20 ثانية)
1. ادخل إلى: https://app.netlify.com/drop
2. اسحب مجلد `website/` كاملاً وأفلته في الصفحة.
3. سيمنحك رابطاً جاهزاً مثل `https://eclipse-ec.netlify.app` (يمكنك تغييره مجاناً من الإعدادات).

### 2) Cloudflare Pages (سرعة عالية جداً + باندويدث غير محدود)
1. افتح لوحة Cloudflare -> **Workers & Pages** -> **Create application** -> **Pages** -> **Upload assets**.
2. ارفع محتويات مجلد `website/` (تأكد أن `index.html` في الواجهة الرئيسية).

### 3) GitHub Pages / Vercel
- ارفع مجلد `website/` على مستودع GitHub وفعّل **Settings -> Pages -> Branch: main**، أو اربطه بـ **Vercel**.

---

## 🔗 تعديل رابط اليوتيوب أو أي حساب آخر
افتح ملف `site-config.js` في سطر واحد وضع رابط قناتك داخل `youtube.url`:
```js
youtube: {
  url: "https://youtube.com/@YourChannel",
  handle: "@YourChannel"
}
```
وسيُفعل زر اليوتيوب فوراً في الموقع!
