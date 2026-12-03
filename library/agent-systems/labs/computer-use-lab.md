---
type: lab
title: "Lab: Computer Use and Browser Agents"
status: review
node: ai-engineering.computer-use-and-browser-agents
written: 2026-04-06
reviews: []
---
# Lab: Computer Use and Browser Agents

Hands-on supplement to [Computer Use and Browser Agents](../computer-use-and-browser-agents.md)

---

## Prerequisites

- **Python 3.11+**, **pip**
- **Bun** (or Node 20+)
- An **OpenAI API key** (for the agent LLM in exercises 1-4; a local model via Ollama also works)
- An **Anthropic API key** for exercise 5 (optional — you can observe the pattern without running it)
- Estimated time: **45–60 minutes**

```bash
pip install browser-use playwright langchain-openai
playwright install chromium
```

---

## Exercise 1: Navigate and Read a Page

**Goal:** Use browser-use to open a website, read the title and first heading, and return them.

```python
# read_page.py
import asyncio
from browser_use import Agent
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")

async def main():
    agent = Agent(
        task="Go to https://example.com. Tell me the page title and the text of the first heading.",
        llm=llm,
    )
    result = await agent.run()
    print(f"\nAgent result: {result}")

asyncio.run(main())
```

```bash
python3 read_page.py
```

**What to look for:** The agent launches a Chromium window, navigates to example.com, reads the DOM, and returns something like: "Title: Example Domain. First heading: Example Domain." Watch the browser window — you'll see it open and navigate in real time.

**What just happened:** browser-use wraps Playwright (DOM automation) with an LLM agent loop. The agent receives a DOM snapshot, decides what action to take (navigate, click, extract), executes via Playwright, and loops until the task is complete. This is DOM-based computer use — no screenshots, no vision model.

---

## Exercise 2: Scrape a Wikipedia Article

**Goal:** Navigate to a Wikipedia article, extract the summary paragraph, and save it to a file.

```python
# wiki_scraper.py
import asyncio
from browser_use import Agent
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")

async def main():
    agent = Agent(
        task="""
        1. Go to https://en.wikipedia.org/wiki/Alan_Turing
        2. Extract the first paragraph of the article (the summary before the table of contents)
        3. Return ONLY the extracted text, nothing else
        """,
        llm=llm,
    )
    result = await agent.run()
    text = str(result)

    with open("turing_summary.txt", "w") as f:
        f.write(text)
    print(f"Saved {len(text)} chars to turing_summary.txt")
    print(f"Preview: {text[:200]}...")

asyncio.run(main())
```

```bash
python3 wiki_scraper.py
cat turing_summary.txt
```

**What to look for:** The file should contain a coherent summary paragraph about Alan Turing. The agent may take 2-3 steps (navigate, locate the paragraph, extract text). Check the console output for the agent's step-by-step reasoning.

**What just happened:** Unlike traditional web scraping (BeautifulSoup, CSS selectors), the agent figured out *which* element to extract by understanding the page structure semantically. This is more robust to layout changes but slower and more expensive than a hardcoded scraper.

---

## Exercise 3: Fill Out and Submit a Form

**Goal:** Navigate to a test form, fill in fields, submit, and capture the response.

First, create a local test form:

```html
<!-- test_form.html -->
<!DOCTYPE html>
<html>
<head><title>Test Form</title></head>
<body>
  <h1>Contact Form</h1>
  <form action="https://httpbin.org/post" method="post">
    <label>Name: <input name="name" type="text"></label><br><br>
    <label>Email: <input name="email" type="email"></label><br><br>
    <label>Message: <textarea name="message"></textarea></label><br><br>
    <button type="submit">Submit</button>
  </form>
</body>
</html>
```

```bash
# Serve the form locally
python3 -m http.server 8888 &
```

```python
# fill_form.py
import asyncio
from browser_use import Agent
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")

async def main():
    agent = Agent(
        task="""
        1. Go to http://localhost:8888/test_form.html
        2. Fill in: Name = "Ada Lovelace", Email = "ada@example.com", Message = "Hello from the lab"
        3. Click the Submit button
        4. After submission, tell me what the response page shows
        """,
        llm=llm,
    )
    result = await agent.run()
    print(f"\nSubmission result: {result}")

asyncio.run(main())
```

