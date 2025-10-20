const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

async function testLoginPasswordSaja() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    await driver.get('https://www.saucedemo.com/v1/');

    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    
    await driver.findElement(By.id('login-button')).click();

    let errorElement = await driver.wait(
      until.elementLocated(By.css('[data-test="error"]')),
      5000
    );
    let errorText = await errorElement.getText();

    assert(errorText.includes('Username is required'));

    console.log('--- TC_006 LULUS (PASS) ---');
    console.log('Pesan error yang diharapkan muncul:', errorText);

  } catch (err) {
    console.error('--- TC_006 GAGAL (FAIL) ---');
    console.error(err.message);
  } finally {
    await driver.quit();
  }
}

testLoginPasswordSaja();