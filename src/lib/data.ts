
import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory, PersonnelRole, Rank, IngredientAdmin } from './types';

export const allRecipeCategories: RecipeCategory[] = [
    { id: '1', name: 'Appetizers & Starters' },
    { id: '2', name: 'Soups' },
    { id: '3', name: 'Salads' },
    { id: '4', name: 'Meat & Poultry' },
    { id: '5', name: 'Fish & Seafood' },
    { id: '6', name: 'Vegetarian' },
    { id: '7', name: 'Pasta & Noodles' },
    { id: '8', name: 'Potato Dishes' },
    { id: '9', name: 'Grains & Rice' },
    { id: '10', name: 'Stocks, Sauces & Soups' },
    { id: '11', name: 'Egg Dishes' },
    { id: '12', name: 'Cold Dishes' },
    { id: '13', name: 'Desserts & Puddings' },
    { id: '14', name: 'Baking & Breads' },
    { id: '15', name: 'Fruit And Vegetable Dishes' },
    { id: '16', name: 'Pulse, Grain And Vegetable Protein Dishes' },
    { id: '17', name: 'Pasta And Other Farinaceous Dishes' },
    { id: '18', name: 'Meat, Poultry, Game And Offal Dishes' },
    { id: '19', name: 'Fish And Shellfish Dishes' },
    { id: '20', name: 'Desserts And Pastries' },
    { id: '21', name: 'Grains And Refined Grains' },
    { id: '22', name: 'Stocks, Sauces, And Soups' },
    { id: '23', name: 'Fruit And Vegetables' },
    { id: '24', name: 'Chef Course'},
];

export const allIngredientCategories: IngredientCategory[] = [
    { id: 'C1', name: 'BREAKFAST EGG' },
    { id: 'C2', name: 'BREAKFAST PROTEIN RICH FOOD' },
    { id: 'C3', name: 'LUNCH PROTEIN RICH FOOD' },
    { id: 'C4', name: 'SUPPER PROTEIN RICH FOOD' },
    { id: 'C5', name: 'BREAD AND ROLLS' },
    { id: 'C6', name: 'RUSKS AND BISCUITS' },
    { id: 'C7', name: 'MILK PRODUCTS' },
    { id: 'C8', name: 'DAIRY PRODUCTS' },
    { id: 'C9', name: 'FATS' },
    { id: 'C10', name: 'SUGAR' },
    { id: 'C11', name: 'PORRIDGES' },
    { id: 'C12', name: 'CEREALS' },
    { id: 'C13', name: 'STARCH' },
    { id: 'C14', name: 'VEGETABLES FRESH, FROZEN, PRE-PREPARED' },
    { id: 'C15', name: 'FRESH FRUIT IN SEASON' },
    { id: 'C16', name: 'JAMS and SPREADS' },
    { id: 'C17', name: 'BEVERAGES' },
    { id: 'C18', name: 'FRUIT JUICE' },
    { id: 'C19', name: 'DINNING / KITCHEN COMMODITIES' },
    { id: 'C20', name: 'GENERAL ITEMS' },
    { id: 'C21', name: 'HERBS AND SPICES' },
    { id: 'C22', name: 'JELLY POWDERS AND DESSERTS' },
    { id: 'C23', name: 'SOUP POWDER' },
    { id: 'C24', name: 'SACHET/PORTIONS FOR TAKE-AWAY MEALS' },
    { id: 'C25', name: 'DESSERT SAUCES' },
];

