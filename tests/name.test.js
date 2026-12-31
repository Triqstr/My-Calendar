// Checks the app's name. Run from the project folder with: node --test tests/name.test.js
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const page = read("index.html");

test("the page shows the new name", () => {
  assert.ok(page.includes("<title>Ward's Desk Calendar</title>"));
  assert.ok(page.includes("<h1>📅 Ward's Desk Calendar</h1>"));
});

test("the installed app shows the new name", () => {
  assert.equal(JSON.parse(read("manifest.webmanifest")).name, "Ward's Desk Calendar");
});

test("the downloadable page is the same as the online page", () => {
  assert.equal(read("appointment-calendar.html"), page);
});

test("Google and sync keep their old names, so nothing disconnects", () => {
  assert.ok(page.includes('const CAL_NAME = "My Calendar"'));
  assert.ok(page.includes('NAME = "my-calendar-sync.json"'));
});
