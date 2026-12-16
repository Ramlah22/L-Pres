const test = require("node:test");
const assert = require("node:assert/strict");
const {chromium} = require("playwright");

test("farmer report survives refresh and reaches the health workspace", {timeout:45000}, async () => {
 const browser = await chromium.launch();
 try {
  const page = await browser.newPage({viewport:{width:360,height:780}});
  await page.goto("http://127.0.0.1:3000/ilms");
  await page.getByRole("heading",{name:"North Field Farm"}).waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false);
  const navigation=page.getByRole("navigation").filter({has:page.getByRole("button",{name:"Registry",exact:true})});
  await navigation.getByRole("button",{name:"Health",exact:true}).click();
  await page.getByLabel("Animal or group").selectOption("cow");
  await page.getByLabel("What did you observe?").fill("Fictional smoke-test report");
  await page.getByRole("button",{name:"Send demo health report"}).click();
  await page.getByText("Fictional smoke-test report",{exact:true}).waitFor();
  await page.reload();
  await page.getByRole("button",{name:"Switch account",exact:true}).click();
  await page.getByLabel("Demo account").selectOption("health");
  await page.getByRole("button",{name:"Open workspace"}).click();
  await page.getByRole("navigation").getByRole("button",{name:"Health",exact:true}).click();
  await page.getByText("Fictional smoke-test report",{exact:true}).waitFor();
  await page.getByRole("button",{name:"Start review"}).click();
  await page.getByText("In review",{exact:true}).waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false);
 } finally { await browser.close(); }
});
