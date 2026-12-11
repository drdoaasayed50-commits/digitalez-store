"""
Automated Daily SEO + GEO Bilingual Article Publisher for DIGITALEZ (digitalez.uk)
Uses free Pollinations OpenAI-compatible API (and optional GitHub Models) with
bulletproof tag-based parsing (never fails on JSON quote escaping!).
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


def build_prompt(topic: dict) -> str:
    return f"""
You are a senior bilingual (Arabic & English) SEO & GEO content strategist for DIGITALEZ (digitalez.uk).
Write ONE high-value, AdSense-safe, original educational article targeting:
- English keyword: {topic['keywordEn']}
- Arabic keyword: {topic['keywordAr']}

Requirements:
- Strong, scroll-stopping SEO titles in Arabic and English.
- Concise 2-sentence Quick Answer summary for AI search engines (GEO).
- Rich, practical body (~450+ words in Arabic and ~450+ words in English) formatted with clean HTML <p>, <h3>, <ul><li> tags.

Output using EXACTLY these tags (no JSON, no markdown code blocks):
[TITLE_AR]Arabic title here[/TITLE_AR]
[TITLE_EN]English title here[/TITLE_EN]
[QUICK_AR]الإجابة المباشرة: ...[/QUICK_AR]
[QUICK_EN]Quick Answer: ...[/QUICK_EN]
[BODY_AR]<p>...</p>[/BODY_AR]
[BODY_EN]<p>...</p>[/BODY_EN]
"""


def extract_tag(text: str, tag: str) -> str:
    m = re.search(rf"\[{tag}\]([\s\S]*?)\[/{tag}\]", text, re.IGNORECASE)
    if not m:
        raise ValueError(f"Missing tag [{tag}] in model output")
    return m.group(1).strip()


def call_llm(url: str, model: str, prompt: str, token: str = "") -> str:
    payload = json.dumps({
        "model": model,
        "messages": [
            {"role": "system", "content": "Follow the exact [TAG]...[/TAG] output format."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7
    }).encode("utf-8")

    headers = {"Content-Type": "application/json", "Accept": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"

    req = urllib.request.Request(url, data=payload, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=90) as resp:
        raw = resp.read().decode("utf-8")
    if not raw.strip():
        raise ValueError(f"Empty response from {url}")
    data = json.loads(raw)
    return data["choices"][0]["message"]["content"]


def generate_article(topic: dict) -> dict:
    prompt = build_prompt(topic)
    text = ""

    if GITHUB_TOKEN:
        try:
            text = call_llm("https://models.github.ai/inference/chat/completions", "openai/gpt-4o-mini", prompt, GITHUB_TOKEN)
        except Exception as err:
            print(f"GitHub Models skipped: {err}")

    if not text:
        text = call_llm("https://text.pollinations.ai/openai", "openai", prompt)

    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    return {
        "cat": topic["cat"],
        "date": today,
        "readTime": {"ar": "6 دقائق", "en": "6 min read"},
        "tag": {"ar": "دليل تطبيقي", "en": "Action Guide"},
        "title": {
            "ar": extract_tag(text, "TITLE_AR"),
            "en": extract_tag(text, "TITLE_EN"),
        },
        "quickAnswer": {
            "ar": extract_tag(text, "QUICK_AR"),
            "en": extract_tag(text, "QUICK_EN"),
        },
        "body": {
            "ar": extract_tag(text, "BODY_AR"),
            "en": extract_tag(text, "BODY_EN"),
        },
        "cta": {"ar": "تصفح الدليل الكامل ($7)", "en": "Explore Full Toolkit ($7)"},
        "ctaHref": topic.get("ctaHref", "index.html#catalog"),
    }


def main():
    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    if not queue:
        print("Keyword queue is empty. Add more keywords to scripts/keywords_queue.json.")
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
