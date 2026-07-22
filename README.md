# Lab 10 Web App

A simple client-side web application demonstrating user fetch requests, product rendering, and cart management.

## Files

- `index.html` - Main HTML document with sections for users, products, and the shopping cart.
- `style.css` - Styles for the app layout, cards, buttons, and responsive behavior.
- `main.js` - App logic for fetching users, rendering products, managing cart state, and storing cart data in `localStorage`.
- `product.js` - `Product` class and helper function for price grading and tax calculations.

## Features

- Fetch and display users from an external API.
- Render a product list with price, tax, and grade labels.
- Add products to a shopping cart and update quantities.
- Persist cart contents in `localStorage`.
- Clear cart with a single button.

## Usage

1. Open `index.html` in a browser.
2. Wait for the users list and product catalog to load.
3. Click **Add to Cart** to add items.
4. Use quantity controls or **Clear Cart** to manage items.

## Notes

- The cart total includes a 16% tax.
- `main.js` uses ES modules, so the app should be served via a local web server or a browser that supports module loading from local files.
