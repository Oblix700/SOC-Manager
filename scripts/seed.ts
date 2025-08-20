
import { collection, getDocs, addDoc, doc, writeBatch, query, where, getCountFromServer } from 'firebase/firestore';
import { db } from '../src/lib/firebase/firebase'; // Note the path change to ../src

const courseTypesToAdd = [
    { "name": "Kitchen Hand Course", "description": "Basic culinary skills for kitchen assistants." },
    { "name": "Chef Course", "description": "Advanced culinary training for aspiring chefs." },
    { "name": "Cook Course", "description": "Intermediate culinary training for cooks." }
];

const recipeCategoriesToAdd = [
    { "name": "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)" }, { "name": "Biscuit Dough" }, { "name": "Bread" }, { "name": "Breads" }, { "name": "Cakes" }, { "name": "Cakes and Biscuits" }, { "name": "Cold Desserts" }, { "name": "Cold Dishes" }, { "name": "Cold Presentation" }, { "name": "Dessert" }, { "name": "Dough" }, { "name": "Dressings" }, { "name": "Egg Dishes" }, { "name": "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes" }, { "name": "Fish Dishes" }, { "name": "Fruit and Vegetable Dishes" }, { "name": "Fruit and Vegetables" }, { "name": "Hot and Cold Desserts" }, { "name": "Hot and Cold Presentation" }, { "name": "Hot Desserts" }, { "name": "Meat Dishes" }, { "name": "Meat, Poultry, Game and Offal Dishes" }, { "name": "Milk and Dairy" }, { "name": "Non-thermal Methods" }, { "name": "Pasta and Other Fabricated Farinaceous Starch Dishes" }, { "name": "Pastry Dishes" }, { "name": "Pastry Products" }, { "name": "Potato Dishes" }, { "name": "Pulse, Grain (including Rice) and Vegetable Protein Dishes" }, { "name": "Starch" }, { "name": "Stocks, Sauces and Soups" }
];

