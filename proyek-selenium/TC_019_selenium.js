const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

async function testKeranjangKosong() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    await driver.get('https://www.saucedemo.com/v1/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    await driver.wait(until.urlContains('/inventory.html'), 5000);

    await driver.findElement(By.className('shopping_cart_link')).click();

    await driver.wait(until.urlContains('/cart.html'), 5000);

    let bodyText = await driver.findElement(By.tagName('body')).getText();
    
    assert(bodyText.includes('Your cart is empty'));

    console.log('--- TC_019 LULUS (PASS) ---');

  } catch (err) {
    console.error('--- TC_019 GAGAL (FAIL) ---');
    console.error('Hasil tes sesuai CSV: Teks "Your cart is empty" tidak ditemukan.');
  } finally {
    await driver.quit();
  }
}

testKeranjangKosong();