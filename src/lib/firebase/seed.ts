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
    { name: "Bakery" },
    { name: "Breads" },
    { name: "Biscuits" },
    { name: "Cakes" },
    { name: "Cakes & Biscuits" },
    { name: "Cold Desserts" },
    { name: "Cold Dishes" },
    { name: "Cold Presentation" },
    { name: "Desserts" },
    { name: "Dough" },
    { name: "Dressings" },
    { name: "Egg Dishes" },
    { name: "Farinaceous" },
    { name: "Fish" },
    { name: "Fish Dishes" },
    { name: "Fruit" },
    { name: "Hot and Cold Desserts" },
    { name: "Hot Desserts" },
    { name: "Meal Dishes" },
    { name: "Meat Dishes" },
    { name: "Meat, Poultry" },
    { name: "Milk and Egg Dishes" },
    { name: "Non-thom" },
    { name: "Pasta and Rice" },
    { name: "Pastries" },
    { name: "Pastry Dishes" },
    { name: "Pastry Prep" },
    { name: "Pastry, Tarts & Pies" },
    { name: "Potato Dishes" },
    { name: "Poultry" },
    { name: "Poultry and Game" },
    { name: "Preservation" },
    { name: "Preserves" },
    { name: "Pulse, Grains" },
    { name: "Sauces" },
    { name: "Shellfish" },
    { name: "Soups" },
    { name: "Starch" },
    { name: "Starch Dishes" },
    { name: "Stocks and Soups" },
    { name: "Vegetable Garnishes" },
];