```bash
python3 fill_form.py
kill %1  # stop the local server
```

**What to look for:** The agent fills each field in sequence, clicks Submit, and httpbin.org returns JSON showing the posted form data. The agent should report seeing the submitted values in the response.

**What just happened:** Form filling is a core computer-use capability. The agent identifies input fields by label text, types values, and clicks the submit button — all through DOM interaction. This is exactly how you'd automate legacy enterprise forms that lack APIs.

---

## Exercise 4: Multi-Step Search and Extract

**Goal:** Search DuckDuckGo, click the first result, and extract specific information from the landing page.

```python
# search_extract.py
import asyncio
from browser_use import Agent
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")

async def main():
    agent = Agent(
        task="""
        1. Go to https://duckduckgo.com
        2. Search for "Rust programming language"
        3. Click on the first organic search result (not an ad)
        4. On the landing page, find and return: the page title and the first paragraph of content
        5. If you can't find a specific element, describe what you see instead
        """,
        llm=llm,
        max_steps=15,
    )
    result = await agent.run()
    print(f"\nExtracted: {result}")

asyncio.run(main())
```

```bash
python3 search_extract.py
```

**What to look for:** Watch the browser navigate through multiple pages. The agent may need several attempts to locate the search box, type the query, identify organic results vs ads, and click through. Notice how `max_steps=15` gives it room for retries. If an element isn't found, the agent should degrade gracefully rather than crash.

**What just happened:** Multi-step navigation is where browser agents show both their power and their fragility. Each step depends on the previous one succeeding. The agent handles dynamic page loads, popup banners, and layout variations through its LLM reasoning — but each extra step adds latency and cost.

---

## Exercise 5: Screenshot-Based Interaction (Vision Approach)

**Goal:** Compare the vision-based approach to DOM-based by using screenshots to identify and interact with UI elements.

> **Requires an Anthropic API key.** This exercise demonstrates the concept; you can read through it without running if you don't have the key.

```python
# vision_approach.py
import anthropic, base64
from playwright.sync_api import sync_playwright

client = anthropic.Anthropic()

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)
    page = browser.new_page(viewport={"width": 1280, "height": 720})
    page.goto("https://example.com")

    screenshot = page.screenshot()
    b64 = base64.standard_b64encode(screenshot).decode()

    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=300,
        messages=[{
            "role": "user",
            "content": [
                {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": b64}},
                {"type": "text", "text": "Describe what you see on this webpage. What is the main heading? What link is available?"},
            ]
        }]
    )
    print("Vision model sees:", response.content[0].text)

    # DOM approach for comparison
    title = page.title()
    heading = page.locator("h1").first.text_content()
    print(f"\nDOM approach: title='{title}', h1='{heading}'")

    browser.close()
```

```bash
pip install anthropic
python3 vision_approach.py
```

**What to look for:** Both approaches extract the same information, but via different mechanisms. The vision model describes the page from a screenshot (like a human would). The DOM approach reads the HTML directly. Notice the latency difference — vision requires sending an image to an API.

**What just happened:** Vision-based computer use sends screenshots to a multimodal model that reasons about pixels. DOM-based reads the HTML tree directly. Vision works on any application (including native desktop apps, images, PDFs), but is slower and more expensive. DOM is faster and cheaper but only works in browsers. Production systems often combine both: DOM for structured web interaction, vision as a fallback when DOM parsing fails.

---

## What to Try Next

1. **Error recovery** — modify exercise 4 to intentionally navigate to a broken URL first, and have the agent detect the error page and try an alternative URL. Observe how browser-use handles navigation failures.
2. **Headless mode** — re-run exercises 1-4 with `headless=True` in the browser config. Verify that everything works without a visible browser window (required for CI/CD and server environments).
3. **Record and replay** — use Playwright's codegen (`playwright codegen https://example.com`) to record a manual browser session, then convert the generated script into an agent task. Compare the reliability of hardcoded selectors vs agent-driven navigation.
