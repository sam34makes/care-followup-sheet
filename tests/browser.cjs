const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const path = require('node:path');
const { chromium } = require('playwright');
const axe = require('axe-core');

const base = new URL(process.env.FOLLOWUP_URL || 'http://127.0.0.1:8794/');
let browser;

before(async () => {
  browser = await chromium.launch({
    executablePath: process.env.FOLLOWUP_CHROME || undefined,
    chromiumSandbox: true,
  });
});
after(async () => browser?.close());

async function withPage(options, run) {
  const context = await browser.newContext(options);
  try {
    await run(await context.newPage());
  } finally {
    await context.close();
  }
}

async function audit(page) {
  await page.evaluate(axe.source);
  const { violations } = await page.evaluate(() => window.axe.run({
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
  }));
  assert.deepEqual(violations.map(({ id, nodes }) => [id, nodes.map(n => n.target)]), []);
}

test('worksheet starts with an empty item and keyboard navigation reaches it', async () => {
  await withPage({ viewport: { width: 1280, height: 890 } }, async (page) => {
    await page.goto(base.href);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').textContent(), 'Skip to the worksheet');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'workspace');
    assert.equal(await page.getByRole('group', { name: 'Item 1' }).count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Clear notes' }).isDisabled(), true);
    await audit(page);
    if (process.env.FOLLOWUP_SCREENSHOTS) {
      await page.screenshot({ path: path.join(process.env.FOLLOWUP_SCREENSHOTS, 'desktop.png'),
        fullPage: true });
    }
  });
});

test('add and remove controls focus the expected item and require confirmation for notes', async () => {
  await withPage({}, async (page) => {
    await page.goto(base.href);
    await page.getByRole('button', { name: 'Add an item' }).click();
    const second = page.getByRole('group', { name: 'Item 2' });
    assert.equal(await second.locator('input:focus').count(), 1);
    await second.getByLabel('What are you following up on?').fill('Fictional referral');
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Remove item 2' }).click();
    assert.equal(await second.count(), 1);
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Remove item 2' }).click();
    assert.equal(await second.count(), 0);
    assert.equal(await page.getByRole('group', { name: 'Item 1' }).locator('input:focus').count(), 1);
  });
});

test('printing reproduces user text literally and omits blank items', async () => {
  await withPage({}, async (page) => {
    await page.addInitScript(() => { window.print = () => { window.printCalls = (window.printCalls || 0) + 1; }; });
    await page.goto(base.href);
    await page.getByLabel('What are you following up on?').fill('Fictional referral');
    await page.getByLabel('Who to contact').fill('Demo office');
    await page.getByLabel('When to expect an update').fill('The week the office gave me');
    const literal = '<img src="https://example.invalid/never" onerror="alert(1)">\nAsk about scheduling.';
    await page.getByLabel('Next step or question').fill(literal);
    await page.getByLabel('Care team confirmed the plan').check();
    await page.getByRole('button', { name: 'Add an item' }).click();
    await page.getByRole('button', { name: 'Print or save as PDF' }).click();
    assert.equal(await page.evaluate(() => window.printCalls), 1);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.screen').isVisible(), false);
    assert.equal(await page.locator('.print-entry').count(), 1);
    assert.equal(await page.locator('[data-copy="next"]').textContent(), literal);
    assert.equal(await page.locator('[data-copy="confirmed"]').textContent(), 'Care team confirmed the plan: Yes');
    assert.equal(await page.locator('.print-sheet img').count(), 0);
    await page.pdf();
  });
});

test('a long pasted instruction is kept and printed to its last word', async () => {
  await withPage({}, async (page) => {
    await page.goto(base.href);
    const long = 'Ask about the fictional scan. '.repeat(200) + 'If no call by Friday, phone the office.';
    for (const label of ['What are you following up on?', 'Who to contact', 'When to expect an update',
      'Next step or question']) {
      const field = page.getByLabel(label);
      await field.focus();
      await page.keyboard.insertText(long);
      assert.equal(await field.inputValue(), long);
    }
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    for (const key of ['topic', 'contact', 'timing', 'next']) {
      assert.equal(await page.locator('[data-copy="' + key + '"]').textContent(), long);
    }
  });
});

test('leaving the page asks first, but only when there are notes', async () => {
  await withPage({}, async (page) => {
    const dialogs = [];
    page.on('dialog', (dialog) => { dialogs.push(dialog.type()); return dialog.dismiss(); });
    await page.goto(base.href);
    const topic = page.getByLabel('What are you following up on?');
    await topic.fill('Fictional referral');
    await page.getByRole('link', { name: 'Follow-up Sheet home' }).click();
    await page.waitForTimeout(300);
    assert.deepEqual(dialogs, ['beforeunload']);
    assert.equal(await topic.inputValue(), 'Fictional referral');
    await topic.fill('');
    await page.reload();
    assert.deepEqual(dialogs, ['beforeunload']);
  });
});

test('right-to-left notes keep their word order on screen and in print', async () => {
  await withPage({}, async (page) => {
    await page.goto(base.href);
    const timing = page.getByLabel('When to expect an update');
    const direction = element => getComputedStyle(element).direction;
    await timing.fill('10 تا 14 روز');
    assert.equal(await timing.evaluate(direction), 'rtl');
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await page.locator('[data-copy="timing"]').evaluate(direction), 'rtl');
    await timing.fill('10 to 14 days');
    assert.equal(await timing.evaluate(direction), 'ltr');
  });
});

test('notes cause no network requests and are discarded by clear and refresh', async () => {
  await withPage({}, async (page) => {
    const requests = [];
    page.on('request', request => requests.push([request.method(), request.url()]));
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base.href);
    assert.ok(requests.every(([method, url]) => method === 'GET' && new URL(url).origin === base.origin));
    const initialCount = requests.length;
    const topic = page.getByLabel('What are you following up on?');
    await topic.fill('synthetic-personal-note');
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Clear notes' }).click();
    assert.equal(await topic.inputValue(), 'synthetic-personal-note');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Clear notes' }).click();
    assert.equal(await topic.inputValue(), '');
    await topic.fill('synthetic-note-before-refresh');
    assert.equal(requests.length, initialCount);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]),
      [0, 0, '']);
    await page.reload();
    assert.equal(await topic.inputValue(), '');
    assert.deepEqual(errors, []);
  });
});

test('blank printing works without JavaScript', async () => {
  await withPage({ javaScriptEnabled: false }, async (page) => {
    await page.goto(base.href);
    await page.getByRole('link', { name: 'printable blank sheet', exact: true }).click();
    assert.equal(await page.getByRole('heading', { name: 'My follow-up sheet' }).isVisible(), true);
    assert.equal(await page.locator('.print-entry').count(), 3);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.blank-tools').isVisible(), false);
    assert.ok((await page.pdf()).length > 1_000);
  });
});

for (const width of [320, 390, 768, 1440]) {
  test('responsive at ' + width + ' pixels', async () => {
    await withPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }, async (page) => {
      await page.goto(base.href);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.equal(await page.getByRole('button', { name: 'Add an item' }).isVisible(), true);
      if (width === 390) await audit(page);
      if (process.env.FOLLOWUP_SCREENSHOTS && width !== 320) {
        await page.screenshot({ path: path.join(process.env.FOLLOWUP_SCREENSHOTS, width + '.png'),
          fullPage: true });
      }
    });
  });
}
