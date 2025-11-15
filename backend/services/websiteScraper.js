// backend/services/websiteScraper.js
const axios = require("axios");
const cheerio = require("cheerio");

async function getWebsiteContent(url) {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    // Get all text from the page
    let content = "";
    $("body").find("*").each((i, el) => {
      content += $(el).text() + " ";
    });

    // Optional: Remove extra whitespace
    content = content.replace(/\s+/g, " ").trim();

    return content;
  } catch (err) {
    console.error("Error fetching website content:", err.message);
    return "";
  }
}

module.exports = { getWebsiteContent };
