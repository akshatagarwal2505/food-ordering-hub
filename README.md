# FoodHub — Mini Food Ordering App

A food ordering web app built with React + Vite for the SOC assignment.

## What it does

- Browse a menu grid with food cards (image, name, price, add to cart)
- Filter by category (Pizza, Burgers, Sushi, Desserts, Drinks)
- Search by dish name or ingredient
- Sort by rating or price
- Add/remove items from a cart sidebar
- Cart shows live total price and item count
- Promo codes work (try `FOOD10` or `SAVE20`)
- Checkout flow with a success screen
- Dark mode toggle
- Cart saves to localStorage so it doesn't reset on refresh

## What I struggled with

- Getting the cart quantity badge to update in real time without re-rendering the whole grid — solved it by lifting state up to App.jsx and passing down as props
- The localStorage part took me a bit to figure out, had to initialize state from it using a lazy initializer function
- Centering the floating cart button on mobile took way too long lol

## Tech used

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)

## How to run locally

```bash
npm install
npm run dev
```

## File structure

```
src/
  components/
    FoodCard.jsx      # individual food item card
    MenuGrid.jsx      # renders all cards, handles search/filter
    CartSidebar.jsx   # sliding cart drawer
  data/
    menuData.js       # all menu items and categories
  App.jsx             # global state management
  main.jsx            # entry point
```
