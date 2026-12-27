"""
Automated Daily SEO + GEO Bilingual Article Publisher for DIGITALEZ (digitalez.uk)
Supports 100% free Groq API (GROQ_API_KEY - no credit card required) with
Pollinations AI single-call fallback.
"""
import json
import os
import re
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARTICLES_PATH = ROOT / "data" / "articles.json"
QUEUE_PATH = ROOT / "scripts" / "keywords_queue.json"
SITEMAP_PATH = ROOT / "sitemap.xml"
IMAGES_DIR = ROOT / "images"

GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "").strip()


def build_prompt(topic: dict) -> str:
    return f"""
Write ONE high-value, AdSense-safe bilingual article (English + Arabic) for DIGITALEZ (digitalez.uk).
Target English keyword: "{topic['keywordEn']}"
Target Arabic keyword: "{topic['keywordAr']}"

Output using ONLY these 6 tags (no JSON, no markdown code fences):
[TITLE_EN]Scroll-stopping English SEO title[/TITLE_EN]
[TITLE_AR]عنوان SEO عربي قوي وجذاب[/TITLE_AR]
[QUICK_EN]Quick Answer: 2 concise sentences for AI search engines (GEO).[/QUICK_EN]
[QUICK_AR]الإجابة المباشرة: جملتان مركزتان لمحركات بحث الذكاء الاصطناعي.[/QUICK_AR]
[BODY_EN]<p>Write a comprehensive, in-depth 900-1100 word English guide using clean <p>, <h3> (4-5 sections), <ul><li> checklists, real-world examples, and a 3-question <h3>Frequently Asked Questions</h3> section at the end.</p>[/BODY_EN]
[BODY_AR]<p>اكتب مقالاً شاملاً ومتعمقاً من 900-1100 كلمة بالعربية الفصحى السلسة باستخدام وسوم <p> و<h3> (4-5 عناوين فرعية) و<ul><li> وأمثلة تطبيقية عملية وقسم <h3>الأسئلة الشائعة</h3> من 3 أسئلة في النهاية.</p>[/BODY_AR]
"""


def extract_tag(text: str, tag: str, fallback: str = "") -> str:
    m = re.search(rf"\[{tag}\]([\s\S]*?)\[/{tag}\]", text, re.IGNORECASE)
    if m:
        val = m.group(1).strip()
    else:
        m_open = re.search(
            rf"\[{tag}\]([\s\S]*?)(?=\[(?:TITLE|QUICK|BODY)_(?:EN|AR)\]|$)",
            text,
            re.IGNORECASE,
        )
        if m_open:
            val = m_open.group(1).strip()
        elif fallback:
            val = fallback
        else:
            raise ValueError(f"Missing tag [{tag}]")
    return re.sub(r"<(li|p|h3|strong)\s+(?!(?:class|style|id|href|src|target|dir|lang)=)", r"<\1>", val, flags=re.IGNORECASE)


def call_openai_api(url: str, model: str, prompt: str, token: str = "") -> str:
    payload = json.dumps({
        "model": model,
        "messages": [
            {"role": "system", "content": "Follow the exact 6-tag output format."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7,
        "max_tokens": 7000
    }).encode("utf-8")

    headers = {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "DigitalezAutoPublisher/1.0"
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"

    req = urllib.request.Request(url, data=payload, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=90) as resp:
        raw = resp.read().decode("utf-8")
    data = json.loads(raw)
    return data["choices"][0]["message"]["content"]


def generate_article_image(title_en: str, cat: str, date_str: str) -> str:
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    slug = re.sub(r"[^a-z0-9]+", "-", title_en.lower()).strip("-")[:45]
    filename = f"digitalez-uk-{date_str}-{slug}.jpg"
    out_path = IMAGES_DIR / filename

    prompt = (
        f"clean 3d isometric editorial illustration representing '{title_en}', "
        "modern digital product toolkit, sleek UI cards, warm gold and deep charcoal accents, "
        "minimalist high-conversion SaaS aesthetic, no text, no watermark"
    )
    seed = int(date_str.replace("-", ""))
    url = f"https://image.pollinations.ai/prompt/{urllib.parse.quote(prompt)}?width=1200&height=630&nologo=true&seed={seed}"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "DigitalezAutoPublisher/1.0"})
        with urllib.request.urlopen(req, timeout=45) as resp:
            img_bytes = resp.read()
        if len(img_bytes) > 5000:
            out_path.write_bytes(img_bytes)
            return f"images/{filename}"
    except Exception as e:
        print("Image generation fallback:", e)

    existing = sorted(p.name for p in IMAGES_DIR.glob("digitalez-uk-*.jpg"))
    if existing:
        return f"images/{existing[seed % len(existing)]}"
    return "cover.jpg"


def generate_article(topic: dict) -> dict:
    prompt = build_prompt(topic)
    if GROQ_API_KEY:
        raw = call_openai_api("https://api.groq.com/openai/v1/chat/completions", "openai/gpt-oss-120b", prompt, GROQ_API_KEY)
    else:
        raw = call_openai_api("https://text.pollinations.ai/openai", "openai", prompt)

    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    title_en = extract_tag(raw, "TITLE_EN", topic["keywordEn"])
    title_ar = extract_tag(raw, "TITLE_AR", topic["keywordAr"])
    image_rel = generate_article_image(title_en, topic.get("cat", "ai"), today)
    return {
        "cat": topic["cat"],
        "date": today,
        "readTime": {"ar": "6 دقائق", "en": "6 min read"},
        "tag": {"ar": "دليل تطبيقي", "en": "Action Guide"},
        "title": {
            "ar": title_ar,
            "en": title_en,
        },
        "quickAnswer": {
            "ar": extract_tag(raw, "QUICK_AR", topic["keywordAr"]),
            "en": extract_tag(raw, "QUICK_EN", topic["keywordEn"]),
        },
        "body": {
            "ar": extract_tag(raw, "BODY_AR", raw),
            "en": extract_tag(raw, "BODY_EN", raw),
        },
        "image": image_rel,
        "imageAlt": f"DIGITALEZ (digitalez.uk) — {title_en}",
        "cta": {"ar": "تصفح الدليل الكامل ($7)", "en": "Explore Full Toolkit ($7)"},
        "ctaHref": topic.get("ctaHref", "index.html#catalog"),
    }


def main():
    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    if not queue:
        print("Keyword queue is empty.")
        return

    topic = queue.pop(0)
    article = generate_article(topic)

    articles = json.loads(ARTICLES_PATH.read_text(encoding="utf-8")) if ARTICLES_PATH.exists() else []
    articles.insert(0, article)

    ARTICLES_PATH.write_text(json.dumps(articles, ensure_ascii=False, indent=2), encoding="utf-8")
    QUEUE_PATH.write_text(json.dumps(queue, ensure_ascii=False, indent=2), encoding="utf-8")

    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    if SITEMAP_PATH.exists():
        sm = SITEMAP_PATH.read_text(encoding="utf-8")
        if "<lastmod>" not in sm:
            sm = sm.replace(
                "<loc>https://digitalez.uk/blog.html</loc>",
                f"<loc>https://digitalez.uk/blog.html</loc><lastmod>{today}</lastmod>"
            )
            SITEMAP_PATH.write_text(sm, encoding="utf-8")

    print(f"Published daily article: {article['title']['en']}")


if __name__ == "__main__":
    main()
