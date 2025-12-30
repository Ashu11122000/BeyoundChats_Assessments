// Import required libraries
import axios from "axios";
import * as cheerio from "cheerio";
import mysql from "mysql2/promise";

// Function to scrape 5 oldest articles
async function scrapeOldestArticles() {
  const url = "https://beyondchats.com/blogs/";
  const response = await axios.get(url);
  const $ = cheerio.load(response.data);

  // Select all articles on the page
  const articles = [];

  $(".tmb .t-entry-title a").each((index, element) => {
    articles.push({
      title: $(element).text().trim(),
      link: $(element).attr("href"),
    });
  });

  // Reverse to get oldest first & pick 5
  return articles.reverse().slice(0, 5);
}

// Store articles into MySQL
async function storeArticles() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ashu11122000@",
    database: "beyondchats",
  });

  const articles = await scrapeOldestArticles();

  for (const article of articles) {
    const [page] = await connection.execute(
      `SELECT content FROM articles WHERE link = ?`,
      [article.link]
    );

    if (page.length === 0) {
      const articlePage = await axios.get(article.link);
      const $$ = cheerio.load(articlePage.data);
      const content = $$(".t-entry-content").text().trim();

      await connection.execute(
        `INSERT INTO articles (title, link, content) VALUES (?, ?, ?)`,
        [article.title, article.link, content]
      );
    }
  }

  console.log("Scraping and storing completed.");
  await connection.end();
}

// Call function
storeArticles();
