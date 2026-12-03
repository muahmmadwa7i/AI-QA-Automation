import { test, expect } from '../../src/fixtures/fixtures';
import { customer, products } from '../../src/data/testData';

test.describe('Checkout', () => {
  test('user can buy a product end to end @smoke', async ({ loggedInPage, cartPage, checkoutPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems).toContainText(products.backpack);

    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('checkout requires a first name @regression', async ({ loggedInPage, cartPage, checkoutPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo({ ...customer, firstName: '' });

    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });
});
