export const categories = ["All", "Burgers", "Pizza", "Wraps", "Sides", "Drinks", "Desserts"] as const;
export type Category = typeof categories[number];

export type Dish = {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  description: string;
  price: number;
  rating: number;
  veg: boolean;
};

export const combo: Dish = {
  id: "combo", name: "Smash Combo", category: "Burgers", price: 349,
  description: "Double smash burger, crispy fries & ice-cold cola",
  rating: 4.9, veg: false,
};

export const menu: Dish[] = [
  {
    id: "smash", name: "Classic Smash", category: "Burgers", price: 249,
    description: "Smashed lamb patty, melted cheddar, lettuce, tomato & house sauce",
    rating: 4.9, veg: false,
  },
  {
    id: "margherita", name: "Margherita Pizza", category: "Pizza", price: 299,
    description: "Fresh mozzarella, San Marzano tomatoes, basil & olive oil",
    rating: 4.8, veg: true,
  },
  {
    id: "fries", name: "Loaded Fries", category: "Sides", price: 179,
    description: "Crispy fries, molten cheddar, jalapeños & spring onions",
    rating: 4.7, veg: true,
  },
  {
    id: "chicken-wrap", name: "Crispy Chicken Wrap", category: "Wraps", price: 219,
    description: "Crispy chicken, fresh lettuce, tomato & chipotle mayo",
    rating: 4.8, veg: false,
  },
  {
    id: "chicken", name: "Hot Chicken Burger", category: "Burgers", price: 269,
    description: "Buttermilk fried chicken, crunchy slaw & hot honey mayo",
    rating: 4.7, veg: false,
  },
  {
    id: "mojito", name: "Mint Mojito", category: "Drinks", price: 129,
    description: "Fresh lime, crushed mint, sparkling water & ice",
    rating: 4.6, veg: true,
  },
  {
    id: "brownie", name: "Fudge Brownie", category: "Desserts", price: 169,
    description: "Warm eggless brownie, vanilla ice cream & chocolate sauce",
    rating: 4.9, veg: true,
  },
  {
    id: "pepperoni", name: "Pepperoni Pizza", category: "Pizza", price: 369,
    description: "Chicken pepperoni, mozzarella, tomato sauce & oregano",
    rating: 4.7, veg: false,
  },
  {
    id: "paneer", name: "Paneer Crunch", category: "Burgers", price: 229,
    description: "Golden crumbed paneer, lettuce, tomato & garlic mayo",
    rating: 4.6, veg: true,
  },
  {
    id: "wings", name: "Buffalo Wings", category: "Sides", price: 239,
    description: "Six spicy glazed chicken wings with cool ranch dip",
    rating: 4.8, veg: false,
  },
  {
    id: "tikka", name: "Paneer Tikka Wrap", category: "Wraps", price: 199,
    description: "Chargrilled paneer, onion, crunchy lettuce & mint chutney",
    rating: 4.5, veg: true,
  },
  {
    id: "shake", name: "Cookies & Cream", category: "Drinks", price: 189,
    description: "Chocolate cookie shake with whipped cream & cookie crumble",
    rating: 4.7, veg: true,
  },
  {
    id: "cheesecake", name: "Berry Cheesecake", category: "Desserts", price: 199,
    description: "Eggless baked cheesecake, strawberry sauce & fresh berries",
    rating: 4.8, veg: true,
  },
  combo,
];

export type Cart = Record<string, number>;
export type Order = { id: number; cart: Cart; note: string };
export const lines = (cart: Cart) => menu.filter(dish => cart[dish.id] > 0);
export const total = (cart: Cart) => lines(cart).reduce((sum, dish) => sum + dish.price * cart[dish.id], 0);
export const photo = (dish: Dish) => `/menu/${dish.id}.webp`;
export const tableLabel = (id: number) => "Table " + String(id).padStart(2, "0");
