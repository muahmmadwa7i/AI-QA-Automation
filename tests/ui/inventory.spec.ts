import { test, expect } from '../../src/fixtures/fixtures';
import { products } from '../../src/data/testData';
import { isSorted } from '../../src/utils/helpers';

test.describe('Inventory', () => {
  test('shows 6 products @smoke', async ({ loggedInPage }) => {
    await expect(loggedInPage.items).toHaveCount(6);
  });

  test('sorts by price low to high @regression', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('lohi');
    expect(isSorted(await loggedInPage.getPrices())).toBe(true);
  });

  test('sorts by price high to low @regression', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('hilo');
    expect(isSorted(await loggedInPage.getPrices(), true)).toBe(true);
  });

  test('adding products updates the cart badge @smoke', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await expect(loggedInPage.cartBadge).toHaveText('1');
    await loggedInPage.addToCart(products.bikeLight);
    await expect(loggedInPage.cartBadge).toHaveText('2');
  });
});
