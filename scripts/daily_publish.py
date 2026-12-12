"""
Automated Daily SEO + GEO Bilingual Article Publisher for DIGITALEZ (digitalez.uk)
Supports 100% free Groq API (GROQ_API_KEY - no credit card required) with
Pollinations AI single-call fallback.
"""
import json
import os
import re
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARTICLES_PATH = ROOT / "data" / "articles.json"
QUEUE_PATH = ROOT / "scripts" / "keywords_queue.json"
SITEMAP_PATH = ROOT / "sitemap.xml"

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
        return m.group(1).strip()
    m_open = re.search(rf"\[{tag}\]([\s\S]*)", text, re.IGNORECASE)
    if m_open:
        return m_open.group(1).strip()
    if fallback:
        return fallback
    raise ValueError(f"Missing tag [{tag}]")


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


def generate_article(topic: dict) -> dict:
    prompt = build_prompt(topic)
    if GROQ_API_KEY:
        raw = call_openai_api("https://api.groq.com/openai/v1/chat/completions", "openai/gpt-oss-120b", prompt, GROQ_API_KEY)
    else:
        raw = call_openai_api("https://text.pollinations.ai/openai", "openai", prompt)

    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    return {
        "cat": topic["cat"],
        "date": today,
        "readTime": {"ar": "6 دقائق", "en": "6 min read"},
        "tag": {"ar": "دليل تطبيقي", "en": "Action Guide"},
        "title": {
            "ar": extract_tag(raw, "TITLE_AR", topic["keywordAr"]),
            "en": extract_tag(raw, "TITLE_EN", topic["keywordEn"]),
        },
        "quickAnswer": {
            "ar": extract_tag(raw, "QUICK_AR", topic["keywordAr"]),
            "en": extract_tag(raw, "QUICK_EN", topic["keywordEn"]),
        },
        "body": {
            "ar": extract_tag(raw, "BODY_AR", raw),
            "en": extract_tag(raw, "BODY_EN", raw),
        },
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
