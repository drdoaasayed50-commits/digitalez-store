# DIGITALEZ — متجر المنتجات الرقمية (`digitalez.uk`)

متجر منتجات رقمية ثنائي اللغة (**عربي RTL / إنجليزي LTR**) بـ 24 منتجاً رقمياً و5 باقات توفير (48 ملف PDF عربي + إنجليزي)، مهيأ للنشر المجاني على **Cloudflare Pages** وربطه بدومين **`digitalez.uk`** مع بوابة الدفع **Stripe**.

---

## النشر المجاني على Cloudflare Pages + ربط دومين `digitalez.uk`

### 1. رفع المشروع على Cloudflare Pages (مجاني بالكامل)
1. ادخل إلى **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. اختر **Upload assets** (أو اربط مستودع GitHub الذي يحتوي على محتويات مجلد `digital-store`).
3. اترك **Build command** فارغاً و**Build output directory** = `/` (لأن الموقع جاهز بدون بناء)، ثم انقر **Deploy**.
   - سيتم تفعيل دوال الدفع تلقائياً من مجلد `functions/api/` (`create-checkout-session.js` و `verify-session.js`) مجاناً!

### 2. ربط دومين `digitalez.uk`
1. داخل مشروع Pages اذهب إلى **Custom domains → Set up a custom domain**.
2. اكتب `digitalez.uk` (وأضف `www.digitalez.uk` كتحويل).
3. بما أن الدومين موجود بالفعل على حسابك في Cloudflare، سيضيف سجل CNAME وشهادة SSL تلقائياً خلال ثوانٍ.

### 3. تفعيل الدفع الحقيقي عبر Stripe
1. اذهب إلى **Settings → Environment variables** في مشروع Pages وأضف:
   - `STRIPE_SECRET_KEY` = مفتاحك السري من [Stripe Dashboard](https://dashboard.stripe.com/apikeys) (`sk_live_...` أو `sk_test_...`).
   - `PUBLIC_SITE_URL` = `https://digitalez.uk`
2. أعد نشر آخر نسخة (Retry deployment) ليصبح الدفع والتسليم الفوري عبر Stripe فعالين مباشرة على `https://digitalez.uk`.
