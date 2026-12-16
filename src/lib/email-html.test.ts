import { describe, test } from "node:test";
import { strictEqual, match, doesNotMatch } from "node:assert";
import { readFileSync } from "node:fs";
import { sanitizeEmailHtml, toEmailHtml, htmlToText } from "./email-html";

describe("campaign HTML safety and links", () => {
  test("preserves the supplied campaign destination through repeated cleaning", () => {
    const input = readFileSync(new URL("./poivykio-email.html", import.meta.url), "utf8");
    const cleaned = toEmailHtml(input);
    match(cleaned, /href="https:\/\/www\.poivykio\.lt"/);
    match(htmlToText(cleaned), /https:\/\/www\.poivykio\.lt/);
    strictEqual(sanitizeEmailHtml(cleaned), cleaned);
  });
  test("rejects executable content and external CSS resources", () => {
    const clean = sanitizeEmailHtml('<script>alert(1)</script><a href="javascript:alert(1)" onclick="alert(1)" style="background-color:url(https://bad.example);color:#fff">link</a><iframe src="https://bad.example"></iframe>');
    doesNotMatch(clean, /script|onclick|iframe|bad\.example/);
    match(clean, /color:#fff/);
  });
});