export const allIngredients: IngredientAdmin[] = [
  { id: 'I1', name: 'Eggs Fresh', categoryId: 'C1' },
  { id: 'I2', name: 'Beef Sausage', categoryId: 'C2' },
  { id: 'I3', name: 'Pork Sausage', categoryId: 'C2' },
  { id: 'I4', name: 'Chicken Livers', categoryId: 'C2' },
  { id: 'I5', name: 'Pilchards', categoryId: 'C2' },
  { id: 'I6', name: 'Mince Meat', categoryId: 'C3' },
  { id: 'I7', name: 'Vienna Sausage', categoryId: 'C3' },
  { id: 'I8', name: 'Corned Meat', categoryId: 'C3' },
  { id: 'I9', name: 'Canned Meatballs', categoryId: 'C3' },
  { id: 'I10', name: 'Fish (Hake)', categoryId: 'C3' },
  { id: 'I11', name: 'Chicken Pieces', categoryId: 'C4' },
  { id: 'I12', name: 'Beef Goulash', categoryId: 'C4' },
  { id: 'I13', name: 'Pork Chops', categoryId: 'C4' },
  { id: 'I14', name: 'Mutton Stew', categoryId: 'C4' },
  { id: 'I15', name: 'Beef Stew', categoryId: 'C4' },
  { id: 'I16', name: 'Brown Bread', categoryId: 'C5' },
  { id: 'I17', name: 'White Bread', categoryId: 'C5' },
  { id: 'I18', name: 'Bread Rolls', categoryId: 'C5' },
  { id: 'I19', name: 'Rusks', categoryId: 'C6' },
  { id: 'I20', name: 'Biscuits', categoryId: 'C6' },
  { id: 'I21', name: 'Fresh Milk', categoryId: 'C7' },
  { id: 'I22', name: 'Powdered Milk', categoryId: 'C7' },
  { id: 'I23', name: 'Yoghurt', categoryId: 'C7' },
  { id: 'I24', name: 'Cheese', categoryId: 'C8' },
  { id: 'I25', name: 'Butter', categoryId: 'C9' },
  { id: 'I26', name: 'Margarine', categoryId: 'C9' },
  { id: 'I27', name: 'Cooking Oil', categoryId: 'C9' },
  { id: 'I28', name: 'Mayonnaise', categoryId: 'C9' },
  { id: 'I29', name: 'White Sugar', categoryId: 'C10' },
  { id: 'I30', name: 'Brown Sugar', categoryId: 'C10' },
  { id: 'I31', name: 'Syrup', categoryId: 'C10' },
  { id: 'I32', name: 'Honey', categoryId: 'C10' },
  { id: 'I33', name: 'Mealie Meal', categoryId: 'C11' },
  { id: 'I34', name: 'Oats', categoryId: 'C11' },
  { id: 'I35', name: 'Maltabella', categoryId: 'C11' },
  { id: 'I36', name: 'Maize Rice', categoryId: 'C11' },
  { id: 'I37', name: 'Corn Flakes', categoryId: 'C12' },
  { id: 'I38', name: 'Rice Crispy', categoryId: 'C12' },
  { id: 'I39', name: 'Weetbix', categoryId: 'C12' },
  { id: 'I40', name: 'Rice', categoryId: 'C13' },
  { id: 'I41', name: 'Potatoes', categoryId: 'C13' },
  { id: 'I42', name: 'Pasta', categoryId: 'C13' },
  { id: 'I43', name: 'Samp', categoryId: 'C13' },
  { id: 'I44', name: 'Onions', categoryId: 'C14' },
  { id: 'I45', name: 'Tomatoes', categoryId: 'C14' },
  { id: 'I46', name: 'Cabbage', categoryId: 'C14' },
  { id: 'I47', name: 'Carrots', categoryId: 'C14' },
  { id: 'I48', name: 'Pumpkin', categoryId: 'C14' },
  { id: 'I49', name: 'Spinach', categoryId: 'C14' },
  { id: 'I50', name: 'Butternut', categoryId: 'C14' },
  { id: 'I51', name: 'Sweet Potato', categoryId: 'C14' },
  { id: 'I52', name: 'Gem Squash', categoryId: 'C14' },
  { id: 'I53', name: 'Green Beans', categoryId: 'C14' },
  { id: 'I54', name: 'Lettuce', categoryId: 'C14' },
  { id: 'I55', name: 'Cucumber', categoryId: 'C14' },
  { id: 'I56', name: 'Beetroot', categoryId: 'C14' },
  { id: 'I57', name: 'Green Pepper', categoryId: 'C14' },
  { id: 'I58', name: 'Mixed Vegetables (Frozen)', categoryId: 'C14' },
  { id: 'I59', name: 'Peas (Frozen)', categoryId: 'C14' },
  { id: 'I60', name: 'Sweetcorn (Creamstyle)', categoryId: 'C14' },
  { id: 'I61', name: 'Apples', categoryId: 'C15' },
  { id: 'I62', name: 'Bananas', categoryId: 'C15' },
  { id: 'I63', name: 'Oranges', categoryId: 'C15' },
  { id: 'I64', name: 'Pears', categoryId: 'C15' },
  { id: 'I65', name: 'Canned Fruit', categoryId: 'C15' },
  { id: 'I66', name: 'Jam', categoryId: 'C16' },
  { id: 'I67', name: 'Peanut Butter', categoryId: 'C16' },
  { id: 'I68', name: 'Marmite', categoryId: 'C16' },
  { id: 'I69', name: 'Tea', categoryId: 'C17' },
  { id: 'I70', name: 'Coffee', categoryId: 'C17' },
  { id: 'I71', name: 'Fruit Juice', categoryId: 'C18' },
  { id: 'I72', name: 'Squash', categoryId: 'C18' },
  { id: 'I73', name: 'Salt', categoryId: 'C19' },
  { id: 'I74', name: 'Pepper', categoryId: 'C19' },
  { id: 'I75', name: 'Stock Powder', categoryId: 'C19' },
  { id: 'I76', name: 'Tomato Paste', categoryId: 'C19' },
  { id: 'I77', name: 'Vinegar', categoryId: 'C19' },
  { id: 'I78', name: 'Chutney', categoryId: 'C19' },
  { id: 'I79', name: 'Tomato Sauce', categoryId: 'C19' },
  { id: 'I80', name: 'Worcester Sauce', categoryId: 'C19' },
  { id: 'I81', 'name': 'Soya Sauce', 'categoryId': 'C19' },
  { id: 'I82', name: 'Atchar', categoryId: 'C19' },
  { id: 'I83', name: 'Mustard', categoryId: 'C19' },
  { id: 'I84', name: 'Baking Powder', categoryId: 'C20' },
  { id: 'I85', name: 'Bicarbonate of Soda', categoryId: 'C20' },
  { id: 'I86', name: 'Cake Flour', categoryId: 'C20' },
  { id: 'I87', name: 'Yeast', categoryId: 'C20' },
  { id: 'I88', name: 'Curry Powder', categoryId: 'C21' },
  { id: 'I89', name: 'Mixed Herbs', categoryId: 'C21' },
  { id: 'I90', name: 'Spices', categoryId: 'C21' },
  { id: 'I91', name: 'Garlic Flakes', categoryId: 'C21' },
  { id: 'I92', name: 'Jelly Powder', categoryId: 'C22' },
  { id: 'I93', name: 'Custard Powder', categoryId: 'C22' },
  { id: 'I94', name: 'Instant Pudding', categoryId: 'C22' },
  { id: 'I95', name: 'Soup Powder', categoryId: 'C23' },
  { id: 'I96', name: 'Coffee Sachets', categoryId: 'C24' },
  { id: 'I97', name: 'Sugar Sachets', categoryId: 'C24' },
  { id: 'I98', name: 'Salt Sachets', categoryId: 'C24' },
  { id: 'I99', name: 'Pepper Sachets', categoryId: 'C24' },
  { id: 'I100', name: 'Tomato Sauce Sachets', categoryId: 'C24' },
  { id: 'I101', name: 'Mayonnaise Sachets', categoryId: 'C24' },
  { id: 'I102', name: 'Chocolate Sauce', categoryId: 'C25' },
  { id: 'I103', name: 'Caramel Sauce', categoryId: 'C25' },
  { id: 'I104', name: 'Baguette', categoryId: 'C5' },
  { id: 'I105', name: 'Garlic', categoryId: 'C14' },
  { id: 'I106', name: 'Basil', categoryId: 'C21' },
  { id: 'I107', name: 'Whole Chicken', categoryId: 'C4' },
  { id: 'I108', name: 'Lemon', categoryId: 'C15' },
  { id: 'I109', name: 'Rosemary', categoryId: 'C21' },
  { id: 'I110', name: 'Olive Oil', categoryId: 'C9' },
  { id: 'I111', name: 'Arborio Rice', categoryId: 'C13' },
  { id: 'I112', name: 'Mushrooms', categoryId: 'C14' },
  { id: 'I113', name: 'Parmesan Cheese', categoryId: 'C8' },
  { id: 'I114', name: 'Dark Chocolate', categoryId: 'C20' },
  { id: 'I115', name: 'Flour', categoryId: 'C20' },
  { id: 'I116', name: 'Fresh Thyme', categoryId: 'C21' },
  { id: 'I117', name: 'Black Pepper', categoryId: 'C21' },
  { id: 'I118', name: 'Lasagne Sheets', categoryId: 'C13' },
  { id: 'I119', name: 'Milk', categoryId: 'C7' },
  { id: 'I120', name: 'Nutmeg', categoryId: 'C21' },
  { id: 'I121', name: 'Beef Stock', categoryId: 'C19' },
  { id: 'I122', name: 'Gruyère Cheese', categoryId: 'C8' },
  { id: 'I123', name: 'Cream', categoryId: 'C7' },
  { id: 'I124', name: 'Vanilla Pod', categoryId: 'C21' },
  { id: 'I125', name: 'Caster Sugar', categoryId: 'C10' },
  { id: 'I126', name: 'Bacon', categoryId: 'C2' },
  { id: 'I127', name: 'Cheddar Cheese', categoryId: 'C8' },
  { id: 'I128', name: 'Leeks', categoryId: 'C14' },
  { id: 'I129', name: 'Bay Leaves', categoryId: 'C21' },
  { id: 'I130', name: 'Parsley', categoryId: 'C21' },
  { id: 'I131', name: 'White Wine', categoryId: 'C17' },
  { id: 'I132', name: 'Fish Stock', categoryId: 'C19' },
  { id: 'I133', name: 'Hake', categoryId: 'C3' },
  { id: 'I134', name: 'Celery', categoryId: 'C14' },
  { id: 'I135', name: 'Chicken Stock', categoryId: 'C19' },
  { id: 'I136', name: 'Vegetable Oil', categoryId: 'C9' },
  { id: 'I137', name: 'Sweetcorn', categoryId: 'C14' },
  { id: 'I138', name: 'Red Onion', categoryId: 'C14' },
  { id: 'I139', name: 'Coriander', categoryId: 'C21' },
  { id: 'I140', name: 'Chilli', categoryId: 'C21' },
  { id: 'I141', name: 'Avocado', categoryId: 'C15' },
  { id: 'I142', name: 'Lime', categoryId: 'C15' },
  { id: 'I143', name: 'Prawns', categoryId: 'C3' },
  { id: 'I144', name: 'Brandy', categoryId: 'C17' },
  { id: 'I145', name: 'Cayenne Pepper', categoryId: 'C21' },
  { id: 'I146', name: 'Feta Cheese', categoryId: 'C8' },
  { id: 'I147', name: 'Olives', categoryId: 'C19' },
  { id: 'I148', name: 'Vinaigrette Dressing', categoryId: 'C19' },
  { id: 'I149', name: 'Croutons', categoryId: 'C5' },
  { id: 'I150', name: 'Chicken Fillets', categoryId: 'C4' },
  { id: 'I151', name: 'Cos Lettuce', categoryId: 'C14' },
  { id: 'I152', name: 'Anchovy Fillets', categoryId: 'C3' },
  { id: 'I153', name: 'Dijon Mustard', categoryId: 'C19' },
  { id: 'I154', name: 'Beef Fillet', categoryId: 'C4' },
  { id: 'I155', name: 'Soy Sauce', categoryId: 'C19' },
  { id: 'I156', name: 'Ginger', categoryId: 'C21' },
  { id: 'I157', name: 'Sesame Oil', categoryId: 'C9' },
  { id: 'I158', name: 'Spaghetti', categoryId: 'C13' },
  { id: 'I159', name: 'Pancetta', categoryId: 'C2' },
  { id: 'I160', name: 'Beef Shin', categoryId: 'C4' },
  { id: 'I161', name: 'Red Wine', categoryId: 'C17' },
  { id: 'I162', name: 'Veal Stock', categoryId: 'C19' },
  { id: 'I163', name: 'Lamb Shank', categoryId: 'C4' },
  { id: 'I164', name: 'Pork Belly', categoryId: 'C4' },
  { id: 'I165', name: 'Star Anise', categoryId: 'C21' },
  { id: 'I166', name: 'Cinnamon Stick', categoryId: 'C21' },
  { id: 'I167', name: 'Fennel Seeds', categoryId: 'C21' },
  { id: 'I168', name: 'Salmon', categoryId: 'C3' },
  { id: 'I169', name: 'Dill', categoryId: 'C21' },
  { id: 'I170', name: 'Crème Fraîche', categoryId: 'C7' },
  { id: 'I171', name: 'Asparagus', categoryId: 'C14' },
  { id: 'I172', name: 'Ricotta', categoryId: 'C8' },
  { id: 'I173', name: 'Shortcrust Pastry', categoryId: 'C20' },
  { id: 'I174', name: 'Icing Sugar', categoryId: 'C10' },
  { id: 'I175', name: 'Almonds', categoryId: 'C20' },
  { id: 'I176', name: 'Gelatine', categoryId: 'C20' },
  { id: 'I177', name: 'Berries', categoryId: 'C15' },
  { id: 'I178', name: 'Puff Pastry', categoryId: 'C20' },
  { id: 'I179', name: 'Sponge Fingers', categoryId: 'C20' },
  { id: 'I180', name: 'Mascarpone', categoryId: 'C8' },
  { id: 'I181', name: 'Cocoa Powder', categoryId: 'C20' },
  { id: 'I182', name: 'Bread Flour', categoryId: 'C20' },
  { id: 'I183', name: 'Cinnamon', categoryId: 'C21' },
  { id: 'I184', name: 'Raisins', categoryId: 'C15' },
  { id: 'I185', name: 'Pecan Nuts', categoryId: 'C20' },
  { id: 'I186', name: 'Yoghurt Plain', categoryId: 'C7' },
  { id: 'I187', name: 'Aubergine', categoryId: 'C14' },
  { id: 'I188', name: 'Peppers Red Sweet', categoryId: 'C14' },
  { id: 'I189', name: 'Terrine', categoryId: 'C19' },
  { id: 'I190', name: 'Large Trout', categoryId: 'C3' },
  { id: 'I191', name: 'Lemon Zest', categoryId: 'C21' },
  { id: 'I192', name: 'Pepper Corns', categoryId: 'C21' },
  { id: 'I193', name: 'Juniper Berries', categoryId: 'C21' },
  { id: 'I194', name: 'Sugar Demerara', categoryId: 'C10' },
  { id: 'I195', name: 'Green Figs', categoryId: 'C15' },
  { id: 'I196', name: 'Slaked Lime', categoryId: 'C19' },
  { id: 'I197', name: 'Cheese Mature', categoryId: 'C8' },
  { id: 'I198', name: 'Spinach Chopped Frozen', categoryId: 'C14' },
  { id: 'I199', name: 'Mustard Wholegrain', categoryId: 'C19' },
  { id: 'I200', name: 'Milk Low fat', categoryId: 'C7' },
  { id: 'I201', name: 'Foie Gras', categoryId: 'C4' },
  { id: 'I202', name: 'Ham Lean', categoryId: 'C4' },
  { id: 'I203', name: 'Fat Pork Hard', categoryId: 'C4' },
  { id: 'I204', name: 'Milk Full Cream Fresh', categoryId: 'C7' },
  { id: 'I205', name: 'Pickled Tonge', categoryId: 'C4' },
  { id: 'I206', name: 'Pistachio Nuts', categoryId: 'C20' },
  { id: 'I207', name: 'Unsalted Butter', categoryId: 'C9' },
  { id: 'I208', name: 'Veal', categoryId: 'C4' },
  { id: 'I209', name: 'Granular Sugar', categoryId: 'C10' },
  { id: 'I210', name: 'Chilli Pepper Flakes', categoryId: 'C21' },
  { id: 'I211', name: 'Mustard Seeds', categoryId: 'C21' },
  { id: 'I212', name: 'Sultanas', categoryId: 'C15' },
  { id: 'I213', name: 'Vinegar White', categoryId: 'C19' },
  { id: 'I214', name: 'Clove', categoryId: 'C21' },
  { id: 'I215', name: 'Sugar Soft Brown', categoryId: 'C10' },
  { id: 'I216', name: 'Nectarines Fresh', categoryId: 'C15' },
  { id: 'I217', name: 'Vanilla Essence', categoryId: 'C21' },
  { id: 'I218', name: 'Paw-Paw', categoryId: 'C15' },
  { id: 'I219', name: 'Oil Olive', categoryId: 'C9' },
  { id: 'I220', name: 'Fat Vegetable', categoryId: 'C9' },
  { id: 'I221', name: 'Thyme Fresh', categoryId: 'C21' },
  { id: 'I222', name: 'Sage Fresh', categoryId: 'C21' },
  { id: 'I223', name: 'Sherry', categoryId: 'C17' },
  { id: 'I224', name: 'Tofu', categoryId: 'C3' },
  { id: 'I225', name: 'Lettuce Mixed', categoryId: 'C14' },
  { id: 'I226', name: 'Stock Vegetable', categoryId: 'C19' },
  { id: 'I227', name: 'Tomatoes Sundried', categoryId: 'C14' },
  { id: 'I228', name: 'Cumin Ground', categoryId: 'C21' },
  { id: 'I229', name: 'Kidney Beans Dried', categoryId: 'C3' },
  { id: 'I230', name: 'Oregano', categoryId: 'C21' },
  { id: 'I231', name: 'Marjoram', categoryId: 'C21' },
  { id: 'I232', name: 'Polenta', categoryId: 'C13' },
  { id: 'I233', name: 'Anchovy Paste', categoryId: 'C19' },
  { id: 'I234', name: 'Demi Glace', categoryId: 'C19' },
  { id: 'I235', name: 'Marhiran', categoryId: 'C21' },
  { id: 'I236', name: 'Veal Mince', categoryId: 'C4' },
  { id: 'I237', name: 'Chilli Puree', categoryId: 'C19' },
  { id: 'I238', name: 'Rice Vinger', categoryId: 'C19' },
  { id: 'I239', name: 'Balsamic Vinger', categoryId: 'C19' },
  { id: 'I240', name: 'Shallots', categoryId: 'C14' },
  { id: 'I241', name: 'Coconut', categoryId: 'C15' },
  { id: 'I242', name: 'Fruit Cake Mix Dried', categoryId: 'C15' },
  { id: 'I243', name: 'Flour Whole Wheat', categoryId: 'C20' },
  { id: 'I244', name: 'Cornmeal', categoryId: 'C13' },
  { id: 'I245', name: 'Whole Corn Kernels', categoryId: 'C13' },
  { id: 'I246', name: 'Lamb Chops', categoryId: 'C4' },
  { id: 'I247', name: 'Raw Veal Bones', categoryId: 'C4' },
  { id: 'I248', name: 'Turkey Liver', categoryId: 'C4' },
  { id: 'I249', name: 'Turkey Whole', categoryId: 'C4' },
  { id: 'I250', name: 'Salt Sea', categoryId: 'C21' },
  { id: 'I251', name: 'Saltpetre', categoryId: 'C21' },
  { id: 'I252', name: 'Lamb Kidneys', categoryId: 'C4' },
  { id: 'I253', name: 'Lamb Hearts', categoryId: 'C4' },
  { id: 'I254', name: 'Mirepoix', categoryId: 'C14' },
  { id: 'I255', name: 'Shellfish (Shrimp, Crab, Etc.)', categoryId: 'C3' },
  { id: 'I256', name: 'Tune Steak', categoryId: 'C3' },
  { id: 'I257', name: 'Lobster', categoryId: 'C3' },
  { id: 'I258', name: 'Dry White Wine', categoryId: 'C17' },
  { id: 'I259', name: 'Spring Onions', categoryId: 'C14' },
  { id: 'I260', name: 'Chorizo Sausage', categoryId: 'C2' },
  { id: 'I261', name: 'Dry Wine', categoryId: 'C17' },
  { id: 'I262', name: 'Tarragon', categoryId: 'C21' },
  { id: 'I263', name: 'White Wine Vinegar', categoryId: 'C19' },
  { id: 'I264', name: 'Gravel And Dust (Dessert)', categoryId: 'C20' },
  { id: 'I265', name: 'Gravel And Dust (Savoury)', categoryId: 'C20' },
  { id: 'I266', name: 'Ground Almonds', categoryId: 'C20' },
  { id: 'I267', name: 'Berries Frozen', categoryId: 'C15' },
  { id: 'I268', name: 'Ginger Ground', categoryId: 'C21' },
  { id: 'I269', name: 'Mutton Stock Cubes', categoryId: 'C19' },
  { id: 'I270', name: 'Gelatine Leaves', categoryId: 'C20' },
  { id: 'I271', name: 'St Honorê Cream Fresh', categoryId: 'C7' },
  { id: 'I272', name: 'Glycerine', categoryId: 'C19' },
  { id: 'I273', name: 'Mixed Peel', categoryId: 'C15' },
  { id: 'I274', name: 'Mixed Spice', categoryId: 'C21' },
  { id: 'I275', name: 'Almod Paste', categoryId: 'C20' },
  { id: 'I276', name: 'Royal Icing', categoryId: 'C20' },
  { id: 'I277', name: 'Salt Coarse', categoryId: 'C21' },
  { id: 'I278', name: 'Milk Condensed', categoryId: 'C7' },
  { id: 'I279', name: 'Suet', categoryId: 'C9' },
  { id: 'I280', name: 'Peel', categoryId: 'C15' },
  { id: 'I281', name: 'Rum', categoryId: 'C17' },
  { id: 'I282', name: 'Cheese Cream', categoryId: 'C8' },
  { id: 'I283', name: 'Gelatine Powder', categoryId: 'C20' },
  { id: 'I284', name: 'Tennis Biscuits', categoryId: 'C6' },
  { id: 'I285', name: "Bailey's Irish Cream Fresh Liqueur", categoryId: 'C17' },
  { id: 'I286', name: 'Fruit Syrup', categoryId: 'C10' },
  { id: 'I287', name: 'Fruits', categoryId: 'C15' },
  { id: 'I288', name: 'Cucumber English', categoryId: 'C14' },
  { id: 'I289', name: 'Garlic Fresh', categoryId: 'C14' },
  { id: 'I290', name: 'Lemon Juice', categoryId: 'C18' },
  { id: 'I291', name: 'Mint Leaves', categoryId: 'C21' },
  { id: 'I292', name: 'Chives', categoryId: 'C21' },
  { id: 'I293', name: 'Pepper Black Peppercorns', categoryId: 'C21' },
  { id: 'I294', name: 'Chicken Flesh', categoryId: 'C4' },
  { id: 'I295', name: 'Pork', categoryId: 'C4' },
  { id: 'I296', name: 'Fruit Fresh', categoryId: 'C15' },
  { id: 'I297', name: 'Mangoes Fresh', categoryId: 'C15' },
  { id: 'I298', name: 'Apples Fresh', categoryId: 'C15' },
  { id: 'I299', name: 'Flour Self Raising', categoryId: 'C20' },
  { id: 'I300', name: 'Cashew Nuts', categoryId: 'C20' },
  { id: 'I301', name: 'Sesame Seeds', categoryId: 'C21' },
  { id: 'I302', name: 'Chilli Powder', categoryId: 'C21' },
  { id: 'I303', name: 'Sage', categoryId: 'C21' },
  { id: 'I304', name: 'White Fish', categoryId: 'C3' },
  { id: 'I305', name: 'Breadcrumbs', categoryId: 'C5' },
  { id: 'I306', name: 'Ricotta Cheese', categoryId: 'C8' },
  { id: 'I307', name: 'Duck Breast', categoryId: 'C4' },
  { id: 'I308', name: 'Orange Fresh', categoryId: 'C15' },
  { id: 'I309', name: 'Rice Flour', categoryId: 'C13' },
  { id: 'I310', name: 'Coconut Milk', categoryId: 'C7' },
  { id: 'I311', name: 'Spinach Leaves', categoryId: 'C14' },
  { id: 'I312', name: 'Leg Of Lamb', categoryId: 'C4' },
  { id: 'I313', name: 'Paprika', categoryId: 'C21' },
  { id: 'I314', name: 'Chestnuts', categoryId: 'C20' },
  { id: 'I315', name: 'Chipolata Sausages', categoryId: 'C2' },
  { id: 'I316', name: 'Cranberries', categoryId: 'C15' },
  { id: 'I317', name: 'Sausage Meat', categoryId: 'C2' },
  { id: 'I318', name: 'Rocket Leaves', categoryId: 'C14' },
  { id: 'I319', name: 'Cornflour', categoryId: 'C13' },
  { id: 'I320', name: 'Watercress', categoryId: 'C14' },
  { id: 'I321', name: 'Potatoes Baby', categoryId: 'C13' },
  { id: 'I322', name: 'Tomatoes Cocktail', categoryId: 'C14' },
  { id: 'I323', name: 'Mustard English', categoryId: 'C19' },
  { id: 'I324', name: 'Calamari', categoryId: 'C3' },
  { id: 'I325', name: 'Mussels', categoryId: 'C3' },
  { id: 'I326', name: 'Chicken Bones', categoryId: 'C4' },
  { id: 'I327', name: 'Beef Bones', categoryId: 'C4' },
  { id: 'I328', name: 'Almond Essence', categoryId: 'C21' },
  { id: 'I329', name: 'Masala', categoryId: 'C21' },
  { id: 'I330', name: 'Turmeric', categoryId: 'C21' },
  { id: 'I331', name: 'Cherries', categoryId: 'C15' },
  { id: 'I332', name: 'Espresso', categoryId: 'C17' },
  { id: 'I333', name: 'Hazelnut', categoryId: 'C20' },
  { id: 'I334', name: 'Currants', categoryId: 'C15' },
  { id: 'I335', name: 'Lard', categoryId: 'C9' },
  { id: 'I336', name: 'Water', categoryId: 'C19' },
  { id: 'I337', name: 'Herbs', categoryId: 'C21' },
  { id: 'I338', name: 'Chocolate Baking', categoryId: 'C20' },
  { id: 'I339', name: 'Fish', categoryId: 'C3' },
  { id: 'I340', name: 'Mushrooms Button', categoryId: 'C14' },
  { id: 'I341', name: 'Tabasco Sauce', categoryId: 'C19' },
  { id: 'I342', name: 'Chicken Breasts', categoryId: 'C4' },
  { id: 'I343', name: 'Chicken Breast Fillets', categoryId: 'C4' },
  { id: 'I344', name: 'Beef Mince Lean', categoryId: 'C4' },
  { id: 'I345', name: 'Stock', categoryId: 'C19' },
  { id: 'I346', name: 'Coriander Leaves', categoryId: 'C21' },
  { id: 'I347', name: 'Pepper Ground Black', categoryId: 'C21' },
  { id: 'I348', name: 'Cream Fresh', categoryId: 'C7' },
  { id: 'I349', name: 'Orange Zest', categoryId: 'C21' },
  { id: 'I350', name: 'Lime Juice', categoryId: 'C18' },
  { id: 'I351', name: 'Venison Meat', categoryId: 'C4' },
];

