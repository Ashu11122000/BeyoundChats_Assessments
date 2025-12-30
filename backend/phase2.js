import axios from "axios";
import * as cheerio from "cheerio";
import dotenv from "dotenv";
import { generateText } from "ai"; // ✅ AI SDK text generator
import { openai } from "@ai-sdk/openai"; // ✅ OpenAI model provider

dotenv.config();

// Initialize model provider
const model = openai("gpt-4.1-mini");

// Fetch articles from our API
async function getArticles() {
  const res = await axios.get("http://localhost:5000/articles");
  return res.data;
}

// Google search using Serper API
async function googleSearch(title) {
  const res = await axios.post(
    "https://google.serper.dev/search",
    { q: title, num: 2 },
    { headers: { "X-API-KEY": process.env.SERPER_API_KEY } }
  );
  return res.data.organic;
}

// Scrape main article content from external link
async function scrapeContent(url) {
  const res = await axios.get(url);
  const $ = cheerio.load(res.data);
  return $("article").text().trim() || $("body").text().trim();
}

// Generate updated article using LLM with natural human prompt
async function generateUpdatedArticle(original, ref1, ref2) {
  const prompt = `
You are a professional content editor.
Rewrite the article naturally and manually, following these rules:

- Do NOT sound robotic or overly structured.
- Keep tone informative and human, like real blog writers.
- Take inspiration from the writing style of the reference articles.
- Keep original meaning intact but improve formatting, readability, flow.
- Use simple paragraphs, bullet points only if they make sense.
- No unnecessary symbols or predictable AI templated lines.

Here is the original article:
${original}

Reference article 1 style sample:
${ref1}

Reference article 2 style sample:
${ref2}

Now rewrite it like a human editor would, in a natural blog format.
`;

  // AI-SDK generation call
  const result = await generateText({
    model,
    prompt,
    apiKey: process.env.OPENAI_API_KEY, // Key passed safely from env
  });

  return result.text;
}

// Publish updated article using our API
async function publishArticle(id, content, refs) {
  await axios.put(`http://localhost:5000/articles/${id}`, { content });
  await axios.post("http://localhost:5000/articles", {
    title: "Updated Version",
    link: "Generated",
    content: content + "\n\nReferences:\n" + refs,
  });
}

// Run Phase 2
async function runPhase2() {
  const articles = await getArticles();

  for (const art of articles) {
    const googleResults = await googleSearch(art.title);

    if (!googleResults || googleResults.length < 2) {
      console.log("Not enough references found for:", art.title);
      continue;
    }

    const url1 = googleResults[0].link;
    const url2 = googleResults[1].link;

    const refContent1 = await scrapeContent(url1);
    const refContent2 = await scrapeContent(url2);

    const updated = await generateUpdatedArticle(
      art.content,
      refContent1,
      refContent2
    );

    const refs = `1. ${url1}\n2. ${url2}`;
    await publishArticle(art.id, updated, refs);

    console.log("Updated & published:", art.title);
  }

  console.log("Phase 2 completed!");
}

// Start execution
runPhase2();
