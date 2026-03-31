export const testConfig = {
  expectedHomePageTitle: 'Jupiter Toys',
  contactDetails: {
    forename: 'Automation',
    surname: 'Engineer',
    email: 'automation.engineer@example.com',
    telephone: '0400000000',
    message: 'I am sending feedback through an automated test.',
  },
  largeContactMessage: 'M'.repeat(5_000),
  longContactName: 'A'.repeat(300),
  purchaseItems: [
    {
      productName: 'Stuffed Frog',
      quantity: 2,
      price: '$10.99',
      subtotal: '$21.98',
    },
    {
      productName: 'Fluffy Bunny',
      quantity: 5,
      price: '$9.99',
      subtotal: '$49.95',
    },
    {
      productName: 'Valentine Bear',
      quantity: 3,
      price: '$14.99',
      subtotal: '$44.97',
    },
  ],
  purchaseTotal: '116.9',
  checkoutDetails: {
    forename: 'Automation',
    surname: 'Engineer',
    email: 'automation.engineer@example.com',
    telephone: '0400000000',
    address: '123 Test Street, Brisbane',
    cardType: 'Visa' as const,
    cardNumber: '4111111111111111',
  },
};
