"""
Automated Daily SEO + GEO Bilingual Article Publisher for DIGITALEZ (digitalez.uk)
Tries GitHub Models (free via GITHUB_TOKEN) and falls back automatically to free Pollinations AI.
Generates 1 high-search, AdSense-safe bilingual article per run, appends to data/articles.json,
and updates sitemap.xml.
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


def parse_json_safe(raw: str) -> dict:
    raw = raw.strip()
    m = re.search(r"\{[\s\S]*\}", raw)
    if not m:
        raise ValueError(f"No JSON object in response: {raw[:200]}")
    return json.loads(m.group(0))


def call_openai_compatible(url: str, model: str, prompt: str, token: str = "") -> dict:
    payload = json.dumps({
        "model": model,
        "messages": [
            {"role": "system", "content": "Return strict valid JSON only. No markdown fences."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7
    }).encode("utf-8")

    headers = {"Content-Type": "application/json", "Accept": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"

    req = urllib.request.Request(url, data=payload, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=90) as resp:
        text = resp.read().decode("utf-8")
    if not text.strip():
        raise ValueError(f"Empty response from {url}")
    data = json.loads(text)
    content = data["choices"][0]["message"]["content"]
    return parse_json_safe(content)


def generate_article(prompt: str) -> dict:
    if GITHUB_TOKEN:
        for url, model in [
            ("https://models.inference.ai.azure.com/chat/completions", "gpt-4o-mini"),
            ("https://models.github.ai/inference/chat/completions", "openai/gpt-4o-mini"),
        ]:
            try:
                return call_openai_compatible(url, model, prompt, GITHUB_TOKEN)
            except Exception as err:
                print(f"GitHub Models ({url}) skipped: {err}")

    # Free zero-key fallback
    return call_openai_compatible("https://text.pollinations.ai/openai", "openai", prompt)


def main():
    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    if not queue:
        print("Keyword queue is empty. Add more keywords to scripts/keywords_queue.json.")
        return

    topic = queue.pop(0)
    prompt = build_prompt(topic)
    article = generate_article(prompt)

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
