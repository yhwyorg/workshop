import { beginStudy, draw, expect, savedStudies, show, stopTyping, test, typeNotes } from './fixtures';

test('a locally saved study used to disappear behind a network error on an offline reload', async ({ page, context, errors }, info) => {
  test.setTimeout(60_000);
  await beginStudy(page, 'John', 15);
  const vine = page.locator('.word').filter({ hasText: /^vine,$/ }).first();
  await vine.click();
  await draw(page, '.bible-text', 'pen', [40, 80], [200, 90]);
  await typeNotes(page, 'Abide.');
  await stopTyping(page);
  await expect.poll(async () => (await savedStudies(page))[0]?.notes.page).toBe('Abide.');
  const menu = page.getByRole('button', { name: 'Menu', exact: true }).first();
  await menu.click();
  await expect(page.getByText('Ready offline', { exact: true })).toBeVisible({ timeout: 15_000 });
  const failed: string[] = [];
  page.on('requestfailed', request => failed.push(request.url()));
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('.scripture')).toContainText('I am the true vine');
  await expect(vine).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.bible-text svg.ink path')).toHaveCount(1);
  await show(page, 'Notes');
  await expect(page.getByLabel('Notes', { exact: true })).toHaveValue('Abide.');
  await typeNotes(page, 'Edited without a connection.');
  await stopTyping(page);
  await expect.poll(async () => (await savedStudies(page))[0]?.notes.page).toBe('Edited without a connection.');
  // Removing just the hash is same-document navigation and could leave a
  // React state value on screen even if the saved edit was lost.
  await page.goto('about:blank');
  await page.goto('/');
  await show(page, 'Notes');
  await expect(page.getByLabel('Notes', { exact: true })).toHaveValue('Edited without a connection.');
  await show(page, 'Bible');
  await page.getByRole('button', { name: 'Verse 1', exact: true }).click();
  const verse = page.getByRole('dialog', { name: 'John 15:1', exact: true });
  await expect(verse).toContainText('Yet I had planted you a noble vine');
  await expect(verse).toContainText('Commentaries need a connection');
  await expect(verse).toContainText('Greek needs a connection');
  await verse.getByRole('button', { name: 'Jeremiah 2:21', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Jeremiah 2:21' })).toBeVisible();
  await info.attach('offline-study.jpg', { body: await page.screenshot({ type: 'jpeg', animations: 'disabled' }), contentType: 'image/jpeg' });
  await info.attach('offline-study.json', { contentType: 'application/json', body: JSON.stringify({
    title: await page.title(), headings: await page.locator('h1,h2,h3').allInnerTexts(),
    visible: await page.locator('body').innerText(), errors, failed,
  }) });
  await beginStudy(page, 'Genesis', 1);
  await expect(page.locator('.scripture')).toContainText('In the beginning');
  expect(failed).toEqual([]);
});

test('an incomplete offline copy cannot report ready and can be repaired without losing studies', async ({ page }) => {
  test.setTimeout(60_000);
  await beginStudy(page, 'John', 15);
  const menu = page.getByRole('button', { name: 'Menu', exact: true }).first();
  await menu.click();
  const ready = page.getByText('Ready offline', { exact: true });
  await expect(ready).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.evaluate(async () => {
    const name = (await caches.keys()).find((key) => key.startsWith('workshop-reading-'))!;
    await (await caches.open(name)).delete('/');
  });
  await menu.click();
  await expect(page.getByText('Offline copy incomplete')).toBeVisible();
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(ready).toBeVisible({ timeout: 15_000 });
  await page.context().setOffline(true);
  await page.reload();
  await expect(page.locator('.scripture')).toContainText('I am the true vine');
});

test('a separate backup can bring back a study offline in a prepared browser', async ({ page, browser }, info) => {
  test.skip(info.project.name !== 'desktop', 'Exercises file downloads and two independent stores.');
  test.setTimeout(60_000);
  await beginStudy(page, 'John', 15);
  await typeNotes(page, 'Kept in the backup.');
  await stopTyping(page);
  await page.getByRole('button', { name: 'Menu', exact: true }).first().click();
  await expect(page.getByText('Ready offline', { exact: true })).toBeVisible({ timeout: 15_000 });
  await page.context().setOffline(true);
  const saving = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save my Bible and all my studies' }).click();
  const file = await (await saving).path();
  const other = await browser.newContext();
  try {
    const fresh = await other.newPage();
    await fresh.goto(page.url().replace(/#.*/, '#/studies'));
    await fresh.getByRole('button', { name: 'Menu', exact: true }).click();
    await expect(fresh.getByText('Ready offline', { exact: true })).toBeVisible({ timeout: 15_000 });
    await other.setOffline(true);
    await fresh.locator('input[type=file]').setInputFiles(file);
    await expect(fresh.getByRole('status')).toContainText('1 study');
    await fresh.getByRole('button', { name: 'Close', exact: true }).click();
    await fresh.getByRole('link', { name: /John 15/ }).click();
    await expect.poll(async () => (await savedStudies(fresh))[0]?.notes.page).toBe('Kept in the backup.');
    await fresh.reload();
    await expect(fresh.locator('.scripture')).toContainText('I am the true vine');
    await expect(fresh.getByLabel('Notes', { exact: true })).toHaveValue('Kept in the backup.');
  } finally {
    await other.close();
  }
});
