"""
Automated Daily SEO + GEO Bilingual Article Publisher for DIGITALEZ (digitalez.uk)
Uses free GitHub Models API (via built-in GITHUB_TOKEN) or optional GEMINI_API_KEY.
Generates 1 high-search, AdSense-safe bilingual article per run, appends to data/articles.json,
and updates sitemap.xml.
"""
import json
import os
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARTICLES_PATH = ROOT / "data" / "articles.json"
QUEUE_PATH = ROOT / "scripts" / "keywords_queue.json"
SITEMAP_PATH = ROOT / "sitemap.xml"

GITHUB_TOKEN = os.environ.get("GITHUB_TOKEN", "").strip()
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()


def build_prompt(topic: dict) -> str:
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    return f"""
You are a senior bilingual (Arabic & English) SEO & GEO content strategist for DIGITALEZ (digitalez.uk).
Write ONE high-value, AdSense-safe, original educational article targeting:
- English keyword: "{topic['keywordEn']}"
- Arabic keyword: "{topic['keywordAr']}"
- Category: "{topic['cat']}"

Requirements:
1. Strong, scroll-stopping SEO title (in both AR and EN).
2. A concise "Quick Answer / الإجابة المباشرة" summary (2-3 sentences) optimized for AI search engines (GEO).
3. Rich, practical, AdSense-compliant body (at least 450 words in English and 450 words in Arabic, formatted with clean HTML <p>, <h3>, <ul><li> tags, zero fluff, actionable steps).
4. A short CTA button label linking to the matching DIGITALEZ toolkit.

Return STRICT valid JSON only (no markdown fences) with this exact structure:
{{
  "cat": "{topic['cat']}",
  "date": "{today}",
  "readTime": {{ "ar": "6 دقائق", "en": "6 min read" }},
  "tag": {{ "ar": "دليل تطبيقي", "en": "Action Guide" }},
  "title": {{ "ar": "...", "en": "..." }},
  "quickAnswer": {{ "ar": "...", "en": "..." }},
  "body": {{ "ar": "...", "en": "..." }},
  "cta": {{ "ar": "تصفح الدليل الكامل ($7)", "en": "Explore Full Toolkit ($7)" }},
  "ctaHref": "{topic.get('ctaHref', 'index.html#catalog')}"
}}
"""


def generate_with_github_models(prompt: str) -> dict:
    url = "https://models.github.ai/inference/chat/completions"
    payload = json.dumps({
        "model": "openai/gpt-4o-mini",
        "messages": [
            {"role": "system", "content": "Return strict valid JSON only."},
            {"role": "user", "content": prompt}
        ],
        "response_format": {"type": "json_object"},
        "temperature": 0.7
    }).encode("utf-8")

    req = urllib.request.Request(
        url,
        data=payload,
        headers={
            "Authorization": f"Bearer {GITHUB_TOKEN}",
            "Content-Type": "application/json",
            "Accept": "application/vnd.github+json"
        },
        method="POST"
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    raw = data["choices"][0]["message"]["content"]
    return json.loads(raw)


def generate_with_gemini(prompt: str) -> dict:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
    payload = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.7}
    }).encode("utf-8")

    req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    raw = data["candidates"][0]["content"]["parts"][0]["text"]
    return json.loads(raw)


def main():
    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    if not queue:
        print("Keyword queue is empty. Add more keywords to scripts/keywords_queue.json.")
        return

    topic = queue.pop(0)
    prompt = build_prompt(topic)

    if GITHUB_TOKEN:
        article = generate_with_github_models(prompt)
    elif GEMINI_API_KEY:
        article = generate_with_gemini(prompt)
    else:
        raise SystemExit("Either GITHUB_TOKEN or GEMINI_API_KEY is required.")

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
