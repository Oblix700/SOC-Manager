
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from './firebase';

/**
 * This script contains functions to seed the Firestore database with initial data.
 * It's designed to be run from the command line and checks for existing data
 * to avoid creating duplicates.
 *
 * To run, execute `npm run db:seed` in your terminal.
 */

const courseTypesToAdd = [
    { name: 'Kitchen Hand Course', description: 'Basic culinary skills for kitchen assistants.' },
    { name: 'Chef Course', description: 'Advanced culinary training for aspiring chefs.' },
    { name: 'Cook Course', description: 'Intermediate culinary training for cooks.' },
];

const recipeCategoriesToAdd = [
    { name: "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" },
    { name: "Biscuit Dough" },
    { name: "Bread" },
    { name: "Breads" },
    { name: "Cakes" },
    { name: "Cakes and Biscuits" },
    { name: "Cold Desserts" },
    { name: "Cold Dishes" },
    { name: "Cold Presentation" },
    { name: "Dessert" },
    { name: "Dough" },
    { name: "Dressings" },
    { name: "Egg Dishes" },
    { name: "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" },
    { name: "Fish Dishes" },
    { name: "Fruit and Vegetable Dishes" },
    { name: "Fruit and Vegetables" },
    { name: "Hot and Cold Desserts" },
    { name: "Hot and Cold Presentation" },
    { name: "Hot Desserts" },
    { name: "Meat Dishes" },
    { name: "Meat, Poultry, Game and Offal Dishes" },
    { name: "Milk and Dairy" },
    { name: "Non-thermal Methods" },
    { name: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
    { name: "Pastry Dishes" },
    { name: "Pastry Products" },
    { name: "Potato Dishes" },
    { name: "Pulse, Grain (including Rice) and Vegetable Protein Dishes" },
    { name: "Starch" },
    { name: "Stocks, Sauces and Soups" },
];

const recipesToAdd = [
  { recipeNumber: 1, name: "Braised Pork Pie", categoryName: "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" },
  { recipeNumber: 2, name: "Chicken Pie", categoryName: "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" },
  { recipeNumber: 3, name: "Fruit Mince Pie", categoryName: "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" },
  { recipeNumber: 4, name: "Lemon Meringue", categoryName: "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" },
  { recipeNumber: 5, name: "Macaroons (Recipe 1)", categoryName: "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" },
  { recipeNumber: 6, name: "Macaroons (Recipe 2)", categoryName: "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" },
  { recipeNumber: 7, name: "Beef Samoosas", categoryName: "Biscuit Dough" },
  { recipeNumber: 8, name: "Brandy Snaps", categoryName: "Biscuit Dough" },
  { recipeNumber: 9, name: "Ginger Biscuits", categoryName: "Biscuit Dough" },
  { recipeNumber: 10, name: "Piped Biscuits", categoryName: "Biscuit Dough" },
  { recipeNumber: 11, name: "Shortbread Dough", categoryName: "Biscuit Dough" },
  { recipeNumber: 12, name: "Beer Bread", categoryName: "Bread" },
  { recipeNumber: 13, name: "Italian Bread Sticks", categoryName: "Bread" },
  { recipeNumber: 14, name: "Sunflower and Sesame Seed Loaf", categoryName: "Bread" },
  { recipeNumber: 15, name: "Vetkoek", categoryName: "Bread" },
  { recipeNumber: 16, name: "Malay Roti", categoryName: "Breads" },
  { recipeNumber: 17, name: "Tacos", categoryName: "Breads" },
  { recipeNumber: 18, name: "Wraps", categoryName: "Breads" },
  { recipeNumber: 19, name: "Chocolate Espresso and Hazelnut Roulade", categoryName: "Cakes" },
  { recipeNumber: 20, name: "Decorated Rich Fruit Cake", categoryName: "Cakes" },
  { recipeNumber: 21, name: "Gauteau St Honoré", categoryName: "Cakes" },
  { recipeNumber: 22, name: "Marzipan or Almond Paste", categoryName: "Cakes" },
  { recipeNumber: 23, name: "Royal Icing", categoryName: "Cakes" },
  { recipeNumber: 24, name: "St Honoré Cream", categoryName: "Cakes" },
  { recipeNumber: 25, name: "Baked Milktart", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 26, name: "Chocolate Cake", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 27, name: "Chocolate Genoese", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 28, name: "Red Velvet Cake", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 29, name: "Shortbread Biscuits", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 30, name: "Strawberry Torte", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 31, name: "Sugar Syrup", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 32, name: "Swedish Tea Ring", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 33, name: "Baked Swiss Roll", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 34, name: "Basic Butter Cake", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 35, name: "Genoese Sponge", categoryName: "Cakes and Biscuits" },
  { recipeNumber: 36, name: "Bailey’s Ice Cream", categoryName: "Cold Desserts" },
  { recipeNumber: 37, name: "Baked Alaska", categoryName: "Cold Desserts" },
  { recipeNumber: 38, name: "Chocolate Mousse", categoryName: "Cold Desserts" },
  { recipeNumber: 39, name: "Cold Lemon Soufflé", categoryName: "Cold Desserts" },
  { recipeNumber: 40, name: "Pavlova", categoryName: "Cold Desserts" },
  { recipeNumber: 41, name: "Strawberry Cheese Cake", categoryName: "Cold Desserts" },
  { recipeNumber: 42, name: "Aspic Trout", categoryName: "Cold Dishes" },
  { recipeNumber: 43, name: "Braised Spinach and Mushroom Roulade", categoryName: "Cold Dishes" },
  { recipeNumber: 44, name: "Chicken Galantine Coated with White Chaud Froid", categoryName: "Cold Dishes" },
  { recipeNumber: 45, name: "Cold Cucumber Soup", categoryName: "Cold Dishes" },
  { recipeNumber: 46, name: "Cold Vegetable Terrine", categoryName: "Cold Dishes" },
  { recipeNumber: 47, name: "Granita", categoryName: "Cold Dishes" },
  { recipeNumber: 48, name: "Green Fig Preserve (Confit)", categoryName: "Cold Dishes" },
  { recipeNumber: 49, name: "Lemon and Lime Sorbet", categoryName: "Cold Dishes" },
  { recipeNumber: 50, name: "Oak Smoked Chicken Breasts", categoryName: "Cold Dishes" },
  { recipeNumber: 51, name: "Bouchées", categoryName: "Cold Presentation" },
  { recipeNumber: 52, name: "Croissants (Recipe 1)", categoryName: "Cold Presentation" },
  { recipeNumber: 53, name: "Croissants (Recipe 2)", categoryName: "Cold Presentation" },
  { recipeNumber: 54, name: "Curried Shrimp", categoryName: "Cold Presentation" },
  { recipeNumber: 55, name: "Puff Pastry", categoryName: "Cold Presentation" },
  { recipeNumber: 56, name: "Vegetarian Platter", categoryName: "Cold Presentation" },
  { recipeNumber: 57, name: "Baked Apple", categoryName: "Dessert" },
  { recipeNumber: 58, name: "Milk Dumplings (Melkkos)", categoryName: "Dessert" },
  { recipeNumber: 59, name: "Sago Pudding with Butterscotch Sauce", categoryName: "Dessert" },
  { recipeNumber: 60, name: "Trifle", categoryName: "Dessert" },
  { recipeNumber: 61, name: "Bun Dough", categoryName: "Dough" },
  { recipeNumber: 62, name: "Chelsea Buns", categoryName: "Dough" },
  { recipeNumber: 63, name: "Doughnuts", categoryName: "Dough" },
  { recipeNumber: 64, name: "Glaze", categoryName: "Dough" },
  { recipeNumber: 65, name: "Hot Cross Buns", categoryName: "Dough" },
  { recipeNumber: 66, name: "Kneading Dough", categoryName: "Dough" },
  { recipeNumber: 67, name: "Knock-back of Dough", categoryName: "Dough" },
  { recipeNumber: 68, name: "Lamb Satay", categoryName: "Dough" },
  { recipeNumber: 69, name: "Pita Bread", categoryName: "Dough" },
  { recipeNumber: 70, name: "Pizza Dough", categoryName: "Dough" },
  { recipeNumber: 71, name: "Savoury Muffins with Feta Cheese, Onion and Rosemary", categoryName: "Dough" },
  { recipeNumber: 72, name: "Shaping Loaves", categoryName: "Dough" },
  { recipeNumber: 73, name: "Baked Scones", categoryName: "Dough" },
  { recipeNumber: 74, name: "Basic Bread Recipe", categoryName: "Dough" },
  { recipeNumber: 75, name: "Plain White Bread", categoryName: "Dough" },
  { recipeNumber: 76, name: "Tomato and Cucumber Salsa", categoryName: "Dressings" },
  { recipeNumber: 77, name: "Vinaigrette", categoryName: "Dressings" },
  { recipeNumber: 78, name: "Scotch Eggs", categoryName: "Egg Dishes" },
  { recipeNumber: 79, name: "Bobotie", categoryName: "Egg Dishes" },
  { recipeNumber: 80, name: "Cheese Soufflé", categoryName: "Egg Dishes" },
  { recipeNumber: 81, name: "Egg Custard", categoryName: "Egg Dishes" },
  { recipeNumber: 82, name: "Eggs Benedict", categoryName: "Egg Dishes" },
  { recipeNumber: 83, name: "Potato and Baby Marrow Frittata", categoryName: "Egg Dishes" },
  { recipeNumber: 84, name: "Bisqué", categoryName: "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" },
  { recipeNumber: 85, name: "Brochettes de Crevettes", categoryName: "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" },
  { recipeNumber: 86, name: "Fish Brochettes", categoryName: "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" },
  { recipeNumber: 87, name: "Grilled Round Fish", categoryName: "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" },
  { recipeNumber: 88, name: "Homard Au Langouste Thermidor", categoryName: "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" },
  { recipeNumber: 89, name: "Paella", categoryName: "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" },
  { recipeNumber: 90, name: "Deep-fry Calamari/Squid", categoryName: "Fish Dishes" },
  { recipeNumber: 91, name: "Fillet of Hake with White Wine Sauce", categoryName: "Fish Dishes" },
  { recipeNumber: 92, name: "Fish Cakes", categoryName: "Fish Dishes" },
  { recipeNumber: 93, name: "Frying Batter", categoryName: "Fish Dishes" },
  { recipeNumber: 94, name: "Pan Fried Fillets of Lemon Sole with Rosemary Mash and Mushrooms", categoryName: "Fish Dishes" },
  { recipeNumber: 95, name: "Welsh Rarebit", categoryName: "Fish Dishes" },
  { recipeNumber: 96, name: "Lemon Steamed Fish (or Battered Fish)", categoryName: "Fish Dishes" },
  { recipeNumber: 97, name: "Poached Fish", categoryName: "Fish Dishes" },
  { recipeNumber: 98, name: "Apple Crumble", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 99, name: "Beetroot Crisps", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 100, name: "Caramelised Sweet Potato", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 101, name: "Mango Chutney", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 102, name: "Paw-paw Mousse", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 103, name: "Pecan Nut Tart", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 104, name: "Spinach and Feta Quiche", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 105, name: "Upside Down Nectarine Flan", categoryName: "Fruit and Vegetable Dishes" },
  { recipeNumber: 106, name: "Banana Fritters", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 107, name: "Cherry Flan (Using Fresh Cherries)", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 108, name: "Crumbed Button Mushrooms", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 109, name: "French-fried Onions", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 110, name: "Mexican Bean Pot", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 111, name: "Ratatouille", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 112, name: "Roast Pumpkin and Pumpkin Smear (Purée)", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 113, name: "Boiled Jacket Potato", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 114, name: "Braised Cabbage", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 115, name: "Cauliflower Au Gratin", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 116, name: "Fruit Salad (Seasonal)", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 117, name: "Grilled Vegetables", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 118, name: "Pears in Red Wine", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 119, name: "Red Cabbage Cole Slaw", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 120, name: "Roast Potatoes", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 121, name: "Roast Vegetables", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 122, name: "Sauté Onions, Mushrooms and Tomato", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 123, name: "Steamed Vegetables", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 124, name: "Stewed Apple and Pear", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 125, name: "Stir-fry", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 126, name: "Vegetable Briyani", categoryName: "Fruit and Vegetables" },
  { recipeNumber: 127, name: "Chocolate Panna Cotta", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 128, name: "Crème Anglaise", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 129, name: "Crème Brûlée", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 130, name: "Cremé Caramel", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 131, name: "Crêpes Suzette", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 132, name: "Malva Pudding", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 133, name: "Steamed Valencia Pudding", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 134, name: "Sticky Toffee Pudding with Butterscotch Sauce", categoryName: "Hot and Cold Desserts" },
  { recipeNumber: 135, name: "Open Sandwiches", categoryName: "Hot and Cold Presentation" },
  { recipeNumber: 136, name: "Toasted Sandwiches", categoryName: "Hot and Cold Presentation" },
  { recipeNumber: 137, name: "Orange and Chocolate Soufflé", categoryName: "Hot Desserts" },
  { recipeNumber: 138, name: "Beef Olives", categoryName: "Meat Dishes" },
  { recipeNumber: 139, name: "Braised Beef", categoryName: "Meat Dishes" },
  { recipeNumber: 140, name: "Grilled Sirloin Steak with Red Wine Sauce", categoryName: "Meat Dishes" },
  { recipeNumber: 141, name: "Jus Rôti", categoryName: "Meat Dishes" },
  { recipeNumber: 142, name: "Oxtail Haricot", categoryName: "Meat Dishes" },
  { recipeNumber: 143, name: "Pot Roast (Beef)", categoryName: "Meat Dishes" },
  { recipeNumber: 144, name: "Red Wine Sauce", categoryName: "Meat Dishes" },
  { recipeNumber: 145, name: "Roast Leg of Lamb with Jus-rôti", categoryName: "Meat Dishes" },
  { recipeNumber: 146, name: "Spicy Chicken and Vegetable Stir-fry", categoryName: "Meat Dishes" },
  { recipeNumber: 147, name: "Sweet and Sour Pork", categoryName: "Meat Dishes" },
  { recipeNumber: 148, name: "Sweet and Sour Sauce", categoryName: "Meat Dishes" },
  { recipeNumber: 149, name: "Braai Boerewors", categoryName: "Meat Dishes" },
  { recipeNumber: 150, name: "Brown Stew", categoryName: "Meat Dishes" },
  { recipeNumber: 151, name: "Grilled Chicken Quarter", categoryName: "Meat Dishes" },
  { recipeNumber: 152, name: "Grilled Steak", categoryName: "Meat Dishes" },
  { recipeNumber: 153, name: "Roast Chicken", categoryName: "Meat Dishes" },
  { recipeNumber: 154, name: "Chateaubriand", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 155, name: "Chicken Kiev", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 156, name: "Coeurs D’agnau Braisés", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 157, name: "Fillet de Pork au Paprika", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 158, name: "Roast Turkey with Stuffing served with Roast Gravy, Bread Sauce and Cranberry Sauce", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 159, name: "Rognons Sautés Turbigo", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 160, name: "Smoked Beef Carpaccio", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 161, name: "Stuffed Roast Leg of Lamb (Jus rôti) with Yorkshire Pudding", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 162, name: "Venison Potjie", categoryName: "Meat, Poultry, Game and Offal Dishes" },
  { recipeNumber: 163, name: "Fried Egg", categoryName: "Milk and Dairy" },
  { recipeNumber: 164, name: "Omelette", categoryName: "Milk and Dairy" },
  { recipeNumber: 165, name: "Poached Egg", categoryName: "Milk and Dairy" },
  { recipeNumber: 166, name: "Biltong", categoryName: "Non-thermal Methods" },
  { recipeNumber: 167, name: "Brine Saumure", categoryName: "Non-thermal Methods" },
  { recipeNumber: 168, name: "Chicken Liver Paté", categoryName: "Non-thermal Methods" },
  { recipeNumber: 169, name: "Curry Piccalilli", categoryName: "Non-thermal Methods" },
  { recipeNumber: 170, name: "Pickled Beetroot", categoryName: "Non-thermal Methods" },
  { recipeNumber: 171, name: "Pickled Onions", categoryName: "Non-thermal Methods" },
  { recipeNumber: 172, name: "Pickling Vinegar", categoryName: "Non-thermal Methods" },
  { recipeNumber: 173, name: "Pressed Tongue", categoryName: "Non-thermal Methods" },
  { recipeNumber: 174, name: "Salted Rib", categoryName: "Non-thermal Methods" },
  { recipeNumber: 175, name: "Cannelloni Stuffed with Mince, Spinach and Herbs", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 176, name: "Corn Bread", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 177, name: "Gnocchi", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 178, name: "Oatmeal Cookies", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 179, name: "Pumpkin Tortellini with Brown Butter Balsamic Vinegar", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 180, name: "Ravioli with Fish and Mushroom Filling", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 181, name: "Rice Noodles Salad with Duck, Orange and Thai Coconut Dressing", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 182, name: "Thai Coconut Dressing", categoryName: "Pasta and Other Fabricated Farinaceous Starch Dishes" },
  { recipeNumber: 183, name: "Cheese Straws (Recipe 1)", categoryName: "Pastry Dishes" },
  { recipeNumber: 184, name: "Cheese Straws (Recipe 2)", categoryName: "Pastry Dishes" },
  { recipeNumber: 185, name: "Choux Paste", categoryName: "Pastry Dishes" },
  { recipeNumber: 186, name: "Chocolate Sauce", categoryName: "Pastry Products" },
  { recipeNumber: 187, name: "Choux Paste", categoryName: "Pastry Products" },
  { recipeNumber: 188, name: "Profiteroles and Chocolate Sauce", categoryName: "Pastry Products" },
  { recipeNumber: 189, name: "Sausage Rolls", categoryName: "Pastry Products" },
  { recipeNumber: 190, name: "Grilled Potato Bake", categoryName: "Potato Dishes" },
  { recipeNumber: 191, name: "Lancashire Hot Pot", categoryName: "Potato Dishes" },
  { recipeNumber: 192, name: "Lyonnaise Potato", categoryName: "Potato Dishes" },
  { recipeNumber: 193, name: "Potato Baskets", categoryName: "Potato Dishes" },
  { recipeNumber: 194, name: "Potato Duchess", categoryName: "Potato Dishes" },
  { recipeNumber: 195, name: "Grilled Polenta", categoryName: "Pulse, Grain (including Rice) and Vegetable Protein Dishes" },
  { recipeNumber: 196, name: "Soya Chilli Con Carne", categoryName: "Pulse, Grain (including Rice) and Vegetable Protein Dishes" },
  { recipeNumber: 197, name: "Vegetable Moulds (Mousse)", categoryName: "Pulse, Grain (including Rice) and Vegetable Protein Dishes" },
  { recipeNumber: 198, name: "Warm Tofu and Asparagus Salad", categoryName: "Pulse, Grain (including Rice) and Vegetable Protein Dishes" },
  { recipeNumber: 199, name: "Béchamel (Reduced Fat)", categoryName: "Starch" },
  { recipeNumber: 200, name: "Beef Lasagne", categoryName: "Starch" },
  { recipeNumber: 201, name: "Couscous with Chorizo Sausage and Chicken", categoryName: "Starch" },
  { recipeNumber: 202, name: "Fish Kedgeree", categoryName: "Starch" },
  { recipeNumber: 203, name: "Fresh Egg Pasta Dough", categoryName: "Starch" },
  { recipeNumber: 204, name: "Fried Rice", categoryName: "Starch" },
  { recipeNumber: 205, name: "Lentil and Cider Loaf", categoryName: "Starch" },
  { recipeNumber: 206, name: "Linguine Alfredo", categoryName: "Starch" },
  { recipeNumber: 207, name: "Meatless Shepherds Pie", categoryName: "Starch" },
  { recipeNumber: 208, name: "Polenta and Vegetable Terrine", categoryName: "Starch" },
  { recipeNumber: 209, name: "Potato Croquette", categoryName: "Starch" },
  { recipeNumber: 210, name: "Risotto", categoryName: "Starch" },
  { recipeNumber: 211, name: "Stuffed Aubergine", categoryName: "Starch" },
  { recipeNumber: 212, name: "‘Krummel’ Pap (Putu Pap)", categoryName: "Starch" },
  { recipeNumber: 213, name: "Cottage Pie", categoryName: "Starch" },
  { recipeNumber: 214, name: "Indian Style Yellow Rice", categoryName: "Starch" },
  { recipeNumber: 215, name: "Macaroni and Cheese", categoryName: "Starch" },
  { recipeNumber: 216, name: "Pap", categoryName: "Starch" },
  { recipeNumber: 217, name: "South African Yellow Rice", categoryName: "Starch" },
  { recipeNumber: 218, name: "Three Bean Salad", categoryName: "Starch" },
  { recipeNumber: 219, name: "Béaranaise Sauce", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 220, name: "Blonde Stock", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 221, name: "Brown Stock", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 222, name: "Chasseur Sauce", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 223, name: "Gravel and Dust (Dessert)", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 224, name: "Gravel and Dust (Savoury)", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 225, name: "Balsamic Reduction", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 226, name: "Blonde Stock", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 227, name: "Brown Stock", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 228, name: "Chicken Broth", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 229, name: "Cream of Asparagus Soup", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 230, name: "Cream of Mushroom Soup", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 231, name: "Mayonnaise Sauce", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 232, name: "Minestrone Soup", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 233, name: "Potage Saint Gemain", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 234, name: "Roast Gravy (Jus Rôti)", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 235, name: "Thickened Gravy (Jus-lié)", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 236, name: "Béchamel", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 237, name: "Blonde Stock", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 238, name: "Brown Stock", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 239, name: "Parsley Butter", categoryName: "Stocks, Sauces and Soups" },
  { recipeNumber: 240, name: "Roasted Butternut Squash Soup", categoryName: "Stocks, Sauces and Soups" },
];


/**
 * Seeds course types into the 'course-types' collection.
 * It checks for existing course types by name (case-insensitive) to prevent duplicates.
 */
async function seedCourseTypes() {
    const courseTypesCollection = collection(db, 'course-types');
    const snapshot = await getDocs(courseTypesCollection);
    const existingCourseTypes = snapshot.docs.map(doc => doc.data().name.toLowerCase());

    console.log('Seeding course types...');

    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.includes(courseType.name.toLowerCase())) {
            try {
                await addDoc(courseTypesCollection, courseType);
                console.log(`Added course type: "${courseType.name}"`);
            } catch (error) {
                console.error(`Error adding course type "${courseType.name}":`, error);
            }
        } else {
            console.log(`Course type "${courseType.name}" already exists. Skipping.`);
        }
    }
    console.log('Course type seeding complete.');
}