const findRecipeCategory = (name: string) => allRecipeCategories.find(c => c.name === name)!;
const findCourse = (name: string) => allCourses.find(c => c.name === name)!;

export const allRecipes: Recipe[] = [
    {
        id: 'R1', name: 'Cold Cucumber Soup', description: 'A refreshing cold soup.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I23', type: 'ingredient', quantity: 250, uom: 'ml' }, { id: 'I290', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I289', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I135', type: 'ingredient', quantity: 500, uom: 'ml' }, { id: 'I44', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I288', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I291', type: 'ingredient', quantity: 4, uom: 'each' }
        ]
    },
    {
        id: 'R2', name: 'Cold Vegetable Terrine', description: 'A layered vegetable terrine.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I128', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I53', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I176', type: 'ingredient', quantity: 5, uom: 'each' }, { id: 'I1', type: 'ingredient', quantity: 9, uom: 'each' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I189', type: 'ingredient', quantity: 2500, uom: 'ml' }, { id: 'I112', type: 'ingredient', quantity: 0.375, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.75, uom: 'ml' },
            { id: 'I120', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I187', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I188', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I25', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I122', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I47', type: 'ingredient', quantity: 0.5, uom: 'g' }
        ]
    },
    {
        id: 'R3', name: 'Aspic Trout', description: 'Trout in a savory jelly.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I180', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I192', type: 'ingredient', quantity: 6, uom: 'each' }, { id: 'I44', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I191', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.075, uom: 'ml' },
            { id: 'I190', type: 'ingredient', quantity: 390, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I131', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I292', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I129', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I270', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I288', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: 'R4', name: 'Oak Smoked Chicken Breasts', description: 'Smoked chicken with a delicate flavor.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I193', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I342', type: 'ingredient', quantity: 0.7, uom: 'g' }, { id: 'I129', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I73', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I293', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I194', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: 'R5', name: 'Green Fig Preserve (Confit)', description: 'Sweet preserved green figs.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I336', type: 'ingredient', quantity: 1500, uom: 'ml' }, { id: 'I196', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: 'I29', type: 'ingredient', quantity: 1250, uom: 'g' },
            { id: 'I195', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.02, uom: 'ml' }
        ]
    },
    {
        id: 'R6', name: 'Lemon And Lime Sorbet', description: 'A zesty and refreshing sorbet.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I29', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I336', type: 'ingredient', quantity: 0.5, uom: 'ml' }, { id: 'I108', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }
        ]
    },
    {
        id: 'R7', name: 'Braised Spinach And Mushroom Roulade', description: 'A savory roulade with spinach and mushrooms.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I86', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I340', type: 'ingredient', quantity: 0.225, uom: 'g' },
            { id: 'I199', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I198', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I197', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I200', type: 'ingredient', quantity: 0.15, uom: 'ml' },
            { id: 'I120', type: 'ingredient', quantity: 0.003, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R8', name: 'Chicken Galantine Coated With White Chaud Froid', description: 'An elegant chicken dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I176', type: 'ingredient', quantity: 10, uom: 'each' }, { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I203', type: 'ingredient', quantity: 0.95, uom: 'g' },
            { id: 'I201', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.07, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I204', type: 'ingredient', quantity: 1000, uom: 'ml' }, { id: 'I207', type: 'ingredient', quantity: 0.07, uom: 'g' }, { id: 'I295', type: 'ingredient', quantity: 0.35, uom: 'g' },
            { id: 'I206', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I205', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I123', type: 'ingredient', quantity: 1000, uom: 'ml' },
            { id: 'I208', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I126', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.04, uom: 'g' },
            { id: 'I126', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I107', type: 'ingredient', quantity: 1800, uom: 'g' }, { id: 'I135', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I294', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R9', name: 'Granita', description: 'A semi-frozen dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I209', type: 'ingredient', quantity: 0.75, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.454, uom: 'g' }, { id: 'I336', type: 'ingredient', quantity: 0.25, uom: 'ml' }
        ]
    },
    {
        id: 'R10', name: 'Mango Chutney', description: 'A sweet and spicy chutney.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 1500, uom: 'g' }, { id: 'I29', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.004, uom: 'g' },
            { id: 'I212', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I211', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I156', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I44', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I213', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I210', type: 'ingredient', quantity: 0.0065, uom: 'g' }
        ]
    },
    {
        id: 'R11', name: 'Apple Crumble', description: 'A comforting dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I25', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I29', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I214', type: 'ingredient', quantity: 0.004, uom: 'g' },
            { id: 'I29', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I215', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I298', type: 'ingredient', quantity: 0.6, uom: 'g' },
            { id: 'I26', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.175, uom: 'g' }
        ]
    },
    {
        id: 'R12', name: 'Upside Down Nectarine Flan', description: 'A fruity and delicious flan.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I299', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I25', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I204', type: 'ingredient', quantity: 0.07, uom: 'ml' }, { id: 'I125', type: 'ingredient', quantity: 0.083, uom: 'g' }, { id: 'I216', type: 'ingredient', quantity: 0.852, uom: 'g' },
            { id: 'I217', type: 'ingredient', quantity: 0.005, uom: 'ml' }, { id: 'I348', type: 'ingredient', quantity: 0.25, uom: 'ml' }
        ]
    },
    {
        id: 'R13', name: 'Paw-Paw Mouse', description: 'A light and fruity mousse.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I32', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I218', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.15, uom: 'ml' },
            { id: 'I218', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R14', name: 'Beetroot Crisps', description: 'A healthy and crunchy snack.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I56', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I219', type: 'ingredient', quantity: 30, uom: 'ml' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R15', name: 'Caramelised Sweet Potato', description: 'A sweet and savory side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I30', type: 'ingredient', quantity: 0.11, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.058, uom: 'g' }, { id: 'I71', type: 'ingredient', quantity: 0.7, uom: 'ml' },
            { id: 'I51', type: 'ingredient', quantity: 0.228, uom: 'g' }
        ]
    },
    {
        id: 'R16', name: 'Spinach And Feta Quiche', description: 'A classic savory tart.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I289', type: 'ingredient', quantity: 0.012, uom: 'g' }, { id: 'I146', type: 'ingredient', quantity: 0.125, uom: 'g' },
            { id: 'I127', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.001, uom: 'g' },
            { id: 'I112', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.115, uom: 'g' },
            { id: 'I204', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I74', type: 'ingredient', quantity: 0.001, uom: 'g' },
            { id: 'I49', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I44', type: 'ingredient', quantity: 0.11, uom: 'g' },
            { id: 'I220', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 250, uom: 'g' }
        ]
    },
    {
        id: 'R17', name: 'Pecan Nut Tart', description: 'A sweet and nutty tart.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I30', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I185', type: 'ingredient', quantity: 0.375, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.045, uom: 'g' },
            { id: 'I31', type: 'ingredient', quantity: 0.2, uom: 'ml' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I125', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.045, uom: 'g' }
        ]
    },
    {
        id: 'R18', name: 'Potato Duchess', description: 'Elegant piped potatoes.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I41', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I73', type: 'ingredient', quantity: 0.001, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 0.001, uom: 'g' }
        ]
    },
    {
        id: 'R19', name: 'Lancashire Hot Pot', description: 'A hearty British stew.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I44', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I129', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I41', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I246', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I47', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I221', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I219', type: 'ingredient', quantity: 0.03, uom: 'ml' },
            { id: 'I86', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I121', type: 'ingredient', quantity: 1000, uom: 'ml' }
        ]
    },
    {
        id: 'R20', name: 'Lyonnaise Potato', description: 'Potatoes cooked with onions.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I44', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I41', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R21', name: 'Grilled Potato Bake', description: 'A creamy potato bake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I222', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I41', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.2, uom: 'ml' }, { id: 'I113', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I347', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I129', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R22', name: 'Potato Baskets', description: 'Crispy potato baskets.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I27', type: 'ingredient', quantity: 0.75, uom: 'ml' }, { id: 'I348', type: 'ingredient', quantity: 0.03, uom: 'ml' }, { id: 'I223', type: 'ingredient', quantity: 0.07, uom: 'ml' },
            { id: 'I41', type: 'ingredient', quantity: 0.9, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I130', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: 'R23', name: 'Warm Tofu And Asparagus Salad', description: 'A healthy and flavorful salad.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I219', type: 'ingredient', quantity: 0.02, uom: 'ml' }, { id: 'I138', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I171', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I227', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I225', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I226', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I224', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I301', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I290', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I300', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R24', name: 'Soya Chilli Con Carne', description: 'A vegetarian take on a classic.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I45', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I230', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I345', type: 'ingredient', quantity: 0.5, uom: 'ml' },
            { id: 'I76', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I27', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I289', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I228', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I302', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I229', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I344', type: 'ingredient', quantity: 0.4, uom: 'g' }
        ]
    },
    {
        id: 'R25', name: 'Vegetable Moulds (Mousse)', description: 'A light and airy vegetable mousse.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I59', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I47', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }
        ]
    },
    {
        id: 'R26', name: 'Grilled Polenta', description: 'A simple and delicious side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I219', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I231', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I347', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I113', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I207', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I116', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I232', type: 'ingredient', quantity: 0.375, uom: 'g' }
        ]
    },
    {
        id: 'R27', name: 'Gnocchi', description: 'Soft potato dumplings.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I120', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I79', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I41', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I25', type: 'ingredient', quantity: 0.025, uom: 'g' }
        ]
    },
    {
        id: 'R28', name: 'Ravioli With Fish And Mushroom Filling', description: 'A delicate and flavorful pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I234', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I130', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I24', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I86', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: 'I219', type: 'ingredient', quantity: 0.035, uom: 'ml' }, { id: 'I233', type: 'ingredient', quantity: 0.06, uom: 'ml' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 150, uom: 'g' }, { id: 'I304', type: 'ingredient', quantity: 0.2, uom: 'g' }
        ]
    },
    {
        id: 'R29', name: 'Cannelloni Stuffed With Mince, Spinach And Herbs', description: 'A hearty baked pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I24', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I305', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I234', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I86', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I6', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I337', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I306', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I235', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I113', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I236', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I74', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: 'R30', name: 'Rice Noodle Salad With Duck, Orange, And Thai Coconut Dressing', description: 'A vibrant and refreshing salad.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I27', type: 'ingredient', quantity: 0.03, uom: 'ml' }, { id: 'I291', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I307', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I350', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I346', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I308', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I71', type: 'ingredient', quantity: 0.02, uom: 'ml' }, { id: 'I309', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I44', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: 'R31', name: 'Thai Coconut Dressing', description: 'A creamy and tangy dressing.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I350', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: 'I238', type: 'ingredient', quantity: 0.06, uom: 'ml' },
            { id: 'I237', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I29', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I310', type: 'ingredient', quantity: 0.125, uom: 'ml' },
            { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R32', name: 'Pumpkin Tortellini With Brown Butter Balsamic Vinegar', description: 'A delicious autumn pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I48', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I239', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I219', type: 'ingredient', quantity: 0.012, uom: 'ml' }, { id: 'I219', type: 'ingredient', quantity: 0.035, uom: 'ml' }, { id: 'I240', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I120', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I303', type: 'ingredient', quantity: 0.015, uom: 'g' },
            { id: 'I311', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I183', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I125', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R33', name: 'Oatmeal Cookies', description: 'Classic chewy oatmeal cookies.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I85', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I243', type: 'ingredient', quantity: 0.06, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.001, uom: 'g' }, { id: 'I34', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I30', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I25', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.185, uom: 'g' }, { id: 'I241', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I242', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I31', type: 'ingredient', quantity: 0.03, uom: 'ml' }
        ]
    },
    {
        id: 'R34', name: 'Corn Bread', description: 'A moist and delicious cornbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I245', type: 'ingredient', quantity: 0.34, uom: 'g' }, { id: 'I84', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I204', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I73', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.18, uom: 'g' },
            { id: 'I25', type: 'ingredient', quantity: 0.155, uom: 'g' }, { id: 'I232', type: 'ingredient', quantity: 0.09, uom: 'g' }
        ]
    },
    {
        id: 'R35', name: 'Chateaubriand', description: 'A classic and elegant beef dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I154', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I293', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I27', type: 'ingredient', quantity: 0.04, uom: 'ml' }
        ]
    },
    {
        id: 'R36', name: 'Stuffed Roast Leg Of Lamb (Jus Rôti)', description: 'A succulent and flavorful roast lamb.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I247', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I47', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I167', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I175', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I121', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I347', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I44', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I312', type: 'ingredient', quantity: 2200, uom: 'g' },
            { id: 'I27', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I311', type: 'ingredient', quantity: 0.28, uom: 'g' }, { id: 'I116', type: 'ingredient', quantity: 0.015, uom: 'g' },
            { id: 'I134', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I146', type: 'ingredient', quantity: 0.17, uom: 'g' }
        ]
    },
    {
        id: 'R37', name: 'Yorkshire Pudding', description: 'A classic British side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I204', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I27', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I86', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R38', name: 'Fillet De Pork Au Paprika', description: 'A creamy and flavorful pork dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I3', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I313', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I341', type: 'ingredient', quantity: 0.012, uom: 'ml' },
            { id: 'I186', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I240', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R39', name: 'Chicken Kiev', description: 'A classic breaded chicken dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I145', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I86', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I305', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I342', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I25', type: 'ingredient', quantity: 0.045, uom: 'g' }
        ]
    },
    {
        id: 'R40', name: 'Roast Turkey With Stuffing', description: 'A festive and flavorful roast turkey.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I74', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.04, uom: 'g' },
            { id: 'I315', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I249', type: 'ingredient', quantity: 5000, uom: 'g' },
            { id: 'I317', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I316', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I44', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I314', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I116', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I27', type: 'ingredient', quantity: 0.3, uom: 'ml' },
            { id: 'I25', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I121', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I29', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I305', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I248', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I130', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I126', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I204', type: 'ingredient', quantity: 0.375, uom: 'ml' }
        ]
    },
    {
        id: 'R41', name: 'Smoked Beef Carpaccio', description: 'A delicate and flavorful appetizer.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I108', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I318', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I250', type: 'ingredient', quantity: 0.75, uom: 'g' },
            { id: 'I113', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I219', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I346', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I29', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I154', type: 'ingredient', quantity: 500, uom: 'g' }, { id: 'I239', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: 'I251', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I85', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R42', name: 'Venison Potjie', description: 'A hearty and flavorful stew.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I73', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I350', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I351', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I156', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I32', type: 'ingredient', quantity: 0.04, uom: 'ml' }, { id: 'I30', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: 'I27', type: 'ingredient', quantity: 0.04, uom: 'ml' }, { id: 'I135', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I319', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R43', name: 'Rognons Sautés Turbigo', description: 'A classic French kidney dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I252', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I315', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I234', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R44', name: 'Coeurs D’Agneau Braisés', description: 'A hearty and flavorful lamb heart dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I74', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I108', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I234', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I121', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I76', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I253', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I305', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I44', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I116', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I130', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I47', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R45', name: 'Bisqué', description: 'A creamy shellfish soup.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I254', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.05, uom: 'ml' },
            { id: 'I130', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.12, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I76', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I255', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I86', type: 'ingredient', quantity: 0.06, uom: 'g' }
        ]
    },
    {
        id: 'R46', name: 'Grilled Round Fish', description: 'A simple and healthy grilled fish dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I204', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I84', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I219', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I86', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I339', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R47', name: 'Fish Brochettes', description: 'Flavorful fish skewers.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I322', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I219', type: 'ingredient', quantity: 0.1, uom: 'ml' },
            { id: 'I130', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I219', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.05, uom: 'ml' },
            { id: 'I256', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R48', name: 'Homard Au Langouste Thermidor', description: 'A classic and elegant lobster dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I323', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I258', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I25', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I259', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I24', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I113', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I257', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I204', type: 'ingredient', quantity: 0.2, uom: 'ml' }
        ]
    },
    {
        id: 'R49', name: 'Brochettes De Crevettes', description: 'Flavorful prawn skewers.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I290', type: 'ingredient', quantity: 0.1, uom: 'ml' }, { id: 'I61', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I269', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I86', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I184', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I219', type: 'ingredient', quantity: 0.025, uom: 'ml' },
            { id: 'I143', type: 'ingredient', quantity: 12, uom: 'each' }, { id: 'I156', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I88', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I241', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I117', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I76', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I27', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: 'I78', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I44', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R50', name: 'Paella', description: 'A classic Spanish rice dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I11', type: 'ingredient', quantity: 0.26, uom: 'g' }, { id: 'I325', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I324', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I260', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.6, uom: 'g' },
            { id: 'I76', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I44', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I59', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I135', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I40', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.06, uom: 'g' },
            { id: 'I219', type: 'ingredient', quantity: 0.06, uom: 'ml' }
        ]
    },
    {
        id: 'R51', name: 'Chasseur Sauce', description: 'A classic French brown sauce.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I261', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I130', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I45', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I234', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I262', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I259', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I25', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R52', name: 'Brown Stock', description: 'A rich, dark stock.', category: findRecipeCategory('Stocks, Sauces, And Soups'), courseIds: ['2'],
        ingredients: [
            { id: 'I254', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I192', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I327', type: 'ingredient', quantity: 1000, uom: 'g' }
        ]
    },
    {
        id: 'R52b', name: 'Béarnaise Sauce', description: 'A classic French sauce.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I262', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I259', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I192', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I263', type: 'ingredient', quantity: 0.05, uom: 'ml' }
        ]
    },
    {
        id: 'R53', name: 'Blonde Stock', description: 'A light-colored stock.', category: findRecipeCategory('Stocks, Sauces, And Soups'), courseIds: ['2'],
        ingredients: [
            { id: 'I192', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I254', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I326', type: 'ingredient', quantity: 1000, uom: 'g' }
        ]
    },
    {
        id: 'R54', name: 'Gravel And Dust (Dessert)', description: 'A sweet and crunchy topping.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I29', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R55', name: 'Gravel And Dust (Savoury)', description: 'A savory and crunchy topping.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I73', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I45', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R56', name: 'Scotch Eggs', description: 'A classic British picnic food.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I77', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: 'I17', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I139', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I6', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I120', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: 'R57', name: 'Choux Paste', description: 'A light pastry dough.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I86', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I114', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I25', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.5, uom: 'ml' }
        ]
    },
    {
        id: 'R58', name: 'Cheese Straw', description: 'A savory and cheesy snack.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I113', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I24', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I116', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I86', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I117', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: 'R59', name: 'Shortbread Dough', description: 'A classic buttery dough.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I86', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I125', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I25', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R60', name: 'Piped Biscuits', description: 'Delicate and decorative biscuits.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I125', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I191', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I266', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I26', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I217', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: 'R61', name: 'Brandy Snaps', description: 'A classic crunchy biscuit.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I125', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I267', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I183', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I31', type: 'ingredient', quantity: 0.125, uom: 'ml' }
        ]
    },
    {
        id: 'R62', name: 'Ginger Biscuits', description: 'A classic spiced biscuit.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I85', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I29', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I31', type: 'ingredient', quantity: 0.45, uom: 'ml' }, { id: 'I204', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I25', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 1000, uom: 'g' }, { id: 'I268', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: 'R63', name: 'Beef Samoosas', description: 'A savory and spicy pastry.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I330', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I6', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I25', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I289', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I44', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I139', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I302', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I27', type: 'ingredient', quantity: 0.75, uom: 'ml' }, { id: 'I27', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I329', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I88', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R64', name: 'Gauteau St Honorè', description: 'A classic French dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I86', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I204', type: 'ingredient', quantity: 0.375, uom: 'ml' },
            { id: 'I125', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I29', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I217', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: 'I86', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I331', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 8, uom: 'each' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I25', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I270', type: 'ingredient', quantity: 2, uom: 'each' }
        ]
    },
    {
        id: 'R65', name: 'St Honorê Cream Fresh', description: 'A classic French pastry cream.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I204', type: 'ingredient', quantity: 0.375, uom: 'ml' }, { id: 'I86', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 8, uom: 'each' },
            { id: 'I270', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I29', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I217', type: 'ingredient', quantity: 0.01, uom: 'ml' }
        ]
    },
    {
        id: 'R66', name: 'Chocolate Espresso And Hazelnut Roulade', description: 'A rich and decadent roulade.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I299', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I125', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 7, uom: 'each' },
            { id: 'I348', type: 'ingredient', quantity: 0.375, uom: 'ml' }, { id: 'I333', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I181', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I332', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I84', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I174', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R67', name: 'Decorated Rich Fruit Cake', description: 'A classic fruit cake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I334', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I108', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I183', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I272', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I266', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I274', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I184', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I212', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I86', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I273', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I125', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I331', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: 'I120', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: 'R68', name: 'Almod Paste', description: 'A sweet and nutty paste.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I125', type: 'ingredient', quantity: 1000, uom: 'g' }, { id: 'I266', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I328', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R69', name: 'Royal Icing', description: 'A hard white icing.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I272', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I290', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: 'R70', name: 'Malay Roti', description: 'A flaky and buttery flatbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I277', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I27', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I84', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I86', type: 'ingredient', quantity: 0.75, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.075, uom: 'g' }
        ]
    },
    {
        id: 'R71', name: 'Wraps', description: 'A simple and versatile flatbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I86', type: 'ingredient', quantity: 0.8, uom: 'g' }, { id: 'I84', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: 'R72', name: 'Tacos', description: 'A classic Mexican dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I244', type: 'ingredient', quantity: 0.125, uom: 'g' }
        ]
    },
    {
        id: 'R73', name: 'Lemon Meringue', description: 'A classic sweet and tangy pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I174', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I191', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I290', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I125', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I278', type: 'ingredient', quantity: 0.397, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }
        ]
    },
    {
        id: 'R74', name: 'Chicken Pie', description: 'A hearty and comforting pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I126', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I112', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I116', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I204', type: 'ingredient', quantity: 0.2, uom: 'ml' },
            { id: 'I27', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I44', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: 'I25', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I135', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I86', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: 'I343', type: 'ingredient', quantity: 1400, uom: 'g' }
        ]
    },
    {
        id: 'R75', name: 'Braised Pork Pie', description: 'A classic British pork pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I74', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I3', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I274', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I270', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I17', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I335', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I126', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I204', type: 'ingredient', quantity: 0.1, uom: 'ml' },
            { id: 'I121', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I86', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R76', name: 'Fruit Mince Pie', description: 'A classic Christmas treat.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I29', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I334', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I61', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I212', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I280', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I349', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I279', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I281', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I274', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I191', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I184', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R77', name: 'Macaroons', description: 'A classic French confection.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 6, uom: 'each' }, { id: 'I174', type: 'ingredient', quantity: 0.24, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: 'I125', type: 'ingredient', quantity: 0.08, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I266', type: 'ingredient', quantity: 0.18, uom: 'g' }
        ]
    },
    {
        id: 'R78', name: 'Orange And Chocolate Soufflè', description: 'A light and airy dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I338', type: 'ingredient', quantity: 0.12, uom: 'g' }, { id: 'I181', type: 'ingredient', quantity: 0.085, uom: 'g' }, { id: 'I270', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I348', type: 'ingredient', quantity: 0.3, uom: 'ml' }, { id: 'I125', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I27', type: 'ingredient', quantity: 0.01, uom: 'ml' },
            { id: 'I29', type: 'ingredient', quantity: 0.085, uom: 'g' }, { id: 'I308', type: 'ingredient', quantity: 0.17, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' },
            { id: 'I204', type: 'ingredient', quantity: 0.44, uom: 'ml' }
        ]
    },
    {
        id: 'R79', name: 'Strawberry Cheese Cake', description: 'A classic no-bake cheesecake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I217', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I282', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I66', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I283', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I284', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.3, uom: 'ml' }
        ]
    },
    {
        id: 'R80', name: 'Baked Alaska', description: 'A classic dessert of ice cream and cake topped with browned meringue.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I285', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I204', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I217', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: 'I125', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I125', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 8, uom: 'each' }, { id: 'I125', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I348', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I86', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' },
            { id: 'I286', type: 'ingredient', quantity: 0.06, uom: 'ml' }
        ]
    },
    {
        id: 'R81', name: 'Pavlova', description: 'A meringue dessert with a crisp crust and soft, light inside.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I125', type: 'ingredient', quantity: 0.225, uom: 'g' }, { id: 'I217', type: 'ingredient', quantity: 0.005, uom: 'ml' },
            { id: 'I73', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I290', type: 'ingredient', quantity: 0.005, uom: 'ml' }, { id: 'I287', type: 'ingredient', quantity: 0.45, uom: 'g' },
            { id: 'I319', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.29, uom: 'ml' }
        ]
    },
    {
        id: 'R82', name: 'Baileys Ice Cream Fresh', description: 'A creamy and boozy ice cream.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I217', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I1', type: 'ingredient', quantity: 6, uom: 'each' }, { id: 'I125', type: 'ingredient', quantity: 0.125, uom: 'g' },
            { id: 'I285', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I348', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I204', type: 'ingredient', quantity: 0.5, uom: 'ml' }
        ]
    },
    {
        id: 'R83', name: 'Chocolate Mouse', description: 'A light and airy chocolate dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I348', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I114', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.01, uom: 'ml' },
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }
        ]
    },
    {
        id: 'R84', name: 'Cold Lemon Soufflè', description: 'A light and refreshing dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I348', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I270', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I125', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I108', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 5, uom: 'each' }
        ]
    },
];

