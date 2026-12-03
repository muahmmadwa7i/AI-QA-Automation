export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const users = {
  standard: {
    username: process.env.STANDARD_USER ?? 'standard_user',
    password: process.env.USER_PASSWORD ?? 'secret_sauce',
  },
  locked: {
    username: process.env.LOCKED_USER ?? 'locked_out_user',
    password: process.env.USER_PASSWORD ?? 'secret_sauce',
  },
} as const;

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
} as const;

export const customer: CustomerInfo = {
  firstName: 'Test',
  lastName: 'User',
  postalCode: 'SW1A 1AA',
};
