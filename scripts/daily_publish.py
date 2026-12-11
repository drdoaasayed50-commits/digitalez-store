"""
Automated Daily SEO + GEO Bilingual Article Publisher for DIGITALEZ (digitalez.uk)
Generates English and Arabic sections in two focused calls so output is never truncated.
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


def build_lang_prompt(keyword: str, lang_name: str, quick_prefix: str) -> str:
    return f"""
Write ONE high-value, AdSense-safe educational article in {lang_name} for DIGITALEZ (digitalez.uk) targeting the keyword: "{keyword}".

Output using ONLY these 3 tags:
[TITLE]Scroll-stopping SEO title in {lang_name}[/TITLE]
[QUICK]{quick_prefix} 2 concise sentences directly answering the topic for AI search engines (GEO).[/QUICK]
[BODY]
Write a practical 450-600 word article formatted with clean HTML <p>, <h3>, and <ul><li> tags. Include actionable steps and examples.
[/BODY]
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
    raise ValueError(f"Missing tag [{tag}] in output: {text[:200]}")


def call_llm(url: str, model: str, prompt: str, token: str = "") -> str:
    payload = json.dumps({
        "model": model,
        "messages": [
            {"role": "system", "content": "Follow the exact [TITLE], [QUICK], [BODY] tag format."},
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


def run_prompt(prompt: str) -> str:
    if GITHUB_TOKEN:
        try:
            return call_llm("https://models.github.ai/inference/chat/completions", "openai/gpt-4o-mini", prompt, GITHUB_TOKEN)
        except Exception as err:
            print(f"GitHub Models skipped: {err}")
    return call_llm("https://text.pollinations.ai/openai", "openai", prompt)


def generate_article(topic: dict) -> dict:
    en_raw = run_prompt(build_lang_prompt(topic["keywordEn"], "English", "Quick Answer:"))
    ar_raw = run_prompt(build_lang_prompt(topic["keywordAr"], "Arabic", "الإجابة المباشرة:"))

    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    return {
        "cat": topic["cat"],
        "date": today,
        "readTime": {"ar": "6 دقائق", "en": "6 min read"},
        "tag": {"ar": "دليل تطبيقي", "en": "Action Guide"},
        "title": {
            "ar": extract_tag(ar_raw, "TITLE", topic["keywordAr"]),
            "en": extract_tag(en_raw, "TITLE", topic["keywordEn"]),
        },
        "quickAnswer": {
            "ar": extract_tag(ar_raw, "QUICK", topic["keywordAr"]),
            "en": extract_tag(en_raw, "QUICK", topic["keywordEn"]),
        },
        "body": {
            "ar": extract_tag(ar_raw, "BODY", ar_raw),
            "en": extract_tag(en_raw, "BODY", en_raw),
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