export const recentRecipes = allRecipes.slice(0, 4);

export const lowStockItems: StockItem[] = [
  { id: '1', name: 'Flour', uom: 'kg', stock: 5, reorderLevel: 10, supplier: 'Bulk Foods Inc.', category: 'Baking' },
  { id: '2', name: 'Sugar', uom: 'kg', stock: 8, reorderLevel: 10, supplier: 'Sweet Supply Co.', category: 'Baking' },
  { id: '3', name: 'Olive Oil', uom: 'l', stock: 2, reorderLevel: 5, supplier: 'Italian Imports', category: 'Oils & Vinegars' },
  { id: '4', name: 'Balsamic Vinegar', uom: 'l', stock: 1, reorderLevel: 2, supplier: 'Italian Imports', category: 'Oils & Vinegars' },
  { id: '5', name: 'Tomatoes', uom: 'kg', stock: 3, reorderLevel: 5, supplier: 'Fresh Farms', category: 'Produce' },
];

export const allStockItems: StockItem[] = [
    ...lowStockItems,
    { id: '6', name: 'Chicken Breast', uom: 'kg', stock: 15, reorderLevel: 10, supplier: 'Poultry Palace', category: 'Meat & Poultry' },
    { id: '7', name: 'Pasta', uom: 'kg', stock: 25, reorderLevel: 10, supplier: 'Bulk Foods Inc.', category: 'Grains, Rice & Pasta' },
    { id: '8', name: 'Garlic', uom: 'kg', stock: 4, reorderLevel: 2, supplier: 'Fresh Farms', category: 'Produce' },
    { id: '9', name: 'Onions', uom: 'kg', stock: 7, reorderLevel: 5, supplier: 'Fresh Farms', category: 'Produce' },
]

