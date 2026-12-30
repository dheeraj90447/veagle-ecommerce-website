# VEAGLE - Sportswear E-Commerce Website

**VEAGLE** is a responsive, front-end e-commerce website for a premium sportswear brand ("Wear The Attitude."). It presents men's and women's activewear in a modern black-and-white design with smooth animations, live search, wishlist and bag counters, and a quick view window.

This project was developed as part of my **45 Days Web Development using Python** summer training at **Global Horizon Infotech** (1 Aug 2026 - 14 Sep 2026), for the BCA course at City College of Management, Lucknow.

## Features

- Loading screen and scrolling announcement bar (free shipping, returns, offers)
- Sticky navigation bar with search, account, wishlist and bag icons
- Full-screen hero image slider (4 slides) with parallax effect
- Men / Women category tabs with horizontally scrollable category cards
- Shop by Activity: Running, Training, Rest Day, Casual Wear
- New Arrivals and Best Sellers product cards with:
  - discount badge (calculated automatically from old and new price)
  - second image on hover
  - heart (wishlist) icon, Add to bag and Quick View buttons
- Live product search (case-insensitive, shows results while typing)
- Quick View popup with product details and size selection (S, M, L, XL)
- Wishlist and bag counters with toast messages
- Newsletter form with email validation
- Scroll reveal animations, back-to-top button
- Fully responsive layout for mobile, tablet and desktop

## Technologies Used

| Purpose | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (variables, Flexbox, Grid, animations) |
| Framework | Bootstrap 5.3.3, Bootstrap Icons 1.11.3 |
| Logic | JavaScript (ES6, vanilla) |
| Fonts | Google Fonts - Archivo, Bebas Neue |

## Project Structure

```
veagle/
├── index.html          # Page structure and all sections
├── css/
│   └── style.css       # Custom styles, animations, responsive rules
├── js/
│   └── script.js       # Product data and all interactive features
└── assets/
    └── images/         # Logo and product images
```

## How It Works

All product data (names, prices, old prices, images) is stored in JavaScript arrays at the top of `js/script.js`. The page sections are generated from this data, so a new product can be added by adding one line of data, without editing the HTML. No backend or database is used.

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   ```
2. Open the project folder.
3. Open `index.html` in any modern web browser (Chrome, Edge or Firefox).

No installation or build step is required.

> **Note:** An internet connection is needed to load Bootstrap, Bootstrap Icons, Google Fonts and the online product/banner images.

## Limitations

- Only the home page is built (no product detail, checkout or order pages).
- No backend or database: bag and wishlist counts are kept in browser memory and reset on page refresh.
- No user login or payment.
- Products are sample data.

## Future Scope

- Python backend (Django or Flask) with a database for products, users and orders
- User registration and login
- Product detail pages with reviews and size guide
- Saved shopping bag, checkout and online payment (UPI / cards)
- Admin panel to manage products and orders
- Deployment on a hosting service

## Author

**Dheeraj**
BCA, City College of Management, Tiwariganj, Lucknow (University of Lucknow)

## License

This project is created for educational purposes.
