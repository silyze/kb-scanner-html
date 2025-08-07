import HtmlScanner from "./lib";

const scanner = new HtmlScanner();

const html = `<h1>Hello World!</h1>`;

async function runScanner() {
  const chunks = await scanner.scan(html).transform().toArray();

  console.log(chunks);
}

runScanner().then();
