const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

async function testLogout() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    
    await driver.get('https://www.saucedemo.com/v1/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    await driver.wait(until.urlContains('/inventory.html'), 5000);

    await driver.findElement(By.className('bm-burger-button')).click();

    let logoutLink = await driver.wait(
      until.elementLocated(By.id('logout_sidebar_link')),
      5000
    );
    await driver.wait(until.elementIsVisible(logoutLink), 5000).click();

    await driver.wait(
      until.urlIs('https://www.saucedemo.com/v1/index.html'),
      5000
    );
    
    let finalUrl = await driver.getCurrentUrl();

    assert.strictEqual(finalUrl, 'https://www.saucedemo.com/v1/index.html');

    console.log('--- TC_008 LULUS (PASS) ---');
    console.log('Berhasil logout dan kembali ke:', finalUrl);

  } catch (err) {
    console.error('--- TC_008 GAGAL (FAIL) ---');
    console.error(err.message);
  } finally {
    await driver.quit();
  }
}

testLogout();