const recipesToAdd = [
    { "recipeNumber": 1, "name": "Braised Pork Pie", "categoryName": "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)", "courseName": "Chef Course" },
    { "recipeNumber": 2, "name": "Chicken Pie", "categoryName": "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)", "courseName": "Chef Course" },
    { "recipeNumber": 3, "name": "Fruit Mince Pie", "categoryName": "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)", "courseName": "Chef Course" },
    { "recipeNumber": 4, "name": "Lemon Meringue", "categoryName": "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)", "courseName": "Chef Course" },
    { "recipeNumber": 5, "name": "Macaroons (Recipe 1)", "categoryName": "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)", "courseName": "Chef Course" },
    { "recipeNumber": 6, "name": "Macaroons (Recipe 2)", "categoryName": "Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)", "courseName": "Chef Course" },
    { "recipeNumber": 7, "name": "Beef Samoosas", "categoryName": "Biscuit Dough", "courseName": "Chef Course" },
    { "recipeNumber": 8, "name": "Brandy Snaps", "categoryName": "Biscuit Dough", "courseName": "Chef Course" },
    { "recipeNumber": 9, "name": "Ginger Biscuits", "categoryName": "Biscuit Dough", "courseName": "Chef Course" },
    { "recipeNumber": 10, "name": "Piped Biscuits", "categoryName": "Biscuit Dough", "courseName": "Chef Course" },
    { "recipeNumber": 11, "name": "Shortbread Dough", "categoryName": "Biscuit Dough", "courseName": "Chef Course" },
    { "recipeNumber": 12, "name": "Beer Bread", "categoryName": "Bread", "courseName": "Cook Course" },
    { "recipeNumber": 13, "name": "Italian Bread Sticks", "categoryName": "Bread", "courseName": "Cook Course" },
    { "recipeNumber": 14, "name": "Sunflower and Sesame Seed Loaf", "categoryName": "Bread", "courseName": "Cook Course" },
    { "recipeNumber": 15, "name": "Vetkoek", "categoryName": "Bread", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 16, "name": "Malay Roti", "categoryName": "Breads", "courseName": "Chef Course" },
    { "recipeNumber": 17, "name": "Tacos", "categoryName": "Breads", "courseName": "Chef Course" },
    { "recipeNumber": 18, "name": "Wraps", "categoryName": "Breads", "courseName": "Chef Course" },
    { "recipeNumber": 19, "name": "Chocolate Espresso and Hazelnut Roulade", "categoryName": "Cakes", "courseName": "Chef Course" },
    { "recipeNumber": 20, "name": "Decorated Rich Fruit Cake", "categoryName": "Cakes", "courseName": "Chef Course" },
    { "recipeNumber": 21, "name": "Gauteau St Honoré", "categoryName": "Cakes", "courseName": "Chef Course" },
    { "recipeNumber": 22, "name": "Marzipan or Almond Paste", "categoryName": "Cakes", "courseName": "Chef Course" },
    { "recipeNumber": 23, "name": "Royal Icing", "categoryName": "Cakes", "courseName": "Chef Course" },
    { "recipeNumber": 24, "name": "St Honoré Cream", "categoryName": "Cakes", "courseName": "Chef Course" },
    { "recipeNumber": 25, "name": "Baked Milktart", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 26, "name": "Chocolate Cake", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 27, "name": "Chocolate Genoese", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 28, "name": "Red Velvet Cake", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 29, "name": "Shortbread Biscuits", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 30, "name": "Strawberry Torte", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 31, "name": "Sugar Syrup", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 32, "name": "Swedish Tea Ring", "categoryName": "Cakes and Biscuits", "courseName": "Cook Course" },
    { "recipeNumber": 33, "name": "Baked Swiss Roll", "categoryName": "Cakes and Biscuits", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 34, "name": "Basic Butter Cake", "categoryName": "Cakes and Biscuits", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 35, "name": "Genoese Sponge", "categoryName": "Cakes and Biscuits", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 36, "name": "Bailey’s Ice Cream", "categoryName": "Cold Desserts", "courseName": "Chef Course" },
    { "recipeNumber": 37, "name": "Baked Alaska", "categoryName": "Cold Desserts", "courseName": "Chef Course" },
    { "recipeNumber": 38, "name": "Chocolate Mousse", "categoryName": "Cold Desserts", "courseName": "Chef Course" },
    { "recipeNumber": 39, "name": "Cold Lemon Soufflé", "categoryName": "Cold Desserts", "courseName": "Chef Course" },
    { "recipeNumber": 40, "name": "Pavlova", "categoryName": "Cold Desserts", "courseName": "Chef Course" },
    { "recipeNumber": 41, "name": "Strawberry Cheese Cake", "categoryName": "Cold Desserts", "courseName": "Chef Course" },
    { "recipeNumber": 42, "name": "Aspic Trout", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 43, "name": "Braised Spinach and Mushroom Roulade", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 44, "name": "Chicken Galantine Coated with White Chaud Froid", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 45, "name": "Cold Cucumber Soup", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 46, "name": "Cold Vegetable Terrine", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 47, "name": "Granita", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 48, "name": "Green Fig Preserve (Confit)", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 49, "name": "Lemon and Lime Sorbet", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 50, "name": "Oak Smoked Chicken Breasts", "categoryName": "Cold Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 51, "name": "Bouchées", "categoryName": "Cold Presentation", "courseName": "Cook Course" },
    { "recipeNumber": 52, "name": "Croissants (Recipe 1)", "categoryName": "Cold Presentation", "courseName": "Cook Course" },
    { "recipeNumber": 53, "name": "Croissants (Recipe 2)", "categoryName": "Cold Presentation", "courseName": "Cook Course" },
    { "recipeNumber": 54, "name": "Curried Shrimp", "categoryName": "Cold Presentation", "courseName": "Cook Course" },
    { "recipeNumber": 55, "name": "Puff Pastry", "categoryName": "Cold Presentation", "courseName": "Cook Course" },
    { "recipeNumber": 56, "name": "Vegetarian Platter", "categoryName": "Cold Presentation", "courseName": "Cook Course" },
    { "recipeNumber": 57, "name": "Baked Apple", "categoryName": "Dessert", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 58, "name": "Milk Dumplings (Melkkos)", "categoryName": "Dessert", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 59, "name": "Sago Pudding with Butterscotch Sauce", "categoryName": "Dessert", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 60, "name": "Trifle", "categoryName": "Dessert", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 61, "name": "Bun Dough", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 62, "name": "Chelsea Buns", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 63, "name": "Doughnuts", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 64, "name": "Glaze", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 65, "name": "Hot Cross Buns", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 66, "name": "Kneading Dough", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 67, "name": "Knock-back of Dough", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 68, "name": "Lamb Satay", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 69, "name": "Pita Bread", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 70, "name": "Pizza Dough", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 71, "name": "Savoury Muffins with Feta Cheese, Onion and Rosemary", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 72, "name": "Shaping Loaves", "categoryName": "Dough", "courseName": "Cook Course" },
    { "recipeNumber": 73, "name": "Baked Scones", "categoryName": "Dough", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 74, "name": "Basic Bread Recipe", "categoryName": "Dough", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 75, "name": "Plain White Bread", "categoryName": "Dough", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 76, "name": "Tomato and Cucumber Salsa", "categoryName": "Dressings", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 77, "name": "Vinaigrette", "categoryName": "Dressings", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 78, "name": "Scotch Eggs", "categoryName": "Egg Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 79, "name": "Bobotie", "categoryName": "Egg Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 80, "name": "Cheese Soufflé", "categoryName": "Egg Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 81, "name": "Egg Custard", "categoryName": "Egg Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 82, "name": "Eggs Benedict", "categoryName": "Egg Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 83, "name": "Potato and Baby Marrow Frittata", "categoryName": "Egg Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 84, "name": "Bisqué", "categoryName": "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 85, "name": "Brochettes de Crevettes", "categoryName": "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 86, "name": "Fish Brochettes", "categoryName": "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 87, "name": "Grilled Round Fish", "categoryName": "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 88, "name": "Homard Au Langouste Thermidor", "categoryName": "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 89, "name": "Paella", "categoryName": "Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 90, "name": "Deep-fry Calamari/Squid", "categoryName": "Fish Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 91, "name": "Fillet of Hake with White Wine Sauce", "categoryName": "Fish Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 92, "name": "Fish Cakes", "categoryName": "Fish Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 93, "name": "Frying Batter", "categoryName": "Fish Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 94, "name": "Pan Fried Fillets of Lemon Sole with Rosemary Mash and Mushrooms", "categoryName": "Fish Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 95, "name": "Welsh Rarebit", "categoryName": "Fish Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 96, "name": "Lemon Steamed Fish (or Battered Fish)", "categoryName": "Fish Dishes", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 97, "name": "Poached Fish", "categoryName": "Fish Dishes", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 98, "name": "Apple Crumble", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 99, "name": "Beetroot Crisps", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 100, "name": "Caramelised Sweet Potato", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 101, "name": "Mango Chutney", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 102, "name": "Paw-paw Mousse", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 103, "name": "Pecan Nut Tart", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 104, "name": "Spinach and Feta Quiche", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 105, "name": "Upside Down Nectarine Flan", "categoryName": "Fruit and Vegetable Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 106, "name": "Banana Fritters", "categoryName": "Fruit and Vegetables", "courseName": "Cook Course" },
    { "recipeNumber": 107, "name": "Cherry Flan (Using Fresh Cherries)", "categoryName": "Fruit and Vegetables", "courseName": "Cook Course" },
    { "recipeNumber": 108, "name": "Crumbed Button Mushrooms", "categoryName": "Fruit and Vegetables", "courseName": "Cook Course" },
    { "recipeNumber": 109, "name": "French-fried Onions", "categoryName": "Fruit and Vegetables", "courseName": "Cook Course" },
    { "recipeNumber": 110, "name": "Mexican Bean Pot", "categoryName": "Fruit and Vegetables", "courseName": "Cook Course" },
    { "recipeNumber": 111, "name": "Ratatouille", "categoryName": "Fruit and Vegetables", "courseName": "Cook Course" },
    { "recipeNumber": 112, "name": "Roast Pumpkin and Pumpkin Smear (Purée)", "categoryName": "Fruit and Vegetables", "courseName": "Cook Course" },
    { "recipeNumber": 113, "name": "Boiled Jacket Potato", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 114, "name": "Braised Cabbage", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 115, "name": "Cauliflower Au Gratin", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 116, "name": "Fruit Salad (Seasonal)", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 117, "name": "Grilled Vegetables", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 118, "name": "Pears in Red Wine", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 119, "name": "Red Cabbage Cole Slaw", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 120, "name": "Roast Potatoes", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 121, "name": "Roast Vegetables", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 122, "name": "Sauté Onions, Mushrooms and Tomato", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 123, "name": "Steamed Vegetables", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 124, "name": "Stewed Apple and Pear", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 125, "name": "Stir-fry", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 126, "name": "Vegetable Briyani", "categoryName": "Fruit and Vegetables", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 127, "name": "Chocolate Panna Cotta", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 128, "name": "Crème Anglaise", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 129, "name": "Crème Brûlée", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 130, "name": "Cremé Caramel", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 131, "name": "Crêpes Suzette", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 132, "name": "Malva Pudding", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 133, "name": "Steamed Valencia Pudding", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 134, "name": "Sticky Toffee Pudding with Butterscotch Sauce", "categoryName": "Hot and Cold Desserts", "courseName": "Cook Course" },
    { "recipeNumber": 135, "name": "Open Sandwiches", "categoryName": "Hot and Cold Presentation", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 136, "name": "Toasted Sandwiches", "categoryName": "Hot and Cold Presentation", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 137, "name": "Orange and Chocolate Soufflé", "categoryName": "Hot Desserts", "courseName": "Chef Course" },
    { "recipeNumber": 138, "name": "Beef Olives", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 139, "name": "Braised Beef", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 140, "name": "Grilled Sirloin Steak with Red Wine Sauce", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 141, "name": "Jus Rôti", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 142, "name": "Oxtail Haricot", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 143, "name": "Pot Roast (Beef)", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 144, "name": "Red Wine Sauce", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 145, "name": "Roast Leg of Lamb with Jus-rôti", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 146, "name": "Spicy Chicken and Vegetable Stir-fry", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 147, "name": "Sweet and Sour Pork", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 148, "name": "Sweet and Sour Sauce", "categoryName": "Meat Dishes", "courseName": "Cook Course" },
    { "recipeNumber": 149, "name": "Braai Boerewors", "categoryName": "Meat Dishes", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 150, "name": "Brown Stew", "categoryName": "Meat Dishes", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 151, "name": "Grilled Chicken Quarter", "categoryName": "Meat Dishes", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 152, "name": "Grilled Steak", "categoryName": "Meat Dishes", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 153, "name": "Roast Chicken", "categoryName": "Meat Dishes", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 154, "name": "Chateaubriand", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 155, "name": "Chicken Kiev", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 156, "name": "Coeurs D’agnau Braisés", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 157, "name": "Fillet de Pork au Paprika", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 158, "name": "Roast Turkey with Stuffing served with Roast Gravy, Bread Sauce and Cranberry Sauce", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 159, "name": "Rognons Sautés Turbigo", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 160, "name": "Smoked Beef Carpaccio", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 161, "name": "Stuffed Roast Leg of Lamb (Jus rôti) with Yorkshire Pudding", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 162, "name": "Venison Potjie", "categoryName": "Meat, Poultry, Game and Offal Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 163, "name": "Fried Egg", "categoryName": "Milk and Dairy", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 164, "name": "Omelette", "categoryName": "Milk and Dairy", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 165, "name": "Poached Egg", "categoryName": "Milk and Dairy", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 166, "name": "Biltong", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 167, "name": "Brine Saumure", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 168, "name": "Chicken Liver Paté", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 169, "name": "Curry Piccalilli", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 170, "name": "Pickled Beetroot", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 171, "name": "Pickled Onions", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 172, "name": "Pickling Vinegar", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 173, "name": "Pressed Tongue", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 174, "name": "Salted Rib", "categoryName": "Non-thermal Methods", "courseName": "Cook Course" },
    { "recipeNumber": 175, "name": "Cannelloni Stuffed with Mince, Spinach and Herbs", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 176, "name": "Corn Bread", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 177, "name": "Gnocchi", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 178, "name": "Oatmeal Cookies", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 179, "name": "Pumpkin Tortellini with Brown Butter Balsamic Vinegar", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 180, "name": "Ravioli with Fish and Mushroom Filling", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 181, "name": "Rice Noodles Salad with Duck, Orange and Thai Coconut Dressing", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 182, "name": "Thai Coconut Dressing", "categoryName": "Pasta and Other Fabricated Farinaceous Starch Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 183, "name": "Cheese Straws (Recipe 1)", "categoryName": "Pastry Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 184, "name": "Cheese Straws (Recipe 2)", "categoryName": "Pastry Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 185, "name": "Choux Paste", "categoryName": "Pastry Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 186, "name": "Chocolate Sauce", "categoryName": "Pastry Products", "courseName": "Cook Course" },
    { "recipeNumber": 187, "name": "Choux Paste", "categoryName": "Pastry Products", "courseName": "Cook Course" },
    { "recipeNumber": 188, "name": "Profiteroles and Chocolate Sauce", "categoryName": "Pastry Products", "courseName": "Cook Course" },
    { "recipeNumber": 189, "name": "Sausage Rolls", "categoryName": "Pastry Products", "courseName": "Cook Course" },
    { "recipeNumber": 190, "name": "Grilled Potato Bake", "categoryName": "Potato Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 191, "name": "Lancashire Hot Pot", "categoryName": "Potato Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 192, "name": "Lyonnaise Potato", "categoryName": "Potato Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 193, "name": "Potato Baskets", "categoryName": "Potato Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 194, "name": "Potato Duchess", "categoryName": "Potato Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 195, "name": "Grilled Polenta", "categoryName": "Pulse, Grain (including Rice) and Vegetable Protein Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 196, "name": "Soya Chilli Con Carne", "categoryName": "Pulse, Grain (including Rice) and Vegetable Protein Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 197, "name": "Vegetable Moulds (Mousse)", "categoryName": "Pulse, Grain (including Rice) and Vegetable Protein Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 198, "name": "Warm Tofu and Asparagus Salad", "categoryName": "Pulse, Grain (including Rice) and Vegetable Protein Dishes", "courseName": "Chef Course" },
    { "recipeNumber": 199, "name": "Béchamel (Reduced Fat)", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 200, "name": "Beef Lasagne", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 201, "name": "Couscous with Chorizo Sausage and Chicken", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 202, "name": "Fish Kedgeree", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 203, "name": "Fresh Egg Pasta Dough", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 204, "name": "Fried Rice", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 205, "name": "Lentil and Cider Loaf", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 206, "name": "Linguine Alfredo", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 207, "name": "Meatless Shepherds Pie", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 208, "name": "Polenta and Vegetable Terrine", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 209, "name": "Potato Croquette", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 210, "name": "Risotto", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 211, "name": "Stuffed Aubergine", "categoryName": "Starch", "courseName": "Cook Course" },
    { "recipeNumber": 212, "name": "‘Krummel’ Pap (Putu Pap)", "categoryName": "Starch", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 213, "name": "Cottage Pie", "categoryName": "Starch", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 214, "name": "Indian Style Yellow Rice", "categoryName": "Starch", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 215, "name": "Macaroni and Cheese", "categoryName": "Starch", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 216, "name": "Pap", "categoryName": "Starch", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 217, "name": "South African Yellow Rice", "categoryName": "Starch", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 218, "name": "Three Bean Salad", "categoryName": "Starch", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 219, "name": "Béaranaise Sauce", "categoryName": "Stocks, Sauces and Soups", "courseName": "Chef Course" },
    { "recipeNumber": 220, "name": "Blonde Stock", "categoryName": "Stocks, Sauces and Soups", "courseName": "Chef Course" },
    { "recipeNumber": 221, "name": "Brown Stock", "categoryName": "Stocks, Sauces and Soups", "courseName": "Chef Course" },
    { "recipeNumber": 222, "name": "Chasseur Sauce", "categoryName": "Stocks, Sauces and Soups", "courseName": "Chef Course" },
    { "recipeNumber": 223, "name": "Gravel and Dust (Dessert)", "categoryName": "Stocks, Sauces and Soups", "courseName": "Chef Course" },
    { "recipeNumber": 224, "name": "Gravel and Dust (Savoury)", "categoryName": "Stocks, Sauces and Soups", "courseName": "Chef Course" },
    { "recipeNumber": 225, "name": "Balsamic Reduction", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 226, "name": "Blonde Stock", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 227, "name": "Brown Stock", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 228, "name": "Chicken Broth", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 229, "name": "Cream of Asparagus Soup", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 230, "name": "Cream of Mushroom Soup", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 231, "name": "Mayonnaise Sauce", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 232, "name": "Minestrone Soup", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 233, "name": "Potage Saint Gemain", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 234, "name": "Roast Gravy (Jus Rôti)", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 235, "name": "Thickened Gravy (Jus-lié)", "categoryName": "Stocks, Sauces and Soups", "courseName": "Cook Course" },
    { "recipeNumber": 236, "name": "Béchamel", "categoryName": "Stocks, Sauces and Soups", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 237, "name": "Blonde Stock", "categoryName": "Stocks, Sauces and Soups", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 238, "name": "Brown Stock", "categoryName": "Stocks, Sauces and Soups", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 239, "name": "Parsley Butter", "categoryName": "Stocks, Sauces and Soups", "courseName": "Kitchen Hand Course" },
    { "recipeNumber": 240, "name": "Roasted Butternut Squash Soup", "categoryName": "Stocks, Sauces and Soups", "courseName": "Kitchen Hand Course" }
];


async function seedDatabase() {
    console.log('Starting database seed process...');

    const courseTypesCollection = collection(db, 'course-types');
    const recipeCategoriesCollection = collection(db, 'recipe-categories');
    const recipesCollection = collection(db, 'recipes');

    // Clear existing recipes to ensure a fresh start
    console.log('Clearing existing recipes...');
    const existingRecipesSnapshot = await getDocs(recipesCollection);
    if (!existingRecipesSnapshot.empty) {
        const deleteBatch = writeBatch(db);
        existingRecipesSnapshot.docs.forEach(doc => deleteBatch.delete(doc.ref));
        await deleteBatch.commit();
        console.log(`  Deleted ${existingRecipesSnapshot.size} old recipes.`);
    } else {
        console.log('  No old recipes to delete.');
    }

    // Seed Course Types
    console.log('Seeding course types...');
    const existingCourseTypes = (await getDocs(courseTypesCollection)).docs.map(doc => doc.data().name.toLowerCase());
    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.includes(courseType.name.toLowerCase())) {
            await addDoc(courseTypesCollection, courseType);
            console.log(`  Added course type: "${courseType.name}"`);
        }
    }
    const allCourseTypesSnapshot = await getDocs(courseTypesCollection);
    const courseTypeMap = new Map(allCourseTypesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
    console.log('Course Type Map created.');

    // Seed Recipe Categories
    console.log('Seeding recipe categories...');
    const existingRecipeCategories = (await getDocs(recipeCategoriesCollection)).docs.map(doc => doc.data().name.toLowerCase());
    for (const category of recipeCategoriesToAdd) {
        const categoryName = category.name.trim();
        if (!existingRecipeCategories.includes(categoryName.toLowerCase())) {
            await addDoc(recipeCategoriesCollection, { name: categoryName });
            console.log(`  Added recipe category: "${categoryName}"`);
        }
    }
    const allCategoriesSnapshot = await getDocs(recipeCategoriesCollection);
    const categoryMap = new Map(allCategoriesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
    console.log('Recipe Category Map created.');

    // Seed Recipes
    console.log('Seeding recipes...');
    for (const recipe of recipesToAdd) {
        const recipeQuery = query(recipesCollection, where('recipeNumber', '==', recipe.recipeNumber));
        const recipeSnapshot = await getDocs(recipeQuery);

        if (recipeSnapshot.empty) {
            const categoryId = categoryMap.get(recipe.categoryName);
            const courseId = courseTypeMap.get(recipe.courseName);
            
            if (!categoryId) {
                 console.log(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
                 continue;
            }
             if (!courseId) {
                console.log(`  [Warning] Course Type "${recipe.courseName}" not found for recipe "${recipe.name}". Skipping.`);
                continue;
            }
            
            const categoryData = { id: categoryId, name: recipe.categoryName };
            const newRecipe = {
                recipeNumber: recipe.recipeNumber,
                name: recipe.name,
                description: `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
                category: categoryData,
                ingredients: [],
                courseIds: [courseId],
                method: [],
                notes: []
            };
            await addDoc(recipesCollection, newRecipe);
            console.log(`  Added recipe #${recipe.recipeNumber}: "${recipe.name}"`);
        } else {
            console.log(`  Recipe #${recipe.recipeNumber}: "${recipe.name}" already exists. Skipping.`)
        }
    }
    console.log('All seeding complete.');
}

seedDatabase().catch(e => {
  console.error("Seeding failed:", e);
  process.exit(1);
});

    