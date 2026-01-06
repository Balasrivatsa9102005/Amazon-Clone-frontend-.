# Amazon Clone Web App

A simplified **Amazon-like e-commerce website** built with **HTML, CSS, and JavaScript**. This project allows users to browse products by category, search for products, and add items to the cart with quantity management.  

---

## Features

- **Homepage & Category Pages**
  - Featured products displayed on the homepage.
  - Category-specific product pages using URL parameters.
  
- **Search Functionality**
  - Search by product name, brand, or category.
  - Displays results dynamically with a “No results found” message if nothing matches.

- **Cart Management**
  - Add products to the cart.
  - Increment and decrement product quantity if the item is already in the cart.
  - View cart contents in a separate cart page.

- **Responsive Navigation**
  - Navbar with logo, location, language selector, account options, and cart icon.
  - Sidebar-like panel for quick links (Today’s Deals, Customer Service, etc.).

---

## Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **Font Awesome** for icons

---

## Project Structure

amazon-clone/
│
├── index.html # Homepage
├── category.html # Category page
├── cart.html # Shopping cart page
├── img/ # Product and hero images
├── scripts/
│ ├── script.js # Homepage functionality
│ ├── category.js # Category and search functionality
│ └── cart.js # Cart functionality
└── styles/
└── style.css # All styles for the website