/**
 * Seeds recipe categories into the 'recipe-categories' collection.
 * It checks for existing categories by name (case-insensitive) to prevent duplicates.
 */
async function seedRecipeCategories() {
    const recipeCategoriesCollection = collection(db, 'recipe-categories');
    const snapshot = await getDocs(recipeCategoriesCollection);
    const existingCategories = snapshot.docs.map(doc => doc.data().name.toLowerCase());

    console.log('Seeding recipe categories...');
    for (const category of recipeCategoriesToAdd) {
        const categoryName = category.name.trim();
        if (!existingCategories.includes(categoryName.toLowerCase())) {
            try {
                await addDoc(recipeCategoriesCollection, { name: categoryName });
                console.log(`Added recipe category: "${categoryName}"`);
                existingCategories.push(categoryName.toLowerCase()); // Add to list to prevent re-adding in same run
            } catch (error) {
                console.error(`Error adding recipe category "${categoryName}":`, error);
            }
        } else {
            console.log(`Recipe category "${categoryName}" already exists. Skipping.`);
        }
    }
    console.log('Recipe category seeding complete.');
}

/**
 * Seeds recipes into the 'recipes' collection.
 * It checks for existing recipes by recipe number to prevent duplicates and links
 * them to the appropriate category.
 */
async function seedRecipes() {
    const recipesCollection = collection(db, 'recipes');
    const categoriesCollection = collection(db, 'recipe-categories');

    console.log('Seeding recipes...');

    for (const recipe of recipesToAdd) {
        const recipeName = recipe.name.trim();
        const recipeNumber = recipe.recipeNumber;
        const categoryName = recipe.categoryName.trim();

        // Check if recipe already exists by number
        const recipeQuery = query(recipesCollection, where('recipeNumber', '==', recipeNumber));
        const recipeSnapshot = await getDocs(recipeQuery);

        if (recipeSnapshot.empty) {
            // Find the category to link
            const categoryQuery = query(categoriesCollection, where('name', '==', categoryName));
            const categorySnapshot = await getDocs(categoryQuery);

            if (!categorySnapshot.empty) {
                const categoryDoc = categorySnapshot.docs[0];
                const categoryData = { id: categoryDoc.id, name: categoryDoc.data().name };

                const newRecipe = {
                    recipeNumber: recipeNumber,
                    name: recipeName,
                    description: `A delicious recipe for ${recipeName}. Method and other details to follow.`,
                    category: categoryData,
                    ingredients: [],
                    courseIds: [],
                    method: [],
                    notes: []
                };

                try {
                    await addDoc(recipesCollection, newRecipe);
                    console.log(`Added recipe #${recipeNumber}: "${recipeName}"`);
                } catch (error) {
                    console.error(`Error adding recipe "${recipeName}":`, error);
                }
            } else {
                console.log(`Category "${categoryName}" not found for recipe "${recipeName}". Skipping.`);
            }
        } else {
            console.log(`Recipe #${recipeNumber} "${recipeName}" already exists. Skipping.`);
        }
    }
    console.log('Recipe seeding complete.');
}

/**
 * Main function to run all seeding operations in sequence.
 */
async function seedAll() {
    await seedCourseTypes();
    await seedRecipeCategories();
    await seedRecipes();
}

seedAll().then(() => {
    console.log('All seeding complete. You can now start the application.');
    process.exit(0);
}).catch(error => {
    console.error('An error occurred during seeding:', error);
    process.exit(1);
});
