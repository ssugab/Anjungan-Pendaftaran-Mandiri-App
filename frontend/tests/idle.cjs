const assert = require('node:assert/strict')
const { chromium } = require('playwright')

async function check(browser, width, height) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.clock.install({ time: new Date('2026-12-22T02:00:00Z') })
  await page.clock.pauseAt(new Date('2026-12-22T02:01:00Z'))
  await page.goto('http://127.0.0.1:5174/')
  const manual = page.getByRole('button', { name: 'Ketik Kode Booking' })
  const input = page.getByRole('textbox')
  const dialog = page.getByRole('dialog')
  await page.getByRole('button', { name: 'Pilih Pasien BPJS' }).click()
  await manual.click()
  await input.focus()
  await page.keyboard.type('DEMO')
  for (const [start, end] of [[4, 4], [2, 2], [1, 3]]) {
    await input.evaluate((el, range) => el.setSelectionRange(...range), [start, end])
    await page.clock.fastForward(74000)
    assert.equal(await dialog.count(), 0)
    await page.clock.runFor(1000)
    await dialog.waitFor()
    await page.keyboard.press('Enter')
    await page.clock.runFor(1000)
    await dialog.waitFor({ state: 'hidden' })
    assert.deepEqual(await input.evaluate(el => [
      document.activeElement === el, el.selectionStart, el.selectionEnd,
    ]), [true, start, end])
    await page.keyboard.type('-VALID-01')
    assert.equal(await input.inputValue(), 'DEMO'.slice(0, start) + '-VALID-01' + 'DEMO'.slice(end))
    await input.fill('DEMO')
  }
  await page.clock.fastForward(75000)
  await dialog.waitFor()
  await page.clock.fastForward(15000)
  await dialog.waitFor({ state: 'hidden' })
  await page.getByRole('button', { name: 'Pilih Pasien BPJS' }).click()
  await manual.click()
  assert.equal(await input.inputValue(), '')
  await page.close()
  console.log(width, height, 'OK')
}

async function run() {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    await check(browser, 1366, 768)
    await check(browser, 1920, 1080)
  } finally {
    await browser.close()
  }
}

run().catch(error => {
  console.error(error)
  process.exitCode = 1
})