export const roles: PersonnelRole[] = ['Developer', 'Main Admin', 'Principal', 'Facilitator', 'Program Manager', 'Student'];
export const allRanks: Rank[] = [
    {id: '1', name: 'Mr'},
    {id: '2', name: 'Mrs'},
    {id: '3', name: 'Ms'},
    {id: '4', name: 'Dr'},
    {id: '5', name: 'Prof'},
];

export const allPersonnel: Personnel[] = [
    { id: '1', forceNumber: 'FN001', rank: 'Mr', initials: 'A', surname: 'Ryder', role: 'Developer' },
    { id: '2', forceNumber: 'FN002', rank: 'Mrs', initials: 'B', surname: 'Smith', role: 'Main Admin' },
    { id: '3', forceNumber: 'FN003', rank: 'Prof', initials: 'C', surname: 'Xavier', role: 'Principal' },
    { id: '4', forceNumber: 'FN101', rank: 'Ms', initials: 'D', surname: 'Prince', role: 'Facilitator' },
    { id: '5', forceNumber: 'FN102', rank: 'Mr', initials: 'E', surname: 'Hunt', role: 'Facilitator' },
    { id: '6', forceNumber: 'FN103', rank: 'Ms', initials: 'F', surname: 'Glenanne', role: 'Facilitator' },
    { id: '7', forceNumber: 'FN104', rank: 'Mr', initials: 'G', surname: 'Kirk', role: 'Facilitator' },
    { id: '8', forceNumber: 'FN105', rank: 'Ms', initials: 'H', surname: 'Troy', role: 'Facilitator' },
    { id: '9', forceNumber: 'FN201', rank: 'Dr', initials: 'I', surname: 'Malcolm', role: 'Program Manager' },
    { id: '10', forceNumber: 'FN202', rank: 'Dr', initials: 'J', surname: 'Foster', role: 'Program Manager' },
    { id: '11', forceNumber: 'FN201', rank: 'Mr', initials: 'K', surname: 'Reese', role: 'Program Manager' },
    { id: '12', forceNumber: 'FN202', rank: 'Ms', initials: 'L', surname: 'Croft', role: 'Program Manager' },
    { id: '13', forceNumber: 'FN203', rank: 'Mr', initials: 'M D', surname: 'Maximus', role: 'Program Manager' },
    { id: '14', forceNumber: 'FN204', rank: 'Mr', initials: 'N', surname: 'Anderson', role: 'Program Manager' },
];

export const allUOMs: UnitOfMeasure[] = [
    { id: '1', name: 'Kilogram', abbreviation: 'kg' },
    { id: '2', name: 'Gram', abbreviation: 'g' },
    { id: '3', name: 'Liter', abbreviation: 'lt' },
    { id: '4', name: 'Milliliter', abbreviation: 'ml' },
    { id: '5', name: 'Each', abbreviation: 'each' },
    { id: '6', name: 'Pieces', abbreviation: 'pcs' },
];

export const allCourses: Course[] = [
    { id: '1', name: 'Culinary Arts Basics', programManagerId: '9', facilitatorIds: ['4', '5'] },
    { id: '2', name: 'Chef Course', programManagerId: '10', facilitatorIds: ['6', '7'] },
    { id: '3', name: 'International Cuisine', programManagerId: '11', facilitatorIds: ['8', '4'] },
    { id: '4', name: 'Farm to Table', programManagerId: '12', facilitatorIds: ['5', '6'] },
    { id: '5', name: 'Molecular Gastronomy', programManagerId: '13', facilitatorIds: ['7', '8'] },
    { id: '6', name: 'Sourdough Baking', programManagerId: '14', facilitatorIds: ['4', '6'] },
];


    