# 🛍️ Shoply - Modern E-Commerce Frontend Application

Shoply is a fully responsive, modern e-commerce frontend web application built with **React.js**. It provides a seamless shopping experience with smooth page transitions, dynamic product routing, and a beautiful UI styled with Tailwind CSS.
Live Link : https://shoply-ashen.vercel.app/
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/464cf8d1-db92-451c-8a5d-4b0ec29e40c7" />

## ✨ Features

- **Modern UI/UX**: Clean, responsive, and premium design inspired by top e-commerce platforms.
- **Smooth Navigation**: Instant page transitions with custom CSS animations.
- **Product Discovery**: 
  - Real-time search functionality.
  - Filter products by categories.
  - Sort products by price and ratings.
- **Dynamic Product Pages**: Dedicated detail pages for each product using dynamic URL parameters.
- **Interactive Elements**: Custom tabs (Description, Details, Reviews) and engaging hover effects.
- **Custom Scrollbar**: A premium, sleek custom scrollbar matching the app's theme.

## 🛠️ Tech Stack & Key Concepts

This project heavily relies on modern React ecosystem practices:

* **React.js**: Core library for building the user interface.
* **Tailwind CSS**: For utility-first, highly customizable, and responsive styling.
* **React Router DOM (`Routes`, `Route`, `useNavigate`, `useParams`)**: 
  - Implemented Client-Side Routing for a Single Page Application (SPA) feel.
  - Used Dynamic Routing (`/products/:id`) to render specific product details.
* **Context API (`createContext`, `useContext`)**: 
  - Used for Global State Management.
  - Fetches and stores product data globally so it can be accessed anywhere (Home, Products, ProductDetails) without "Prop Drilling".
* **Axios**: For making asynchronous HTTP requests to external APIs (`dummyjson.com/products`).
* **React Hooks**: Extensive use of `useState`, `useEffect`, and `useContext` for managing local state, side effects (API calls), and global context.

## 📁 Folder Structure

```text
src/
├── components/
│   ├── Pages/
│   │   ├── Home.jsx           # Landing page with hero & promo sections
│   │   ├── About.jsx          # Company info and values
│   │   ├── Product.jsx        # Main product gallery with search/filters
│   │   └── Productdetails.jsx # Dynamic single product page
│   └── Navbar.jsx             # Fixed navigation bar with scroll effects
├── Context/
│   └── DataContext.jsx        # Global Context API for products state
├── App.jsx                    # Main layout and Route configurations
├── main.jsx                   # Entry point (BrowserRouter & Context Provider)
└── index.css                  # Tailwind directives and Custom Animations/Scrollbar


🚀 Getting Started
To run this project locally on your machine, follow these steps:

Clone the repository:

Bash
git clone <your-github-repo-url>
Navigate into the project directory:

Bash
cd shoply
Install the dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
Open http://localhost:5173 in your browser to view the app.

🔗 API Reference
This project uses the free and awesome DummyJSON API to fetch mock product data.
