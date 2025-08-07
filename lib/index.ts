import { AsyncReadStream } from "@mojsoski/async-stream";
import { DocumentScanner } from "@silyze/kb";
import TextScanner, { TextScannerConfig } from "@silyze/kb-scanner-text";
import { JSDOM } from "jsdom";

export default class HtmlScanner extends DocumentScanner<string> {
  #textScanner: TextScanner;

  constructor(config?: TextScannerConfig) {
    super();
    this.#textScanner = new TextScanner(config);
  }

  scan(input: string): AsyncReadStream<string> {
    const dom = new JSDOM(input);
    const children = dom.window.document.children;
    let content: string[] = [];
    for (let index = 0; index < children.length; index++) {
      const item = children.item(index);
      if (!item) continue;
      content.push(
        "innerText" in item
          ? (item.innerText as string)
          : item.textContent ?? ""
      );
    }

    return this.#textScanner.scan(content.join("\n"));
  }
}
