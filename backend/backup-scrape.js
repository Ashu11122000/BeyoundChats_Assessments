import axios from "axios";
import * as cheerio from "cheerio";
import mysql from "mysql2/promise";

async function scrape() {
  const res = await axios.get("https://beyondchats.com/blogs/");
  const $ = cheerio.load(res.data);

  const articles = [];
  $(".tmb .t-entry-title a").each((i, el) => {
    articles.push({
      title: $(el).text().trim(),
      link: $(el).attr("href")
    });
  });

  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ashu11122000@",
    database: "beyondchats"
  });

  const oldest5 = articles.reverse().slice(0, 5);

  for (const a of oldest5) {
    const page = await axios.get(a.link);
    const $$ = cheerio.load(page.data);
    const content = $$(".t-entry-content").text().trim();

    await db.execute(
      "INSERT INTO articles (title, link, content) VALUES (?, ?, ?)",
      [a.title, a.link, content]
    );
  }

  console.log("Inserted 5 oldest articles!");
  await db.end();
}

scrape();