const recipesToAdd = [
  { recipeNumber: 1, name: "Custard Pie", categoryName: "Pastry, Tarts & Pies" },
  { recipeNumber: 2, name: "Lemon Pie", categoryName: "Pastry, Tarts & Pies" },
  { recipeNumber: 3, name: "Pumpkin Pie", categoryName: "Pastry, Tarts & Pies" },
  { recipeNumber: 4, name: "Lemon Meringue", categoryName: "Pastry, Tarts & Pies" },
  { recipeNumber: 5, name: "Pineapple Meringue I", categoryName: "Pastry, Tarts & Pies" },
  { recipeNumber: 6, name: "Pineapple Meringue II", categoryName: "Pastry, Tarts & Pies" },
  { recipeNumber: 7, name: "Meat Samoosas", categoryName: "Pastry Prep" },
  { recipeNumber: 8, name: "Pizza", categoryName: "Dough" },
  { recipeNumber: 9, name: "Puff Pastry", categoryName: "Pastries" },
  { recipeNumber: 10, name: "Scones", categoryName: "Dough" },
  { recipeNumber: 11, name: "Short Crust", categoryName: "Dough" },
  { recipeNumber: 12, name: "Puri Bread", categoryName: "Breads" },
  { recipeNumber: 13, name: "Indian Thread Bread", categoryName: "Breads" },
  { recipeNumber: 14, name: "Puri", categoryName: "Breads" },
  { recipeNumber: 15, name: "Muffins", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 16, name: "Vetkoek", categoryName: "Dough" },
  { recipeNumber: 17, name: "Chocolate Raspberry and Hazelnut Roulade", categoryName: "Desserts" },
  { recipeNumber: 18, name: "Chocolate Nut - Fruit Cake", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 19, name: "Madeiras", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 20, name: "Mosbolletjies", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 21, name: "Rusks", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 22, name: "Chocolate Cake", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 23, name: "Chocolate Mousse", categoryName: "Desserts" },
  { recipeNumber: 24, name: "Red Velvet Cake", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 25, name: "Spiced Bread Biscuits", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 26, name: "Strawberry Torte", categoryName: "Desserts" },
  { recipeNumber: 27, name: "Sugar Syrup", categoryName: "Sauces" },
  { recipeNumber: 28, name: "Swedish Tea Ring", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 29, name: "Basic Lemon Icing", categoryName: "Sauces" },
  { recipeNumber: 30, name: "Kiwi Coffee Cake", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 31, name: "Kiwi Tart", categoryName: "Desserts" },
  { recipeNumber: 32, name: "Black Ice Cream", categoryName: "Desserts" },
  { recipeNumber: 33, name: "Cheese Straws", categoryName: "Pastries" },
  { recipeNumber: 34, name: "Chocolate Whipped Cream", categoryName: "Desserts" },
  { recipeNumber: 35, name: "Biscotti", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 36, name: "Dundee Cake", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 37, name: "Ice Cream Custard", categoryName: "Desserts" },
  { recipeNumber: 38, name: "Sponge Cake", categoryName: "Cakes & Biscuits" },
  { recipeNumber: 39, name: "Chocolate Mousse", categoryName: "Cold Desserts" },
  { recipeNumber: 40, name: "Bavarian vanilla", categoryName: "Cold Desserts" },
  { recipeNumber: 41, name: "Jelly", categoryName: "Cold Desserts" },
  { recipeNumber: 42, name: "Strawberry Cheese Cake", categoryName: "Cold Desserts" },
  { recipeNumber: 43, name: "Trifle", categoryName: "Cold Desserts" },
  { recipeNumber: 44, name: "Smooth Garnishes and Work", categoryName: "Cold Dishes" },
  { recipeNumber: 45, name: "Russian Salad on Cucumber Boat", categoryName: "Cold Dishes" },
  { recipeNumber: 46, name: "Tuna Salad on Pineapple Boat", categoryName: "Cold Dishes" },
  { recipeNumber: 47, name: "Egg Mayonnaise", categoryName: "Cold Dishes" },
  { recipeNumber: 48, name: "Fish Mousse", categoryName: "Cold Dishes" },
  { recipeNumber: 49, name: "Cold Vegetable Terrine", categoryName: "Cold Dishes" },
  { recipeNumber: 50, name: "Aspic", categoryName: "Cold Dishes" },
  { recipeNumber: 51, name: "Chicken and Liver Paté", categoryName: "Cold Dishes" },
  { recipeNumber: 52, name: "Fish Paté", categoryName: "Cold Dishes" },
  { recipeNumber: 53, name: "Cucumber Mousse", categoryName: "Cold Dishes" },
  { recipeNumber: 54, name: "Tomato Mousse", categoryName: "Cold Dishes" },
  { recipeNumber: 55, name: "Smoked Salmon Cornets with Horseradish Cream", categoryName: "Cold Presentation" },
  { recipeNumber: 56, name: "Smoked Snoek Paté", categoryName: "Cold Presentation" },
  { recipeNumber: 57, name: "Smoked Chicken Salad", categoryName: "Cold Presentation" },
  { recipeNumber: 58, name: "Galantine of Chicken", categoryName: "Cold Presentation" },
  { recipeNumber: 59, name: "Ballotine", categoryName: "Cold Presentation" },
  { recipeNumber: 60, name: "Salami Cornet", categoryName: "Cold Presentation" },
  { recipeNumber: 61, name: "Platter for Show", categoryName: "Cold Presentation" },
  { recipeNumber: 62, name: "Apple Crumble with Traditional Sauce", categoryName: "Hot Desserts" },
  { recipeNumber: 63, name: "Cape Brandy Pudding with Brandy Sauce", categoryName: "Hot Desserts" },
  { recipeNumber: 64, name: "Cottage Pudding with Apricot Sauce", categoryName: "Hot Desserts" },
  { recipeNumber: 65, name: "Malva Pudding with Toffee Sauce", categoryName: "Hot Desserts" },
  { recipeNumber: 66, name: "Sago Pudding", categoryName: "Hot Desserts" },
  { recipeNumber: 67, name: "Soufflé", categoryName: "Hot Desserts" },
  { recipeNumber: 68, name: "Steamed Ginger Pudding with Syrup Sauce", categoryName: "Hot Desserts" },
  { recipeNumber: 69, name: "Crepes Suzette", categoryName: "Hot Desserts" },
  { recipeNumber: 70, name: "Queen's Pudding", categoryName: "Hot Desserts" },
  { recipeNumber: 71, name: "Omelette Soufflé", categoryName: "Hot Desserts" },
  { recipeNumber: 72, name: "Frying Doughnuts", categoryName: "Dough" },
  { recipeNumber: 73, name: "Boiling Eggs", categoryName: "Egg Dishes" },
  { recipeNumber: 74, name: "Frying Eggs", categoryName: "Egg Dishes" },
  { recipeNumber: 75, name: "Poaching Eggs", categoryName: "Egg Dishes" },
  { recipeNumber: 76, name: "Poaching Eggs in the shell", categoryName: "Egg Dishes" },
  { recipeNumber: 77, name: "Scrambled Eggs", categoryName: "Egg Dishes" },
  { recipeNumber: 78, name: "Basic Omelette", categoryName: "Egg Dishes" },
  { recipeNumber: 79, name: "Pasta", categoryName: "Farinaceous" },
  { recipeNumber: 80, name: "Gnocchi", categoryName: "Farinaceous" },
  { recipeNumber: 81, name: "Noodles", categoryName: "Farinaceous" },
  { recipeNumber: 82, name: "Polenta", categoryName: "Farinaceous" },
  { recipeNumber: 83, name: "Rice", categoryName: "Farinaceous" },
  { recipeNumber: 84, name: "Samp", categoryName: "Farinaceous" },
  { recipeNumber: 85, name: "Fish and Chips", categoryName: "Fish Dishes" },
  { recipeNumber: 86, name: "Braised Fish", categoryName: "Fish Dishes" },
  { recipeNumber: 87, name: "Duglere", categoryName: "Fish Dishes" },
  { recipeNumber: 88, name: "Fish Mornay", categoryName: "Fish Dishes" },
  { recipeNumber: 89, "name": "Fried Fish, Lemon, Parsley and Brown Butter", "categoryName": "Fish Dishes" },
  { recipeNumber: 90, name: "Grilled Fish", categoryName: "Fish Dishes" },
  { recipeNumber: 91, name: "Steamed Fish", categoryName: "Fish Dishes" },
  { recipeNumber: 92, name: "Fish Orly", categoryName: "Fish Dishes" },
  { recipeNumber: 93, name: "Angels on horseback", categoryName: "Fish Dishes" },
  { recipeNumber: 94, name: "Devils on horseback", categoryName: "Fish Dishes" },
  { recipeNumber: 95, name: "Poached Fish with Egg Sauce", categoryName: "Fish Dishes" },
  { recipeNumber: 96, name: "Pickled Fish", categoryName: "Fish Dishes" },
  { recipeNumber: 97, "name": "Stewed Fruit Fresh", "categoryName": "Fruit" },
  { recipeNumber: 98, "name": "Stewed Fruit Dried", "categoryName": "Fruit" },
  { recipeNumber: 99, "name": "Fruit Fritters", "categoryName": "Fruit" },
  { recipeNumber: 100, "name": "Fruit Salad", "categoryName": "Fruit" },
  { recipeNumber: 101, "name": "Fruit Fool", "categoryName": "Fruit" },
  { recipeNumber: 102, "name": "Butternut Soup", "categoryName": "Soups" },
  { recipeNumber: 103, "name": "Cauliflower Soup", "categoryName": "Soups" },
  { recipeNumber: 104, "name": "Chicken and Noodle Soup", "categoryName": "Soups" },
  { recipeNumber: 105, "name": "Consommé Brunoise", "categoryName": "Soups" },
  { recipeNumber: 106, "name": "Consommé Celestine", "categoryName": "Soups" },
  { recipeNumber: 107, "name": "Consommé Paysanne", "categoryName": "Soups" },
  { recipeNumber: 108, "name": "Cream of Mushroom Soup", "categoryName": "Soups" },
  { recipeNumber: 109, "name": "Cream of Tomato Soup", "categoryName": "Soups" },
  { recipeNumber: 110, "name": "Minestrone Soup", "categoryName": "Soups" },
  { recipeNumber: 111, "name": "Potato and Leek Soup", "categoryName": "Soups" },
  { recipeNumber: 112, "name": "Pumpkin Soup", "categoryName": "Soups" },
  { recipeNumber: 113, "name": "Scotch Broth", "categoryName": "Soups" },
  { recipeNumber: 114, "name": "Split Pea and Ham Hock Soup", "categoryName": "Soups" },
  { recipeNumber: 115, "name": "Croutons", "categoryName": "Soups" },
  { recipeNumber: 116, "name": "Chicken Broth with Julienne Vegetables", "categoryName": "Soups" },
  { recipeNumber: 117, "name": "Lentil Soup", "categoryName": "Soups" },
  { recipeNumber: 118, "name": "Seafood Chowder", "categoryName": "Soups" },
  { recipeNumber: 119, "name": "Béchamel Sauce", "categoryName": "Sauces" },
  { recipeNumber: 120, "name": "Hollandaise Sauce", "categoryName": "Sauces" },
  { recipeNumber: 121, "name": "Mayonnaise Sauce", "categoryName": "Sauces" },
  { recipeNumber: 122, "name": "Tomato Sauce", "categoryName": "Sauces" },
  { recipeNumber: 123, "name": "Velouté Sauce", "categoryName": "Sauces" },
  { recipeNumber: 124, "name": "Apple Sauce", "categoryName": "Sauces" },
  { recipeNumber: 125, "name": "Bread Sauce", "categoryName": "Sauces" },
  { recipeNumber: 126, "name": "Cranberry Sauce", "categoryName": "Sauces" },
  { recipeNumber: 127, "name": "Curry Sauce", "categoryName": "Sauces" },
  { recipeNumber: 128, "name": "Mint Sauce", "categoryName": "Sauces" },
  { recipeNumber: 129, "name": "Mushroom Sauce", "categoryName": "Sauces" },
  { recipeNumber: 130, "name": "Mustard Sauce", "categoryName": "Sauces" },
  { recipeNumber: 131, "name": "Onion Sauce", "categoryName": "Sauces" },
  { recipeNumber: 132, "name": "Parsley Sauce", "categoryName": "Sauces" },
  { recipeNumber: 133, "name": "Pepper Sauce", "categoryName": "Sauces" },
  { recipeNumber: 134, "name": "Sweet and Sour Sauce", "categoryName": "Sauces" },
  { recipeNumber: 135, "name": "Brown Stock", "categoryName": "Stocks and Soups" },
  { recipeNumber: 136, "name": "White Stock", "categoryName": "Stocks and Soups" },
  { recipeNumber: 137, "name": "Vegetable Stock", "categoryName": "Stocks and Soups" },
  { recipeNumber: 138, "name": "Fish Stock", "categoryName": "Stocks and Soups" },
  { recipeNumber: 139, "name": "Court Bouillon", "categoryName": "Stocks and Soups" },
  { recipeNumber: 140, "name": "Bouquet Garni", "categoryName": "Stocks and Soups" },
  { recipeNumber: 141, "name": "Sachet", "categoryName": "Stocks and Soups" },
  { recipeNumber: 142, "name": "Brown Roux", "categoryName": "Stocks and Soups" },
  { recipeNumber: 143, "name": "Blond Roux", "categoryName": "Stocks and Soups" },
  { recipeNumber: 144, "name": "White Roux", "categoryName": "Stocks and Soups" },
  { recipeNumber: 145, "name": "Fumet", "categoryName": "Stocks and Soups" },
  { recipeNumber: 146, "name": "Glaze", "categoryName": "Stocks and Soups" },
  { recipeNumber: 147, "name": "Beef Steak and Kidney Pie", "categoryName": "Meat Dishes" },
  { recipeNumber: 148, "name": "Bobotie", "categoryName": "Meat Dishes" },
  { recipeNumber: 149, "name": "Brown Lamb Stew", "categoryName": "Meat Dishes" },
  { recipeNumber: 150, "name": "Cottage Pie", "categoryName": "Meat Dishes" },
  { recipeNumber: 151, "name": "Curried Tripe and Onions", "categoryName": "Meat Dishes" },
  { recipeNumber: 152, "name": "Denning Vleis", "categoryName": "Meat Dishes" },
  { recipeNumber: 153, "name": "Frikkadels", "categoryName": "Meat Dishes" },
  { recipeNumber: 154, "name": "Meat Loaf", "categoryName": "Meat Dishes" },
  { recipeNumber: 155, "name": "Roast Leg of Lamb", "categoryName": "Meat Dishes" },
  { recipeNumber: 156, "name": "Roast Beef", "categoryName": "Meat Dishes" },
  { recipeNumber: 157, "name": "Roast Pork and Crackling", "categoryName": "Meat Dishes" },
  { recipeNumber: 158, "name": "Savoury Mince", "categoryName": "Meat Dishes" },
  { recipeNumber: 159, "name": "Shepherds Pie", "categoryName": "Meat Dishes" },
  { recipeNumber: 160, "name": "Spaghetti Bolognaise", "categoryName": "Meat Dishes" },
  { recipeNumber: 161, "name": "Sweet and Sour Pork", "categoryName": "Meat Dishes" },
  { recipeNumber: 162, "name": "Tomato Bredie", "categoryName": "Meat Dishes" },
  { recipeNumber: 163, "name": "Oxtail", "categoryName": "Meat Dishes" },
  { recipeNumber: 164, "name": "Green Bean and Vegetable Mix-up", "categoryName": "Meal Dishes" },
  { recipeNumber: 165, "name": "Pumpkin and Potato Bake", "categoryName": "Meal Dishes" },
  { recipeNumber: 166, "name": "Paptert", "categoryName": "Meal Dishes" },
  { recipeNumber: 167, "name": "Snoek Smoor", "categoryName": "Meal Dishes" },
  { recipeNumber: 168, "name": "Potato Samosas", "categoryName": "Meal Dishes" },
  { recipeNumber: 169, "name": "Sweet Rice", "categoryName": "Meal Dishes" },
  { recipeNumber: 170, "name": "Sweet Corn Quality", "categoryName": "Meal Dishes" },
  { recipeNumber: 171, "name": "Samp and Beans", "categoryName": "Meal Dishes" },
  { recipeNumber: 172, "name": "Chicken Chow Mein", "categoryName": "Meal Dishes" },
  { recipeNumber: 173, "name": "Stuffed chicken", "categoryName": "Meal Dishes" },
  { recipeNumber: 174, name: "Chicken Curry", categoryName: "Poultry and Game" },
  { recipeNumber: 175, name: "Chicken a la King", categoryName: "Poultry and Game" },
  { recipeNumber: 176, name: "Chicken Pie", categoryName: "Poultry and Game" },
  { recipeNumber: 177, name: "Coq au Vin", categoryName: "Poultry and Game" },
  { recipeNumber: 178, name: "Roast Chicken with stuffing", categoryName: "Poultry and Game" },
  { recipeNumber: 179, name: "Roast Turkey with Stuffing served with Bread Sauce, Roast Potatoes and Cranberry Sauce", categoryName: "Poultry and Game" },
  { recipeNumber: 180, name: "Wiener Schnitzel", categoryName: "Meat Dishes" },
  { recipeNumber: 181, name: "Hungarian Goulash", categoryName: "Meat Dishes" },
  { recipeNumber: 182, name: "Veal Cordon Bleu", categoryName: "Meat Dishes" },
  { recipeNumber: 183, name: "Roast Leg of Lamb (Gas)", categoryName: "Meat Dishes" },
  { recipeNumber: 184, name: "Roast Leg of Lamb (Combi with Steamed Pudding)", categoryName: "Meat Dishes" },
  { recipeNumber: 185, name: "Persian Eggs", categoryName: "Egg Dishes" },
  { recipeNumber: 186, name: "Prut Peg", categoryName: "Egg Dishes" },
  { recipeNumber: 187, name: "Trinchado", categoryName: "Non-thom" },
  { recipeNumber: 188, name: "Poached Egg", categoryName: "Egg Dishes" },
  { recipeNumber: 189, name: "Filing", categoryName: "Pastry Prep" },
  { recipeNumber: 190, name: "Panne", categoryName: "Non-thom" },
  { recipeNumber: 191, name: "Caramel Sauce", categoryName: "Sauces" },
  { recipeNumber: 192, name: "Apricot Sauce", categoryName: "Sauces" },
  { recipeNumber: 193, name: "Curry Paseda", categoryName: "Sauces" },
  { recipeNumber: 194, name: "Toffee Apple", categoryName: "Desserts" },
  { recipeNumber: 195, name: "Brandy Sauce", categoryName: "Sauces" },
  { recipeNumber: 196, name: "Pancake Tongue", categoryName: "Breads" },
  { recipeNumber: 197, name: "Boiled rice", categoryName: "Pasta and Rice" },
  { recipeNumber: 198, name: "Creamed Rice with butter lettuce, Spinach and herbs", categoryName: "Pasta and Rice" },
  { recipeNumber: 199, name: "Lasagne", categoryName: "Pasta and Rice" },
  { recipeNumber: 200, name: "Ravioli", categoryName: "Pasta and Rice" },
  { recipeNumber: 201, name: "Savoury Rice", categoryName: "Pasta and Rice" },
  { recipeNumber: 202, name: "Tagliatelle Carbonara", categoryName: "Pasta and Rice" },
  { recipeNumber: 203, name: "Risotto", categoryName: "Pasta and Rice" },
  { recipeNumber: 204, name: "Potato Croquettes", categoryName: "Potato Dishes" },
  { recipeNumber: 205, name: "Potato Fritters with Creamy Potato Natural Vinegar", categoryName: "Potato Dishes" },
  { recipeNumber: 206, name: "Roast Potatoes", categoryName: "Potato Dishes" },
  { recipeNumber: 207, name: "Sauté Potatoes", categoryName: "Potato Dishes" },
  { recipeNumber: 208, name: "Mashed Potatoes", categoryName: "Potato Dishes" },
  { recipeNumber: 209, name: "Rissole with Fish and Mushroom Filling", categoryName: "Potato Dishes" },
  { recipeNumber: 210, name: "Hot Vegetable Salad with Basil, Orange and Toasted Coconut Dressing", categoryName: "Vegetable Garnishes" },
  { recipeNumber: 211, name: "Creamy Dressing", categoryName: "Dressings" },
  { recipeNumber: 212, name: "French Dressing 1", categoryName: "Dressings" },
  { recipeNumber: 213, name: "French Dressing 2", categoryName: "Dressings" },
  { recipeNumber: 214, name: "Lemon Dressing", categoryName: "Dressings" },
  { recipeNumber: 215, name: "Vinaigrette", categoryName: "Dressings" },
  { recipeNumber: 216, name: "Lemon Mayonnaise", categoryName: "Dressings" },
  { recipeNumber: 217, name: "Sweet and Sour Dressing", categoryName: "Dressings" },
  { recipeNumber: 218, name: "Basic Butter Icing", categoryName: "Pastry Dishes" },
  { recipeNumber: 219, name: "Brandy Snaps", categoryName: "Pastry Dishes" },
  { recipeNumber: 220, name: "Choux Paste", categoryName: "Pastry Dishes" },
  { recipeNumber: 221, name: "Cream Horns", categoryName: "Pastry Dishes" },
  { recipeNumber: 222, name: "Croquembouche", categoryName: "Pastry Dishes" },
  { recipeNumber: 223, name: "Eclairs", categoryName: "Pastry Dishes" },
  { recipeNumber: 224, name: "Melting Moments", categoryName: "Pastry Dishes" },
  { recipeNumber: 225, name: "Meringues", categoryName: "Pastry Dishes" },
  { recipeNumber: 226, name: "Petit Fours", categoryName: "Pastry Dishes" },
  { recipeNumber: 227, name: "Profiteroles with Hot Chocolate Sauce", categoryName: "Pastry Dishes" },
  { recipeNumber: 228, name: "Vanilla Slices", categoryName: "Pastry Dishes" },
  { recipeNumber: 229, name: "Vol-au-vents", categoryName: "Pastry Dishes" },
  { recipeNumber: 230, name: "St Honoré Gateaux", categoryName: "Pastry Dishes" },
  { recipeNumber: 231, name: "Cream of Mushroom Soup", categoryName: "Stocks and Soups" },
  { recipeNumber: 232, name: "Vichyssoise", categoryName: "Stocks and Soups" },
  { recipeNumber: 233, name: "Espagnole Sauce", categoryName: "Sauces" },
  { recipeNumber: 234, name: "Jus-lie", categoryName: "Sauces" },
  { recipeNumber: 235, name: "Jus-Roti", categoryName: "Sauces" },
  { recipeNumber: 236, name: "Demi-Glace", categoryName: "Sauces" },
  { recipeNumber: 237, name: "Chasseur Sauce", categoryName: "Sauces" },
  { recipeNumber: 238, name: "Mushroom Sauce", categoryName: "Sauces" },
  { recipeNumber: 239, name: "Diable Sauce", categoryName: "Sauces" },
  { recipeNumber: 240, name: "Piquant Sauce", categoryName: "Sauces" },
  { recipeNumber: 241, name: "Robert Sauce", categoryName: "Sauces" },
  { recipeNumber: 242, name: "Lyonnaise Sauce", categoryName: "Sauces" },
  { recipeNumber: 243, name: "Madeira Sauce", categoryName: "Sauces" },
  { recipeNumber: 244, name: "Port Wine Sauce", categoryName: "Sauces" },
  { recipeNumber: 245, name: "Poivrade Sauce", categoryName: "Sauces" },
  { recipeNumber: 246, name: "Romaine Sauce", categoryName: "Sauces" },
  { recipeNumber: 247, name: "Bordelaise Sauce", categoryName: "Sauces" },
  { recipeNumber: 248, name: "Chateaubriand Sauce", categoryName: "Sauces" },
  { recipeNumber: 249, name: "Sauce Foyot", categoryName: "Sauces" },
  { recipeNumber: 250, name: "Sauce Choron", categoryName: "Sauces" },
  { recipeNumber: 251, name: "Sauce Valois", categoryName: "Sauces" },
  { recipeNumber: 252, name: "Sauce Bearnaise", categoryName: "Sauces" },
  { recipeNumber: 253, name: "Mousseline Sauce", categoryName: "Sauces" },
  { recipeNumber: 254, name: "Mustard Sauce", categoryName: "Sauces" },
  { recipeNumber: 255, name: "Sauce Maltaise", categoryName: "Sauces" },
  { recipeNumber: 256, name: "Tartare Sauce", categoryName: "Sauces" },
  { recipeNumber: 257, name: "Andalouse Sauce", categoryName: "Sauces" },
  { recipeNumber: 258, name: "Cocktail Sauce", categoryName: "Sauces" },
  { recipeNumber: 259, name: "Chantilly Sauce", categoryName: "Sauces" },
  { recipeNumber: 260, name: "Gribiche Sauce", categoryName: "Sauces" },
  { recipeNumber: 261, name: "Remoulade Sauce", categoryName: "Sauces" },
  { recipeNumber: 262, name: "Verte Sauce", categoryName: "Sauces" },
  { recipeNumber: 263, "name": "Vincent Sauce", "categoryName": "Sauces" },
  { recipeNumber: 264, "name": "Cream Sauce", "categoryName": "Sauces" },
  { recipeNumber: 265, "name": "Mornay Sauce", "categoryName": "Sauces" },
  { recipeNumber: 266, "name": "Cheddar Cheese Sauce", "categoryName": "Sauces" },
  { recipeNumber: 267, "name": "Soubise Sauce", "categoryName": "Sauces" },
  { recipeNumber: 268, "name": "Nantua Sauce", "categoryName": "Sauces" },
  { recipeNumber: 269, "name": "Mustard Sauce", "categoryName": "Sauces" },
  { recipeNumber: 270, "name": "Horseradish Sauce", "categoryName": "Sauces" },
  { recipeNumber: 271, "name": "Portuguese Sauce", "categoryName": "Sauces" },
  { recipeNumber: 272, "name": "Sauce Milanaise", "categoryName": "Sauces" },
  { recipeNumber: 273, "name": "Barbecue Sauce", "categoryName": "Sauces" },
  { recipeNumber: 274, "name": "Bercy Sauce", "categoryName": "Sauces" },
  { recipeNumber: 275, "name": "Creole Sauce", "categoryName": "Sauces" },
  { recipeNumber: 276, "name": "Allemande Sauce", "categoryName": "Sauces" },
  { recipeNumber: 277, "name": "Supreme Sauce", "categoryName": "Sauces" },
  { recipeNumber: 278, "name": "Poulette Sauce", "categoryName": "Sauces" },
  { recipeNumber: 279, "name": "Aurora Sauce", "categoryName": "Sauces" },
  { recipeNumber: 280, "name": "Hungarian Sauce", "categoryName": "Sauces" },
  { recipeNumber: 281, "name": "Ivory Sauce", "categoryName": "Sauces" },
  { recipeNumber: 282, "name": "Curry Sauce", "categoryName": "Sauces" },
  { recipeNumber: 283, "name": "Mushroom Sauce", "categoryName": "Sauces" },
  { recipeNumber: 284, "name": "Normandy Sauce", "categoryName": "Sauces" },
  { recipeNumber: 285, "name": "White Wine Sauce", "categoryName": "Sauces" },
  { recipeNumber: 286, "name": "Bercy Sauce", "categoryName": "Sauces" },
  { recipeNumber: 287, "name": "Butter Sauce", "categoryName": "Sauces" },
  { recipeNumber: 288, "name": "Compound Butter", "categoryName": "Sauces" },
  { recipeNumber: 289, "name": "Black Butter", "categoryName": "Sauces" },
  { recipeNumber: 290, "name": "Noisette Butter", "categoryName": "Sauces" },
  { recipeNumber: 291, "name": "Meuniere Butter", "categoryName": "Sauces" },
  { recipeNumber: 292, "name": "Drawn Butter", "categoryName": "Sauces" },
  { recipeNumber: 293, "name": "Polonaise Butter", "categoryName": "Sauces" },
  { recipeNumber: 294, "name": "Colbert Butter", "categoryName": "Sauces" },
  { recipeNumber: 295, "name": "Garlic Butter", "categoryName": "Sauces" },
  { recipeNumber: 296, "name": "Maitre d'Hotel Butter", "categoryName": "Sauces" },
  { recipeNumber: 297, "name": "Shrimp Butter", "categoryName": "Sauces" },
  { recipeNumber: 298, "name": "Snail Butter", "categoryName": "Sauces" },
  { recipeNumber: 299, "name": "Curry Butter", "categoryName": "Sauces" },
  { recipeNumber: 300, "name": "Anchovy Butter", "categoryName": "Sauces" },
  { recipeNumber: 301, "name": "Lemon Dressing", "categoryName": "Dressings" },
  { recipeNumber: 302, "name": "Yoghurt Dressing", "categoryName": "Dressings" },
  { recipeNumber: 303, "name": "Buttermilk Dressing", "categoryName": "Dressings" },
  { recipeNumber: 304, "name": "Roquefort Dressing", "categoryName": "Dressings" },
  { recipeNumber: 305, "name": "Thousand Island Dressing", "categoryName": "Dressings" },
  { recipeNumber: 306, "name": "Clear Vinaigrette", "categoryName": "Dressings" },
  { recipeNumber: 307, "name": "French Dressing", "categoryName": "Dressings" },
  { recipeNumber: 308, "name": "Italian Dressing", "categoryName": "Dressings" },
  { recipeNumber: 309, "name": "Balsamic Vinaigrette", "categoryName": "Dressings" },
  { recipeNumber: 310, "name": "Boiled Rice", "categoryName": "Starch" },
  { recipeNumber: 311, "name": "Braised Rice", "categoryName": "Starch" },
  { recipeNumber: 312, "name": "Risotto", "categoryName": "Starch" },
  { recipeNumber: 313, "name": "Yellow Rice with Raisins", "categoryName": "Starch" },
  { recipeNumber: 314, "name": "Gnocchi a la Romaine", "categoryName": "Starch" },
  { recipeNumber: 315, "name": "Polenta", "categoryName": "Starch" },
  { recipeNumber: 316, "name": "Macaroni Cheese", "categoryName": "Starch" },
  { recipeNumber: 317, "name": "Basic Noodles", "categoryName": "Starch" },
  { recipeNumber: 318, "name": "Spaetzle", "categoryName": "Starch" },
  { recipeNumber: 319, "name": "Dumplings", "categoryName": "Starch" },
  { recipeNumber: 320, "name": "Boiled Potatoes", "categoryName": "Starch" },
  { recipeNumber: 321, "name": "Steamed Potatoes", "categoryName": "Starch" },
  { recipeNumber: 322, "name": "Mashed Potatoes", "categoryName": "Starch" },
  { recipeNumber: 323, "name": "Duchesse Potatoes", "categoryName": "Starch" },
  { recipeNumber: 324, "name": "Croquette Potatoes", "categoryName": "Starch" },
  { recipeNumber: 325, "name": "Dauphine Potatoes", "categoryName": "Starch" },
  { recipeNumber: 326, "name": "Lorette Potatoes", "categoryName": "Starch" },
  { recipeNumber: 327, "name": "Berny Potatoes", "categoryName": "Starch" },
  { recipeNumber: 328, "name": "Williams Potatoes", "categoryName": "Starch" },
  { recipeNumber: 329, "name": "Marquise Potatoes", "categoryName": "Starch" },
  { recipeNumber: 330, "name": "Alumette Potatoes", "categoryName": "Starch" },
  { recipeNumber: 331, "name": "Mignonette Potatoes", "categoryName": "Starch" },
  { recipeNumber: 332, "name": "Pailles Potatoes", "categoryName": "Starch" },
  { recipeNumber: 333, "name": "Chips", "categoryName": "Starch" },
  { recipeNumber: 334, "name": "Soufflé Potatoes", "categoryName": "Starch" },
  { recipeNumber: 335, "name": "Chateau Potatoes", "categoryName": "Starch" },
  { recipeNumber: 336, "name": "Cocotte Potatoes", "categoryName": "Starch" },
  { recipeNumber: 337, "name": "Fondant Potatoes", "categoryName": "Starch" },
  { recipeNumber: 338, "name": "Parmentier Potatoes", "categoryName": "Starch" },
  { recipeNumber: 339, "name": "Noisette Potatoes", "categoryName": "Starch" },
  { recipeNumber: 340, "name": "Parisienne Potatoes", "categoryName": "Starch" },
  { recipeNumber: 341, "name": "Persillade Potatoes", "categoryName": "Starch" },
  { recipeNumber: 342, "name": "Boulangére Potatoes", "categoryName": "Starch" },
  { recipeNumber: 343, "name": "Gratin Dauphinois", "categoryName": "Starch" },
  { recipeNumber: 344, "name": "Gratin Savoyarde", "categoryName": "Starch" },
  { recipeNumber: 345, "name": "Lyonnaise Potatoes", "categoryName": "Starch" },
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
        const categoryName = recipe.categoryName.trim().replace(/_/g, ' ');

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
